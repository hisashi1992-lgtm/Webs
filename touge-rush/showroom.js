import * as T from './lib/three.module.min.js'
import {cars,clamp} from './race.js'
import {garageEnvelope,dimensionLabel} from './dimensions.js'
import {texture,freeTree} from './geometry.js'
import {vehicle} from './vehicle.js'

import {garageIds,badges} from './lineup.js'
const stage=()=>texture(1024,1024,(c,w,h)=>{
 const sky=c.createLinearGradient(0,0,0,h)
 for(const [p,col] of [[0,'#080c17'],[.21,'#1a2231'],[.48,'#414b5c'],[.56,'#546072'],[.65,'#353d4c'],[.91,'#10141f'],[1,'#0b0d15']])sky.addColorStop(p,col)
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 const g=c.createRadialGradient(512,540,4,512,540,680)
 g.addColorStop(0,'#bed9ff4f');g.addColorStop(.55,'#4b5a7700');g.addColorStop(1,'#060812af')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 c.lineWidth=1.1;c.strokeStyle='#d4e7ff14'
 for(let x=-8;x<=8;x++){
  c.beginPath();c.moveTo(512+x*61,556);c.lineTo(512+x*232,915);c.stroke()
 }
 for(let y of [560,574,595,623,664,726,823]){c.fillStyle='#d4e7ff12';c.fillRect(0,y,w,1)}
})

// Uses the race renderer. Only the selected car is built; idle frames cost nothing.
export function showroom(renderer,initial,leave,nightRun=false){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(25,1,.19,40)
 scene.background=stage()
 scene.fog=new T.Fog(0x202737,30,40)
 const $=id=>document.getElementById(id)
 const view=$('studio'),switches=$('models'),brake=$('testBrake'),lights=$('testLights')
 const events=new AbortController(),ids=garageIds()
 function on(target,type,fn){target.addEventListener(type,fn,{signal:events.signal})}
 let car,id,angle=-2.43,tilt=.166,active=null,frame=0,lit=false
 let raised=true,opening=1,lastTime=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function draw(now){
  frame=0
  // Only render extra frames while the two lamps are actually moving.
  if(car.setPopups){
   const target=raised?1:0
   const step=reduced.matches?1:clamp((now-lastTime)/360,0,1)
   opening+=clamp(target-opening,-step,step)
   car.setPopups(opening*opening*(3-2*opening))
   if(opening!==target){lastTime=now;repaint()}
  }
  const ratio=cam.aspect,d=9.4,a=Math.abs(Math.sin(angle)),b=Math.abs(Math.cos(angle))
  const {length:span,width:envelope,height:h}=garageEnvelope
  const depth=span/2*b+envelope/2*a
  const width=(span*a+envelope*b)/(d-2.04*Math.pow(b,6))
  const height=(h+depth*Math.sin(tilt)*1.54)/(d-depth*.75)
  const screenHeight=Math.max(width/ratio/.85,height/(innerHeight<510?.55:.574))
  cam.fov=2*Math.atan(screenHeight/2)*180/Math.PI
  cam.position.set(0,.64+d*Math.sin(tilt),d*Math.cos(tilt))
  cam.lookAt(0,.76,0);cam.updateProjectionMatrix()
  car.root.rotation.y=-angle
  // Only the red lenses remain visible at grazing angles.
  car.glow.opacity=(lit?.59:.035)*clamp((Math.cos(angle)-.56)*2.55,0,1)
  // Centre the projected extremities, even when the nearest corner is offset.
  const z=cars[id].length/2-.06,x=cars[id].width/2
  let min=1,max=-1
  for(const f of [-1,1])for(const j of [-1,1]){
   const u=f*x*Math.cos(angle)-j*z*Math.sin(angle),t=f*x*Math.sin(angle)+j*z*Math.cos(angle)
   min=Math.min(min,u/(d-t));max=Math.max(max,u/(d-t))
  }
  car.root.position.x=-(min+max)*d*.47
  renderer.render(scene,cam)
 }
 function repaint(){if(!frame)frame=requestAnimationFrame(draw)}
 function resize(){
  const w=innerWidth,h=innerHeight,k=Math.min(Math.max(devicePixelRatio,1.25),2,Math.sqrt(1980000/(w*h)))
  cam.aspect=w/h
  renderer.setSize(Math.round(w*k),Math.round(h*k),false)
  repaint()
 }
 function illuminate(){
  car.update({v:0,slip:0,lateral:0,steer:0,braking:lit},{x:0,y:0,z:0,slope:0,h:0},0,false)
  brake.setAttribute('aria-pressed',String(lit))
  repaint()
 }
 function removeCar(){
  if(!car)return
  scene.remove(car.root);freeTree(car.root)
 }
 function select(i){
  if(i===id)return
  removeCar()
  id=i;car=vehicle(i,nightRun);scene.add(car.root)
  // Keep the same turntable angle, tilt and lens when switching models.
  lights.hidden=!car.setPopups
  lights.setAttribute('aria-pressed',String(raised))
  opening=raised?1:0
  $('modelName').textContent=cars[i].name
  $('make').textContent=cars[i].brand+' '+cars[i].driver+'  ·  '+cars[i].drive+(i===11?'  ·  2017':'')
  $('sizeReadout').textContent=dimensionLabel(i)+' (L × W × H)'
  ids.forEach((n,j)=>switches.children[j].setAttribute('aria-pressed',String(n===i)))
  illuminate()
 }
 function close(pick){
  events.abort();cancelAnimationFrame(frame);removeCar();scene.background.dispose()
  view.hidden=true;leave(pick)
 }
 switches.style.setProperty('--count',ids.length)
 switches.replaceChildren(...ids.map(i=>{
  const key=document.createElement('button')
  key.dataset.car=i;key.textContent=badges[i];key.setAttribute('aria-label',cars[i].name)
  on(key,'click',()=>select(i))
  return key
 }))
 const turn=$('turntable')
 on(turn,'pointerdown',e=>{
  if(active)return
  active={x:e.clientX,y:e.clientY,id:e.pointerId}
  turn.setPointerCapture(e.pointerId)
 })
 on(turn,'pointermove',e=>{
  if(active?.id!==e.pointerId)return
  angle-=(e.clientX-active.x)*Math.PI*1.6/Math.min(940,innerWidth)
  tilt=clamp(tilt+(e.clientY-active.y)*.003,.015,.555)
  active.x=e.clientX;active.y=e.clientY;repaint()
 })
 on(turn,'lostpointercapture',()=>{active=null})
 on(turn,'dblclick',()=>{angle=0;tilt=.086;repaint()})
 on(lights,'click',()=>{
  raised=!raised
  lights.setAttribute('aria-pressed',String(raised))
  lastTime=performance.now()
  repaint()
 })
 on(brake,'click',()=>{lit=!lit;illuminate()})
 on($('useCar'),'click',()=>close(id))
 on($('dismissStudio'),'click',()=>close(null))
 on(window,'resize',resize)
 on(window,'keydown',e=>{
  if(e.code==='Escape'){close(null);return}
  if(!e.code.startsWith('Arrow'))return
  e.preventDefault()
  if(e.code==='ArrowLeft'||e.code==='ArrowRight')angle+=e.code==='ArrowLeft'?.135:-.135
  else tilt=clamp(tilt+(e.code==='ArrowUp'?.035:-.035),.015,.555)
  repaint()
 })
 select(initial);resize();view.hidden=false
 $('dismissStudio').focus({preventScroll:true})
}
