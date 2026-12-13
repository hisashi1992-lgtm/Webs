import * as T from './lib/three.module.min.js'
import {Renderer} from './render.js'
import {materials,random} from './materials.js'
import {buildTrack,crew} from './world.js'
import {fleet} from './mesh.js'
import {formula,farCar,shadow} from './car.js'
import {point,delta,mix,clamp,circuit} from './track.js'

const PI=Math.PI,rad=PI/180
const screenPos=new T.Vector3(),temp=new T.Object3D()
function pose(obj,c,loc,spin=0,steer=0,lift=0){
 obj.position.set(loc.x,loc.y+.037+lift,loc.z)
 obj.rotation.set(Math.atan(loc.grade),loc.yaw+spin-steer,0,'YXZ')
}
function buildFleet(materials){
 const paint=materials.plain.clone()
 paint.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',T.ShaderChunk.color_vertex.replace('vColor.xyz *= instanceColor.xyz;', 'if (vColor.r > vColor.g * 2.0) vColor.xyz = vColor.rrr * instanceColor.xyz;'))
 }
 return [formula(materials,0xff0000,1).children[0],farCar(0xff0000).mesh(paint)].map(model=>fleet(model,paint,19))
}
export class View{
 constructor(){
  this.renderer=new Renderer(document.getElementById('view'))
  this.scene=new T.Scene();this.camera=new T.PerspectiveCamera(52,1,.25,500)
  this.sky=document.getElementById('sky').getContext('2d',{alpha:false})
  this.fx=document.getElementById('fx').getContext('2d')
  this.mist=document.createElement('canvas');this.mist.width=this.mist.height=64
  let g=this.mist.getContext('2d'),spray=g.createRadialGradient(32,32,0,32,32,31)
  spray.addColorStop(0,'#e8f6ff48');spray.addColorStop(.5,'#dceeff1a');spray.addColorStop(1,'#d5eaff00')
  g.fillStyle=spray;g.fillRect(0,0,64,64)
  this.loc={};this.ahead={};this.behind={};this.bot={};this.shake=0;this.open=0;this.particles=[]
 }
 async init(r){
   if(!this.initialized){await this.renderer.init();this.initialized=true}
   if(this.m){
    const unique=new Set(Object.values(this.m).filter(m=>m.isMaterial))
    this.scene.traverse(o=>{
      if(o.material)unique.add(o.material)
      if(o.isInstancedMesh)o.dispose()
      o.geometry?.dispose()
    })
    const textures=new Set()
    for(const mat of unique){if(mat.map)textures.add(mat.map);mat.dispose()}
    for(const map of textures)map.dispose()
    this.scene.clear();this.renderer.clearScene();this.skyTexture=null
    this.track=this.field=this.instances=this.mechanic=this.players=this.m=null
   }
   const m=this.m=await materials(r.p)
   this.track=buildTrack(m,r.p.color);this.scene.add(this.track.world)
   this.mechanic=crew(m,r.p.color);this.scene.add(this.mechanic.team)
   this.players=['Soft','Hard'].map(tyre=>formula(m,r.p.color,0,tyre,r.p))
   this.scene.add(...this.players)
   this.accelerated=!!this.renderer.gpu
   if(this.accelerated){
    this.instances=buildFleet(m)
    this.scene.add(...this.instances)
    this.scene.traverse(o=>{if(o.geometry)delete o.geometry.userData.source})
   }
   let sh=shadow(m)
   this.field=r.cars.map(c=>{
     let mark=sh.clone();this.scene.add(mark)
     if(this.accelerated||c===r.p)return {mark,color:new T.Color(c.color)}
     let main=formula(m,c.color,1),lod=farCar(c.color).mesh(m.plain)
     this.scene.add(main,lod)
     return {mark,main,lod}
   })
   this.resize();this.reset(r)
 }
 reset(r){
  this.particles.length=0;this.open=0;this.camX=r.p.x;this.boost=0
  this.far=this.accelerated?(r.rain?335:540):(r.rain?265:376)
  this.scene.fog=new T.Fog(r.rain?0x9ba1ad:circuit.id==='yas'?0xe5afa0:0xbed3df,.16*this.far,this.far)
  this.camera.far=this.far+24
  this.camera.updateProjectionMatrix()
  if(this.skyTexture==null||this.previousWet!==r.rain)this.skyTexture=skyTexture(this.m.sky,r.rain)
  this.previousWet=r.rain
  this.track.world.traverse(c=>{if(c.material===this.m.wet||c.material===this.m.road)c.material=r.rain?this.m.wet:this.m.road})
  document.body.classList.toggle('rain',r.rain)
 }
 resize(){
  let w=innerWidth,h=innerHeight
  this.camera.aspect=w/h;this.camera.updateProjectionMatrix()
  this.renderer.resize()
  for(let ctx of [this.sky,this.fx]){
    ctx.canvas.width=w;ctx.canvas.height=h
  }
 }
 draw(r,dt){
   const p=r.p,cam=this.camera,loc=point(p.s,p.x,this.loc),ar=cam.aspect,boost=p.v/350
   const pit=r.pit==='stop'
   this.camX=mix(this.camX,clamp(p.x,-8.3,r.pit?18:8.3),1-Math.exp(-9*dt))
   this.boost=mix(this.boost,r.drs?1:0,1-Math.exp(-dt*4.7))
   const dist=7.15+.57*boost+Math.max(0,1.07-ar)*3.9
   const dest=point(p.s+clamp(p.v*.022,2.5,8),0,this.ahead)
   const yaw=loc.yaw+Math.atan2(Math.sin(dest.yaw-loc.yaw),Math.cos(dest.yaw-loc.yaw))*.39
   const height=clamp(2.82-(ar-1.4)*.34,2.57,3.1)+.24*boost
   const shake=r.flash*clamp(p.v/160,.24,1)
   const diff=clamp(this.camX-p.x,-1.5,1.5)
   cam.position.set(loc.x+Math.sin(yaw)*dist-loc.fz*diff,loc.y+height-dist*loc.grade+shake*(Math.random()-.5),loc.z+Math.cos(yaw)*dist+loc.fx*diff)
   // When the outside wall curves across the camera path, bring the camera
   // inside the fence and keep the car framed.
   let adjust=0
   if(!r.pit&&Math.abs(p.x)>6.5){
    const back=point(p.s-dist,0,this.behind)
    const side=(cam.position.z-back.z)*back.fx-(cam.position.x-back.x)*back.fz
    const move=clamp(side,-9.74,9.74)-side
    cam.position.x-=back.fz*move;cam.position.z+=back.fx*move;adjust=Math.atan2(move,dist)
   }
   let pitch=.207+(ar<1?.018:0)
   cam.rotation.set(-pitch+Math.atan(loc.grade),yaw+adjust-.026*r.steer+shake*(Math.random()-.5)*.021,clamp(loc.k*p.v/530,-.011,.011)+r.steer*.009,'YXZ')
   let fov=clamp(54+(1.68-ar)*4,52,63)+3.6*boost+this.boost*2
   if(Math.abs(fov-cam.fov)>.02){cam.fov=fov;cam.updateProjectionMatrix()}
   this.track.show(p.s,loc,this.far)
   this.mechanic.update(r)
   const idx=r.tyre==='Hard'?1:0,car=this.players[idx]
   this.players[1-idx].visible=false;car.visible=true
   let steer=clamp(p.vx/(Math.max(60,p.v)/3.6)*.55,-.15,.15)+r.slip*.047
   if(r.pit)steer=0
   pose(car,p,loc,r.spinYaw,steer,pit?.12*Math.min(1,r.stop*4,(2.2-r.stop)*4):0)
   car.userData.polish(loc.yaw+r.spinYaw)
   car.rotation.z=clamp(-loc.k*p.v/210,-.035,.035)+r.steer*.026
   this.open=mix(this.open,r.drs?1:0,1-Math.exp(-dt*10))
   car.userData.wing.rotation.x=-1.43*this.open
   car.userData.rear.visible=!!(p.braking||(r.rain||r.pit)&&r.time%1<.43)
   let swap=pit?Math.sin(Math.PI*clamp((2.2-r.stop-.39)/1.37,0,1)):0
   for(let j=0;j<2;j++)car.userData.rotors[j].position.x=(j?-1:1)*swap*.405
   if(this.accelerated)for(const g of this.instances)g.count=0
   for(let c of r.cars){
    let f=this.field[c.id]
    if(c===p){pose(f.mark,c,loc,r.spinYaw,steer);continue}
    let gap=delta(c.s-p.s),on=gap>=-7&&gap<this.far-12,near=gap<70
    if(!this.accelerated){f.main.visible=on&&near;f.lod.visible=on&&!near}
    f.mark.visible=on&&gap<100
    if(!on)continue
    const a=point(c.s,c.x,this.bot)
    const drift=clamp(c.vx/Math.max(20,c.v/3.6),-.1,.1)
    if(this.accelerated){
     let g=this.instances[near?0:1]
     pose(temp,c,a,0,drift);temp.updateMatrix()
     g.setMatrixAt(g.count,temp.matrix);g.setColorAt(g.count++,f.color)
    }else pose(near?f.main:f.lod,c,a,0,drift)
    if(f.mark.visible)pose(f.mark,c,a,0,drift)
   }
   if(this.accelerated)for(let g of this.instances){
    g.visible=!!g.count
    if(g.count){g.instanceMatrix.needsUpdate=true;g.instanceColor.needsUpdate=true}
   }
   this.paintSky(yaw,pitch-Math.atan(loc.grade),cam.fov)
   this.renderer.render(this.scene,cam)
   this.effects(r,dt,car)
 }
 paintSky(yaw,pitch,fov){
   const ctx=this.sky,W=ctx.canvas.width,H=ctx.canvas.height,sky=this.skyTexture
   const focal=H/(2*Math.tan(fov*rad/2)),horizon=H*.5-Math.tan(pitch)*focal
   const width=Math.ceil(focal*5.14),ht=width*.5
   const left=-(.515-(yaw+1.434)/6.2832)*width+W*.5
   const top=horizon-ht*.50
   for(let i=-1;i<=1;i++){
    let x=Math.floor(left+i*width)
    if(x<W&&x+width>=0){
     const l=Math.max(0,x),r=Math.min(W,Math.ceil(x+width)),bottom=Math.ceil(H*.62)
     ctx.drawImage(sky,(l-x)*sky.width/width,-top*sky.height/ht,(r-l+.4)*sky.width/width,bottom*sky.height/ht,l,0,r-l+.4,bottom)
    }
   }
 }
 effects(r,dt,car){
   const ctx=this.fx,w=ctx.canvas.width,h=ctx.canvas.height
   ctx.clearRect(0,0,w,h)
   if(r.rain){
    ctx.strokeStyle='rgba(206,232,255,.45)';ctx.lineWidth=1.15;ctx.beginPath()
    for(let j=0;j<Math.min(235,w*.18);j++){
     let x=Math.random()*w,y=Math.random()*h
     ctx.moveTo(x,y);ctx.lineTo(x+(x-w*.53)*(.02+r.p.v*.00018),y+5+Math.random()*16)
    }
    ctx.stroke()
   }
   if(r.rain&&r.p.v>60){
  
     for(let c of r.cars){
      if(c===r.p)continue
      let gap=delta(c.s-r.p.s)
      if(gap<3||gap>45)continue
      const q=point(c.s-1.83,c.x,this.bot)
      screenPos.set(q.x,q.y+.25,q.z).project(this.camera)
      let sx=(screenPos.x+1)*w*.5,sy=(1-screenPos.y)*h*.5,size=h/(gap+6)
      for(let j=0;j<10;j++){
        let dir=j%2?1:-1
        let u=(r.time*2.4+j*.138)%1,k=size*(.62+u*.9)
        ctx.drawImage(this.mist,sx+dir*size*(.72+u*.6)-k*.5,sy+size*u*.26-k*.38,k,k*.7)
      }
     }
   }
   if(r.sparks||r.flash>.2){
     for(let j=0;j<5;j++){
       let side=Math.random()<.5?-1:1
       screenPos.set(side*(.24+Math.random()*.52),.132,2.46).applyMatrix4(car.matrixWorld).project(this.camera)
       this.particles.push({x:(screenPos.x+1)*w/2,y:(1-screenPos.y)*h/2,vx:side*(.12+Math.random()*.57)*h,vy:(Math.random()-.72)*h,life:.14+Math.random()*.19})
     }
   }
   ctx.lineWidth=Math.max(1.1,h*.0024);ctx.globalCompositeOperation='lighter'
   for(let i=this.particles.length-1;i>=0;i--){
    let a=this.particles[i]
    ctx.strokeStyle=a.life>.21?'#fff4a7':a.life>.12?'#ffb129':'#fc4b0e'
    ctx.beginPath();ctx.moveTo(a.x,a.y)
    a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=3.6*h*dt;a.life-=dt
    ctx.lineTo(a.x+.018*a.vx,a.y+.018*a.vy);ctx.stroke()
    if(a.life<=0)this.particles.splice(i,1)
   }
   ctx.globalCompositeOperation='source-over'
   if(r.flash>0){
    let f=ctx.createRadialGradient(w*.5,h*.5,h*.22,w*.5,h*.5,w*.56)
    f.addColorStop(0,'rgba(255,25,8,0)');f.addColorStop(1,'rgba(255,25,8,'+r.flash+')');ctx.fillStyle=f;ctx.fillRect(0,0,w,h)
   }
 }
}
function skyTexture(img,rain){
 const c=document.createElement('canvas');c.width=3072;c.height=1536
 const g=c.getContext('2d')
 g.filter=rain?'saturate(.17) brightness(.77) contrast(1.17)':'saturate(1.3) contrast(1.1)'
 g.drawImage(img,0,0,c.width,c.height);g.filter='none'
 const grad=g.createLinearGradient(0,405,0,790)
 const colors=rain?['#1e25486b','#263b565e','#8290a8bb','#a3a8bb']:circuit.id==='yas'?['#1b175496','#62337075','#f755307e','#ffbb83ed']:['#1b4d83b0','#468fd7a7','#8cb1dca1','#c5dcebe8']
 colors.forEach((a,i)=>grad.addColorStop([0,.47,.84,1][i],a));g.fillStyle=grad;g.fillRect(0,0,c.width,c.height)
 if(!rain){
  const sun=g.createRadialGradient(1612,701,0,1612,701,203)
  sun.addColorStop(0,'#fffbee');sun.addColorStop(.055,'#fffcea');sun.addColorStop(.067,'#ffec98');sun.addColorStop(.22,'#ff9f247e');sun.addColorStop(1,'#fe800000')
  g.fillStyle=sun;g.fillRect(1350,480,530,456)
 }
 // A seamless, layered horizon baked once into the sky, independent of mesh LOD.
 const rand=random(594),yas=circuit.id==='yas',alpine=circuit.id==='spielberg'
 for(let j=0;j<3;j++){
  const peak=alpine?117:yas?19:circuit.id==='monza'?36:71
  const haze=rain?['#727f954d','#62778a68','#515d7280']:yas?['#986e7e44','#82627d70','#68567669']:['#6377a044','#516b8b63','#38547080']
  g.fillStyle=haze[j];g.beginPath();g.moveTo(0,1024)
  for(let i=0;i<=768;i++){
    let t=i*2*Math.PI/768
    const y=783+j*9-peak*(.47+.19*Math.sin(7*t+j)+.23*Math.cos(13*t-j)+.08*Math.sin(24*t)+.04*Math.cos(83*t)-.07*rand())
    g.lineTo(i*4,y)
    if(yas&&i%3===0){
      const h=rand()**2*40+j*3
      g.fillRect(i*4,y-h,6+rand()*12,h+5)
      if(h>28){g.fillRect(i*4+4,y-h-7,1,7);g.fillStyle='#ffddb99a';g.fillRect(i*4+4,y-h-8,1,1);g.fillStyle=haze[j]}
    }
  }
  g.lineTo(3072,1024);g.closePath();g.fill()
 }
 return c
}
