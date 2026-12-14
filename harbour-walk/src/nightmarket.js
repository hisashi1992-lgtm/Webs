// Fictional shop signs and food stall inside the existing short cross streets.
// Nothing here is a surveyed shop location.
import {basis,branches,road} from './geo.js';
import {tile,rect,grad,line,circle,label,noise,seed,glow,poly,TAU,clamp} from './art.js';
import {visitor,outfit} from './figures.js';
import {track,walk} from './walking.js';
const f=branches[2],stall=basis(...f.point(20.5+2*6.9,5.64),f.a+Math.PI);
const cream=0xf9d6a4,black=0x21161d,metal=0x928178,cherry=0xc02022,gold=0xffce59;
export function atCounter(p){
 const [x,z]=stall.inverse(p.x,p.z);
 return Math.abs(x)<3.2&&z>=1.54&&z<6.78&&Math.cos(p.yaw-stall.a)>.53
}
export const stallView=()=>stall.point(0,6.36);
export const marketStops=[
 ['咖喱魚蛋檔','漢口道 · 創作場景',...stall.point(-.16,5.12),stall.a+.03,.103],
 ['霓虹街角','漢口道 · 創作場景',...f.point(15.5,-.18),f.a+1.58,.118]
];
export function marketBlock(x,z){
 const [a,d]=stall.inverse(x,z);
 return Math.abs(a)<3.44&&d> -1.68&&d<1.54
}
export function marketArt(){
 tile('fishSign',480,114,(c,w,h)=>{
  rect(c,grad(c,h,'#4d0d13','#c0231a','#660e0d'),0,0,w,h);
  for(const i of [4,9]){c.strokeStyle='#ffc456';c.lineWidth=2;c.strokeRect(i,i,w-2*i,h-2*i)}
  c.shadowColor='#ffb42e';c.shadowBlur=8;
  label(c,'#fff2a8','港 式 咖 喱 魚 蛋',w/2,46,51,w-154);
  label(c,'#ffd79a','C U R R Y    F I S H    B A L L S',w/2,87,18,w-72)
 });
 tile('menuHK',150,202,(c,w,h)=>{
  rect(c,'#ffe0a0',0,0,w,h);rect(c,'#bd1914',3,3,w-6,42);
  label(c,'#ffdfa2','小 食',75,25,31,127);
  ['魚蛋   $12','燒賣   $15','牛丸   $18','魚肉   $16'].forEach((a,i)=>label(c,'#7e1c19',a,75,66+36*i,24,120))
 });
 tile('orb',56,56,c=>{
  const g=c.createRadialGradient(38,17,1,32,28,30);
  for(let [t,l] of [[0,'#fff8b8'],[.35,'#ffbc3f'],[.78,'#c76216'],[1,'#692311']])g.addColorStop(t,l);
  circle(c,g,28,28,27)
 });
 tile('steam',96,128,c=>{
  const r=seed(48);
  for(let i=0;i<21;i++)glow(c,'#ffedda25',40+r()*25+Math.sin(i)*9,r()*93+16,12+r()*14,1.5)
 });
 tile('cafeFront',384,224,c=>{
  const r=seed(645);
  rect(c,grad(c,224,'#332437','#a5654d','#e0a469','#251b29'),0,0,384,224);
  for(let j=0;j<4;j++){
   const x=96*j;
   rect(c,'#815845',x+2,37,94,97);
   for(let i=0;i<3;i++){
    rect(c,'#ffca6f',x+i*30+7,41,25,33);
    for(let k=0;k<4;k++)rect(c,'#b04026',x+i*30+10,48+k*6,14+r()*6,3)
   }
   glow(c,'#ffcc66ad',x+45,36,63);
   rect(c,'#ffecae',x+9,23,73,4);
   for(let i=0;i<2;i++){
    const a=x+22+i*42;
    circle(c,'#38222b',a,95+r()*9,10);
    poly(c,['#2e3440','#5c2e2d','#704938','#3a2b38'][i+j&3],a-8,107,a+9,106,a+19,142,a-16,142);
    rect(c,'#832b20',a-19,128,39,19);
    rect(c,'#f46f30',a-19,128,39,3)
   }
   rect(c,'#201925',x,0,6,160);
   poly(c,'#fff6d71c',x+57,1,x+81,1,x+37,149,x+14,149)
  }
  for(let y of [10,78,145])rect(c,'#341c25',0,y,384,5);
  rect(c,'#1b5554',0,155,384,69);
  for(let x=0;x<384;x+=12)rect(c,'#2b7472',x,156,9,66);
  noise(c,14,r)
 });
 tile('grilleHK',256,168,c=>{
  rect(c,grad(c,168,'#38242c','#ad8876','#423243'),0,0,256,168);
  for(let i=0;i<28;i++){
   rect(c,'#201723',0,i*6,256,1.7);
   rect(c,'#e2c29473',0,i*6+1.7,256,.93)
  }
  for(let j of [12,221]){rect(c,'#ae2126',j,43,19,66);label(c,'#ffe690','福',j+9.5,59,16,17)}
  label(c,'#50202d','休  息',122,81,32,116);
  noise(c,16,seed(65))
 });
 tile('postersHK',264,168,c=>{
  rect(c,'#211423',0,0,264,168);
  for(let i=0;i<3;i++){
   const x=i*86+6;
   rect(c,'#af7b4f',x,16,78,122);
   rect(c,['#254e68','#990c1e','#322855'][i],x+3,19,72,116);
   circle(c,['#ed9c44','#f7ca74','#f19684'][i],x+39,68,28);
   circle(c,'#1f1c2b',x+47,57,14);
   poly(c,'#171825',x+20,109,x+27,73,x+50,63,x+65,109);
   label(c,'#ffdb94',['晚霞','龍城','星夜'][i],x+38,103,28,69)
  }
  for(let x=8;x<264;x+=10)circle(c,'#fff1c3',x,7,2.5);
  noise(c,18,seed(64))
 });
 tile('cabLace',80,48,c=>{
  rect(c,'#e4d5b8',0,0,80,48);
  for(let i=0;i<10;i++)for(let j=0;j<6;j++){
   circle(c,'#756054',i*8+4,j*8+4,2.44);
   circle(c,'#eedec7',i*8+4,j*8+4,.92)
  }
 });
 tile('banner',134,240,c=>{
  rect(c,'#1e611f',0,0,134,240);rect(c,'#f4bd3a',5,4,124,229);
  label(c,'#c42d22','魚',67,66,91,102);label(c,'#c42d22','蛋',67,172,91,102)
 });
 tile('lampHK',88,128,c=>{
  c.beginPath();c.ellipse(44,64,41,54,0,0,TAU);c.clip();
  rect(c,grad(c,128,'#501c0e','#ff3418','#ff9016','#ff3210','#8f180f'),0,0,88,128);
  glow(c,'#ffe932dc',44,63,38,1.5);
  for(let j=0;j<17;j++)rect(c,'#84261055',0,8+j*7,88,1.4);
  label(c,'#b5170a','福',44,65,43,58)
 });
 tile('autumn',328,320,c=>{
  const r=seed(71);
  for(let m=0;m<35;m++){
   const a=r()*TAU,h=r()**.53,x=160+Math.cos(a)*121*h,y=139+Math.sin(a)*116*h;
   line(c,'#392418',4,164,319,148+r()*25,240,x,y);
   for(let j=0;j<28;j++){
    let k=x+r()*71-35,u=y+r()*66-33,m=10+r()*9;
    const shade=['#623b17','#844415','#c16b12','#d08912','#eba11a','#eebd36'][clamp(Math.floor((210-u)/65+r()*3),0,5)];
    poly(c,shade,k,u,k+m,u+4,k+.74*m,u+m,k-.28*m,u+.68*m)
   }
  }noise(c,17,r)
 })
}
function counter(b){
 const n=b.len;
 b.box(0,.531,.96,6.33,.9,.78,0x7d2115,black);
 b.box(0,.979,.96,6.55,.093,.91,metal,cream,0x382321);
 b.box(0,.126,.42,6.44,.04,2.01,black);
 b.front(0,1.55,-1.21,6.34,3.05,'glass',0xf4944b);
 for(let k=0;k<21;k++){
  const x=(k-10)*.314,col=k%2?cherry:cream;
  b.front(x,.555,1.354,.317,.742,'white',col);
  b.q(x,3.25,.586,.319,0,0,0,-.538,2.68,'white',col);
  b.front(x,2.848,1.932,.319,.28,'white',col)
 }
 b.box(0,4.067,.04,6.61,1.33,.28,black,metal);
 b.front(0,4.067,.19,6.43,1.27,'fishSign');
 b.box(0,2.92,.39,6.63,.087,2.75,0x603124,0x952716);
 b.floor(0,2.865,.84,6.39,.104,'white',0xffeea4);
 for(let i=-3;i<=3;i++){
  const x=i*.922;
  b.box(x,2.759,1.41,.087,.218,.089,black);
  b.front(x,2.385,1.41,.531,.702,'lampHK');
  b.side(x,2.385,1.29,.218,.64,'lampHK');
  b.front(x,2.39,1.48,1.13,1.08,'halo',0xff5415,.38);
  b.box(x,2.105,1.41,.107,.054,.097,0xe69927)
 }
 for(let sign of [-1,1]){
  b.box(sign*3.14,1.54,1.33,.087,2.88,.087,metal);
  b.front(sign*2.58,1.677,.57,.657,.895,'menuHK');
  b.side(sign*3.13,2.57,1.29,1.12*sign,2.19,'banner')
 }
 b.floor(0,.143,2.5,8.4,6,'lit',0xff7922,.72);
 const r=seed(213);
 for(let m=-2;m<=2;m++){
  const x=m*1.08;
  b.box(x,1.029,1,.98,.095,.61,metal,cream,0x762918);
  for(let i=0;i<7;i++)for(let j=0;j<4;j++){
   let X=x+(i-3)*.126,Z=1+(j-1.5)*.13,Y=1.101+r()*.031;
   const col=[0xffea9a,0xe5a773,0xffdd8e,0xffede1,0x9cda5e][m+2];
   b.front(X,Y,Z,.139,.132,'orb',col);
   b.floor(X,Y+.043,Z-.034,.113,.121,'orb',col)
  }
 }
 for(let i=0;i<4;i++){
  b.box(-1.58+i*.113,1.167,.763,.092,.222,.099,i%2?cherry:gold);
  b.box(-1.58+i*.113,1.304,.763,.041,.071,.048,cream)
 }
 stall.place(b,n)
}
export function nightStreet(b,idx){
 if(idx===2)counter(b);
 const branch=branches[idx],n=b.len;
 const r=seed(820+idx);
 for(let k of [-1,1])for(let i=0;i<6;i++){
  const u=20.5+i*6.9,a=(i+(k===1?3:0)+idx)%8;
  // The projecting neon lightboxes are visible in both walking directions.
  const s=k*5.21,y=9+r()*2.6;
  if(idx===2&&k===1&&i===2){
   b.front(u,13.35,6.88,-6.9,17.62,'wall0',0xb4a6a0);
   continue
  }
  b.box(u,11.4,8.03*k,6.93,22.6,2.07,black);
  b.front(u,13.8,6.88*k,-k*6.9,15.6,'wall'+(i%2),0xf8dabc);
  const display=['cafeFront','curtain','cafeFront','grilleHK','postersHK','glass','grilleHK','cafeFront'][a];
  b.front(u,2.18,k*6.81,-k*6.87,4.19,display,a===5?0xffc3ab:0xffffff);
  b.box(u-3.41,2.02,k*6.65,.166,3.92,.39,0x52434a,0x96746e);
  b.box(u+1.4,1.883,k*6.603,1.61,3.55,.14,0x22212a);
  b.front(u+1.4,1.88,k*6.52,-k*1.49,3.39,'curtain',a%2?0xa1bcd5:0xe9ac84);
  b.box(u+1.12,1.52,k*6.47,.068,.55,.057,0xe5bc75);
  b.front(u+.26,3.76,k*5.98,-k*3.75,.052,'white',0xffef9a);
  b.box(u,1.04,k*6.51,6.84,.065,.15,0xb89774);
  b.front(u,4.97,k*6.75,-k*6.79,1.45,'shop'+a);
  b.box(u,3.87,k*6.03,6.94,.17,1.73,0x623233,0xbc5541,0x6b3736);
  b.front(u,3.81,k*5.14,-k*6.91,.22,'white',0xe5ab50);
  b.box(u,y,s,.29,6.71,2.29,black);
  for(let sign of [-1,1])b.side(u+.16*sign,y,s,2.18*sign,6.52,'sign'+a);
  for(let j of [7,11])b.box(u,j,6.33*k,.17,.153,1.65,metal);
  const col=[0xff3858,0x2bffe6,0xfc2572,0xff8438,0x4646ff,0x1acaac,0xff3324,0x4acaff][a];
  b.floor(u,.151,k*4.76,5.8,6.33,'lit',col,.48);
  if(a!==1&&a!==6&&a!==4)for(let j=0;j<3;j++){
   b.front(u-2.15+j*2.15,3.35,k*5.44,-k*.46,.74,'lampHK')
  }
  if(a===0||a===3||a===7)b.front(u-1.35,1.72,k*6.38,-k*.72,.98,'menuHK')
 }
 for(let j=0;j<7;j++){
  const x=22.5+j*4.94;
  b.floor(x,.119,0,4.95,8.7,'road',0xbf938e);
  for(let k of [-1,1])b.floor(x,.12,5.36*k,4.96,1.96,'walk',0xffb892);
 }
 for(let j=0;j<5;j++){
  const x=66+7*j;
  b.side(x,13+4*j,0,-15,26+8*j,'wall'+(j%2));
  b.side(x-.05,6,0,-12,2,'shop'+((j+idx+2)%8))
 }
 branch.place(b,n)
}
export function marketLife(){
 const group=[],r=seed(993);
 function adult(F,u,v,id,pose,ang){
  const [x,z]=F.point(u,v),a=outfit({x,z,base:.12,s:.97+r()*.067,pose,angle:ang-F.a,phase:r()*6},id);
  group.push(a);return a
 }
 for(let i=-1;i<=1;i++){
  const a=adult(stall,1.48*i,.4,711+2*i,'cook',0);
  Object.assign(a,{look:3,top:i?0xb63023:0xe33a20,hair:0x211317})
 }
 for(let side of [-1,1])for(let j=0;j<6;j++){
  adult(stall,side*(2.15+r()*1.91),2+j*.61,731+j+(side+1)*5,j%3?'snack':'photo',-side*2.4)
 }
 for(let j=0;j<25;j++){
  const v=-1.65-r()*2.42,a=adult(f,0,0,770+j,null,0);
  a.path=track([f.point(17,j%2?2.42:v),f.point(26,v),f.point(39,v),f.point(56,j%2?2.42:v),f.point(39,v),f.point(26,v)],.81+r()*.55);a.offset=j*2.467
 }
 for(let j=0;j<37;j++){
  const s=-436+j*15.7,u=j%2?11.34:-11.3,a=adult(f,0,0,805+j,null,0);
  a.path=track([road(s,u).point(0,0),road(s+14,u).point(0,0)],.85+r()*.51);a.offset=r()*44;
 }
 return (b,p,t)=>{
  const [px,pz]=stall.inverse(p.x,p.z);
  if(Math.abs(px)<45&&Math.abs(pz)<41){
   for(let k=0;k<13;k++){
    const v=(t*.64+.263*k)%1;
    const [x,z]=stall.point((k%5-2)*1.07+Math.sin(t+k)*.089,.94);
    b.sprite(x,1.19+v*.938,z,.41+.25*v,.6+.4*v,p.yaw,'steam',0xffe8cc,.36*Math.sin(v*Math.PI))
   }
  }
  for(const a of group){
   if(a.path)walk(a,t);
   const dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz);
   if(d<.51||d>34||dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw)<-.4)continue;
   visitor(b,a,d,Math.atan2(dx,-dz),t)
  }
 }
}
