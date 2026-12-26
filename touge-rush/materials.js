import {passes,horizon,japanArt} from './japan-art.js'
import {nightSky,midnight} from './night-art.js'
import {highlandThemes,valley} from './highland-art.js'
import * as T from './lib/three.module.min.js'
import {rng,texture} from './geometry.js'
export const themes=[...passes,...highlandThemes]
// Lighting changes only the palette and light sources. Keep the plants,
// climate and horizon of the selected route in all three modes.
const fir=['#0a2730','#113c3a','#23533f','#518454','#b0c55b']
const broadleaf=['#0d303c','#165047','#397444','#81a940','#dfde87']
const rainforest=[fir,passes[1].leaves[1],broadleaf,fir]
const twilight=passes[0].leaves
const mapleNight=[
 ['#170e24','#3c172d','#772130','#ac3534','#e66532'],
 ['#150f25','#271534','#492443','#823146','#d45a36'],
 ['#30132c','#562337','#9b3325','#d85321','#ffa139'],
 ['#170e24','#3c172d','#772130','#ac3534','#e66532']
]
export function mountainTheme(idx,mode){
 const theme=themes[idx],highland=idx>=passes.length
 if(mode==='night'){
  if(highland)return midnight
  const snow=idx===5,autumn=idx===3
  return {...midnight,ink:false,mode,leaves:autumn?mapleNight:snow?theme.leaves:undefined,
   land:snow?'#647ea9':autumn?'#321829':'#101d31',fog:snow?0x455d86:0x233866,
   street:snow?'#344b69':'#293857',range:[23,snow?164:211]}
 }
 if(highland){
  const base=mode==='day'?highlandThemes[idx===6?0:1]:theme
  return {...base,mode,leaves:base.night?undefined:base.dusk?twilight:rainforest}
 }
 if(mode==='day'){
  if(idx===5)return {...theme,mode,night:false,fog:0xb3cbe4,street:'#5b738e',land:'#d1e4f1'}
  return {...passes[idx===4?4:1],mode,...(idx===3?{leaves:theme.leaves,land:'#9b4f2b',fog:0xe9bd92}:{})}
 }
 return theme
}
export function panorama(idx,t=themes[idx]){
 const sky=texture(4096,1024,(c,w,h)=>{
  if(t.ink)return nightSky(c,w,h)||valley(c,w,h,highlandThemes[2])
  if(idx>=passes.length)return valley(c,w,h,t)
  if(!horizon(c,w,h,idx,t.mode))valley(c,w,h,highlandThemes[t.night?2:t.dusk?3:1])
 })
 sky.wrapS=T.RepeatWrapping
 const geometry=new T.CylinderGeometry(450,450,707,96,1,true)
 const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.BackSide,map:sky,fog:false,depthWrite:false}));mesh.renderOrder=-100
 return mesh
}
export function pavement(ink=false){
 let rand=rng(19)
 const map=texture(512,1024,(c,w,h)=>{
  const img=c.createImageData(w,h)
  for(let i=0;i<img.data.length;i+=4){const n=187+rand()*55;img.data.set([n,n,n,255],i)}
  c.putImageData(img,0,0)
  for(let j=0;j<510;j++){
   let k=rand()*w;c.fillStyle=rand()<.5?'#1b183609':'#ffffff0c'
   c.fillRect(k,rand()*h,1+rand()*4,rand()*240)
  }
  for(let x of [24,243,270,488]){
   let g=c.createLinearGradient(x-36,0,x+36,0);g.addColorStop(0,'#11101e00');g.addColorStop(.5,'#17153330');g.addColorStop(1,'#11101e00')
   c.fillStyle=g;c.fillRect(x-36,0,72,h)
  }
  for(let x of [82,168,345,431]){
   let g=c.createLinearGradient(x-35,0,x+35,0);g.addColorStop(0,'#11101e00');g.addColorStop(.5,'#1715331c');g.addColorStop(1,'#11101e00')
   c.fillStyle=g;c.fillRect(x-35,0,70,h)
  }
  if(ink){
   // Hairline aggregate, scuffed lane edges and long flashes of moonlight.
   for(let i=0;i<2450;i++){
    const x=rand()*w,y=rand()*h
    c.fillStyle=rand()>.52?'#0b0c2817':'#fcf3de36'
    c.fillRect(x,y,rand()*3.6+.48,rand()*24)
   }
   for(let i=0;i<140;i++){
    c.fillStyle='#0c122412'
    c.fillRect(rand()*w,rand()*h,1.5+rand()*1.3,72+rand()*176)
   }
   for(let x of [0,w]){
    const g=c.createLinearGradient(x,0,x+(x?-63:63),0)
    g.addColorStop(0,'#090d1cbd');g.addColorStop(1,'#10142500')
    c.fillStyle=g;c.fillRect(x?x-63:0,0,63,h)
   }
  }
  for(let j=0;j<6;j++){
   let x=rand()*460,y=rand()*900;c.beginPath();c.moveTo(x,y);c.strokeStyle='#201e3336'
   for(let k=0;k<16;k++)c.lineTo(x+=rand()*13-6,y+=rand()*9)
   c.stroke()
  }
 })
 map.wrapT=T.RepeatWrapping;map.anisotropy=4
 return map
}
// One texture atlas shared by all signboards and storefronts. Eight rows of four tiles.
export const shopTiles=[5,6,7,11,20,21,22]
export function signs(route){
 const rnd=rng(48)
 return texture(2048,2048,(c,w,h)=>{
  function tile(i,bg){c.setTransform(1,0,0,1,i%4*512,Math.floor(i/4)*256);c.fillStyle=bg;c.fillRect(0,0,512,256)}
  function txt(s,x,y,size,col='white',max=493){c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px sans-serif';c.fillText(s,x,y,max)}
  function border(col='white'){c.lineWidth=7;c.strokeStyle=col;c.strokeRect(10,10,492,236)}
  for(let i=0;i<2;i++){
   tile(i,'#ededde')
   for(let j=0;j<2;j++){
    const x=j*256+128,d=i?1:-1;c.beginPath()
    for(const [s,t] of [[-95,0],[10,0],[95,128],[10,256],[-95,256],[-6,128]])c.lineTo(x+s*d,t)
    c.fillStyle='#ee3129';c.fill()
   }
  }
  tile(2,'#1258ad');border();txt(route.data.jp+'　山麓',203,75,63);txt(route.data.name+'    4',203,141,31);txt('↑',427,105,137);txt('県道　 86　　下り',245,207,37,'#b9e4ff')
  tile(3,'#113778');border();txt('急カーブ 注意',256,83,69);txt('SLOW DOWN',256,177,60,'#ffdc4f')
  tile(4,'#f7d749');border('#232031');txt('カーブ注意',256,125,89,'#282233')
  tile(5,'#f8e6ca');border('#8b2b26');txt('山  の  茶  屋',256,125,92,'#53272b')
  tile(6,'#b82932');txt('ら ー め ん',256,119,110,'#fff0c9')
  tile(7,'#f8e4cb');txt('温泉旅館',256,130,106,'#2c1d25')
  // The small lightboxes carry upright, vertical Japanese lettering.
  const names=['山の茶屋','らあめん','温泉旅館','峠マート','もみじ庵','海の家','雪見温泉']
  for(let i=0;i<names.length;i++){
   c.setTransform(1,0,0,1,i*128,512)
   c.fillStyle=['#ffedc8','#b4192a','#fff4de','#0f695c','#932328','#10569b','#202d52'][i]
   c.fillRect(0,0,128,256)
   const color=i===0||i===2?'#412231':'#ffeeca'
   c.strokeStyle=color;c.lineWidth=3;c.strokeRect(8,5,112,246)
   ;[...names[i]].forEach((ch,j)=>{
    c.save();c.translate(64,15+226*(j+.5)/names[i].length);c.scale(1.52,1)
    txt(ch,0,0,50,color);c.restore()
   })
  }
  tile(10,'#c81522');c.fillStyle='#fff9cd';c.fillRect(22,15,468,116)
  for(let j=0;j<12;j++)for(let i=0;i<3;i++){c.fillStyle=['#dc4034','#3ea19e','#e6ba34','#275398'][Math.floor(rnd()*4)];c.fillRect(33+38*j,22+36*i,29,28)}
  txt('DRINK',189,183,51);c.fillStyle='#202136';c.fillRect(329,151,153,55);c.fillRect(72,216,370,24)
  tile(11,'#faf2e1');c.fillStyle='#00a389';c.fillRect(0,0,512,54);c.fillStyle='#116ccc';c.fillRect(0,196,512,60);txt('峠 マート',256,127,108,'#165391')
  tile(12,'#11142a');txt('FINISH',262,121,124,'#ddff39')
  tile(13,'#22212f');for(let j=0;j<10;j++)for(let k=0;k<5;k++)if((j+k)%2===0){c.fillStyle='#f9f6ef';c.fillRect(j*51.2,k*51.2,51.3,51.3)}
  tile(14,'#fff7da');border('#cb322c');txt('制限速度',256,65,65,'#161727');txt('40',256,170,128,'#161727')
  if(route.data.slug==='aoba-ridge'){
   tile(15,'#127469');border();txt('青葉丘',256,78,91);txt('AOBA  •  BUS STOP',256,178,50)
  }else{
   tile(15,'#1a4676');border();txt('展望台',188,80,92);txt('LOOKOUT',187,177,55)
   c.fillStyle='#f4f5e7';c.fillRect(357,34,123,188);txt('P',418,134,141,'#163878')
  }
  tile(17,'#2d2433');border('#e7be59');txt('紅葉',256,125,157,'#ffe696')
  tile(18,'#065c9d');border();txt('海岸道路',256,77,87);txt('SHIO COAST',256,179,54,'#c7f6ff')
  tile(19,'#ffbb27');border('#172639');txt('路面凍結',256,82,82,'#12223b');txt('スリップ注意',256,178,55,'#172639')
  tile(20,'#8f2526');border('#fff0b8');txt('もみじ庵',256,125,107,'#fff0b8')
  tile(21,'#275089');border('#efffff');txt('海の家',256,125,103)
  tile(22,'#23375d');border('#e8edf8');txt('雪見温泉',256,125,88)
  // Mortared stone with dark seams and water stains.
  tile(16,'#414657')
  for(let j=0;j<5;j++)for(let i=-1;i<6;i++){
   const x=i*102.4+(j%2)*51,y=j*51.2,tone=130+Math.floor(rnd()*45)
   c.fillStyle=`rgb(${tone},${tone+3},${tone+13})`;c.fillRect(x,y,100,49)
   c.fillStyle='#22263847';c.fillRect(x+2,y+43,96,6);c.fillRect(x+94,y,6,49)
   c.fillStyle='#ffffff56';c.fillRect(x+2,y,96,4);c.fillRect(x,y,3,45)
  }
  for(let i=0;i<1300;i++){
   c.fillStyle=i%2?'#15192731':'#b9c78923'
   c.fillRect(rnd()*512,rnd()*256,1+rnd()*9,1+rnd()**4*65)
  }
  tile(23,'#92b2d7')
  c.fillStyle='#244156';c.fillRect(0,76,512,180)
  c.fillStyle='#495375';c.beginPath();c.moveTo(205,107);c.quadraticCurveTo(330,134,58,245);c.lineTo(489,256);c.lineTo(265,107);c.fill()
  c.strokeStyle='#ffc555';c.lineWidth=4;c.beginPath();c.moveTo(248,114);c.quadraticCurveTo(304,160,227,256);c.stroke()
  c.fillStyle='#fffbd5';c.fillRect(182,144,36,11);c.fillRect(237,144,36,11)
  c.fillStyle='#ffffff6a';c.fillRect(0,35,512,17)
  const pic=japanArt()[1]
  c.resetTransform()
  if(pic.naturalWidth){
   const w=pic.naturalWidth/2,h=pic.naturalHeight/2
   for(let i=0;i<4;i++)c.drawImage(pic,w*(i%2)+3,h*Math.floor(i/2)+3,w-6,h-6,i*512,1536,512,512)
  }else for(let i=0;i<16;i++){
   c.fillStyle='#342937';c.fillRect(i*128,1536,128,512)
   c.fillStyle='#ffd391';for(let j=0;j<4;j++)c.fillRect(i*128+6,1542+128*j,115,115)
  }
 })
}
