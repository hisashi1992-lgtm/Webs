import {highlands} from './highlands.js'
import * as T from './lib/three.module.min.js'
import {terrain} from './terrain.js'
import {vehicle} from './vehicle.js?v=skill1'
import {themes} from './materials.js'
import {v,texture,freeTree} from './geometry.js'
import {clamp} from './race.js'
import {software} from './software.js'

export function createWorld(node){
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false}):software(canvas)
 node.replaceChildren(canvas)
 const cam=new T.PerspectiveCamera(58,1,.12,700),scene=new T.Scene()
 let city,player,rival,level=-1,quality=1,frames=0,sample=0,slide=0,smokes=[],burst=0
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
  let w=innerWidth,h=innerHeight
  cam.aspect=w/h
  const scale=Math.min(gl?Math.min(devicePixelRatio,1.6):1,Math.sqrt((gl?1570000:490000)/(w*h)))*quality
  renderer.setSize(Math.floor(w*scale),Math.floor(h*scale),false)
 }
 function prepare(r){
  if(level!==r.track){
   if(city){scene.remove(city.root);city.dispose?.();freeTree(city.root)}
   level=r.track;city=(r.route.data.sections?highlands:terrain)(level,r.route);scene.add(city.root)
   const [near,far]=themes[level].range||(level===2?[21,166]:[38,259])
   scene.fog=new T.Fog(themes[level].fog,near,far)
   scene.background=new T.Color(themes[level].fog)
  }
  for(const car of [player,rival])if(car){scene.remove(car.root);freeTree(car.root)}
  player=vehicle(r.p.id);rival=vehicle(r.ai.id)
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
  const headlights=level===2||themes[level].night||themes[level].dusk
  player.update(p,place,dt,headlights);rival.update(ai,other,dt,headlights);rival.root.visible=ai.s-p.s>-5.1
  const speed=p.v/50
  slide+=(p.x-slide)*(dt===0?1:1-Math.exp(-6.8*dt))
  const intro=1-clamp(p.s/57,0,1),offset=portrait?Math.max(0,4.98/cam.aspect-5):.34,back=(portrait?7.1:6.45)+intro*offset,high=(portrait?2.29:2.245)+intro*offset*.31
  const a=route.at(p.s-back,slide*(portrait?.95:.84)*(1-intro*(portrait?1:.58)))
  const shimmy=(.018*speed**4+.022*(p.lastShift/.18)**3+r.collision)*(Math.random()-.5)*.8
  cam.position.set(a.x+shimmy,a.y+high+shimmy*.6,a.z)
  const yaw=(place.h+a.h)*.5+(route.at(p.s+9).h-place.h)*.37+p.slip*.084
  cam.rotation.set(-Math.atan(place.slope)-(portrait?.228:.158),-yaw,0,'YXZ')
  cam.fov=(portrait?68:56)+speed*4;cam.updateProjectionMatrix()
  city.update(p.s,cam,r.elapsed)
  if(r.elapsed-lastPuff>(.095-.06*p.drift)||lastPuff>r.elapsed){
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
