import {ground,blocked,destinations} from './places.js';
import {serving} from './serving.js';
import {stallView,atCounter} from './nightmarket.js';
import {house,corner} from './forecourt.js';
import {oceanPoint,entrance} from './geo.js';
import {beltMotion} from './ocean.js';
import {Vector3} from 'three';
import {clamp,textures} from './art.js';
import {makeCamera,renderer,Batch} from './engine.js';
import {districts,boats,signals,location,move} from './world.js';
import {crowd,audio} from './life.js';
import {road,lane,begin,end,basis,statue,coast} from './geo.js';
import {map} from './maps.js';
import {vehicles,nearVehicle,stepRide,vehiclesDraw,updateTraffic,traffic,distance,spawnVehicle} from './drive.js';
import {weather as wx,hours,hoursText,modes,changeWeather,atmosphere,shelter} from './weather.js';
const $=id=>document.getElementById(id),cam=makeCamera(),sound=audio(),opts=['quality','sens','voice','hints','debug'],inputs=new Set(),city=$('city'),back=$('harbour'),stick=$('stick'),stats=$('stats');
function spawn(i){
 let [,,x,z,yaw,pitch,roof=false]=destinations[i];
 if(i===4&&innerWidth<innerHeight)[x,z]=house.point(-23,4.4);
 if(i===7&&innerWidth<innerHeight)[x,z]=oceanPoint(0,-26);
 if(i===17&&innerWidth<innerHeight){[x,z]=oceanPoint(-14.3,-27.3);yaw=entrance.a+.025}
 if(i===18&&innerWidth<innerHeight){[x,z]=stallView();yaw-=.03;pitch=.101}
 return {x,z,yaw,pitch,roof,speed:0,jump:0,vy:0}
}
const params=new URLSearchParams(window.location.search),initial=params.get('start');
const p=spawn(initial&&destinations[+initial-1]?+initial-1:0);
let muted=false,active=false,pause=null,auto=false,ride=null,steerCam=0,joystick=[0,0],look,dragId,runId,braking=false,step=0,t=0,last=0,h,w,fps=0,scale=1;
const weatherFX=atmosphere($('rain'));
function save(){
 try{localStorage.setItem('walk-1',JSON.stringify({...Object.fromEntries(opts.map(id=>[id,$(id).type==='checkbox'?$(id).checked:$(id).value])),time:wx.time,mode:wx.mode,muted}))}catch{}
}
try{
 const o=JSON.parse(localStorage.getItem('walk-1'));
 if(o){muted=o.muted;changeWeather(o.time,o.mode);for(let id of opts)$(id)[$(id).type==='checkbox'?'checked':'value']=o[id]}
}catch{}
const hour=['morning','day','sunset','night'].indexOf(params.get('time'));
if(hour>=0)changeWeather(hour,wx.mode);
function setSound(v){
 const a=sound.set(v);$('loud').style.display=a?'':'none';$('muted').style.display=a?'none':'';
 $('sound').title=a?'靜音 (M)':'開啟聲音 (M)';$('sound').setAttribute('aria-label',$('sound').title)
}
function unlock(){if(!active){active=true;if(!muted)setSound(true)}}
function resetInput(){
 inputs.clear();runId=dragId=look=null;auto=braking=false;joystick=[0,0];stick.firstElementChild.style.transform='';
 for(let k of ['run','jump'])$(k).classList.remove('active')
}
function show(id){
 resetInput();if(pause)return;
 if(id==='places')map($('route'),p,true);
 pause=$(id);pause.showModal();setSound(false)
}
function resume(){if(!pause)return;pause.close();pause=null;last=performance.now();active=true;setSound(!muted);save();hud()}
function travel(i){
 snackStart=-Infinity;
 resetInput();if(ride)ride.speed=0;ride=null;steerCam=0;
 for(let v of vehicles){v.target=0;v.door=0}
 if(i===12||i===13){
  Object.assign(vehicles[i-12],spawnVehicle(i===13));
  if(distance(...vehicles)<4.5)Object.assign(vehicles[13-i],spawnVehicle(i===12))
 }
 Object.assign(p,spawn(i));step=0;$('where').textContent=location(p.z,p.x,p.roof);resume();unlock();hud()
}
const sequence=[0,18,19,7,17,8,9,4,3,2,11,16,5,14,6,15,10,12,13,1];
for(let i of sequence){
 const [name,hint]=destinations[i],el=document.createElement('button');
 el.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b><span><strong>'+name+'</strong><small>'+hint+'</small></span>';
 el.onclick=()=>travel(i);$('spots').append(el)
}
for(let [button,dialog] of Object.entries({go:'places',radar:'places',climate:'weather',gear:'panel',wheels:'garage'}))$(button).onclick=()=>show(dialog);
for(let el of document.querySelectorAll('dialog')){
 el.oncancel=e=>{e.preventDefault();resume()};el.onclick=e=>{if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)resume()}}
}
for(let el of document.querySelectorAll('.close'))el.onclick=resume;
$('taxi').onclick=()=>travel(12);$('moto').onclick=()=>travel(13);$('reset').onclick=()=>travel(0);
$('sound').onclick=()=>{active=true;muted=sound.active;setSound(!muted);save()};
$('full').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}};
if(!document.fullscreenEnabled)$('full').hidden=true;
function refreshWeather(){
 $('clock').textContent=hours[wx.time];$('climate').title=hoursText[wx.time]+' · '+modes[wx.mode]+' (T)';
 for(const [id,k] of [['times','time'],['modes','mode']])Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',i===wx[k]));
}
for(let [id,set] of [['times',hoursText],['modes',modes]])set.forEach((txt,i)=>{
 const b=document.createElement('button');b.innerHTML=txt+(id==='times'?'<small>'+hours[i]+'</small>':'');
 b.onclick=()=>{changeWeather(id==='times'?i:wx.time,id==='modes'?i:wx.mode);refreshWeather();save()};$(id).append(b)
});
refreshWeather();
let lastAction='',oldRide=null,snackStart=-Infinity;
const iconRun=$('run').innerHTML,iconJump=$('jump').innerHTML;
function hud(){
 const near=nearVehicle(p);if(!near)vehicles[0].target=0;
 document.body.classList.toggle('near',!!near);
 const prompt=ride?(Math.abs(ride.speed)<.7?'落車':'煞車停低'):near?near.bike?'騎電單車':near.target?'上車':'開車門':atCounter(p)&&t-snackStart>6?'食魚蛋':'';
 if(prompt!==lastAction){
  lastAction=prompt;$('use').hidden=!prompt;$('use').innerHTML='<kbd>E</kbd>'+prompt;
  $('door').hidden=!!ride||!near?.target
 }
 $('speed').hidden=!ride;$('wheels').hidden=!!ride;
 if(oldRide!==!!ride){
  oldRide=!!ride;
  $('run').innerHTML=ride?'油門':iconRun;$('jump').innerHTML=ride?'煞車':iconJump;
  $('run').setAttribute('aria-label',ride?'油門':'跑步');$('jump').setAttribute('aria-label',ride?'煞車':'跳躍');
  $('help').innerHTML=(ride?[['W S','前後'],['A D','轉向'],['Space','煞車']]:[['W A S D','行路'],['Shift','跑步'],['Space','跳躍'],['拖動','望四周']]).map(([k,t])=>'<span><kbd>'+k+'</kbd>'+t+'</span>').join('')
 }
}
function interact(){
 unlock();
 if(ride){
  if(Math.abs(ride.speed)>.7){ride.speed=0;return}
  const f=basis(ride.x,ride.z,ride.yaw);
  for(let side of [-1,1]){let [x,z]=f.point(1.93*side,0);if(!blocked(x,z)){p.x=x;p.z=z;break}}
  p.yaw=Math.atan2(ride.x-p.x,p.z-ride.z);p.pitch=-.21;p.speed=0;
  ride.target=ride.bike?0:1;ride.speed=0;ride=null;resetInput();sound.effect(144)
 }else{
  if(atCounter(p)){if(t-snackStart>6)snackStart=t;hud();return}
  let v=nearVehicle(p);if(!v)return;
  if(!v.bike&&!v.target){v.target=1;sound.effect(136)}
  else{
   ride=v;ride.target=0;steerCam=0;
   Object.assign(p,{x:v.x,z:v.z,yaw:v.yaw,pitch:-.245,jump:0,vy:0,roof:false,speed:0});
   resetInput();sound.effect(78)
  }
 }
 hud()
}
$('use').onclick=interact;
$('door').onclick=()=>{vehicles[0].target=0;sound.effect(98);hud()};
function jump(){
 unlock();if(!ride&&p.jump<.001){p.vy=4.86;p.jump=.002;sound.effect(155)}
}
function changeLook(dx,dy){
 let s=Number($('sens').value)*.000031;
 if(ride)steerCam+=dx*s;else p.yaw+=dx*s;
 p.pitch=clamp(p.pitch-dy*s,ride?-.48:-1.2,ride?-.09:1.19)
}
function cleanView(hide){
 $('hud').hidden=hide;
 stats.hidden=hide||!$('debug').checked
}
$('clean').onclick=()=>{resume();cleanView(true)};
city.onpointerdown=e=>{unlock();city.setPointerCapture(e.pointerId);look={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0}};
city.onpointerup=e=>{if(look?.id===e.pointerId&&look.travel<7&&$('hud').hidden)cleanView(false)};
city.onpointermove=e=>{if(look?.id===e.pointerId){look.travel+=Math.hypot(e.clientX-look.x,e.clientY-look.y);changeLook(e.clientX-look.x,e.clientY-look.y);look.x=e.clientX;look.y=e.clientY}};
city.onlostpointercapture=()=>look=null;
function joy(e){
 let b=stick.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2;
 let rad=b.width*.314,d=Math.max(rad,Math.hypot(x,y));joystick=[x/d,-y/d];stick.firstElementChild.style.transform='translate('+x/d*rad+'px,'+y/d*rad+'px)'
}
stick.onpointerdown=e=>{unlock();dragId=e.pointerId;stick.setPointerCapture(e.pointerId);joy(e)};
stick.onpointermove=e=>{if(e.pointerId===dragId)joy(e)};
stick.onlostpointercapture=()=>{dragId=null;joystick=[0,0];stick.firstElementChild.style.transform=''};
for(let k of ['run','jump']){
 const b=$(k);
 b.onpointerdown=e=>{unlock();b.setPointerCapture(e.pointerId);if(k==='run')runId=e.pointerId;else if(ride)braking=true;else jump();b.classList.add('active')};
 b.onlostpointercapture=()=>{if(k==='run')runId=null;else braking=false;b.classList.remove('active')}
}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 const c=e.code;
 if(pause){if(['KeyP','KeyG','KeyT','KeyV'].includes(c))resume();return}
 if(c==='Space'||c.startsWith('Arrow'))e.preventDefault();
 if(c==='Space')jump();
 if(c==='KeyE')interact();
 if(c==='KeyR'&&!ride){unlock();auto=!auto}
 if(['KeyW','KeyS'].includes(c))auto=false;
 if(c==='KeyH')cleanView(!$('hud').hidden);
 if(/^Digit[0-9]$/.test(c))return travel((+c[5]+9)%10);
 const id={KeyM:'sound',KeyG:'go',KeyP:'gear',Escape:'gear',KeyT:'climate',KeyV:'wheels',KeyF:'full'}[c];
 if(id){$(id).click();return}
 if(c.startsWith('Arrow')||['Space','KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(c)){unlock();inputs.add(c)}
});
addEventListener('keyup',e=>inputs.delete(e.code));addEventListener('blur',resetInput);
document.addEventListener('visibilitychange',()=>{if(document.hidden){resetInput();setSound(false);active=false}else last=performance.now()});
function walk(dt){
 const hold=k=>+inputs.has(k);
 let right=hold('KeyD')-hold('KeyA')+joystick[0],forward=hold('KeyW')-hold('KeyS')+joystick[1];
 const turn=hold('ArrowRight')-hold('ArrowLeft'),vert=hold('ArrowUp')-hold('ArrowDown');
 if(ride){
  
  stepRide(ride,clamp(forward+vert+(runId!=null?1:0),-1,1),clamp(right+turn,-1,1),hold('Space')||braking,dt,wx.rain,wx.wind);
  if(!look)steerCam*=Math.exp(-dt*4.5);
  p.x=ride.x;p.z=ride.z;p.yaw=ride.yaw+steerCam;p.speed=Math.abs(ride.speed);
  return p.speed*dt
 }
 p.yaw+=turn*dt*1.69;p.pitch=clamp(p.pitch+vert*dt*1.21,-1.2,1.13);
 if(auto)forward=1;
 let m=Math.hypot(right,forward),run=auto||runId!=null||hold('ShiftLeft')||hold('ShiftRight');
 p.speed+=clamp((run?6.35:1.82)*Math.min(1,m)-p.speed,-dt*26,dt*15);
 let travel=0,y=ground(p.x,p.z,p.roof);
 if(m>0){
  let u=Math.sin(p.yaw),v=Math.cos(p.yaw),dist=p.speed*dt/m,dx=(forward*u+right*v)*dist,dz=(-forward*v+right*u)*dist;
  const oldx=p.x,oldz=p.z;
  travel=move(p,dx,dz);
  if(vehicles.some(a=>{let [x,z]=basis(a.x,a.z,a.yaw).inverse(p.x,p.z);return Math.abs(x)<(a.bike?.46:1.14)&&Math.abs(z)<(a.bike?1.26:2.62)&&distance(a,p)<Math.hypot(a.x-oldx,a.z-oldz)})){p.x=oldx;p.z=oldz;travel=0}
  if(auto&&travel<.0001)auto=false;
  step+=travel*(run?2.8:4.1)
 }else p.speed=0;
 if(p.jump>0){
  p.vy-=10.4*dt;p.jump+=p.vy*dt+y-ground(p.x,p.z,p.roof);
  if(p.jump<=0){p.jump=p.vy=0;sound.effect(83)}
 }
 return travel
}
const pos=new Vector3();
function showSpeech(line,a){
 let el=$('speech');if(line){el.textContent=line;sound.speak(line,$('voice').checked)}
 if(!a){el.hidden=true;return}
 pos.set(a.x,1.92*a.s+.18+(a.base||0),a.z).project(cam);
 el.hidden=pos.z>1||pos.z<0||Math.abs(pos.x)>.88||Math.abs(pos.y)>.85||Math.hypot(a.x-p.x,a.z-p.z)>16;
 if(!el.hidden){el.style.left=clamp(innerWidth*(.5+pos.x*.5),99,innerWidth-99)+'px';el.style.top=((.5-pos.y*.5)*innerHeight)+'px'}
}
async function main(){
 const images={};
 await Promise.all([['shops','boutiques.webp']].map(async ([key,url])=>{
  const img=new Image();img.src=url;
  try{await img.decode();images[key]=img}catch{console.warn('Texture fallback',url)}
 }));
 textures(images);const draw=renderer(city,back),cpu=draw.name.includes('CPU'),ocean=draw.ocean,sections=districts(),walkers=crowd(),live=new Batch(!cpu);
 let inMotion=false,idle=0,view='';
 function resize(){
 let quality=$('quality').value,cap=quality==='high'?(cpu?1800000:3800000):quality==='eco'?620000:cpu?1310000:2340000;
 if(cpu&&quality==='auto'&&inMotion)cap=400000;
 let ratio=Math.min(devicePixelRatio,quality==='high'?2:1.5,Math.sqrt(cap/(innerWidth*innerHeight)))*(quality==='auto'?cpu&&!inMotion?Math.max(.79,scale):scale:1);
 w=Math.round(innerWidth*ratio);h=Math.round(innerHeight*ratio);if(cpu){back.width=w;back.height=h;}draw.resize(w,h);cam.aspect=w/h;cam.fov=cam.aspect<1?77:64;cam.updateProjectionMatrix()
 }
 function settings(){scale=1;resize();$('help').hidden=!$('hints').checked;stats.hidden=$('hud').hidden||!$('debug').checked;save()}
 for(let id of opts)$(id).onchange=settings;
 settings();addEventListener('resize',resize);
 if(params.get('view')==='clean')cleanView(true);
 let stamp=-1,accum=0,frames=0,carry=0;
 hud();
 function frame(now){
  requestAnimationFrame(frame);
  if(document.hidden||pause){last=now;return}
  const quality=$('quality').value;
  let elapsed=(now-last)/1000;if(elapsed<(quality==='eco'?.031:.014))return;
  last=now;frames++;accum+=elapsed;
  const dt=Math.min(.16,elapsed);carry+=dt;
  let moved=0;
  while(carry>=1/60){
   const rideBelt=beltMotion(p.x,p.z);
   if(rideBelt&&!ride&&!p.jump)move(p,-Math.sin(entrance.a)*rideBelt/60,Math.cos(entrance.a)*rideBelt/60);
   moved+=walk(1/60);t+=1/60;carry-=1/60;updateTraffic(t,1/60,p)
  }
  shelter(p,t);
  if(ride){
    const d=ride.bike?4.76:6.94;
    cam.position.set(p.x-d*Math.sin(p.yaw),ride.bike?2.42:2.86,p.z+d*Math.cos(p.yaw));
  }else cam.position.set(p.x,1.66+p.jump+ground(p.x,p.z,p.roof)+(p.jump?0:Math.sin(step)*Math.min(.027,moved*.82)),p.z);
  cam.rotation.set(p.pitch,-p.yaw,0,'YXZ');cam.updateMatrixWorld();
  if(cpu&&quality==='auto'){
    const key=cam.matrixWorld.elements.join();
    if(key!==view){view=key;idle=0;if(!inMotion&&t>.12){inMotion=true;resize()}}
    else if(inMotion&&(idle+=dt)>.24){inMotion=false;resize()}
  }
  let blocks=sections(p.x,p.z,p.yaw);
  live.clear();signals(live,p,t);boats(live,p,t,wx.wind);vehiclesDraw(live,p,ride,dt,traffic);
  walkers(live,p,t,dt,active&&!ride,showSpeech);
  if(!ride&&t-snackStart<6)serving(live,cam,t-snackStart,step);
  if(wx.wet>.05)for(let j=-9;j<=9;j++){
    const [,along]=lane(p.x,p.z),s=Math.floor(along/6)*6+j*6;
    if(s<begin||s>end)continue;
    const a=road(s,5.82*Math.cos(s*5.12));
    if(Math.hypot(a.x-p.x,a.z-p.z)>65)continue;
    live.floor(a.x,.055,a.z,2.6+Math.cos(s),2.68+Math.sin(s),'wet',0x8999ab,.56*wx.wet);
    live.floor(a.x,.061,a.z,1.6,3.9,'lit',j%2?0xff9c41:0x9fcdfd,.65*wx.wet);
  }
  sound.tick(p,t,p.jump?0:moved,wx,ride);
  const start=performance.now();
  const focal=cam.projectionMatrix.elements[5]*h*.5;
  if(!cpu)ocean(w,h,focal,p.yaw+.21,p.pitch,t);
  city.style.filter=cpu?['brightness(1.1) sepia(.19)','brightness(1.13) saturate(1.12)','brightness(.91) sepia(.15) saturate(1.26)','brightness(.81) saturate(1.29)'][wx.time]+(wx.rain?' saturate(.78)':''):'';
  const calls=draw.draw(cam,blocks,live,quality==='high'||quality==='auto'&&scale>.84);
  if(cpu)ocean(w,h,focal,p.yaw+.21,p.pitch,t);
  weatherFX(innerWidth,innerHeight,p.yaw,cpu);
  if(t-stamp>.09||stamp===-1){
   stamp=t;map($('map'),p);$('where').textContent=location(p.z,p.x,p.roof);
   $('km').textContent=ride?(ride.speed<0?'R ':'')+Math.round(Math.abs(ride.speed)*3.6):0;
   hud()
  }
  if(accum>=1.26){
   fps=frames/accum;
   if(!stats.hidden)stats.textContent=draw.name+' · '+fps.toFixed()+' FPS · '+(cpu?(performance.now()-start).toFixed()+' ms':calls)+' · '+w+'×'+h;
   let next=scale;
   if(quality==='auto'){
    if(fps<27)next=Math.max(.65,scale-.085);
    if(fps>52)next=Math.min(1,scale+.05)
   }
   if(next!==scale){const update=!cpu||inMotion||Math.max(.79,scale)!==Math.max(.79,next);scale=next;if(update)resize()}
   frames=0;accum=0
  }
 }
 last=performance.now()-21;frame(performance.now());$('loader').remove()
}
main().catch(e=>{if($('loader'))$('loader').textContent='載入失敗 · '+e.message;console.error(e)})
