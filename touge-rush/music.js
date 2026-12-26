// Keep the existing IndexedDB slot IDs so previously imported songs still play.
const slots=[
 {id:'t012DteeQCI',title:'Outsoar the Rainbow',artist:'m.o.v.e'},
 {id:'aPI7ZeOGckQ',title:'The Top',artist:'Ken Blast'},
 {id:'3ZwxbfM2pes',title:'Max Power',artist:'Dr. Love feat. D-Essex'}
]
const originals=['Ridgeline','Switchback','Afterburn'].map(title=>{
 const id=title.toLowerCase()
 return {title,id,src:new URL('./'+id+'.mp3',import.meta.url).href}
})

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
 const player=new Audio(),files=new Map(),failed=new Set()
 let current=null,localUrl=null,wanted=false,paused=false,manual=false,blocked=false,version=0
 let bag=[],history=[],cursor=-1,lastId=null
 const loaded=fileStore(store=>store.getAll()).then(rows=>{
  for(const row of rows)if(row.file?.size)files.set(row.id,row.file)
  // A quick start can beat IndexedDB. Fold local songs into the current round.
  if(wanted){
   bag.push(...songs().filter(s=>s.file))
   if(!current&&bag.length)advance(1)
  }
  label()
 }).catch(()=>{})
 function songs(){
  const list=[...originals]
  for(const [id,file] of files){
   const title=slots.find(song=>song.id===id)?.title||file.name.replace(/\.[^.]+$/,'')
   list.push({id,file,title})
  }
  return list.filter(s=>!failed.has(s.id))
 }
 // Draw each song once per shuffle, including at the boundary between races.
 function draw(){
  if(!bag.length)bag=songs()
  if(!bag.length)return null
  const pool=bag.length>1?bag.filter(s=>s.id!==lastId):bag
  const song=pool[Math.floor(Math.random()*pool.length)]
  bag.splice(bag.indexOf(song),1)
  return song
 }
 function label(){
  const name=current?.title||'No audio'
  el.music.classList.toggle('assigned',enabled)
  el.musicTag.textContent=enabled?(current?'♫  '+name.toUpperCase():'♫  SHUFFLE'):'AUTO THROTTLE'
  el.miniPlayer.hidden=!enabled
  el.songName.textContent=name
  el.songName.title=name
  const playing=!manual&&!blocked&&!!current
  el.playSong.setAttribute('aria-label',playing?'Pause music':'Play music')
  el.playSong.querySelector('path').setAttribute('d',playing?'M8 5v14m8-14v14':'M6 4v16l13-8Z')
  el.playSong.classList.toggle('playing',playing)
 }
 function silence(){
  version++
  player.pause()
 }
 function unload(){
  silence()
  player.removeAttribute('src');player.load()
  if(localUrl)URL.revokeObjectURL(localUrl)
  localUrl=current=null
 }
 function stop(){
  wanted=paused=manual=blocked=false
  if(current)unload()
  if(failed.size){failed.clear();bag=[]}
  label()
 }
 function startAudio(){
  if(!current||!wanted||manual||paused||document.hidden||!audible)return
  const token=++version
  blocked=false;label()
  player.volume=volume/100
  player.play().catch(error=>{
   if(token!==version)return
   if(error.name==='NotAllowedError'||error.name==='AbortError'){
    blocked=true;label()
    return
   }
   // Keep unreadable files on disk, but skip them for this session.
   failed.add(current.id)
   history=history.filter(s=>!failed.has(s.id))
   cursor=history.length-1
   bag=bag.filter(s=>!failed.has(s.id))
   advance(1)
  })
 }
 function advance(dir){
  if(!wanted)return
  if(cursor+dir<0||cursor+dir>=history.length){
   const song=draw()
   if(!song){unload();label();return}
   if(dir<0){history.unshift(song);cursor++}
   else history.push(song)
  }
  cursor+=dir
  if(history.length>80){
   if(dir>0){history.shift();cursor--}
   else history.pop()
  }
  if(current)unload()
  current=history[cursor]
  lastId=current.id
  blocked=false
  player.src=current.src||(localUrl=URL.createObjectURL(current.file))
  label();startAudio()
 }
 function play(){
  if(!enabled)return
  if(current){startAudio();return}
  wanted=true
  advance(1)
 }
 function pause(){paused=true;silence()}
 function resume(){paused=false;startAudio()}
 function retry(e){
  if(blocked&&!el.miniPlayer.contains(e.target))startAudio()
 }
 addEventListener('pointerdown',retry)
 addEventListener('keydown',retry)
 player.onended=()=>advance(1)
 el.prevSong.onclick=()=>advance(-1)
 el.nextSong.onclick=()=>advance(1)
 el.playSong.onclick=()=>{
  if(!current){failed.clear();play();return}
  manual=!(manual||blocked)
  if(manual)silence()
  else startAudio()
  label()
 }
 // Touching a music button must not capture the space-bar brake.
 el.miniPlayer.onpointerdown=e=>e.preventDefault()
 label()
 async function settings(){
  stop()
  dialog('Soundtrack',`<div class="soundLevel">
   <button id="enableMusic" aria-pressed="${enabled}">MUSIC ${enabled?'ON':'OFF'}</button>
   <input aria-label="Music volume" id="musicLevel" type="range" min="0" max="100" value="${volume}">
   <output for="musicLevel">${volume}%</output>
  </div>
  <section class="song originals"><div><small>SHUFFLE · ALL COURSES</small>
   <b>${originals.map(s=>s.title).join(' · ')}</b></div></section>
  ${slots.map((s,i)=>`<section class="song">
   <div><small>${s.artist}</small><b>${s.title}</b></div>
   <div class="sources"><button data-file="${i}">+ AUDIO</button>
   <input type="file" accept="audio/*" aria-label="${s.title}" hidden>
   <button data-clear="${i}" hidden>Remove</button></div>
  </section>`).join('')}
  <div class="sources"><button id="moreSongs">+ ADD SONGS</button>
  <input type="file" accept="audio/*" aria-label="Add other songs" multiple hidden></div>
  <p id="musicInfo" role="status">所有賽道都會隨機播放原創配樂同你加入嘅音檔。撳 + AUDIO 加入對應歌曲，其他歌可以用 + ADD SONGS。音檔只儲存喺本機。</p>`)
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
  async function setFile(id,file){
   if(file&&(!file.size||(file.type&&!player.canPlayType(file.type)))){
    info.textContent='請揀呢部機支援嘅音檔，例如 MP3。'
    return
   }
   if(file)files.set(id,file)
   else files.delete(id)
   failed.delete(id)
   // Release previous File references and rebuild the shuffle on the next play.
   bag=[];history=[];cursor=-1
   try{
    await fileStore(store=>file?store.put({id,file},id):store.delete(id))
    info.textContent=file?'已儲存到本機 · '+file.name:'已從播放清單移除。'
   }catch{
    info.textContent='未能儲存設定。今次改動只會喺本頁生效。'
   }
  }
  const more=panel.querySelector('#moreSongs'),picker=more.nextElementSibling
  function localList(){
   if(!more.isConnected)return
   panel.querySelectorAll('.localSong').forEach(e=>e.remove())
   for(const [id,file] of files){
    if(!id.startsWith('local:'))continue
    const row=document.createElement('section')
    row.className='song localSong'
    row.innerHTML='<b></b><div class="sources"><button data-clear>Remove</button></div>'
    row.firstChild.textContent=file.name
    row.querySelector('button').onclick=async()=>{await setFile(id,null);localList()}
    more.parentElement.before(row)
   }
  }
  loaded.then(localList)
  more.onclick=()=>picker.click()
  picker.onchange=async()=>{
   const items=Array.from(picker.files)
   picker.value='';more.disabled=true
   await loaded
   for(const file of items)await setFile('local:'+file.name,file)
   localList();more.disabled=false
  }
  for(const button of panel.querySelectorAll('[data-file]')){
   const song=slots[button.dataset.file],input=button.nextElementSibling,remove=input.nextElementSibling
   function show(){
    const file=files.get(song.id)
    button.textContent=file?'✓ LOCAL':'+ AUDIO';remove.hidden=!file
    button.title=file?.name||'Choose audio'
   }
   loaded.then(show)
   button.onclick=()=>input.click()
   async function change(file){
    button.disabled=remove.disabled=true
    await loaded
    await setFile(song.id,file)
    button.disabled=remove.disabled=false;show()
   }
   input.onchange=()=>{
    const file=input.files[0];input.value=''
    if(file)change(file)
   }
   remove.onclick=()=>change(null)
  }
 }
 el.music.onclick=settings
 return {play,race:play,stop,pause,resume,
  sound(on){audible=on;if(on)startAudio();else silence()}
 }
}
