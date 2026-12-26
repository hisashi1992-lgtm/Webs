import * as T from './lib/three.module.min.js'
import {texture,rng} from './geometry.js'
import {daySky} from './city-day.js'
import {loadSkyline} from './miharja.js'

// The view south of the CBD has a single fixed bearing. Continue just the
// low rooftops behind the player, so the landmark towers never repeat.
export function skyline(gpu,day=false){
 const photo=day?null:loadSkyline()
 const map=texture(4096,1024,(c,w,h)=>{
  const wash=c.createLinearGradient(0,0,0,580)
  wash.addColorStop(0,'#070a1c');wash.addColorStop(.74,'#233672')
  wash.addColorStop(.88,'#f49285');wash.addColorStop(1,'#162344')
  c.fillStyle=wash;c.fillRect(0,0,w,h)
  if(gpu){c.translate(w,0);c.scale(-1,1)}
  if(day)return daySky(c,w,h,rng(8811))
  if(!photo.naturalWidth)return
  const left=1370,right=left+1440
  c.drawImage(photo,left,256,1440,414)
  const piece=(x,width,sx,sw,flip)=>{
   c.save()
   c.translate(x+(flip?width:0),0)
   if(flip)c.scale(-1,1)
   c.drawImage(photo,sx,0,sw,photo.height,0,256,width,414)
   c.restore()
  }
  for(let i=0;i<6;i++){
   piece(left-285*(i+1),285,0,430,!(i%2))
   piece(right+285*i,285,photo.width-430,430,!(i%2))
  }
  const fade=c.createLinearGradient(0,256,0,318)
  fade.addColorStop(0,'#131f4c');fade.addColorStop(1,'#131f4c00')
  c.fillStyle=fade;c.fillRect(0,248,w,70)
 })
 const mesh=new T.Mesh(new T.CylinderGeometry(450,450,707,96,1,true),
  new T.MeshBasicMaterial({side:T.BackSide,map,fog:false,depthWrite:false}))
 mesh.renderOrder=-100
 return mesh
}

// A 4 x 8 sheet of illuminated facades, shops, trains and local direction signs.
export function cityAtlas(day=false,customize){
 const rand=rng(19393)
 return texture(2048,2048,c=>{
  function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
  function text(str,x,y,size,f='#fff',width=485){
   c.fillStyle=f;c.textAlign='center';c.font='bold '+size+'px Arial,sans-serif'
   c.fillText(str,x,y,width)
  }
  function tile(i,base,draw){
   c.save();c.translate((i%4)*512,Math.floor(i/4)*256)
   c.beginPath();c.rect(0,0,512,256);c.clip()
   rect(0,0,512,256,base);draw();c.restore()
  }
  function pane(x,y,w,h,on){
   const f=on?['#fff9cc','#ffbc70','#b7e6ff','#ffe2aa','#badede'][Math.floor(rand()*5)]:'#162543'
   rect(x,y,w,h,day?(on?'#94bfd8':'#436984'):f)
   rect(x,y,w,h*.22,'#10152855')
   if(on){
    rect(x+rand()*.33*w,y+2,w*.18,h-2,day?'#d5e7ef88':'#73496578')
    rect(x,y+h*.78,w,h*.22,'#07152e40')
   }
   rect(x+w*.5,y,2,h,'#17203c')
  }
  for(let i of [0,1,2,3,29])tile(i,(day?['#dcc9b8','#bbccd3','#719ab4','#3f6485']:['#72637c','#456281','#2b4765','#131b35'])[i]||'#a37962',()=>{
   const high=i===2||i===3,n=high?8:4,m=high?13:6
   for(let j=0;j<n;j++){
    const h=256/n,w=512/m,y=h*j
    rect(0,y,512,h*.8,'#0f153445')
    for(let k=0;k<m;k++){
     const x=k*w
     rect(x+1,y,w-2,h*.63,'#0d173792')
     pane(x+4,y+4,w-9,h*.61,rand()>.58)
     if(!high){
      rect(x+5,y+h*.48,17,14,'#9891a1')
      rect(x+7,y+h*.51,11,9,'#363851')
      rect(x+1,y,5,h,'#c1b4c199')
      rect(x+w-10,y+1,7,h*.82,'#101836bb')
      if(rand()<.36)rect(x+25,y+h*.63,25,14,rand()<.5?'#944c63':'#67799d')
     }
    }
    if(!high){
     for(let x=0;x<512;x+=8)rect(x,y+h*.61,1,18,'#121938')
     rect(0,y+h*.61,512,3,'#0a142c')
    }
    rect(0,y+h*.88,512,high?2:6,'#0b1537')
    rect(0,y+h*.85,512,2,high?'#547099':'#b3acb7')
    if(high&&i===3)rect(0,y+1,512,2,'#4feafa')
   }
  })
  const shops=[
   ['KEDAI KOPI',customize?'PUDU':'MIHARJA','#a82237','#ffedb8'],['RESTORAN','NASI KANDAR','#007477','#fff9b2'],
   ['BAKERI','ROTI PANAS','#ffb24c','#461022'],['MINI MARKET','PASAR MINI','#194a9b','#fffffa']
  ]
  shops.forEach(([small,name,col,ink],i)=>tile(4+i,'#24253a',()=>{
   rect(0,5,512,84,col);rect(0,8,512,3,ink)
   text(small,256,33,21,ink);text(name,256,80,51,ink)
   rect(0,92,512,5,'#fffddb')
   for(let j=0;j<8;j++){
    const x=64*j
    rect(x+3,102,58,141,i%2?'#c7e9ec':'#ffe5ac')
    for(let k=0;k<4;k++){
     rect(x+4,135+k*32,55,5,'#4d4862')
     for(let l=0;l<4;l++)rect(x+l*13+7,116+k*32,10,19,rand()<.45?'#bd453cc4':'#1237529c')
    }
    rect(x+3,185,58,60,'#03245299')
    rect(x,96,64,13,j%2?'#feead4':col)
   }
   rect(0,242,512,14,'#171e36')
  }))
  function arrow(x,y,d,ink){
   c.save();c.translate(x,y);c.rotate(d*Math.PI/4);c.lineWidth=13
   c.strokeStyle=ink;c.beginPath();c.moveTo(0,44);c.lineTo(0,-40)
   c.moveTo(-34,-6);c.lineTo(0,-40);c.lineTo(34,-6);c.stroke();c.restore()
  }
  const direction=[
   ['Taman Miharja','Jalan 1/93',0],['Jln Loke Yew','Pusat Bandar',0],
   ['Jln Chan Sow Lin','Pudu',-1],['Pusat Bandar','Jln Loke Yew',0],
   ['Jln Tun Razak','Sg Besi',-1],['Jln Hang Tuah','Stadium Merdeka',0],
   ['Pudu','Jln Cheras',1],['Kuala Lumpur','Pusat Bandar',0]
  ]
  direction.forEach(([a,b,turn],i)=>tile(8+i,i%2?'#007458':'#1152a2',()=>{
   c.lineWidth=7;c.strokeStyle='#e4faff';c.strokeRect(12,12,488,232)
   arrow(67,127,turn,'#fffef5')
   text(a,302,108,66,'#fff',353);text(b,302,187,54,'#fff6df',356)
   rect(135,128,327,3,'#c2effcb0')
  }))
  tile(16,'#f6f8ea',()=>{
   rect(0,0,512,26,'#ee8811');rect(0,230,512,26,'#ee8811')
   rect(12,56,143,140,'#ffac0f')
   text('AG12',83,147,55,'#202239',120);text('Miharja',333,163,89,'#101832',322)
  })
  tile(17,'#142448',()=>{
   rect(0,7,512,13,'#ffa923');text('LRT',256,142,132)
   text('MIHARJA',256,221,61,'#ffba38')
  })
  tile(18,'#ae2132',()=>{
   text('VIVA',256,155,166);text('H O M E',256,231,72,'#ffedcf')
  })
  tile(19,'#171f37',()=>{
   text('VIVATEL',256,141,109,'#f8df95')
   text('KUALA LUMPUR',256,210,49,'#ffeac5')
  })
  for(const i of [20,21])tile(i,'#ffbb24',()=>{
   c.save();if(i===20){c.translate(512,0);c.scale(-1,1)}
   for(let j=0;j<2;j++){
    const x=j*256
    c.fillStyle='#141525';c.beginPath();c.moveTo(x+25,0);c.lineTo(x+144,0)
    c.lineTo(x+235,128);c.lineTo(x+144,256);c.lineTo(x+25,256)
    c.lineTo(x+116,128);c.fill()
   }
   c.restore()
  })
  for(const [i,name] of [[22,'JALAN 1/93'],[23,'JALAN LOKE YEW'],[25,'JALAN 4/93']]){
   tile(i,'#1b4296',()=>{text(name,256,155,90,'#fff',468);rect(8,191,496,12,'#e5efff')})
  }
  tile(24,'#b9cedc',()=>{
   rect(0,6,512,23,'#5c728f');rect(0,167,512,18,'#c72844')
   rect(0,187,512,18,'#1c4393');rect(0,213,512,43,'#434c6d')
   for(let j=0;j<7;j++){
    const x=6+j*72
    if(j===1||j===5){rect(x,31,70,181,'#8f9fac');rect(x+33,31,3,181,'#171f42')}
    rect(x,55,62,93,'#17213d');pane(x+5,62,52,79,true)
   }
  })
  tile(26,'#141937',()=>{
   text('TAMAN',256,85,65,'#ffca7c')
   text('MIHARJA',256,201,116,'#f3f9ff',464);rect(0,230,512,8,'#f28c3a')
  })
  tile(27,'#1a2144',()=>{
   for(let x=0;x<512;x+=32)for(let y=0;y<2;y++)if((x/32+y)%2)rect(x,y*32,32,32,'#f7ffff')
   text('FINISH',256,204,121,'#e3ff54')
  })
  tile(28,'#efd0a0',()=>{
   for(let j=0;j<16;j++)rect(j*32,0,15,256,j%2?'#785349':'#482f38')
   rect(0,33,512,6,'#fbf5d6');rect(0,224,512,14,'#3f3851')
  })
  tile(30,'#151934',()=>{
   text('SELAMAT DATANG',256,71,42,'#fc9b38')
   text('KUALA LUMPUR',256,179,94,'#e7f7ff',478)
   rect(0,210,512,6,'#69d6fb')
  })
  tile(31,'#101328',()=>{
   text('PERLAHAN',256,159,99,'#ffb529',455)
   for(let y=0;y<255;y+=6)rect(0,y,512,2,'#21152299')
  })
  // Route-specific art replaces unused tiles without a second texture.
  customize?.({tile,c,day,text,rect,rand,arrow})
 })
}

// Palm fronds on cutout cards. The trunk is a separate tapered mesh.
export function fronds(){
 const random=rng(166)
 return texture(512,512,c=>{
  for(let i=0;i<23;i++){
   const sign=i%2?1:-1,reach=(.3+.67*random())*sign
   const tip=110+random()*250
   const point=t=>[256+reach*251*t,218+tip*t*t-2*t*(100+Math.abs(reach)*68)]
   const line=(a,b,w,col)=>{
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()
   }
   const color=['#113348','#17374a','#285156','#264953','#0e283b'][i%5]
   let last=point(0)
   for(let j=1;j<=40;j++){
    const t=j/40,a=point(t)
    line(last,a,6-t*4,color)
    const length=(26+random()*55)*Math.sin(Math.PI*t)**.65
    line(a,[a[0]+length*reach*.34,a[1]+length],3.8,random()<.78?color:'#356558')
    line(a,[a[0]+length*reach*.97,a[1]+length*.53],3.3,color)
    last=a
   }
  }
 })
}
