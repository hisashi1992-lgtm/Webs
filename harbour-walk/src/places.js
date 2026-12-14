// World units are metres. +X is inland, +Z runs east along the water.
// Curved promenade and local building axes are defined in geo.js.
import {marketStops,marketBlock} from './nightmarket.js';
import {pierStop,pierBlocked} from './ferry.js';
import {oceanUV} from './geo.js';
import {clamp,TAU} from './art.js';
import {oceanHeight,oceanBlocked,hcStops} from './ocean.js';
import {oceanBatches} from './terminal.js';
import {corner,busView,stands,bayX,parked,stationBlocked,stationHeight} from './forecourt.js';
import {starHouse} from './starHouse.js';
import {Batch} from './engine.js';

import {coast,shore,areas,lane,road,dock,statue,pond,bridge,plazaHeight,roadNear,begin,end,sideStreet,streetTrees} from './geo.js';
export const K=144, TERMINUS=-496,CLOCK=-432;
export const rise=1.8,tread=.35,steps=12;
export const destinations=[
 ['星光大道','維港海濱',...coast(71.11,5.95).point(0,0),-1.78,-.158],
 ['尖東站','巴士站',...road(51,-14).point(0,0),road(51).a+.28,.08],
 ['尖沙咀鐘樓','九廣鐵路 · 水池',116,-432.5,-1.565,.249],
 busView,corner,
 ['香港太空館','梳士巴利道',190,-173,-.51,.18],
 ['K11 MUSEA','海旁入口 · 中庭',...dock.point(-11,14),dock.a+1.09,.2],
 ...hcStops,
 ['李小龍銅像','星光大道東端',...statue.point(6.1,-2.7),statue.a-1.99,.014],
 ['香港文化中心','觀景台 · 海旁樓梯',13,-348,-1.87,.02],
 ['的士','梳士巴利道 · 開車門',...road(-146,-10.38).point(0,0),road(-146).a+1.48,-.17],
 ['電單車','梳士巴利道 · 騎車',...road(-313,9.66).point(0,0),road(-313).a-1.43,-.19],
 ['香港藝術館','海旁廣場',24,-210,1.99,.21],
 ['K11 MUSEA 中庭','地下 · 金色吊飾',...dock.point(26,0),dock.a+1.58,.21],
 ['九龍公眾碼頭','水邊長廊',4.6,-365,-1.35,-.04],pierStop,...marketStops
];
const bronze=0x84624c,shadow=0x2e2130,ivory=0xeee0c3,light=0xffdd8a,brass=0xcf9a5c,metal=0x313446;
function mallHeight(x,z){
 if(x>=22&&x<=61&&Math.abs(z-K)<=11)return rise;

 if(Math.abs(z-K)>7.8)return 0;
 // Follow each tread with a short rounded transition at its riser.
 let d=Math.min(x-13,66-x);
 if(d<=0)return 0;
 if(d>=steps*tread)return rise;
 const i=Math.floor(d/tread),f=clamp((d/tread-i)*1.6);
 return (i+f*f*(3-2*f))*rise/steps
}
const near=(a,b,half)=>Math.abs(a-b)<half;
function mallBlock(x,z){
 const dz=Math.abs(z-K);
 if(dz<80.32){
  if(x>21.68&&x<61.32){
   if(dz>10.59)return true;
   if((near(x,22,.42)||near(x,61,.42))&&dz>3.76)return true
  }
  if((x>12.68&&x<21.7||x>61.28&&x<66.32)&&dz>7.42&&dz<11.36)return true;
  if(x>61&&x<64.4&&near(dz,11.55,.92))return true;
  if(x>18.04&&x<21.75&&dz>10.85)return true;
  
 }
 return false
}
export function ground(x,z,roof=false){
 if(z<-542&&oceanUV(x,z)[1]>=0)return oceanHeight(x,z,roof);
 if(z<-448)return stationHeight(x,z);
 if(z< -270)return plazaHeight(x,z);
 const [u,v]=dock.inverse(x,z);return mallHeight(u,v+K)
}
export function blocked(x,z,roof=false){
 if(roof)return oceanBlocked(x,z,true);
 if(z< -450){
  if(pierBlocked(x,z))return true;
  if(z< -542){
   const [u,d]=oceanUV(x,z);
   if(d>342||d>6&&u>36||oceanBlocked(x,z))return true
  }
 }
 const [inland,s]=shore(x,z),[r,d]=lane(x,z);
 if(r>8.1&&z> -461&&z<-138&&sideStreet(x,z)>=0)return marketBlock(x,z);
 if(inland<.57||s>425||s< -925||r>15.2||x>436||z<-462&&x>179)return true;
 if(z<-433&&stationBlocked(x,z))return true;

 if(z>=-409&&z<=-259&&Math.abs(x-26)<1.5&&Math.abs(z+398-Math.round((z+398)/12)*12)<1.5)return true;
 if(Math.abs(x-130)<1.5&&z> -201&&z<-134.49&&Math.abs(z+199-Math.round((z+199)/9)*9)<1.49)return true;
 if(Math.abs(Math.abs(z+432.5)-9.1)<1.47&&x>45&&x<103.24&&Math.abs(x-46.75-Math.round((x-46.75)/11)*11)<1.47)return true;
 if(Math.abs(z-CLOCK)<4.08&&Math.abs(x-36)<4.08)return true;
 for(const [a,b,c,e] of [...areas,pond])if(x>a-.3&&x<b+.3&&z>c-.3&&z<e+.3)return true;
 if(Math.hypot(x-168,z+215)<21.2)return true;
 if(z>bridge[0]&&z<bridge[1]&&x>8.66&&x<17.34&&(x<9.64||x>16.36))return true;
 if(Math.hypot(x-statue.x,z-statue.z)<2.74)return true;
 if(Math.abs(s-311)<44){const [du,dv]=coast(311,66).inverse(x,z);if(Math.abs(du)<25.6&&Math.abs(dv)<36.38)return true}
 if(d>begin&&d<end){
   const delta=d-begin,cycle=delta-32*Math.floor(delta/32);
   const tree=begin+14+16*Math.round((d-begin-14)/16);
   if(Math.abs(d-tree)<1.56){
    const mask=streetTrees(tree);
    if((mask&1)&&Math.abs(r+13.1)<1.48||(mask&2)&&Math.abs(r-12.99)<1.48)return true
   }
   if(Math.abs(r-10.3)<.38&&Math.abs(cycle-10)<.45||Math.abs(r+10.3)<.38&&Math.abs(cycle-26)<.45)return true;
   if(Math.abs(r-14.6)<.5&&Math.abs((delta+2)%4-2)<.5)return true;
 }
 if(r< -9.3&&r> -13.5&&Math.abs(d-39)<6&& (Math.abs(r+12.7)<.45||Math.abs(d-39)<2&&Math.abs(r+11.6)<.74))return true;
 if(Math.abs(r)<9.5&&d>begin&&d<end&&Math.abs(d-roadNear(d)-3)<.44&&Math.abs(Math.abs(r)-8.45)<.42)return true;
 if(s> -265&&s<419){
   let k=Math.round((s-8)/24),ds=s-(k*24+8);
   if(Math.abs(ds)<.45&&Math.abs(inland-1)<.44)return true;
   if(Math.abs(ds-6)<1.7&&Math.abs(inland-10.2)<1.6&&k<16)return true;
   if(Math.abs(ds+5)<1.76&&inland<2.05&&s> -100)return true;
 }
 const [u,v]=dock.inverse(x,z);
 if(Math.abs(v)>12&&Math.abs(v)<80.35&&u>18.05&&u<=21.78)return true;
 return mallBlock(u,v+K)
}
function horizontalRail(b,x1,y1,z,x2,y2,w,col){
 b.q((x1+x2)/2,(y1+y2)/2,z,x2-x1,y2-y1,0,0,-w,0,'white',col);
 b.q((x1+x2)/2,(y1+y2)/2+w/2,z,x2-x1,y2-y1,0,0,0,w,'white',col)
}
function stairs(b,front){
 let x0=front?13:66,s=front?1:-1,len=steps*tread,landing=front?22:61;
 for(let i=0;i<steps;i++){
  let x=x0+s*i*tread,h=rise/steps,y=h*(i+1);
  b.floor(x+tread*s*.5,y,K,tread+.002,15.6,'white',i%2?0xcbb2a0:0xc2ab98);
  b.side(x,y-h*.5,K,15.6,h,'white',0x6a4f49);
  b.side(x-s*.004,y-.032,K,15.6,.029,'white',light);
  b.floor(x+tread*s*.8,y+.003,K,.018,15.55,'white',bronze)
 }
 const start=x0+s*len;
 b.floor((start+landing)/2,rise,K,Math.abs(landing-start)+.01,15.6,'stone',0xe1c6b1);
 for(let sign of [-1,1]){
  let z=K+sign*7.62;
  horizontalRail(b,x0,.96,z,start,rise+.96,.079,brass);
  horizontalRail(b,x0,.48,z,start,rise+.48,.044,brass);
  for(let j=0;j<=4;j++)b.box(x0+s*len*(j/4),.51+rise*j/4,z,.047,1.02,.047,brass);
  let m=(x0+landing)*.5,w=Math.abs(x0-landing);
  b.box(m,1.02,K+sign*9.43,w,2.04,3.26,0x7c5e4b,0x5e493f,0xad886c);
  b.box(m,2.14,K+sign*9.43,w-.18,.32,3.1,0x294335,0x284338,0x476f38);
  b.front(m,1.64,K+sign*7.782,w,1.25,'vine');
  b.side(x0-.012*s,1.81,K+sign*9.43,3.26,.09,'white',light);
  b.side(x0-.018*s,1.47,K+sign*9.43,3.28,1.41,'vine');
  for(let n=0;n<7;n++){
   let j=n%3,xx=m+(n/6-.5)*(w-1.2),zz=K+sign*(9+Math.sin(n));
   b.front(xx,2.6+j*.12,zz,1.86,1.5+j*.2,'tree');b.side(xx,2.6+j*.12,zz,1.6,1.72,'tree')
  }
 }
}
function ribbon(b,x1,x2,z1,z2,y,h,tex,tint,depth=0){
 const x=.5*(x1+x2),z=.5*(z1+z2);
 b.q(x,y,z,x2-x1,0,z2-z1,0,-h,0,tex,tint);
 if(depth)b.q(x+depth/2,y-h*.5,z,x2-x1,0,z2-z1,depth,0,0,'white',shadow)
}
function facade(b){
 // Segmented, undulating bronze balconies with a planted outside edge.
 for(let d=-80;d<80;d+=4){
  let z=K+d;
  for(let k=0;k<5;k++){
   const wave=v=>19.25+1.68*Math.cos(v*.103+k*.76)+.95*Math.cos(v*.058-k*.4)+k*.6;
   const a=wave(d),e=wave(d+4),y=9+k*5.24;
   ribbon(b,a,e,z,z+4,y+2.62,5.27,'curtain',k%2?0xffe3dd:0xdacbda);
   ribbon(b,a-1.09,e-1.09,z,z+4,y+.44,.88,'white',k%2?0xc09369:0xb17b57,4.8);
   ribbon(b,a-1.105,e-1.105,z,z+4,y+.068,.069,'white',0xffdc9e);
   ribbon(b,a-1.13,e-1.13,z,z+4,y+.68,.047,'white',0xfacf83);
   if(Math.cos(d*.18+k*1.36)>.02)ribbon(b,a-1.15,e-1.15,z,z+4,y+.24,1.55,'vine',0xffefce);
  }
  if(Math.abs(d+2)>12){
   b.side(18.7,4.97,z+2,4.015,8.23,'curtain');
   b.side(18.68,2.48,z+2,4.01,4.96,'boutique',0xe7c7bb);
   b.side(18.63,5.66,z+2,4.02,1.42,'white',shadow);
   b.side(18.52,7.47,z+2,4.04,1.94,'vine');
   if(d%12===0&&Math.abs(d+6)>12&&d<72){
    b.side(18.49,5.69,z+6,-7.85,1.24,'k11');
    b.box(18.39,4,z,.46,8,.61,bronze,0xb08c71,brass);
    b.side(18.145,4.1,z,.08,7.6,'white',light)
   }
  }
 }
 b.box(42,35.43,K,41,.89,160,bronze,0xd19e71);
 for(let dir of [-1,1]){
  for(let j=0;j<4;j++)b.front(41.4,4.4+8.8*j,K+80*dir,39.5,8.81,'curtain');
  b.front(20.17,4.5,K+80*dir,3.05,9,'white',bronze);
  for(let j=0;j<4;j++){
   let v=K+dir*(19.99+j*16);
   b.side(61,4.58,v,16.02,9.2,'curtain');
   b.side(61,21.95,v,16.04,25.6,'towerGlass');
  }
  b.side(61,16.44,K+dir*78,4.01,33,'curtain');
 }
 b.side(61,22.04,K,24.2,26.08,'towerGlass');
 // Stepped residential and office volumes behind the podium.
 for(let [z,height,w] of [[K+44,110,48],[K-25,83,62],[K-63,218,29]]){
  const floors=Math.ceil((height-35)/16);
  for(let f=0;f<floors;f++){
   let y=43+f*16;
   for(let s of [-1,1]){
    b.side(42+s*13,y,z,w,16.05,'towerGlass');b.front(42,y,z+s*w*.5,26,16.05,'towerGlass');
   }
  }
  for(let j=0;j<=4;j++)b.side(28.93,35+8*floors,z+w*(j/4-.5),.21,16*floors,'white',0xceb299)
 }
}
function entrance(b,front){
 const x=front?22:61,s=front?-1:1;
 // A clear central portal. Casing, transom and fixed sidelights stay outside the walking path.
 for(let d of [-1,1]){
  b.side(x,3.66,K+8*d,8,3.83,'curtain');
  b.side(x,.91,K+9.88*d,4.25,1.82,'white',bronze);
  for(let k=0;k<=4;k++){
   const v=K+d*(4+k*2);
   b.box(x,4.12,v,.36,4.78,.11,brass);
   b.box(x,2.66,v,.62,1.78,.063,ivory);
  }
  b.box(x+s*1.5,4.38,K+d*11.55,3.12,8.76,1.18,0x6b5040,0x422f2d);
  b.side(x+s*3.08,5.09,K+d*11.55,1.26,7.16,'vine')
 }
 b.side(x,7.27,K,24,3.46,'curtain');
 b.box(x,5.68,K,.57,.19,22,brass);
 b.side(x+s*.35,5.66,K,21.95,.056,'white',light);
 const depth=front?6.92:3.3;
 b.box(x+s*depth/2,8.26,K,depth,1.74,25.7,0x775040,shadow,bronze);
 for(let j=-1;j<=1;j++)b.floor(x+s*depth/2,7.382,K+j*8.54,depth,8.58,'atrium');
 b.side(x+s*(depth+.01),7.5,K,25.72,.14,'white',light);
 b.side(x+s*(depth+.03),8.38,K,s*14.8,2.48,'k11');
 for(let v of [K-6,K,K+6])b.floor(x+s*3.24,1.817,v,6.85,5.5,'lit',0xffc66e,.62);
}
function lantern(b){
 // Hollow gilded sphere with crossing ribbons, suspended above the atrium's centre.
 const xyz=(a,v)=>[41.5+3.7*Math.cos(a)*Math.sin(v),8.8+3.7*Math.cos(v),K+3.7*Math.sin(a)*Math.sin(v)];
 function rod(p,q,size,col){
  let [x,y,z]=p,[X,Y,Z]=q;
  for(let axis of [[0,size,0],[size,0,size*.4]])b.q((x+X)/2,(y+Y)/2,(z+Z)/2,X-x,Y-y,Z-z,...axis,'white',col)
 }
 for(let i=0;i<12;i++)for(let j=0;j<12;j++){
  let a=i*TAU/12,v=Math.PI*j/12,t=Math.PI/12;
  for(let s of [-1,1])rod(xyz(a+s*v,v),xyz(a+s*(v+t),v+t),.097,s>0?0xffd66b:0xd68c38);
  if(j%3===0)rod(xyz(a,v),xyz(a+TAU/12,v),.12,0xffeca9)
 }
 b.box(41.5,14.8,K,.036,5.21,.036,brass);
 for(let j=0;j<12;j++){
  let x=41.5+2.4*Math.sin(j*23),z=K+2.1*Math.cos(j*34);
  let y=8.68+Math.cos(j*17)*1.42;
  b.box(x,y,z,.19,.29,.19,0xfff5a2);
  b.side(x,y,z,2.4,2.4,'halo',0xffb530,.85)
 }
 b.floor(41.5,1.825,K,9.2,9.2,'shade',0xffffff,.56)
}
function atrium(b){
 for(let j=0;j<6;j++){
  let x=25.25+j*6.5;
  for(let d of [-1,1]){
   let z=K+d*11;
   b.front(x,4.01,z,6.52,4.42,'boutique');
   if(j%3===1)b.front(x,6.74,z,-d*6.5,1.1,'k11');
   b.front(x,12.3,z,6.52,10.5,'curtain',0xe1bfa2);
   b.box(x-3.15,9.6,z,.29,15.64,.44,bronze);
   b.box(x,7.52,z-d*.7,6.52,.51,1.57,bronze,shadow,ivory);
   b.front(x,7.34,z-1.55*d,6.5,.065,'white',light);
   b.front(x,7.22,z-1.58*d,6.5,1,'vine');
   b.front(x,8.45,z-1.44*d,6.5,.82,'white',0xa4deea,.3);
   b.front(x,8.92,z-1.44*d,6.5,.09,'white',brass);
   b.floor(x,1.819,K+7.75*d,6.55,6.45,'lit',0xffcf76,.61)
  }
  for(let k=-1;k<=1;k++){
   b.floor(x,1.8,K+7.34*k,6.52,7.35,'stone',0xffeedc);
   b.floor(x,17.64,K+7.34*k,6.53,7.36,'atrium')
  }
 }
 for(let d of [-1,1]){
  const x=41.5+19.5*d;
  b.side(x-d*.09,12.6,K,22.1,10.1,'curtain');
  b.side(x-d*.32,6.42,K,-d*6.86,1.05,d===1?'exit':'harbour');
  for(let s of [-1,1])b.floor(41.5,1.812,K+s*(4.27+.09*d),39,.068,'white',bronze)
 }
 lantern(b)
}
function mall(b){facade(b);stairs(b,true);stairs(b,false);entrance(b,true);entrance(b,false)}

function busStop(b,x,z,i){
 b.box(x,1.45,z,.076,2.9,.076,0xb22627);
 for(let s of [-1,1]){
  b.front(x,2.84,z+.06*s,s*.68,.68,'kmb');
  b.front(x,2.21,z+.061*s,s*.79,.46,'stop'+i);
  b.front(x,1.38,z+.063*s,s*.56,.93,'timetable');
 }
}
function salisbury(b){
 b.box(69.46,2.79,135,2.87,.19,9.14,0x721f26,0xb22b2b,0xd7b2a2);
 for(let j=-1;j<=1;j++){
  b.box(68.4,1.38,135+4.39*j,.11,2.76,.12,metal);
  b.side(68.438,1.41,135+j*3,2.98,2.23,'white',0x8fdee4,.26)
 }
 b.side(68.01,2.83,135,-8.3,.91,'mtr');
 b.front(69.44,2.77,139.63,2.64,.56,'stop6');
 b.box(69.32,.49,135,.54,.135,3.43,metal,metal,ivory);
 for(let d of [-1,1])b.box(69.32,.23,135+d*1.42,.42,.46,.12,metal);
 b.box(69.6,2.66,135,.13,.055,8.7,light);
 b.side(68.33,1.43,132.95,-1.23,1.98,'timetable');
 busStop(b,70.8,140.31,6);
 for(let i=0;i<10;i++)b.floor(71.18,.033,131+i,.37,.61,'white',0xffcc3a)
}
export function doubleDecker(b,x,z,i){
 const red=i!==1&&i!==4,paint=red?0xc92028:0xc3a56b,side=red?0xa42226:0xab8254;
 // 12 m, three axles, with a front LED display and shallow wheel wells.
 b.floor(x,.021,z,4.31,14.7,'shade',0xffffff,.94);
 b.box(x,2.38,z,2.52,4.06,11.99,paint,side,0xeee1c7);
 for(let dir of [-1,1]){
  const X=x+1.27*dir;
  for(let y of [1.55,3.46]){
   b.side(X,y,z,11.89,1.36,'white',0x131828);
   for(let j=0;j<7;j++){
    const v=z-5.1+j*1.69;
    b.side(X+dir*.018,y,v,1.57,1.17,'white',j%3?0x33404f:0x4d4550);
    b.side(X+dir*.023,y+.47,v,1.38,.041,'white',0xffdb97);
    for(let l of [-1,1])b.side(X+dir*.024,y-.29,v+l*.32,.36,.44,'white',0x222537)
   }
  }
  b.side(X+dir*.04,2.51,z,12,.49,'white',paint);
  b.side(X+dir*.045,2.53,z+1.25,6.72,.43,'white',0xfdd791);
  for(let offset of [-4.26,-2.85,3.57]){
   b.side(X+dir*.055,.64,z+offset,1.29,1.28,'dot',0x101222);
   b.side(X+dir*.06,.64,z+offset,.74,.73,'dot',0xc1b8b2);
   b.side(X+dir*.065,.64,z+offset,.41,.4,'dot',0x525161)
  }
  for(let y of [1.54,3.47]){
   b.front(x,y,z+6.007*dir,2.43,1.47,'white',0x101827);
   b.front(x,y,z+6.02*dir,2.31,1.25,'white',0x233042);
   b.front(x,y+.46,z+6.032*dir,2.15,.04,'white',0xffd795)
  }
  b.front(x,2.52,z+dir*6.034,dir*2.41,.6,'routeK'+(i===5?7:i));
  for(let d of [-1,1]){
   b.front(x+d*.89,.62,z+6.04*dir,.39,.17,'white',dir>0?0xfff1c1:0xf72624);
   b.front(x+d*.89,.62,z+6.05*dir,1.61,1.48,'halo',dir>0?0xffc655:0xff2922,.86)
  }
  b.front(x,.56,z+6.038*dir,.56,.14,'white',dir>0?ivory:light)
 }
 for(let v of [z+5.06,z+.71]){
  b.side(x-1.333,1.38,v,1.28,2.2,'white',0x141723);
  for(let d of [-1,1])b.side(x-1.34,1.41,v+d*.301,.511,1.93,'white',0x354255)
 }
}
function terminal(b){
 const start=b.len;
 for(let k=-3;k<3;k++)for(let j=0;j<4;j++)b.floor(13.75+9.5*j,.016,TERMINUS+9*k+4.5,9.505,9.005,'road');
 for(let i=0;i<6;i++){
  const x=bayX(i);
  b.box(x,.063,-496,2.36,.12,49,0x80796f,0xcbbe9c,0x908080);
  b.floor(x+1.04,.135,-496,.16,48,'white',0xfde095);
  b.box(x,3.17,-498,2.97,.19,41.6,0x236754,0x256354,0x549078);
  for(let d of [-1,1]){
   b.side(x+1.503*d,3.14,-498,41.63,.25,'white',0xadd6c0);
   b.q(x+d*.79,3.48,-498,1.68*d,-.55,0,0,0,41.64,'white',d<0?0x3b805f:0x28644e)
  }
  for(let j=0;j<=5;j++){
   let z=-478-j*8;
   b.box(x-.75,1.64,z,.19,3.12,.18,0xe5ddbe,0xbaae93);
   b.q(x-.06,2.77,z,1.48,.69,0,0,-.09,0,'white',ivory);
   b.box(x,3.05,z-2.8,.11,.047,2.25,0xffefad);
   b.floor(x+.18,.131,z,2.01,6,'lit',0xffcb80,.45)
  }
  b.front(x,2.97,-477.07,2.35,.57,'routeK'+i);
  busStop(b,x,-476,i);
  b.box(x-.35,.5,-497,.56,.19,3.05,0x436157);
  for(let d of [-1,1])b.box(x-.35,.29,-497+d*1.21,.47,.4,.07,metal);
  for(let n=0;n<10;n++){
   b.floor(x+4.78,.029,-474.2-n*4.7,.094,2.85,'white',0xffe4ac);
   b.floor(x+.5,.139,-476.9-n*.78,.69,.074,'white',0xf6cf4f)
  }
 }
 for(let j=0;j<47;j++)b.floor(9.64+j*.79,.036,-469,.393,3.82,'white',0xffdc83);
 for(let [i,v] of parked)doubleDecker(b,bayX(i)+2.94,v,i);
 stands.place(b,start);
 starHouse(b)
}
export function landmark(b,[x1,x2,z1,z2,kind,h]){
  const z=(z1+z2)/2,x=(x1+x2)/2,w=x2-x1,l=z2-z1,n=Math.ceil(l/12),color=kind==='art'?0x8c8289:0xc68c6e;
  b.box(x,h/2,z,w,h,l,0x665560,0x342942,0xb9a194);
  for(let i=0;i<n;i++){
   const v=z1+l*(i+.5)/n;
   b.side(x1-.04,3.43,v,l/n+.01,6.8,'curtain');
   b.side(x1-.25,3.5,v-l/n/2,.61,7,'white',color);
   b.side(x1-.05,(7+h)/2,v,l/n+.01,h-7,'stone',color);
   b.side(x1-.17,6.94,v,l/n+.01,.128,'white',light)
  }
  b.side(x1-.26,9.16,z,-14.88,2.67,kind);
  for(const v of [z1-.02,z2+.02])for(let j=0;j<3;j++){
   const a=x1+w*(j+.5)/3;
   b.front(a,h*.5,v,w/3+.01,h,'towerGlass',0xe7d0cc);
   b.front(a,6.82,v+(v<z1?-.02:.02),w/3+.01,.23,'white',light)
  }
  if(kind==='centre')for(let s of [-1,1]){
   for(let j=0;j<14;j++){
    const v=j/14,U=(j+1)/14,Y=h+18*v*v,y=h+18*U*U;
    b.q(x,(Y+y)/2,z+s*l*(v+U)/4,w,0,0,0,y-Y,s*l/28,'white',0xd59c7a);
    b.side(x1-.015,(h+Y)*.5,z+s*l*(v+U)/4,l/28+.03,Y-h+.35,'stone',0xfac5a3);
    b.side(x2+.015,(h+Y)*.5,z+s*l*(v+U)/4,l/28+.03,Y-h+.35,'stone',0xc79472);
    for(let X of [x1,x2])b.q(X,(Y+y)/2,z+s*l*(v+U)/4,0,y-Y,s*l/28,0,-.54,0,'white',0xffe6b4)
  }
   b.front(x,h+9,z+s*l/2,w,18,'stone',0xc78266)
  }
}
export function features(){
 const data=[],getOcean=oceanBatches(Batch);
 function add(f,r,build,u=0,v=0){
  data.push([f.x,f.z,r,()=>{const b=new Batch();build(b);for(let i=0;i<b.len;i++){b.faces[i][0]-=u;b.faces[i][2]-=v}f.place(b);return b}])
 }
 add(dock,227,mall,0,K);add(dock,78,atrium,0,K);
 add(road(39,-11.65),98,salisbury,69.46,135);
 data.push([89,-503,183,()=>{let b=new Batch();terminal(b);return b}]);
 for(let site of areas.slice(0,3)){
  const [a,b,c,d]=site;
  data.push([(a+b)/2,(c+d)/2,209,()=>{let b=new Batch();landmark(b,site);return b}])
 }
 const cache=new Map();
 return (x,z)=>{
  let batches=getOcean(x,z);
  for(let [u,v,r,build] of data){
   if((x-u)**2+(z-v)**2>=r*r){cache.delete(build);continue}
   if(!cache.has(build))cache.set(build,build());
   batches.push(cache.get(build))
  }
  return batches
 }
}
