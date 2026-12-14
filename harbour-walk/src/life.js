import {seed,clamp} from './art.js';
import {K} from './places.js';
import {dock,road,lane,coast,shore,roadNear,pier,oceanPoint} from './geo.js';
import {house,stands,bayX} from './forecourt.js';
import {track,walk} from './walking.js';
import {greenAt} from './world.js';
const lines=['嘩，個海景好靚！','尾班船走咗！','喂，今晚食咩好？','行慢啲啦，等埋我呀！','帶咗遮未呀？','影張相先啦！','真係好鬼多人。','有冇人想食魚蛋呀？','前面轉左就係碼頭喇。','下一站去海港城！','過咗馬路先講啦。','食碗雲吞麵先。'];
import {outfit,visitor} from './figures.js';
import {tourists} from './tourists.js';
export function streetPeople(){
 const r=seed(187),people=[];
 for(let i=0;i<20;i++){
 let a={x:[2.28,3.45,4.69,5.45,8.83][i%5]+(r()-.5)*.32,dir:i%2?1:-1,s:.86+.16*r(),phase:r()*5,z:(i/20-.5)*102+(r()-.5)*4,style:i%4,speed:.89+r()*.6};
 people.push(outfit(a,i))
 }
 Object.assign(people[8],{z:-6.8,x:4.52,dir:-1,style:1,top:0xff9449});
 Object.assign(people[9],{z:-9.6,x:2.16,dir:1,style:0,top:0xdf6670});
 people[10].z=46;
 for(const a of people)a.lane=a.x;
 const local=[];
 function pedestrian(path,base=0,indoor=false,speed=.87+r()*.57){
  const id=local.length;
  local.push(outfit({s:.88+r()*.16,path:track(path,speed),offset:r()*58,base,indoor},id+24))
 }
 for(let i=0;i<6;i++){
  const x=26+i*5.9;
  pedestrian([dock.point(x,-8),dock.point(x,8)],1.8,true);
  pedestrian([-507,-479].map(z=>stands.point(bayX(i)+.53,z)),.128,false,.72+r()*.35)
 }
 // Walk along the sloping shop line and around the corner under the arcade.
 for(let i=0;i<12;i++){
  const u=[-2.38,-3.75,-7.76,-9.27][i%4]-.29*Math.floor(i/4);
  pedestrian([house.point(u,-5.2),house.point(u,u< -6?30:62)])
 }
 for(let i=0;i<9;i++){
  const v=[-2.67,-4.6,-6.82,-9.56][i%4]-.35*Math.floor(i/4);
  pedestrian([house.point(-28,v),house.point(12.6,v)])
 }
 // Shoppers also approach the doors from the open part of the plaza.
 for(const v of [4.4,9.45,12.14,14.7])pedestrian([house.point(v>11?-15.3:-20.3,v+1.2),house.point(-2.2,v)]);
 // Foot traffic between the pier arcade and the entrance forecourt.
 for(let i=0;i<12;i++){
  const w=1.68+(i%4)*1.04;
  pedestrian([pier.point(w,96-i*3),pier.point(w,14+i%3),pier.point(9,14+i%3),oceanPoint(-8+i%3,-14.3-i%4)])
 }
 return {people,local}
}
export function promenadeStep(a,dt,station,r){
 if(!Number.isFinite(a.sAlong)||Math.abs(a.sAlong-station)>51){
  a.sAlong=station+(r()-.5)*100
 }
 a.sAlong+=a.dir*a.speed*dt;
 const s=a.sAlong;
 const f=coast(s,a.lane);
 a.x=f.x;a.z=f.z;
 a.angle=(a.dir<0?Math.PI:0)-f.a;
 a.phase+=a.speed*dt*2*Math.PI/(1.16*a.s)
}
export function crowd(){
 const {people,local}=streetPeople(),terminalVisitors=tourists(),r=seed(891);
 let talker,next=2,end=-1,last=-1;
 return (b,p,t,dt,started,say)=>{
 terminalVisitors(b,p,t);
 let best,dist=12;
 for(let a of local){
  if(Math.abs(p.z-a.path.legs[0].z)>116)continue;
  walk(a,t);
  let dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz),dot=dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw);
  if(d<.56||d>46||dot<-d*.14)continue;
  visitor(b,a,d,Math.atan2(dx,-dz),t);
  if(d<dist&&d>1.3&&dot>d*.78&&(!a.indoor||p.x>22&&p.x<61)){dist=d;best=a}
 }
 const [u,s]=shore(p.x,p.z);for(let a of people){
 promenadeStep(a,dt,s,r);
 let x=a.x-p.x,z=a.z-p.z,d=Math.hypot(x,z);
 if(p.roof||a.sAlong< -451||a.sAlong>418||Math.abs(a.sAlong-404)<4)continue;
 if(d<.52||d>51||x*Math.sin(p.yaw)-z*Math.cos(p.yaw)<d*-.14)continue;
 visitor(b,a,d,Math.atan2(x,-z),t);
 if(d<dist&&d>1.3&&x*Math.sin(p.yaw)-z*Math.cos(p.yaw)>d*.78){dist=d;best=a}
 }
 if(started&&t>next&&best){
 talker=best;end=t+3.4;next=t+6.5+r()*4;
 let k=(last+1+Math.floor(r()*(lines.length-1)))%lines.length;if(last<0)k=0;
 last=k;say(lines[k],best)
 }else say(null,t<end?talker:null)
 }
}
export function audio(){
 let ac,volume,surf,filter,engine,motor,next=0,on=false,voices=[],steps=0;
 function beep(time,freq,level,len,type='sine',pan=0){
 let o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=freq;
 g.gain.setValueAtTime(.00001,time);g.gain.linearRampToValueAtTime(level,time+.004);g.gain.exponentialRampToValueAtTime(.00001,time+len);
 o.connect(g);
 if(ac.createStereoPanner){let p=ac.createStereoPanner();p.pan.value=pan;g.connect(p).connect(volume)}else g.connect(volume);
 o.start(time);o.stop(time+len+.01)
 }
 function getVoices(){voices=window.speechSynthesis?.getVoices().filter(x=>/^(zh[-_]HK|yue)/i.test(x.lang))||[]}
 function init(){
 let C=window.AudioContext||window.webkitAudioContext;
 if(!C)return;
 ac=new C();volume=ac.createGain();volume.connect(ac.destination);volume.gain.value=.68;
 let buf=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),a=buf.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5);
 let n=ac.createBufferSource();n.buffer=buf;n.loop=true;surf=ac.createGain();surf.gain.value=.04;filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1700;n.connect(filter).connect(surf).connect(volume);n.start();
 engine=ac.createOscillator();engine.type="triangle";motor=ac.createGain();motor.gain.value=0;engine.connect(motor).connect(volume);engine.start();
 getVoices();window.speechSynthesis?.addEventListener('voiceschanged',getVoices)
 }
 return {get active(){return on},set(v){
 if(v&&!ac)init();on=v&&!!ac;
 if(on){ac.resume().catch(()=>{});next=0}else{ac?.suspend();window.speechSynthesis?.cancel()}
 return on
 },speak(line,allow){
 if(!allow||!voices.length||!on||!window.SpeechSynthesisUtterance)return;
 let u=new SpeechSynthesisUtterance(line);u.voice=voices[Math.floor(Math.random()*voices.length)];u.lang=u.voice.lang;u.volume=.49;u.rate=1.06;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)
 },effect(f){if(on)beep(ac.currentTime,f,.16,.24,"triangle")},tick(p,t,moved,weather,ride){
 if(!on)return;
 let h=ac.currentTime;
 const [u]=shore(p.x,p.z),[v,s]=lane(p.x,p.z);
 engine.frequency.setTargetAtTime((ride?.bike?83:42)+Math.abs(ride?.speed||0)*(ride?.bike?10:5),h,.11);
 motor.gain.setTargetAtTime(ride?.12:0,h,.05);
 surf.gain.setTargetAtTime(((.068+.03*Math.sin(t*1.38))/(1+Math.max(0,u)*.18)+weather.wind*(.065+.026*Math.sin(t*2))+weather.rain*.11)*(weather.inside?.18:1),h,.21);
 filter.frequency.setTargetAtTime(1300+weather.rain*4600+720*Math.sin(t*1.38),h,.16);
 let f=road(roadNear(s)+3,v<0?-8.45:8.45),dx=f.x-p.x,dz=f.z-p.z,d=Math.hypot(dx,dz);
 if(d<32&&next<h+.09){
 let fast=greenAt(t),when=Math.max(next,h),vol=.19/(1+d*d*.041),pan=clamp((dx*Math.cos(p.yaw)+dz*Math.sin(p.yaw))/(1+d),-.88,.88);
 beep(when,fast?1005:872,vol,fast?.093:.165,'sine',pan);
 beep(when,fast?2019:1755,vol*.44,.055,'sine',pan);
 beep(when,2540,vol*.19,.026,'triangle',pan);next=when+(fast?.132:.88)
 }
 if(!ride)steps+=moved;
 if(steps>.84+p.speed*.12){steps=0;beep(h,86+Math.random()*21,.076,.092,'triangle')}
 }}
}
