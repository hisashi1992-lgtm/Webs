import {tile,rect,grad,line,circle,label,seed,glow,noise,poly,TAU} from './art.js';

const gold='#ffedc0';
function inscription(c,txt,x,y,w,size,color=gold,bold=false){
 c.save();c.shadowBlur=size*.08;c.shadowColor='#f7ad63';c.fillStyle=color;
 c.font=(bold?'700 ':'')+size+'px "Times New Roman", "Noto Serif CJK HK", serif';
 c.textAlign='center';c.textBaseline='middle';c.fillText(txt,x,y,w);c.restore()
}
export function terminalArt(images){
 const rng=seed(2234);
 tile('hc',1080,120,(c,w,h)=>{
  rect(c,grad(c,h,'#55515a','#252635','#181e2a','#313134'),0,0,w,h);
  for(let i=0;i<12;i++)rect(c,'#ffffff18',i*90,0,1,h);
  // Interlocking ocean red and amber strokes.
  for(let k=0;k<3;k++){
   c.save();c.translate(63,61);c.rotate(k*TAU/3);
   c.strokeStyle=['#ff5d36','#ffaf26','#ed3543'][k];c.lineWidth=13;
   c.beginPath();c.arc(0,-12,23,.08,Math.PI*1.73);c.stroke();c.restore()
  }
  inscription(c,'HARBOUR CITY',476,65,675,88,'#fffcee',true);
  label(c,'#fff9ea','海港城',932,61,75,214);
  for(const y of [1,118])rect(c,'#dbb981',0,y,w,2)
 });
 tile('campaign',768,320,(c,w,h)=>{
  rect(c,grad(c,h,'#0d1126','#392639','#85352c','#e07836'),0,0,w,h);
  glow(c,'#ff9a47aa',w*.75,245,195);glow(c,'#da3c5d60',154,190,145);
  for(let i=0;i<75;i++){
   let p=[],k=i/74;
   for(let x=-1;x<=w;x+=3)p.push(x,246+(.64-k)*90+Math.sin(x*.008+1.8*k)*57+Math.cos(.013*x-1.3*k)*21);
   line(c,i%5===0?'#fff4aa99':'#ffad7748',i%4?1:2,...p)
  }
  for(let i=0;i<820;i++){
   let x=rng()*w,y=rng()*h,r=rng()**5;
   glow(c,'#ffb72c85',x,y,2+11*r);circle(c,'#fff2d8',x,y,.42+1.28*r)
  }
  inscription(c,'Ocean Terminal',w/2,135,w*.9,85,'#fff3da');
  inscription(c,'H O N G   K O N G     •     維 多 利 亞 港',w/2,202,550,23);
 });
 for(let i=0;i<3;i++)tile('salon'+i,900,300,(c,w,h)=>{
  if(images.shops)c.drawImage(images.shops,0,i*360+2,1080,356,0,0,w,h);
  else{
   rect(c,grad(c,h,'#212239','#ffa76e','#a96d44'),0,0,w,h);
   for(let n=0;n<8;n++){let x=n*115;glow(c,'#fff7ce',x+57,70,88);rect(c,'#3f3330',x,153,110,124);rect(c,'#ffcf87',x,157,110,3)}
  }
 });
 for(let i=0;i<4;i++)tile('face'+i,224,224,(c,w,h)=>{
  if(images.faces)c.drawImage(images.faces,(i%2)*320,(i>>1)*320,320,320,0,0,w,h);
  else{
   rect(c,'#ebb18a',0,0,w,h);
   for(let s of [-1,1])circle(c,'#422021',112+36*s,90,6);
   line(c,'#a95346',4,90,169,111,174,135,169)
  }
 });
 const labels={hcDeck:'↑    海運觀景台     OCEAN TERMINAL DECK',hcExit:'天星碼頭    STAR FERRY PIER    ↑',hcLC:'L A N E   C R A W F O R D',hcOT:'海運大廈    O C E A N   T E R M I N A L',hcSea:'海運觀景台   OCEAN TERMINAL DECK'};
 for(const [key,s] of Object.entries(labels))tile(key,576,74,(c,w,h)=>{
  rect(c,grad(c,h,'#393543','#262430','#151923'),0,0,w,h);
  c.shadowColor='#fdcf8e';c.shadowBlur=5;label(c,'#fff7e3',s,w/2,h/2,37,w*.92,'600');
  rect(c,'#dcaf72',0,h-2,w,2)
 });
 tile('marble',384,384,(c,w,h)=>{
  rect(c,grad(c,h,'#c7bcb7','#e3d6c8','#d5c6bd','#c7bcb7'),0,0,w,h);
  for(let j=0;j<150;j++){
   let x=rng()*w,y=rng()*h;
   glow(c,j%2?'#faf5ed2c':'#7c746d14',x,y,rng()*65+10);
   for(let i=0;i<21;i++){
    const X=x+6+rng()*5,Y=y-5+rng()*8;
    line(c,j%2?'#f8f8f633':'#725d4f19',.2+rng()*1.4,x,y,X,Y);x=X;y=Y
   }
  }
  for(let i=0;i<4;i++){rect(c,'#5b525054',i*96,0,1,h);rect(c,'#5b525054',0,i*96,w,1)}
  noise(c,6,rng)
 });
 tile('coffer',256,256,(c,w,h)=>{
  rect(c,grad(c,h,'#ab9587','#e4c8af','#ab9587'),0,0,w,h);
  for(let i=0;i<4;i++){rect(c,'#1c181b60',i*64,0,1,h);rect(c,'#1c181b60',0,i*64,w,1)}
  for(let x of [32,160])for(let y of [32,160]){
   glow(c,'#ffce87',x,y,61);circle(c,'#75625c',x,y,8);circle(c,'#fffff0',x,y,6);
   glow(c,'#fff9deaa',x,y,21)
  }
 });
 tile('inox',128,256,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,0);
  ['#34364b','#a69b97','#ffe9c9','#b5967f','#746869','#424158','#948989','#fff0db','#baa695','#534e55','#2e293c'].forEach((v,i)=>g.addColorStop(i/10,v));
  rect(c,g,0,0,w,h);
  for(let j=0;j<h;j++)rect(c,j%2?'#ffffff10':'#1a142504',0,j,w,1);
  noise(c,9,rng)
 });
 tile('turf',256,256,(c,w,h)=>{
  rect(c,'#345438',0,0,w,h);
  for(let j=0;j<14500;j++){
   let x=rng()*w,y=rng()*h;line(c,j%2?'#82934e77':'#1a3927aa',1,x,y,x+rng()*3-1,y-3)
  }
 });
 tile('glazing',256,128,(c,w,h)=>{
  rect(c,grad(c,h,'#c2efff1a','#c2eeff5f','#3a68839a'),0,0,w,h);
  for(let i of [0,24,152])poly(c,'#dfffff42',i,0,i+17,0,i+70,h,i+53,h)
 });
 tile('riser',384,32,(c,w,h)=>{
  rect(c,grad(c,h,'#201f2b','#75666a','#b49782','#6c5854'),0,0,w,h);
  rect(c,'#fff6cf',0,3,w,3);
  for(let i=0;i<4;i++)rect(c,'#4e4048',i*96,0,1,h);
  noise(c,11,rng)
 });
 tile('railLight',64,64,(c,w,h)=>rect(c,grad(c,h,'#ffe6a3','#857265','#413441','#fdd78a'),0,0,w,h));
 for(let kind of ['roundMask','sleeveMask'])tile(kind,48,64,(c,w,h)=>{
  let g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#635f77');g.addColorStop(.6,'#fff3e6');g.addColorStop(1,'#9f8997');
  c.fillStyle=g;c.beginPath();c.roundRect(0,0,w,h,kind==='roundMask'?24:10);c.fill()
 });
 for(let i=0;i<4;i++)tile('portrait'+i,112,112,(c,w,h)=>{
  c.beginPath();c.ellipse(56,56,46,55,0,0,TAU);c.clip();
  if(images.faces)c.drawImage(images.faces,(i%2)*320,(i>>1)*320,320,320,0,0,w,h);
  else rect(c,'#dda476',0,0,w,h)
 });
 for(const [name,coords] of [
  ['skirtMask',[11,0,53,0,64,62,41,64,19,64,0,62]],
  ['torsoMask',[22,0,42,0,59,6,64,13,57,45,59,63,34,64,5,63,7,45,0,13,5,6]]
 ])tile(name,64,64,c=>{
   const g=c.createLinearGradient(0,0,64,0);
   g.addColorStop(0,'#897483');g.addColorStop(.53,'#ffeee1');g.addColorStop(1,'#b5a8b4');
   poly(c,g,...coords)
  });
}
