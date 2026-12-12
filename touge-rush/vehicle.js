import {bodies,details} from './chassis.js'
import * as T from './lib/three.module.min.js'
import {cars} from './race.js'
import {v,Batch,texture,shade} from './geometry.js'

export function vehicle(id){
 const root=new T.Group(),body=new T.Group(),b=new Batch(),trim=new Batch(),lights=new Batch()
 const ae=id===0,fd=id===1,custom=bodies[id],paint=cars[id].color,black='#101322',tire='#0c0d14',glass='#202944',steel='#abb6ce',w=custom?.w??(ae?.875:.941),L=cars[id].length/2
 const hi=custom?.hi??(ae?'#fff3e1':fd?'#ffe36a':'#ff765c'),low=custom?.low??(ae?'#9aa4c2':fd?'#b85f10':'#a8132d')
 root.add(body)
 // Continuous beltline and sculpted lower bumper, with a different body section for each chassis.
 const shape=custom?custom.body:ae?[[-L,.78,.59],[-1.93,.85,.68],[-1.55,w,.72],[-.8,w,.77],[.22,w,.79],[1.36,w,.815],[1.97,.85,.815],[L,.81,.77]]:
 fd?[[-L,.65,.48],[-2.10,.79,.58],[-1.83,.91,.68],[-1.33,.957,.76],[-1,.936,.74],[-.48,.887,.71],[.4,.89,.716],[.9,.922,.768],[1.32,.966,.82],[1.69,.946,.785],[2,.91,.73],[L,.80,.67]]:
 [[-L,.79,.55],[-2.02,.88,.635],[-1.34,.946,.7],[-.78,.92,.73],[.25,.916,.75],[1.26,.958,.789],[1.87,.907,.76],[L,.858,.747]]
 function ring([z,r,h]){
  let a=[[0,.135],[r*.92,.135],[r*.991,.215],[r,.408],[r,.49],[r*.995,h-.091],[r*.92,h-.016],[r*.7,h],[0,h+.009]]
  return a.map(([x,y])=>v(x,y,z))
 }
 let profile=shape.map(ring)
 for(const f of [-1,1]){
  let sides=profile.map(row=>row.map(pt=>v(pt.x*f,pt.y,pt.z)))
  for(let j=1;j<sides.length;j++){
   const a=sides[j-1],c=sides[j]
   for(let i=1;i<a.length;i++)b.q(a[i-1],c[i-1],c[i],a[i],[black,black,ae?black:low,ae?'#1c2131':shade(low,1.2),ae?'#c2cad8':paint,paint,hi,paint,shade(paint,1.06)][i])
  }
  for(const row of [sides[0],sides.at(-1)])for(let i=2;i<row.length;i++)b.tri(row[0],row[i-1],row[i],paint)
  // rocker stripe, door handle, mirrors and panel seams
  b.box(f*(w-.018),.183,-.03,.066,.093,2.11,ae?black:low)
  b.box(f*(w-.009),ae?.502:.452,.025,.023,ae?.057:.017,2.02,ae?black:low)
  b.box(f*(w-.01),.635,.49,.03,.045,.21,black)
  b.box(f*w,.797,-.52,.135,.047,.082,black)
  b.box(f*(w+.1),.843,-.52,.176,.101,.135,ae?black:paint)
  b.box(f*(w+.1),.848,-.447,.141,.071,.008,steel)
  b.box(f*(w-.005),.473,.694,.016,.406,.014,shade(low,.54))
 }
 const roof=custom?custom.roof:ae?[[-.85,.807,.76],[-.16,.672,1.253],[.017,.66,1.292],[.815,.659,1.283],[.946,.666,1.245],[1.917,.793,.81]]:
 fd?[[-.92,.81,.715],[-.24,.63,1.137],[.02,.595,1.207],[.37,.59,1.235],[.62,.619,1.194],[.919,.69,1.09],[1.59,.82,.795]]:
 [[-.88,.811,.72],[-.1,.639,1.202],[.05,.62,1.248],[.581,.62,1.253],[.74,.658,1.215],[1.74,.815,.759]]
 const deck=roof.map(([z,r,h])=>[v(-r,h-.026,z),v(-r*.79,h,z),v(0,h+.014,z),v(r*.79,h,z),v(r,h-.026,z)])
 for(let i=1;i<deck.length;i++){
  let row=deck[i-1],next=deck[i],isGlass=i===1||i>=5
  for(let j=1;j<row.length;j++)b.q(row[j-1],row[j],next[j],next[j-1],isGlass?(j===1||j===4?'#263453':'#3d4969'):id===5?'#11192b':(j===1||j===4?hi:paint),0,0,1,1,isGlass?'#101729':id===5?'#151d32':paint)
  for(let f of [-1,1]){
   const j=f===1?4:0
   const foot=a=>v((w-.064)*f,custom?.hip??(ae?.78:.721),a.z)
   b.q(row[j],next[j],foot(next[j]),foot(row[j]),glass,0,0,1,1,'#101624')
   b.rod(row[j],next[j],isGlass?.039:.026,(fd||id===5||id===6)?black:paint,5)
   b.rod(foot(row[j]),foot(next[j]),.024,black)
   if(i===3)b.rod(next[j],foot(next[j]),.042,black)
   if(i===4)b.rod(next[j],foot(next[j]),.025,black)
  }
 }
 // Rear windscreen lines, wiper, spoiler and badges.
 const last=deck.at(-1),upper=deck[4]
 for(let i=1;i<9;i++){
  let a=upper[0].clone().lerp(last[0],i/10),end=upper[4].clone().lerp(last[4],i/10)
  a.y+=.02;end.y+=.02
  const mid=upper[2].clone().lerp(last[2],i/10);mid.y+=.007
  b.rod(a,mid,.004,'#5b6081',3);b.rod(mid,end,.004,'#5b6081',3)
 }
 if(!fd&&id!==5)b.rod(v(-.35,last[2].y+.036,last[2].z-.05),v(.32,last[2].y+.148,last[2].z-.27),.016,black,5)
 if(custom)details(id,b,lights,L,paint)
 else {
 if(ae){b.box(0,.819,2.045,1.692,.055,.143,black);b.box(0,.846,2.043,1.69,.028,.141,paint)}
 else{
  const y=fd?1.116:.918
  for(const f of [-1,1]){
   b.rod(v(f*.681,.75,1.84),v(f*.774,y,2.017),fd?.069:.049,paint,6)
   b.box(f*.844,y,1.99,.028,.093,.308,paint)
  }
  b.box(0,y,2,1.735,.067,.242,paint)
  b.box(0,y-.026,2.124,1.68,.026,.017,low)
  if(fd)b.box(0,.764,1.884,1.63,.045,.43,paint)
 }
 b.box(0,.584,L-.008,w*1.902,.243,.075,black)
 b.box(0,.346,L-.005,w*1.919,.178,.093,ae?black:paint)
 b.box(0,.186,L-.017,w*1.83,.104,.092,black)
 b.box(0,.377,L+.055,.548,.267,.048,black)
 for(const f of [-1,1]){
  if(fd){
   for(const q of [.407,.656]){
    const x=f*q;b.rod(v(x,.573,L+.028),v(x,.573,L+.047),.104,'#740d25',16)
    for(let j=0;j<18;j++){
     const p=t=>v(x+.079*Math.cos(t*Math.PI/9),.573+.079*Math.sin(t*Math.PI/9),L+.051)
     lights.rod(p(j),p(j+1),.022,'#ff2839',4)
    }
    b.box(x,.58,L+.042,.096,.074,.014,'#ce1221')
   }
  }else{
   b.box(f*.536,.58,L+.039,.535,.171,.025,'#770e28')
   lights.box(f*.51,.61,L+.061,.433,.068,.017,'#ff2a38')
   lights.box(f*.546,.536,L+.06,.351,.038,.017,'#ff1728')
   b.box(f*.773,.589,L+.058,.087,.128,.019,'#ff8a26')
   b.box(f*.331,.531,L+.06,.075,.032,.021,steel)
   b.box(f*(w-.031),.595,L-.112,.046,.114,.173,'#bd1b30')
  }
  b.box(f*.623,.277,L+.045,.184,.03,.015,'#c71022')
  b.box(f*.582,.677,-L+.204,.324,.238,.277,ae?black:paint)
  b.box(f*.582,.688,-L+.06,.271,.149,.019,'#fff8ba')
 }
 b.box(0,.794,1.848,.36,.045,.024,'#c42334')
 }
 b.rod(v(-.556,.195,L-.13),v(-.556,.195,L+.138),.087,steel,12)
 b.rod(v(-.556,.195,L+.14),v(-.556,.195,L+.147),.072,black,12,.071)
 b.box(-.556,.195,L+.139,.104,.092,.002,black)
 if(id===5){b.rod(v(.556,.195,L-.13),v(.556,.195,L+.138),.087,steel,12);b.box(.556,.195,L+.138,.116,.103,.005,black)}
 // A single atlas for the registration and rear model lettering.
 const atlas=texture(512,256,c=>{
  c.fillStyle='#fffbea';c.fillRect(0,0,512,192);c.fillStyle='#123a34';c.textAlign='center';c.font='bold 46px sans-serif';c.fillText('群馬  5'+(id+2),256,54)
  c.font='bold 112px monospace';c.fillText(custom?.plate??['86-01','77-03','77-05'][id],262,166)
  c.fillStyle='#101322';c.fillRect(0,192,512,64);c.fillStyle='white';c.font='bold italic 54px sans-serif';c.fillText(custom?.badge??(ae?'T R U E N O':'R X - 7'),256,244)
 })
 function decal(y,z,w,h,lo,hi){trim.q(v(-w,y,z),v(w,y,z),v(w,y+h,z),v(-w,y+h,z),'#fff',0,lo,1,hi)}
 decal(.28,L+.082,.219,.179,.25,1);decal(id===4?.578:id===5?.576:.56,L+.079,.188,.066,0,.25)
 body.add(b.mesh(),trim.mesh(atlas))
 const lamp=lights.mesh();body.add(lamp)
 let wheels=[]
 const circle=new Batch()
 for(let j=0;j<24;j++){
  const rim=(r,n,x)=>v(x,Math.cos(n*Math.PI/12)*r,Math.sin(n*Math.PI/12)*r)
  circle.q(rim(.328,j,-.119),rim(.328,j,.12),rim(.328,j+1,.12),rim(.328,j+1,-.119),tire)
  for(const side of [-1,1]){
   const segment=(r,s,c,i=.12)=>circle.q(rim(r,j,side*i),rim(s,j,side*i),rim(s,j+1,side*i),rim(r,j+1,side*i),c)
   segment(.33,.24,tire);segment(.24,.222,steel);segment(.222,.054,j%(ae||id===6?3:4)?'#252735':ae?'#676b7a':id===4?'#fffcdb':id===3?'#555e7c':steel);segment(.054,0,steel)
  }
 }
 const wh=circle.mesh()
 for(const f of [-1,1])for(const ax of [-1,1]){
  const wheel=wh.clone()
  wheel.position.set(f*(w-.09),.334,custom?(ax<0?custom.front:custom.rear):ax*(ae?1.294:1.329));root.add(wheel);wheels.push(wheel)
 }
 const shadowMap=texture(128,256,(c,w,h)=>{c.fillStyle='black';c.filter='blur(6px)';c.fillRect(12,14,w-24,h-28)})
 const shadow=new T.Mesh(new T.PlaneGeometry(2.6,5.4),new T.MeshBasicMaterial({map:shadowMap,transparent:true,opacity:.82,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.049;root.add(shadow)
 const glowMap=texture(64,64,c=>{let g=c.createRadialGradient(32,32,0,32,32,31);g.addColorStop(0,'#ff6348');g.addColorStop(.34,'#fc172990');g.addColorStop(1,'#ff001100');c.fillStyle=g;c.fillRect(0,0,64,64)})
 let glow=new T.SpriteMaterial({map:glowMap,blending:T.AdditiveBlending,transparent:true,depthWrite:false})
 for(let f of [-1,1]){let s=new T.Sprite(glow);s.position.set(f*(id===4?.676:.533),custom?.tail??.586,L+.101);s.scale.set(1.14,.59,1);body.add(s)}
 const beam=texture(128,256,c=>{const g=c.createRadialGradient(64,224,2,64,224,207);g.addColorStop(0,'#ffeac3c2');g.addColorStop(1,'#ffe4c100');c.fillStyle=g;c.filter='blur(8px)';c.beginPath();c.moveTo(6,16);c.lineTo(122,16);c.lineTo(73,245);c.lineTo(55,245);c.fill()})
 const light=new T.Mesh(new T.PlaneGeometry(10,19),new T.MeshBasicMaterial({map:beam,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 light.rotation.x=-Math.PI/2;light.position.set(0,.103,-10.1);root.add(light)
 return {root,update(a,p,dt,night){
  root.position.set(p.x,p.y+.033,p.z)
  root.rotation.set(-Math.atan(p.slope)*Math.cos(a.slip),-p.h-a.slip-a.lateral*.017,0,'YXZ')
  body.rotation.z=.021*a.steer+.032*a.slip;body.rotation.x=a.braking?-.015:0
  glow.opacity=a.braking?.9:night?.51:.25;lamp.material.color.setScalar(a.braking?2.6:1.1)
  light.visible=night;light.material.opacity=.54
  for(const w of wheels){w.rotation.x-=a.v*dt/.33;w.rotation.y=w.position.z<0?.56*a.slip-.14*a.steer:0}
 }}
}
