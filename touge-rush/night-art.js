// The painted sky is wrapped around the player. Terrain, wire and light
// positions use metres on the actual Genting route.
import {rng,texture} from './geometry.js'
import {loadValley} from './valley.js'

export const midnight={
 night:true,ink:true,fog:0x344e82,range:[24,208],
 tree:['#12273b','#102337','#18334b','#24435a','#0b172c'],
 land:'#142338',street:'#344569',edge:'#8294b7',brick:'#444e69'
}
const tau=Math.PI*2
function wash(c,x,y,r,stops){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 stops.forEach(([t,s])=>g.addColorStop(t,s))
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
// Keep the panorama local. Drawing it in alternating directions joins the
// horizon on both sides of the cylinder without a seam at the wrap.
export function nightSky(c,w,h){
 const vista=loadValley()
 if(!vista.complete||!vista.naturalWidth)return false
 const rnd=rng(7629),start=w*.5-1440,width=w/2
 for(let i=-1;i<=1;i++){
  c.save()
  c.translate(start+i*width+(i?width:0),0)
  if(i)c.scale(-1,1)
  c.drawImage(vista,0,37,width,824)
  c.drawImage(vista,0,0,vista.width,1,0,0,width,37)
  c.drawImage(vista,0,vista.height-1,vista.width,1,0,861,width,h-861)
  c.restore()
 }
 // A single light source sits above the eastern ridge.
 const mx=w*.5-316,my=419
 wash(c,mx,my,215,[[0,'#e6fbff'],[.15,'#77baff70'],[.58,'#5caffe23'],[1,'#5489f500']])
 wash(c,mx,my,55,[[0,'#f7ffff'],[.48,'#e2faff'],[.54,'#ace3ffd0'],[1,'#93e4ff00']])
 c.save();c.beginPath();c.arc(mx,my,27,0,tau);c.clip()
 for(let i=0;i<95;i++){
  const a=rnd()*tau,r=13+rnd()*14
  c.fillStyle='#79ace51b';c.beginPath();c.arc(mx+Math.cos(a)*r,my+Math.sin(a)*r,1+rnd()*8,0,tau);c.fill()
 }
 c.restore()
 return true
}

// Four cutouts on one sheet. The opaque core and small clusters on the
// silhouette give the trees depth even when several layers overlap in a bend.
export function treeline(palette){
 const rand=rng(86071)
 return texture(2048,1024,c=>{
  for(let t=0;t<4;t++){
   c.save();c.translate(512*t,0);c.beginPath();c.rect(3,4,506,1016);c.clip()
   const pine=t<2,shrub=t===3
   const branch=(x,y,u,v,w,col)=>{
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
   }
   const bark='#080f24'
   if(!shrub){
    branch(255,1020,257,383,pine?24:36,bark);branch(257,644,253,62,12,bark)
    branch(247,984,250,482,4,'#293956');branch(262,1002,260,670,3,'#162738')
   }
   function leaves(x,y,w,h,level,lean){
    const colors=palette?palette[t]:t===1?['#081225','#091a2b','#122c3b','#204355','#396075']:
     t===3?['#080f20','#0b1e2c','#163344','#214b50','#3a6361']:
     ['#060d20','#0b172b','#11253e','#1b374f','#305370']
    const cluster=(u,v,r,s,ink)=>{
     c.fillStyle=ink;c.beginPath();c.ellipse(u,v,r,s,lean,0,tau);c.fill()
    }
    cluster(x,y,.78*w,h*.65,colors[level])
    for(let i=0;i<35;i++){
     let k=rand()*2-1,f=rand()*2-1
     if(k*k+f*f>1)continue
     const u=x+k*w,b=y+f*h+k*w*lean
     const col=colors[Math.min(4,level+(f<-.28?1:0)+(rand()>.91?1:0))]
     cluster(u,b,(.07+rand()*.19)*w,.13*h+3,col)
     for(let j=0;j<3;j++){
      const d=u+(rand()-.5)*w*.75,z=b+(rand()-.5)*h*.8
      branch(d,z,d+rand()*14-8,z+rand()*14,1+rand()*5,col)
     }
    }
   }
   if(pine){
    for(let i=0;i<38;i++){
     let k=i/38,x=253+12*Math.sin(i*3),y=738-k*690,w=(1-k*.88)*(146+rand()*63)
     for(const f of [-1,1]){
      const drop=28+rand()*68
      branch(x,y,x+f*w,y+drop,5,bark)
      for(let j=0;j<4;j++){
       const l=(j+.3)/4
       leaves(x+f*w*l,y+drop*l,w*.36,20+rand()*27,j===3&&rand()>.4?2:j===0?0:1,f*.25)
      }
     }
    }
   }else{
    const count=shrub?65:38
    for(let j=0;j<count;j++){
     const a=j*2.39,r=Math.sqrt(rand()),x=256+176*r*Math.cos(a),y=(shrub?535:362)+(shrub?356:243)*r*Math.sin(a)
     if(!shrub)branch(256,y+134,x,y,4+rand()*8,bark)
     leaves(x,y,55+rand()*45,54+rand()*72,j<10?0:y<289||j%4===2?2:1,rand()*.8-.4)
    }
    if(shrub)for(let j=0;j<18;j++)leaves(93+rand()*326,805+rand()*94,57,84,0,0)
   }
   c.restore()
  }
 })
}

export function lightMap(){
 return texture(128,128,c=>{
  wash(c,64,64,63,[[0,'#fffffd'],[.04,'#fff9cd'],[.1,'#ffdc97b8'],[.24,'#ffba5a5b'],[.5,'#ffab5426'],[1,'#ffa24300']])
  wash(c,64,64,8,[[0,'#ffffff'],[1,'#ffffd900']])
  c.translate(64,64);c.scale(1,.042)
  wash(c,0,0,63,[[0,'#fffddb'],[.28,'#fffbc27f'],[1,'#ffad5b00']])
 })
}
