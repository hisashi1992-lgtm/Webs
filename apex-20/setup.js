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
function car(){
 const d=preferences.driver,t=teams[d.team]
 document.documentElement.style.setProperty('--accent',t.light)
 $('first').textContent=d.first;$('last').textContent=d.last
 $('last').style.setProperty('--name-size',Math.min(13.7,99/d.last.length))
 $('number').textContent=d.number
 $('selectedTeam').textContent=t.title
 $('selectedDriver').textContent=d.first+' '+d.last
 $('selectedDriver').style.fontSize=(d.first.length+d.last.length>14?'.83em':'')
 $('teamName').textContent=t.id===0?'Scuderia Ferrari':t.title
 $('chassis').textContent=t.model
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
  $('flag').className='flag '+circuit.flag
  $('country').textContent=circuit.country
  $('trackTitle').textContent=circuit.title;$('details').textContent=detail(circuit)
  $('finishTrack').textContent=circuit.title.toUpperCase()
  lapCount(preferences.laps);refresh()
 }
 function choose(type){
  const t=teams[preferences.driver.team]
  $('which').textContent={team:'2026 teams',track:'Select circuit',driver:t.title+' drivers'}[type]
  list.replaceChildren()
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
    btn.innerHTML='<i></i><span>'+item.title+'<small>'+item.model+' · '+item.engine+'</small></span>'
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
