import {oceanUV} from './geo.js';
import {placeOcean,H,TOP,gate,roofStair,roofStart,roofEnd,stairEnd,deckFurniture,pots} from './ocean.js';
import {TAU} from './art.js';

const cream=0xf5dfc6,gold=0xc69560,led=0xffedbd,steel=0x282737,night=0x171829,
 sides=[-1,1],glass=0xafd5eb;
// Builders use local coordinates relative to the foot of the grand staircase.
function local(b){
 const face=(u,y,d,w,h,...rest)=>b.front(u,y,-d,w,h,...rest);
 const side=(u,y,d,w,h,...rest)=>b.side(u,y,-d,w,h,...rest);
 const slab=(u,y,d,w,l,...rest)=>b.floor(u,y,-d,w,l,...rest);
 const box=(u,y,d,w,h,l,...rest)=>b.box(u,y,-d,w,h,l,...rest);
 function tube(u,y,d,r,h,tex='inox',color=0xffffff,n=16){
  for(let i=0;i<n;i++){
   const a=(i+.5)*TAU/n,tx=Math.cos(a),tz=Math.sin(a),s=2*r*Math.sin(Math.PI/n),f=r*Math.cos(Math.PI/n);
   b.q(u+f*tx,y,-d+f*tz,-tz*s,0,tx*s,0,-h,0,tex,color)
  }
 }
 function pot(u,d,y){
  slab(u,y+.025,d,2.7,2.7,'shade',0xffffff,.83);
  tube(u,y+.41,d,.68,.82,'white',0x6f615b,12);
  tube(u,y+.77,d,.69,.1,'railLight',cream,12);
  for(let i=0;i<4;i++){
   let a=TAU*i/8;
   b.q(u,y+1.49,-d,1.94*Math.cos(a),0,1.94*Math.sin(a),0,-1.89,0,'tree',0xbfffab)
  }
  slab(u,y+.015,d,2.57,2.57,'lit',0xffcc70,.65)
 }
 return {face,side,slab,box,tube,pot}
}
function staircase(b,base,d0,n,width,entry){
 const {slab,face,side,box}=local(b),l=n*.4,h=n*.16;
 const rails=entry?[-12,-6,6,12,14,16]:[-8,8];
 for(let i=0;i<n;i++){
  const d=d0+i*.4,y=base+(i+1)*.16;
  for(let u=-width/2;u<width/2;u+=4){
   slab(u+2,y,d+.2,4.003,.401,'marble',entry?0xcdbdb1:0xb6b7c0);
   face(u+2,y-.08,d,4.003,.16,'riser',entry?0xf6dbc9:0xd5ecff)
  }
  slab(0,y+.002,d+.045,width,.027,'white',0x765c45);
  if(entry){
   slab(14,y+.004,d+.2,4,.401,'white',0x3e3d48);
   face(14,y-.08,d-.006,4,.16,'white',0x242433);
   slab(14,y+.007,d+.024,4,.046,'white',0xebc874)
  }
 }
 for(let u of rails){
  const x=u,z=-d0-l/2,up=entry&&u>=12;
  for(let [y,w,c] of [[.98,.083,up?night:led],[.17,.075,steel],[.89,.04,gold]]){
   b.q(x,base+y+h/2,z,0,h,-l,0,-w,0,'railLight',c);
   b.q(x,base+y+h/2+w/2,z,0,h,-l,w,0,0,'white',c)
  }
  b.q(x,base+.53+h/2,z,0,h,-l,0,-.74,0,'glazing',glass,.55);
  for(let i=0;i<=n;i+=3)box(u,base+.53+i*.16,d0+i*.4,.065,.99,.068,gold,steel,cream)
 }
 if(entry){
  for(const u of [13,15]){
   box(u,.15,-.22,1.94,.3,.42,steel);
   face(u,.21,-.436,1.76,.062,'white',u===13?0x67ff97:0xff7759)
  }
  side(-12,1.92,4.8,9.6,3.84,'white',steel)
 }
}
function front(b){
 const {face,side,slab,box,tube,pot}=local(b);
 for(let j=-3;j<0;j++)for(let i=-2;i<3;i++){
  slab(4+i*8,.024,j*8+4,8.005,8.005,'marble',0x7c727e)
 }
 for(const u of [-12,-6,6,12,16]){
  slab(u,.033,-12,.13,24,'white',0xc69e79);
  for(let d=-1;d>-24;d-=4){
   slab(u,.038,d,.24,.36,'white',led);slab(u,.042,d,1.72,2.3,'halo',0xffbe6d,.51)
  }
 }
 for(let [u,d] of pots)if(d<0)pot(u,d,0);
 for(let u of [-11,-5,5,11]){
  slab(u,.038,-2.2,6.89,8.1,'halo',0xffb255,.46);
  for(let j=1;j<24;j+=3){
   const y=.16*j-.055,d=.4*(j-1)-.06;
   face(u,y,d,.72,.44,'halo',0xffc97d,.65)
  }
 }
 staircase(b,0,0,24,24,true);
 // Landing, glazed lobby, twin supports and the deep, light-studded canopy.
 slab(2,H,(stairEnd+gate)/2,28,gate-stairEnd+.02,'marble');
 for(let s of sides){
  let x=s*10.2;
  tube(x,6.66,10.85,.68,5.77);
  for(let y of [4,4.24,9.1,9.29])tube(x,y,10.85,.73,.097,'railLight',cream);
  slab(x,H+.011,10.85,3.52,3.52,'shade',0xffffff,.72);
  face(x,7.14,10.1,.19,3.35,'white',0xffdca5,.28)
 }
 for(let i=-2;i<=2;i++){
  slab(i*6,9.67,9.7,6.005,10.72,'coffer');
  slab(i*6,9.64,9.7,.052,10.74,'white',led)
 }
 box(0,10.94,9.73,30,2.5,10.72,steel,0x626069,night);
 face(0,10.98,4.352,20.8,2.31,'hc');
 for(const y of [9.7,12.17])face(0,y,4.34,30,.107,'railLight',led);
 for(let i=-7;i<=7;i++)if(Math.abs(i)>=6)face(2*i,10.93,4.334,.063,2.33,'white',0xc0a788);
 // LED wall and recessed upper windows.
 for(let s of sides){
  face(10*s,16.51,10.01,10.15,8.64,'curtain',0xc7dcff);
  for(let i=0;i<7;i++)box(s*(6.43+i*1.36),16.45,9.89,.127,8.46,.3,cream,steel);
  for(let y of [12.27,16.33,20.46])face(s*10,y,9.7,10.33,.112,'white',led);
  side(14.93*s,16.52,15.08,10.13,8.62,'curtain')
 }
 box(0,15.7,8.02,16.8,7.24,3.85,night,steel);
 face(0,15.7,6.074,16.36,6.82,'campaign');
 for(let y of [12.21,19.17])face(0,y,6.062,16.65,.052,'white',gold);
 // Two lateral shopfronts. Leave the escalator lanes on the right clear.
 for(const [x,w,name] of [[-15,6,'hcOT'],[26,20,'hcLC']]){
  box(x,9.28,7.48,w,18.56,15,steel,0x575059,cream);
  for(let j=0;j<Math.ceil(w/9);j++){
   const n=Math.ceil(w/9),u=x-w/2+(j+.5)*w/n;
   face(u,2.55,-.05,w/n,5.11,'salon'+(j?0:2));
   face(u,12.93,-.06,w/n,11.26,'curtain',0xaaaaca)
  }
  face(x,6.14,-.07,w,2.21,'white',0x22212a);
  face(x,6.14,-.09,Math.min(w*.97,13),Math.min(1.67,w/7.78),name);
  const inner=x<0?-11.99:15.99,dir=x<0?1:-1;
  for(let j=0;j<3;j++){
   const y=3.08+j*6.2;
   side(inner,y,7.47,15,6.2,j===0?'salon1':'curtain',j===0?0xbb9f96:0xaba0aa);
   for(let n=0;n<=6;n++){
    side(inner+dir*.04,y,n*2.49,.11,6.2,'inox',0xdac1a3);
    side(inner+dir*.051,y,n*2.49,.026,6.18,'white',led)
   }
   side(inner+dir*.06,y+2.97,7.5,15,.23,'railLight',gold)
  }
  side(inner+dir*.08,5.83,6.3,12.43,.82,'white',steel);
  side(inner+dir*.09,5.84,6.3,dir*6.56,.82,'hcOT');
  for(let u=x-w/2;u<=x+w/2+.01;u+=2){
   box(u,12.92,-.16,.108,11.48,.19,gold,steel);
   box(u,2.56,-.16,.069,5.12,.12,gold,steel);
   face(u,12.9,-.267,.04,11.22,'white',led)
  }
  for(let y of [5.14,7.21,18.49])face(x,y,-.29,w,.068,'white',led);
  slab(x,.047,-2,w,6,'lit',0xffad5c,.73)
 }
 face(-14.97,6.75,14.92,6,5.83,'curtain');
 face(14.8,6.75,14.92,7.6,5.83,'curtain');
 for(let s of sides){
  face(s*4.18,H+1.97,gate,.97,3.94,'glazing',glass,.69);
  face(s*9.98,H+1.97,gate,2.71,3.94,'glazing',glass,.69);
  for(let u of [3.68,4.69,8.64,10.95])box(s*u,H+1.96,gate,.14,3.92,.19,gold,steel);
  slab(s*6.66,H+.02,gate,3.88,1.66,'white',0x423d47)
 }
 slab(0,H+.02,gate,7.33,1.66,'white',0x423d47);
 face(0,H+4.78,gate,22,1.93,'curtain');
 face(0,H+4.69,gate-.08,8.82,1.16,'hcOT');
 box(0,H+3.89,gate,22,.14,.42,gold,steel);
 for(const u of [-9,0,9])slab(u,H+.01,12.1,6,5.45,'lit',led,.52)
}
function shell(b,lo,hi){
 const {face,side,slab,box}=local(b);
 for(let s of sides){
  let x=s<0?-18:36;
  for(let j=lo;j<hi;j++){
   let d=5+j*10;
   side(x-.035*s,4,d,10.02,8,'curtain',0xb2bdc8);
   side(x,12.8,d,10.02,9.65,'curtain',0xacc5e1);
   box(x+.2*s,8.66,d-4.85,.44,17.32,.31,steel,0xa69885);
   side(x+.44*s,8.78,d-4.85,.07,16.9,'white',0xffdab1);
   side(x+.46*s,5.4,d,10,.82,'white',0x222331);
   if(j%3===2)side(x+.48*s,5.4,d,s*6.62,.79,'hcOT')
  }
  for(let y of [5.01,8.03,13.11,17.51]){
   box(x+s*.32,y,5*(hi+lo),.98,.26,(hi-lo)*10,steel,0x776d67);
   side(x+s*.82,y-.03,5*(hi+lo),(hi-lo)*10,.053,'white',led)
  }
  {
   if(hi<29)continue;let x=s<0?-14.5:23.5;
   face(x,9.38,287,s<0?-7:-25,18.76,'curtain');
   if(s>0)face(28,7.25,287,-16,14.5,'curtain');
  }
 }
 if(!lo)for(const [u,d,w,h] of [[23,21,19,54],[12,47,24,32],[-7,33,18,25]]){
  const rows=Math.ceil(h/12);
  for(let i=0;i<rows;i++){
   let y=17+(i+.5)*12;
   for(let s of sides){
    face(u,y,d+s*8,w,12.01,'office',0xb8b2bb);
    side(u+s*w/2,y,d,16,12.01,'towerGlass',0xbdb4bd)
   }
  }
  box(u,17+12*rows,d,w+.6,.38,16.6,gold,steel);
  for(let i=-2;i<=2;i++)face(u+i*w*.245,17+6*rows,d-8.04,.11,rows*12,'white',0xcead80)
 }
 for(let j=lo;j<hi;j++)slab(9,17.66,j*10+5,54,10.004,'white',steel);
 if(hi<29)return;
 // Solid flanks conceal the structure underneath the observation stairs.
 for(let s of sides){
  const u=s<0?-13:22;
  face(u,8.67,roofStair,s<0?10:28,17.34,'curtain');
  box(s*9.47,6.24,293,2.92,4.8,12,steel,0x5e5256,cream);
  side(s*8,6.22,293,12,4.8,'white',0x645857);
  side(s*8,8.57,293,12,.062,'white',led)
 }
}
function pendant(b,d,short=false){
 const {slab,face,tube}=local(b),r=short?1.43:2.47;
 tube(0,14.9,d,r,.24,'railLight',gold,28);
 slab(0,14.83,d,r*2,r*2,'dot',led);
 for(let j=0;j<46;j++){
  const a=j*TAU/23,rad=j<23?r:r*.63,u=Math.cos(a)*rad,v=d+Math.sin(a)*rad;
  const low=11.46+Math.sin(a*2+.4)*.96-(j<23?0:1.4)+(short?1.12:0);
  face(u,(low+14.9)/2,v,.018,14.9-low,'white',gold);
  for(let k=0;k<3;k++){
   let y=low+.34*k;
   b.q(u,y,-v,.123,.11,0,.075,-.32,0,'railLight',k===0?led:cream);
   if(!k)face(u,y,v,1.31,1.36,'halo',0xffb75e,.71)
  }
 }
 slab(0,H+.021,d,9,10,'lit',0xffd681,.46)
}
function gallery(b,lo,hi){
 const {slab,side,box,face,pot,tube}=local(b);
 for(let j=lo;j<hi;j++){
  const d=gate+4+j*8;
  for(let u of [-8,0,8]){
   slab(u,H,d,8.006,8.006,'marble');
   slab(u,15.41,d,8.01,8.01,'coffer')
  }
  for(const s of sides){
   const kind=(j+(s>0?2:0))%3;
   const x=s*11;
   // Recessed window, mullions, sill and a second gallery behind the glass balustrade.
   side(s*11.63,H+1.78,d,-s*8,3.57,'salon'+kind);
   for(let k of sides){
    face(x+s*.33,H+1.77,d+3.98*k,.77,3.58,'white',0x635356);
    side(x,H+1.82,d+k*1.9,.039,3.64,'white',0x816747);
    side(x-.024*s,H+1.83,d+k*1.99,3.97,3.63,'glazing',0xd3dcff,.21)
   }
   side(x,H+.09,d,8,.18,'railLight',gold);
   const name=(j+(s<0?3:0))%6;
   side(x,H+4.1,d,8,1.04,'white',0x2b2028);
   side(x-.032*s,H+4.1,d,-s*4.16,1.04,'ot'+(s<0?33-j:34+j));
   box(x,H+4.84,d-3.97,.49,9.68,.21,0x8e7455,cream);
   side(x-.258*s,H+4.55,d-3.97,.065,8.83,'white',led);
   side(x,H+8.02,d,-s*8,6.71,'salon'+((kind+2)%3),0xc0baca);
   let edge=7.42+.42*Math.cos(j*1.18);
   box(s*(11+edge)/2,H+4.92,d,11-edge,.66,8,0xaa927e,cream);
   slab(s*(11+edge)/2,H+4.58,d,11-edge,8,'coffer');
   for(let h of [4.62,5.17,6.31])side(s*(edge-.01),H+h,d,8.02,.066,'white',h===6.31?gold:led);
   side(s*edge,H+5.76,d,8,1.07,'glazing',0xbde7fc,.62);
   for(let i=-2;i<2;i++)side(s*(edge-.02),H+5.76,d+2*i,.049,1.08,'white',gold);
   slab(s*8.3,H+.013,d,5.6,7.93,'lit',0xffe6ba,.59);
   for(let n of [4.8,5.06,10.1])slab(s*n,H+.007,d,n===4.8?.133:.045,8.002,'white',0x886539);
   slab(s*5.8,15.36,d,1.3,8,'white',0x43303a);
   for(let k of [-1,1])slab(s*5.8+.62*k,15.32,d,.089,8.01,'white',led)
  }
 }
 for(const [u,d] of pots)if(d>0)pot(u,d,H);
 for(let j=lo;j<hi;j+=3)pendant(b,gate+10+j*8,j%2===0);
 for(let d of [gate+lo*8+6]){
  for(let u of [-3.37,3.37])box(u,11.8,d,.033,7.3,.033,gold);
  face(0,8.26,d-.07,7.6,.98,'hcDeck');
  face(0,8.26,d+.07,-7.6,.98,'hcExit')
 }
 if(!lo){face(0,12.56,gate+.04,-22,5.74,'curtain');
 face(0,9.57,gate+.08,-22,3.68,'white',0x80624f);
 face(0,8.58,gate+.13,-8.56,1.09,'hcExit');
 // Recessed portal at the far end leads into open air.
 } if(hi<34)return;face(0,13.59,roofStair,22,3.69,'white',0xbda58a);
 face(0,12.62,roofStair-.05,11.2,1.44,'hcSea');
 for(let s of sides){
  face(9.51*s,7.81,roofStair-.1,3.1,7.97,'curtain');
  tube(s*8.45,7.88,roofStair-.53,.35,8.1)
 }
}
function roof(b){
 const {slab,face,side,box}=local(b);
 staircase(b,H,roofStair,30,16,false);
 const mid=(roofStart+roofEnd)*.5,l=roofEnd-roofStart;
 // Overhanging white decks. The original waterfront continues underneath.
 box(-13.5,TOP-.47,mid,69,.93,l,0xb6a8a2,0x978584,cream);
 for(let j=0;j<9;j++)for(let k=0;k<5;k++)slab(-48+(j+.5)*69/9,TOP,roofStart+(k+.5)*l/5,69/9+.004,l/5+.004,'marble',0xb9aeb5);
 for(let i=0;i<3;i++){
  const u=-13.5+2*i,w=69-4*i,y=TOP-.71-i*3.49;
  side(u-w/2-.015,y,mid,l-2*i,.132,'white',led);
  if(i===0)continue;
  if(i===1)box(u,y-.27,mid,w,.58,l-2*i,0xd4bfa3,0xaea1a0,cream);
  else box(-40,y-.27,mid,8,.58,l-2*i,0xd4bfa3,0xaea1a0,cream);
  side(u-w/2+2,y+1.46,mid,l-2*i-3,2.94,'curtain')
 }
 for(let s of sides){
  const d=mid+s*l/2,u=s<0?0:-13.5;
  for(const [x,w] of s<0?[[-28,40],[14.5,13]]:[[u,69]]){
   for(let i=0,n=Math.ceil(w/2.6);i<n;i++){
    const x0=x-w/2+(i+.5)*w/n;
    face(x0,TOP+.55,d,w/n-.015,1.1,'glazing',glass,.45);
    box(x0-w/n*.5,TOP+.55,d,.045,1.1,.061,steel,gold);
   }
   for(let y of [.07,1.12])box(x,TOP+y,d,w,.056,.081,gold,steel,cream)
  }
  let x=-13.5+s*34.5;
  for(let i=0;i<18;i++){
   side(x,TOP+.55,roofStart+(i+.5)*l/18,l/18-.016,1.1,'glazing',glass,.44);
   box(x,TOP+.55,roofStart+i*l/18,.056,1.11,.05,steel,steel,cream)
  }
  for(const y of [.08,1.12])box(x,TOP+y,mid,.074,.065,l,gold,steel,cream);
  for(let i=0;i<5;i++){
   const z=mid+s*10.5;
   slab(-23+8*i,TOP+.012,z,8,8,'turf');
   for(let k of [-1,1])slab(-23+8*i,TOP+.016,z+4*k,8,.07,'white',led)
  }
 }
 for(let [u,d] of deckFurniture){
  box(u,TOP+.235,d,2.52,.47,1.29,0x583f39,0x584541,0xb58156);
  for(let j=-2;j<=2;j++)slab(u,TOP+.473,d+.24*j,2.51,.02,'white',steel);
  face(u,TOP+.31,d-.651,2.49,.057,'white',led);
  slab(u,TOP+.025,d-.58,4,2.86,'lit',0xffbc62,.63)
 }
 for(let i=0;i<10;i++){
  const u=-46+i*7;
  slab(u,TOP+.026,roofEnd-1.6,.16,.32,'white',led);
  slab(u,TOP+.028,roofEnd-1.6,2.8,3.86,'lit',0xffc985,.65)
 }
 // Open, lit viaduct around the ground-level promenade.
 for(let i=0;i<5;i++){
  const d=roofStart+(i+.5)*l/5;
  side(-18,2.44,d,l/5+.01,4.9,'curtain');
  slab(-23,3.85,d,10,l/5+.01,'coffer');
  slab(-23,.025,d,7,l/5,'lit',led,.41)
 }
 box(1.5,2.17,mid,39,4.34,l,0x69606a,0x252130,cream);
 for(let u=-15;u<=18;u+=6)face(u,2.18,roofEnd+.02,-6,4.36,'curtain');
 for(let s of sides){
  side(s*7.98,9.44,293,12.02,1.52,'glazing',glass,.58);
  side(s*7.96,10.22,293,12,.088,'railLight',led);
  for(let j=0;j<5;j++)side(s*7.95,9.42,287+3*j,.053,1.56,'white',gold)
 }
 face(0,12.63,roofStair+.04,-10.13,1.31,'hcExit');
 // Portal returning to the shopping concourse.
 for(let s of sides){
  box(s*8.73,TOP+2.45,roofStart-1.4,1.46,4.9,2.8,steel,0x826457);
  face(s*8.72,TOP+2.45,roofStart+.04,.073,4.74,'white',led)
 }
 box(0,TOP+4.76,roofStart-3.98,18.93,1.62,8,night,steel);
 face(0,TOP+4.76,roofStart+.05,-12.47,1.4,'hc');
 slab(0,TOP+3.94,roofStart-3.98,18.95,8,'coffer')
}
export function oceanBatches(Batch){
 const zones=[[front,-132,61],[roof,166,442]],cache=new Map();
 for(let i=0;i<34;i+=6){
   const hi=Math.min(i+6,34);
   zones.push([b=>gallery(b,i,hi),gate+i*8-96,gate+hi*8+96,true])
 }
 for(let i=0;i<29;i+=6){
   const hi=Math.min(i+6,29);
   zones.push([b=>shell(b,i,hi),i*10-163,hi*10+163])
 }
 return (x,z)=>{
  const [u,d]=oceanUV(x,z),result=[];
  for(const [build,low,high,inside] of zones){
   if(d<low||d>high||inside&&Math.abs(u)>31){cache.delete(build);continue}
   if(!cache.has(build)){let b=new Batch();build(b);placeOcean(b);cache.set(build,b)}
   result.push(cache.get(build))
  }
  return result
 }
}
