import {malaysiaArt} from './shoplots.js'
import {loadSkyline} from './miharja.js'
import {japanArt} from './japan-art.js'
import {HOLD_MS,TURN_MS,DRIFT_SPEED} from './controls.js'
import {loadValley} from './valley.js'
import {layouts,raceState,gridIds,position,step,cars,clock,clamp} from './race.js'
import {model,routeGraphic,tach} from './ui.js'
import {garageIds,carPair,recordResult,cleared,unlocked,prize,traits,hasWin,refreshWins} from './lineup.js'
import {soundtrack} from './music.js'
import * as audio from './sound.js'
const $=id=>document.getElementById(id)
const el=Object.fromEntries(Array.from(document.querySelectorAll('[id]'),e=>[e.id,e]))
const markers=[el.aiDot,el.aiTwo,el.aiThree]
const nightMode=()=>lightingMode==='night'||(lightingMode==='original'&&['Night','Snow'].includes(layouts[track].data.time))
const conditions=t=>lightingMode==='night'?'Night':lightingMode==='day'?'Day':t.time
let sector=-1
let state='menu',id=0,opp=1,lightingMode='night',track=layouts.findIndex(l=>l.data.slug==="genting"),r,world,last,accum,countdown,call,raf=0
const music=soundtrack(el,dialog)
const opts={left:false,right:false,brake:false}
const keys={ArrowLeft:'left',ArrowRight:'right',KeyA:'left',KeyD:'right',ArrowDown:'brake',KeyS:'brake',Space:'brake'}
const fingers=new Map(),down=new Set(),buttons=[...document.querySelectorAll('[data-key]')]
const vibrate=ms=>{try{navigator.vibrate?.(ms)}catch{}}
function readInput(now,cancelled=false){
 for(const k of Object.keys(opts))opts[k]=false
 for(const code of down)opts[keys[code]]=true
 for(const k of fingers.values())opts[k]=true
 if(state==='ride')r.controls.set(Number(opts.right)-Number(opts.left),opts.brake,r.p.v,now,cancelled)
 for(const b of buttons){
  const held=opts[b.dataset.key]
  b.classList.toggle('pressed',held)
  b.setAttribute('aria-pressed',String(held))
 }
}
function clear(){
 fingers.clear();down.clear();readInput(performance.now(),true)
 r?.controls.reset()
 el.brake.classList.remove('stopped')
}
for(const button of buttons){
 button.addEventListener('pointerdown',e=>{
  if(state!=='ride'||e.button!==0)return
  // Capture the brake finger while the steering finger can swap directions.
  e.preventDefault();button.setPointerCapture(e.pointerId);fingers.set(e.pointerId,button.dataset.key)
  if(button.dataset.key==='brake')vibrate(10)
  readInput(e.timeStamp)
 })
 button.addEventListener('pointermove',e=>{
  if(!fingers.has(e.pointerId)||!button.closest('#steering'))return
  const key=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-key]')?.dataset.key
  if((key==='left'||key==='right')&&key!==fingers.get(e.pointerId)){fingers.set(e.pointerId,key);readInput(e.timeStamp)}
 })
 for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,e=>{if(fingers.delete(e.pointerId))readInput(e.timeStamp,type!=='pointerup')})
 button.addEventListener('contextmenu',e=>e.preventDefault())
}
addEventListener('keydown',e=>{
 if(e.code==='Space'&&el.miniPlayer.contains(e.target))return
 if(e.code==='Escape'&&state==='ride'){e.preventDefault();pause();return}
 if(e.code==='KeyP'&&!e.repeat){if(state==='ride')pause();else if(state==='pause')resume();return}
 if(e.code==='Enter'&&state==='menu'&&!el.dialog.open&&document.activeElement===document.body){start();return}
 if(state==='ride'&&keys[e.code]){e.preventDefault();if(!e.repeat){down.add(e.code);readInput(e.timeStamp)}}
})
addEventListener('keyup',e=>{if(down.delete(e.code))readInput(e.timeStamp)})
addEventListener('blur',()=>{
 clear()
 setTimeout(()=>{if(state==='ride'&&!document.hasFocus())pause()},0)
})
document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();if(state==='ride')pause();else if(state==='menu')music.stop()}})
addEventListener('resize',()=>{if(world&&state!=='studio'){world.resize();if(r&&state!=='menu')world.draw(r,0)}})
function dialog(title,html){
 if(state==='menu')music.stop()
 el.title.textContent=title;el.content.innerHTML=html;el.dialog.showModal();el.dialog.scrollTop=0
}
function dismiss(){
 if(state==='pause')resume()
 else if(state==='end')menu()
 else el.dialog.close()
}
el.close.onclick=dismiss
el.dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()})
el.dialog.addEventListener('click',e=>{if(e.target!==el.dialog)return
 const q=el.dialog.getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)dismiss()})
const choiceKey='tougeRush.garage.v2',nightKey='tougeRush.nightRun'
try{
 const light=localStorage.getItem(nightKey)
 lightingMode=light==='day'?'day':light==='off'?'original':'night'
 const saved=JSON.parse(localStorage.getItem(choiceKey))
 if(Array.isArray(saved)&&saved.every(Number.isInteger)&&cars[saved[0]]&&cars[saved[1]]&&saved[0]!==saved[1]&&layouts[saved[2]]){
  ;[id,opp]=carPair(saved[0],saved[1]);track=saved[2]
 }
}catch{}
// Keep old course IDs stable for saved preferences and personal records.
const duelLink='#genting-night'
const garageLink=()=>location.hash==='#myvi'?11:location.hash==='#fd'?1:location.hash==='#fc'?2:null
const linkedCourse=()=>layouts.findIndex(l=>l.data.slug&&'#'+l.data.slug===(location.hash==='#loke-yew'?'#miharja':location.hash))
function openPreset(){
 if(location.hash===duelLink){
  id=0;opp=1;lightingMode='night';track=layouts.findIndex(l=>l.data.slug==='genting')
 }else{
  const i=linkedCourse()
  if(i>=0)track=i
 }
}
openPreset()
function clearPreset(){
 if(location.hash!==duelLink)return
 try{history.replaceState(null,'',location.pathname+location.search+'#genting')}catch{}
}
function flag(my){
 return '<i aria-hidden="true" class="nationIcon '+(my?'my':'jpFlag')+'"></i>'
}
const downIcon='<svg class="choose" aria-hidden="true"><use href="#down"/></svg>'
function onMenu(save=true){
 ;[id,opp]=carPair(id,opp)
 const course=layouts[track],my=!!course.data.sections,city=!!course.data.city,night=nightMode()
 el.menu.classList.toggle('nightRun',night)
 el.menu.classList.toggle('city',city)
 el.menu.classList.toggle('pudu',course.data.slug==='pudu')
 el.rivalLabel.textContent=city?'AI RIVAL + 2':'AI RIVAL'
 el.menu.classList.toggle('dayRun',lightingMode==='day')
 if(city||course.data.sections?.some(p=>p.area==='town'))malaysiaArt()
 if(!my)japanArt()
 else if(city){if(night)loadSkyline()}
 else if(lightingMode==='night')loadValley()
 el.menu.querySelector('.tag').textContent=city?'KL · FOUR CAR VS':night?(my?'GENTING NIGHT RUN':'TOUGE NIGHT RUN'):'DOWNHILL DUEL'
 el.trackName.textContent=course.data.name
 el.courseInfo.textContent=(course.length/1000).toFixed(2)+' km · '+(city?'4 cars · ':'')+conditions(course.data)
 el.nation.innerHTML=flag(my)+(my?'Malaysia':'Japan')
 el.course.className='track'+track
 el.path.className='route';el.path.innerHTML=routeGraphic(course)
 for(const [i,button,label] of [[id,el.chooseCar,'Your car'],[opp,el.rival,'AI rival']]){
  button.innerHTML=model(i,night)+'<span>'+cars[i].name+downIcon+'</span>'
  button.setAttribute('aria-label',label+' · '+cars[i].name)
 }
 if(save){
  clearPreset()
  try{
   localStorage.setItem(choiceKey,JSON.stringify([id,opp,track]))
   localStorage.setItem(nightKey,lightingMode==='night'?'on':lightingMode==='day'?'day':'off')
  }catch{}
 }
}
onMenu(false)
// Lighting presets share the same course and the same win.
function trophy(){
 const count=cleared()
 return `<div class="trophy"><span>${unlocked()?'GT-R R35 · UNLOCKED':'SECRET CAR · WIN EVERY COURSE'}</span>
  <strong>${count} / ${layouts.length}</strong>
  <div class="wins">${layouts.map((l,i)=>`<i class="${hasWin(i)?'won':''}" title="${l.data.name}"></i>`).join('')}</div></div>`
}
addEventListener('storage',e=>{
 if(e.key===null||e.key.startsWith('tougeRush.win.')){
  refreshWins()
  if(state==='menu'&&!el.dialog.open)onMenu(false)
 }
})
function garage(isRival){
 const selected=isRival?opp:id,other=isRival?id:opp
 const order=[selected,...garageIds().filter(n=>n!==selected)]
 const pack=isRival&&layouts[track].data.city
 const others=pack?'<p class="gridInfo">Also racing · '+gridIds(id,opp,track).slice(2).map(i=>cars[i].name).join(' & ')+'</p>':''
 dialog(isRival?pack?'Choose one of three rivals':'AI rival':'Your car',others+order.map(i=>{
  const c=cars[i]
  return `<button class="option carPick ${i===selected?'selected':''}" aria-pressed="${i===selected}" data-car="${i}">
   ${model(i,nightMode())}<span><b>${c.name}</b><small>${c.brand} ${c.driver===c.name.split(' ')[0]?'':c.driver} · ${c.drive}</small></span>
   <span class="spec"><strong>${Math.round(c.max*3.6)} <small>km/h</small></strong><small>${i===other?'Swap cars':traits[i]}</small></span></button>`
 }).join('')+trophy())
 for(const button of el.content.querySelectorAll('[data-car]'))button.onclick=()=>{
  const pick=+button.dataset.car
  if(isRival){if(pick===id)id=opp;opp=pick}
  else{if(pick===opp)opp=id;id=pick}
  vibrate(8);onMenu();el.dialog.close()
  if(!isRival||pick===other)music.play()
 }
}
el.chooseCar.onclick=()=>garage(false)
el.rival.onclick=()=>garage(true)
function chooseCourse(my){
 const groups=[true,false].map(local=>{
  const n=layouts.filter(l=>!!l.data.sections===local).length
  const won=layouts.filter((l,i)=>!!l.data.sections===local&&hasWin(i)).length
  return `<button aria-pressed="${my===local}" data-region="${local}">${flag(local)}${local?'Malaysia':'Japan'} <small>${won}/${n}</small></button>`
 }).join('')
 const lighting=`<div id="lighting" role="group" aria-label="Course lighting">
   <button data-mode="day" aria-pressed="${lightingMode==='day'}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>Day</button>
   <button data-mode="night" data-night="true" aria-pressed="${lightingMode==='night'}"><svg viewBox="0 0 24 24"><path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/></svg>Night Run</button>
   <button data-mode="original" data-night="false" aria-pressed="${lightingMode==='original'}">Original</button>
  </div>`
 const courses=layouts.map((l,i)=>({l,i})).filter(({l})=>!!l.data.sections===my)
 courses.sort((a,b)=>(b.l.data.field||2)-(a.l.data.field||2))
 const choices=courses.map(({l,i})=>{
  const {name,rank,city}=l.data
  return `<button class="option coursePick track${i} ${track===i?'selected':''}" data-track="${i}" aria-pressed="${i===track}">
   <span class="route">${routeGraphic(l)}</span>
   <span><b>${name}${hasWin(i)?' <em class="winLabel">WON</em>':''}</b><small>${(l.length/1000).toFixed(2)} km · ${conditions(l.data)} · ${city?'4 CAR VS':rank}</small>
   <small class="bends">${city?(l.data.via||'Taman Miharja → KL'):l.turns.length+' turns · ↓ '+Math.round(-l.points[l.length].y)+' m'}</small></span></button>`
 }).join('')
 const html='<div id="regions" role="group" aria-label="Region">'+groups+'</div>'+lighting+choices
 if(el.dialog.open)el.content.innerHTML=html
 else dialog('Select course',html)
 for(const button of el.content.querySelectorAll('[data-region]'))button.onclick=()=>{
  const next=button.dataset.region==='true'
  if(my===next)return
  chooseCourse(next)
  el.content.querySelector('#regions [aria-pressed="true"]').focus({preventScroll:true})
  el.dialog.scrollTop=0
 }
 for(const button of el.content.querySelectorAll('[data-mode]'))button.onclick=()=>{
  lightingMode=button.dataset.mode
  vibrate(8);onMenu();chooseCourse(my)
  el.content.querySelector('#lighting [aria-pressed="true"]').focus({preventScroll:true})
 }
 for(const button of el.content.querySelectorAll('[data-track]'))button.onclick=()=>{
  track=Number(button.dataset.track);onMenu();vibrate(9);el.dialog.close();music.play()
  const slug=layouts[track].data.slug
  if(slug||location.hash==='#malaysia'||linkedCourse()>=0){
   try{history.replaceState(null,'',location.pathname+location.search+(slug?'#'+slug:''))}catch{}
  }
 }
}
el.course.onclick=()=>chooseCourse(!!layouts[track].data.sections)
if(location.hash==='#malaysia')chooseCourse(true)
addEventListener('hashchange',()=>{
 if(state!=='menu')return
 if(garageLink()!==null){el.dialog.close();inspectCar(garageLink());return}
 const linked=linkedCourse()
 if(linked<0&&location.hash!=='#malaysia'&&location.hash!==duelLink)return
 el.dialog.close()
 if(linked>=0||location.hash===duelLink){openPreset();onMenu(false)}
 else chooseCourse(true)
})
el.how.onclick=()=>{
 dialog('How to race',`<p>見到 <b>GO!</b> 就會自動加速同轉波。左手撳 <b>◀ ▶</b> 扭軚，右手輕撳 <b>BRAKE</b> 減速。長按會持續減速至停車，放手就再起步。</p>
 <p>車速到 ${Math.ceil(DRIFT_SPEED*3.6)} km/h，輕撳 <b>BRAKE</b>（${HOLD_MS/1000} 秒內放手），放手後 ${TURN_MS/1000} 秒內撳左或右，車尾就會甩出去。見到 COUNTER 就短按反方向救車，持續向彎心扭軚可能會打轉。</p>
 <p>電腦用 <b>A D / ← →</b> 扭軚，<b>Space / S / ↓</b> 煞車，<b>P</b> 暫停。</p>
 <button id="ok" class="primary">GOT IT</button>`)
 $('ok').onclick=dismiss
}
el.sound.onclick=()=>{const on=audio.toggle();music.sound(on);el.sound.querySelector('use').setAttribute('href',on?'#vol':'#mute');el.sound.setAttribute('aria-pressed',on);if(on)audio.cue()}
if(!document.fullscreenEnabled)el.screen.hidden=true
el.screen.onclick=async()=>{
 try{
  if(document.fullscreenElement){await document.exitFullscreen();return}
  await document.documentElement.requestFullscreen()
  try{await screen.orientation.lock('landscape')}catch{}
 }catch{el.screen.hidden=true}
}
document.addEventListener('fullscreenchange',()=>{el.screen.querySelector('use').setAttribute('href',document.fullscreenElement?'#shrink':'#expand')})
function menu(){
 state='menu';music.stop();cancelAnimationFrame(raf);audio.silence();clear();el.dialog.close()
 el.hud.hidden=el.hold.hidden=el.world.hidden=true;el.menu.hidden=el.how.hidden=el.inspect.hidden=el.music.hidden=false
 onMenu(false)
}
function pause(){
 if(state!=='ride')return
 state='pause';music.pause();clear();audio.silence();cancelAnimationFrame(raf)
 dialog('Paused','<button class="primary" id="resume">RESUME</button><button class="secondary" id="again">RESTART</button><button class="secondary" id="exit">GARAGE</button>')
 $('resume').onclick=resume;$('again').onclick=start;$('exit').onclick=menu
}
el.hold.onclick=pause
function resume(){el.dialog.close();state='ride';audio.init();music.resume();world.resize();last=performance.now();raf=requestAnimationFrame(frame)}
function finish(){
 state='end';music.stop();audio.silence();clear();audio.cue(r.won?987:349,.8)
 const result=recordResult(track,r.won)
 let best=null
 try{const key='tougeRush.time.'+track+'.'+id;best=Number(localStorage.getItem(key));if(!best||best>r.p.time){best=r.p.time;localStorage.setItem(key,best)}}catch{}
 const place=position(r),pack=r.field.length>2
 const title=r.won?'Victory · 1st':'Finish · '+['1st','2nd','3rd','4th'][place-1]
 const order=pack?[...r.field].sort((a,b)=>position(r,a)-position(r,b)):[]
 const standings=order.map((car,i)=>`<div class="resultRow ${car===r.p?'me':''}"><b>${i+1}</b><span>${cars[car.id].name}${car===r.p?' · YOU':''}</span><span>${car.time?clock(car.time):Math.ceil(r.route.length-car.s)+' m left'}</span></div>`).join('')
 dialog(title,`<p>${r.route.data.name}　 ${pack?'4 CAR VS':cars[id].name+' vs '+cars[opp].name}</p>
 ${pack?'<div class="standings">'+standings+'</div><div class="raceStats">':''}
 <div class="stat">時間<strong>${clock(r.p.time)}</strong></div>
 ${best?'<div class="stat">個人最佳<strong>'+clock(best)+'</strong></div>':''}
 <div class="stat">飄移距離<strong>${Math.round(r.driftDistance)} m</strong></div>${pack?'</div>':''}
 ${trophy()}
 ${result.saved===false?'<p>儲存空間無法使用，今次勝場只會喺本頁保留。</p>':''}
 ${result.unlocked?`<div class="reward">${model(prize)}<span>NEW CAR<br><b>GT-R R35</b></span></div>
 <button class="primary" id="drivePrize">USE GT-R R35</button>`:''}
 <button class="${result.unlocked?'secondary':'primary'}" id="again">RACE AGAIN</button><button class="secondary" id="exit">GARAGE</button>`)
 if(result.unlocked)$('drivePrize').onclick=()=>{id=prize;onMenu();menu()}
 $('again').onclick=start;$('exit').onclick=menu
}
el.start.onclick=start
async function start(){
 if(state==='loading')return
 if(state==='pause')music.stop()
 refreshWins();[id,opp]=carPair(id,opp)
 state='loading';el.dialog.close();music.race();el.loading.hidden=false;audio.init();audio.cue(480,.17);clear();vibrate(15)
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
 try{
  if(!world)world=(await import('./world.js')).createWorld(el.world)
  r=raceState(id,opp,track)
  r.lighting=lightingMode
  r.nightRun=nightMode()
  const images=!r.route.data.sections?japanArt():r.route.data.city?
   (r.nightRun?[loadSkyline()]:[]):lightingMode==='night'?[loadValley()]:[]
  if(r.route.data.city||r.route.data.sections?.some(p=>p.area==='town'))images.push(malaysiaArt())
  await Promise.all(images.map(image=>image.decode?.().catch(()=>{})))
  el.world.hidden=false
  el.menu.hidden=true
  world.prepare(r);world.draw(r,0)
 }catch(e){
  console.error(e);el.loading.hidden=true;menu();dialog('Race unavailable','<p>賽道未能載入，請重新整理再試。</p><button class="primary" id="refresh">RELOAD</button>');$('refresh').onclick=()=>location.reload();return
 }
 el.menu.hidden=el.how.hidden=el.inspect.hidden=el.music.hidden=el.loading.hidden=true;el.hud.hidden=el.world.hidden=el.hold.hidden=false
 sector=-1
 for(const tick of el.line.querySelectorAll('.split'))tick.remove()
 const sections=r.route.data.sections
 el.fieldSize.textContent='/ '+r.field.length
 el.line.classList.toggle('pack',r.field.length===4)
 markers.forEach((dot,i)=>{dot.hidden=!r.rivals[i]})
 el.progress.classList.toggle('enduro',sections?.length>1)
 if(sections?.length>1)for(const part of sections.slice(1)){
  const tick=document.createElement('span')
  tick.className='split';tick.style.left=100*part.start/r.route.length+'%'
  el.line.insertBefore(tick,el.aiDot)
 }
 el.courseTitle.textContent=r.route.data.name;state='ride';accum=0;countdown=3;call='';last=performance.now();lastHint=null;meterValue=-1
 updateHud();if(document.hidden)pause();else raf=requestAnimationFrame(frame)
}
let lastHint='',meterValue=-1,hudClock=0
function updateHud(){
 const p=r.p,n=r.route.length,turn=r.route.turns[r.turn]
 const parts=r.route.data.sections
 if(parts?.length>1){
  let i=0
  while(i+1<parts.length&&p.s>=parts[i+1].start)i++
  if(i!==sector){
   sector=i;el.courseTitle.textContent=parts[i].name+'  '+(i+1)+'/'+parts.length
  }
 }
 el.rank.textContent=position(r);el.timer.textContent=clock(r.elapsed)
 el.distance.textContent=((n-Math.min(n,p.s))/1000).toFixed(2)+' KM'
 el.velocity.textContent=Math.round(p.v*3.6);el.gear.textContent=p.gear
 const self=Math.min(100,100*p.s/n)+'%'
 el.fill.style.width=self;el.myDot.style.left=self;r.rivals.forEach((car,i)=>{markers[i].style.left=Math.min(100,100*car.s/n)+'%'})
 let t=countdown>0?Math.ceil(countdown):countdown>-.72?'GO!':''
 if(t!==call){call=t;el.call.textContent=t;if(t)audio.cue(t==='GO!'?1024:525,t==='GO!'?.52:.24)}
 let hint=''
 if(turn&&turn.start-p.s<Math.max(48,p.v*2.35)&&countdown<=0){
  const v=turn.start-p.s,label=v>4?5*Math.ceil(v/5)+' m':Math.abs(turn.degrees)>125?'HAIRPIN':'TURN'
  hint='<svg viewBox="0 0 24 24" style="transform:scaleX('+(turn.degrees<0?-1:1)+')"><path d="M5 21v-6q0-7 7-7h9m-6-6 6 6-6 6"/></svg>'+label
 }
 if(!turn&&n-p.s<105)hint='FINISH'
 if(hint!==lastHint){lastHint=hint;el.warning.innerHTML=hint}
 const controls=r.controls
 el.brake.classList.toggle('stopped',controls.stopped)
 el.driftTag.textContent=p.spin?'SPIN':Math.abs(p.slip)>.51?'COUNTER':controls.stopped?'STOPPED':controls.readyUntil?'TURN TO DRIFT':
  r.comboTime>0?'DRIFT  '+Math.floor(r.driftChain)+' m':p.drift>.48?'DRIFT':''
 el.flash.style.opacity=r.collision*3
 if(Math.abs(meterValue-p.rpm)>42){meterValue=p.rpm;tach(el.meter,p.rpm)}
}
function frame(now){
 if(state!=='ride')return
 const elapsed=clamp((now-last)/1000,0,.13);last=now
 const delta=1/100,prevHits=r.hits
 accum+=elapsed
 while(accum>=delta){
  countdown-=delta
  if(countdown<=0)step(r,delta,now)
  accum-=delta
 }
 if(r.hits>prevHits)vibrate(42)
 hudClock+=elapsed
 if(hudClock>=1/45||r.done){updateHud();audio.motor(r.p);hudClock=0}
 if(countdown<=0)world.draw(r,elapsed)
 if(r.done)finish()
 else raf=requestAnimationFrame(frame)
}

// Optional close-up inspection of the same mesh used on the mountain.
async function inspectCar(i){
 if(state!=='menu')return
 state='loading';music.stop();el.loading.hidden=false
 try{
  const [modelView,raceView]=await Promise.all([import('./showroom.js'),import('./world.js')])
  if(!world)world=raceView.createWorld(el.world)
  state='studio';el.menu.hidden=el.tools.hidden=true;el.world.hidden=false
  modelView.showroom(world.renderer,i,pick=>{
   if(pick!==null){
    if(pick===opp)opp=id
    id=pick;onMenu()
   }
   if(garageLink()!==null)history.replaceState(null,'',location.pathname+location.search)
   state='menu';el.tools.hidden=el.menu.hidden=false;el.world.hidden=true
   el.inspect.focus({preventScroll:true})
   if(pick!==null)music.play()
  },nightMode())
 }catch(err){
  console.error(err);el.studio.hidden=true;el.tools.hidden=false;menu()
  dialog('3D garage','<p>暫時未能載入車房，請重新整理再試。</p>')
 }finally{el.loading.hidden=true}
}
el.inspect.onclick=()=>inspectCar(id)
if(garageLink()!==null)inspectCar(garageLink())
