import {layouts} from './layouts.js'
import {teams} from './grid.js'
import {setTrack,point,circuit,LEN,clamp} from './track.js'
const $=id=>document.getElementById(id)
export const preferences={driver:teams[0].drivers[0],track:0,laps:3}
const km=n=>(n/1000).toFixed(3)+' km'
const detail=t=>km(t.length)+'  ·  '+t.corners.length+' turns'
const coords=new Map()
function transform(t){
 if(coords.has(t))return coords.get(t)
 const x=t.points.map(p=>p[0]),z=t.points.map(p=>p[1])
 const dx=Math.max(...x)-Math.min(...x),dz=Math.max(...z)-Math.min(...z)
 const mx=Math.min(...x)+dx/2,mz=Math.min(...z)+dz/2
 const k=Math.min(416/Math.max(dx,dz),192/Math.min(dx,dz))
 const convert=dx>dz?(x,z)=>[231+k*(x-mx),119+k*(z-mz)]:(x,z)=>[231+k*(z-mz),119-k*(x-mx)]
 coords.set(t,convert);return convert
}
export function mapXY(s){
 let {x,z}=point(s)
 return transform(circuit)(x,z)
}
function outline(c,t){
 const g=c.getContext('2d'),xy=transform(t)
 g.scale(c.width/462,c.height/238);g.lineCap='round';g.lineJoin='round'
 g.beginPath()
 for(const p of t.points)g.lineTo(...xy(...p))
 g.closePath();g.lineWidth=11;g.strokeStyle='#f6f8ff';g.stroke()
}
// The team picker shares one side profile for all constructor swatches.
// These are simple SVG fills, so opening the menu costs no image requests.
function silhouette(t){
 const top=['#f7f6f0','#1d2030','#16171e','#224fba','#01917e','#ff9acb','#ed1d31','#fdfcfb','#1a3fa5','#17171b','#f3f4f5'][t.id]
 const tyre=x=>'<g transform="translate('+x+' 32)"><circle r="13" fill="#080a0d" stroke="#718094" stroke-width=".9"/><circle r="10" fill="none" stroke="#e5444c" stroke-width="1.25"/><circle r="7" fill="#242b3b" stroke="#667083" stroke-width="1.3"/><circle r="2" fill="#b5bed1"/></g>'
 return '<svg class="mini" aria-hidden="true" viewBox="0 0 176 48">'+
  '<ellipse cx="88" cy="43" rx="84" ry="3.7" fill="#02050d"/>'+
  '<path fill="#121620" d="M3 36h25l9-6 102-2 31 4v9H50L33 38 5 43Z"/>'+
  '<path fill="var(--paint)" d="M6 36 62 21l28-1 6-13 35 16 28 6-3 6-48 4H65L54 26 7 39Z"/>'+
  '<path fill="'+top+'" d="M83 24 94 7h15l27 17-24 6Z"/>'+
  '<path fill="var(--paint)" d="M5 34h16l-2 7H4Zm148-19 17-4 1 17h-9zM61 22h54l-10 13-34 3z"/>'+
  '<path fill="var(--trim)" d="M64 26 145 24l-31 5-29 1-15 7zM151 11h20v5h-17zM4 35h15v3H4z"/>'+
  '<path fill="none" stroke-width="2.7" stroke="#202637" d="m66 22 5-6h13l7 6"/>'+
  '<path fill="none" stroke="#eef7ff" stroke-opacity=".68" stroke-width="1.5" d="M8 36 61 22h28l7-14h12l22 13M74 39h48"/>'+
  '<path fill="#141723" d="M95 9h5v5h-5zm-22 15h8l-3 5-5-1z"/>'+tyre(34)+tyre(142)+'</svg>'
}
function car(){
 const d=preferences.driver,t=teams[d.team]
 document.documentElement.style.setProperty('--accent',t.light)
 $('first').textContent=d.first;$('last').textContent=d.last
 $('last').classList.toggle('accented',/[\u0300-\u036f]/.test(d.last.normalize('NFD')))
 $('last').style.setProperty('--name-size',Math.min(13.7,104/d.last.length))
 $('number').textContent=d.number
 $('selectedTeam').textContent=t.title
 $('selectedDriver').textContent=d.first+' '+d.last
 $('selectedDriver').style.fontSize=(d.first.length+d.last.length>14?'.83em':'')
 $('teamName').textContent=t.id===0?'Scuderia Ferrari':t.title
 $('chassis').textContent=t.model
 $('power').textContent=t.engine+' V6'
 $('rev').title=t.engine+' V6 · '+t.model
 const img=$('hero'),url='./assets/'+t.key+'.webp?v=26'
 img.alt=t.title+' '+t.model
 if(img.dataset.car===t.key&&(!img.complete||img.naturalWidth))return
 img.dataset.car=t.key
 img.classList.remove('arrive')
 // The first request can finish before the module runs. Check that result too.
 let retries=0
 const retry=()=>{
  if(img.dataset.car!==t.key)return
  if(retries>=2){
   img.style.opacity='1'
   return
  }
  const attempt=++retries
  setTimeout(()=>{
   if(img.onerror!==retry||img.naturalWidth)return
   img.src=url+(url.includes('?')?'&':'?')+'retry='+attempt
  },attempt*350)
 }
 img.onerror=retry
 img.onload=()=>{img.style.opacity='';img.classList.add('arrive')}
 if(img.getAttribute('src')!==url){
  img.style.opacity='0';img.src=url
 }else if(img.complete&&!img.naturalWidth)retry()
}
function lapCount(n){
 const value=preferences.laps=clamp(Math.round(Number(n))||1,1,30)
 $('lapsValue').value=value
 $('minus').disabled=value===1;$('plus').disabled=value===30
 $('lapCount').textContent='/'+value;$('total').textContent=km(value*LEN)
}
export function setup(refresh){
 const dialog=$('choices'),list=$('list')
 function location(i){
  setTrack(i);preferences.track=i
  $('home').dataset.track=circuit.id
  $('flag').className='flag '+circuit.flag
  $('country').textContent=circuit.country
  $('trackTitle').textContent=circuit.title;$('details').textContent=detail(circuit)
  $('finishTrack').textContent=circuit.title.toUpperCase()
  lapCount(preferences.laps);refresh()
 }
 function choose(type){
  const t=teams[preferences.driver.team]
  $('which').textContent={team:'2026 teams',track:'Select circuit',driver:t.title+' drivers'}[type]
  list.replaceChildren();list.dataset.type=type
  const items=type==='team'?teams:type==='driver'?t.drivers:layouts
  const active=type==='team'?t:type==='driver'?preferences.driver:circuit
  items.forEach((item,i)=>{
   const btn=document.createElement('button'),selected=item===active
   btn.setAttribute('aria-pressed',selected)
   btn.className=type+'-choice'
   btn.style.setProperty('--light',item.light||(type==='driver'?t.light:'#ff434e'))
   if(type==='team'){
    btn.style.setProperty('--paint','#'+item.color.toString(16).padStart(6,'0'))
    btn.style.setProperty('--trim','#'+item.trim.toString(16).padStart(6,'0'))
    btn.innerHTML=silhouette(item)+'<span>'+item.title+'<small>'+item.model+' · '+item.engine+'</small></span>'
   }
   if(type==='driver')btn.innerHTML='<em>'+item.number+'</em><span>'+item.first+' '+item.last+'<small>'+item.country+' · '+t.model+'</small></span>'
   if(type==='track'){
    btn.innerHTML='<i class="flag '+item.flag+'"></i><span>'+item.title+'<small>'+item.country+' · '+detail(item)+'</small></span><canvas width="346" height="178"></canvas>'
    outline(btn.lastChild,item)
   }
   if(selected)btn.insertAdjacentHTML('beforeend','<svg><use href="#checkIcon"/></svg>')
   btn.onclick=()=>{
    if(type==='track')location(i)
    else{
     if(type==='team'&&!selected)preferences.driver=item.drivers[0]
     if(type==='driver')preferences.driver=item
     car()
    }
    dialog.close()
   }
   list.append(btn)
  })
  dialog.showModal();dialog.scrollTop=0
  list.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  list.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest'})
 }
 for(const type of ['team','driver','track'])$(type+'Pick').onclick=()=>choose(type)
 $('closeChoices').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog){
   const b=dialog.getBoundingClientRect()
   if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
 }}
 $('minus').onclick=()=>lapCount(preferences.laps-1)
 $('plus').onclick=()=>lapCount(preferences.laps+1)
 $('lapsValue').onchange=e=>lapCount(e.target.value)
 $('lapsValue').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
 car();location(0)
}
