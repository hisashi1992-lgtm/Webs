// Paint within the existing 512 x 256 atlas cells. No per-shop textures.
export function signboard(c,i,place,h=256){
 const [type,name,cn,bg,ink]=[
  ['KEDAI KOPI','SIN HWA','新華茶室','#faf0cf','#a22b1e'],
  ['RESTORAN',place==='GOHTONG'?'STEAMBOAT':'NASI KANDAR',place==='GOHTONG'?'高原火鍋':'SELERA MAJU','#962021','#fff3bf'],
  ['PASAR MINI','SRI JAYA','便利商店','#046551','#fff8e2'],
  place==='GOHTONG'?['HOTEL','RIMBA','山城旅店','#23375b','#ffcc60']:['KEDAI ROTI','ROTI PANAS','麵包西餅','#ffbb44','#482318']
 ][i]
 c.save();c.scale(1,h/94)
 c.fillStyle=bg;c.fillRect(0,0,512,94)
 c.fillStyle=ink;c.fillRect(6,5,500,3);c.fillRect(6,86,500,3)
 c.textAlign='left';c.textBaseline='middle'
 const label=(s,x,y,size,w)=>{c.font='bold '+size+'px Arial,sans-serif';c.fillText(s,x,y,w)}
 label(type+'  •  '+place,18,22,19,280)
 label(name,15,60,52,295);label(cn,327,45,39,172)
 c.restore()
}

export function interior(c,food,dark){
 const r=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)}
 const wash=c.createLinearGradient(0,0,0,256)
 wash.addColorStop(0,dark?'#ffda90':'#b79a74');wash.addColorStop(1,'#443631')
 r(0,0,512,256,wash)
 for(let j=0;j<3;j++){
  const x=14+j*166
  r(x,10,130,7,'#fffde5');r(x,38,148,95,'#463c34')
  if(food){
   r(x+4,42,140,43,'#ffedbc')
   for(let k=0;k<4;k++){
    r(x+10+34*k,46,26,25,['#a54b24','#977427','#b53418','#597234'][k])
    r(x+10+34*k,75,25,4,'#83251a')
   }
   r(x,135,150,40,'#c0bab0');r(x,139,150,6,'#484248')
   for(const k of [12,98]){
    r(x+k,166,31,57,'#b12920');r(x+k+6,174,19,12,'#5e2519')
   }
   r(x+69,180,9,65,'#383439');r(x+15,179,120,10,'#eee1bf')
  }else{
   for(let k=0;k<5;k++){
    for(let b=0;b<9;b++)r(x+3+16*b,42+k*34,13,24,['#cb4934','#f6c158','#37977f','#f3e3c4'][(k+b+j)%4])
    r(x,66+k*34,148,7,'#38323a')
   }
   r(x,30,148,185,'#48789344');r(x+71,26,5,203,'#39393f')
  }
  r(x-12,0,10,256,'#413738')
 }
 r(0,242,512,14,'#373338')
}

export function upperFloor(c,dark){
 const r=(x,y,w,h,t)=>{c.fillStyle=t;c.fillRect(x,y,w,h)}
 r(0,0,512,256,dark?'#827172':'#e1d5bd')
 for(const x of [26,274]){
  r(x,33,214,163,'#504b47')
  for(let i=0;i<4;i++){
   const a=x+4+i*52
   r(a,39,48,151,dark&&i<2?'#ffd48c':'#385360')
   r(a,39,48,35,'#72909a');r(a,74,48,5,'#c5c1af')
   r(a,80,13,109,'#ffffff29')
  }
  r(x-6,196,222,9,'#f5e5c5');r(x-6,205,222,13,'#302b2644')
 }
 for(let j=0;j<25;j++)r(10+j*20,10,13,10,'#5a5146')
}
