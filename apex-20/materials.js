import {drawPanel,playerSheet,wingBox} from './livery.js'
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
// Baked rubber, aggregate and broken reflections. Both conditions fit in
// the two existing 512 px road maps. The UV centre follows the racing line.
function road(img){
 const g=canvas(512,512),rng=random(3962)
 for(let y=0;y<2;y++)for(let x=0;x<2;x++)g.drawImage(img,x*256,y*256,256,256)
 const bits=g.getImageData(0,0,512,512),px=bits.data
 const wet=canvas(512,512),drops=wet.createImageData(512,512),w=drops.data
 const bell=x=>Math.exp(-x*x)
 const wear=Float32Array.from({length:512},()=>rng()-.5)
 const glint=Float32Array.from({length:512},()=>rng()-.5)
 for(let row=0;row<512;row++){
   const y=row*Math.PI/256
   const ripple=glint[row]*.033+.007*Math.sin(y*23)
   for(let col=0;col<512;col++){
     const k=(row*512+col)*4
     const x=col/256-1,r=Math.abs(x),f=wear[col]
     // Twin worn lines on the racing line. Marbles collect near the walls.
     const line=bell((r-.11)/.081)*.13+.14*bell(r/.33)
     const stone=rng()-.5,grain=px[k]*.26+px[k+1]*.53+px[k+2]*.21
     const seam=Math.abs(x+.49-.003*Math.sin(4*y))<.003||Math.abs(x-.48)<.003
     const base=(grain*.77+30+stone*13+f*4.1)*(1-line-.23*r**6)*(seam?.83:1)
     const edge=r>.73&&rng()<.033?rng()*22:0
     px[k]=base*.93-edge;px[k+1]=base*.96-edge;px[k+2]=base*1.08-edge;px[k+3]=255
     const u=x+ripple+stone*.013
     const water=.66+.22*Math.sin(19*x+4*Math.sin(2*y))+.12*Math.sin(61*x-4*Math.cos(y*3))
     const spec=(.83+glint[row]*.85+stone*.61+f*.21)*(.48+.52*water)
     const cool=bell((u+.69)/.045)*118+bell((u+.68)/.17)*61+bell((u-.39)/.12)*30+bell((u+.925)/.043)*80
     const warm=bell((u-.72)/.07)*107+bell((u-.72)/.23)*54+bell((u+.32)/.096)*28
     const v=base*.81+16*water+10
     w[k]=.9*v+spec*(.68*cool+warm)
     w[k+1]=1.04*v+spec*(.9*cool+.9*warm)
     w[k+2]=1.26*v+spec*(1.18*cool+.72*warm)
     w[k+3]=255
   }
 }
 g.putImageData(bits,0,0);wet.putImageData(drops,0,0)
 return [g.canvas,wet.canvas]
}
function sign(label,bg,col,size=91,w=512,h=128,font='Barlow',accent){
 const c=canvas(w,h)
 c.fillStyle=bg;c.fillRect(0,0,w,h)
 const grad=c.createLinearGradient(0,0,0,h)
 grad.addColorStop(0,'#aacdff38');grad.addColorStop(.25,'#fff0')
 grad.addColorStop(.88,'#01062124');grad.addColorStop(1,'#080d216b')
 c.fillStyle=grad;c.fillRect(0,0,w,h)
 if(accent){
   c.fillStyle=accent;c.fillRect(0,h-7,w,5)
   for(const dir of [1,-1]){
     c.save();c.translate(dir===1?0:w,0);c.scale(dir,1);c.transform(1,0,-.29,1,0,0)
     for(let j=0;j<3;j++){c.globalAlpha=.86-j*.24;c.fillRect(w*(.03+j*.037),0,w*.023,h)}
     c.restore()
   }
 }
 c.fillStyle=col;c.textBaseline='middle';c.textAlign='center'
 c.font='italic 900 '+size+'px '+font+', "Liberation Sans", "DejaVu Sans", sans-serif'
 c.fillText(label,w/2,h*.51,w*(accent?.74:.88))
 return c.canvas
}
function atlas(driver){
 const team=teams[driver.team],name=team.title.toUpperCase()
 const bg='#'+team.color.toString(16).padStart(6,'0'),fg=[2,6,7,9].includes(driver.team)?'#10121c':'#ffffff'
 const a=circuit.id==='yas'?'ETIHAD':circuit.id==='sepang'?'SEPANG':circuit.id==='monza'?'ITALIA':'SPIELBERG'
 const g=canvas(2048,2048)
 const put=(c,x,y)=>g.drawImage(c,x,y)
 put(sign(a,'#101627','#fff6e7',83,512,128,'Barlow','#d2ad72'),0,0)
 put(sign(circuit.country.toUpperCase(),'#08497e','#f8fcff',80,512,128,'Barlow','#57e2ff'),512,0)
 put(sign(circuit.title.toUpperCase(),'#082532','#f4ffff',78,512,128,'Barlow','#13dfcb'),1024,0)
 put(sign('APEX  20','#c30720','#fff',81,512,128,'Barlow','#ff7773'),1536,0)
 drawPanel(g,team,'wing',0,128,512,128,driver.number)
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
 // Aisle steps, illuminated portals and the overhanging roof shadow.
 for(let i=0;i<4;i++){
  const x=i*264
  g.fillStyle='#343d51';g.fillRect(x,256,22,512)
  for(let y=264;y<760;y+=12){
   g.fillStyle='#8492a3';g.fillRect(x,y,22,3)
   g.fillStyle='#ffc976';g.fillRect(x+3,y,4,3)
  }
  g.fillStyle='#121727';g.fillRect(x,516,46,39)
  g.fillStyle='#6ff0d4';g.fillRect(x+13,520,18,5)
 }
 const shade=g.createLinearGradient(0,256,0,768)
 for(const [s,c] of [[0,'#090e28d9'],[.34,'#1820377c'],[.56,'#1b1f385c'],[1,'#17162a3a']])shade.addColorStop(s,c)
 g.fillStyle=shade;g.fillRect(0,256,1024,512)
 // Lit office windows, glass strips and reflective trackside garages.
 for(let k=0;k<2;k++){
  let x0=1024+512*k;g.fillStyle='#182336';g.fillRect(x0,256,512,512)
  for(let y=258;y<758;y+=25)for(let x=x0+1;x<x0+506;x+=20){
    g.fillStyle=rnd()<(k?.68:.3)?['#ffd599','#efab71','#fff1c4','#85bedf'][rnd()*4|0]:['#3a455e','#303149','#1a2c43','#62647b'][rnd()*4|0]
    g.fillRect(x,y,16,16)
  }
 }
 // Two glazed hospitality levels above the pits. Avoid the noisy office grid.
 for(let j=0;j<2;j++){
  const y=256+256*j,x=1536
  const glass=g.createLinearGradient(0,y,0,y+256)
  for(const [p,c] of [[0,'#111629'],[.13,'#34364b'],[.2,'#f1c291'],[.24,'#fff6db'],[.27,'#7a7475'],[.54,'#485574'],[1,'#192137']])glass.addColorStop(p,c)
  g.fillStyle=glass;g.fillRect(x,y,512,256)
  for(let i=0;i<8;i++){
   const a=x+i*64
   g.fillStyle=['#111d3677','#b2daf326','#13152938','#fff58e19'][(i+2*j)%4];g.fillRect(a,y,64,256)
   g.fillStyle='#10172c';g.fillRect(a,y,5,256)
   g.fillStyle='#cce4ff4d';g.fillRect(a+5,y,2,256)
   g.fillStyle='#182038';g.fillRect(a+14,y+159,34,57)
  }
  g.fillStyle='#1c2539ba';g.fillRect(x,y+167,512,89)
  g.fillStyle='#e2e7ecb5';g.fillRect(x,y+165,512,4)
  g.fillStyle='#86f0ff';g.fillRect(x,y+238,512,4)
 }
 const glow=g.createLinearGradient(0,768,0,1024)
 glow.addColorStop(0,'#17223c');glow.addColorStop(.32,'#586684');glow.addColorStop(.56,'#242839');glow.addColorStop(.84,'#171a2c');glow.addColorStop(1,'#827f8a')
 g.fillStyle=glow;g.fillRect(0,768,1024,256)
 for(let i=0;i<5;i++){
  const x=i*205,color=[bg,'#1447cb','#11ab9e','#ff7613','#b42539'][i]
  g.fillStyle='#b7bcc6';g.fillRect(x,768,11,256)
  g.fillStyle='#101521';g.fillRect(x+11,768,194,47)
  g.fillStyle=color;g.fillRect(x+11,773,194,36)
  g.fillStyle='#f8f9ff';g.font='bold 24px Arial';g.textAlign='left';g.fillText('0'+(i+1),x+22,801)
  for(let n=0;n<3;n++){
   g.fillStyle='#ffffff';g.fillRect(x+22+n*13,819+n*13,168-n*26,5)
   g.fillStyle='#ffffff36';g.fillRect(x+24+n*13,815+n*13,164-n*26,13)
  }
  for(let k of [x+20,x+141]){
   g.fillStyle='#0e1422';g.fillRect(k,883,53,116)
   g.fillStyle=color;g.fillRect(k+4,887,45,11)
   g.fillStyle='#a2d5ef';g.fillRect(k+6,907,41,23)
   for(let j=0;j<4;j++){g.fillStyle='#464c64';g.fillRect(k+5,947+10*j,43,3)}
   for(let j=0;j<5;j++){g.fillStyle='#142942';g.fillRect(k+9,911+j*4,8+j%3*7,2)}
   g.fillStyle='#239780';g.fillRect(k+31,911,14,7)
   g.fillStyle='#fdc45f';g.fillRect(k+31,921,14,5)
  }
  g.fillStyle='#171a2a';g.fillRect(x+73,895,68,55)
  g.fillStyle='#f7eece';g.fillRect(x+76,895,62,3)
  g.fillStyle=color;g.fillRect(x+81,908,53,32)
  g.fillStyle='#1a2030';g.fillRect(x+73,971,67,10)
  for(let j=0;j<3;j++){
    g.fillStyle='#0a0c19';g.fillRect(x+85,944+15*j,43,14)
    g.fillStyle='#61697c';g.fillRect(x+86,946+15*j,39,1)
  }
  g.fillStyle='#f1f5ff87';g.fillRect(x+13,1013,185,3)
  g.fillStyle=color;g.fillRect(x+19,1005,178,6)
 }
 // Lattice of the marina hotel
 const violet=g.createLinearGradient(0,768,0,1024)
 for(const [s,c] of [[0,'#4828be'],[.18,'#8651ff'],[.51,'#e56bfb'],[.64,'#b941ec'],[1,'#5323b0']])violet.addColorStop(s,c)
 g.save();g.beginPath();g.rect(1024,768,1024,256);g.clip();g.fillStyle=violet;g.fillRect(1024,768,1024,256);g.strokeStyle='#ffeaffbf';g.lineWidth=4
 g.beginPath();for(let i=0;i<26;i++){
  let x=1024+i*52;g.moveTo(x,768);g.lineTo(x-160,1024);g.moveTo(x-210,768);g.lineTo(x-50,1024)
 }g.stroke();g.restore()
 // Fences and diffuse contact shadows share the alpha atlas.
 g.clearRect(0,1024,2048,1024)
 g.strokeStyle='#27344973';g.beginPath();g.lineWidth=1.7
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
 put(sign((team.id===0?'SCUDERIA ':'')+name+'   /   '+driver.name,bg,fg,85,1024,128,'Barlow',team.light),1024,1536)
 // Shared race-number and constructor decals for close opponents.
 drivers.forEach((d,i)=>drawPanel(g,teams[d.team],'wing',...wingBox(i),d.number))
 put(sign('PIT LANE   /   80','#151927','#fff',94,1024),1024,1664)
 // Patch of startup rubber inside the free corner of the decal sheet.
 const rubber=random(288)
 for(let x=512;x<766;x++){
  const opacity=(.22+rubber()*.36)*Math.sin((x-512)*Math.PI/254)**.45
  g.fillStyle='rgba(8,9,14,'+opacity+')'
  g.fillRect(x,1921+rubber()*21,1,85+rubber()*22)
 }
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
 const [surface,rain]=road(asphalt)
 const skin=canvas(1024,512)
 playerSheet(skin,teams[driver.team],driver.number)
 const body=gpu?paint():mat()
 body.map=new T.CanvasTexture(skin.canvas)
 body.map.colorSpace=T.SRGBColorSpace
 body.map.anisotropy=4
 const trim=mat();trim.map=body.map
 return {plain:mat(),trim,skin:body,road:mat(surface),wet:mat(rain),carbon:mat(c.canvas),track:mat(track),decal,alpha,sky,paint:gpu?body:null}
}
export function tile(x,y,w,h){return [(x+2)/2048,1-(y+h-2)/2048,(x+w-2)/2048,1-(y+2)/2048]}
export const UV={rubber:tile(512,1921,256,126),ads:[0,1,2,3].map(i=>tile(512*i,0,512,128)),wing:tile(0,128,512,128),num:tile(512,128,256,128),drs:tile(768,128,256,128),dist:[0,1,2,3].map(i=>tile(1024+256*i,128,256,128)),crowd:tile(0,256,1024,512),glass:tile(1024,256,512,512),hotel:tile(1536,256,512,512),garage:tile(0,768,1024,256),shell:tile(1024,768,1024,256),fence:tile(0,1024,1024,512),shadow:tile(1024,1024,512,512),glow:tile(1536,1024,512,512),wheel:tile(0,1536,512,512),hardWheel:tile(768,1536,256,256),shield:tile(512,1536,256,384),team:tile(1024,1536,1024,128),pit:tile(1024,1664,1024,128)}
