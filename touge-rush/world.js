import {kualaLumpur} from './city.js'
import {highlands} from './highlands.js'
import * as T from './lib/three.module.min.js'
import {terrain} from './terrain.js'
import {vehicle} from './vehicle.js'
import {v,texture,freeTree} from './geometry.js'
import {clamp,cars} from './race.js'
import {software} from './software.js'

export function createWorld(node){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false}):software(canvas)
 node.replaceChildren(canvas)
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const cam=new T.PerspectiveCamera(58,1,.12,700),scene=new T.Scene()
 let city,player,rivals=[],lighting='',level=-1,quality=1,frames=0,sample=0,slide=0,smokes=[],burst=0
 const smokeMap=texture(64,64,c=>{
  const g=c.createRadialGradient(32,32,2,32,32,31)
  g.addColorStop(0,'#e2e8fa');g.addColorStop(.47,'#e0e5f696');g.addColorStop(1,'#e0e3ff00')
  c.fillStyle=g;c.fillRect(0,0,64,64)
 })
 for(let i=0;i<24;i++){
  let s=new T.Sprite(new T.SpriteMaterial({map:smokeMap,depthWrite:false,transparent:true}))
  scene.add(s);s.visible=false;smokes.push(s)
 }
 function resize(){
  let w=node.clientWidth||innerWidth,h=node.clientHeight||innerHeight
  cam.aspect=w/h
  const scale=Math.min(gl?Math.min(devicePixelRatio,1.6):1,Math.sqrt((gl?1570000:490000)/(w*h)))*quality
  renderer.setSize(Math.floor(w*scale),Math.floor(h*scale),false)
 }
 function prepare(r){
  const urban=!!r.route.data.city,highland=!urban&&!!r.route.data.sections,mode=r.lighting||(r.nightRun?'night':'original')
  if(level!==r.track||lighting!==mode){
   lighting=mode
   if(city){scene.remove(city.root);city.dispose?.();freeTree(city.root)}
   level=r.track
   city=urban?kualaLumpur(r.route,!!gl,mode):highland?highlands(level,r.route,mode==='night',!!gl,mode):terrain(level,r.route,!!gl,mode)
   const theme=city.theme
   scene.add(city.root)
   const [near,far]=theme.range
   scene.fog=new T.Fog(theme.fog,near,far)
   scene.background=new T.Color(theme.fog)
  }
  for(const car of [player,...rivals])if(car){scene.remove(car.root);freeTree(car.root)}
  player=vehicle(r.p.id,true,!!gl)
  rivals=r.rivals.map(a=>vehicle(a.id,true,!!gl))
  scene.add(player.root,...rivals.map(a=>a.root))
  for(let s of smokes)s.visible=false
  resize();lastPuff=0;slide=0;burst=0;sample=0;frames=0
 }
 function puff(car,side){
  const s=smokes[burst++%smokes.length];s.visible=true;s.life=0
  s.position.copy(car.root.localToWorld(v(side*car.dimensions.tracks[1]/2,.245,car.rearAxle+.14)))
  s.dx=(Math.random()-.5)*1.55;s.dz=(Math.random()-.5)*1.55
 }
 let lastPuff=0
 function draw(r,dt){
  const {p,route}=r,place=route.at(p.s,p.x),portrait=cam.aspect<1.05
  const headlights=city.theme.night||city.theme.dusk
  player.update(p,place,dt,headlights)
  for(let i=0;i<rivals.length;i++){
   const ai=r.rivals[i],rival=rivals[i]
   rival.root.visible=ai.s-p.s>-5.1&&ai.s-p.s<210
   if(rival.root.visible)rival.update(ai,route.at(ai.s,ai.x),dt,headlights)
  }
  city.headlights?.(player,...rivals)
  const speed=p.v/50
  slide+=(p.x-slide)*(dt===0?1:1-Math.exp(-6.8*dt))
  const intro=1-clamp(p.s/57,0,1),offset=portrait?Math.max(0,4.98/cam.aspect-5):Math.max(.34,6.7/cam.aspect-4)
  const room=portrait?(1-intro)*(Math.max(0,.48/cam.aspect-1)*4+1.5*Math.abs(p.slip)):0
  const grid=route.data.city?intro:0
  // Ease the chase view back on the final straight to fit the fountain and
  // the finish together. Keep the race car in the central part of the phone.
  const arrival=route.data.slug==='pudu'?clamp((p.s-route.length+111)/107,0,1):0
  const plaza=arrival*arrival*(3-2*arrival)*(reduced?.55:1)
  const back=(portrait?7.1:5.94)+intro*offset+room+grid*2.4+plaza*(portrait?6.1:2.34)
  const high=(portrait?2.29:2.245)+intro*offset*.31+grid*1.06+plaza*(portrait?1.21:.63)
  const a=route.at(p.s-back,slide*(portrait?.95:.84)*(1-intro))
  const shimmy=(r.collision+(reduced?0:.018*speed**4+.022*(p.lastShift/.18)**3))*(Math.random()-.5)*.8
  cam.position.set(a.x+shimmy,a.y+high+shimmy*.6,a.z)
  let yaw=(place.h+a.h)*.5+(route.at(p.s+9).h-place.h)*.37+p.slip*.084
  if(portrait){
   // Frame all four body corners during opposite lock on a narrow phone.
   const h=-player.root.rotation.y,cs=Math.cos(h),sn=Math.sin(h)
   const C=Math.cos(yaw),S=Math.sin(yaw),half=cars[p.id].length*.5,side=cars[p.id].width*.5+.07
   let min=Infinity,max=-Infinity
   for(const x of [-side,side])for(const z of [-half,half]){
    const dx=place.x-cam.position.x+x*cs-z*sn,dz=place.z-cam.position.z+x*sn+z*cs
    const bearing=Math.atan2(dx*C+dz*S,dx*S-dz*C)
    min=Math.min(min,bearing);max=Math.max(max,bearing)
   }
   yaw+=(min+max)*.47*(1-intro*intro)
  }
  yaw-=plaza*(portrait?Math.min(.19,cam.aspect*.36):.115)
  cam.rotation.set(-Math.atan(place.slope)-(portrait?.228:.158)+plaza*.069,-yaw,0,'YXZ')
  cam.position.y-=portrait?.14:.32
  cam.rotation.x+=.023
  if(!reduced)cam.rotation.z=-p.slip*.034
  cam.fov=(portrait?68:56)+speed*4+plaza*(portrait?12:4);cam.updateProjectionMatrix()
  city.update(p.s,cam,r.elapsed)
  if(r.elapsed-lastPuff>(.095-.06*Math.max(p.drift,...r.rivals.map(a=>a.drift)))||lastPuff>r.elapsed){
   if(p.drift>.31)for(let f of [-1,1])puff(player,f)
   for(let i=0;i<rivals.length;i++){
    const ai=r.rivals[i]
    if(ai.drift>.32&&ai.s>p.s&&ai.s-p.s<52)for(let f of [-1,1])puff(rivals[i],f)
   }
   lastPuff=r.elapsed
  }
  for(let s of smokes)if(s.visible){
   s.life+=dt;s.position.y+=dt*.87;s.position.x+=s.dx*dt;s.position.z+=s.dz*dt
   s.scale.setScalar(.49+s.life*3.97);s.material.opacity=Math.max(0,.65-s.life*.88)
   if(s.life>.73)s.visible=false
  }
  renderer.render(scene,cam)
  if(dt>0 && p.v>0){
   frames++;sample+=dt
   if(sample>1.5){
    let fps=frames/sample,old=quality
    if(fps<33)quality=Math.max(gl?.63:.65,quality-.12)
    if(fps>54)quality=Math.min(1,quality+.06)
    if(quality!==old)resize()
    sample=frames=0
   }
  }
 }
 return {prepare,resize,draw,renderer}
}
