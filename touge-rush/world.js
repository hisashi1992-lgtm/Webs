import {midnight} from './night-art.js'
import {highlands} from './highlands.js'
import * as T from './lib/three.module.min.js'
import {terrain} from './terrain.js'
import {vehicle} from './vehicle.js'
import {themes} from './materials.js'
import {v,texture,freeTree} from './geometry.js'
import {clamp,cars} from './race.js'
import {software} from './software.js'

export function createWorld(node){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false}):software(canvas)
 node.replaceChildren(canvas)
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const cam=new T.PerspectiveCamera(58,1,.12,700),scene=new T.Scene()
 let gridRoom=0,city,player,rival,ink=false,level=-1,quality=1,frames=0,sample=0,slide=0,smokes=[],burst=0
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
  // A larger canvas shifts the vanishing point away from the music dock.
  // Pull the starting grid back just enough to keep both cars in view.
  gridRoom=w>innerWidth?Math.min(5,Math.max(0,(216+h*.46-w/2)*.064)):0
  cam.aspect=w/h
  const scale=Math.min(gl?Math.min(devicePixelRatio,1.6):1,Math.sqrt((gl?1570000:490000)/(w*h)))*quality
  renderer.setSize(Math.floor(w*scale),Math.floor(h*scale),false)
 }
 function prepare(r){
  const nightRun=!!r.route.data.sections&&!!r.nightRun
  if(level!==r.track||ink!==nightRun){
   ink=nightRun
   if(city){scene.remove(city.root);city.dispose?.();freeTree(city.root)}
   level=r.track
   const theme=ink?midnight:themes[level]
   city=r.route.data.sections?highlands(level,r.route,ink,!!gl):terrain(level,r.route)
   scene.add(city.root)
   const [near,far]=theme.range||(level===2?[21,166]:[38,259])
   scene.fog=new T.Fog(theme.fog,near,far)
   scene.background=new T.Color(theme.fog)
  }
  for(const car of [player,rival])if(car){scene.remove(car.root);freeTree(car.root)}
  player=vehicle(r.p.id,ink,!!gl);rival=vehicle(r.ai.id,ink,!!gl)
  scene.add(player.root,rival.root)
  for(let s of smokes)s.visible=false
  resize();lastPuff=0;slide=0;burst=0;sample=0;frames=0
 }
 function puff(car,side){
  const s=smokes[burst++%smokes.length];s.visible=true;s.life=0
  s.position.copy(car.root.localToWorld(v(side*.81,.245,1.56)))
  s.dx=(Math.random()-.5)*1.55;s.dz=(Math.random()-.5)*1.55
 }
 let lastPuff=0
 function draw(r,dt){
  const {p,ai,route}=r,place=route.at(p.s,p.x),other=route.at(ai.s,ai.x),portrait=cam.aspect<1.05
  const headlights=ink||level===2||themes[level].night||themes[level].dusk
  player.update(p,place,dt,headlights);rival.update(ai,other,dt,headlights)
  rival.root.visible=ai.s-p.s>-5.1
  city.headlights?.(player,rival)
  const speed=p.v/50
  slide+=(p.x-slide)*(dt===0?1:1-Math.exp(-6.8*dt))
  const intro=1-clamp(p.s/57,0,1),offset=portrait?Math.max(0,4.98/cam.aspect-5):ink?Math.max(.34,6.7/cam.aspect-4):.34
  const room=ink&&portrait?(1-intro)*(Math.max(0,.48/cam.aspect-1)*4+1.5*Math.abs(p.slip)):0
  const back=(portrait?7.1:ink?5.94:6.45)+intro*(offset+gridRoom)+room,high=(portrait?2.29:2.245)+intro*(offset+gridRoom)*.31
  const a=route.at(p.s-back,slide*(portrait?.95:.84)*(1-intro*(ink||portrait?1:.58)))
  const shimmy=r.collision*(Math.random()-.5)*.8
  cam.position.set(a.x+shimmy,a.y+high+shimmy*.6,a.z)
  let yaw=(place.h+a.h)*.5+(route.at(p.s+9).h-place.h)*.37+p.slip*.084
  if(ink&&portrait){
   // Frame all four body corners during opposite lock on a narrow phone.
   const h=-player.root.rotation.y,cs=Math.cos(h),sn=Math.sin(h)
   const C=Math.cos(yaw),S=Math.sin(yaw),half=cars[p.id].length*.5
   let min=Infinity,max=-Infinity
   for(const x of [-.94,.94])for(const z of [-half,half]){
    const dx=place.x-cam.position.x+x*cs-z*sn,dz=place.z-cam.position.z+x*sn+z*cs
    const bearing=Math.atan2(dx*C+dz*S,dx*S-dz*C)
    min=Math.min(min,bearing);max=Math.max(max,bearing)
   }
   yaw+=(min+max)*.47*(1-intro*intro)
  }
  cam.rotation.set(-Math.atan(place.slope)-(portrait?.228:.158),-yaw,0,'YXZ')
  if(ink){
   cam.position.y-=portrait?.14:.32
   cam.rotation.x+=.023
   if(!reduced)cam.rotation.z=-p.slip*.034
  }
  cam.fov=(portrait?68:56)+speed*4;cam.updateProjectionMatrix()
  city.update(p.s,cam,r.elapsed)
  if(r.elapsed-lastPuff>.055||lastPuff>r.elapsed){
   if(p.drift>.31)for(let f of [-1,1])puff(player,f)
   if(ai.drift>.32&&ai.s>p.s)for(let f of [-1,1])puff(rival,f)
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
