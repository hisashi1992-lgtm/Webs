import {pack,stream} from './stream.js'
import * as T from 'three/src/Three.js'
import {Batch,group,add,white,tint,fleet} from './mesh.js'
import {random,UV} from './materials.js'
import {LEN,WIDTH,point,line,wrap,seed,circuit,corners,pitIn,pitBox,pitWidth,zones,zone,delta,clamp} from './track.js'
const P=Math.PI,metal=0x444257,concrete=0xbbb2ba,ink=0x191c32
let rnd,turq
const hot=0xfff3d4
const xyz=(p,x,y,z=0)=>[p.x-x*p.fz+z*p.fx,p.y+y-x*(p.bank||0),p.z+x*p.fx+z*p.fz]
const stripe=(b,p,q,x,X,h,color,uv)=>b.quad(xyz(p,x,h),xyz(p,X,h),xyz(q,X,h),xyz(q,x,h),color,uv)
function vert(b,p,x,w,y,h,color,uv,z=0){
 b.quad(xyz(p,x-w/2,y,z),xyz(p,x+w/2,y,z),xyz(p,x+w/2,y+h,z),xyz(p,x-w/2,y+h,z),color,uv)
}
function side(b,p,q,x,y,h,c,uv){
 if(x>0)[p,q]=[q,p]
 b.quad(xyz(p,x,y),xyz(q,x,y),xyz(q,x,y+h),xyz(p,x,y+h),c,uv)
}
// Test whole footprints, including the opposite leg of every hairpin.
// Extra samples protect the pit apron, entry and exit even around the lap seam.
export function clearance(){
 const cells=new Map(),size=40
 function put(p,r){
  const key=Math.floor(p.x/size)*1000+Math.floor(p.z/size)
  if(!cells.has(key))cells.set(key,[])
  cells.get(key).push({x:p.x,z:p.z,r})
 }
 for(let s=0;s<LEN;s+=2){
  put(point(s),12.25)
  if(s>pitIn-23||s<224)put(point(s,15.5),6.3)
 }
 return ([x,y,z],radius=0)=>{
  const reach=radius+13
  for(let i=Math.floor((x-reach)/size);i<=Math.floor((x+reach)/size);i++)
   for(let j=Math.floor((z-reach)/size);j<=Math.floor((z+reach)/size);j++){
    const bucket=cells.get(i*1000+j)
    if(bucket)for(const p of bucket)if((p.x-x)**2+(p.z-z)**2<(p.r+radius)**2)return false
   }
  return true
 }
}
function tree(b,p,x,h,alpine){
 const base=xyz(p,x,-1),head=xyz(p,x,h)
 b.rod(base,head,.21,0x504035,4,.13)
 const foliage=alpine?[0x20403e,0x2a5148,0x356157]:[0x294c36,0x437248,0x659052]
 const w=h*(alpine?.24:.35)
 if(alpine){
  for(let i=0;i<3;i++)b.rod(xyz(p,x,h*(.22+i*.21)),xyz(p,x,h*(.66+i*.22)),w*(1-.18*i),foliage[i],6,.065)
 }else{
  b.rod(xyz(p,x,h*.36),xyz(p,x,h*.75),w*.39,foliage[0],6,w)
  b.rod(xyz(p,x,h*.75),head,w,foliage[1],6,w*.53)
  b.rod(head,xyz(p,x,h*1.1),w*.53,foliage[2],6,.02)
  for(const k of [-1,1]){
   const branch=xyz(p,x+w*k*.64,h*.73)
   b.rod(xyz(p,x,h*.45),branch,w*.39,foliage[0],5,w*.59)
   b.rod(branch,xyz(p,x+w*k*.59,h*(.89+.08*k)),w*.59,foliage[1],5,w*.09)
  }
 }
}
function palm(b,p,x,h){
 let base=xyz(p,x,-1),head=xyz(p,x+1,h)
 b.rod(base,head,.225,0x694134,5,.145)
 for(let i=0;i<11;i++){
  const r=2.4+rnd()*1.85,a=i*P*2/11,u=Math.sin(a),v=Math.cos(a),w=.55
  const tip=add(head,u*r,rnd()*2.7-1.8,v*r)
  let L=add(head,u*r*.51-w*v,1.2+rnd()*.45,v*r*.51+w*u),R=add(L,w*v*2,-.17,-w*u*2),M=add(L,w*v,.19,-w*u)
  let c=[0x173f40,0x35614a,0x203539,0x41624a,0x223733][i%5]
  b.tri(head,L,M,c);b.tri(M,L,tip,tint(c,.84));b.tri(head,M,R,tint(c,1.2));b.tri(R,M,tip,c)
 }
}
function light(b,a,p,x){
 let s=Math.sign(x)
 b.rod(xyz(p,x,0),xyz(p,x,16),.142,0x66637a,5,.084)
 b.rod(xyz(p,x,15),xyz(p,x-s*1.33,16),.092,metal,4)
 vert(b,p,x-s,3.98,15.84,1.48,ink)
 for(let j=0;j<2;j++)vert(b,p,x-s,3.76,16+j*.61,.49,[0xbed5ec,0xbed5ec,hot,hot],undefined,-.04)
 for(let j=-1;j<=1;j++)vert(b,p,x-s+j*.94,.075,15.92,1.35,metal,undefined,-.06)
 vert(a,p,x-s,8.8,12.8,7.65,0xb3daff,UV.glow,-.17)
 return xyz(p,x-s,16.55,-.17)
}
function stand(b,d,s,x,count,free){
 for(let i=0;i<count;i++){
   let p=point(s+i*20),q=point(s+(i+1)*20),sign=Math.sign(x)
   let sideX=x+sign*13
   const center=xyz(point(s+i*20+10),x+6*sign,0)
   let radius=0
   for(const a of [p,q])for(const offset of [x-4*sign,sideX+3*sign]){
    const v=xyz(a,offset,0)
    radius=Math.max(radius,Math.hypot(center[0]-v[0],center[2]-v[2]))
   }
   if(!free(center,radius+.35))continue
   b.quad(xyz(p,x,-.8),xyz(q,x,-.8),xyz(q,x,3),xyz(p,x,3),0x67627b)
   d.quad(xyz(p,x,3),xyz(q,x,3),xyz(q,sideX,12),xyz(p,sideX,12),white,UV.crowd)
   b.quad(xyz(p,sideX,0),xyz(q,sideX,0),xyz(q,sideX,14),xyz(p,sideX,14),metal)
   b.rod(xyz(p,x,2),xyz(p,sideX,12.3),.19,concrete,4)
   b.rod(xyz(p,x,0),xyz(p,x,15.7),.13,0xe9e3db,5)
   const L=xyz(p,x-sign*4,16),R=xyz(q,x-sign*4,16),L2=xyz(p,sideX+3*sign,14),R2=xyz(q,sideX+3*sign,14)
   const M=xyz(point(s+(i+.5)*20),x+5*sign,22+rnd()*2)
   const tent=(a,bp,edge,peak)=>{
     const k=b.v(a,edge);b.v(bp,edge);b.v(M,peak)
     b.idx.push(k,k+1,k+2)
   }
   tent(L,R,0xa8bdce,0x3f475f);tent(L,L2,0x727995,0x32354a)
   tent(R,R2,0x8590ac,0x3c445d);tent(L2,R2,0x4d5772,0x232a40)
   // Tension ribs and a recessed line of lights under each canopy.
   for(const t of [.25,.5,.75]){
     const tip=L.map((v,k)=>v*(1-t)+R[k]*t)
     const end=M.map((v,k)=>v*.92+tip[k]*.08)
     b.quad(add(tip,0,-.18,0),tip,M,add(end,0,-.12,0),[0x47546e,0x8e9eb7,0x435069,0x2c3047])
   }
   b.rod(L,R,.14,0x546384,4)
   const S=xyz(p,x+sign*.25,15.2),T=xyz(q,x+sign*.25,15.2)
   b.quad(S,T,add(T,0,.21,0),add(S,0,.21,0),[0x49556d,0x49556d,0xffebcd,0xffebcd])
   b.quad(add(S,0,.21,0),add(T,0,.21,0),add(T,0,.29,0),add(S,0,.29,0),hot)
   const A=add(L,0,-.34,0),B=add(R,0,-.34,0)
   b.quad(A,B,R,L,[0x435567,0x435567,0x98e8f0,0x98e8f0])
   b.quad(add(A,0,-.1,0),add(B,0,-.1,0),B,A,0xc3ffff)
   b.rod(xyz(p,x,12),L,.11,0xefe2e4,5)
   b.rod(xyz(p,x,12),M,.09,0xfaf3e3,4)
   side(d,p,q,x,1,1.95,white,UV.ads[i%3])
   b.rod(xyz(p,x,3.1),xyz(q,x,3.1),.074,hot,4)
 }
}
function tower(b,d,p,x,h,w,free){
 for(let i=0;i<6&&!free(xyz(p,x,0),w*.51);i++)x+=24*Math.sign(x)
 if(!free(xyz(p,x,0),w*.51))return
 let [X,Y,Z]=xyz(p,x,-12),r=w/2
 for(let k=0;k<3;k++){
   let R=r*(1-.16*k),hi=h*(k===2?.17:.42),top=Y+hi
   let n=6
   for(let j=0;j<n;j++){
    let u=j*2*P/n,v=(j+1)*2*P/n,A=[X+Math.cos(u)*R,Y,Z+Math.sin(u)*R],B=[X+Math.cos(v)*R,Y,Z+Math.sin(v)*R]
    d.quad(A,B,add(B,0,hi,0),add(A,0,hi,0),tint(white,.73+.17*Math.cos(u)),UV.glass)
    b.quad(add(A,0,hi,0),add(B,0,hi,0),add(B,0,hi+.52,0),add(A,0,hi+.52,0),k===2?hot:0x967f88)
   }
   b.box(X,top,Z,R*1.39,.53,R*1.39,0x32324a)
   Y=top+.52
 }
 b.rod([X,Y,Z],[X,Y+h*.12,Z],.19,metal,4);b.box(X,Y+h*.12,Z,.6,.7,.6,0xff5566)
}
function bridge(b,d,s,uv){
 const p=point(s)
 for(let x of [-11.05,11.05]){
   b.rod(xyz(p,x,0),xyz(p,x,8),.31,metal,5)
   b.rod(xyz(p,x,4.5),xyz(p,x*.64,7),.18,concrete,4)
 }
 vert(b,p,0,21.8,5.95,2.54,ink)
 vert(d,p,0,10.56,6.05,2.305,white,uv,-.05)
 for(const x of [-8,8])vert(d,p,x,5.1,6.61,1.35,white,UV.ads[0],-.05)
 b.rod(xyz(p,-10.9,5.98),xyz(p,10.9,5.98),.077,turq,4)
 if(s===6){
  vert(b,p,0,4.6,4.45,1.49,0x101221,undefined,-.09)
  for(let n=0;n<5;n++)for(let j=0;j<2;j++)vert(b,p,(n-2)*.83,.49,4.62+j*.606,.475,0x550b19,undefined,-.11)
 }
}
function pitBuilding(b,d,s){
 let p=point(s),q=point(s+20)
 side(d,p,q,20.5,0,4.6,white,UV.garage)
 side(d,p,q,21.24,4.6,7.5,white,UV.hotel)
 for(let i=0;i<3;i++){
  let y=4.6+3.65*i
  side(b,p,q,19.5,y,.5,[0x5a5c74,0x5a5c74,0xbfcad6,0xbfcad6])
  side(b,p,q,19.48,y,.075,hot)
  stripe(b,p,q,19.5,34,y,0x646275)
 }
 b.rod(xyz(p,20.1,0),xyz(p,20.1,12),.18,concrete,4)
 side(d,p,q,19.4,12,2,white,s>LEN-80&&s<LEN-26?UV.team:UV.ads[0])
 b.rod(xyz(p,19.39,14),xyz(q,19.39,14),.082,turq,4)
 
}
function marina(b,d,free){
 // Curved illuminated hotel canopy surrounding the marina crossing.
 let c
 for(let x of [62,88,112,142,176,-96,-130,-165]){
  let v=point(4395,x)
  if(free([v.x,0,v.z],74)){c=v;break}
 }
 if(!c)return
 for(let j=0;j<26;j++){
  const t=j/26*2*P,a=(j+1)/26*2*P
  let pt=(u,x,y)=>[c.x+Math.cos(u)*(38+x),y,c.z+Math.sin(u)*(65+x)]
  let A=pt(t,0,0),B=pt(a,0,0)
  d.quad(A,B,pt(a,0,22),pt(t,0,22),white,UV.hotel)
  for(let i=0;i<5;i++)b.rod(pt(t,1,4*i+4),pt(a,1,4*i+4),.31,0xdab8aa,4)
  for(let i=0;i<4;i++){
   let shell=(u,m)=>pt(u,3+5*Math.sin(m*P*.25),16+12*m*.25+3*Math.cos(3*u)+2*Math.cos(7*u))
   d.quad(shell(t,i),shell(a,i),shell(a,i+1),shell(t,i+1),white,UV.shell)
  }
 }
 for(let k=0;k<12;k++){
   let p=point(4284+k*2.2),q=point(4284+(k+1)*2.2)
   stripe(b,p,q,-23,32,10,0x38304a)
   if(!k||k===11)vert(d,p,0,62,10,7,white,UV.shell)
   if(k%3===0)b.rod(xyz(p,-20,9.88),xyz(p,26,9.88),.09,0xf597ff,4)
 }
}
function yacht(b,p,x){
 let y=0
 const tail=xyz(p,x,1,-7),nose=xyz(p,x,1,9)
 for(let s of [-1,1]){
  let a=xyz(p,x+s*2.6,1.76,-7),q=xyz(p,x+s*2.5,1.7,5)
  b.quad(a,q,xyz(p,x+s*2.3,-.1,5),xyz(p,x+s*2.4,-.1,-7),0xf4dccc)
  b.tri(q,nose,add(nose,0,1.1,0),0xf7d5b3)
  b.quad(xyz(p,x+s*2,1.7,-5),xyz(p,x+s*2,1.7,4),xyz(p,x+s*1.4,3.6,1),xyz(p,x+s*1.4,3.6,-3),0x35324b)
  b.rod(xyz(p,x+s*1.4,3.7,-4),xyz(p,x+s*1.4,3.7,2),.24,white)
 }
 b.rod(xyz(p,x,1),xyz(p,x,9),.078,hot,4);b.tri(xyz(p,x,8),xyz(p,x,5),xyz(p,x,6,-3),0xffce97)
}
// One-metre light table. The road and the paint sample the same fixtures.
// Baking the lobes here also handles the non-uniform spacing in the pit lane.
function lighting(){
 const left=new Float32Array(LEN),right=new Float32Array(LEN)
 function lamp(s,x){
   const target=x<0?left:right
   for(let j=-38;j<=38;j++){
     const k=wrap(s+j),l=Math.exp(-j*j/275)
     target[k]=Math.max(l,target[k])
   }
 }
 function sample(array,d){
   const i=d|0
   return array[i]+(d-i)*(array[(i+1)%LEN]-array[i])
 }
 function illumination(s,x){
   const d=wrap(s),a=sample(left,d),b=sample(right,d)
   return Math.min(1,(a+b)*.78+clamp(x/23,-.45,.45)*(b-a))
 }
 return {left,right,lamp,illumination}
}
function roadSection(road,p,s,scale){
 const v=s*scale,centre=line[wrap(s)|0]
 // Additional inner lanes keep wet light pools separate from the dry line.
 for(const x of [-1,-.56,0,.56,1]){
   road.v(xyz(p,x*WIDTH+centre*(1-Math.abs(x)),0),white,.5+.5*x,v)
 }
}
export function buildTrack(m,paint=0xcf1425,software=null){
 rnd=random(seed)
 const streamed=software!==null,accelerated=software===false
 // Shared tree templates. Object transforms are built once per visible stand.
 const trees=new Batch(),origin={x:0,y:0,z:0,fx:0,fz:-1}
 if(accelerated){
   if(circuit.id==='yas'||circuit.id==='sepang')palm(trees,origin,0,10)
   else tree(trees,origin,0,10,circuit.id==='spielberg')
 }
 const template=accelerated?trees.mesh(m.plain):null
 rnd=random(seed)
 const free=clearance(),yas=circuit.id==='yas',sepang=circuit.id==='sepang',alpine=circuit.id==='spielberg',woods=!yas&&!sepang
 turq=yas?0x119fae:sepang?0x138e79:alpine?0x075ea5:0x168146
 const field=yas?0x957d73:sepang?0x48834b:alpine?0x60925a:0x517751
 const stands=yas?[1165,1265,1365,2443,2543,3445,3545,3645,3745]:
   sepang?[295,1100,2340,3790,4290,4390,4510,4610,4710,4810]:
   alpine?[265,1100,1200,1900,2000,3500,3800]:[490,590,1690,1790,2300,3690,4900,5000,5100]
 const bridges=yas?[6,421,1190,1515,2220,2700,3350,3840,4700]:
    [6,...circuit.zones.map(z=>z[0]-56),...corners.filter((s,i)=>i%4===0).map(s=>s-81)]
 const peak=corners.filter(s=>{for(let i=-56;i<=56;i+=8)if(Math.abs(point(s+i).k)>.009)return true;return false})
 const world=new T.Group(),chunks=[],step=96,lights=lighting()
 for(let start=0;start<LEN;start+=step){
  let end=Math.min(start+step,LEN)
  if(LEN-start<5)break
  if(LEN-end<5)end=LEN
  const road=new Batch(),b=new Batch(),d=new Batch(),a=new Batch(),track=new Batch()
  const detail=new Batch(),da=new Batch(),plants=[],lamps=[]
  rnd=random(seed+start*13)
  for(let s=start;s<end;s+=4){
   let next=Math.min(end,s+4),p=point(s),q=point(next)
   // Split at the moving racing line. The colour interpolation spans
   // whole lamp intervals and wraps exactly at the start/finish seam.
   const V=Math.round(LEN/23)/LEN
   if(s===start)roadSection(road,p,s,V)
   const L=road.data.length/8-5
   roadSection(road,q,next,V)
   for(let n=L;n<L+4;n++)road.idx.push(n,n+1,n+6,n,n+6,n+5)
   for(let sideSign of [-1,1]){
    const z=sideSign
    let pit=z>0&&(s>pitIn-22||s<222),wall=pit?Math.min(pitWidth(wrap(next)),pitWidth(s)):0
    let turn=Math.abs(p.k)>.003
    let W=z*WIDTH,C=W+z*.98,R=z*10.9,B=z*11.14
    stripe(b,p,q,W-.17*z,W,.02,white)
    // Small reflective studs, alternating kerb shadows and edge strips.
    if(!pit&&s%12===0)stripe(detail,p,point(s+.92),W-z*.42,W-z*.24,.022,0xf7ecb4)
    if(turn){
      stripe(detail,p,q,W,C,.017,s%8===0?0xd91b2b:0xf6efeb)
      side(detail,p,q,C,.018,.035,0x604053)
    }
    stripe(b,p,q,W,C,0,turn?(s%8===0?0xdf2235:0xffefe6):turq)
    if(!turn&&s%12===0){
     const to=point(Math.min(end,s+12))
     if(Math.abs(to.k)<.003)stripe(detail,p,to,C-z*.19,C-z*.09,.014,tint(turq,1.55))
    }
    const kerb=turn?tint(turq,1.18):tint(turq,.8)
    stripe(b,p,q,C,R,0,[kerb,tint(kerb,.37),tint(kerb,.37),kerb])
    if(pit){
      stripe(track,p,q,R,21,-.007,0xa09ca8,[0,s/11,1,next/11])
      if(wall<1)stripe(track,p,q,C,15,.013,0xa5a0ae,[0,s/7,1,next/7])
      stripe(b,p,q,12.6,12.73,.02,white)
      stripe(b,p,q,16.02,16.13,.02,0xffdd46)
    }
    if(!pit||wall>.99){
      side(b,p,q,R,-.42,1.51,[0x606477,0x606477,0xcac4bf,0xcac4bf])
      stripe(b,p,q,R,B,1.09,0xe4dfdb)
      side(b,p,q,R-z*.026,.048,.182,turq)
    }
    if(!pit||wall>.99){
     if(s%16===0&&s+16<=end&&(!pit||pitWidth(wrap(s+16))>.99)){
       const t=point(s+16)
       let adv=zone(s)?2:Math.floor(s/160)%4
       if(Math.abs(p.k)<.015)side(d,p,t,R-z*.11,.27,.76,white,UV.ads[adv])
       if(!pit&&Math.abs(p.k)<.009)side(da,p,t,B,1.04,2.48,white,UV.fence)
     }
    }
    if(!pit){
     // Keep spectator terrain inside the local bend radius.
     const outer=t=>z*clamp(.82/Math.max(.001,t.k*z),12.2,31)
     b.quad(xyz(p,B,-.24),xyz(p,outer(p),-.26),xyz(q,outer(q),-.26),xyz(q,B,-.24),turn&&yas?0x4b8c97:field)
    }
    if(pit){
      side(b,p,q,20.6,-.4,1.1,0x5a6678)
      stripe(b,p,q,20.6,21,.73,0xc5bfc4)
      if(s<222&&s>95)side(b,p,q,20.6,.71,1.35,0x176684)
    }
   }
  }
  for(let s=start;s<end;s+=48){
    let p=point(s)
    const straight=s>LEN-245||s<224
    const isStand=straight||stands.some(a=>s>=a-21&&s<a+102)
    if(!straight||s%96===0){lights.lamp(s,-13.28);lamps.push(light(b,a,p,-13.28))}
    if(s%96===0){
      const d=s+(straight?25:23),x=straight?20.5:13.24
      lights.lamp(d,x);lamps.push(light(b,a,point(d),x))
    }
    if(!straight&&!isStand){
      if(yas&&s>320&&s<4200&&s%96===0)tower(b,d,p,-115-rnd()*35,26+rnd()*34,16+rnd()*15,free)
      for(let k=0;k<4;k++){
       const loc=point(s+k*12),S=k%2?1:-1,dist=S*(19+rnd()*7),h=7+6*rnd()
       if(free(xyz(loc,dist,0),5.4)){
        if(woods||!yas||s<4130||s>4490){
         if(accelerated)plants.push(new T.Matrix4().makeScale(.98,h/10,.98).setPosition(...xyz(loc,dist,0)))
         else if(woods)tree(detail,loc,dist,h,alpine)
         else palm(detail,loc,dist,h)
        }
       }
       const bx=S*(35+rnd()*5),bank=xyz(loc,bx,-.25)
       if(free(bank,7)){
        if(woods||sepang)tree(b,loc,bx,h*1.17,alpine)
        else b.box(...bank,11,1.85+rnd()*3,6,0x364344)
       }
      }
    }
    if(yas){
     if(s>=3770&&s<4090&&free(xyz(p,-27,0),10))yacht(b,p,-27)
     if((s>500&&s<1100||s>1650&&s<2250||s>2730&&s<3400||s>3820&&s<4080)&&s%96===0)tower(b,d,p,72+rnd()*72,18+rnd()*42,14+rnd()*15,free)
    }else if(alpine||sepang){
     if(s%96===0)for(const k of [-1,1]){
       const x=k*(170+46*rnd()),base=xyz(p,x,-p.y-11)
       if(free(base,103)){
        const h=18+rnd()*(alpine?56:17),mid=xyz(p,x+4,h*.68)
        b.rod(base,mid,99,alpine?0x526580:0x3f6052,9,50)
        b.rod(mid,xyz(p,x+9,h),50,alpine?0x677d8c:0x546e53,9,9)
       }
     }
    }
   }
  function at(s,fn){if(s>=start&&s<end)fn()}
  for(let s of bridges)at(s,()=>bridge(b,d,s,UV.ads[(s===6?1:s%3)]))
  for(let [s,e] of zones){
   at(s,()=>{
    let p=point(s);stripe(b,p,point(s+.46),-8.55,8.55,.017,0x39dfbe)
    for(let j of [-1,1]){vert(d,p,10.51*j,1.63,1.11,1.18,white,UV.drs);b.rod(xyz(p,j*10.51,0),xyz(p,j*10.51,1.2),.065,metal)}
   })
  }
  for(let t of peak)for(let j=0;j<3;j++){
   let s=t-50*(j+1)
   at(s,()=>{let x=point(t+13).k<0?10.55:-10.55,p=point(s);vert(d,p,x,1.6,1.16,.92,white,UV.dist[j]);b.rod(xyz(p,x,0),xyz(p,x,1.1),.054,ink)})
  }
  for(let s=LEN-194;s<LEN+129;s+=20)at(wrap(s),()=>pitBuilding(b,d,s))
  for(let s of [LEN-227,LEN-127,LEN-27,73,...stands])
   at(wrap(s),()=>stand(b,d,s,-21,5,free))
  at(161,()=>stand(b,d,173,-21,3,free))
  at(0,()=>{
    for(let j=0;j<2;j++)for(let i=0;i<34;i++)stripe(b,point(.4*j),point(.4*(j+1)),i*.5-8.5,i*.5-8,.023,(i+j)%2?white:0x191b25)
    if(yas)for(let j=0;j<7;j++)tower(b,d,point(238+j*10),65+rnd()*77,27+rnd()*51,14+rnd()*12,free)
  })
  at(pitIn,()=>{vert(d,point(pitIn),9.7,1.8,1.5,.95,white,UV.dist[3])
    vert(d,point(pitIn+58),15.9,8.4,4.85,1.32,white,UV.pit)
    for(let x of [11.15,20.05])b.rod(xyz(point(pitIn+58),x,0),xyz(point(pitIn+58),x,6),.13,ink,5)
  })
  at(pitBox,()=>{
   const start=point(pitBox-4),end=point(pitBox+4)
   stripe(b,start,end,14.6,19.2,.038,[0x333344,0x45485d,0x252938,0x292939])
   for(const x of [-1,1]){
     stripe(b,start,end,16.9+2.1*x,16.9+2.3*x,.041,paint)
     stripe(b,start,end,16.9+1.97*x,16.9+2.04*x,.043,white)
     for(const axle of [-1.67,1.77]){
       const s=pitBox+axle
       stripe(b,point(s-.7),point(s+.7),16.9+1.63*x,16.9+2.26*x,.044,tint(paint,.78))
       for(const dz of [-.44,.44])stripe(b,point(s+dz),point(s+dz+.054),16.9+.61*x,16.9+1.41*x,.045,0xffd45f)
       stripe(b,point(s-.38),point(s+.38),16.9+1.38*x,16.9+1.42*x,.045,0xffd45f)
     }
     for(let i=0;i<3;i++){
       const s=pitBox-3.82+i*.33
       b.quad(xyz(point(s),16.9+x*.359,.046),xyz(point(s+.143),16.9+x*.36,.046),
         xyz(point(s+.325),16.9,.046),xyz(point(s+.182),16.9,.046),white)
     }
   }
   stripe(b,point(pitBox+2.8),point(pitBox+2.94),14.87,18.96,.049,0xffd724)
   side(d,point(pitBox-7),point(pitBox+7),19.91,3.34,1.98,white,UV.team)
  })
  if(yas)at(4350,()=>marina(b,d,free))
  for(let j=0;j<20;j++){
    let s=LEN-6-8*j,x=(j%2?1:-1)*2.65
    at(s,()=>{
      for(const side of [-1,1]){
       const x0=x+side*.9
       stripe(a,point(s-2.36),point(s+2.2+.22*(j%4)),x0-.22,x0+.22,.018,white,UV.rubber)
   }
   let p=point(s+2.95),q=point(s+3.075)
      stripe(b,p,q,x-1.39,x+1.39,.026,white)
      for(let j of [-1,1])stripe(b,point(s-1.7),q,x+1.28*j,x+1.39*j,.022,0xf9f5e7)
      stripe(b,point(s+1.64),point(s+1.75),x-1.29,x+1.29,.024,0xf7d046)
    })
  }
  const base=group(m,{plain:b,road,decal:d,track,alpha:a})
  const near=streamed?new T.Group():group(m,{plain:detail,alpha:da})
  if(plants.length){
    const canopy=new T.InstancedMesh(template.geometry,m.plain,plants.length)
    plants.forEach((mat,index)=>canopy.setMatrixAt(index,mat))
    canopy.computeBoundingSphere();near.add(canopy)
  }
  world.add(base,near)
  chunks.push({base,near,lamps,s:(start+end)/2,p:point((start+end)/2),
    foliage:streamed?pack(detail):null,fences:streamed?pack(da):null,slot:null})
 }
 const floor=new Batch()
 for(let x=-1260;x<1800;x+=180)for(let z=-1980;z<1440;z+=180)
   floor.quad([x,-1,z],[x+180,-1,z],[x+180,-1,z+180],[x,-1,z+180],yas&&z>=360&&x<140?0x20788a:field)
 const land=floor.mesh(m.plain);land.renderOrder=.8;world.add(land)
 const preload=streamed?stream(world,m,chunks,software):null
 world.updateMatrixWorld(true)
 world.traverse(o=>{o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false})
 let climate
 return {world,chunks,illumination:lights.illumination,light(night,rain){
  const next=Number(night)+2*Number(rain)
  if(next===climate)return
  climate=next
  // Static per-vertex light pools cost no extra render pass. The fallback
  // reads the very same colours from the versioned attribute on upload.
  const color=new T.Color(),meters=LEN/Math.round(LEN/23)
  for(const {base} of chunks){
   const road=base.children.find(c=>c.material===m.road||c.material===m.wet)
   if(!road)continue
   const {color:rgb,uv}=road.geometry.attributes
   for(let j=0;j<rgb.count;j++){
    const x=uv.getX(j)*2-1,s=wrap(Math.round(uv.getY(j)*meters))
    const l=lights.left[s]*(1-x)*.5,r=lights.right[s]*(1+x)*.5
    const under=yas?clamp(Math.min(s-4278,4317-s)/8,0,1):0
    const edge=x*x,outer=Math.abs(x)>.7
    const light=(l+r)*(outer?.63:1.1)
    const level=night?(rain?.41:.51)+(rain?.55:.44)*light:rain?.76:.95
    const base=level-.10*edge+.022*Math.cos(2*P*s*37/LEN)
    const warm=r*(rain?.2:.12),cool=l*(rain?.25:.12)
    color.setRGB(clamp(base+warm+(night?0:.049)+under*.28,0,1.24),
                 clamp(base+.056+.04*l-under*.10,0,1.2),clamp(base+(night?.155:.035)+cool+under*.31,0,1.35),T.SRGBColorSpace)
    rgb.setXYZ(j,color.r,color.g,color.b)
   }
   rgb.needsUpdate=true
  }
 },show(s,p,far,v=0,quality={near:200}){
  if(preload)this.active=preload(s,v,quality)
  for(let c of chunks){
   const ds=delta(c.s-s),sq=(p.x-c.p.x)**2+(p.z-c.p.z)**2
   c.base.visible=ds> -82&&ds<far+58||sq<(far*.77)**2
   c.near.visible=ds> -75&&ds<quality.near+48
  }
 }}
}
// The left pair faces the other way. Rotate one shared model so that the
// stance and tool line up with the axle on either side, without a mirror scale.
function mechanic(m,paint,trim){
 const segments=m.paint?7:5
 const b=new Batch(),black=0x131521,cloth=tint(paint,.83)
 function section(rows,n){
  let old
  for(const [y,cx,w,d,c,visor] of rows){
    const first=b.data.length/8
    for(let i=0;i<n;i++){
     const a=i*P*2/n,u=Math.cos(a),v=Math.sin(a)
     let shade=tint(c,.87+.14*v+.17*Math.sin(3*a))
     if(visor&&u>.14)shade=tint(visor,.9+.33*v)
     const j=b.v([-(cx+w*u),y,d*v],shade)
     if(old!==undefined){
       const k=(i+1)%n
       if(w)b.idx.push(old+i,j,first+k)
       b.idx.push(old+i,first+k,old+k)
     }
    }
    old=first
  }
 }
 section([[.31,-.035,.113,.154,black],[.424,.001,.133,.162,black],[.453,.004,.137,.165,trim],
   [.474,.011,.138,.164,cloth],[.682,.066,.164,.21,paint],[.749,.078,.159,.2,paint],[.794,.095,.083,.132,black]],m.paint?8:6)
 section([[.758,.128,.103,.108,black],[.795,.135,.16,.147,black],[.847,.14,.179,.156,paint],
   [.862,.14,.182,.162,trim,0x0b101b],[.956,.128,.186,.164,paint,0x263957],[.97,.127,.174,.158,white,0x8ec5df],
   [.988,.123,.173,.158,black],[1.049,.127,.144,.135,paint],[1.088,.122,.079,.084,paint],[1.098,.123,0,0,trim]],m.paint?12:10)
 for(const j of [-1,1]){
   const f=j>0?.31:.16
   const knee=[-f,.238,j*.206],ankle=[.13,.09,j*.193]
   b.rod([0,.41,j*.106],knee,.105,cloth,6,.087)
   b.rod(knee,ankle,.087,tint(paint,.54),6,.064)
   b.rod([-(f-.03),.272,j*.207],[-(f+.04),.218,j*.207],.095,black,6)
   b.box(.147,.065,j*.193,.252,.11,.14,black)
   b.box(.146,.017,j*.193,.246,.024,.141,0x505462)
   const shoulder=[-.085,.684,.193*j],elbow=[-.132,.499,.254*j],hand=[-.42,.405,.074*j]
   b.rod(shoulder,elbow,.098,cloth,segments,.077)
   b.rod(elbow,hand,.08,paint,segments,.055)
   b.rod([-.289,.447,.151*j],[-.326,.437,.133*j],.072,trim,segments)
   b.rod([-.363,.425,.11*j],hand,.064,black,segments)
   b.rod(hand,[-.464,.417,.044*j],.065,black,segments)
   b.rod([-.076,.72,.191*j],[-.106,.642,.229*j],.076,trim,segments)
   b.box(-.057,.927,.152*j,.077,.082,.031,black)
   b.box(-.055,.939,.169*j,.04,.032,.009,trim)
 }
 b.rod([-.33,.427,0],[-.508,.427,0],.062,metal,7)
 b.rod([-.508,.427,0],[-.606,.427,0],.047,0xb6b8bd,7)
 b.rod([-.388,.425,0],[-.31,.286,0],.03,black,4)
 return b.mesh(m.plain)
}
export function crew(m,paint=0xe71016,trim=0xffdc32){
 const team=new T.Group(),people=[],model=mechanic(m,paint,trim)
 const shadows=new Batch()
 const batch=m.paint?fleet(model,m.plain,4):null
 if(batch)team.add(batch)
 for(const x of [-1,1])for(const z of [-1.772,1.67]){
   const obj=batch?new T.Object3D():model.clone()
   obj.rotation.set(0,x<0?P:0,0,'ZYX')
   if(!batch)team.add(obj)
   people.push({x,z,obj})
   const a=x*2
   shadows.quad([a-.62,.004,z+.51],[a+.62,.004,z+.51],[a+.62,.004,z-.51],[a-.62,.004,z-.51],white,UV.shadow)
 }
 // One flat quad per mechanic, kept on the ground while the wheel gun rises.
 const shade=shadows.mesh(m.alpha)
 shade.renderOrder=1;team.add(shade)
 const p=point(pitBox,16.9);team.position.set(p.x,p.y+.05,p.z);team.rotation.y=p.yaw
 return {team,update(r){
   team.visible=Math.abs(delta(r.p.s-pitBox))<68&&!!r.box
   if(!team.visible)return
   const k=r.pit==='stop'?clamp(Math.min(2.2-r.stop,r.stop)*4,0,1):0
   const swap=r.pit==='stop'?Math.sin(P*clamp((2.2-r.stop-.39)/1.37,0,1)):0
   const reach=2.46-.799*k+.405*swap
   shade.scale.x=reach*.5
   let i=0
   for(const {x,z,obj} of people){
     obj.position.set(x*reach,.029*k+.005*k*Math.sin(r.time*18),z)
     obj.rotation.z=-x*.106*k
     if(batch){obj.updateMatrix();batch.setMatrixAt(i++,obj.matrix)}
   }
   if(batch)batch.instanceMatrix.needsUpdate=true
 }}
}
