import {rng,texture} from './geometry.js'

export const highlandThemes=[
 {fog:0xe1e1d7,range:[30,224],sky:['#30719c','#7eb8d0','#ffe4bb','#ffe8c9'],peaks:['#a5b7b3','#83a5a2','#4f827b','#355760'],tree:['#124c41','#1d6245','#497a40','#75984e','#254f3e'],land:'#527c44',street:'#737482',edge:'#cfd3cb',brick:'#717e75'},
 {fog:0xb8dcdc,range:[46,265],sky:['#105ca4','#3a9cda','#99e6ef','#feffef'],peaks:['#8dbdc6','#5caaa9','#277f82','#1c515a'],tree:['#1b5835','#207953','#488c49','#86b349','#225c46'],land:'#679638',street:'#69737e',edge:'#e6e4d4',brick:'#869087'},
 {fog:0x373765,range:[30,196],sky:['#02081c','#111c49','#373572','#bc6285'],peaks:['#4c416a','#342d61','#1e284a','#121a34'],tree:['#112638','#133243','#214050','#144046','#28455a'],land:'#192f3c',street:'#3d435f',edge:'#9ca4be',brick:'#42475b',night:true},
 {fog:0xef9c95,range:[32,248],sky:['#192c6c','#804685','#fc8470','#ffdc7d'],peaks:['#bd6f78','#844d66','#523956','#302947'],tree:['#17343d','#1e3a43','#433c49','#475549','#202d36'],land:'#434442',street:'#735971',edge:'#cabebb',brick:'#79586a',dusk:true}
]

// Titiwangsa-inspired layered ridges. Distant lights and clouds cost no draw calls.
export function valley(c,w,h,t){
 const rand=rng(9527),{night,dusk}=t
 const g=c.createLinearGradient(0,60,0,548)
 ;[0,.47,.83,1].forEach((p,i)=>g.addColorStop(p,t.sky[i]))
 c.fillStyle=g;c.fillRect(0,0,w,h)
 if(night)for(let i=0;i<1250;i++){
  c.fillStyle='rgba(229,242,255,'+rand()+')';c.fillRect(rand()*w,rand()*437,1.8,1.8)
 }
 const X=w*.537,Y=night?366:dusk?444:375
 const glow=c.createRadialGradient(X,Y,5,X,Y,246)
 glow.addColorStop(0,night?'#a3d1ff87':dusk?'#ffae36cc':'#ffffeea1')
 glow.addColorStop(1,'#ffe9c000');c.fillStyle=glow;c.fillRect(X-248,Y-248,496,496)
 const oval=(x,y,a,b)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 c.fillStyle=night?'#fffaec':'#fff7d8';oval(X,Y,night?17:35,night?17:35)
 function clouds(y,depth,col,n){
  c.fillStyle=col
  for(let i=0;i<n;i++){
   const x=rand()*w,b=y+rand()*depth
   for(let j=0;j<11;j++){
    const r=8+rand()*62,k=x+rand()*145,cy=b+rand()*15,hh=r*(j>3?.11:.29)
    oval(k,cy,r,hh);if(k>w-68)oval(k-w,cy,r,hh)
   }
  }
 }
 clouds(256,190,night?'#9497eb0b':dusk?'#ffdfb224':'#fffdf235',75)
 for(let row=0;row<4;row++){
  const y0=512+row*45
  c.fillStyle=t.peaks[row];c.beginPath();c.moveTo(0,h)
  for(let x=0;x<=w;x+=2){
   const a=x*Math.PI*2/w
   const y=y0+41*Math.sin(6*a+row*2.3)+19*Math.sin(11*a-row)+11*Math.cos(a*25+row)+5*Math.sin(a*46+row)+rand()*5
   c.lineTo(x,y)
  }
  c.lineTo(w,h);c.fill()
  if((night||dusk)&&row>=1){
   for(let i=0;i<170;i++){
    const x=rand()*w,y=y0+40+rand()*50,b=4+rand()*15,H=9+rand()*35
    c.fillStyle=t.peaks[row];c.fillRect(x,y-H,b,H)
    for(let p=1;p<b-1;p+=3)for(let j=1;j<H;j+=4){
     if(rand()<.56)continue
     c.fillStyle=rand()<.5?'#fff893b0':'#a5dcffad';c.fillRect(x+p,y-H+j,1.8,1.5)
    }
   }
   for(let i=0;i<2400;i++){
    c.fillStyle=rand()<.75?'#ffb66aab':'#ffffbac7';c.fillRect(rand()*w,y0+40+rand()*69,1+rand()*2,1.8)
   }
  }else clouds(y0+3,48,night?'#b0afe812':dusk?'#ffcc8c24':'#f6ffff42',68)
 }
 if(!dusk&&!night)clouds(425,64,'#fffbe625',55)
}

// One atlas shared by gantries, shops, hotels, warning panels and tunnel entrances.
export function highlandAtlas(t){
 const rnd=rng(3435),dark=t.night||t.dusk
 return texture(2048,2048,c=>{
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  function tile(i,col){
   c.setTransform(1,0,0,1,i%4*512,Math.floor(i/4)*256)
   rect(0,0,512,256,col)
  }
  const txt=(s,x,y,size,col='#fff',width=481)=>{
   c.font='bold '+size+'px sans-serif';c.fillStyle=col
   c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,width)
  }
  function frame(col='#fff',b=9){
   c.strokeStyle=col;c.lineWidth=6;c.strokeRect(b,b,512-b*2,256-b*2)
  }
  const path=(pts,col)=>{
   c.fillStyle=col;c.beginPath()
   for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
   c.closePath();c.fill()
  }
  for(let i=0;i<2;i++){
   tile(i,t.ink?'#fef3ce':'#ffdc21')
   for(let j=0;j<2;j++){
    const s=i?1:-1,x=129+j*252
    path([x-100*s,0,x+10*s,0,x+101*s,128,x+10*s,256,x-100*s,256,x-9*s,128],t.ink?'#e12a26':'#121419')
   }
  }
  const signs=[['Genting Highlands','Chin Swee'],['Awana SkyWay','Gohtong Jaya'],['Gohtong Jaya','Genting Sempah'],['Kuala Lumpur','Gombak']]
  signs.forEach(([a,b],i)=>{
   tile(2+i,i===3?'#007451':'#095096');frame()
   rect(26,28,57,35,'#f7cf42');txt('MY',54,46,24,'#141e32',52)
   txt('MALAYSIA',206,48,26,'#bce4ff')
   txt(a,209,114,57,'#fff',370);txt(b,209,188,47,'#fff',370)
   path([451,55,411,111,435,111,435,200,465,200,465,111,490,111],'#fff')
  })
  tile(6,'#ffca21');frame('#171a21')
  txt('AWAS',256,78,91,'#161721');txt('SELEKOH TAJAM',256,181,55,'#161721')
  tile(7,'#1b5184');frame();txt('GUNA GEAR',256,80,71);txt('RENDAH',256,174,72,'#ffde52')
  const shops=[['KOPITIAM','雲頂茶室','#b32925','#ffdda0'],['RESTORAN','美食中心','#076653','#fff8da'],['KEDAI RUNCIT','便利商店','#ffe076','#182e54'],['HOTEL','高原旅店','#30214f','#ff96bc']]
  shops.forEach(([en,cn,bg,ink],i)=>{
   tile(i+8,bg);frame(ink);txt(en,256,69,75,ink);txt(cn,256,173,81,ink)
  })
  tile(12,'#141922');txt('FINISH',256,127,119,'#edff62')
  tile(13,'#141922')
  for(let y=0;y<5;y++)for(let x=0;x<10;x++)if((x+y)%2===0)rect(x*51.2,y*51.2,52,52,'#ffffef')
  for(let n=0;n<2;n++){
   tile(14+n,'#282638')
   for(let i=0;i<6;i++){
    const x=i*86
    rect(x+5,5,75,240,rnd()<.53?'#f6c183':'#fbefc4')
    rect(x+5,5,75,25,'#fff4aa')
    for(let y=50;y<210;y+=40){
     rect(x+6,y,73,6,'#8c6856')
     for(let j=10;j<78;j+=14)rect(x+j,y-rnd()*14-9,10,15,['#d26445','#2c9676','#f7bf61','#9a555c'][(rnd()*4)|0])
    }
    rect(x+5,211,75,31,n?'#c44938':'#177366')
   }
  }
  // The colourful high-rise facade is painted once, not built window by window.
  for(let i=0;i<3;i++){
   tile(16+i,'#5c6682')
   const colors=['#e4514d','#ff9e29','#f7d947','#74b34d','#34aeae','#438aca','#7162cb','#e65e94']
   for(let x=0;x<16;x++)for(let y=0;y<12;y++){
    const X=x*32,Y=y*21.34
    rect(X,Y,33,22,t.ink?['#273356','#323c6a','#493561','#3e356e','#24355f','#27345a','#39335d','#283256'][((x>>1)+i*4+(y>>2))%8]:i===2?'#425069':colors[((x>>1)+i*4+(y>>2))%8])
    rect(X+4,Y+4,24,15,'#141d32aa')
    rect(X+6,Y+6,20,12,t.ink?(rnd()<.38?['#ffd47b','#ff9d63','#7ab2ff','#fff4d6'][rnd()*4|0]:'#10182f'):dark&&rnd()<.53?'#ffdb87':rnd()<.46?'#1e344c':'#4a6b81')
    rect(X+6,Y+6,20,2,'#ddfeff66')
    rect(X+15,Y+6,2,12,'#1f2a4c80')
   }
  }
  tile(19,'#15313a');frame('#94e1ce');txt('AWANA',256,87,102);txt('S K Y W A Y',256,187,44,'#7cf2db')
  tile(20,'#ae1d30');frame('#ffb650')
  txt('GENTING',256,94,101,'#fff8db');txt('H I G H L A N D S',256,188,44,'#ffdb75')
  tile(21,'#fff')
  for(let i=0;i<7;i++)rect(0,i*256/7,512,256/14,'#ea2e3a')
  rect(0,0,253,146,'#152472')
  function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  dot(93,73,56,'#ffde21');dot(112,73,52,'#152472')
  const star=[]
  for(let j=0;j<28;j++){
   const a=j*Math.PI/14,r=j%2?16:42
   star.push(156+r*Math.sin(a),73-r*Math.cos(a))
  }
  path(star,'#ffde21')
  tile(22,'#126450');frame();txt('TEROWONG',256,78,69);txt('GENTING',256,171,77)
  tile(23,'#888b84')
  for(let y=0;y<4;y++)for(let x=0;x<6;x++){
   const a=y*64,b=x*86
   rect(b+2,a+2,82,60,rnd()<.5?'#c9c8bb':'#bdbdb6')
   dot(b+40,a+30,5,'#8d8d88');rect(b+3,a+2,80,4,'#ffffff44')
  }
  tile(24,'#272c36');txt('PERLAHAN',256,129,144,'#fff8db')
  tile(25,'#ffdc16')
  for(let x=-112;x<620;x+=120)path([x,0,x+62,0,x-18,256,x-80,256],'#1d1d23')
  tile(26,'#ae2122');frame('#ffe3a5')
  txt('清 水 岩',256,86,98,'#ffe5a5');txt('CHIN SWEE',256,190,55,'#ffe5a5')
  tile(27,'#17283e');frame('#ff7641');txt('GOHTONG',256,80,92,'#fff1d5');txt('J A Y A',256,187,71,'#ff9c5a')
  tile(28,'#1a2335')
  for(let x=0;x<4;x++)for(let y=0;y<2;y++){
   const X=x*128,Y=y*128
   rect(X+8,Y+5,113,115,rnd()<.7?'#ffd269':'#ff9468')
   rect(X+11,Y+7,108,18,'#fffaac');rect(X+62,Y+5,5,115,'#383046')
  }
  tile(29,'#efe2c4');frame('#93231c');txt('KELUAR',256,128,98,'#ac281d')
  tile(30,'#efe2bb');frame('#933021')
  txt('SELAMAT',256,76,63,'#912426');txt('JALAN',256,168,83,'#912426')
  if(t.ink){
   tile(20,'#071936');frame('#76b2fb',7)
   rect(17,17,8,222,'#e64c39');rect(32,17,3,222,'#f3a35c')
   txt('GENTING',224,96,96,'#fffbe7',338)
   txt('雲 頂 高 原',243,186,46,'#9cceff',324)
   path([451,63,410,123,438,123,438,190,463,190,463,123,491,123],'#ffce68')
   // Staggered stone retaining wall. Painted bevels, seepage and moss.
   tile(23,'#192435')
   for(let y=0;y<7;y++)for(let x=-1;x<4;x++){
    const a=x*128+(y%2)*64,b=y*37
    rect(a+2,b+1,124,35,['#7c8797','#848da1','#9ba3ac','#727c92'][rnd()*4|0])
    rect(a+2,b+1,124,3,'#d3deed')
    rect(a+4,b+4,4,32,'#bacbcf')
    rect(a+6,b+30,118,6,'#2b324554')
    for(let j=0;j<13;j++)rect(a+4+rnd()*112,b+4+rnd()*23,3+rnd()*18,1+rnd()*6,rnd()<.6?'#1a242d29':'#f2e9f026')
   }
   for(let i=0;i<92;i++){
    const x=rnd()*509
    rect(x,0,rnd()*12+1,rnd()*159,'#08192936')
    rect(x,0,9,6+rnd()*52,'#36544d99')
    rect(x,251-rnd()*16,5,24,'#1f283055')
   }
   // The mirror disc samples an unused atlas tile.
   tile(30,'#ef5717')
   const glass=c.createLinearGradient(0,9,0,249)
   glass.addColorStop(0,'#a4d7ff');glass.addColorStop(.46,'#2a4776')
   glass.addColorStop(.47,'#0c1b33');glass.addColorStop(1,'#374567')
   rect(8,4,496,248,glass)
   path([0,140,205,114,240,119,85,187,5,235],'#142744')
   path([40,240,210,180,253,153,318,130,300,146,249,185,195,256],'#c8d7de')
   path([99,256,213,198,267,172,408,144,446,142,323,187,220,256],'#14213a')
   path([0,85,300,16,60,112],'#fafdfd6a')
   for(let i=0;i<5;i++)dot(257-i*i*8,143+i*17,3,'#ffb766')
  }
  tile(31,'#ffbe14');frame('#232127');txt('CURAM',256,129,103,'#211b19')
 })
}
