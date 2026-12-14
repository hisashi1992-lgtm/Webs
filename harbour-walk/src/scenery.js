import {nightStreet} from './nightmarket.js';
import {ferryHall} from './ferry.js';
import {TAU,seed} from './art.js';
import {coast,statue,road,roadNear,begin,end,basis,bridge,areas,shore,sideRoads,streetTrees} from './geo.js';
const gold=0xd1a068,light=0xffdda2,steel=0x2f3644,rock=0xb6a497;
function tree(b,x,z,h=6,palm=false,amber=false){
 b.box(x,.27,z,2.45,.54,2.42,0x534d4e,0x827270,0x49453c);
 b.box(x,.55,z,2.26,.16,2.23,0x264039);
 b.floor(x,.013,z,5.2,5.4,'shade',0xffffff,.73);
 b.box(x,h/2,z,.22,h,.24,0x564235,0x423332);
 b.box(x+.126,h*.5,z,.025,h-.6,.07,0x967153);
 for(let j=0;j<3;j++){
  let a=j*1.047,w=palm?6.1:7.2;
  b.q(x,h-.1,z,w*Math.cos(a),0,w*Math.sin(a),0,palm?-3.8:-6.8,0,palm?'palm':amber?'autumn':'tree',0xfff6d9);
 }
 b.floor(x,.578,z,1.83,1.97,'halo',0xffb144,.66);
 b.floor(x+1,.041,z+1.27,7.2,6.9,'shade',0xffffff,.8)
}
function lamp(b,x,z){
 b.box(x,.35,z,.21,.73,.21,steel);
 b.box(x,2.27,z,.084,4.54,.084,0x443e41,0x716265);
 b.box(x-.045,2.44,z,.025,4.06,.027,gold);
 b.box(x+.47,4.52,z,1.11,.1,.18,0x695748,0xc9a27a);
 b.box(x+.65,4.45,z,.72,.041,.135,0xffefd1);
 b.front(x+.69,4.45,z+.08,1.9,1.61,'halo',0xffb458,.72);
 b.side(x+.54,4.45,z,1.79,1.66,'halo',0xffb458,.7);
 b.floor(x+1,.014,z,5,8,'lit',0xff9951,.52);
}
function bench(b,x,z){
 for(let j=-2;j<=2;j++){
   b.box(x+.119*j,.49,z,.101,.076,2.69,0x894726,0x753c2a,0xb57349);
   if(j>=0)b.box(x-.26-j*.027,.626+j*.132,z,.108,.112,2.68,0x8a472e,0x995237,0xc18256)
 }
 for(let k of [-1,1])b.box(x,.23,z+1.05*k,.47,.46,.095,steel);
 b.floor(x,.024,z,3,4.74,'shade',0xffffff,.73)
}
export function avenue(b,s,near){
 const f=coast(s),i=b.len;
 lamp(b,1,0);
 if(s<391)tree(b,10.22,6,4.8+.45*Math.cos(s));
 if(s> -95)bench(b,1.35,-4.96);
 if(s>-90&&s<387){
  // Timber-lined shade canopies on the Avenue of Stars.
  if(s%72===8||s===-64){
    b.box(13.3,2.05,0,.34,4.1,.37,0xb48456,0xeecc9a);
    for(let k=0;k<3;k++)b.box(13.32,.225+k*.16,0,2.91-k*.56,.16,3.11-k*.56,0x857269,steel,0xb37b4f);
    for(let j=0;j<28;j++){
     let a=(j+.5)*TAU/28,c=Math.cos(a),d=Math.sin(a);
     b.q(13.3+1.72*c,3.74,1.72*d,.81*-d,0,.81*c,3.5*c,.83,3.5*d,'white',j%2?0xb6774b:0xd6ad7a);
     b.q(13.3+3.45*c,4.16,3.45*d,.8*-d,0,.8*c,0,-.17,0,'white',light)
    }
    b.floor(13.3,.016,0,8.2,8.2,'lit',0xffba5e,.66);
    b.front(13.3,2.31,.21,3,.56,'avenue')
  }
  if(s===32||s===296||s===-88){
   b.box(8.15,1.66,-1,.12,3.32,.12,steel);
   b.front(8.15,3,-.92,3.12,.58,'west');
   b.front(8.15,3,-1.08,-3.12,.58,'east');
   b.front(8.15,2.44,-.92,3.12,.54,'west2');
   b.front(8.15,2.44,-1.08,-3.12,.54,'east2');
  }
  if(near){
   for(let k=0;k<5;k++){
    b.box(.24,.92,-9+4*k,.072,.18,.72,0xbb854f);
    b.side(.285,.935,-9+4*k,.61,.119,'print',0xfedb9c)
   }
   b.box(10.32,.47,3.81,.33,.95,.36,0x744e38);
   b.box(10.32,.99,3.81,.28,.11,.29,light);
   b.front(10.32,.99,3.81,1.7,1.7,'halo',0xffa347,.56)
  }
 }
 f.place(b,i)
}
function dome(b,x,y,z,rx,ry,rz,col,n=18,m=9,whole=false){
 // Small overlapping ruled strips shade the stepped cladding and bronze.
 for(let i=0;i<m;i++){
  let t=(i+.5)*Math.PI*(whole?1:.5)/m;
  const st=Math.sin(t),ct=Math.cos(t),k=1.04*Math.PI*(whole?1:.5)/m;
  for(let j=0;j<n;j++){
    let a=TAU*(j+.5)/n,S=Math.sin(a),C=Math.cos(a);
    let l=2*Math.sin(Math.PI/n)*Math.min(1.04,st+k*.51);
    let q=.7+.3*Math.max(-.6,ct*.5+st*(.64*C-.5*S));
    let c=((col>>16)*q<<16)+(((col>>8&255)*q|0)<<8)+((col&255)*q|0);
    b.q(x+rx*st*C,y+ry*ct,z+rz*st*S,-l*rx*S,0,l*rz*C,rx*ct*C*k,-ry*st*k,rz*ct*S*k,'white',c)
  }
 }
}
export function memorial(b){
 let i=b.len;
 for(let j=0;j<5;j++)b.floor(0,.03+j*.033,0,5.5-j*.12,5.5-j*.12,'dot',j%2?0xd2a06c:0x49494d);
 b.floor(0,.18,0,4.52,4.52,'dot',0x548990);
 for(let j=0;j<24;j++){
  let f=basis(0,0,TAU*j/24),n=b.len;
  b.side(2.48,.123,0,.68,.22,'white',0x5a4d47);
  b.side(2.477,.226,0,.68,.032,'white',0xffc56d);
  b.side(1,.41,0,.27,.42,'white',0x59452b);
  b.front(2.24,.24,0,.51,.47,'halo',0xffaa39,.68);f.place(b,n)
 }
 b.floor(0,.63,0,2.02,2.02,'dot',0x6c5944);
 // Static architectural maquette, in cast bronze.
 const bronze=0x967149;
 function limb(a,c,w,color=bronze){
  let [x,y,z]=a,[u,v,k]=c,dx=u-x,dy=v-y,dz=k-z;
  const L=Math.hypot(dx,dy,dz),d=Math.hypot(dx,dy)||1;
  let ax=dy/d,ay=-dx/d,bx=-ay*dz/L,by=ax*dz/L,bz=(ay*dx-ax*dy)/L;
  for(let j=0;j<10;j++){
   let a=j*TAU/10,C=Math.cos(a),S=Math.sin(a),r=w*.47;
   b.q((x+u)/2+r*(ax*C+bx*S),(y+v)/2+r*(ay*C+by*S),(z+k)/2+r*bz*S,dx*1.09,dy*1.09,dz*1.09,.33*w*(bx*C-ax*S),.33*w*(by*C-ay*S),.33*w*bz*C,'white',[0x725436,0x58412c,0x433529,0x42332a,0x64492f,0x805331,0xa97843,0xae8752,0x917041,color][j])
  }
 }
 for(let s of [-1,1]){
  const a=[-.04,1.52,.12*s],c=[s*.115,1.24,s*.54],d=[-.04,.73,s*.67];
  limb(a,c,.32);limb(c,d,.24);
  dome(b,...c,.16,.16,.17,bronze,9,6,true);dome(b,0,.704,.708*s,.18,.076,.087,bronze,9,6,true)
 }
 dome(b,0,1.59,0,.18,.24,.295,bronze,12,7,true);
 dome(b,0,1.942,0,.183,.412,.33,bronze,12,9,true);
 limb([0,2.09,-.28],[0,2.2,.27],.21);
 limb([0,2.2,0],[.05,2.45,-.04],.194);
 dome(b,.06,2.524,-.07,.152,.209,.145,bronze,12,9,true);
 dome(b,.015,2.63,-.05,.173,.159,.165,0x4e382a,12,7,true);
 limb([0,2.2,.24],[-.12,2.05,.57],.164);limb([-.12,2.05,.57],[.03,2.24,.898],.125);
 limb([0,2.18,-.225],[.15,2.18,-.55],.173);limb([.15,2.18,-.55],[.37,2.39,-.72],.147);
 for(let [x,y,z,s] of [[.37,2.39,-.72,-1],[.03,2.24,.898,1]]){
   dome(b,x,y,z,.074,.084,.063,bronze,8,5,true);
   for(let j=-2;j<=2;j++)limb([x,y,z+j*.022],[x+.04,y+.128-Math.abs(j)*.017,z+j*.044+s*.046],.023)
 }
 b.box(2.57,.32,0,.13,.61,1.22,steel);
 b.side(2.641,.476,0,1.2,.214,'plaque');
 statue.place(b,i)
}
export function piazza(b){
 for(let j=0;j<12;j++){
  b.floor(46.75+j*5.5,.092,-432.5,5.52,12.75,'curtain',0x75c3c4);
  for(let s of [-1,1])b.box(46.75+j*5.5,.12,-432.5+6.5*s,5.51,.24,.57,0x695452,steel,rock);
  if(j%2===0)for(let s of [-1,1])tree(b,46.75+j*5.5,-432.5+s*9.1,8.4,true)
 }
 for(let s of [-1,1])b.box(77+33*s,.12,-432.5,.61,.25,13.2,rock);
 for(let j=0;j<10;j++){
  let z=-341-7*j;
  b.box(3.66,3.1,z,.23,6.2,.29,0xe7dac8,rock);b.box(3.66,6.14,z,6.8,.36,7.04,0xb89f8b,steel,rock);
  b.q(3.7,6.91,z,6.7,1.24,0,0,0,7.01,'white',0x868392);
  b.floor(3.64,5.93,z,.19,5,'white',light)
 }
 b.side(7.11,5.87,-368,14,1.55,'publicPier');
 for(let j=0;j<17;j++){
   let z=-314-j*4.75;
   b.box(13,2.16,z,7.6,4.32,4.77,0x865e4b,0xb99279,rock);
   b.floor(13,4.321,z,7.6,4.755,'stone');
   for(let x of [9.21,16.79]){
    b.box(x,4.84,z,.091,1.09,.091,steel);
    for(let h of [4.5,4.91,5.36])b.side(x,h,z,4.79,.054,'white',h>5?light:steel)
   }
 }
 for(let s of [-1,1]){
  const start=s===1?-404:-300;
  for(let j=0;j<27;j++){
   let y=.16*(j+1),z=start+s*(j+.5)*.38;
   b.floor(13,y,z,7.62,.382,'stone');b.front(13,y-.08,z-.19*s,7.62,.16,'white',0x775447);
   b.front(13,y-.022,z-.192*s,7.62,.024,'white',light);
   for(let x of [9.22,16.78]){
    b.side(x,y*.5,z,.384,y,'white',0x856655);
    if(j%3===0)b.box(x,y+.45,z,.085,.93,.087,steel)
   }
  }
  for(let x of [9.22,16.78])b.q(x,3.18,start+s*5.13,0,4.32,10.26*s,0,-.088,0,'white',gold)
 }
 for(let z=-398;z<-262;z+=12)tree(b,26,z,6.6,true)
}
function office(b,x,z,w,l,h,tex='towerGlass',col=0xffffff){
 b.box(x,h*.5,z,w,h,l,steel,0x303044,rock);
 const m=Math.ceil(h/12),n=Math.ceil(l/17);
 for(let j=0;j<m;j++)for(let s of [-1,1]){
  for(let k=0;k<n;k++)b.side(x+s*(w/2+.035),h*(j+.5)/m,z+l*((k+.5)/n-.5),l/n+.012,h/m+.018,tex,col);
  b.front(x,h*(j+.5)/m,z+s*(l/2+.041),w,h/m+.01,tex,col)
 }
 for(let j=0;j<n+1;j++)b.box(x-w/2-.09,h/2,z+l*(j/n-.5),.21,h,.22,0x9e9390);
}
export function buildings(b,k){
 if(k===0){
  dome(b,168,1,-215,21,21,21,0xfff6e9,44,19);
  b.box(157,6,-239,58,12,18,0x9e6e5e,0xb58168,rock);
  b.box(166,3.5,-145.5,35,7,31,0x836862,0x434052,rock);
  b.side(148.47,4,-145.5,-14,1.95,'garden');
  b.front(157,9,-229.94,18,2.9,'space');
  b.front(168,1.87,-193.91,9.98,1.6,'space');
  for(let j=0;j<8;j++)tree(b,130,-199+9*j,5+j%3);
  for(let j=0;j<7;j++){
   b.floor(146,.011,-166-j*3.1,17,3.11,'turf');
   b.floor(183,.014,-107+j*5,19,5.01,'turf')
  }
 }else if(k===1){
  ferryHall(b)
 }else if(k===2){
  const f=coast(311,66),n=b.len;
  office(b,0,0,50,72,41,'curtain');office(b,5,0,32,46,194,'office',0xe2bb92);
  b.side(-25.18,7,0,-13.6,2.1,'rose');
  for(let j=0;j<16;j++)b.box(-11.45,115,j*2.82-21,.68,148,.34,0xcaa47c,0x956f53);
  f.place(b,n)
 }else{
  for(let j=0;j<7;j++)tree(b,100+6*j,-92+j*8,6+j%2);
  for(let j=0;j<8;j++)tree(b,146+j*7,-70,5.6,true)
 }
}
export function street(b,s0,near){
 for(let j=0;j<8;j++){
  let s=s0+4*j+2;if(s>end+3)break;
  const f=road(s),i=b.len,cross=roadNear(s),d=s-cross;
  b.floor(0,.033+(j%2)*.0006,0,16.61,4.17,'road',0xa9a9a9);
  for(let u of [-8.18,8.18]){
   b.box(u,.054,0,.26,.08,4.17,0xb6aca4,steel,0xa79893);
   for(let k=0;k<2;k++)b.floor(u-Math.sign(u)*(.37+k*.2),.044,0,.10,4.18,'white',0xffbd22);
   b.floor(u*.492,.045,0,.119,2.44,'white',0xe3d8c7)
  }
  if(Math.abs(d)>3){
   for(let x of [-.119,.119])b.floor(x,.045,0,.103,4.04,'white',0xd6c9b3)
  }else if(d===2||d===-2){
   for(let k=0;k<23;k++)b.floor(-7.59+.69*k,.056,-d*.49,.37,2.05,'white',0xfec02b);
   b.floor(d>0?4:-4,.053,Math.sign(d)*1.2,7.4,.27,'white',0xffffff);
   if(d>0)for(let x of [-8.45,8.45]){
    b.box(x,1.7,1,.11,3.4,.11,steel);
    b.box(x,2.66,1,.46,1.24,.41,0x11101a);
    b.box(x,1.83,1,.36,.48,.41,0x161725);
    b.box(x,1.1,1,.24,.34,.23,0xfcb82a);
    b.front(x,3.8,1,2.57,.78,'street');
    b.front(x,3.8,.99,-2.57,.78,'street')
   }
  }
  if(near)for(let u of [-7.14,7.14]){
    b.floor(u,.042,0,.38,.8,'white',0x17161c);
    for(let h=-3;h<=3;h++)b.floor(u,.045,h*.094,.39,.04,'white',0x696264)
  }
  if(j===2||j===6){
    const arch=j===2?1:-1;
    b.box(arch*10.3,4.4,0,.15,8.8,.15,0x514f58);
    b.q(arch*8.9,8.98,0,2.81*arch,-.4,0,0,-.125,0,'white',0xd8c3a7);
    b.box(arch*7.19,9.19,0,.85,.113,.33,light);
    b.front(arch*7.19,9.16,0,2.76,2.3,'halo',0xfcb248,.78);
    b.floor(arch*6.55,.064,0,4,15,'lit',0xffb650,.52)
  }
  const planters=streetTrees(s);
  if(planters&1)tree(b,-13.1,0,6.4,false,true);
  if(planters&2)tree(b,12.99,0,6.7,false,true);
  f.place(b,i)
 }
 const s=s0+16,i=b.len;
 const n=s>=-268&&s<=-189,old=s< -289;
 const gap=sideRoads.indexOf(s);
 const height=old?31:n?38:60+Math.abs(Math.sin(s*4))*53;
 if(gap>=0){
  for(let j=0;j<8;j++){
   const u=11.5+7*j;
   b.floor(u,.11,0,7.02,9.65,'road');
   b.floor(u,.114,0,3.7,.15,'white',0xf0e4d3);
   for(let k of [-1,1]){
    b.floor(u,.092,5.91*k,7.02,2.34,'walk',0xf2e4d0);
    b.floor(u,.117,4.62*k,7.06,.13,'white',0xffc126);
    b.floor(u,.117,4.38*k,7.06,.09,'white',0xffc126);
    if(j>1&&!(gap===2&&k>0&&(j===3||j===4))){
     b.front(u,2.72,k*6.91,-k*7,5.34,j%3?'glass':'salon2');
     b.front(u,5.87,k*6.89,-k*7,1,'white',0x4c413a);
     b.box(u,5.42,k*6.89,7.04,.1,.57,0xffd196);
     b.floor(u,.133,k*5.85,6.23,2.6,'lit',0xffc45c,.68);
     b.box(u-3.46,2.71,k*6.93,.16,5.47,.17,0xab815c)
    }
   }
  }
  for(let k of [-1,1])office(b,54,11.5*k,29.5,9,35,'starWindow');
  for(let j=-5;j<=5;j++){
    b.box(58.45,.49,j*1.15,.142,.98,.142,steel);
    b.box(58.45,.837,j*1.15,.15,.073,.15,light)
  }
  b.side(58.46,1.42,0,-4.01,.69,'street');
  b.side(58.47,1.16,0,12,.113,'white',0xd9d0c2);
  b.front(20.5,6.31,6.73,-5.14,.81,'road'+[1,4,2,3][gap]);
  for(let j=-6;j<=6;j++)b.floor(11.89,.125,j*.72,2.7,.34,'white',0xffc634);
  b.floor(14,.134,2.31,.29,4.44,'white',0xe6d8c5);
  b.side(14,3.52,6,-5.11,.82,'road'+[1,4,2,3][gap]);b.box(14,1.76,6,.1,3.54,.1,steel)
 }
 for(const k of (gap>=0?[-1,1]:[0])){
  const w=gap>=0?9:32.01;
  office(b,28,11.5*k,24,w,height,old||n?'starWindow':'towerGlass',n?0xffefe0:0xbfbcd0);
  b.side(15.71,3,11.5*k,w,6,'curtain');
  b.box(14.99,6,11.5*k,2.1,.5,w,0x9b876b,0x786670,rock);
  if(gap<0)for(let a=0;a<w;a+=4)b.box(14.6,3,11.5*k+a-w/2,.4,6,.4,0xd5bda1);
  b.side(13.92,5.87,11.5*k,w,.095,'white',light);
 }
 let id=[[-415,'heritage'],[-319,'ymca'],[-223,'hotel'],[-95,'hotel2']].find(v=>Math.abs(v[0]-s)<7);
 if(id)b.side(13.86,6.9,0,-14,2.24,id[1]);
 if(n||s===-415||s===-383){
  const peninsula=n;
  for(let k=0;k<4;k++){
   const z=-12+8*k;
   const cream=peninsula?0xe6d5ae:0xe5bf94;
   for(let j=0;j<6;j++){
    let y=9.41+4.03*j;
    b.side(15.56,y,z,8,4.08,'white',cream);
    for(let side of [-1,1]){
     b.side(15.49,y,z+side*1.89,2.52,3.2,'white',0xb29472);
     b.side(15.42,y,z+side*1.89,2.22,2.81,'curtain',j%2?0xe6cba4:0xacbdd1);
     b.side(15.39,y,z+side*1.89,.102,2.88,'white',cream);
     b.side(15.37,y+.56,z+side*1.89,2.24,.096,'white',cream)
    }
    b.box(15.32,y-1.61,z,1.04,.27,8,cream,0xcfad81,0xffe5bb);
    if(!peninsula||j===2||j===5){
     b.side(14.79,y-1.37,z,8.02,.037,'white',light);
     b.box(14.67,y-1.23,z-3.82,.35,1.09,.35,0xf7e0c4);
     b.side(14.51,y-.79,z,8,.086,'white',0xe3c9a5);
     for(let l=0;l<12;l++)b.side(14.54,y-1.17,z-3.64+l*.631,.074,.72,'white',0xb39b85)
    }
   }
   b.box(15.01,32.12,z,2.21,.72,8,0xd2ab82,0xffe0ac);
   b.box(14.46,32.54,z,2.72,.19,8,0xffdcaa,0xb48562)
  }
  if(peninsula&&s===-223){
    office(b,38,0,23,34,104,'office',0xcdc1b1);
    b.box(12.05,4.73,0,6.29,.35,23,0x817361,steel,0xc09d63);
    b.side(8.86,4.73,0,23,.094,'white',light);
    for(let z of [-10,-6,6,10])b.box(9.78,2.34,z,.36,4.7,.36,0xe9cfab)
  }
 }
 road(s).place(b,i);
 if(gap>=0)nightStreet(b,gap)
}
