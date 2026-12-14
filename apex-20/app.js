import {setup,mapXY,preferences} from './setup.js'
import {teams} from './grid.js'
import {Race,driveTrain} from './race.js'
import {point,LEN,wrap,circuit,dry,wet,zones,zone,clamp} from './track.js'
import {RaceClock} from './engine.js'
import {Profile} from './profile.js'
import {Sound} from './audio.js'
const $=id=>document.getElementById(id),on=(name,fn)=>$(name).addEventListener('click',fn)
const show=(id,b)=>$(id).hidden=!b
const label=(id,txt)=>{let el=$(id);if(el.textContent!==String(txt))el.textContent=txt}
const press=(id,b)=>$(id).setAttribute('aria-pressed',b)
const icon=(id,name)=>$(id).querySelector('use').setAttribute('href','#'+name)
const audio=new Sound(),clock=new RaceClock(),profile=new Profile($('profile'))
let view,night=true,automatic=true,lost=false
let race=new Race(),state='home',pausedFrom='grid',rain=false,gridTime=3.15,menu=false,lit=0,loaded=false
let last=0,hudTimer=0,msgTime=0,noticeTimer=0,mapBase
const controls={L:new Set(),R:new Set(),brake:new Set(),throttle:new Set()},input={steer:0,brake:false}
const timer=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')+'.'+String(Math.floor(t*1000%1000)).padStart(3,'0')
const distance=m=>m>999?(m/1000).toFixed(2)+' KM':Math.ceil(m)+' M'
function notice(msg){label('notice',msg);show('notice',true);clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>show('notice',false),3100)}
function message(msg,style='',duration=1.72){
 label('msg',msg);$('msg').className=style;show('msg',true);msgTime=duration
}
const bestKey=()=>'apex20.best.'+circuit.id+'.'+rain+'.'+night
function bestTime(){
 try{return Number(localStorage.getItem(bestKey()))||0}catch{return 0}
}
function conditions(wet){
 rain=wet;document.body.classList.toggle('rain',wet);press('dry',!wet);press('rain',wet)
 let t=bestTime();label('record',t?'Best '+timer(t):automatic?'Auto throttle':'Manual throttle')
}
function light(value){
 night=value;press('day',!value);press('night',value)
 document.body.classList.toggle('night',value);conditions(rain)
}
function throttle(value){
 automatic=value;press('auto',value);press('manual',!value)
 show('throttle',!value);document.body.classList.toggle('manual',!value)
 conditions(rain)
}
function stopSample(){audio.endPreview()}
on('rev',()=>{
 if(state!=='home')return
 if(audio.previewEnd){stopSample();return}
 if(!audio.enabled){notice('Turn sound on to hear the engine');return}
 if(!audio.level){notice('Raise the volume in Controls');return}
 const playing=audio.preview(preferences.driver.team,()=>{
   press('rev',false);label('revText','Rev engine')
 },level=>$('rev').style.setProperty('--revs',level.toFixed(2)))
 if(playing){
   press('rev',true);label('revText',teams[preferences.driver.team].engine+' V6')
 }else notice('Audio unavailable in this browser')
})
for(const id of ['help','teamPick','driverPick','trackPick','volume'])on(id,stopSample)
on('day',()=>light(false));on('night',()=>light(true))
on('auto',()=>throttle(true));on('manual',()=>throttle(false))
$('gain').oninput=e=>audio.volume(Number(e.target.value)/100)
const statsToggle=()=>label('telemetry','Performance stats · '+(profile.on?'On':'Off'))
on('telemetry',()=>{profile.toggle();statsToggle()});statsToggle()
const samplePoint={}
function trackMap(c,preview){
 const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.save();ctx.scale(c.width/462,c.height/238)
 function trace(a,b,color,w){
  ctx.lineWidth=w;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=color;ctx.beginPath()
  for(let s=a;s<b;s+=6)ctx.lineTo(...mapXY(s))
  ctx.lineTo(...mapXY(b));ctx.stroke()
 }
 trace(0,LEN,'rgba(6,10,21,.78)',preview?22:20)
 if(preview){
   ctx.save();ctx.translate(0,6)
   trace(0,LEN,'#4b607e',13);ctx.restore()
   ctx.shadowColor='#94cdff99';ctx.shadowBlur=9
 }
 trace(0,LEN,preview?'#fffcfa':'#fefbff',preview?11:8)
 for(let [a,b] of zones)trace(a,b,'#4af7c9',preview?11:10)
 const [x,y]=mapXY(0)
 ctx.shadowBlur=0
 if(preview)dot(ctx,x,y,12,'#ff1a34','#fafbff',4)
 else{
   for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
    ctx.fillStyle=(a+b)%2?'#eef5ff':'#182034'
    ctx.fillRect(x+7*a-3.5,y+7*b-3.5,7,7)
   }
 }
 ctx.restore()
}
function dot(ctx,x,y,r,bg,bd,weight){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle=bd;ctx.lineWidth=weight;ctx.stroke()
}
function updateMap(){
 const ctx=$('map').getContext('2d');ctx.clearRect(0,0,462,238);ctx.drawImage(mapBase,0,0)
 for(const c of race.cars)if(c!==race.p)dot(ctx,...mapXY(c.s),7.5,teams[c.team].light,'#101421',2.8)
 const [x,y]=mapXY(race.p.s),[tx,ty]=mapXY(race.p.s+18)
 ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(ty-y,tx-x))
 ctx.beginPath();ctx.moveTo(20,0);ctx.lineTo(-14,-14);ctx.lineTo(-8,0);ctx.lineTo(-14,14);ctx.closePath()
 ctx.lineJoin='round';ctx.strokeStyle='#081020';ctx.lineWidth=11;ctx.stroke()
 ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke()
 ctx.fillStyle='#fc183b';ctx.fill();ctx.restore()
}
let lastLED=-1
function gauge(){
 const {gear,rpm}=driveTrain(race.p.v)
 const brake=race.p.braking||race.pit==='stop'
 const gas=state==='race'&&!brake&&!race.coasting&&!race.spin
 label('gear',gear);label('velocity',Math.round(race.p.v))
 const readout=$('dial')
 readout.classList.toggle('gas',!!gas)
 readout.classList.toggle('braking',!!brake)
 readout.classList.toggle('overtake',race.drs)
 const revs=state==='grid'?5.95+.68*Math.sin((3.15-gridTime)*13):rpm
 const lit=clamp(Math.round((revs-3.7)*1.74),0,16)
 readout.classList.toggle('shift',lit>=15&&gear<8)
 view.shiftLights=lit
 if(lit===lastLED)return
 lastLED=lit
 const ctx=$('rpm').getContext('2d')
 ctx.clearRect(0,0,480,50)
 for(let i=0;i<16;i++){
   const c=i<6?'#38efab':i<11?'#ff334b':'#71beff',x=22+i*29
   ctx.fillStyle=i<lit?c:'#3d4355'
   ctx.beginPath();ctx.arc(x,25,9,0,Math.PI*2);ctx.fill()
   if(i>=lit)continue
   ctx.fillStyle=c+'32';ctx.beginPath();ctx.arc(x,25,14,0,Math.PI*2);ctx.fill()
   ctx.fillStyle='#f9fbffbd';ctx.beginPath();ctx.arc(x,23,3.8,0,Math.PI*2);ctx.fill()
 }
}
function timing(r){
 const split=r.lastSplit,clock=$('clock')
 if(!split||r.time>=split.until){
   clock.className=''
   label('clock',timer(r.p.s>=0?r.stamp:0))
   return
 }
 const d=split.delta
 clock.className=d===null?'initial':d<=0?'gain':'loss'
 const value=d===null?split.seconds.toFixed(3):(d<=0?'−':'+')+Math.abs(d).toFixed(3)
 label('clock','S'+split.sector+'  '+value)
}
function tyres(t){
 if(race.pit==='stop')return
 race.next=t;press('soft',t==='Soft');press('hard',t==='Hard')
}
function toggleCrew(open){
 menu=open;show('menu',open);$('crew').setAttribute('aria-expanded',open)
}
const rows=Array.from({length:3},()=>{
 const row=document.createElement('div')
 row.innerHTML='<b></b><i></i><span></span><small></small>'
 $('tower').append(row);return row
})
let towerTime=0,mapTime=0
function intervals(r){
 if(r.time<towerTime)return
 towerTime=r.time+.18
 const order=[...r.cars].sort((a,b)=>a.finish&&b.finish?a.finish-b.finish:b.s-a.s),start=clamp(order.indexOf(r.p)-1,0,17)
 rows.forEach((el,j)=>{
   const i=start+j,c=order[i],me=c===r.p
   const [place,bar,name,gap]=el.children
   el.classList.toggle('me',me);place.textContent=i+1;name.textContent=c.name
   bar.style.background=teams[c.team].light
   const meters=r.p.s-c.s
   gap.textContent=me?'#'+c.number:Math.abs(meters)>LEN?Math.trunc(meters/LEN)+'L':(meters>0?'+':'')+Math.round(meters)+'m'
 })
}
function brakingCue(r){
 const p=r.p,profile=r.rain?wet:dry
 const distance=Math.max(30,p.v*.63)
 let turn=0,k=.003
 if(!r.pit&&!r.spin&&p.v>50){
  for(let s=0;s<distance;s+=8){
   let bend=point(p.s+s,0,samplePoint).k
   if(Math.abs(bend)>k){turn=bend;k=Math.abs(bend)}
  }
 }
 show('turnHint',!!turn)
 if(!turn)return
 const slow=p.v>profile[wrap(p.s+20)|0]+2
 $('turnHint').classList.toggle('danger',slow)
 $('turnHint').dataset.dir=turn<0?'left':'right'
 label('turnHint',(turn<0?'LEFT':'RIGHT')+(slow?'   ·   BRAKE':''))
}
function updateHUD(){
 const r=race
 const sector=$('sector')
 if(sector.dataset.current!==String(r.sector)){
   sector.dataset.current=r.sector;sector.setAttribute('aria-label','Sector '+r.sector)
 }
 label('place',r.position);label('lap',r.lap);timing(r)
 label('life',Math.round(100-r.wear*100)+'%');label('damage',r.damage+'%')
 $('damage').style.color=r.damage?'#ff9982':'white'
 label('compound',r.tyre[0]);$('compound').style.borderColor=r.tyre==='Hard'?'#fff':'var(--red)'
 show('call',r.box)
 if(r.box)label('call',r.pit==='stop'?'SERVICE   '+Math.max(0,r.stop).toFixed(1)+' S':r.pit?'PIT LANE   ·   80 KM/H':'PIT   '+distance(r.toPit)+'   ·   '+r.next.toUpperCase())
 $('soft').disabled=$('hard').disabled=r.pit==='stop'
 label('pitName',r.pit?'Pit stop in progress':r.box?'Cancel pit request':'Pit & repair')
 $('pitBtn').disabled=!!r.pit
 const near=r.alongside
 show('nearLeft',!!(near&1));show('nearRight',!!(near&2))
 const available=r.p.s>=0&&zone(r.local)
 $('drs').className='pedal '+(r.drs?'active':r.armed?'queued':available?'ready':'')
 label('range',r.drs?'OPEN':r.armed?'ARMED':available?'READY':distance(r.toDRS))
 const activeZone=available?zones[available-1]:null
 const remaining=activeZone?1-wrap(r.local-activeZone[0])/(activeZone[1]-activeZone[0]):1-r.toDRS/500
 $('drs').style.setProperty('--zone',clamp(remaining,0,1).toFixed(3))
 intervals(r);brakingCue(r);gauge()
 if(r.time>=mapTime){updateMap();mapTime=r.time+.09}
}
function bindHold(id){
 const btn=$(id)
 btn.onpointerdown=e=>{
   e.preventDefault();btn.setPointerCapture(e.pointerId)
   if(menu)toggleCrew(false);change(id,e.pointerId,true)
 }
 btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=e=>change(id,e.pointerId,false)
}
function change(id,k,b){
 if(id==='brake'&&b&&state==='race')race.tapBrake()
 if(b)controls[id].add(k);else controls[id].delete(k)
 $(id).classList.toggle('down',controls[id].size>0)
 input.steer=Number(controls.R.size>0)-Number(controls.L.size>0)
 input.brake=controls.brake.size>0;input.throttle=controls.throttle.size>0
}
function release(){
 for(let k in controls){controls[k].clear();change(k,-1,false)}
}
function panel(which){
 show('overlay',!!which)
 for(let id of ['paused','instructions','finish'])show(id,id===which)
}
async function start(){
 if(state==='loading')return
 stopSample()
 state='loading';$('home').inert=true
 if(audio.enabled)audio.start()
 const {laps,driver}=preferences
 race=new Race(rain,laps,driver.number,night,automatic)
 const key=circuit.id+'-'+driver.number
 if(key!==loaded){
   label('startText','Loading…');$('start').disabled=true
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
   try{
     if(!view){
       const {View}=await import('./scene.js')
       view=new View()
     }
     await view.init(race);loaded=key
   }catch(error){
     console.error(error);loaded=false;home();label('startText','Retry');$('start').disabled=false
     notice('Could not load the circuit. Tap Retry.');return
   }
   label('startText','Start race');$('start').disabled=false
 }
 label('pausedTrack',circuit.title+'  ·  '+driver.name+' #'+driver.number)
 state='grid';towerTime=0;mapTime=0;lit=0;gridTime=3.15;last=0;clock.remainder=0;msgTime=0;profile.clear()
 release();toggleCrew(false);tyres('Soft');panel('');show('home',false);show('hud',true);show('pause',true);show('cam',true)
 document.body.classList.add('playing')
 show('stage',true);show('startLights',true);show('msg',false)
 for(let l of $('startLights').children)l.classList.remove('on')
 view.startCount=0;view.reset(race);view.resize();updateHUD()
 if(audio.enabled){audio.start();audio.mute(false)}
 view.draw(race,1/60);audio.update(race,true)
 if(document.hidden||lost)pause()
}
function home(){
 profile.clear();state='home';$('home').inert=false;panel('');release();toggleCrew(false);show('home',true);show('stage',false);show('hud',false);show('pause',false);show('cam',false)
 document.body.classList.remove('playing');audio.mute(true);conditions(rain)
}
function pause(){
 if(!['grid','race'].includes(state))return
 pausedFrom=state;state='pause';release();toggleCrew(false);audio.mute(true);panel('paused')
}
function resume(){
 if(lost){notice('Waiting for the graphics context');return}
 state=pausedFrom;last=0;panel('');if(audio.enabled){audio.start();audio.mute(false)}
}
function finish(){
 state='end';release();toggleCrew(false);audio.mute(true)
 const b=bestTime(),best=!b||race.best<b
 if(best)try{localStorage.setItem(bestKey(),race.best)}catch{}
 panel('finish');label('result','P'+race.position+' / 20');label('finishText',race.position===1?'Race winner':best?'Personal best lap':'Race complete')
 const bestSplits=$('bestSplits')
 bestSplits.replaceChildren(...race.bestSectors.map((time,i)=>{
   const el=document.createElement('div')
   el.innerHTML='<small>S'+(i+1)+'</small><b>'+time.toFixed(3)+'</b>'
   return el
 }))
 const results=$('results');results.replaceChildren()
 for(let [name,time] of [['Race time',timer(race.time)],['Best lap',timer(race.best)],['DRS passes',race.pass],['Pit stops',race.stops]]){
  let row=document.createElement('div'),val=document.createElement('strong');val.textContent=time;row.append(name,val);results.append(row)
 }
}
on('help',()=>{state='help';panel('instructions')})
on('closeHelp',()=>{panel('');state='home'})
on('start',start);on('restart',start);on('again',start);on('resume',resume);on('leave',home);on('homeBtn',home)
on('dry',()=>conditions(false));on('rain',()=>conditions(true));on('pause',pause)
on('cam',()=>{
 if(!view||lost||!['grid','race'].includes(state))return
 view.onboard=!view.onboard
 press('cam',view.onboard)
 if(state==='grid')view.draw(race,0)
})
on('volume',()=>{
 audio.enabled=!audio.enabled
 if(audio.enabled)audio.start()
 audio.mute(!audio.enabled||!['grid','race'].includes(state))
 icon('volume',audio.enabled?'soundyes':'soundno');press('volume',audio.enabled)
 $('volume').setAttribute('aria-label','Sound '+(audio.enabled?'on':'off'))
 
})
const fullscreenActive=()=>document.fullscreenElement||document.webkitFullscreenElement
on('full',async()=>{
 const root=document.documentElement
 try{
  if(fullscreenActive()){await (document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  const enter=root.requestFullscreen||root.webkitRequestFullscreen
  if(!enter){notice('Full screen is unavailable in this browser');return}
  await enter.call(root)

 }catch{notice('Full screen unavailable here. Open in Chrome or use F11 on desktop.')}
})
function syncFull(){
 const on=!!fullscreenActive()
 icon('full',on?'shrink':'expand');$('full').setAttribute('aria-label',on?'Exit full screen':'Full screen')
}
document.addEventListener('fullscreenchange',syncFull)
document.addEventListener('webkitfullscreenchange',syncFull)
on('crew',()=>toggleCrew(!menu))
on('soft',()=>tyres('Soft'));on('hard',()=>tyres('Hard'))
on('pitBtn',()=>{
 const before=race.box
 race.requestPit();toggleCrew(false);updateHUD()
 if(!before&&!race.box)message('Past pit entry','alert')
})
on('drs',()=>{
 if(menu)toggleCrew(false)
 race.toggleBoost();updateHUD()
 if(race.armed&&!race.area&&state==='race')message('DRS armed  ·  '+distance(race.toDRS),'good',1.3)
})
for(let key of ['L','R','brake','throttle'])bindHold(key)
addEventListener('pointerdown',e=>{if(menu&&!$('crewBar').contains(e.target))toggleCrew(false)})
const keys={KeyW:'throttle',ArrowUp:'throttle',ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowDown:'brake',KeyS:'brake',Space:'brake'}
addEventListener('keydown',e=>{
 if($('choices').open)return
 if(state==='home'&&e.code==='Enter'&&document.activeElement===document.body){start();return}
 if(e.code==='Escape'||e.code==='KeyP'){
  if(e.repeat)return
  if(menu)toggleCrew(false);else if(state==='pause')resume();else if(state==='help')$('closeHelp').click();else pause()
  return
 }
 if(!['race','grid'].includes(state))return
 if(keys[e.code]){e.preventDefault();change(keys[e.code],e.code,true)}
 if(e.repeat)return
 if(e.code==='KeyE'||e.code==='ShiftLeft')$('drs').click()
 if(e.code==='KeyC')$('crew').click()
 if(e.code==='KeyV')$('cam').click()
 if(e.code==='KeyM')$('volume').click()
})
addEventListener('keyup',e=>{if(keys[e.code])change(keys[e.code],e.code,false)})
addEventListener('contextmenu',e=>e.preventDefault())
addEventListener('blur',release)
$('view').addEventListener('webglcontextlost',e=>{
 e.preventDefault();lost=true;pause();$('start').disabled=$('restart').disabled=true
 notice('Graphics paused. Waiting for the device.')
})
$('view').addEventListener('webglcontextrestored',()=>{
 lost=false;$('start').disabled=$('restart').disabled=false
 // Wait until Three.js has rebuilt its internal GL state.
 requestAnimationFrame(()=>{if(!view)return;view.resize();if(state==='pause')view.draw(race,0)})
 notice('Graphics restored')
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSample();pause()}})
addEventListener('resize',()=>{if(loaded&&!lost){view.resize();if(state==='grid'||state==='pause'||state==='end')view.draw(race,0)}})
function events(){
 for(let e of race.events){
  switch(e){
   case 'hit': case 'spin':audio.impact();message((e==='spin'?'Spin':'Contact')+'   ·   +5% damage','alert');break
   case 'drs':audio.tone(625,.14,.12,1090);message('DRS open','good',1.14);break
   case 'box':message('Box this lap  ·  '+race.next+' tyres','',2);audio.tone();break
   case 'cancel':message('Pit stop cancelled');break
   case 'entry':message('Pit limiter  ·  80 km/h');break
   case 'service':message('Changing tyres  ·  Repairing','',2.12);audio.tone(340,.13);break
   case 'done':message('Repaired  ·  '+race.tyre+' tyres','good',2);audio.tone(990);break
   case 'exit':message('Pit exit','good',1.26);break
   case 'lap':message('Lap '+race.times.length+'   ·   '+timer(race.times.at(-1)),'good',2.7);break
   case 'finish':finish();break
  }
 }
 race.events.length=0
}
function frame(now){
 if(state==='race'||state==='grid'){
  const raw=last?(now-last)*.001:1/60,dt=clamp(raw,0,.14);last=now
  let alpha=1,signalChanged=false
  const previousLED=lastLED
  if(state==='race')view.renderer.adapt(raw)
  if(state==='grid'){
   gridTime-=dt
   let n=clamp(Math.floor((3.15-gridTime)/.48),0,5)
   if(n!==lit){signalChanged=true;view.startCount=lit=n;audio.tone(450,.14,.22);Array.from($('startLights').children).forEach((l,i)=>l.classList.toggle('on',i<lit))}
   if(gridTime<=0){view.startCount=0;state='race';show('startLights',false);audio.tone(988,.42,.28);message('Go!','good',1.14)}
  }else{
   alpha=clock.tick(dt,race,input)
   events()
   if(msgTime>0){msgTime-=dt;if(msgTime<=0)show('msg',false)}
  }
  hudTimer-=dt
  if(hudTimer<=0){updateHUD();hudTimer=.048}
  // Reuse the still grid image during the lights. Only the rain, sound
  // and HUD need updates until launch. A resize redraws the whole scene.
  if(state==='grid'){
    if(race.rain||signalChanged||view.onCar&&lastLED!==previousLED)view.effects(race,dt,view.player)
  }else{
    view.draw(race,dt,alpha);profile.sample(view,raw,now)
  }
  audio.update(race,state==='grid')
 }
 requestAnimationFrame(frame)
}
light(true)
mapBase=document.createElement('canvas');mapBase.width=462;mapBase.height=238
setup(()=>{
 conditions(rain)
 trackMap(mapBase,false);trackMap($('previewMap'),true)
})
$('start').disabled=false
requestAnimationFrame(frame)
