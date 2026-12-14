import {K,CLOCK,ROAD,TERMINUS,buildings,ground,destinations,blocked} from './places.js';
import {house,stands,corner,bayX,depth,houseWidth} from './forecourt.js';
import {hcStops,onRoof,Z0,CX,roofStart,roofEnd,beltMotion} from './ocean.js';
import {Vector3} from 'three';
import {clamp,textures,rect,circle,poly,line,TAU} from './art.js';
import {makeCamera,renderer,Batch} from './engine.js';
import {districts,traffic,boats,signals,crossAt,location,move,greenAt,bounds,piers,onPier} from './world.js';
import {crowd,audio} from './life.js';

const $=id=>document.getElementById(id);
function spawn(stop){
 const [,,x,z,yaw,pitch,roof=false]=stop;
 if(stop===corner&&innerWidth/innerHeight<.9){
  const [px,pz]=house.point(-23.1,4.53);
  return {x:px,z:pz,yaw,pitch,roof,speed:0}
 }
 const inset=stop===hcStops[0]?clamp(11.5*innerHeight/innerWidth-17.6,0,8):0;
 return {x,z:z+inset,yaw,pitch:pitch-inset*.007,roof,speed:0}
}
const initial=new URLSearchParams(window.location.search).get('start');
const player=spawn(hcStops[0]);
const start={...player},cam=makeCamera(),sound=audio(),opts=['quality','sens','voice','hints','debug'],inputs=new Set(),panel=$('panel');
let auto=false,active=false,muted=false,allowResume=false,pause=false,t=0,last=0,accum=0,fps=0,windowFrames=0,w,h,scale=1,step=0;
const p=player,city=$('city'),back=$('harbour'),stick=$('stick'),stats=$('stats');
const userPos='vh-night-position-2',preferences='vh-night-controls-1';
function save(){
 try{
 localStorage.setItem(userPos,JSON.stringify({x:p.x,z:p.z,yaw:p.yaw,pitch:p.pitch,roof:p.roof}));
 localStorage.setItem(preferences,JSON.stringify(Object.fromEntries([...opts.map(id=>[id,$(id).type==='checkbox'?$(id).checked:$(id).value]),['muted',muted]])))
 }catch{}
}
try{
 let pos=JSON.parse(localStorage.getItem(userPos)),o=JSON.parse(localStorage.getItem(preferences));
 if(!initial&&pos&&(!pos.roof||onRoof(pos.x,pos.z,true))&&pos.z>=bounds[0]&&pos.z<=bounds[1]&&pos.x>=(pos.roof&&onRoof(pos.x,pos.z,true)?CX-48:onPier(pos.z)?-10.11:.48)&&pos.x<=ROAD+15.95&&!blocked(pos.x,pos.z,pos.roof)&&isFinite(pos.yaw)&&Math.abs(pos.pitch)<1.4)Object.assign(p,pos);
 if(initial&&destinations[(+initial+9)%10])Object.assign(p,spawn(destinations[(+initial+9)%10]));
 if(o){muted=o.muted;for(let id of opts)if(o[id]!=null)$(id)[$(id).type==='checkbox'?'checked':'value']=o[id]}
}catch{}
let joystick=[0,0],look,dragId,runId;
const ticks=Array.from({length:20},()=>$('ticks').appendChild(document.createElement('span')));
function setSound(v){
 let on=sound.set(v);$('muted').style.display=on?'none':'';$('loud').style.display=on?'':'none';
 $('sound').title=on?'靜音 (M)':'開啟聲音 (M)';$('sound').setAttribute('aria-label',$('sound').title)
}
function unlock(){if(!active){active=true;if(!muted)setSound(true)}}
function resetInput(){auto=false;inputs.clear();look=null;runId=dragId=null;joystick=[0,0];stick.firstElementChild.style.transform='';$('run').classList.remove('active')}
const places=$('places');
function travel(i){
 resetInput();Object.assign(p,spawn(destinations[i]));step=0;
 if(places.open)resume();else save();
 unlock()
}
destinations.forEach(([name,hint],i)=>{
 const el=document.createElement('button');
 el.innerHTML='<b>'+(i===9?'0':String(i+1).padStart(2,'0'))+'</b><span><strong>'+name+'</strong><small>'+hint+'</small></span>';
 el.onclick=()=>travel(i);$('spots').appendChild(el)
});
$('go').onclick=$('radar').onclick=()=>pauseGame(places);
$('back').onclick=resume;
places.oncancel=e=>{e.preventDefault();resume()};
function pauseGame(target=panel){
 resetInput();allowResume=sound.active;setSound(false);pause=true;save();target.showModal()
}
function resume(){if(places.open)places.close();if(panel.open)panel.close();pause=false;if(allowResume)setSound(true);save();last=performance.now()}
$('sound').onclick=()=>{active=true;muted=sound.active;setSound(!muted);save()};
$('gear').onclick=()=>pauseGame();$('close').onclick=$('resume').onclick=resume;
panel.oncancel=e=>{e.preventDefault();resume()};
$('reset').onclick=()=>{Object.assign(p,start);step=0;resume()};
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{$('full').hidden=true}
};
if(!document.fullscreenEnabled)$('full').hidden=true;
document.addEventListener('fullscreenchange',()=>{$('full').title=document.fullscreenElement?'離開全螢幕':'全螢幕'});
function changeLook(dx,dy){
 let s=Number($('sens').value)*.000027;
 p.yaw+=dx*s;p.pitch=clamp(p.pitch-dy*s,-1.2,1.13)
}
city.onpointerdown=e=>{unlock();city.setPointerCapture(e.pointerId);look={id:e.pointerId,x:e.clientX,y:e.clientY}};
city.onpointermove=e=>{if(look?.id===e.pointerId){changeLook(e.clientX-look.x,e.clientY-look.y);look.x=e.clientX;look.y=e.clientY}};
city.onlostpointercapture=()=>look=null;
function joy(e){
 let b=stick.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2;
 let rad=b.width*.314,d=Math.max(rad,Math.hypot(x,y));joystick=[x/d,-y/d];stick.firstElementChild.style.transform='translate('+x/d*rad+'px,'+y/d*rad+'px)'
}
stick.onpointerdown=e=>{unlock();dragId=e.pointerId;stick.setPointerCapture(e.pointerId);joy(e)};
stick.onpointermove=e=>{if(e.pointerId===dragId)joy(e)};
stick.onlostpointercapture=()=>{dragId=null;joystick=[0,0];stick.firstElementChild.style.transform=''};
$('run').onpointerdown=e=>{unlock();$('run').setPointerCapture(e.pointerId);runId=e.pointerId;$('run').classList.add('active')};
$('run').onlostpointercapture=()=>{runId=null;$('run').classList.remove('active')};
window.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 if(pause){if(e.code==='KeyP'||e.code==='KeyG')resume();else if(places.open&&/^Digit[0-9]$/.test(e.code))travel((+e.code[5]+9)%10);return}
 if(e.code==='KeyG'){pauseGame(places);return}
 if(/^Digit[0-9]$/.test(e.code)){travel((+e.code[5]+9)%10);return}
 let c=e.code;
 if(c==='KeyP'||c==='Escape'){pauseGame();return}
 if(c==='KeyR'){unlock();auto=!auto}
 if(['KeyW','KeyS'].includes(c))auto=false;
 if(c==='KeyM')$('sound').click();
 if(c==='KeyF')$('full').click();
 if(c==='KeyH')$('hud').hidden=!$('hud').hidden;
 if(c.startsWith('Arrow')||['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(c)){unlock();e.preventDefault();inputs.add(c)}
});
window.addEventListener('keyup',e=>inputs.delete(e.code));
window.addEventListener('blur',()=>{resetInput();save()});
window.addEventListener('pagehide',save);
document.addEventListener('visibilitychange',()=>{if(document.hidden){resetInput();save();setSound(false);active=false}else last=performance.now()});
function walk(dt){
 let hold=k=>+inputs.has(k);
 p.yaw+=(hold('ArrowRight')-hold('ArrowLeft'))*dt*1.69;
 p.pitch=clamp(p.pitch+(hold('ArrowUp')-hold('ArrowDown'))*dt*1.21,-1.2,1.13);
 let right=hold('KeyD')-hold('KeyA')+joystick[0],forward=hold('KeyW')-hold('KeyS')+joystick[1];
 if(auto)forward=1;let m=Math.hypot(right,forward);
 let run=auto||runId!=null||hold('ShiftLeft')||hold('ShiftRight'),goal=(run?40/3.6:2.16)*Math.min(1,m);
 p.speed+=clamp(goal-p.speed,-dt*26,dt*15);
 if(m===0){p.speed=0;return 0}
 let u=Math.sin(p.yaw),v=Math.cos(p.yaw),dist=p.speed*dt/m,dx=(forward*u+right*v)*dist,dz=(-forward*v+right*u)*dist;
 let n=Math.ceil(Math.hypot(dx,dz)/.2),travel=0;
 for(let i=0;i<n;i++)travel+=move(p,dx/n,dz/n);
 if(auto&&travel<.0001)auto=false;
 step+=travel*(run?2.4:3.9);return travel
}
const map=$('map').getContext('2d');
function radar(){
 let c=map;c.clearRect(0,0,360,360);c.save();c.translate(180,180);
 circle(c,'#0d1624cf',0,0,178);c.strokeStyle='#ffffff88';c.lineWidth=2;c.stroke();
 c.beginPath();c.arc(0,0,169,0,TAU);c.clip();
 c.rotate(-p.yaw+.14);c.scale(3.42,3.42);c.translate(-p.x,0);
 rect(c,'#14495e',-100,-100,100,200);
 for(let i=0;i<3;i++)line(c,'#25758a',.65,-4-i*6,-100,-4-i*6,100);
 rect(c,'#59626c',0,-100,150,200);
 line(c,'#a3c5c5',.85,0,-100,0,100);rect(c,'#7e8891',1,-100,9,200);
 rect(c,'#354050',81,-100,66,200);
 rect(c,'#b4b6b9',71.5,-100,7,200);
 for(let [x1,x2,z1,z2] of buildings)rect(c,'#2d3844',x1,z1-p.z,x2-x1,z2-z1);
 const m=K-p.z;
 rect(c,'#2b3542',19,m-80,42,160);
 rect(c,'#9f8a76',13,m-7.8,53,15.6);
 rect(c,'#7e705f',22,m-11,39,22);
 for(let i=0;i<5;i++)for(let j of [13,62])rect(c,'#efd29f',j+i*.85,m-7.8,.4,15.6);
 rect(c,'#60cdc3',68,m-13,3,9);
 c.save();house.map(c,p.z);
 rect(c,'#323747',0,0,depth,houseWidth);
 rect(c,'#323747',14,-36,4,36);
 rect(c,'#88aaa7',-24,-10,38,3.5);
 c.restore();c.save();stands.map(c,p.z);
 for(let i=0;i<6;i++){
  rect(c,'#94c4ad',bayX(i)-1,TERMINUS-23,2.2,43);circle(c,'#ffbf5c',bayX(i),TERMINUS+20,1.14)
 }
 c.restore();
 rect(c,'#dfba77',12.5,CLOCK-p.z-3.5,7,7);
 for(let [x,z] of [[21,m],[69,m-9],[destinations[3][2],destinations[3][3]-p.z],[corner[2],corner[3]-p.z],[16,CLOCK-p.z]]){
  circle(c,'#142639',x,z,3);circle(c,'#ffc44f',x,z,1.78)
 }
 let k=crossAt(p.z)-p.z;
 for(let i=-1;i<=1;i++)circle(c,greenAt(t)?'#57fec4':'#fd8952',71,k+i*64,1.29);
 for(let k of piers){
 let z=k-p.z;
 if(Math.abs(z)<62){rect(c,'#747884',-10.8,z-16,12,32);circle(c,'#19263a',-5.35,z,3.15);circle(c,'#ffc247',-5.35,z,2.4)}
 }
 const origin=Z0-p.z;
 rect(c,'#373644',10,origin-roofStart,54,roofStart);
 rect(c,'#b89566',CX-11,origin-79,22,64);
 rect(c,'#728a77',CX-48,origin-roofEnd,69,roofEnd-roofStart);
 for(const [d,n,r] of [[0,24,12],[79,30,8]]){
  rect(c,'#846a56',CX-r,origin-d-.4*n,2*r,n*.4);
  for(let i=0;i<n;i+=3)rect(c,'#ffe4ab',CX-r,origin-d-.4*i,2*r,.45)
 }
 for(let [,,x,z] of hcStops){circle(c,'#1d2335',x,z-p.z,3);circle(c,'#ffbf56',x,z-p.z,1.9)}
 c.restore();c.save();c.translate(180,180);
 c.rotate(.14);
 poly(c,'#ffffff38',0,0,-53,-83,53,-83);
 poly(c,'#fff9df',0,-29,-22,23,0,15,22,23);poly(c,'#ff6824',0,-20,-14,16,0,10,14,16);
 c.restore();
 // In this westbound layout, north is to the right of the promenade.
 let nx=180+145*Math.cos(.14-p.yaw),ny=180+145*Math.sin(.14-p.yaw);
 circle(c,'#0e162ad9',nx,ny,19);c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.font='bold 24px Barlow,Arial';c.fillText('N',nx,ny)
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
 await Promise.all([['faces','visitors.webp'],['shops','boutiques.webp'],['island','skyline.webp']].map(async ([key,url])=>{
  const img=new Image();img.src=url;
  try{await img.decode();images[key]=img}catch{console.warn('Texture fallback',url)}
 }));
 textures(images);const draw=renderer(city,back,images.island),cpu=draw.name.includes('CPU'),ocean=draw.ocean,sections=districts(),cars=traffic(),walkers=crowd(),live=new Batch(!cpu);
 let inMotion=false,idle=0,view='';
 function resize(){
 let quality=$('quality').value,cap=quality==='high'?(cpu?1800000:3800000):quality==='eco'?620000:cpu?1310000:2340000;
 if(cpu&&quality==='auto'&&inMotion)cap=400000;
 let ratio=Math.min(devicePixelRatio,quality==='high'?2:1.5,Math.sqrt(cap/(innerWidth*innerHeight)))*(quality==='auto'&&(!cpu||inMotion)?scale:1);
 w=Math.round(innerWidth*ratio);h=Math.round(innerHeight*ratio);if(cpu){back.width=w;back.height=h;}draw.resize(w,h);cam.aspect=w/h;cam.fov=cam.aspect<1?77:64;cam.updateProjectionMatrix()
 }
 function settings(){scale=1;resize();$('help').hidden=!$('hints').checked;stats.hidden=!$('debug').checked;save()}
 for(let id of opts)$(id).onchange=settings;
 settings();addEventListener('resize',resize);
 let previousKm=-1,stamp=-1,lastSave=0,warmup=0;
 function frame(now){
 requestAnimationFrame(frame);
 if(pause||document.hidden){last=now;return}
 let delta=(now-last)*.001;
 if(delta<($('quality').value==='eco'?.031:.015))return;
 last=now;
 const dt=Math.min(.15,delta);t+=dt;accum+=delta;windowFrames++;
 const ride=beltMotion(p.x,p.z);if(ride)move(p,0,ride*dt);
 let moved=walk(dt),km=Math.min(40,Math.round(moved/dt*3.6));
 cam.position.set(p.x,1.66+ground(p.x,p.z,p.roof)+Math.sin(step)*Math.min(.029,moved*.75),p.z);cam.rotation.set(p.pitch,-p.yaw,0,'YXZ');cam.updateMatrixWorld();
 if(cpu&&$('quality').value==='auto'){
 const key=[p.x,p.z,p.pitch,p.yaw].join(',');
 if(view!==key){view=key;idle=0;if(!inMotion&&t>.12){inMotion=true;resize()}}
 else if(inMotion&&(idle+=dt)>.21){inMotion=false;resize()}
 }
 let blocks=sections(p.x,p.z,p.yaw);
 live.clear();signals(live,p.z,t,p.yaw);boats(live,p.z,t);cars(live,p.z,t,dt);walkers(live,p,t,dt,active,showSpeech);
 sound.tick(p,t,moved);
 let started=performance.now();
 ocean(w,h,cam.projectionMatrix.elements[5]*h*.5,p.yaw,p.pitch,t);
 const quality=$('quality').value;
 let calls=draw.draw(cam,blocks,live,quality==='high'||quality==='auto'&&scale>.84);
 let ms=performance.now()-started;
 if(km!==previousKm){$('km').textContent=km;for(let i=0;i<ticks.length;i++)ticks[i].classList.toggle('on',i===0||km>i*2);previousKm=km}
 if(t-stamp>.065){radar();stamp=t;$('where').textContent=location(p.z,p.x,p.roof)}
 if(t-lastSave>4){lastSave=t;save()}
 if(accum>=1.3){
 fps=windowFrames/accum;
 if(!stats.hidden)stats.textContent=draw.name+' · '+fps.toFixed()+' FPS · '+blocks.length+' 區 · '+(cpu?ms.toFixed()+' ms':calls)+' · '+w+'×'+h;
 if(warmup++>0&&$('quality').value==='auto'){
 let next=scale;
 if(fps<25&&scale>.67&&(!cpu||inMotion))next=Math.max(.67,scale-.09);
 if(fps>(cpu?29:51)&&scale<1&&!inMotion)next=Math.min(1,scale+.05);
 if(next!==scale){scale=next;if(!cpu||inMotion)resize()}
 }
 accum=0;windowFrames=0
 }
 }
 last=performance.now()-18;frame(performance.now());$('loader').remove()
}
main().catch(e=>{$('loader').textContent='載入失敗 · '+e.message;console.error(e)})
