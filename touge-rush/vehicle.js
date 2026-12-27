import * as T from './lib/three.module.min.js'
import {dimensions} from './dimensions.js'
import {v,Batch,texture} from './geometry.js'
import {bodies} from './chassis.js'
import {finish} from './finish.js'
import {myvi} from './myvi.js'
import {shell,cabin,spoiler} from './shell.js'

// Both pairs use the same rotating geometry. The radius sets the rotation
// rate, the opening in the fender and the ride height.
function wheel(spec,map,ink){
 const ring=new Batch(),R=spec.radius,W=spec.tyre/2,r=spec.rim
 const P=(x,y,n)=>v(x,Math.sin(n*Math.PI/10)*y,Math.cos(n*Math.PI/10)*y)
 const profile=[[-W,.912*R],[-W*.78,R],[W*.78,R],[W,R*.92],[W,r],[W-.009,r*.957]]
 const bands=ink?['#10101c','#121523','#343444','#101019','#868bad']:['#191a23','#17171e','#292931','#15151c','#777b86']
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
export function vehicle(id,nightRun=false,gpu=true){
 const ink=nightRun&&id!==4&&id!==5
 const root=new T.Group(),body=new T.Group(),b=new Batch(),trim=new Batch(),lights=new Batch()
 const spec=bodies[id],dim=dimensions[id],L=dim.modelLength/2,atlas=finish(id,spec,ink)
 root.add(body)
 // Both retractable headlights share one pivot and one draw call.
 const hinge=spec.lamps??spec.ae86Lamps
 const pods=hinge?new Batch():null
 let centre
 if(id===11)centre=myvi(spec,L,b,trim,lights)
 else{
  centre=shell(id,spec,L,b,trim,lights,ink,pods)
  cabin(id,spec,b,trim,ink)
  spoiler(id,spec,L,b,lights,ink)
 }
 for(const tip of spec.tips)exhaust(b,id>=7?L+.078:L,tip)
 // The shared skin atlas is the unadorned body (mirrors are in paint).
 // Measure the procedural panels rather than trusting their nominal width.
 let minZ=Infinity,maxZ=-Infinity,halfWidth=0
 for(const part of [b,trim])for(let i=0;i<part.pos.length;i+=3){
  const x=part.pos[i],z=part.pos[i+2]
  minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)
  if(part===trim)halfWidth=Math.max(halfWidth,Math.abs(x))
 }
 const sourceRoof=Math.max(...spec.roof.map(r=>r[2]+(id===11?r[3]:0)))
 const sx=dim.width/(2*halfWidth),sy=dim.height/sourceRoof
 body.scale.set(sx,sy,1)
 // Preserve the wheelbase exactly. Split the remaining length between the
 // two overhangs in their original ratio so the wheel arches stay aligned.
 const frontOverhang=spec.front-minZ,rearOverhang=maxZ-spec.rear
 const overScale=(dim.length-dim.wheelbase)/(frontOverhang+rearOverhang)
 const front=-dim.length/2+frontOverhang*overScale,rear=front+dim.wheelbase
 const wbScale=dim.wheelbase/(spec.rear-spec.front)
 const mapZ=z=>z<spec.front?front+(z-spec.front)*overScale:
  z>spec.rear?rear+(z-spec.rear)*overScale:front+(z-spec.front)*wbScale
 const warp=(batch,origin=0)=>{
  const mapped=mapZ(origin)
  for(let i=2;i<batch.pos.length;i+=3)batch.pos[i]=mapZ(batch.pos[i]+origin)-mapped
 }
 // Static meshes use world-local Z. Moving lamp meshes are hinge-local.
 for(const batch of [b,trim,lights]){
  for(let i=2;i<batch.pos.length;i+=3)batch.pos[i]=mapZ(batch.pos[i])
 }
 if(pods)warp(pods,hinge.z)
 centre.z=mapZ(centre.z)
 const paint=b.mesh(),panels=trim.mesh(atlas),lamp=lights.mesh()
 body.add(paint,panels,lamp)
 let setPopups
 if(pods){
  const pivot=pods.mesh()
  pivot.position.set(0,hinge.y,mapZ(hinge.z))
  body.add(pivot)
  setPopups=t=>{pivot.rotation.x=hinge.angle*t}
 }
 const glint={value:0}
 if(ink){
  // The highlights travel along the actual body panels as a lamp passes.
  for(const mat of [paint.material,panels.material]){
   if(id===11)mat.customProgramCacheKey=()=>"myvi2017"
   mat.onBeforeCompile=shader=>{
    shader.uniforms.sweep=glint
    shader.vertexShader='varying vec3 panel;\n'+shader.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\n panel=position;')
    shader.fragmentShader='varying vec3 panel;uniform float sweep;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float edge=smoothstep(.60,.82,abs(panel.x));
     float top=smoothstep(.58,1.22,panel.y);
     float seam=smoothstep(.71,.82,abs(panel.x))*(1.-smoothstep(.815,.87,abs(panel.x)));
     float stripe=abs(panel.z-.75*panel.x+.42*panel.y-sweep);
     float shine=(1.-smoothstep(.025,.19,stripe))*.47+(1.-smoothstep(.2,.89,stripe))*.15;
     outgoingLight*=1.-.18*edge;
     outgoingLight+=vec3(.31,.48,.84)*(${id===11?".036":".23"}*seam+.051*edge)*smoothstep(.28,.84,panel.y);
     outgoingLight+=vec3(1.,.69,.34)*shine*(top+.39*edge);
     #include <opaque_fragment>`)
   }
  }
 }
 const wheels=[],axles=[front,rear]
 for(let i=0;i<2;i++){
  const tyre=dim.tyres[i],wh=wheel(tyre,atlas,ink)
  for(const f of [-1,1]){
   const copy=wh.clone()
   copy.position.set(f*dim.tracks[i]/2,tyre.radius,axles[i])
   copy.scale.x=f;copy.rotation.order="YXZ";copy.userData.radius=tyre.radius;copy.userData.front=i===0
   root.add(copy);wheels.push(copy)
  }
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
  for(let i=0;i<2;i++)for(const f of [-1,1]){
   const x=w/2+f*dim.tracks[i]/2*w/(dim.width+.59)
   c.fillRect(x-7,h/2+axles[i]*h/(dim.length+.64)-8,14,16)
  }
 })
 const shadow=new T.Mesh(new T.PlaneGeometry(dim.width+.59,dim.length+.64),new T.MeshBasicMaterial({map:shadowMap,transparent:true,opacity:.83,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.022;root.add(shadow)
 const glowMap=texture(64,64,c=>{let g=c.createRadialGradient(32,32,0,32,32,31);g.addColorStop(0,'#ff5838');g.addColorStop(.34,'#fb0b2280');g.addColorStop(1,'#ff001100');c.fillStyle=g;c.fillRect(0,0,64,64)})
 const glow=new T.SpriteMaterial({map:glowMap,blending:T.AdditiveBlending,transparent:true,depthWrite:false})

 for(const f of [-1,1]){
  const spr=new T.Sprite(glow);spr.position.set(f*centre.x,centre.y,centre.z)
  spr.scale.set(id===11?.72:ink?1.06:id===4?.54:.76,id===11?.32:ink?.429:.39,1);body.add(spr)
  if(ink){
   const streak=new T.Sprite(glow)
   streak.position.copy(spr.position);streak.scale.set(id===11?.98:1.38,.052,1);body.add(streak)
  }
 }
 const beam=texture(128,256,c=>{const g=c.createRadialGradient(64,224,2,64,224,207);g.addColorStop(0,'#ffeac3c2');g.addColorStop(1,'#ffe4c100');c.fillStyle=g;c.filter='blur(8px)';c.beginPath();c.moveTo(6,16);c.lineTo(122,16);c.lineTo(73,245);c.lineTo(55,245);c.fill()})
 const light=new T.Mesh(new T.PlaneGeometry(10,19),new T.MeshBasicMaterial({map:beam,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 light.rotation.x=-Math.PI/2;light.position.set(0,.103,-10.1-(dim.length-4.22)/2);root.add(light)
 return {root,glow,setPopups,dimensions:dim,rearAxle:rear,update(a,p,dt,night){
  if(setPopups)setPopups(night?1:0)
  root.position.set(p.x,p.y+.018,p.z)
  root.rotation.set(-Math.atan(p.slope)*Math.cos(a.slip),-p.h-(a.spinYaw||0)-a.slip-a.lateral*.017,0,'YXZ')
  body.rotation.z=.038*a.steer+.032*a.slip;body.rotation.x=a.braking?-.035:0
  if(ink){
   const lampDistance=night?((a.s+18)%36)-18:16
   glint.value=lampDistance*.74
   const pool=Math.max(0,1-Math.abs(lampDistance)/12)
   if(night)paint.material.color.setRGB(.54+.43*pool,.64+.25*pool,.93-.09*pool)
   else paint.material.color.setScalar(1)
   panels.material.color.copy(paint.material.color)
  }else{
   const brightness=night?.64:1
   paint.material.color.setScalar(brightness);panels.material.color.setScalar(brightness)
  }
  glow.opacity=a.braking?(ink?.96:.81):night?(ink?.63:.56):.085
  lamp.visible=!!a.braking||ink&&!!night
  if(ink)lamp.material.color.setRGB(a.braking?1.15:.89,a.braking?1:.26,a.braking?1:.31)
  light.visible=night&&(!nightRun||!gpu);light.material.opacity=.54
  for(const w of wheels){w.rotation.x-=a.v*dt/w.userData.radius;w.rotation.y=w.userData.front?.28*a.slip-.32*a.steer:0}
 }}
}
