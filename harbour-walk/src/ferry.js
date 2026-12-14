// The public arcade faces the bus stands. The two piers extend out to sea.
// Geometry is schematic, based on the Marine Department's location plan.
import {pier,entrance,basis,oceanPoint} from './geo.js';
export const pierStop=['天星碼頭出口','海運大廈 · 大樓梯旁',...oceanPoint(-15.1,-28.1),entrance.a-.035,.182];
export const berths=[22,73];

export function pierBlocked(x,z){
 const [u,v]=pier.inverse(x,z);
 if(v<-.34||v>100.34||u>7.6)return false;
 if(u< -3.61)return true;
 if(Math.abs(u-6.71)<.55&&Math.abs(v-2.5-Math.round((v-2.5)/5)*5)<.56)return true;
 if(v>32&&v<43&&u<.6||v>81&&v<92&&u<.6)return true;
 return false
}
export function insidePier(x,z){
 const [u,v]=pier.inverse(x,z);
 return v>-.5&&v<101&&u<9.2&&u> -10
}
const green=0x125444,paint=0x277764,deep=0x0f3839,cream=0xf2e6cc,ivory=0xf6f1dd,lamp=0xffdf98;
function gable(b,x,z,w,l,y,rise){
 for(let sign of [-1,1]){
  b.q(x+sign*w/4,y+rise/2,z,sign*w/2,-rise,0,0,0,l,'white',sign>0?0x337e68:0x23574f);
  b.box(x+sign*w/2,y,z,.17,.23,l,green);
  for(let dir of [-1,1])b.q(x+sign*w/4,y+rise/2,z+dir*l/2,sign*w/2,-rise,0,0,-.17,0,'white',ivory)
 }
 b.box(x,y+rise,z,.24,.18,l,deep)
}
function pontoon(b,v){
 const i=b.len,f=basis(...pier.point(-7,v),pier.a-Math.PI/2);
 // Center lines extend perpendicular to the passenger hall.
 b.box(0,-.55,26.5,15.6,1.1,53,0x5d5959,0x554e4f,0x938a75);
 b.box(0,2.92,26,14.4,.49,52,ivory,green);
 b.box(0,5.94,26,14.2,.31,52,cream);
 for(const s of [-1,1])for(let k=0;k<=12;k++){
  const t=k*4.2;
  b.box(s*6.53,3,t,.29,6,.33,cream);
  b.box(s*7.71,-.78,t,.34,2.44,.44,deep);
  if(k<12){
   b.side(s*6.42,4.54,t+2.1,4.18,2.44,'glass',0x9ed6c2);
   b.side(s*6.6,3.57,t+2.1,4.2,.89,'white',paint);
   b.side(s*6.6,5.85,t+2.1,4.2,.14,'white',green)
  }
 }
 gable(b,0,26,15,53,6.12,1.84);
 b.front(0,4.24,52.1,13.8,3.32,'curtain');
 b.front(0,4.41,52.13,9.3,1.9,'pier');
 f.place(b,i)
}
export function ferryHall(b){
 const first=b.len;
 b.box(0,3.57,50,15.8,.48,100.2,ivory,cream,paint);
 b.box(0,6.96,50,16.1,.33,100.3,paint,green);
 b.box(-6.15,1.75,50,4.3,3.5,100,green,deep);
 b.floor(1,.024,50,16.8,100,'stone',0xbfb8a5);
 b.floor(3.1,.036,50,.3,99.5,'white',0xc6a565);
 for(let j=0;j<20;j++){
  const z=2.5+5*j;
  b.box(6.71,1.72,z,.46,3.48,.46,cream,ivory);
  b.box(6.71,.33,z,.53,.66,.54,paint);
  b.box(6.71,3.14,z,.77,.46,.75,green);
  b.side(-3.97,1.81,z,4.95,3.12,'glass',0x80b4af);
  b.side(-3.92,.46,z,-4.98,.9,'white',paint);
  b.side(-3.93,2.94,z,-4.98,.64,'white',green);
  b.floor(1.4,3.3,z,.15,3.44,'white',lamp);
  b.floor(1,.039,z,8.9,5,'lit',0xffd693,.45);
  for(let s of [-1,1]){
   b.side(7.48*s,5.42,z,4.96,3.28,'white',cream);
   for(let k=-1;k<=1;k++){
    b.side(7.51*s,5.5,z+k*1.47,1.29,1.94,'white',deep);
    b.side(7.54*s,5.5,z+k*1.47,1.17,1.78,'glass',0x94cec6);
    b.side(7.58*s,5.83,z+k*1.47,1.25,.07,'white',cream)
   }
   b.box(s*7.65,5.43,z+2.5,.45,3.26,.29,cream)
  }
  if(j%2===0)b.box(8.27,3.71,z,.034,.055,2.93,lamp)
 }
 for(const z of [0,100]){
  b.front(0,5.39,z,15.22,3.3,'white',cream);
  for(let j=-3;j<=3;j++)b.front(j*2,5.47,z+(z?.03:-.03),1.66,1.88,'glass',0x96c9ca);
  b.front(1,3.64,z+(z?.09:-.09),z?9:-9,1.78,'pier');
 }
 for(let [z,w] of [[8,13],[34,9],[63,13],[90,9]]){
  b.box(8.04,3.87,z,.46,1.88,w+.22,green,deep);
  b.side(8.31,3.87,z,w,1.77,w===13?'pier':'pier2');
  b.floor(8,2.918,z,1,w-.32,'white',lamp)
 }
 for(let z of [37.5,86.5]){
  b.box(-1.92,1.51,z,4.43,3,11,green);
  b.side(.32,1.55,z,-10.95,1.7,'glazing',0x9cd3da);
  b.side(.42,2.73,z,9.3,.76,'pier2')
 }
 for(let y of [3.55,4.22,6.67,7.08])b.box(7.98,y,50,.54,.12,100.22,y<4?green:paint);
 gable(b,0,50,16.72,101,7.19,1.96);
 for(let i=0;i<25;i++)for(let s of [-1,1])b.q(s*4.18,8.194,i*4.16,8.36*s,-1.96,0,0,0,.098,'white',green);
 b.box(0,6.94,7,3.65,4.35,8.5,green,cream);
 b.box(0,9.21,7,4.07,.27,8.8,green);
 for(let j=0;j<4;j++)b.side(1.85,8.48,4+j*2,1.74,.87,'white',deep);
 b.box(0,11.8,7,.088,5.1,.088,ivory);
 pier.place(b,first);
 for(const v of berths)pontoon(b,v)
}
