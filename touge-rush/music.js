import {layouts} from './race.js'

// Match the whole course, never the individual sector currently on screen.
const longest=layouts.reduce((a,b)=>a.length>b.length?a:b)
const songs=[
 {id:'t012DteeQCI',title:'Outsoar the Rainbow',artist:'m.o.v.e',rule:longest.data.name},
 {id:'aPI7ZeOGckQ',title:'The Top',artist:'Ken Blast',rule:'RX-7 FD / FC'},
 {id:'3ZwxbfM2pes',title:'Max Power',artist:'Dr. Love feat. D-Essex',rule:'Yuki Ridge'}
]
export function musicFor(track,car){
 const route=layouts[track]
 if(route.data.ice)return songs[2]
 if(route===longest)return songs[0]
 return car===1||car===2?songs[1]:null
}

// Local files stay on the device. Use blobs in IndexedDB instead of data URLs.
function openFiles(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('tougeRush.music',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('songs')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
  req.onblocked=()=>reject(new Error('Music storage busy'))
 })
}
async function fileStore(fn){
 const db=await openFiles()
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('songs','readwrite')
   const request=fn(tx.objectStore('songs'))
   tx.oncomplete=()=>resolve(request.result)
   tx.onabort=()=>reject(tx.error)
  })
 }finally{db.close()}
}
let api
function youtube(){
 if(window.YT?.Player)return Promise.resolve(window.YT)
 if(!api)api=new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  const timer=setTimeout(reject,11000)
  window.onYouTubeIframeAPIReady=()=>{clearTimeout(timer);resolve(window.YT)}
  tag.onerror=()=>{clearTimeout(timer);tag.remove();reject()}
  tag.src='https://www.youtube.com/iframe_api'
  document.head.appendChild(tag)
 }).catch(e=>{api=null;throw e})
 return api
}
const fileKey='tougeRush.music.'
function setting(name,fallback){
 try{return localStorage.getItem(fileKey+name)??fallback}catch{return fallback}
}
function save(name,value){
 try{localStorage.setItem(fileKey+name,value)}catch{}
}
export function soundtrack(el,dialog,resize){
 let enabled=setting('enabled','on')!=='off',volume=Number(setting('volume','45')),audible=true
 if(!Number.isFinite(volume)||volume<0||volume>100)volume=45
 let selection=null,current=null,paused=false,player,ready=false,local,url,wait,notice,buffering,pending,version=0
 const files=new Map()
 const loaded=fileStore(store=>store.getAll()).then(rows=>{
  for(const row of rows)files.set(row.id,row.file)
 }).catch(()=>{})
 function label(){
  const name=enabled&&selection?selection.title:''
  el.music.title=name||'Soundtrack'
  el.music.setAttribute('aria-label','Soundtrack'+(name?' · '+name:''))
  el.music.classList.toggle('assigned',!!name)
  el.musicTag.textContent=name?'♫  '+name.toUpperCase():'MANUAL THROTTLE'
 }
 function select(track,car){
  const song=musicFor(track,car)
  if(current&&current!==song)stop()
  selection=song;label()
 }
 function dock(show){
  el.radio.hidden=!show
  document.body.classList.toggle('streaming',show)
  resize()
 }
 function stop(){
  ++version;current=null;ready=false;paused=false
  clearTimeout(wait);clearTimeout(buffering)
  clearTimeout(notice);el.notice.hidden=true;pending=null
  if(player){try{player.destroy()}catch{}player=null}
  el.video.replaceChildren()
  if(local){local.pause();local.removeAttribute('src');local.load();local=null}
  if(url){URL.revokeObjectURL(url);url=null}
  if(!el.radio.hidden)dock(false)
 }
 function message(text){
  if(!el.loading.hidden){pending=text;return}
  clearTimeout(notice)
  el.notice.textContent=text;el.notice.hidden=false
  notice=setTimeout(()=>{el.notice.hidden=true},4300)
 }
 function level(){
  if(local){local.volume=volume/100;local.muted=!audible}
  if(ready){
   player.setVolume(volume)
   if(audible)player.unMute()
   else player.mute()
  }
 }
 function pause(){
  paused=true
  clearTimeout(buffering)
  local?.pause()
  if(ready)player.pauseVideo()
 }
 // The iframe can be ready while its media is still buffering.
 function watchPlayback(){
  clearTimeout(buffering)
  buffering=setTimeout(()=>{
   if(!ready||paused||document.hidden||player.getPlayerState?.()===1)return
   message('音樂未開始，試撳 YouTube 播放鍵，或返車房用 ♫ 加入本機音檔。')
  },12000)
 }
 function resume(){
  paused=false
  if(document.hidden||!current)return
  const token=version
  if(local)local.play().catch(()=>{if(token===version&&!paused){stop();message('音檔未能播放，請喺 ♫ 重新揀歌。')}})
  if(ready){watchPlayback();player.playVideo()}
 }
 async function play(){
  if(!selection||!enabled||!audible){stop();return}
  if(current===selection){resume();return}
  stop()
  const song=current=selection,token=version
  const fail=()=>{
   if(token!==version)return
   stop()
   message('YouTube 未能播放，可喺 ♫ 加入本機音檔。')
  }
  await loaded
  if(token!==version)return
  const file=files.get(song.id)
  if(file){
   url=URL.createObjectURL(file);local=new Audio(url);local.loop=true;level()
   if(!paused)resume()
   return
  }
  if(navigator.onLine===false){fail();return}
  el.radioSong.textContent=song.title
  el.radioArtist.textContent=song.artist
  el.video.textContent='YouTube…'
  dock(true)
  try{
   const YT=await youtube()
   if(token!==version)return
   const target=document.createElement('div')
   el.video.replaceChildren(target)
   wait=setTimeout(fail,15000)
   const tap=()=>{
    if(token!==version||paused)return
    clearTimeout(buffering)
    message('撳 YouTube 播放鍵開始音樂。')
   }
   player=new YT.Player(target,{
    width:'100%',height:'100%',videoId:song.id,
    playerVars:{origin:location.origin,playsinline:1,rel:0,loop:1,playlist:song.id},
    events:{
     onReady:()=>{
      if(token!==version)return
      clearTimeout(wait);ready=true;level()
      if(!paused)resume()
     },
     onStateChange:e=>{
      if(token!==version)return
      if(e.data===1){
       clearTimeout(buffering);pending=null;el.notice.hidden=true
       if(paused||document.hidden)e.target.pauseVideo()
      }else if(e.data===3&&!paused)watchPlayback()
      else if(e.data===2)clearTimeout(buffering)
     },
     onError:fail,onAutoplayBlocked:tap
    }
   })
  }catch{fail()}
 }
 async function settings(){
  stop()
  dialog('Soundtrack',`<div class="soundLevel">
   <button id="enableMusic" aria-pressed="${enabled}">MUSIC ${enabled?'ON':'OFF'}</button>
   <input aria-label="Music volume" id="musicLevel" type="range" min="0" max="100" value="${volume}">
   <output for="musicLevel">${volume}%</output>
  </div>
  ${songs.map((s,i)=>`<section class="song ${selection===s?'chosen':''}">
   <div><small>${s.rule}${selection===s?' · SELECTED':''}</small>
   <b>${s.title}</b><a href="https://www.youtube.com/watch?v=${s.id}" target="_blank" rel="noopener noreferrer">${s.artist} ↗</a></div>
   <div class="sources"><button data-file="${i}">+ AUDIO</button>
   <input type="file" accept="audio/*" aria-label="${s.title}" hidden>
   <button data-clear="${i}" hidden>Use YouTube</button></div>
  </section>`).join('')}
  <p id="musicInfo" role="status">賽道選曲優先。網上版會顯示 YouTube 播放器。用 + AUDIO 加入自己嘅音檔，就可以全畫面跑山，音檔只會儲存喺本機。</p>`)
  const panel=el.content
  const toggle=panel.querySelector('#enableMusic'),info=panel.querySelector('#musicInfo')
  toggle.onclick=()=>{
   enabled=!enabled;save('enabled',enabled?'on':'off')
   toggle.textContent=enabled?'MUSIC ON':'MUSIC OFF'
   toggle.setAttribute('aria-pressed',enabled);label()
  }
  panel.querySelector('input[type=range]').oninput=e=>{
   volume=Number(e.target.value)
   panel.querySelector('output').value=volume+'%'
   save('volume',volume)
  }
  for(const button of panel.querySelectorAll('[data-file]')){
   const song=songs[button.dataset.file],input=button.nextElementSibling,remove=input.nextElementSibling
   function show(){
    const file=files.get(song.id)
    button.textContent=file?'✓ LOCAL':'+ AUDIO';remove.hidden=!file
    button.title=file?.name||'Choose audio'
   }
   loaded.then(show)
   button.onclick=()=>input.click()
   async function setFile(file){
    button.disabled=remove.disabled=true
    await loaded
    if(file)files.set(song.id,file)
    else files.delete(song.id)
    try{
     await fileStore(store=>file?store.put({id:song.id,file},song.id):store.delete(song.id))
     info.textContent=file?'已儲存到本機 · '+file.name:'已改用 YouTube · '+song.title
    }catch{
     info.textContent='未能儲存設定。今次改動只會喺本頁生效。'
    }
    button.disabled=remove.disabled=false;show()
   }
   input.onchange=()=>{
    const file=input.files[0];input.value=''
    if(!file)return
    if(!file.size||(file.type&&!new Audio().canPlayType(file.type))){info.textContent='請揀呢部機支援嘅音檔，例如 MP3。';return}
    setFile(file)
   }
   remove.onclick=()=>setFile(null)
  }
 }
 el.endMusic.onclick=stop
 el.music.onclick=settings
 return {play,select,stop,pause,resume,
  loaded(){if(pending){message(pending);pending=null}},
  sound(on){audible=on;level()}
 }
}
