// One atlas, including alpha masks. All the drawing happens at startup.
export const TAU=Math.PI*2, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export function seed(i){return ()=>((i=Math.imul(1664525,i)+1013904223>>>0)/4294967296)}
export function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
export const ATLAS_H=2560,atlas=canvas(4096,ATLAS_H), tiles={};
import {terminalArt} from './terminalArt.js';
const skyline=new Uint16Array(4096);
import {districtArt} from './districtArt.js';
import {marketArt} from './nightmarket.js';
const queue=[];
export function tile(...entry){queue.push(entry)}
function pack(name,w,h,draw){
 // Fill the lowest free run of columns, keeping the two-pixel gutters.
 let ax=2,ay=Infinity;
 for(let left=0;left+w+4<=skyline.length;){
  let bottom=-1,next=left+1;
  for(let i=left;i<left+w+4;i++)if(skyline[i]>=bottom){
   bottom=skyline[i];next=i+1
  }
  if(bottom+2<ay){ay=bottom+2;ax=left+2}
  if(!bottom)break;
  left=next
 }
 if(ay+h+2>atlas.canvas.height)throw Error('Texture atlas full at '+name);
 let c=canvas(w,h);draw(c,w,h);
 atlas.drawImage(c.canvas,ax,ay);
 // 2px gutters prevent colour bleeding at edges.
 for(let i=1;i<=2;i++){
  atlas.drawImage(c.canvas,0,0,w,1,ax,ay-i,w,1);atlas.drawImage(c.canvas,0,h-1,w,1,ax,ay+h-1+i,w,1);
  atlas.drawImage(c.canvas,0,0,1,h,ax-i,ay,1,h);atlas.drawImage(c.canvas,w-1,0,1,h,ax+w-1+i,ay,1,h)
 }
 tiles[name]={x:ax,y:ay,w,h};skyline.fill(ay+h+2,ax-2,ax+w+2)
}
export function rect(c,col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
export function line(c,col,l,...pts){c.strokeStyle=col;c.lineWidth=l;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke()}
export function poly(c,col,...pts){c.fillStyle=col;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()}
export function circle(c,col,x,y,r){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
export function glow(c,col,x,y,r,s=1){c.save();c.translate(x,y);c.scale(1,s);let g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(c,g,-r,-r,2*r,2*r);c.restore()}
export function grad(c,h,...cols){let g=c.createLinearGradient(0,0,0,h);cols.forEach((e,i)=>g.addColorStop(i/(cols.length-1),e));return g}
export function label(c,col,str,x,y,size,max=1000,font='900'){c.font=font+' '+size+'px "Noto Sans CJK HK","PingFang HK","Microsoft JhengHei",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(str,x,y,max)}
export function noise(c,power,r){
 let w=c.canvas.width,h=c.canvas.height,a=c.getImageData(0,0,w,h);
 for(let i=0;i<a.data.length;i+=4){let n=(r()-.5)*power;for(let k=0;k<3;k++)a.data[i+k]+=n}
 c.putImageData(a,0,0)
}
export const shops=[
 ['龍鳳冰室','DRAGON CAFÉ','#ff3732','#ffda73'],['港灣酒店','HOTEL','#00e9e4','#aafff8'],['金城酒家','KAM SHING','#ff317c','#fff19d'],['深夜食堂','MIDNIGHT','#ff9636','#fffac1'],['星光戲院','STAR CINEMA','#7561ff','#ffa1ed'],['海鮮大排檔','SEAFOOD','#13e18d','#e6ffbe'],['永樂押','PAWN','#f72d30','#ffca39'],['雲吞麵家','NOODLES','#07befa','#f8fffe']
];
function streets(){
 const r=seed(222);
 tile('walk',512,512,(c,w,h)=>{
 rect(c,'#242334',0,0,w,h);
 for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
  let x=i*64+(j%2)*32,y=j*32;
  rect(c,['#957b72','#846e69','#806765','#88726b','#93796f','#876c62'][r()*6|0],x+1,y+1,63,31);
  rect(c,'#ceaba66a',x+1,y+1,62,1);rect(c,'#17172970',x+1,y+31,63,1);
  for(let k=0;k<7;k++)rect(c,'#15142650',x+r()*62,y+r()*32,1+r()*1.6,1)
 }
 for(let i=0;i<380;i++)glow(c,i%2?'#16193518':'#eae1fe0e',r()*512,r()*512,4+r()*28);
 noise(c,41,r)
 });
 tile('road',512,512,(c,w,h)=>{
 rect(c,'#433e41',0,0,w,h);
 for(let j=0;j<230;j++)rect(c,'#17172d17',r()*w,0,1+r()*16,h);
 for(let k=0;k<5;k++){let x=r()*w,y=r()*h;for(let i=0;i<25;i++){let u=x+r()*10-3,v=y+r()*5;line(c,'#0d101e96',1,x,y,u,v);x=u;y=v}}
 noise(c,28,r);
 for(let j=0;j<4000;j++)rect(c,'#b1b7ce40',r()*w,r()*h,1+r()*1.2,1)
 });
 for(let i=0;i<2;i++)tile('wall'+i,512,512,(c,w,h)=>{
 rect(c,i?'#282438':'#353248',0,0,w,h);
 for(let j=0;j<6;j++){
 let y=j*86;
 rect(c,'#111628',0,y,w,5);rect(c,'#6e5661',0,y+5,w,2);
 for(let k=0;k<5;k++){
  let x=5+k*103;
  rect(c,'#15172a',x,y+11,89,57);rect(c,'#805961',x-1,y+66,92,3);
  for(let l=0;l<4;l++){
    let a=x+3+l*21,b=y+14;let lit=r();
    rect(c,lit<.34?['#ffc576','#e89465','#aadeda','#ffe0aa'][r()*4|0]:['#111528','#222840','#434053'][r()*3|0],a,b,19,48);
    rect(c,'#291b3288',a,b,19,r()*33);rect(c,'#151529',a,b+16,19,2);
    if(r()<.3)rect(c,'#fff8c34e',a+3,b+17,6,31)
  }
  if(r()<.5){rect(c,'#101124',x+27,y+52,32,23);rect(c,'#78717c',x+26,y+51,32,19);circle(c,'#25273b',x+37,y+61,8);for(let t=0;t<6;t++)rect(c,'#282331',x+48,y+54+t*2,8,1)}
  rect(c,'#10172b',x+93,y,4,86)
 }}
 noise(c,10,r)
 });
 tile('glass',512,256,(c,w,h)=>{
 rect(c,grad(c,h,'#222139','#784155','#38273d','#191929'),0,0,w,h);
 for(let k=0;k<4;k++){
  let x=k*128;
  rect(c,'#ffedde',x+8,15,104,5);glow(c,'#ffb76680',x+60,39,110);
  rect(c,'#ffac635a',x+10,51,110,150);
  for(let j=0;j<4;j++){
    for(let l=0;l<12;l++){let n=6+r()*15;rect(c,['#fcdf8b','#ff6f49','#c26563','#389898','#6a3950'][r()*5|0],x+10+l*9,91+j*31-n,7,n)}
    rect(c,'#381e32',x+7,91+j*31,114,6);rect(c,'#ffae5b',x+7,92+j*31,114,2)
  }
  rect(c,'#141524',x,0,7,h);rect(c,'#22213a',x,209,128,47);
  poly(c,'#dfecff14',x+42,0,x+72,0,x+6,192,x+6,116)
 }
 rect(c,'#141524',0,0,w,8);rect(c,'#111329',0,43,w,6);noise(c,14,r)
 });
}
function signs(){
 shops.forEach(([name,en,light,inner],i)=>{
 tile('sign'+i,150,444,(c,w,h)=>{
 rect(c,'#100e1e',0,0,w,h);glow(c,light+'60',75,205,102,2.6);
 c.strokeStyle=light;c.lineWidth=6;c.shadowBlur=13;c.shadowColor=light;
 c.beginPath();c.roundRect(6,6,w-12,h-12,i%2?32:7);c.stroke();
 c.lineWidth=2;c.strokeStyle=inner;c.stroke();
 let n=name.length;
 for(let j=0;j<n;j++){
  let y=16+(j+.5)*(h-84)/n;
  label(c,light,name[j],75,y,Math.min(112,365/n),122);label(c,inner,name[j],75,y,Math.min(108,351/n),120);
 }
 line(c,light,3,16,375,134,375);label(c,'#fffadc',en,75,400,26,118)
 });
 tile('shop'+i,448,100,(c,w,h)=>{
 rect(c,'#171427',0,0,w,h);rect(c,light+'48',2,2,w-4,h-4);
 c.shadowBlur=8;c.shadowColor=light;
 for(let j=0;j<2;j++)line(c,light,4,2,4+j*92,w-2,4+j*92);
 label(c,inner,name.split('').join(' '),224,37,53,399);label(c,'#fff9e3',en.split('').join(' '),224,78,18,384)
 })
 });
 tile('clock',160,160,(c)=>{
 circle(c,'#39202c',80,80,79);circle(c,'#ffde99',80,80,73);circle(c,'#fffbbf',80,80,66);
 c.translate(80,80);for(let j=0;j<12;j++){c.rotate(Math.PI/6);rect(c,'#251526',-3,50,6,16)}
 line(c,'#251526',7,-34,-19,0,0,34,-39)
 });
 tile('route',256,54,c=>{rect(c,'#100e18',0,0,256,54);label(c,'#ffad28','尖沙咀碼頭   6',128,26,37,237)});
 tile('taxi',128,48,c=>{rect(c,'#fff9c9',0,0,128,48);label(c,'#eb2226','TAXI',64,25,44,116)});
 tile('cab',180,92,c=>{label(c,'#fffbeb','的 士',90,26,42,156);label(c,'#fffbeb','TAXI',90,70,35)});
 tile('street',320,112,c=>{rect(c,'#f0f1e4',0,0,320,112);rect(c,'#152637',4,4,312,104);label(c,'#fff','Salisbury Road',160,30,32,300);label(c,'#fff','梳 士 巴 利 道',160,81,37,296)});
}
export function textures(images={}){
 streets();signs();const r=seed(785);
 tile('pier',444,96,(c)=>{
 rect(c,'#124438',0,0,444,96);c.strokeStyle='#e0db94';c.lineWidth=4;c.strokeRect(3,3,438,90);
 label(c,'#fffacd','天 星 碼 頭',222,33,44,395);label(c,'#f6f4d5','S T A R   F E R R Y   P I E R',222,71,21,400)
 });
 tile('brick',256,256,(c)=>{
 rect(c,'#633746',0,0,256,256);
 for(let i=0;i<32;i++)for(let x=-16+i%2*8;x<256;x+=16)rect(c,['#a65339','#bc6449','#9c4f41','#b65a3c'][Math.floor(4*r())],x+1,i*8+1,15,7);
 noise(c,19,r)
 });
 tile('lit',256,256,(c)=>{
 for(let j=0;j<256;j++)for(let i=0;i<2;i++){
 let a=(1-Math.abs(j-128)/128)**2;
 c.globalAlpha=(.1+.65*r())*a;
 let x=128+(r()-.5)*30;
 let g=c.createLinearGradient(0,0,256,0);
 for(let [p,col] of [[0,'#ffffff00'],[.32,'#ffffff44'],[x/256,'#fffffffa'],[.68,'#ffffff44'],[1,'#ffffff00']])g.addColorStop(p,col);
 rect(c,g,0,j,256,1)
 }});
 tile('halo',128,128,c=>{for(let [v,a] of [[64,'35'],[40,'45'],[24,'64'],[12,'bf'],[7,'ff']])glow(c,'#ffffff'+a,64,64,v)});
 tile('shade',64,64,c=>glow(c,'#100b24fa',32,32,32));
 tile('dot',64,64,c=>circle(c,'#fff',32,32,31));
 tile('white',4,4,c=>rect(c,'#fff',0,0,4,4));
 tile('tree',384,384,(c)=>{
 for(let j=0;j<72;j++){
 let a=TAU*r(),d=Math.sqrt(r()),x=192+Math.cos(a)*130*d,y=183+Math.sin(a)*109*d;
 line(c,'#241929',7,192,384,188,280,x,y);
 }
 for(let j=0;j<130;j++){
 let a=TAU*r(),d=Math.sqrt(r()),x=192+Math.cos(a)*137*d,y=173+Math.sin(a)*115*d;
 let cols=y<134?['#929434','#838231','#b5ac47','#657135']:['#35381e','#49512b','#314225','#4e602a'];
 for(let k=0;k<145;k++){let t=r()*TAU,sz=Math.sqrt(r())*46;
 let xx=x+Math.sin(t)*sz,yy=y+Math.cos(t)*sz;
 c.fillStyle=cols[(r()*4)|0];c.beginPath();c.ellipse(xx,yy,3+r()*6,2+r()*3,t,0,TAU);c.fill()}
 }});
 tile('sail',256,320,(c)=>{
 for(let k=0;k<8;k++){
 let y=29+k*35,x=38-Math.sin(k*.44)*29+k*4,w=85+Math.sin(k*.34)*101;
 let x2=38-Math.sin((k+1)*.44)*29+(k+1)*4,w2=85+Math.sin((k+1)*.34)*101;
 poly(c,k%2?'#ff4221':'#ec291b',x,y,x+w,y-21,x2+w2,y+15,x2,y+35);
 line(c,'#421724',4,x,y,x+w,y-21);
 line(c,'#ff9a4c',2,x+6,y+4,x+w-5,y-16);
 for(let j=0;j<6;j++)line(c,'#aa1e25',1,x+w*j/6,y-21*j/6,x2+w2*j/6,y+35-21*j/6)
 }});
 for(let j=0;j<2;j++)tile('man'+j,96,96,c=>{
 let col=j?'#34ff95':'#ff332d';circle(c,col,48,48,46);circle(c,'#081422',48,48,42);
 circle(c,col,50,21,8);line(c,col,13,49,31,46,54);
 line(c,col,8,...(j?[25,71,45,50,65,75]:[41,74,44,52,52,52,55,74]));
 line(c,col,6,...(j?[25,52,35,36,49,34,61,46,73,43]:[34,54,34,34,60,34,60,54]));
 });
 districtArt();marketArt();terminalArt(images);waterfrontArt();
 // Tallest first keeps atlasing compact as new shopfronts are added.
 queue.sort((a,b)=>b[2]-a[2]).forEach(entry=>pack(...entry));
 queue.length=0;
}
function waterfrontArt(){
 const names={
 west:'鐘樓   Clock Tower   ↑',west2:'天星碼頭   Star Ferry   ↑',east:'星光大道   Avenue of Stars   ↑',east2:'李小龍銅像   Bruce Lee Statue   ↑',space:'香港太空館   SPACE MUSEUM',garden:'梳士巴利花園   SALISBURY GARDEN',avenue:'星 光 大 道    AVENUE OF STARS',plaque:'李 小 龍    BRUCE LEE', publicPier:'九 龍 公 眾 碼 頭   KOWLOON PUBLIC PIER',road1:'廣東道    Canton Road',road2:'漢口道    Hankow Road',road3:'彌敦道    Nathan Road',road4:'九龍公園徑    Kowloon Park Drive',hotel:'THE   PENINSULA',ymca:'Y M C A',heritage:'1 8 8 1    H E R I T A G E',hotel2:'S H E R A T O N',rose:'ROSEWOOD',taxiplate:'HK  3726',bikeplate:'KT  912',pier2:'中環   CENTRAL     •     灣仔   WAN CHAI',busword:'巴 士 站    BUS STOP',stopline:'慢 駛    SLOW',turn:'迴 旋 處    TURN',aos:'星 光 大 道',jump:'跳',
 };
 for(let [k,txt] of Object.entries(names))tile(k,384,64,(c,w,h)=>{
  if(k.includes('plate')){rect(c,'#ffc735',0,0,w,h);label(c,'#1d1920',txt,w/2,h/2,58,w-25)}
  else {rect(c,k.startsWith('road')?'#22364b':'#211f27',0,0,w,h);label(c,'#ffe6b7',txt,w/2,h/2,41,w-18)}
 });
 const stores={0:'VACHERON CONSTANTIN   ·   OT288',46:'FANATICS   ·   OT247',47:'HAGLÖFS   ·   OT248'};
 for(let i=0;i<68;i++)tile('ot'+i,246,42,(c,w,h)=>{
  rect(c,'#292327',0,0,w,h);
  const t=stores[i];label(c,t?'#fff3cc':'#d2b890',t||'O C E A N    T E R M I N A L',w/2,h/2,t?24:16,w-6);
 });
 tile('print',80,136,(c,w,h)=>{
 rect(c,grad(c,h,'#b48047','#ffe5a2','#6c4827'),0,0,w,h);
 circle(c,'#6a361a',40,65,20);
 for(let i=0;i<5;i++){c.fillStyle='#5a3418';c.beginPath();c.ellipse(17+10*i,41+Math.abs(i-2)*5,4,18-Math.abs(i-2)*3,(i-2)*.17,0,TAU);c.fill()}
 label(c,'#53391c','★   HK   ★',40,108,14,76)
 });
 tile('wet',256,128,(c,w,h)=>{
  c.translate(128,64);c.scale(1,.43);c.beginPath();
  for(let i=0;i<90;i++){let a=i*TAU/90,r=104+7*Math.sin(7*a)+10*Math.sin(a*5)+4*Math.cos(13*a);c.lineTo(r*Math.cos(a),r*Math.sin(a))}
  c.fillStyle='#7885a3';c.fill();c.lineWidth=3;c.strokeStyle='#cde1ff';c.stroke();
 });
 tile('palm',384,256,(c)=>{
  for(let i=0;i<24;i++){
   const a=TAU*i/24,k=Math.sin(a),m=Math.cos(a),dx=156*k,dy=72*m-5;
   const pt=t=>[192+dx*t,132+dy*t-57*Math.sin(t*3.14)];
   for(let j=0;j<35;j++){
    const t=j/35,[x,y]=pt(t),[u,v]=pt(t+.07),r=12+14*Math.sin(t*3.14);
    poly(c,['#213839','#285449','#3f6645','#3a5740'][i%4],x,y,u,v,x+k*r,y+r)
   }
   line(c,'#88905c',1.1,...Array.from({length:21},(_,n)=>pt(n/20)).flat())
  }
 });
}
