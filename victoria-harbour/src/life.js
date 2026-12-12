import {seed,clamp} from './art.js';
import {K,TERMINUS,ROAD,bayX} from './places.js';
import {greenAt,crossAt} from './world.js';
const lines=['嘩，個海景好撚靚！','仆街，尾班船走咗！','喂，今晚食咩好？','行慢啲啦，等埋我呀！','屌，又落雨？','影張相先啦！','真係好鬼多人。','有冇人想食魚蛋呀？','前面轉左就係碼頭喇。','痴線，架車咁撚快！','過咗馬路先講啦。','食碗雲吞麵先。'];
const coats=[0xee7442,0xcdc4c8,0x277f96,0xbd455b,0x3f4a79,0xe9ab3b,0x59927e,0x806193];
const skin=[0xf3b282,0xdda077,0xcd8863,0xf3bc8c],legs=[0x2a2940,0x343654,0x283b56,0x252137];
function dark(c,s=.7){return ((c>>16)*s<<16)+(((c>>8)&255)*s<<8)+((c&255)*s|0)}
function person(b,a,d,lod){
 let {dir,s,x,z,top,pants,face,hair}=a;
 let walk=Math.sin(a.phase),bounce=Math.abs(walk)*.045;
 function body(u,y,v,w,h,l,color){
 b.box(x+u*s,(y+bounce)*s,z+v*dir*s,w*s,h*s,l*s,color,dark(color,.71),dark(color,.91))
 }
 b.floor(x,.032,z,.97,1.32,'shade',0xffffff,.84);
 body(0,1.155,0,.407,.55,.255,top);
 body(0,1.59,.012,.255,.312,.244,face);body(0,1.725,0,.287,.152,.278,hair);
 body(0,1.57,-.099,.283,.23,.114,hair);
 if(lod<2){
 body(0,.89,0,.39,.15,.25,pants);
 body(0,1.432,0,.163,.117,.163,face);
 if(a.style===0){body(0,1.427,-.144,.31,.47,.139,hair);body(0,.859,0,.447,.236,.309,top)}
 if(a.style===1){body(0,1.759,.055,.317,.107,.344,0xa42533);body(0,1.707,.166,.293,.028,.167,0xcf3f3d)}
 if(a.style!==0){
 body(0,1.186,-.18,.33,.44,.175,0x151b32);body(0,1.105,-.274,.262,.163,.058,0x334053);
 for(let r of [-1,1])body(.156*r,1.288,.128,.047,.308,.024,0x211f34)
 }}
 for(let q of [-1,1]){
 let swing=q*walk*.29,raise=Math.max(0,q*Math.cos(a.phase))*.135;
 let ankle=(.092+raise)*s,knee=(.48+.53*raise+bounce)*s,hip=(.93+bounce)*s;
 let zk=z+dir*(swing*.43+.064)*s,za=z+dir*swing*s;
 let u=x+q*.104*s;
 function limb(x,yt,zt,yb,zb,w,col){
 let rad=w*s*.5;
 b.q(x,(yt+yb)*.5,(zt+zb)*.5,rad*2,0,0,0,yb-yt,zb-zt,'white',col);
 b.q(x,(yt+yb)*.5,(zt+zb)*.5,0,0,rad*1.9,0,yb-yt,zb-zt,'white',dark(col))
 }
 if(lod<2){limb(u,hip,z,knee-.04,zk,.177,pants);limb(u,knee,zk,ankle,za,.14,pants)}
 else limb(u,hip,z,ankle,za,.159,pants);
 b.box(u,ankle,za+.047*dir,.16*s,.128*s,.296*s,0xddd5c1,0x9392a6);
 let ar=x+q*.247*s,yshould=(1.38+bounce)*s,yhand=(.81+bounce+Math.abs(walk)*.06)*s;
 limb(ar,yshould,z,yhand,z-dir*swing*.81,.13,top);
 if(lod<2){
 body(.232*q,1.339,0,.12,.171,.182,top);body(.248*q,.795+Math.abs(walk)*.06,-swing*.81,.116,.139,.134,face);
 if(a.style===2&&q===1)body(.286,.589,-swing*.81,.18,.325,.354,0xca9560);
 if(lod===0){body(.063*q,1.602,.137,.032,.021,.01,0x3b2224);body(.133*q,1.641,0,.034,.151,.18,hair)}
 }
 }
}
export function crowd(){
 const r=seed(187),people=[];
 for(let i=0;i<20;i++){
 let a={x:[2.28,3.45,4.69,5.45,9.6][i%5]+(r()-.5)*.32,dir:i%2?1:-1,s:.86+.16*r(),top:coats[i%8],pants:legs[i%4],face:skin[i%4],hair:i%3?0x241924:0x482937,phase:r()*5,z:(i/20-.5)*102+(r()-.5)*4,style:i%4,speed:.89+r()*.6};
 people.push(a)
 }
 Object.assign(people[8],{z:-6.8,x:4.52,dir:-1,style:1,top:0xff9449});
 Object.assign(people[9],{z:-9.6,x:2.16,dir:1,style:0,top:0xdf6670});
 people[10].z=46;
 const local=[];
 for(let i=0;i<17;i++){
  const inside=i<6,station=i>=6&&i<12;
  local.push({...people[i],x:inside?26+i*5.9:station?bayX(i-6)+.53:50+(i%3)*2.31,
   center:inside?K:station?-490:TERMINUS,span:inside?8:station?9:31,offset:r()*53,base:inside?1.8:station?.128:0,speed:station?.28:1.08,indoor:inside})
 }
 let talker,next=2,end=-1,last=-1;
 return (b,p,t,dt,started,say)=>{
 let best,dist=12;
 for(let a of local){
  if(Math.abs(p.z-a.center)>74)continue;
  const phase=t*a.speed+a.offset;
  let v=phase%(4*a.span);a.z=a.center-a.span+Math.min(v,4*a.span-v);
  a.dir=v<2*a.span?1:-1;a.phase+=dt*a.speed*4.8;
  let dx=a.x-p.x,dz=a.z-p.z,d=Math.hypot(dx,dz),dot=dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw);
  if(d<.56||d>46||dot<-d*.14||a.indoor&&(p.x<11||p.x>67))continue;
  const start=b.len;
  person(b,a,d,d>19?2:d>10?1:0);
  for(let j=start;j<b.len;j++)b.faces[j][1]+=a.base;
  if(d<dist&&d>1.3&&dot>d*.78&&(!a.indoor||p.x>22&&p.x<61)){dist=d;best=a}
 }
 for(let a of people){
 a.z+=dt*a.dir*a.speed;a.phase+=dt*a.speed*4.84;
 if(Math.abs(a.z-p.z)>53){
 a.z=Math.abs(a.z-p.z)>100?p.z+(r()-.5)*98:p.z-Math.sign(a.z-p.z)*(48+r()*5);a.dir=r()>.5?1:-1;a.top=coats[r()*8|0];
 }

 let x=a.x-p.x,z=a.z-p.z,d=Math.hypot(x,z);
 if(d<.52||d>51||x*Math.sin(p.yaw)-z*Math.cos(p.yaw)<d*-.14)continue;
 person(b,a,d,d>19?2:d>10?1:0);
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
