import {destinations,CLOCK} from './places.js'
import {pier,oceanPoint,coast,road,dock,areas,bridge,pond,begin,end,RAD,branches} from './geo.js'
import {house,stands,bayX,houseWidth,depth} from './forecourt.js'
import {berths} from './ferry.js'
import {vehicles} from './drive.js'
import {circle,rect,poly,line,TAU} from './art.js'
function draw(c,p,big=false){
 let scale=big?.68:2.49;
 c.save();
 if(!big){
   circle(c,'#102c3e',180,180,178);c.clip()
   c.translate(180,180);c.rotate(-p.yaw);
 }else{
   rect(c,'#103248',0,0,1050,320);c.translate(705,316);c.rotate(-Math.PI/2)
 }
 c.scale(scale,scale);
 if(!big)c.translate(-p.x,-p.z);
 c.beginPath();c.moveTo(470,-931);
 for(let s=-928;s<=432;s+=4){let f=coast(s);c.lineTo(f.x,f.z)}
 c.lineTo(462,225);c.fillStyle='#334354';c.fill();c.strokeStyle='#80bcbd';c.lineWidth=1.3/scale;c.stroke();
 for(let [u,v] of [[0,16],[0,1.4]]){
  c.beginPath();
  for(let s=begin;s<=end;s+=3){let f=road(s,u);c.lineTo(f.x,f.z)}
  c.strokeStyle=v===16?'#778493':'#cfd4d0';c.lineWidth=v;c.stroke()
 }
 for(let f of branches){
   c.save();c.translate(f.x,f.z);c.rotate(f.a);
   rect(c,'#778493',8,-6.3,52,12.6);
   for(let j=1;j<7;j++)rect(c,'#d8d4bd',j*8,0,4,.51);
   c.restore()
 }
 for(let [a,b,d,e] of areas)rect(c,'#596575',a,d,b-a,e-d)
 rect(c,'#1a7494',44,-439,66,13);rect(c,'#84684a',9,-404,8,104);
 function outline(color,l,r,stations){
  const points=[...stations.map(d=>oceanPoint(l,d)),...stations.slice().reverse().map(d=>oceanPoint(r,d))];
  c.beginPath();for(const [x,z] of points)c.lineTo(x,z);
  c.closePath();c.fillStyle=color;c.fill()
 }
 outline('#73747a',-18,36,[0,23,103,299]);
 outline('#aa8b65',-11,11,[0,23,103,299]);
 outline('#51817a',-48,21,[299,342]);
 for(let i=0;i<8;i++)outline('#fde5ad',-12,12,[i*1.2,i*1.2+.47]);
 circle(c,'#627182',168,-215,21);rect(c,'#dd9f69',32,-436,8,8)
 c.save();c.translate(pier.x,pier.z);c.rotate(pier.a);
 rect(c,'#407a71',-7.8,0,15.6,100);
 for(let v of berths)rect(c,'#407a71',-60,v-7.5,53,15);
 c.restore()
 c.save();house.map(c,0);rect(c,'#666f7b',0,0,depth,houseWidth);c.restore()
 c.save();stands.map(c,0);
 for(let k=0;k<6;k++)rect(c,'#94b19e',bayX(k)-1.25,-519,2.5,42);
 c.restore();
 c.save();c.translate(dock.x,dock.z);c.rotate(dock.a);
 rect(c,'#836945',18,-80,43,160);rect(c,'#cdb38c',13,-8,51,16);c.restore();
 for(let v of vehicles)circle(c,v.bike?'#86c7ff':'#f46459',v.x,v.z,3/scale);
 for(let i of [2,3,4,6,7,9,10,14,17,18,19]){
  const [,,x,z]=destinations[i];
  circle(c,'#1a1d25',x,z,5/scale);circle(c,'#ffc85c',x,z,3.6/scale)
 }
 c.restore()
 if(big){
  function label(x,z,txt,dx,dz){
   let u=705+z*scale,v=316-x*scale;
   line(c,'#bdd7e899',1.6,u,v,u+dx,v+dz);
   c.textAlign='center';c.fillStyle='white';c.font='bold 24px sans-serif';c.fillText(txt,u+dx,v+dz+(dz>0?25:-6))
  }
  label(...oceanPoint(2,263),'海運大廈',0,-67);label(...pier.point(0,31),'天星碼頭',-61,-116);
  label(37,-432,'鐘樓',55,-77);label(180,-188,'太空館',-65,-77);
  label(233,88,'K11 MUSEA',-42,-82);label(390,202,'李小龍銅像',98,19);
  c.fillStyle='#8fbed5';c.font='21px Barlow';c.fillText('VICTORIA   HARBOUR',770,270)
  c.translate(705+p.z*scale,316-p.x*scale);c.rotate(p.yaw-Math.PI/2);c.scale(.65,.65)
 }else{
  c.translate(180,180);
  let a=-p.yaw-12*RAD,u=144*Math.cos(a),v=144*Math.sin(a);
  circle(c,'#091328b8',u,v,18);c.fillStyle='#fff';c.font='bold 24px Barlow';c.textAlign='center';c.fillText('N',u,v+8)
  poly(c,'#fff7d12e',0,0,-68,-118,68,-118)
 }
 poly(c,'#122032',0,-30,25,25,0,16,-25,25);poly(c,'#fff',0,-27,22,22,0,12,-22,22);poly(c,'#ffb534',0,-19,16,16,0,7,-16,16)
}
export function map(el,p,big=false){
 const c=el.getContext('2d');c.save();c.clearRect(0,0,el.width,el.height);draw(c,p,big);c.restore()
}
