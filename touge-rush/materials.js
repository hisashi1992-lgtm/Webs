import {nightSky} from './night-art.js'
import {highlandThemes,valley} from './highland-art.js'
import * as T from './lib/three.module.min.js'
import {rng,texture} from './geometry.js'
export const themes=[
 {fog:0xe8a19b,sky:['#303977','#905793','#ff9163','#ffc277'],peaks:['#b36b80','#854e75','#54385f','#342f53'],tree:['#192846','#273253','#38334b','#703746','#32405a'],land:'#433d46',street:'#665e75',edge:'#b4a4ab',brick:'#75627a',hill:'#2e3044'},
 {fog:0xb2d6da,sky:['#28689f','#50a9da','#fbdfae','#fff7cc'],peaks:['#77abbf','#6595a4','#446f87','#315563'],tree:['#123c40','#245b47','#49794c','#374f35','#486a35'],land:'#637d45',street:'#787e8c',edge:'#c6caca',brick:'#858689',hill:'#424e4e'},
 {fog:0x393765,sky:['#040922','#101d48','#3d346a','#924f79'],peaks:['#553973','#332653','#24254a','#141e38'],tree:['#131931','#101328','#1e2039','#242745','#24162c'],land:'#1e2036',street:'#393956',edge:'#8f95bc',brick:'#434565',hill:'#18172c'},
 {fog:0xf4c091,sky:['#3566aa','#e9895e','#ffb354','#ffe3a0'],peaks:['#cf8268','#995156','#623d52','#342f43'],tree:['#a01f26','#e24a22','#ff9221','#bf3020','#ffcc3d','#6f2526','#74332d'],land:'#974b30',street:'#746471',edge:'#dcc8ac',brick:'#8d665c',hill:'#693932'},
 {fog:0xc2e6ed,sky:['#1061ae','#359ada','#83d7fb','#f2fbfc'],peaks:['#99c6cf','#67acb3','#47878f','#3a737c'],tree:['#216957','#4e8e4a','#75a952','#39663e','#30746c'],land:'#659258',street:'#727b89',edge:'#faf6e8',brick:'#738493',hill:'#237462'},
 {fog:0xc5d9ef,sky:['#354579','#90a4d1','#f9c7be','#fff2dd'],peaks:['#d0deea','#aebddb','#7893c3','#566ea8'],tree:['#e7f5ff','#b1c5e6','#b7cbeb','#ffffff','#d2e0f2'],land:'#e5f2ff',street:'#8794b0',edge:'#ffffff',brick:'#8998b6',hill:'#a1b2cc'},
 ...highlandThemes
]
export function panorama(idx,t=themes[idx]){
 const random=rng(284)
 const sky=texture(4096,1024,(c,w,h)=>{
  if(t.ink)return nightSky(c,w,h)||valley(c,w,h,highlandThemes[2])
  if(t.range)return valley(c,w,h,t)
  const g=c.createLinearGradient(0,45,0,584)
  ;[0,.45,.78,1].forEach((f,j)=>g.addColorStop(f,t.sky[j]));c.fillStyle=g;c.fillRect(0,0,w,h)
  if(idx===2){
   for(let i=0;i<1450;i++){c.fillStyle='rgba(227,231,255,'+random()+')';c.fillRect(random()*w,random()*510,1.7,1.7)}
  }
  for(let j=0;j<3;j++){
   const x=2214+j*1455-1455,y=idx===2?330:414
   const glow=c.createRadialGradient(x,y,10,x,y,262)
   glow.addColorStop(0,idx===2?'#d4ecff94':'#ffcd668f');glow.addColorStop(1,'#ffffff00')
   c.fillStyle=glow;c.fillRect(x-270,y-270,540,540)
   c.fillStyle=idx===2?'#cfe6ff':'#fff6bc';c.beginPath();c.arc(x,y,idx===2?23:40,0,Math.PI*2);c.fill()
  }
  for(let i=0;i<70;i++){
   let x=random()*w,y=210+random()*256
   c.fillStyle=idx===2?'#786a992c':idx===1||idx>=4?'#fffbee90':'#ffcbac5c'
   for(let j=0;j<12;j++){c.beginPath();c.ellipse(x+random()*200,y+random()*15,random()*110,random()*4+.4,-.045,0,Math.PI*2);c.fill()}
  }
  for(let j=0;j<4;j++){
   c.fillStyle=t.peaks[j];c.beginPath();c.moveTo(0,h)
   for(let x=0;x<=w;x+=3){
    let k=x*Math.PI*2/w,y=505+j*42+Math.sin(k*7+j*3)*49+Math.sin(k*14+j)*19+Math.sin(k*39+j*7)*9+Math.sin(k*68-j)*5+random()*5
    c.lineTo(x,y)
   }
   c.lineTo(w,h);c.fill()
   if(idx===0||idx===2)for(let k=0;k<3400;k++){c.fillStyle=random()<.5?'#ffb477b0':'#fff1c5c5';c.fillRect(random()*w,585+j*37+random()*77,random()*2.3+1,random()*2)}
  }
  if(idx===4){
   // The panorama wraps behind the open side of the road without a water mesh over the hairpins.
   const sea=c.createLinearGradient(0,519,0,775)
   sea.addColorStop(0,'#4997be');sea.addColorStop(.46,'#0799b0');sea.addColorStop(1,'#126782')
   c.fillStyle=sea;c.fillRect(0,519,w,h)
   for(let n=0;n<1700;n++){
    c.fillStyle=n%2?'#80ddf487':'#a7f0f477'
    c.fillRect(random()*w,524+random()*185,2+random()*28,.5+random()*1.4)
   }
   for(let i=0;i<19;i++){
    let x=70+i*221,y=538+random()*65
    c.fillStyle='#fffef0';c.beginPath();c.moveTo(x,y);c.lineTo(x+1,y-18);c.lineTo(x-7,y);c.fill()
    c.fillRect(x-8,y+2,17,2)
   }
  }
  if(idx===5){
   for(let j=0;j<8;j++){
    const x=200+j*510,y=382+random()*60
    c.fillStyle='#91a6cc';c.beginPath();c.moveTo(x-261,574);c.lineTo(x,y);c.lineTo(x+221,574);c.fill()
    c.fillStyle='#ebeff9';c.beginPath();c.moveTo(x,y);c.lineTo(x+83,y+73);c.lineTo(x+44,y+52);c.lineTo(x+29,y+82);c.lineTo(x+3,y+43);c.lineTo(x-16,y+87);c.lineTo(x-26,y+49);c.lineTo(x-105,y+78);c.fill()
   }
  }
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
  for(let n=0;n<2;n++){
   tile(8+n,'#402737')
   for(let j=0;j<8;j++)for(let i=0;i<4;i++){
    c.fillStyle=n===0?['#f6b462','#ffe399','#ffcd75'][Math.floor(rnd()*3)]:['#6d6582','#96a1be','#63779c'][Math.floor(rnd()*3)]
    c.fillRect(j*64+5,i*64+4,56,55)
   }
  }
  tile(10,'#c81522');c.fillStyle='#fff9cd';c.fillRect(22,15,468,116)
  for(let j=0;j<12;j++)for(let i=0;i<3;i++){c.fillStyle=['#dc4034','#3ea19e','#e6ba34','#275398'][Math.floor(rnd()*4)];c.fillRect(33+38*j,22+36*i,29,28)}
  txt('DRINK',189,183,51);c.fillStyle='#202136';c.fillRect(329,151,153,55);c.fillRect(72,216,370,24)
  tile(11,'#faf2e1');c.fillStyle='#00a389';c.fillRect(0,0,512,54);c.fillStyle='#116ccc';c.fillRect(0,196,512,60);txt('峠 マート',256,127,108,'#165391')
  tile(12,'#11142a');txt('FINISH',262,121,124,'#ddff39')
  tile(13,'#22212f');for(let j=0;j<10;j++)for(let k=0;k<5;k++)if((j+k)%2===0){c.fillStyle='#f9f6ef';c.fillRect(j*51.2,k*51.2,51.3,51.3)}
  tile(14,'#fff7da');border('#cb322c');txt('制限速度',256,65,65,'#161727');txt('40',256,170,128,'#161727')
  tile(15,'#ff842f');border('#321922');txt('工事中',256,138,120,'#201b23')
  tile(17,'#2d2433');border('#e7be59');txt('紅葉',256,125,157,'#ffe696')
  tile(18,'#065c9d');border();txt('海岸道路',256,77,87);txt('SHIO COAST',256,179,54,'#c7f6ff')
  tile(19,'#ffbb27');border('#172639');txt('路面凍結',256,82,82,'#12223b');txt('スリップ注意',256,178,55,'#172639')
  tile(20,'#8f2526');border('#fff0b8');txt('もみじ庵',256,125,107,'#fff0b8')
  tile(21,'#275089');border('#efffff');txt('海の家',256,125,103)
  tile(22,'#23375d');border('#e8edf8');txt('雪見温泉',256,125,88)
  tile(16,'#a19ba6')
  for(let y=-32;y<=256;y+=64)for(let x=-48;x<=512;x+=96){const l=x+y*.75;c.fillStyle='rgb('+[0,0,4].map(n=>Math.floor(176+rnd()*16)+n).join(',')+')';c.fillRect((l+512)%608-48,y,93,60)}
 })
}
