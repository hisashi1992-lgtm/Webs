import {teams,drivers} from './grid.js'
import {circuit} from './track.js'
import * as T from 'three/src/Three.js'
export function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296}
let rnd,images
const image=src=>new Promise((res,err)=>{let img=new Image();img.onload=()=>res(img);img.onerror=err;img.src='./assets/'+src})
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function mat(map,alpha=false){
 let tex=null
 if(map){
  tex=new T.CanvasTexture(map);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
 }
 return new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,vertexColors:true,transparent:alpha,depthWrite:!alpha,alphaTest:alpha?.02:0,forceSinglePass:true})
}
function road(img){
 const g=canvas(1024,1024)
 for(let y=0;y<2;y++)for(let x=0;x<2;x++)g.drawImage(img,x*512,y*512,512,512)
 let grad=g.createLinearGradient(0,0,1024,0)
 for(const [s,a] of [[0,.4],[.12,.1],[.33,.16],[.42,.3],[.45,.17],[.54,.19],[.59,.32],[.72,.13],[.9,.08],[1,.4]])grad.addColorStop(s,'rgba(22,18,36,'+a+')')
 g.fillStyle=grad;g.fillRect(0,0,1024,1024)
 for(let i=0;i<360;i++){
  g.fillStyle='rgba(26,22,28,'+rnd()*.075+')';g.fillRect(rnd()*1024,0,rnd()*9+1,1024)
 }
 for(let i=0;i<3500;i++){
  g.fillStyle=rnd()>.5?'#19162140':'#f4cebd24';g.fillRect(rnd()*1024,rnd()*1024,rnd()*2,rnd()*10)
 }
 g.fillStyle='#0b10203a';g.fillRect(0,0,1024,1024)
 return g.canvas
}
function sign(label,bg,col,size=91,w=512,h=128,font='Arial'){
 const c=canvas(w,h);c.fillStyle=bg;c.fillRect(0,0,w,h)
 c.fillStyle=col;c.textBaseline='middle';c.textAlign='center';c.font='900 italic '+size+'px '+font;c.fillText(label,w/2,h*.535,w*.89)
 return c.canvas
}
function atlas(driver){
 const team=teams[driver.team],name=team.title.toUpperCase()
 const bg='#'+team.color.toString(16).padStart(6,'0'),fg=[2,6,7,9].includes(driver.team)?'#10121c':'#ffffff'
 const a=circuit.id==='yas'?'ETIHAD':circuit.id==='sepang'?'SEPANG':circuit.id==='monza'?'ITALIA':'SPIELBERG'
 const g=canvas(2048,2048)
 const put=(c,x,y)=>g.drawImage(c,x,y)
 put(sign(a,'#181523','#fff4da',87),0,0)
 put(sign(circuit.country.toUpperCase(),'#146693','#ffffff',77),512,0)
 put(sign(circuit.title.toUpperCase(),'#0f5266','#6bffff',76),1024,0)
 put(sign('APEX  20','#da071f','#fff',82),1536,0)
 const wing=sign(name,bg,fg,84,402,128,'Speed')
 put(wing,0,128)
 put(sign(driver.number,'#171921','#fff',79,110,128,'Speed'),402,128)
 put(sign(driver.number,bg,fg,122,256,128,'Speed'),512,128)
 put(sign('DRS','#00e6b8','#052932',94,256,128),768,128)
 for(let i=0;i<4;i++)put(sign(['50','100','150','PIT'][i],'#eeeef6','#171623',94,256),1024+i*256,128)
 // Grandstand crowd and stair aisles.
 g.fillStyle='#181c2b';g.fillRect(0,256,1024,512)
 let palette=['#eeceab','#1396bb','#26547b','#f44e39','#bbb5d6','#f4af25','#303442','#434979','#976a60','#eeeee2']
 for(let j=0;j<22;j++){
  let y=257+j*23;g.fillStyle='#475376';g.fillRect(0,y+19,1024,4)
  for(let i=0;i<86;i++){
   let x=i*12+rnd()*3;if(i%22<2||rnd()<.1)continue
   g.fillStyle=palette[Math.floor(rnd()*palette.length)]
   g.fillRect(x,y+7,10,12);g.fillStyle=rnd()>.65?'#ac745b':'#d4af97';g.fillRect(x+2,y+3,6,6)
   g.fillStyle='#272637';g.fillRect(x+2,y+2,6,3)
  }
 }
 // Lit office windows, glass strips and reflective trackside garages.
 for(let k=0;k<2;k++){
  let x0=1024+512*k;g.fillStyle='#182336';g.fillRect(x0,256,512,512)
  for(let y=258;y<758;y+=25)for(let x=x0+1;x<x0+506;x+=20){
    g.fillStyle=rnd()<(k?.68:.3)?['#ffd599','#efab71','#fff1c4','#85bedf'][rnd()*4|0]:['#3a455e','#303149','#1a2c43','#62647b'][rnd()*4|0]
    g.fillRect(x,y,16,16)
  }
 }
 const glow=g.createLinearGradient(0,768,0,1024)
 glow.addColorStop(0,'#0c1228');glow.addColorStop(.68,'#322b42');glow.addColorStop(1,'#52617a')
 g.fillStyle=glow;g.fillRect(0,768,1024,256)
 for(let i=0;i<8;i++){
  let x=i*128;g.fillStyle='#dddddf';g.fillRect(x,768,5,256)
  g.fillStyle='#faebcd';g.fillRect(x+12,788,105,6)
  g.fillStyle=[bg,'#1447cb','#11ab9e','#ff7613'][i%4];g.fillRect(x+8,808,116,15)
  g.fillStyle='#080a10';g.fillRect(x+23,911,88,90);g.fillStyle='#857e87';g.fillRect(x+30,920,74,14)
 }
 // Lattice of the marina hotel
 const violet=g.createLinearGradient(0,768,0,1024)
 violet.addColorStop(0,'#6b2fd5');violet.addColorStop(.52,'#f344d2');violet.addColorStop(1,'#71277b')
 g.save();g.beginPath();g.rect(1024,768,1024,256);g.clip();g.fillStyle=violet;g.fillRect(1024,768,1024,256);g.strokeStyle='#ffbbff';g.lineWidth=4
 g.beginPath();for(let i=0;i<26;i++){
  let x=1024+i*52;g.moveTo(x,768);g.lineTo(x-160,1024);g.moveTo(x-210,768);g.lineTo(x-50,1024)
 }g.stroke();g.restore()
 // Fences and diffuse contact shadows share the alpha atlas.
 g.clearRect(0,1024,2048,1024)
 g.strokeStyle='#273449a0';g.beginPath();g.lineWidth=1.5
 for(let x=-512;x<1024;x+=24){g.moveTo(x,1024);g.lineTo(x+512,1536);g.moveTo(x+512,1024);g.lineTo(x,1536)}
 g.stroke()
 for(let x=0;x<=1024;x+=256){g.fillStyle='#3c3a4b';g.fillRect(x,1024,8,512)}
 for(let y=1024;y<1536;y+=128){g.fillStyle='#272939';g.fillRect(0,y,1024,4)}
 g.clearRect(1024,1024,1024,512)
 function gradient(x,y,cs){
  let grad=g.createRadialGradient(x,y,0,x,y,252)
  cs.forEach(([s,c])=>grad.addColorStop(s,c));g.fillStyle=grad;g.fillRect(x-255,y-255,510,510)
 }
 gradient(1280,1280,[[0,'#080512f7'],[.59,'#0c0714dd'],[.78,'#100a1a99'],[1,'#08061100']])
 gradient(1792,1280,[[0,'#fff9df'],[.1,'#ffde95be'],[.34,'#ffac3926'],[1,'#ffba7300']])
 // tyre sidewall, red trim, wheel cover and fastener
 for(const hard of [false,true]){
 g.save()
 if(hard){g.translate(896,1664);g.scale(.5,.5)}
 else g.translate(256,1792)
 for(let [r,col] of [[249,'#15131a'],[225,hard?'#edeff2':'#eb1723'],[217,'#171720'],[165,'#494753'],[160,'#090a10'],[141,'#262530'],[125,'#18171e'],[48,'#101319'],[29,'#d5a225'],[18,'#121112']]){
  g.fillStyle=col;g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.fill()
 }
 g.font='italic 900 40px Arial';g.textAlign='center';g.fillStyle=hard?'#eeeeee':'#fd443a'
 for(let j=0;j<2;j++){g.save();g.rotate(-.36);for(let s of 'P ZERO'){g.fillText(s,0,-173);g.rotate(.15)}g.restore();g.rotate(Math.PI)}
 g.restore()
 }
 put(sign(driver.name,'#202534',team.light,99,256,132,'Speed'),512,1536)
 put(sign(driver.number,bg,fg,201,256,252,'Speed'),512,1668)
 put(sign((team.id===0?'SCUDERIA ':'')+name+'   /   '+driver.name,bg,fg,91,1024),1024,1536)
 // Shared race-number and constructor decals for close opponents.
 drivers.forEach((d,i)=>{
   const t=teams[d.team],color='#'+t.color.toString(16).padStart(6,'0')
   const text=[2,6,7,9].includes(d.team)?'#10131a':'#ffffff'
   const x=768+(i%4)*320,y=1794+Math.floor(i/4)*50
   put(sign(t.title.toUpperCase(),color,text,36,255,48,'Speed'),x,y)
   put(sign(d.number,'#0c101d','#ffffff',38,65,48,'Speed'),x+255,y)
 })
 put(sign('PIT LANE   /   80','#151927','#fff',94,1024),1024,1664)
 return g.canvas
}
// One small procedural reflection panorama for every painted surface.
function paint(){
 const g=canvas(256,128),grad=g.createLinearGradient(0,0,0,128)
 for(const [t,c] of [[0,'#869bc1'],[.38,'#d5e3fc'],[.5,'#c4c2ce'],[.51,'#303444'],[1,'#191b21']])grad.addColorStop(t,c)
 g.fillStyle=grad;g.fillRect(0,0,256,128)
 for(let x=0;x<256;x+=24){
  g.fillStyle='#ffffff';g.fillRect(x,25,16,10)
  g.fillStyle='#f7ebd1';g.fillRect(x+7,56,4,5)
 }
 const envMap=new T.CanvasTexture(g.canvas)
 envMap.colorSpace=T.SRGBColorSpace;envMap.mapping=T.EquirectangularReflectionMapping
 return new T.MeshStandardMaterial({metalness:.48,roughness:.26,vertexColors:true,envMap,envMapIntensity:1.05,side:T.DoubleSide})
}
export async function materials(driver,gpu=false){
 if(!images)images=Promise.all(['clean.webp','carbon.webp','track.webp','sky.webp'].map(image)).catch(error=>{images=null;throw error})
 const [asphalt,carbon,track,sky]=await images
 rnd=random(286)
 // The fallback rasterizer wraps texels with a bit mask and needs powers of two.
 const side=gpu?1536:1024
 const sheet=atlas(driver),compact=canvas(side,side)
 compact.drawImage(sheet,0,0,side,side)
 sheet.width=sheet.height=1
 const decal=mat(compact.canvas),alpha=decal.clone();alpha.transparent=true;alpha.depthWrite=false;alpha.alphaTest=.02
 alpha.map=decal.map
 const c=canvas(512,512);c.drawImage(carbon,0,0,512,512)
 const dry=road(asphalt),d=canvas(1024,1024)
 d.drawImage(dry,0,0)
 const sheen=d.createLinearGradient(0,0,1024,0)
 for(let [x,col] of [[0,'#42557c55'],[.21,'#acbfdc46'],[.41,'#9bb4cc51'],[.54,'#a2a3b535'],[.6,'#a7b8d156'],[.91,'#91b3d846'],[1,'#2b446a30']])sheen.addColorStop(x,col)
 d.fillStyle=sheen;d.fillRect(0,0,1024,1024)
 for(let i=0;i<4600;i++){
   const x=rnd()*1024,y=rnd()*1024
   d.fillStyle=rnd()<.3?'#d3e0ff1e':'#27365b13';d.fillRect(x,y,4+rnd()*29,.8+rnd()*3)
 }
 const surface=canvas(512,512),rain=canvas(512,512)
 surface.drawImage(dry,0,0,512,512);rain.drawImage(d.canvas,0,0,512,512)
 return {plain:mat(),road:mat(surface.canvas),wet:mat(rain.canvas),carbon:mat(c.canvas),track:mat(track),decal,alpha,sky,paint:gpu?paint():null}
}
export function tile(x,y,w,h){return [(x+2)/2048,1-(y+h-2)/2048,(x+w-2)/2048,1-(y+2)/2048]}
export const UV={ads:[0,1,2,3].map(i=>tile(512*i,0,512,128)),wing:tile(0,128,512,128),num:tile(512,128,256,128),drs:tile(768,128,256,128),dist:[0,1,2,3].map(i=>tile(1024+256*i,128,256,128)),crowd:tile(0,256,1024,512),glass:tile(1024,256,512,512),hotel:tile(1536,256,512,512),garage:tile(0,768,1024,256),shell:tile(1024,768,1024,256),fence:tile(0,1024,1024,512),shadow:tile(1024,1024,512,512),glow:tile(1536,1024,512,512),wheel:tile(0,1536,512,512),hardWheel:tile(768,1536,256,256),shield:tile(512,1536,256,384),team:tile(1024,1536,1024,128),pit:tile(1024,1664,1024,128)}
