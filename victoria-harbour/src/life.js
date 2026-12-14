import {seed,clamp} from './art.js';
import {K,TERMINUS,ROAD,bayX} from './places.js';
import {greenAt,crossAt} from './world.js';
const lines=['嘩，個海景好撚靚！','仆街，尾班船走咗！','喂，今晚食咩好？','行慢啲啦，等埋我呀！','屌，又落雨？','影張相先啦！','真係好鬼多人。','有冇人想食魚蛋呀？','前面轉左就係碼頭喇。','痴線，架車咁撚快！','過咗馬路先講啦。','食碗雲吞麵先。'];
import {outfit,visitor} from './figures.js';
import {tourists} from './tourists.js';
export function crowd(){
 const r=seed(187),people=[];
 for(let i=0;i<20;i++){
 let a={x:[2.28,3.45,4.69,5.45,9.6][i%5]+(r()-.5)*.32,dir:i%2?1:-1,s:.86+.16*r(),phase:r()*5,z:(i/20-.5)*102+(r()-.5)*4,style:i%4,speed:.89+r()*.6};
 people.push(outfit(a,i))
 }
 Object.assign(people[8],{z:-6.8,x:4.52,dir:-1,style:1,top:0xff9449});
 Object.assign(people[9],{z:-9.6,x:2.16,dir:1,style:0,top:0xdf6670});
 people[10].z=46;
 const local=[],terminalVisitors=tourists();
 for(let i=0;i<17;i++){
  const inside=i<6,station=i>=6&&i<12;
  local.push({...people[i],x:inside?26+i*5.9:station?bayX(i-6)+.53:50+(i%3)*2.31,
   center:inside?K:station?-490:TERMINUS,span:inside?8:station?9:31,offset:r()*53,base:inside?1.8:station?.128:0,speed:station?.28:1.08,indoor:inside})
 }
 let talker,next=2,end=-1,last=-1;
 return (b,p,t,dt,started,say)=>{
 terminalVisitors(b,p,t,dt);
 let best,dist=12;
 for(let a of local){
  if(Math.abs(p.z-a.center)>74)continue;
  const phase=t*a.speed+a.offset;
  let v=phase%(4*a.span);a.z=a.center-a.span+Math.min(v,4*a.span-v);
  a.dir=v<2*a.span?1:-1;a.phase+=dt*a.speed*4.8;
  let dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz),dot=dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw);
  if(d<.56||d>46||dot<-d*.14||a.indoor&&(p.x<11||p.x>67))continue;
  visitor(b,a,d,p.yaw,t);
  if(d<dist&&d>1.3&&dot>d*.78&&(!a.indoor||p.x>22&&p.x<61)){dist=d;best=a}
 }
 for(let a of people){
 a.z+=dt*a.dir*a.speed;a.phase+=dt*a.speed*4.84;
 if(Math.abs(a.z-p.z)>53){
 a.z=Math.abs(a.z-p.z)>100?p.z+(r()-.5)*98:p.z-Math.sign(a.z-p.z)*(48+r()*5);a.dir=r()>.5?1:-1;
 }

 let x=a.x-p.x,z=a.z-p.z,d=Math.hypot(x,z);
 if(p.roof||p.x>10&&p.z< -568&&p.z> -645)continue;
 if(d<.52||d>51||x*Math.sin(p.yaw)-z*Math.cos(p.yaw)<d*-.14)continue;
 visitor(b,a,d,p.yaw,t);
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
 let ac,volume,surf,filter,next=0,on=false,voices=[],steps=0;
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
 getVoices();window.speechSynthesis?.addEventListener('voiceschanged',getVoices)
 }
 return {get active(){return on},set(v){
 if(v&&!ac)init();on=v&&!!ac;
 if(on){ac.resume().catch(()=>{});next=0}else{ac?.suspend();window.speechSynthesis?.cancel()}
 return on
 },speak(line,allow){
 if(!allow||!voices.length||!on||!window.SpeechSynthesisUtterance)return;
 let u=new SpeechSynthesisUtterance(line);u.voice=voices[Math.floor(Math.random()*voices.length)];u.lang=u.voice.lang;u.volume=.49;u.rate=1.06;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)
 },tick(p,t,moved){
 if(!on)return;
 let h=ac.currentTime;
 surf.gain.setTargetAtTime((.076+.032*Math.sin(t*1.38)+.012*Math.sin(t*3.4))/(1+Math.max(0,p.x)*.181),h,.21);
 filter.frequency.setTargetAtTime(1300+720*Math.sin(t*1.38),h,.16);
 let dx=ROAD+(p.x>ROAD+11?14.88:7.12)-p.x,dz=crossAt(p.z)-p.z+2.13,d=Math.hypot(dx,dz);
 if(d<32&&next<h+.09){
 let fast=greenAt(t),when=Math.max(next,h),vol=.19/(1+d*d*.041),pan=clamp((dx*Math.cos(p.yaw)+dz*Math.sin(p.yaw))/(1+d),-.88,.88);
 beep(when,fast?1005:872,vol,fast?.093:.165,'sine',pan);
 beep(when,fast?2019:1755,vol*.44,.055,'sine',pan);
 beep(when,2540,vol*.19,.026,'triangle',pan);next=when+(fast?.132:.88)
 }
 steps+=moved;
 if(steps>.84+p.speed*.12){steps=0;beep(h,86+Math.random()*21,.076,.092,'triangle')}
 }}
}
