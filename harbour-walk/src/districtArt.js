// All new materials fit inside the original 4096 x 2048 sheet.
import {tile,rect,line,circle,poly,grad,label,noise,seed,glow,TAU} from './art.js';
export const routes=[['2','蘇屋'],['7','樂富'],['1','竹園邨'],['6','荔枝角'],['1A','中秀茂坪'],['5 · 28','富山  ·  樂華'],['5  8  26','尖東站'],['5','富山']];
export const tenants=['GUCCI','CARTIER','DIOR','LOEWE','CHANEL','PRADA'];
export function districtArt(){
 const rng=seed(4949);
 const sign=(name,s,bg='#241e25',fg='#fff1c6',w=384,h=80)=>{
  tile(name,w,h,c=>{
   if(bg)rect(c,bg,0,0,w,h);
   c.shadowColor=fg;c.shadowBlur=6;label(c,fg,s,w/2,h*.5,h*.68,w*.91)
  })
 };
 tile('k11',768,130,(c,w,h)=>{
  rect(c,grad(c,h,'#161320','#392831','#191720'),0,0,w,h);
  for(let x=0;x<w;x+=5)rect(c,'#c194631a',x,0,1,h);
  for(let y of [3,h-4])rect(c,'#f5ce8c',0,y,w,2);
  c.shadowColor='#ffb354';c.shadowBlur=13;
  c.fillStyle='#fff9db';c.textBaseline='middle';c.textAlign='center';
  c.font='bold 103px Georgia,serif';c.fillText('K11',139,69,198);
  c.font='86px Georgia,serif';c.fillText('M U S E A',492,69,465);
  rect(c,'#ffda98',246,25,2,80)
 });
 tile('stone',384,384,(c,w,h)=>{
  for(let i=0;i<8;i++)for(let j=-1;j<4;j++){
   let x=j*96+(i%2)*48,y=i*48;
   rect(c,['#a4806b','#998078','#a28a7f','#9d8579'][rng()*4|0],x,y,96,48);
   rect(c,'#776672',x,y,96,.95);rect(c,'#7c6d73',x,y,1,48);
   rect(c,'#e0d1c3',x,y+1,96,.8)
  }
  noise(c,35,rng)
 });
 tile('atrium',384,384,(c,w,h)=>{
  rect(c,grad(c,h,'#432938','#a16443','#45283a'),0,0,w,h);
  for(let x=0;x<w;x+=96)for(let y=0;y<h;y+=96){
   poly(c,'#6e453c',x,y,x+96,y,x+48,y+48);
   poly(c,'#bb895b',x+96,y,x+96,y+96,x+48,y+48);
   poly(c,'#50313a',x,y+96,x+96,y+96,x+48,y+48);
   line(c,'#dfaa73',2,x,y,x+96,y+96);
   glow(c,'#ffbb52a0',x+48,y+48,33);circle(c,'#fffccb',x+48,y+48,5)
  }
 });
 tile('vine',512,256,(c,w,h)=>{
  for(let i=0;i<300;i++){
   let x=rng()*w,size=20+(rng()**3)*187,r=3+rng()*6;
   for(let y=0;y<size;y+=6){
    x+=rng()*5-2.5;
    circle(c,['#142f31','#233e31','#35523b','#58743e','#728343'][rng()*5|0],x,y,r*rng()+2)
   }
  }
 });
 tile('curtain',512,256,(c,w,h)=>{
  rect(c,grad(c,h,'#122132','#52607b','#b2807a','#614858','#313349'),0,0,w,h);
  for(let k=0;k<4;k++){
   const x=k*128;
   if(rng()>.35){
    rect(c,'#4f35396e',x+1,8,125,h-14);
    for(let j=0;j<8;j++)rect(c,'#ffb07630',x+j*16,4,9,h-8);
    rect(c,'#ffda96',x+6,22,114,5)
   }
   rect(c,'#211d2f',x,0,6,h);rect(c,'#f9b779',x+6,0,2,h);
   poly(c,'#f6d7bb20',x+35,0,x+76,0,x+126,198,x+126,242)
  }
  for(let y of [0,210,251])rect(c,'#221f30',0,y,512,5)
 });
 tile('boutique',512,256,(c,w,h)=>{
  rect(c,grad(c,h,'#342031','#d1905b','#ffdb9c','#99674e'),0,0,w,h);
  for(let j=0;j<3;j++){
   let x=11+j*170;
   rect(c,'#332333',x,19,148,203);rect(c,'#59413e',x+5,28,138,193);
   for(let i=0;i<3;i++){
    let y=83+i*60;
    glow(c,'#ffce87bf',x+73,y-24,86,.63);
    for(let k=0;k<3;k++){
     let a=x+20+k*40;
     c.strokeStyle='#653127';c.lineWidth=3;c.beginPath();c.arc(a+13,y-17,8,Math.PI,TAU);c.stroke();
     rect(c,['#292436','#b44726','#f3bd70','#694344'][rng()*4|0],a,y-18,27,19);rect(c,'#f6ce78',a+12,y-10,4,4)
    }
    rect(c,'#fff1bd',x+6,y,136,3)
   }
   rect(c,'#241d2c',x-9,0,6,256);poly(c,'#fff7d921',x,0,x+70,0,x+150,180,x+150,232);
  }
  rect(c,'#1a1821',0,227,512,29)
 });
 tile('towerGlass',384,384,(c,w,h)=>{
  rect(c,grad(c,h,'#272433','#353548','#211d2c'),0,0,w,h);
  for(let y=0;y<h;y+=48)for(let x=0;x<w;x+=64){
   rect(c,'#141522',x,y,64,32);rect(c,rng()<.4?'#cf8756':'#454154',x+3,y+5,57,25);
   for(let j=0;j<5;j++)rect(c,'#1b15279a',x+5+j*11,y+5,2,25);
   rect(c,'#d7ab79',x,y+33,64,2);rect(c,'#9a7363',x,y+35,64,7)
  }
 });
 tile('office',384,384,(c,w,h)=>{
  rect(c,'#b8a8a4',0,0,w,h);
  for(let y=0;y<h;y+=64){
   for(let x=0;x<w;x+=48){
    rect(c,'#19212b',x+2,y+6,46,41);
    rect(c,rng()>.59?'#ffc68a':'#425169',x+4,y+9,40,33);
    rect(c,'#363240a0',x+4,y+9,40,rng()*24);
    rect(c,'#142536',x+23,y+9,2,34)
   }
   rect(c,'#6c676a',0,y+49,w,8);rect(c,'#eee0ca',0,y+57,w,3)
  }
 });
 tile('watsons',512,96,(c,w,h)=>{
  rect(c,'#009ca4',0,0,w,h);label(c,'white','watsons',146,44,68,248);label(c,'#fff','屈臣氏',388,46,56,190);
  poly(c,'#fc633e',0,h,0,64,40,h);rect(c,'#70fff0',0,h-5,512,5)
 });
 tile('mcd',512,96,c=>{
  rect(c,grad(c,96,'#444347','#272530','#28252f'),0,0,512,96);
  rect(c,'#d62229',0,76,512,19);
  rect(c,'#ff5947',0,76,512,3);
  c.shadowBlur=8;c.shadowColor='#ffdcaa';
  label(c,'#fffdf6',"McDonald's",289,40,54,381,'bold')
 });
 tile('arches',320,224,(c,w,h)=>{
  rect(c,'#16131a',0,0,w,h);
  for(let y=0;y<h;y+=8)rect(c,'#3d3941',0,y,w,2);
  glow(c,'#ef8d273f',158,125,116);
  c.shadowBlur=4;c.shadowColor='#ffa711';
  for(const [size,col] of [[18,'#c6780d'],[15,'#ffca1e'],[10,'#ffdc3f']]){
   c.strokeStyle=col;c.lineWidth=size;c.beginPath();
   c.moveTo(85,187);c.bezierCurveTo(87,-16,157,-12,159,175);
   c.bezierCurveTo(163,-12,231,-16,235,187);c.stroke()
  }
 });
 tile('beauty',320,96,(c,w,h)=>{
  rect(c,grad(c,h,'#196e72','#418b88','#245758'),0,0,w,h);
  label(c,'#e9ffeb','@cosme',160,33,48,289,'500');
  label(c,'#e5ffe9','S T O R E',160,76,31,202,'400')
 });
 tile('starBanner',128,448,(c,w,h)=>{
  rect(c,grad(c,h,'#2b5c9a','#17326f','#2458bd','#0d2446'),0,0,w,h);
  c.strokeStyle='#ffefd0';c.lineWidth=2;c.beginPath();c.arc(64,44,30,0,TAU);c.stroke();
  label(c,'#fff7c8','HKD',64,44,23,52);
  for(const [i,s] of ['香港','數字資產','交易所','HKD.com'].entries())label(c,'#fffdf8',s,64,113+i*35,25,110);
  for(let i=0;i<7;i++)rect(c,'#d4e5ff',14,259+7*i,87+Math.sin(i*3)*15,2);
  for(let i=0;i<7;i++){
   const x=93+Math.cos(i*2)*45,y=335+i*13;
   circle(c,'#fbc068',x,y,29);circle(c,'#986336',x,y,26);circle(c,'#d5954f',x,y,22);
   label(c,'#ffde8d','$',x,y,28)
  }
  noise(c,12,rng)
 });
 tile('starWindow',384,384,(c,w,h)=>{
  rect(c,'#cbb9a5',0,0,w,h);
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){
   const x=i*192,y=j*128;
   rect(c,'#87766d',x,y,192,6);
   rect(c,'#302b31',x+3,y+7,186,92);
   rect(c,grad(c,384,'#6f7789','#384555','#252432','#b39072'),x+7,y+13,177,79);
   if(i+j===1)rect(c,'#fbd4919e',x+7,y+13,177,79);
   for(let n=0;n<3;n++){
    const u=x+7+n*59;
    rect(c,'#22243242',u,y+13,57,rng()*58);
    rect(c,'#252933',u,y+12,3,82);rect(c,'#c4bcb1',u+3,y+12,1,82);
    rect(c,'#fff4cb',u+6,y+18+Math.floor(6*rng()),33,2)
   }
   rect(c,'#353539',x+6,y+39,178,4);rect(c,'#987f74',x+6,y+43,178,1);
   rect(c,'#fae5bf',x,y+97,192,4);
   rect(c,'#9f9086',x+59,y+102,1,26);
   if(j===0)for(let a=0;a<3;a++){
    const k=x+12+a*59;
    rect(c,'#645856',k-1,y+72,45,32);rect(c,'#e1d2c0',k,y+72,41,26);
    circle(c,'#524849',k+13,y+85,11);
    for(let l=0;l<9;l++)rect(c,'#aba294',k+1,y+74+l*2.5,36,1)
   }
  }
  noise(c,19,rng)
 });
 tile('pharmacy',448,224,(c,w,h)=>{
  rect(c,grad(c,h,'#1e1a24','#5d4556','#3e3039'),0,0,w,h);
  for(let i=0;i<5;i++){
   let x=8+i*87;
   rect(c,'#fff6cf',x,9,75,4);
   rect(c,i%2?'#f8cacc':'#f5efd9',x,19,76,28);
   label(c,i%2?'#c93d6a':'#205d70',i%2?'美肌':'健康',x+38,34,19,60);
   for(let j=0;j<5;j++){
    const y=74+j*28;
    for(let k=0;k<8;k++){
     const height=10+rng()*13,u=x+9.6*k;
     rect(c,['#56cfc8','#eee3ce','#f69191','#f8fef6','#82a8cc'][rng()*5|0],u,y-height,8,height);
     rect(c,'#422e474f',u,y-7,8,4)
    }
    rect(c,'#f4d49f',x,y,75,3);rect(c,'#ad183e',x+15,y,31,6)
   }
   rect(c,'#232c33',x-6,0,5,h);
   poly(c,'#d6fdff20',x,42,x+33,7,x+74,113,x+74,192)
  }
  rect(c,'#483d40',0,h-22,w,22);noise(c,13,rng)
 });
 tile('rx',128,96,c=>{
  rect(c,'#009ba5',0,0,128,96);rect(c,'#fff',23,33,82,30);rect(c,'#fff',49,8,30,80)
 });
 sign('entry','入口   ENTRY','#1a2f2c','#fff',192,48);
 tile('diner',512,192,c=>{
  rect(c,grad(c,192,'#2a1e25','#e6ae6d','#894c30','#341f24'),0,0,512,192);
  for(let j=0;j<4;j++){
   const x=10+j*126;
   rect(c,'#201724',x-5,10,124,80);rect(c,j%2?'#f4ce77':'#b63122',x,15,114,70);
   for(let y of [0,1,2,3])rect(c,'#fff2c3',x+6,25+y*9,34-rng()*12,4);
   circle(c,'#eda445',x+78,49,28);
   for(const [i,col] of ['#f5ae4a','#7e3c1e','#f7b72f','#79301a','#90a940','#f09b30'].entries())
    rect(c,col,x+48,42+i*6,59,6);
   rect(c,'#f8dda0',x,111,126,7);rect(c,'#492e2c',x,118,126,21);
   for(let i=0;i<3;i++){
    rect(c,'#291f29',x+40*i,121,27,22);rect(c,'#31272b',x+6+40*i,143,5,32)
   }
   rect(c,'#271d25',x-10,0,6,192);poly(c,'#fff7d91d',x,0,x+49,0,x+115,188,x+76,188)
  }
  rect(c,'#191924',0,174,512,18)
 });
 tile('seven',384,80,(c,w,h)=>{
  rect(c,'white',0,0,w,h);
  for(const [j,col] of ['#ff811b','#118253','#d83926'].entries())rect(c,col,0,6+23*j,w,19);
  rect(c,'#fff9ed',103,0,178,80);label(c,'#d93728','7',192,32,67);label(c,'#007b61','ELEVEN',192,56,25)
 });
 sign('arcade','←  海港城   HARBOUR CITY','#20232b','#fff5d5',448,96);
 sign('star','星 光 行   S T A R   H O U S E','#26373f','#ffd99b',512);
 sign('coffee','STARBUCKS   星巴克','#034d42','#fff1db');
 sign('cafe','大家樂   Café de Coral','#ec7722','#fff8db');
 sign('mtr','尖東站    EAST TSIM SHA TSUI','#1c3752','#fff',512);
 sign('exit','梳士巴利道    SALISBURY RD','#292028','#ffe6ae',448);
 sign('harbour','星光大道    AVENUE OF STARS','#292028','#ffe6ae',448);
 sign('art','香港藝術館    HKMoA','#453438','#fae2d1');
 sign('centre','香港文化中心    HKCC','#5d3d38','#ffe8ba');
 for(let [i,s] of tenants.entries())tile('brand'+i,256,64,c=>{
  rect(c,'#2b2028',0,0,256,64);c.textAlign='center';c.fillStyle='#fff7d9';c.font='36px Georgia,serif';c.fillText(s.split('').join(' '),128,44,239)
 });
 tile('kmb',128,128,c=>{
  circle(c,'#e3dfca',64,64,63);circle(c,'#d32026',64,64,59);circle(c,'#fff7da',64,64,48);
  label(c,'#cf1925','九巴',64,43,34,83);label(c,'#c21824','KMB',64,80,31,92)
 });
 tile('timetable',128,208,c=>{
  rect(c,'#ffffe9',0,0,128,208);rect(c,'#ce1918',0,0,128,22);label(c,'white','BUS STOP',64,11,15);
  for(let j=0;j<5;j++){
   rect(c,'#19406e',4,26+j*36,120,9);
   for(let i=0;i<4;i++)rect(c,'#58616a',7,39+j*36+i*5,97*rng()+12,2)
  }
 });
 for(let [i,[n,to]] of routes.entries()){
  tile('routeK'+i,256,64,c=>{
   rect(c,'#151518',0,0,256,64);label(c,'#ffbf4d',to,78,31,34,138);
   label(c,'#ffba32',n,201,31,46,94)
  });
  tile('stop'+i,160,92,c=>{
   rect(c,'#f5f1df',0,0,160,92);label(c,'#17243c',n,80,26,45,151);
   rect(c,'#ca2421',0,54,160,38);label(c,'#fff',to,80,71,24,154)
  })
 }
}
