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
const original=new URL('./ridgeline.mp3',import.meta.url).href
const fileKey='tougeRush.music.'
function setting(name,fallback){
 try{return localStorage.getItem(fileKey+name)??fallback}catch{return fallback}
}
function save(name,value){
 try{localStorage.setItem(fileKey+name,value)}catch{}
}
export function soundtrack(el,dialog){
 let enabled=setting('enabled','on')!=='off',volume=Number(setting('volume','45')),audible=true
 if(!Number.isFinite(volume)||volume<0||volume>100)volume=45
 let selection=null,source=null,localUrl=null,paused=false,wanted=false,version=0
 const files=new Map(),player=new Audio()
 player.loop=true
 const loaded=fileStore(store=>store.getAll()).then(rows=>{
  for(const row of rows)files.set(row.id,row.file)
  label()
  if(wanted&&files.has(selection?.id))play()
 }).catch(()=>{})
 function label(){
  const name=files.has(selection?.id)?selection.title:'Ridgeline'
  el.music.title=enabled?name:'Soundtrack'
  el.music.setAttribute('aria-label',enabled?'Soundtrack · '+name:'Soundtrack')
  el.music.classList.toggle('assigned',enabled)
  el.musicTag.textContent=enabled?'♫  '+name.toUpperCase():'AUTO THROTTLE'
 }
 function select(track,car){
  const song=musicFor(track,car)
  if(selection!==song)stop()
  selection=song;label()
 }
 function unload(){
  version++
  player.pause();player.removeAttribute('src');player.load()
  if(localUrl)URL.revokeObjectURL(localUrl)
  localUrl=source=null
 }
 function stop(){
  wanted=paused=false
  if(source)unload()
 }
 function pause(){paused=true;player.pause()}
 function startAudio(){
  if(!wanted||paused||document.hidden||!audible)return
  const token=++version
  player.volume=volume/100
  player.play().catch(error=>{
   if(token!==version||paused||!audible)return
   // Keep the slot on disk even when this browser cannot decode the file.
   if(localUrl&&error.name!=='NotAllowedError'){
    files.delete(selection.id);label();play()
   }
  })
 }
 function resume(){paused=false;startAudio()}
 function play(){
  if(!enabled){stop();return}
  const next=files.get(selection?.id)||original
  if(source!==next){
   if(source)unload()
   source=next
   player.src=next===original?original:(localUrl=URL.createObjectURL(next))
  }
  wanted=true
  startAudio()
 }
 // A new gesture after a browser autoplay block retries the same audio element.
 function retry(){if(wanted&&player.paused)startAudio()}
 addEventListener('pointerdown',retry)
 addEventListener('keydown',retry)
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
   <button data-clear="${i}" hidden>Use default</button></div>
  </section>`).join('')}
  <p id="musicInfo" role="status">預設自動播放原創配樂 Ridgeline。撳 + AUDIO 加入自己嘅音檔，揀到對應賽道或車款就會自動播。賽道優先，音檔只儲存喺本機。</p>`)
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
     info.textContent=file?'已儲存到本機 · '+file.name:'已改用 Ridgeline · '+song.title
    }catch{
     info.textContent='未能儲存設定。今次改動只會喺本頁生效。'
    }
    button.disabled=remove.disabled=false;show();label()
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
 el.music.onclick=settings
 return {play,select,stop,pause,resume,
  sound(on){audible=on;if(on)startAudio();else player.pause()}
 }
}
