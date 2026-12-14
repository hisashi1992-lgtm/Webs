import {K,TERMINUS,CLOCK,ROAD,features,blocked} from './places.js';
import {stationName} from './forecourt.js';
import {onRoof,oceanPlace,CX,Z0,roofStart} from './ocean.js';
import {Batch} from './engine.js';
import {seed,shops,clamp,TAU} from './art.js';
const steel=0x1c2132,chrome=0xac95a5,gold=0xffbb67;
const mod=(x,n)=>(x%n+n)%n;
export const bounds=[-735,255],crossAt=z=>Math.round((z+11)/64)*64-11;
export const greenAt=t=>t%20>=10&&t%20<18;
export function location(z,x=2,roof=false){
 const hc=oceanPlace(x,z,roof);if(hc)return hc;
 if(x>=70)return '梳士巴利道';
 if(Math.abs(z-K)<80){
  if(x>61)return '尖東站';
  if(x>21.5)return 'K11 MUSEA · 中庭';
  return x>12?'K11 MUSEA · 海旁入口':'星光大道 · K11 MUSEA'
 }
 if(Math.abs(z-TERMINUS)<64){
  const place=stationName(x,z);if(place)return place;
  if(x<9&&Math.abs(z-TERMINUS)<24)return '天星碼頭'
 }
 if(Math.abs(z-CLOCK)<43)return '尖沙咀鐘樓';
 return z>0?'星光大道':z>-95?'香港藝術館':z>-400?'文化中心海旁':z<-550?'海港城':'尖沙咀海旁'
}
function lamp(b,x,z){
 b.box(x,.27,z,.23,.54,.23,steel,0x303045,0x706275);
 b.box(x,2.35,z,.105,4.7,.105,steel,0x42364b);
 b.front(x-.024,2.38,z+.058,.022,4.56,'white',0x977269);
 for(let [y,w] of [[.58,.19],[3.8,.15],[4.45,.24],[4.56,.17]])b.box(x,y,z,w,.07,w,0xae7041,0x825847);
 for(let d of [-1,1]){
 b.q(x+d*.36,4.51,z,.79*d,.34,0,0,-.075,0,'white',steel);
 b.q(x+d*.36,4.26,z,.75*d,.73,0,0,-.058,0,'white',steel);
 let X=x+d*.77;
 b.box(X,4.71,z,.49,.068,.49,steel);
 b.box(X,4.46,z,.26,.415,.26,0xffedbb,0xffd189,0xffe5a8);
 b.box(X,4.19,z,.32,.055,.32,steel);b.front(X,4.445,z+.135,.196,.375,'white',0xffedbc);
 for(let s of [-1,1])b.front(X+s*.134,4.48,z+.139,.019,.47,'white',0x7d4a32);
 b.front(X,4.46,z+.16,2.65,2.65,'halo',0xff9030,.95);
 b.side(X,4.46,z,2.45,2.45,'halo',0xff9734,.7);
 }
 b.floor(x+.8,.018,z,4.8,12,'lit',0xffac57,.69)
}
function shop(b,i,z,r,detail){
 let j=mod(-i-2,8),tone=parseInt(shops[j][2].slice(1),16),x=17.7;
 if(i===-2)j=0;
 let floors=2+Math.floor(r()*4),w=8;
 b.side(x,1.49,z,w,3,'glass');
 b.side(x-.02,3.55,z,-w,1.18,'shop'+j);
 for(let k=0;k<floors;k++)b.side(x+.1,10.2+k*12,z,8,12,'wall'+(Math.abs(i)%2));
 let ht=4.2+floors*12;
 b.front(x+8.1,ht*.5,z+4,16,ht,'white',0x201e34);b.front(x+8.1,ht*.5,z-4,16,ht,'white',0x29253c);
 b.box(x-.61,2.91,z,1.28,.13,7.95,0x39283a,0x482437,steel);
 b.side(x-1.27,2.87,z,7.99,.063,'white',tone);
 let U=x-2.55-r()*.9,Z=z-.55,Y=7.6+(j%3)*1.1,H=6.6+j%2*.9,W=2.45;
 if(j===0||i===-2){U=13.65;Y=6.91;Z=z-2.86}
 b.box(U,Y,Z,W+.08,H+.1,.24,0x1f192d,0x633344);
 b.front(U,Y,Z+.128,W,H,'sign'+j);
 b.front(U,Y,Z-.128,-W,H,'sign'+j);
 b.front(U,Y,Z+.15,W*2.7,H*1.6,'halo',tone,.41);
 for(let d of [-1,1])b.box((U+x)*.5,Y+d*H*.4,Z,x-U,.11,.13,steel);
 b.floor(13.3,.019,z,7,14,'lit',tone,.89);
 b.floor(16,.02,z,3.2,8,'lit',0xffb45b,.7);
 if(!detail)return;
 b.box(x-.06,1.43,z+3.85,.36,2.87,.3,steel,0x4c3644);
 b.side(x-1.33,2.75,z,7.7,.09,'white',0xffe09f);
 b.side(x-.13,1.73,z-1.85,-1.1,2.04,'sign'+mod(j+3,8));
 for(let k=0;k<4;k++){
  b.side(x-.06,1.4,z+k*2-3,.075,2.8,'white',0x100f1f);
  if(j%3===0){
  b.side(x-1.22,2.45,z+k*2-3,.41,.58,'dot',0xff4824);
  b.front(x-1.22,2.45,z+k*2-3,.41,.58,'dot',0xff5727);
  b.side(x-1.3,2.45,z+k*2-3,1.6,1.6,'halo',0xff5228,.9)
  }
 }
 for(let j=0;j<3;j++){
 b.box(x-.24,4.19+j*3.92,z,.55,.13,7.9,steel,0x695062,0x5f4655);
 b.side(x-.53,4.27+j*3.92,z,7.9,.038,'white',0xf08d6a)
 }
 b.box(x-.91,.53,z+2.9,.7,1.06,1.1,0x232537,0x452b39);b.side(x-1.28,.55,z+2.9,-1,.94,'shop'+j)
}
function signal(b,x,z){
 b.box(x,1.7,z,.09,3.4,.09,0x666175,0x474256);
 b.box(x,2.66,z,.46,1.3,.4,0x0c111e);
 for(let k=0;k<3;k++){
  b.front(x,3.08-k*.42,z+.21,.34,.34,'dot',0x29283d);
  b.box(x,3.28-k*.42,z+.21,.42,.05,.32,steel);
 }
 b.box(x,1.1,z,.21,.33,.22,0xf5ab27,0xffbb2a);
 b.box(x,1.83,z,.31,.48,.4,0x171827)
}
function bench(b,z){
 b.box(1.28,.48,z,.59,.09,2.4,0x713846,0x87412f,0xcf8153);
 for(let i=0;i<3;i++)b.box(.98,.62+i*.13,z,.055,.105,2.41,0x76362c,0xa35142,0xcb935b);
 for(let s of [1,-1]){b.box(1.27,.24,z+s,.51,.5,.085,steel);b.box(.95,.66,z+s,.1,.6,.08,steel)}
 b.floor(1.27,.023,z,2.6,4.5,'shade',0xffffff,.9)
}
export const piers=[-496,-624];
export const onPier=z=>piers.some(k=>Math.abs(k-z)<15.64);
function plaza(b,z){
 for(let i=0;i<3;i++)for(let j=0;j<8;j++)b.floor(-1.8-i*3.6,.0,z-14+4*j,3.61,4.01,'walk',0xecdace);
 for(let d of [-1,1]){
 b.front(-5.4,-.8,z+16*d,10.82,1.61,'white',0x222335);
 for(let h of [.28,.59,.96])b.front(-5.4,h,z+d*16,10.8,.066,'white',steel);
 for(let i=1;i<=6;i++)b.box(-1.79*i,.5,z+d*16,.1,1,.1,steel);
 lamp(b,-10.46,z+15.7*d);
 }
 for(let h of [.28,.59,.96])b.side(-10.7,h,z,32,.074,'white',steel);
 for(let i=-7;i<=7;i++)b.box(-10.7,.5,z+i*2,.112,1,.112,steel);
 b.side(-10.78,-.8,z,32,1.61,'white',0x232238);
 if(z===TERMINUS){
  b.box(-5.56,3.43,z,9.47,.56,21.3,0x255449,0x224640,0x488481);
  for(let k=0;k<4;k++)b.box(-5.56,3.82+k*.21,z,9.51-1.29*k,.22,21.1-1.28*k,0x51786c,0x32525c);
  for(let dir of [-1,1]){
  for(let j=-2;j<=2;j++){
   b.box(-5.54+dir*3.88,1.61,z+j*4.9,.27,3.23,.29,0xbcd0c9,0x748483);
   b.front(-5.54+dir*3.88,2.7,z+j*4.9+.26,.35,.4,'dot',0xffdb77);
   b.front(-5.54+dir*3.88,2.7,z+j*4.9+.32,2,2,'halo',0xff923d,.74)
  }
  b.front(-5.56,3.41,z+dir*10.73,dir*6.16,1.3,'pier');
  b.side(-.71,3.41,z,6.16,1.3,'pier');
  }
  b.floor(-5.54,.022,z,10,21,'lit',0xffbe71,.58)
 }else{
  for(let d of [-1,1])for(let side of [-1,1]){
   let x=-5+d*3.4,v=z+side*7;
   b.box(x,.48,v,1.65,.96,1.65,0x614055,0x342b44,0x21413f);
   b.front(x,3.21,v,5,5,'tree');b.side(x,3.21,v,5,5,'tree')
  }
  for(let i=0;i<3;i++)b.box(-5.35,.16+i*.295,z,6-i*1.42,.33,6-i*1.42,0x5b425d,0x473551,0xe69f6f);
  for(let i=0;i<17;i++){
   let a=i*TAU/17,X=-5.35+Math.cos(a)*1.74,Z=z+Math.sin(a)*1.74,y=.98+2*Math.cos(a)**2;
   b.box(X,.84+y*.5,Z,.13,y,.13,0xffbe5e,0xff6137,0xffed96);
   b.front(X,.85+y,Z,1.88,1.88,'halo',0xff6119,.9)
  }
 }
}
function section(i,near){
 const b=new Batch(),z0=i*32,z=z0+16,r=seed(i*193+102);
 // Preserve the continuous waterfront. Roadside assets share a single inland offset.
 for(let x of [1.875,5.625,16.1+ROAD])for(let l=0;l<8;l++)b.floor(x,0,z0+2+l*4,x>16?3.21:3.753,4.005,'walk',x>16?0xc6b1cf:0xd5dafa);
 for(let n=0;n<8;n++)for(let j=0;j<4;j++){
  const x=11.5+n*8,v=z0+4+j*8;
  if(x>25&&x<57&&v>64&&v<224)continue;
  b.floor(x,0,v,8.009,8.009,'stone',n<2?0xbab0ba:0xa79dac)
 }
 const roadStart=b.len;
 for(let k=0;k<4;k++){
 b.floor(11,.001,z0+k*8+4,7.01,8.012,'road');
 b.floor(11,.009,z0+k*8+4,.126,3.65,'white',0xe7ddd1)
 }
 for(let x of [7.53,14.47]){
 b.floor(x,.005,z,.14,32,'white',0xb6a0a1);
 for(let k=0;k<2;k++)b.floor(x+(x<10?1:-1)*(.26+k*.16),.007,z,.092,32,'white',0xffb236)
 }
 for(let n=roadStart;n<b.len;n++)b.faces[n][0]+=ROAD;
 if(piers.includes(z))plaza(b,z);else{
 b.floor(.21,.008,z,.39,32,'white',0x76718a);
 b.side(.035,.083,z,32,.165,'white',steel);
 for(let k=0;k<3;k++){
 let h=[.26,.57,.96][k];
 b.side(.113,h,z,32,k===2?.079:.038,'white',0x22223b);
 b.floor(.1,h+.027,z,.068,32,'white',0xd18c65);
 b.side(.114,h+.031,z,32,.014,'white',0xe9b477)
 }
 for(let k=0;k<16;k++){
 let p=z0+2*k;
 b.box(.1,.5,p,.105,1,.105,steel,0x393849,chrome);
 if(near)b.box(.1,.135,p,.18,.27,.18,steel)
 }
 }
 let shopsAt=b.len;
 for(let k=0;k<4;k++){
  const centre=z0+k*8+4;
  if(centre< -508&&centre> -592){
   // Continue the low glazed frontage behind the arcade. A tower here
   // obscures the harbour-side view past the flags.
   b.side(17.7,2.38,centre,8.01,4.8,'glass',0xa4b0bd);
   b.side(17.7,6.5,centre,8.01,3.52,'curtain',0x9fbed4);
   b.box(17.69,8.34,centre,.35,.27,8.01,chrome,0xdccfbc);
   b.box(17.69,4.74,centre,.33,.13,8.01,chrome,0xffe8bd)
  }else shop(b,i*4+k,centre,r,near)
 }
 for(let n=shopsAt;n<b.len;n++)b.faces[n][0]+=ROAD;
 for(let k=0;k<2;k++){
 let v=z0+k*16+10;
 if(z0<64||z0>=224||k===0&&i!==4)lamp(b,.52,v);
 let a=z0+k*16+2;
 if((a<-640&&a>-694)||Math.abs(a-K)<76||Math.abs(a-TERMINUS)<48||Math.abs(a-CLOCK)<40)continue;
 b.box(6.73,.29,a,1.12,.58,2.83,0x474253,0x393547,0x5d6262);
 b.box(6.73,1.79,a,.23,3.1,.27,0x2a1f2a,0x322133);
 b.front(6.73,4.53,a,5.65,5.1,'tree');b.side(6.73,4.53,a,5.4,5.1,'tree');
 if(near){
 b.q(6.73,4.41,a,3.6,0,3.6,0,-4.88,0,'tree',0xefc4bd);
 b.floor(6.2,.025,a,5,8,'shade',0xffffff,.75)
 }}
 if(!piers.includes(z))bench(b,z0+5);
 if(mod(i,2)===1){
 const crossStart=b.len;
 let v=z0+21;
 for(let k=0;k<10;k++)b.floor(8.115+k*.64,.021,v,.34,3.7,'white',0xffbd3e);
 for(let s of [1,-1])b.floor(11+s*1.73,.025,v+s*3,3.34,.23,'white',0xf4e1be);
 for(let x of [7.12,14.88])signal(b,x,v+2.13);
 b.box(6.95,3.86,v+2.13,.071,1.12,.08,0xa8989b);
 b.front(6.76,4.12,v+2.23,1.92,.66,'street');
 if(near)for(let x of [7.09,14.91])for(let k=0;k<6;k++)b.floor(x,.016,v-1.45+k*.52,.62,.42,'white',0xd79635)
 for(let n=crossStart;n<b.len;n++)b.faces[n][0]+=ROAD;
 }
 return b
}
function clock(b,z){
 const x=16;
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
 b.box(x,25.2,z,3.49,2.68,3.49,0xffd37b,0xf38a51);
 for(let i=0;i<5;i++)b.box(x,26.66+i*.26,z,4.57-.74*i,.28,4.57-.74*i,0x263349,0x1c3c4b);
 b.box(x,29,z,.083,4,.083,chrome);b.front(x,23,z+2.43,10,14,'halo',0xff8733,.68);
 for(let i=base;i<b.len;i++){
  let f=b.faces[i];
  for(let j=0;j<9;j++)f[j]=(f[j]-(j===0?x:j===2?z:0))*1.42+(j===0?x:j===2?z:0)
 }
}
export function districts(){
 const chunks=new Map(),centre=new Batch(),edges=new Batch(),getPlaces=features();clock(centre,CLOCK);
 for(let z of [-737,257]){edges.box(40,.56,z,80,1.12,.5,steel);edges.front(9,3,z,20,7,'tree')}
 return (x,z,yaw)=>{
 let i=Math.floor(z/32),active=getPlaces(x,z);
 for(let j=i-4;j<=i+4;j++){
 if(j< -23||j>7)continue;
 let delta=(j+.5)*32-z,near=Math.abs(i-j)<=1;
 if(Math.abs(delta)>138||(!near&&-delta*Math.cos(yaw)<-35))continue;
 let key=j+'_'+near;
 if(!chunks.has(key))chunks.set(key,section(j,near));
 active.push(chunks.get(key))
 }
 for(let k of chunks.keys())if(Math.abs(parseInt(k)-i)>5)chunks.delete(k);
 if(Math.abs(z-CLOCK)<157)active.push(centre);
 if(z>120||z< -605)active.push(edges);
 return active
 }
}
export function signals(b,z,t,yaw){
 const start=b.len;
 let g=greenAt(t),slow=t%20>=8&&t%20<10;
 for(let i=-1;i<=1;i++){
 let v=crossAt(z)+i*64+2.13;
 for(let x of [7.12,14.88]){
 let h=g?3.08:slow?2.66:2.24,col=g?0xff3020:slow?0xffb926:0x1cff8d;
 for(let dir of [-1,1]){
 b.front(x,h,v+.215*dir,.34,.34,'dot',col);
 b.front(x,1.83,v+.21*dir,.33,.35,'man'+(+g))
 }
 b.sprite(x,h,v,.96,.96,yaw,'halo',col,.94);
 b.side(x+(x<10?.166:-.166),1.83,v,.36,.4,'man'+(+g));
 b.floor(x,.03,v,1.55,4,'lit',col,.82)
 }
 }
 for(let n=start;n<b.len;n++)b.faces[n][0]+=ROAD
}
export function boats(b,z,t){
 for(let j=-1;j<=1;j++){
 let k=Math.round((z+48)/175)+j,x=-25.5+Math.sin(t*.054+k)*5,v=k*175-48+Math.sin(t*.057+k)*7,h=.18*Math.sin(1.62*t+k)-.84;
 b.box(x,h,v,12,1.23,3.34,0x451e2d,0x201e2c,0xffaf60);
 b.front(x,h+.29,v+1.72,12,.11,'white',gold);
 b.box(x+.6,h+1.22,v,7.6,1.5,2.9,0x663128,steel);
 for(let i=-3;i<=3;i++)b.front(x+.5+i,h+1.24,v+1.46,.82,.8,'white',0xffc668);
 for(let s of [-1,0,1]){
 let H=s===0?10.5:s===1?7.5:6,U=x+s*4;
 b.box(U-1,h+H*.5+1.5,v,.112,H,.12,steel);
 b.front(U,h+H*.5+1.72,v+.04,H*.56,H,'sail');
 b.front(U,h+H*.5+1.75,v+.07,H,H,'halo',0xff250b,.52)
 }
 b.front(x,h-1.99,v+.4,14,3,'lit',0xfb532c,.73);
 }
 for(let j=-1;j<=1;j++){
 let v=z-mod(t*2.16+z+110,300)+150-j*300,x=-66;
 let h=.16*Math.sin(t*1.8)-.5;
 b.box(x,h,v,7,2.37,26,0x105756,0x116555,0xf7dfbf);
 b.box(x,h+2.39,v,6.75,2.51,24,0xf9deaa,0xf9debe);
 b.box(x,h+3.77,v,7.57,.25,26,0x25433f);
 b.box(x,h+4.27,v,2,1.9,2,0x252839);
 for(let i=-7;i<=7;i++)b.side(x+3.39,h+2.61,v+i*1.51,1.19,1.38,'white',i%3?0xffbd59:0x383440);
 }}
// Behind a red light, each vehicle waits at its own stop line.
export function traffic(){
 const cars=Array.from({length:36},(_,i)=>({z:i%2?i*32-735:i*32-730,dir:i%2?-1:1,bus:i%5===0}));
 return (b,z,t,dt)=>{
 for(let a of cars){
 let {dir,bus}=a,x=ROAD+(dir===1?12.65:9.34),length=bus?10:4.47;
 let ahead=(crossAt(a.z)-a.z)*dir,stop=3.63+length/2,dz=dt*7.2;
 if(t%20>=8&&ahead>=stop-.001)dz=Math.min(dz,Math.max(0,ahead-stop));
 a.z+=dir*dz;
 if(a.z>328)a.z-=1152;if(a.z< -824)a.z+=1152;
 let v=a.z;if(Math.abs(v-z)>91)continue;
 const w=bus?2.5:1.79;
 b.floor(x,.031,v,w*1.85,length*1.36,'shade',0xffffff,.98);
 if(bus){
 b.box(x,2.21,v,w,3.92,length,0xb72e28,0xb02c24,0xfcd185);
 for(let s of [-1,1]){
 b.side(x+s*1.26,1.99,v,10,.29,'white',0xffc76a);
 for(let j=0;j<6;j++)for(let y of [1.49,3.19])b.side(x+s*1.26,y,v+j*1.5-3.75,1.36,1.01,'white',j%2?0x222437:0x483948);
 b.front(x,3.19,v+s*5.01,2.31,1.32,'white',0x201d32);
 b.front(x,1.52,v+s*5.01,2.31,1.35,'white',0x15162b)
 }
 b.front(x,2.19,v+dir*5.04,dir*2.25,.48,'route')
 }else{
 b.box(x,.57,v,w,.63,length,0xce2224,0xb51d25,0xf33a31);
 b.box(x,1.12,v-.05,1.62,.57,2.54,0x222739,0x1f2032);
 b.box(x,1.44,v-.05,1.69,.1,2.65,0xe4ded2,0xc8bdd2,0xfaece4);
 for(let s of [-1,1]){
 b.side(x+s*.904,.614,v,.66*s,.33,'cab');
 b.side(x+s*.816,1.14,v,.1,.55,'white',0xddd5cd);
 b.front(x,1.583,v+s*.17,.55*s,.2,'taxi')
 }}
 for(let s of [-1,1]){
 for(let d of [-1,1])b.side(x+s*(w*.5+.02),.33,v+d*length*.31,.68,.68,'dot',0x141426);
 for(let d of [-1,1]){
 let col=d===dir?0xffefb6:0xff220c,xx=x+s*w*.35,V=v+d*(length/2+.04);
 b.front(xx,.61,V,.34,.175,'white',col);b.front(xx,.61,V+d*.025,1.53,1.42,'halo',col,.88);
 b.floor(xx,.04,V+1.04*d,.95,4.1,'lit',col,.78)
 }}
 b.front(x,.45,v+length*.5+.06,.47,.17,'white',dir===1?0xfff6db:0xffc436)
 }}
}
export function move(p,dx,dz){
 const x=p.x,z=p.z;
 function hit(a,c){
 if(p.roof)return blocked(a,c,true);
 if(z>Z0-roofStart&&c<=Z0-roofStart&&Math.abs(a-CX)<7.55)return false;
 if(a<.48&&!onPier(c))return true;
 if(a<.48){

  if(Math.abs(c-TERMINUS)<11&&Math.abs(Math.abs(a+5.54)-3.88)<.42&&Math.abs(c-TERMINUS-Math.round((c-TERMINUS)/4.9)*4.9)<.43)return true;
  for(let k of [-624]){
   if(Math.abs(c-k)<3.32&&Math.abs(a+5.35)<3.32)return true;
   if(Math.abs(Math.abs(c-k)-7)<1.14&&Math.abs(Math.abs(a+5)-3.4)<1.14)return true
  }
 }

 if(blocked(a,c))return true;
 const tree=Math.round((c-2)/16)*16+2;
 if(!(tree<-640&&tree>-694)&&Math.abs(a-6.73)<.81&&Math.abs(c-tree)<1.74&&Math.abs(tree-K)>=76&&Math.abs(tree-TERMINUS)>=48&&Math.abs(tree-CLOCK)>=40)return true;
 const l=Math.round((c-10)/16)*16+10;
 if(a>.12&&a<.9&&Math.abs(c-l)<.4&&(l<64||l>=224||mod(l,32)===10&&Math.floor(l/32)!==4))return true;
 if(a<1.93&&Math.abs(mod(c+11,32)-16)<1.54&&!onPier(c))return true;
 if(Math.abs(c-crossAt(c)-2.13)<.46&&(Math.abs(a-ROAD-7.12)<.5||Math.abs(a-ROAD-14.88)<.5))return true;
 return false
 }
 let u=clamp(x+dx,p.roof?CX-48:onPier(z)?-10.11:.48,ROAD+15.95),v=clamp(z+dz,...bounds);
 if(!hit(u,z))p.x=u;if(!hit(p.x,v))p.z=v;
 p.roof=onRoof(p.x,p.z,p.roof);
 return Math.hypot(p.x-x,p.z-z)
}
