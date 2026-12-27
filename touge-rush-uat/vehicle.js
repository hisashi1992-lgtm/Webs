import * as T from './lib/three.module.min.js'
import {cars} from './race.js'
import {v,Batch,texture} from './geometry.js'
import {bodies} from './chassis.js'
import {finish} from './finish.js'
import {shell,cabin,spoiler} from './shell.js'

// Both pairs use the same rotating geometry. The radius sets the rotation
// rate, the opening in the fender and the ride height.
function wheel(spec,map){
 const ring=new Batch(),R=spec.radius,W=spec.tyre/2,r=spec.rim
 const P=(x,y,n)=>v(x,Math.sin(n*Math.PI/10)*y,Math.cos(n*Math.PI/10)*y)
 const profile=[[-W,.912*R],[-W*.78,R],[W*.78,R],[W,R*.92],[W,r],[W-.009,r*.957]]
 const bands=['#191a23','#17171e','#292931','#15151c','#777b86']
 for(let j=0;j<20;j++){
  for(let i=1;i<profile.length;i++){
   const [x,y]=profile[i-1],[z,h]=profile[i]
   // A white swatch at the corner of the rim texture tints the tyre walls.
   ring.q(P(x,y,j),P(z,h,j),P(z,h,j+1),P(x,y,j+1),bands[i-1],.513,.487,.513,.487)
  }
  const p=P(W-.009,r*.957,j),q=P(W-.009,r*.957,j+1),i=ring.pos.length/3
  const vertex=a=>ring.pt(a,new T.Color(0xffffff),.625+a.z/r*.122,.375+a.y/r*.122)
  vertex(p);vertex(q);vertex(v(W-.009,0,0));ring.idx.push(i,i+1,i+2)
 }
 return ring.mesh(map)
}
function exhaust(b,L,[x,y,r,h=r]){
 const offset=.059+.063*(Math.abs(x)/.6)**2
 const pt=(i,k,z)=>v(x+r*k*Math.cos(i*Math.PI/8),y+h*k*Math.sin(i*Math.PI/8),L+z-offset)
 b.box(x,y+.007,L-.268,r*2.35,h*2.23,.231,'#11121a')
 for(let j=0;j<16;j++){
  const col=['#9296a1','#becbe0','#eef4ff','#c3d6ea','#63738b','#e8ebf4','#97a2bb','#545e71','#3c4354','#a8b1c5','#637195','#394154','#222a36','#262935','#373e4a','#858693'][j]
  b.q(pt(j,1,-.248),pt(j+1,1,-.248),pt(j+1,1,.05),pt(j,1,.05),col)
  b.q(pt(j,1,.05),pt(j+1,1,.05),pt(j+1,.827,.051),pt(j,.827,.051),col)
  b.tri(pt(j,.83,.05),pt(j+1,.83,.05),v(x,y,L+.044-offset),'#07070d')
 }
}
export function vehicle(id){
 const root=new T.Group(),body=new T.Group(),b=new Batch(),trim=new Batch(),lights=new Batch()
 const spec=bodies[id],L=cars[id].length/2,atlas=finish(id,spec)
 root.add(body)
 const centre=shell(id,spec,L,b,trim,lights)
 cabin(id,spec,b,trim)
 spoiler(id,spec,L,b,lights)
 for(const tip of spec.tips)exhaust(b,L,tip)
 const paint=b.mesh(),panels=trim.mesh(atlas),lamp=lights.mesh()
 body.add(paint,panels,lamp)
 const wheels=[],wh=wheel(spec,atlas)
 for(const f of [-1,1])for(const z of [spec.front,spec.rear]){
  const copy=wh.clone()
  copy.position.set(f*(spec.w-spec.tyre/2-.008),spec.radius,z);copy.scale.x=f;copy.rotation.order="YXZ"
  root.add(copy);wheels.push(copy)
 }
 // Soft contact at the tyres, fading out before the end of the bumper.
 const shadowMap=texture(128,256,(c,w,h)=>{
  const g=c.createRadialGradient(w/2,h/2,4,w/2,h/2,64)
  c.save();c.translate(0,-128);c.scale(1,2)
  g.addColorStop(0,'#000000ed');g.addColorStop(.58,'#000000ad')
  g.addColorStop(1,'#00000000')
  c.fillStyle=g;c.fillRect(0,60,w,140);c.restore()
  c.filter='blur(6px)';c.fillStyle='#030208dd'
  c.beginPath();c.roundRect(17,25,w-34,h-50,18);c.fill()
  c.filter='blur(2px)';c.fillStyle='#000'
  for(const z of [spec.front,spec.rear])for(let x of [24,104])
   c.fillRect(x-7,120+z*256/(L*2+.64),14,16)
 })
 const shadow=new T.Mesh(new T.PlaneGeometry(2*spec.w+.59,2*L+.64),new T.MeshBasicMaterial({map:shadowMap,transparent:true,opacity:.83,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.022;root.add(shadow)
 const glowMap=texture(64,64,c=>{let g=c.createRadialGradient(32,32,0,32,32,31);g.addColorStop(0,'#ff5838');g.addColorStop(.34,'#fb0b2280');g.addColorStop(1,'#ff001100');c.fillStyle=g;c.fillRect(0,0,64,64)})
 const glow=new T.SpriteMaterial({map:glowMap,blending:T.AdditiveBlending,transparent:true,depthWrite:false})

 for(const f of [-1,1]){
  const spr=new T.Sprite(glow);spr.position.set(f*centre.x,centre.y,centre.z)
  spr.scale.set(id===4?.54:.76,.39,1);body.add(spr)
 }
 const beam=texture(128,256,c=>{const g=c.createRadialGradient(64,224,2,64,224,207);g.addColorStop(0,'#ffeac3c2');g.addColorStop(1,'#ffe4c100');c.fillStyle=g;c.filter='blur(8px)';c.beginPath();c.moveTo(6,16);c.lineTo(122,16);c.lineTo(73,245);c.lineTo(55,245);c.fill()})
 const light=new T.Mesh(new T.PlaneGeometry(10,19),new T.MeshBasicMaterial({map:beam,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 light.rotation.x=-Math.PI/2;light.position.set(0,.103,-10.1);root.add(light)
 return {root,glow,update(a,p,dt,night){
  root.position.set(p.x,p.y+.018,p.z)
  root.rotation.set(-Math.atan(p.slope)*Math.cos(a.slip),-p.h-(a.spinYaw||0)-a.slip-a.lateral*.017,0,'YXZ')
  body.rotation.z=.038*a.steer+.032*a.slip;body.rotation.x=a.braking?-.035:0
  const brightness=night?.64:1
  paint.material.color.setScalar(brightness);panels.material.color.setScalar(brightness)
  glow.opacity=a.braking?.81:night?.56:.085;lamp.visible=!!a.braking
  light.visible=night;light.material.opacity=.54
  for(const w of wheels){w.rotation.x-=a.v*dt/spec.radius;w.rotation.y=w.position.z<0?.28*a.slip-.32*a.steer:0}
 }}
}
