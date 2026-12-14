import {clamp,seed} from './art.js';
import {dock,oceanUV,pier} from './geo.js';
export const weather={time:2,mode:0,wind:.06,rain:0,wet:0,inside:false,t:0};
export const hours=['07:30','13:00','18:35','21:00'],hoursText=['清晨','日照','黃昏','夜晚'],modes=['天晴','落雨','強風','橫風橫雨'];
export function changeWeather(time,mode){
 Object.assign(weather,{time,mode,wind:[.05,.24,1,1][mode],rain:[0,.74,0,1][mode],wet:[0,.98,.14,1][mode]})
}
export function shelter(p,t){
 const [u,v]=dock.inverse(p.x,p.z);
 const [w,d]=oceanUV(p.x,p.z),[a,b]=pier.inverse(p.x,p.z);
 weather.inside=(Math.abs(v)<11&&u>15&&u<65)||(w> -18&&w<36&&d>5&&d<299)||(Math.abs(a)<7.5&&b>0&&b<100);
 weather.t=t
}
export function atmosphere(el){
 const ctx=el.getContext('2d'),r=seed(961);
 let active=false;
 const drops=Array.from({length:610},()=>[r(),r(),.3+r()*.7]);
 return (w,h,yaw,cpu)=>{
  const {wind,rain,inside,t}=weather;
  if(inside||(!rain&&wind<.5)){if(active)ctx.clearRect(0,0,el.width,el.height);active=false;return}
  active=true;
  if(el.width!==w||el.height!==h){el.width=w;el.height=h}
  ctx.clearRect(0,0,w,h);
  const drift=(.98*Math.sin(yaw+.85)+.16)*wind;
  const gust=1+.27*Math.sin(t*2.56)+.19*Math.sin(t*1.17);
  if(rain){
   ctx.strokeStyle='#deeaff66';ctx.lineWidth=.95;ctx.beginPath();
   const len=clamp(Math.round(w*h/(cpu?3800:2300)*rain),92,560);
   for(let i=0;i<len;i++){
    const [u,v,k]=drops[i],a=t*k;
    const x=((u+a*drift*.86+1e3)%1)*(w+120)-60,y=((v+a*1.83)%1)*(h+90)-45;
    ctx.moveTo(x,y);ctx.lineTo(x+drift*k*gust*26,y+18*k)
   }
   ctx.stroke();
   ctx.fillStyle='#94aacc13';ctx.fillRect(0,0,w,h)
  }
  if(wind>.5){
   for(let j=0;j<33;j++){
    const [u,v,k]=drops[j];
    const x=(u+t*k*.5*(Math.sign(drift)||1)+1e3)%1*w,y=h*(v+.068*Math.sin(j+t*4.3));
    ctx.fillStyle=j%2?'#c59644b8':'#8e9545b8';ctx.beginPath();
    ctx.ellipse(x,y,8*k,2.9*k,t*4+j,0,6.29);ctx.fill()
   }
  }
 }
}
