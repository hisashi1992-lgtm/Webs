import {CX,Z0,H,oceanHeight,roofStart,gate} from './ocean.js';
import {outfit,visitor} from './figures.js';
import {seed,clamp} from './art.js';

// Group poses are in world space. Photographers face a subject or the harbour.
export function tourists(){
 const rand=seed(1956),list=[];
 function add(u,d,pose,angle,route=null){
  const id=list.length+80;
  let a=outfit({u,d,angle,pose,route,s:.92+rand()*.12,phase:rand()*6,offset:rand()*120,speed:.86+rand()*.57},id);
  if(a.look%2===0)a.s*=.955;
  list.push(a);return a
 }
 function pair(u,d,x,y,two=false){
  const facing=Math.atan2(x-u,d-y);
  add(u,d,'photo',facing);
  add(x,y,two?'relax':'model',facing+Math.PI);
  if(two)add(x+.61*Math.cos(facing),y+.61*Math.sin(facing),'model',facing+Math.PI+.25)
 }
 pair(-4.46,-11.6,-3.34,-7.7,true);
 pair(-4.86,-21.1,-3.6,-17.7,true);
 pair(4.67,-20.8,3.67,-17.6);
 pair(5.42,-10.9,4.32,-7.3);
 pair(9,-6.56,9.44,-1.62,true);
 pair(-10,-6,-9,-1.71);
 pair(-1.66,1.6,-2.38,4.1);
 pair(4.16,22,6.39,24.8);
 for(const [u,d,a] of [[-7.9,-4,2.8],[2.78,-3.6,3.4],[-6.14,-12.6,2.4],[12,-10,3.65],[-9.2,12.6,.27],[7.65,12.74,-.31]])add(u,d,'photo',a);
 for(let i=0;i<13;i++){
  const u=[-7.46,-4.79,-1.31,1.25,2.59,4.7,7.62][i%7];
  const actor=add(u,0,null,0,{axis:'d',low:-14,high:i%7===2||i%7===3?31:14.1});
  actor.offset=i*4.23+1.13
 }
 for(let j=0;j<6;j++)add(j%2?15:13,0,null,j%2?0:Math.PI,{escalator:true,offset:Math.floor(j/2)*3.57});
 for(let i=0;i<27;i++){
  let u=[-7.2,-5.94,-3.27,-1.31,1.38,3.11,6,7.33][i%8];
  add(u,0,null,0,{axis:'d',low:16.32,high:77.1})
 }
 for(let j=0;j<7;j++)add((j%2?1:-1)*9.18,19+j*8,'idle',j%2?1.57:-1.57);
 for(let u of [-5.45,-3.68,-1.57,1.51,3.84,5.91])add(u,0,null,0,{axis:'d',low:72,high:99});
 pair(-41.4,111.5,-45.55,111,true);
 pair(-39.8,117.5,-44.26,117.7,true);
 pair(-38.56,107,-43.32,105.88);
 pair(-44.24,127.19,-45.63,132.32);
 pair(-24.1,127.7,-23.89,132,true);
 pair(-8.69,128.2,-9.42,132);
 for(const [u,d,angle] of [[-44.11,114,-1.53],[-46.78,119,-1.42],[-46,109,-1.68],[-45.8,123.4,-1.24],[-46.46,101,-1.73],[-46,96,-2.37],[-40.1,132.18,-2.93],[-17,132,3.33],[-30,132.6,3.67],[-35.1,132,3.2],[-14,93,-.26]])add(u,d,'photo',angle);
 for(let i=0;i<14;i++)add(0,[97,99,108,110,115,120,128][i%7],null,0,{axis:'u',low:-36.52,high:15});
 return (b,p,t,dt)=>{
  const pd=Z0-p.z;
  if(pd< -62||pd>172)return;
  let distance=Math.abs(pd-gate);
  const fx=Math.sin(p.yaw),fz=-Math.cos(p.yaw);
  for(const a of list){
   let {u,d,route}=a;
   if(route){
    if(route.escalator){
     let y=(t*.63+route.offset)%10.71-.48;d=u===13?y:9.71-y;
    }else{
     const span=route.high-route.low,dist=(a.offset+t*a.speed)%(2*span),pos=route.low+Math.min(dist,2*span);
     let turn=Math.PI*(clamp((dist-span+.47)/.94)+clamp((dist-2*span+.47)/.94)+clamp((dist+.47)/.94)-1);
     if(route.axis==='d'){d=pos;a.angle=Math.PI+turn}
     else{u=pos;a.angle=Math.PI*.5+turn}
     a.phase=t*a.speed*5.16+a.id
    }
   }
   if(Math.abs(u)<3.32)distance=Math.min(distance,Math.abs(d-gate));
   a.x=CX+u;a.z=Z0-d;
   const dx=a.x-p.x,dz=a.z-p.z,r2=dx*dx+dz*dz;
   if(r2>42*42||r2<.25||dx*fx+dz*fz<-.62)continue;
   if(d>=roofStart&&!p.roof&&pd>roofStart)continue;
   if(Math.abs(pd-d)>36||pd>17&&pd<75&&d<0)continue;
   a.base=oceanHeight(a.x,a.z,d>=roofStart);
   visitor(b,a,Math.sqrt(r2),p.yaw,t)
  }
  // Sliding glass panels overlap their fixed sidelights when the player approaches.
  if(Math.abs(pd-gate)<44){
   for(const [u,half] of [[-6.66,1.95],[0,3.64],[6.66,1.95]]){
    const gap=clamp((5.1-(u===0?distance:Math.abs(pd-gate)))*.34);
    for(let sign of [-1,1]){
     for(let panel=0;panel<2;panel++){
      const w=half*.5,shift=(panel+.5)+gap*(1.99-panel*.86);
      const x=CX+u+w*sign*shift,z=Z0-gate+.13+.056*panel-.18*(u===0);
      b.front(x,H+1.92,z,w,3.8,'glazing',0xc3e3f6,.59);
      b.front(x-sign*(w/2-.024),H+1.92,z+.015,.052,3.87,'railLight',0xecc88a);
      b.front(x,H+1.37,z+.012,w,.043,'white',0xfff9df,.76)
     }
    }
   }
  }
 }
}
