// Shared by the menu preloader and the 3D renderer, without loading Three.js on the menu.
let art
export function japanArt(){
 if(!art){
  art=['horizons.webp','shopfronts.webp'].map(name=>{
   const image=new Image()
   image.decoding='async';image.src=new URL(name,import.meta.url).href
   return image
  })
 }
 return art
}

// Four painted horizons. Mirror at the back and wrap the complete panorama
// around the camera. All near foliage, buildings and lamps are in world space.
export function horizon(c,w,h,id,mode){
 const pic=japanArt()[0]
 if(!pic.naturalWidth)return false
 const dark=mode==='night',day=mode==='day'
 const row=dark&&id!==4?2:day&&id!==4?1:[0,1,2,0,3,2][id],sh=pic.naturalHeight/4,sy=Math.round(row*sh)+3
 const height=[690,690,734,704,650,726][id],top=[102,131,143,110,126,145][id]
 const width=w/2,x=w/2-[1120,820,705,1440,1190,1355][id]
 for(const k of [-1,0,1]){
  c.save();c.translate(x+(k+(k?1:0))*width,0)
  if(k)c.scale(-1,1)
  c.drawImage(pic,0,sy,pic.naturalWidth,sh-6,0,top,width,height)
  c.drawImage(pic,0,sy,pic.naturalWidth,1,0,0,width,top)
  c.drawImage(pic,0,sy+sh-8,pic.naturalWidth,1,0,top+height,width,h-top-height)
  c.restore()
 }
 if(dark&&id===4){
  // Keep the ocean and headlands visible in moonlight.
  const wash=c.createLinearGradient(0,265,0,715)
  wash.addColorStop(0,'#030929ed');wash.addColorStop(.63,'#0c2563c8');wash.addColorStop(1,'#051736df')
  c.fillStyle=wash;c.fillRect(0,0,w,h)
  c.fillStyle='#bee2ffaf'
  for(let i=0;i<260;i++)c.fillRect((i*523)%w,200+(i*i*29)%214,1.7,1.7)
 }
 if(!dark&&(id===3||id===5)){
  const wash=c.createLinearGradient(0,215,0,765)
  wash.addColorStop(0,id===5?'#6d93cc51':'#f25d3720')
  wash.addColorStop(1,id===5?'#b6d9f6c4':'#fb7a3975')
  c.fillStyle=wash;c.fillRect(0,0,w,h)
 }
 if(dark||!day&&(id===2||id===0)){
  const moon=dark||id===2,X=w*.5-(moon?268:36),Y=moon?420:428,R=moon?26:29
  const g=c.createRadialGradient(X,Y,R*.6,X,Y,195)
  g.addColorStop(0,moon?'#c6effff5':'#fff3a8')
  g.addColorStop(.15,moon?'#7ec4ff75':'#ff9924ad')
  g.addColorStop(1,moon?'#4090ff00':'#ff662000')
  c.fillStyle=g;c.fillRect(X-195,Y-195,390,390)
  c.fillStyle=moon?'#f0fdff':'#fff6be';c.beginPath();c.arc(X,Y,R,0,Math.PI*2);c.fill()
  if(moon){
   c.save();c.clip();c.fillStyle='#8cb8e52e'
   for(let i=0;i<50;i++){
    const a=2.4*i,r=R*Math.sqrt(i/50)
    c.beginPath();c.arc(X+Math.cos(a)*r,Y+Math.sin(a)*r,1+i%7,0,Math.PI*2);c.fill()
   }
   c.restore()
  }
 }
 return true
}

// Shadow, midtones and the sunlit edges of each foliage cluster.
const cedar=['#071d25','#0e332e','#18513c','#437939','#a5b849']
const beech=['#102c31','#204937','#39733c','#72a43f','#e3dc6b']
const dusk=['#0a1026','#121831','#222444','#453659','#994958']
const plum=['#150f25','#271534','#492443','#823146','#d45a36']
const maple=['#341222','#701429','#ba2020','#f5481e','#ffb128']
const gold=['#411727','#892220','#e65314','#ff921a','#ffe04c']
const frost=['#0c1d3a','#173663','#335893','#8daed6','#e7f6ff']
const ice=['#0c1c3c','#254479','#5487bd','#c3dcf5','#ffffff']
export const passes=[
 {fog:0x966790,range:[24,225],dusk:true,street:'#474269',land:'#21223a',edge:'#9b98b5',brick:'#514964',leaves:[dusk,dusk,plum,dusk]},
 {fog:0xbacfcf,range:[23,224],street:'#626d83',land:'#274435',edge:'#cfdbd5',brick:'#74797a',leaves:[cedar,beech,beech,cedar]},
 {fog:0x253b70,range:[20,187],night:true,street:'#263558',land:'#12192e',edge:'#778eb2',brick:'#414e6c'},
 {fog:0xd1856f,range:[24,217],dusk:true,street:'#574052',land:'#521f28',edge:'#c5a596',brick:'#825e60',leaves:[maple,plum,gold,maple]},
 {fog:0xa1cfdf,range:[44,281],street:'#606f8a',land:'#284338',edge:'#dceae8',brick:'#627381',leaves:[cedar,beech,cedar,beech]},
 {fog:0x8caad0,range:[17,168],night:true,street:'#435c82',land:'#a6c8e7',edge:'#cee7ff',brick:'#788eb3',leaves:[frost,ice,frost,ice]}
]
