import {v} from './geometry.js'

// Keep clear of both carriageways, including their curved approaches.
const crossings=[
 [106,'walk'],[655,'walk'],[878,'walk'],[1610,'rail'],[1835,'road'],
 [2382,'road'],[2666,'road'],[3000,'road'],[3298,'walk'],[3807,'walk']
]
export function nearCrossing(s,padding=0){
 return crossings.some(([at,type])=>Math.abs(s-at)<padding+(type==='walk'?4:13))
}

// Each crossing has a single rigid frame. A post on the far side therefore
// meets the same deck as the near one, regardless of the grade underneath.
function crossing(s,type,{route,solid,tiles,glows}){
 const walk=type==='walk',rail=type==='rail',urban=s<648
 const a=route.at(s),turn=walk?0:rail?.28:-.29,angle=a.h+turn
 const cs=Math.cos(angle),sn=Math.sin(angle)
 const pt=(x,y,z=0)=>v(a.x+x*cs-z*sn,a.y+y,a.z+x*sn+z*cs)
 function box(x,y,z,w,h,d,paint){
  const p=pt(x,y,z)
  solid.box(p.x,p.y,p.z,w,h,d,paint,angle)
 }
 function slab(x,low,high,w,d,paint,z=0){box(x,(low+high)/2,z,w,high-low,d,paint)}
 // Short spans keep the underside intact when the software camera passes
 // under an oblique deck and the far end is behind the near plane.
 function across(x1,x2,y,z,h,d,tint){
  const count=Math.ceil((x2-x1)/24),w=(x2-x1)/count
  for(let i=0;i<count;i++)box(x1+(i+.5)*w,y,z,w,h,d,tint)
 }
 function sign(i,x,y,z,w,h){
  const u=i%4*.25,t=1-Math.floor(i/4)*.125
  tiles.q(pt(x-w/2,y-h/2,z),pt(x+w/2,y-h/2,z),pt(x+w/2,y+h/2,z),pt(x-w/2,y+h/2,z),
   '#ffffff',u+.002,t-.123,u+.248,t-.002)
 }
 function light(x,y,z,size){
  const r=size*.5
  glows.q(pt(x-r,y-r,z),pt(x+r,y-r,z),pt(x+r,y+r,z),pt(x-r,y+r,z),'#ffead5')
 }
 const top=walk?6.32:rail?8.1:9.34,depth=walk?3.64:rail?7.32:11.4
 const left=walk?-10.55:-153,right=walk?(urban?10.55:20.5):153
 const ground=-a.y-.7
 const front=depth*.5
 // Recessed soffit, cap beam, fascia and a continuous rail.
 across(left,right,top-.38,0,.76,depth,'#566682')
 across(left,right,top-.84,0,.43,depth*.78,'#313e60')
 across(left,right,top-.06,0,.16,depth+.13,walk?'#42adcd':'#ffba62')
 across(left,right,top+.45,0,.9,depth,'#344361')
 across(left,right,top+.92,0,.09,depth+.08,'#b8c9db')
 for(const z of [-1,1])across(left,right,top-.98,z*depth*.29,.28,.35,'#23304a')
 for(const x of [-4,0,4,9,14]){
  if(x>right-2)continue
  box(x,top-1.09,0,1.5,.12,.31,'#fff1d8')
  light(x,top-1.15,.25,3.1)
 }
 if(walk){
  // Enclosed stair towers meet the pavement at both ends. The double
  // return flights and the lit landing windows are visible from the road.
  for(const x of [left,right]){
   const h=top+2.92,inner=x<0?1:-1
   slab(x,ground,h,3.87,5.45,'#465676')
   slab(x,ground,.36,4.19,5.8,'#252f4a')
   box(x,h+.06,0,4.46,.29,5.97,'#708ba6')
   box(x,h-.16,0,4.11,.13,5.72,'#67d6de')
   for(const side of [-1,1]){
    slab(x+side*1.78,ground,h,.32,5.68,'#7f93a8')
    slab(x+side*1.47,ground,h,.11,5.53,'#17243f')
   }
   const rise=(top-ground)/2
   for(let i=0;i<=2;i++){
    const low=i===2?top:ground+rise*i,floor=i===2?2.48:rise-.22
    slab(x,low+.12,low+floor,2.78,.15,'#182b4c',2.77)
    for(let k=-1;k<=1;k++){
     slab(x+k*.84,low+.32,low+floor-.17,.74,.06,(k+i)%2?'#396589':'#49799b',2.88)
    }
    if(i!==2)solid.rod(pt(x-1.3,low+(i?floor:.26),2.97),pt(x+1.3,low+(i?.26:floor),2.97),.105,'#9daabb',4)
    box(x,low+floor,2.96,2.78,.098,.11,'#ffe1a2')
    box(x+inner*1.96,low+floor*.54,0,.115,.62,4.68,'#293d61')
   }
   box(x,top+1.37,2.97,2.49,.72,.13,'#13789b')
   for(let i=0;i<5;i++)box(x-.81+i*.35,top+1.13+i*.113,3.05,.4,.12,.052,'#f7f6e6')
   light(x,top+2.41,3.06,1.49)
  }
  across(left,right,top+2.81,0,.32,4.21,'#24456c')
  across(left,right,top+2.62,0,.08,4.04,'#ffeebc')
  const parts=Math.ceil((right-left-3.8)/2.18),width=(right-left-3.8)/parts
  for(let i=0;i<parts;i++){
   const x=left+1.9+i*width
   box(x,top+1.71,front-.08,.12,1.86,.17,'#b6c8d8')
   solid.rod(pt(x,top+.97,front),pt(x+width,top+2.61,front),.056,'#6b9fb8')
   if(i%3===1)light(x+.4,top+2.56,front+.12,1.54)
  }
  sign(s<200?26:s<700?9:s<900?18:15,0,top+1.34,front+.12,8.4,2.44)
  return
 }
 // Put the outer piers beyond the opposing traffic and the inner piers
 // beyond the left shoulder. The crosshead bears directly on the girders.
 for(const side of [-1,1])for(let j=0;j<6;j++){
  const x=side*((side<0?10.2:21.5)+24*j)
  slab(x,ground,top-2.06,2.06,depth*.5,'#5a6b86')
  slab(x,top-2.18,top-1.02,3.92,depth*.83,'#7789a4')
  slab(x,ground,ground+1.41,3.12,depth*.65,'#344660')
  box(x-.63,(top-2.1+ground)/2,depth*.25+.02,.2,top-2.1-ground,.06,'#3a4e6a')
 }
 // On the approach to the last S-bend we see along a cross street.
 // Carry each end down to grade on a retaining wall, beyond the last pier.
 for(const side of [-1,1]){
  const start=side<0?left:right
  for(let i=0;i<8;i++){
   const x=start+side*i*24,X=x+side*24
   const y=top-(top-ground+1)*ease(i/8),Y=top-(top-ground+1)*ease((i+1)/8)
   const strip=(l,r,h,H,paint)=>solid.q(pt(x,y+h,l),pt(x,y+H,r),pt(X,Y+H,r),pt(X,Y+h,l),paint)
   strip(-front,front,.96,.96,'#617389')
   if(i<3){
    strip(-front,front,-.84,-.84,'#2e3a55')
    slab(x,ground,y-1.44,1.95,depth*.49,'#526685')
    slab(x,y-1.62,y-.72,3.85,depth*.82,'#76879d')
   }else if(i===3)slab(x,ground,y-.7,1.92,depth,'#51647e')
   for(const dir of [-1,1]){
    const z=dir*front
    if(i>=3)solid.q(pt(x,ground,z),pt(X,ground,z),pt(X,Y-.84,z),pt(x,y-.84,z),'#344563')
    strip(z,z,-.84,0,'#576783')
    strip(z,z,0,.96,'#344361')
    strip(z+dir*.04,z+dir*.04,-.14,.02,rail?'#42adcd':'#ffba62')
    strip(z+dir*.04,z+dir*.04,.88,.96,'#b8c9db')
   }
   if(i>3&&y>ground+1.5)slab(x,ground,y-.82,.62,depth+.18,'#546584')
  }
 }
 if(rail){
  for(let j=-3;j<=3;j++){
   const x=j*14.25
   box(x,top+2.49,0,14.06,3.2,3.45,'#adbdcb')
   sign(24,x,top+2.49,1.76,13.94,3.14)
   box(x,top+4.26,0,9.6,.36,2.44,'#778596')
  }
 }else{
  for(let x=-145;x<150;x+=5)box(x,top+.51,front+.05,.11,.78,.12,'#7385a1')
  for(let x=-138;x<150;x+=12){
   box(x,top+.85,front+.1,.54,.09,.09,'#fff6c7')
   light(x,top+.86,front+.22,1.86)
  }
 }
}

// The higher ramp passes above the three transverse bridges. Its height is
// absolute, so the lower highway rising and falling cannot cut through it.
const ease=t=>(1-Math.cos(Math.PI*Math.max(0,Math.min(1,t))))*.5
function rampPath(s){
 const t=Math.max(0,Math.min(2,(s-2142)/456))
 const x=-2-29*Math.cos(Math.PI*2*t)
 const y=28*ease((s-2016)/378)-5*ease((s-2652)/300)-23*ease((s-3012)/264)
 return {x,y}
}
export function nearRamp(s,side,dist){
 if(s<1992||s>3300)return false
 for(const delta of [-24,0,24])if(side*rampPath(s+delta).x>dist-7)return true
 return false
}
function ramp(s,{route,solid,glows}){
 const n=s+3,head=rampPath(s),tail=rampPath(n)
 function pt(q,b,h){
  const t=q===s?head:tail,a=route.at(q,t.x+b)
  return v(a.x,t.y+h,a.z)
 }
 const surface=(l,r,h,H,paint)=>solid.q(pt(s,l,h),pt(s,r,H),pt(n,r,H),pt(n,l,h),paint)
 surface(-4,4,-1.48,-1.48,'#293753')
 surface(-4,4,0,0,'#3d4e66')
 for(const side of [-1,1]){
  const x=4*side
  surface(x,x,-1.48,.78,'#6d809f')
  surface(x+side*.018,x+side*.018,.46,.64,'#ffc677')
  surface(x-side*.24,x,.78,.78,'#9eafc2')
  surface(side*2.75,side*2.75,-1.85,-1.47,'#16243c')
  surface(side*2.75,side*3.3,-1.85,-1.85,'#354866')
  surface(side*3.3,side*3.3,-1.85,-1.47,'#213151')
 }
 // At a crossing the two decks have independent supports.
 if(s%27!==0||head.y<2||nearCrossing(s,6))return
 const x=head.x,y=head.y,a=route.at(s,x)
 // Straddle the highway on the four long diagonal spans. The crossbeam
 // sits beneath the upper girders and the legs stand outside both roads.
 if([2268,2484,2727,2916].includes(s)){
  const mid=route.at(s,5.3)
  solid.box(mid.x,y-2.69,mid.z,33.4,1.77,2.64,'#627995',a.h)
  solid.box(mid.x,y-3.46,mid.z,33.46,.2,2.72,'#3d506d',a.h)
  for(const d of [-9.95,20.55]){
   const p=route.at(s,d)
   solid.box(p.x,y/2-2,p.z,2.26,y-2.94,2.4,'#506381',a.h)
   solid.box(p.x,y-3.82,p.z,2.8,.79,2.6,'#8997ab',a.h)
   solid.box(p.x,.24,p.z,3.2,1.39,3.4,'#394a66',a.h)
  }
  return
 }
 if(x> -10.4&&x<21.1)return
 solid.box(a.x,y/2-1.52,a.z,2.32,y-1.76,2.5,'#536481',a.h)
 solid.box(a.x,y-2.25,a.z,7.15,1.05,3.42,'#8292ae',a.h)
 solid.box(a.x,.26,a.z,3.88,1.04,4,'#3f5165',a.h)
 const b=pt(s,3.67,.8)
 solid.rod(b,pt(s,3.67,4.85),.086,'#7f94a3')
 solid.rod(pt(s,3.67,4.8),pt(s,2.62,5.07),.085,'#c4c9bf')
 glows.q(pt(s,.58,3),pt(s,4.66,3),pt(s,4.66,7.08),pt(s,.58,7.08),'#ffd286')
}
export function bridges(start,end,ctx){
 for(const [s,type] of crossings)if(s>=start&&s<end)crossing(s,type,ctx)
 for(let s=Math.max(start,2016);s<Math.min(end,3276);s+=3)ramp(s,ctx)
}
