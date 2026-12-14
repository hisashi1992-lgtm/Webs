import {CLOCK,features,blocked,ground,doubleDecker} from './places.js';
import {stationName} from './forecourt.js';
import {insidePier} from './ferry.js';
import {oceanUV,waterfront} from './geo.js';
import {onRoof,oceanPlace,roofStart} from './ocean.js';
import {Batch} from './engine.js';
import {seed,clamp,TAU} from './art.js';
import {shore,coast,begin,end,road,roadNear,lane,basis,statue,dock,areas,R,CUT,bridge,sideStreet,roadNames} from './geo.js';
import {memorial,piazza,avenue,buildings,street} from './scenery.js';
const steel=0x1c2132,chrome=0xac95a5,gold=0xffbb67;
const mod=(x,n)=>(x%n+n)%n;
export const greenAt=t=>t%20>=10&&t%20<18;
export function location(z,x,roof){
 if(z< -450&&insidePier(x,z))return '天星碼頭 · 有蓋通道';
 if(z< -535){
  const [u,d]=oceanUV(x,z);
  if(u< -10&&u> -30&&d> -33&&d<0)return '天星碼頭出口'
 }
 const hc=oceanPlace(x,z,roof);if(hc)return hc;
 const [u,s]=shore(x,z),[r,d]=lane(x,z),[a,b]=dock.inverse(x,z);
 if(r>8.2&&sideStreet(x,z)>=0)return roadNames[sideStreet(x,z)];
 if(Math.abs(r)<21&&d>=begin)return Math.abs(d-39)<13&&r<-9?'尖東站':'梳士巴利道';
 if(z<-439){const n=stationName(x,z);if(n)return n;return z<-550?'海港城':x<56?'天星碼頭':'尖沙咀碼頭巴士總站'}
 if(s>=377)return '李小龍銅像';
 if(Math.abs(b)<81&&a>=-13&&a<70)return Math.abs(b)<11&&a>21&&a<61?'K11 MUSEA · 中庭':'K11 MUSEA';
 if(s> -52)return '星光大道';
 if(z<-407)return '尖沙咀鐘樓';
 if(z<-275)return x<8?'九龍公眾碼頭':x<18?'文化中心觀景台':'香港文化中心';
 if(x>125)return z<-175?'香港太空館':'梳士巴利花園';
 return '香港藝術館'
}
export function move(p,dx,dz){
 const {x,z}=p;
 function ok(a,b){
  let arrival=false;
  if(!p.roof&&b< -830){
   const [u,d]=oceanUV(a,b);
   arrival=d>=roofStart&&oceanUV(p.x,p.z)[1]<roofStart&&Math.abs(u)<7.55
  }
  if(blocked(a,b,p.roof||arrival))return false;
  return ground(a,b,p.roof)-ground(p.x,p.z,p.roof)<.32
 }
 if(ok(x+dx,z))p.x=x+dx;
 if(ok(p.x,z+dz))p.z=z+dz;
 p.roof=onRoof(p.x,p.z,p.roof);
 return Math.hypot(p.x-x,p.z-z)
}
function clock(b,z){
 const x=36;
 const base=b.len;
 b.box(x,12,z,4.14,24,4.14,0xaa5942,0x683849,0x52323c);
 for(let d of [-1,1]){
  for(let j=0;j<6;j++){
   b.front(x,j*4+2,z+2.074*d,4.14,4.001,'brick');
   b.side(x+2.074*d,j*4+2,z,4.14,4.001,'brick',0xc9a5c0)
  }
  b.front(x,2.25,z+2.105*d,1.46,2.41,'white',0x472638);
  b.side(x+2.105*d,2.25,z,1.46,2.41,'white',0x472638)
 }
 for(let s of [-1,1])for(let d of [-1,1])b.box(x+1.97*s,11.8,z+1.97*d,.42,23.6,.42,0xeab37b,0x955457);
 for(let y of [.7,3.92,16.2,16.8,21.6,23.8])b.box(x,y,z,4.64,.37,4.64,0xefa769,0xac6455,0xffbd72);
 for(let s of [-1,1]){
 b.front(x,19.14,z+2.1*s,3.28*s,3.28,'clock');
 b.side(x+2.1*s,19.14,z,-s*3.28,3.28,'clock');
 for(let u of [-1,0,1]){
 b.front(x+u*.86,10.41,z+2.09*s,.48,8.24,'white',0x43223c);
 b.side(x+2.09*s,10.41,z+u*.86,.48,8.24,'white',0x572c3a);
 }}
 b.box(x,25.2,z,2.75,2.68,2.75,0xffd37b,0xf38a51);
 for(let i=0;i<5;i++)b.box(x,26.66+i*.26,z,4.57-.74*i,.28,4.57-.74*i,0x263349,0x1c3c4b);
 b.front(x,23,z+2.43,10,14,'halo',0xff8733,.68);
 for(let i=base;i<b.len;i++){
  let f=b.faces[i];
  for(let j=0;j<9;j++)f[j]=(f[j]-(j===0?x:j===2?z:0))*(j%3===1?1.58:1.68)+(j===0?x:j===2?z:0)
 }

 b.box(36,47.46,z,.115,7,.115,chrome);
 for(let j=0;j<8;j++){
   const a=TAU*j/8,beg=b.len;
   b.box(0,39,2.88,.36,5,.33,0xf4cc96,0x986538);
   b.front(0,39.8,2.91,1.48,2.28,'white',0x462735);
   b.front(0,40.8,2.93,1.55,1.55,'dot',0x452433);
   for(let k of [-1,1])b.box(k*.88,39.89,2.91,.16,3.16,.29,0xffdbac);
   basis(x,z,a).place(b,beg)
 }
}
// Render in 32 m bands. Only street furniture inside the near ring is detailed.
function band(b,s0,near){
 const edge=s0< -608?80:224;
 for(let j=0;j<8;j++){
  const s=s0+j*4+2,f=coast(s),a=b.len;
  for(let l=0;l<edge;l+=8){
   const width=4*(s>CUT?1-l/R:1)+.012;
   let skew=s< -450?waterfront(s+2)-waterfront(s-2):0;
   b.q(l+4,-.003-(j%2)*.0007,0,8.01,0,0,skew,0,width,l<8?'walk':'stone',l<8?0xfff3e9:l<16?0xc5bac0:0xaea6b1)
  }
  f.place(b,a);
  if(s>=-450&&s<426){
   const i=b.len;
   b.box(.15,.08,0,.3,.16,4.01,0x857369,0x474252,0xb09985);
   b.box(.12,.993,0,.121,.093,4.02,0x93492b,0x764933,0xd78551);
   b.side(.185,1.024,0,4.02,.018,'white',0xffdda5);
   for(let k=1;k<=6;k++)b.side(.114,.161+k*.111,0,4.014,.018,'white',0x76818e);
   for(let v of [-2,0]){
    b.q(.13,.55,v,.03,.9,0,0,0,.076,'white',0xb2a390);
    b.box(.09,.55,v,.08,.98,.071,0xb4a996,0x504654,0xffd299);
    if(near)b.box(.14,.21,v,.18,.18,.16,0x998584,0x57525e)
   }
   if(near&&s> -100){
    b.floor(.15,1.044,0,.17,.32,'print');
    b.floor(.35,.008,0,.89,2.4,'lit',0xf8ba61,.42)
   }
   b.floor(1.85,.009,0,.05,4.01,'white',0xb78a6a);
   b.floor(6.35,.009,0,.087,4.01,'white',0xb78a6a);
   f.place(b,i)
  }
  if(s<-450){
   const n=b.len,skew=waterfront(s+2)-waterfront(s-2);
   for(let h of [.36,.69,1.03])b.q(.1,h,0,skew,0,4.01,0,-.062,0,'white',0x857679);
   for(let v of [-1,1])b.box(.1+skew*v/4,.54,v,.09,1.08,.09,0x403748);
   basis(f.x,f.z).place(b,n)
  }
 }
 for(let k=Math.ceil((s0-8)/24);k*24+8<s0+32;k++){
   let s=k*24+8;
   if(s>=-264&&s<420)avenue(b,s,near)
 }
}
export function districts(){
 const places=features(),sites=[];
 function add(x,z,r,make){sites.push({x,z,r,make})}
 for(let s=-928;s<427;s+=32){
   let f=coast(s+16);
   add(f.x,f.z,338,(b,n)=>band(b,s,n))
 }
 for(let v=begin;v<end;v+=32){
   let f=road(v+16);
   add(f.x,f.z,178,(b,n)=>street(b,v,n))
 }
 const fixed=[
  [36,-432,232,b=>clock(b,CLOCK)],[64,-380,205,piazza],
  [statue.x,statue.z,114,memorial],
  [183,-209,186,b=>buildings(b,0)],[25,-540,225,b=>buildings(b,1)],
  [332,119,185,b=>buildings(b,2)],[135,-63,148,b=>buildings(b,3)]
 ];
 for(let f of fixed)add(...f);
 return (x,z,yaw)=>{
  let result=places(x,z);const [off,station]=shore(x,z);
  const sin=Math.sin(yaw),cos=Math.cos(yaw);
  for(const s of sites){
    const dx=s.x-x,dz=s.z-z,d2=dx*dx+dz*dz;
    const large=s.r>320,far=large?Math.abs(off):0;
    if(d2>(large?165+Math.min(218,far):s.r)**2){s.b=null;continue}
    if(large&&Math.abs(station-shore(s.x,s.z)[1])>259){s.b=null;continue}
    if(!large&&s.r===178&&d2>60**2&&dx*sin-dz*cos< -65)continue;
    let near=d2<67**2;
    if(!s.b||near!==s.near&&s.make.length===2){s.b=new Batch();s.make(s.b,near);s.near=near}
    result.push(s.b)
  }
  return result
 }
}
export function signals(b,p,t){
 const [u,d]=lane(p.x,p.z);
 if(Math.abs(u)>120)return;
 for(let k=-1;k<=1;k++){
  const s=roadNear(d)+k*112;if(s<begin||s>end)continue;
  const i=b.len;
  for(let x of [-8.45,8.45]){
   let g=greenAt(t),col=g?0xff3121:t%20>8&&t%20<10?0xffbc3b:0x21ff99,Y=g?3.08:t%20>8&&t%20<10?2.66:2.24;
   for(let v of [-1,1]){
    b.front(x,Y,3+.22*v,.32,.32,'dot',col);
    b.front(x,1.83,3+.22*v,.33,.35,'man'+(+g));
    b.front(x,Y,3+.24*v,1.16,1.16,'halo',col,.83)
   }
  }
  road(s).place(b,i)
 }
}
export function boats(b,p,t,wind){
 let [,s]=shore(p.x,p.z);
 for(let k=-4;k<=3;k++){
  const v=k*148+14+Math.sin(t*.045+k)*19;
  if(Math.abs(v-s)>242)continue;
  let f=coast(v,(v< -466?-112:-48)-Math.cos(k*2.4)*10),i=b.len,h=-.79+Math.sin(t*1.36+k)*(.1+wind*.23);
  b.box(0,h,0,4.05,1.42,15,0x66371e,0x382034,0xe1954a);
  for(let j=0;j<6;j++){
   b.box(0,h-.76+j*.22,0,3.44+j*.16,.22,15.2+j*.5,0x6b3c27,j%2?0x482a22:0x723821);
   b.side(2.23,h-.76+j*.22,0,14.2+j*.63,.045,'white',0xaa7b47)
  }
  b.box(0,h+2.36,-.3,4.11,.27,11,0x452523);
  for(let j=-5;j<=5;j++)b.box(1.94,h+1.56,j,.12,1.69,.109,0x583126);
  for(let v of [-1,1]){
   b.q(2.02,h+1.17,7.6*v,0,.97,4.42*v,0,-1.19,0,'white',0x7d3821);
   b.q(2.08,h+1.62,7.6*v,0,1.12,4.52*v,0,-.109,0,'white',0xffc077);
   for(let k=0;k<6;k++)b.box(2.08,h+.99+k*.084,(5.5+k*.62)*v,.081,.91,.081,0xb8703a);
   b.front(1.83,h+2.22,v*5,.49,.69,'dot',0xff5c26);
   b.front(1.83,h+2.22,v*5,2.43,2.43,'halo',0xff6222,.86)
  }
  b.side(2.24,h-.72,0,19,.08,'white',0xffe2ac);
  for(let d of [-1,1]){
   b.side(d*2.04,h+.39,0,16.1,.17,'white',0xffb951);
   b.side(d*2.06,h+.51,0,16.1,.07,'white',0xffefad);
   b.box(0,h+.26,d*7.23,4.01,.64,1.54,0x613326,0x933c21);
  }
  b.box(0,h+1.49,-.3,3.58,1.61,10.4,0x572b1e,0x6f3d2d,0xb98e53);
  for(let j=-4;j<=4;j++)b.side(1.803,h+1.43,j,.77,1.14,'white',0xffd69a);
  for(let j of [-1,0,1]){
   let H=j===0?19:j===1?14:11,v=j*5;
   b.box(.08,h+H/2+2,v,.155,H,.151,0x342022);
   b.q(.06,h+H/2+2.08,v+.13,1.36,0,-H*.405,0,-H,0,'sail');
   b.side(.42,h+H*.44+2,v,H*.78,H,'halo',0xf34118,.67);
   for(let x of [-6,6])b.q(.266,h+H*.5+2.21,(v+x)/2,0,H,v-x,0,0,.033,'white',0x3c2921);
   for(let m=0;m<6;m++)b.side(.218,h+H*(m+.61)/6+2,v,.38*H,.037,'white',0x53201a);
   b.front(0,h+H+2,v,.42,.47,'dot',0xffdc9c);
   b.front(0,h+H+2,v,2,2,'halo',0xff954a,.85)
  }
  b.side(2.2,h-2.05,0,19,3.7,'lit',0xfa481b,.8);
  f.place(b,i)
 }
 const v=mod(t*4+213,1290)-852;
 for(const s0 of [v,v> -200?v-645:v+645]){
  if(Math.abs(s-s0)>280)continue;
  let f=coast(s0,-129),i=b.len,y=.12*Math.sin(t*2.07);
  b.box(0,y-.38,0,8,2.34,28,0x165647,0x075044,0xf7e8c2);
  for(let i=0;i<7;i++)b.box(0,y-1.43+i*.31,0,7.91,.32,28+i*.97,0x13483f,i===1?0x7e4532:0x075449);
  for(let v of [-1,1]){
   b.box(0,y+1.02,14.54*v,7.13,.74,3.38,0xeee5d4,0xffedbe);
   for(let k=-2;k<3;k++)b.box(3.51,y+2.21,15.67*v+k*.5,.096,1.91,.072,0xe1dabf);
   b.box(0,y+3.46,15*v,7.8,.21,3.57,0x428574,0x184634);
   b.box(0,y+4.04,11.63*v,5.13,1.39,4.94,0xf2e6cb,0xe8e4d6);
   b.side(2.59,y+4.14,11.63*v,4.43,.67,'white',0x385058);
   b.box(0,y+5.65,13*v,.117,3.77,.118,steel);
   b.side(0,y+7.4,13*v*1.03,1.26,.66,'white',0xf7463a)
  }
  b.side(4.04,y+.46,0,32,.09,'white',0xdedab1);
  for(let j=-4;j<=4;j++)b.side(4.13,y+.31,j*3.41,1.06,1.06,'dot',0x18242b);
  b.box(0,y+2.09,0,7.8,2.66,29,0xefe7d8,0xefe4c8);
  b.box(0,y+3.55,0,8.22,.25,30,0x18584a);b.box(0,y+4.66,0,2.4,2.36,2.22,steel);b.side(1.23,y+4.76,0,2.27,.94,'white',0xf5f1df);b.side(1.25,y+4.76,0,.83,.8,'dot',0x167050);
  for(let j=-9;j<=9;j++)b.side(3.92,y+2.24,j*1.46,1.14,1.55,'white',j%4?0x344552:0xffb155);
  f.place(b,i)
 }
}
