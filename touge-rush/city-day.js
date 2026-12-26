// Distant buildings keep their bearing as the driver turns. The same atlas
// works for the WebGL cylinder and the software renderer's panorama.
export function daySky(c,w,h,rnd){
 const rect=(x,y,b,d,color)=>{c.fillStyle=color;c.fillRect(x,y,b,d)}
 const poly=(color,...coords)=>{
  c.beginPath()
  for(let i=0;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1])
  c.closePath();c.fillStyle=color;c.fill()
 }
 const sky=c.createLinearGradient(0,115,0,549)
 for(const [p,tone] of [[0,'#214b96'],[.5,'#539edc'],[.82,'#a8def1'],[1,'#f5eece']])sky.addColorStop(p,tone)
 rect(0,0,w,h,sky)
 for(let i=0;i<94;i++){
  const x=rnd()*w,y=210+rnd()*261,size=16+rnd()*69
  for(let j=0;j<12;j++){
   const d=size*(.21+rnd()*.67)
   c.beginPath();c.ellipse(x+(rnd()-.5)*size*4,y-d*.26,d,d*.31,-.069,0,Math.PI*2)
   c.fillStyle=j<6?'#e3f8ff34':'#ffffff49';c.fill()
  }
 }
 for(let i=0;i<2;i++){
  c.beginPath();c.moveTo(0,h)
  for(let x=0;x<=w;x+=4)c.lineTo(x,494+i*29+13*Math.sin(x*.014)+7*Math.cos(x*.029+i)+rnd()*5)
  c.lineTo(w,h);c.fillStyle=i?'#7ca6bf':'#a1c4d2';c.fill()
 }
 function blocks(y,base,lit,shadow){
  for(let x=-20;x<w;){
   const b=10+rnd()*32,H=12+rnd()*86,Y=y-H
   rect(x,Y,b,H+130,base);rect(x,Y,b*.31,H+130,lit)
   rect(x+b*.19,Y-4,b*.53,4,shadow)
   for(let j=4;j<H+12;j+=5){
    rect(x+2,Y+j,b-4,1.8,shadow)
    rect(x+3,Y+j,b*.28,1.8,lit)
   }
   x+=b*.85
  }
 }
 blocks(553,'#82aac1','#bed9df','#6092b2')
 // Faceted glass tower and its sloping crown.
 poly('#3d719a',1744,553,1749,365,1783,336,1798,431,1798,553)
 poly('#b8f3f9',1749,365,1783,336,1761,442)
 poly('#629cba',1749,365,1761,442,1744,533)
 poly('#7dbfd8',1761,442,1783,336,1790,430,1776,519)
 poly('#28567f',1776,519,1790,430,1798,553)
 rect(1780,287,3,55,'#5d8ba6');rect(1781,273,1,55,'#475e83')
 for(let y=375;y<525;y+=3)rect(1750,y,34,1,'#e8ffff41')
 // Broadcast mast.
 poly('#6c859b',2096,547,2102,402,2109,402,2116,547)
 rect(2104,338,3,61,'#ced7d9')
 for(let i=0;i<6;i++)rect(2104,339+i*8,3,4,'#bd756b')
 poly('#48759b',2090,390,2121,390,2114,407,2097,407)
 rect(2090,391,31,3,'#f9e0af');rect(2095,382,21,8,'#aec1c3')
 // Twin stepped towers and skybridge.
 for(const x of [2312,2365]){
  for(let j=0;j<8;j++){
   const b=18-j*1.74,Y=469-j*14
   rect(x-b,Y,b*2,j?14:69,'#6895ad')
   rect(x-b*.7,Y,b*.57,j?14:69,'#dfedec')
   rect(x+b*.35,Y,b*.42,j?14:69,'#426d90')
   for(let y=Y;y<Y+(j?14:69);y+=3)rect(x-b,y,b*2,1,'#f7fbefab')
  }
  rect(x-1,348,2.5,25,'#738ba3')
  poly('#7e9db1',x,468,2338,444,x,477)
 }
 rect(2324,440,28,6,'#527999');rect(2324,440,28,2,'#effbf9')
 blocks(599,'#537c96','#accad4','#416382')
 rect(0,610,w,h-610,'#436681')
}
