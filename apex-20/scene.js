import {Rain} from './weather.js'
import {onboard,Mirrors} from './onboard.js'
import {kits} from './livery.js'
import {teams} from './grid.js'
import {lod} from './engine.js'
import * as T from 'three/src/Three.js'
import {Renderer} from './render.js'
import {materials,random} from './materials.js'
import {buildTrack,crew} from './world.js'
import {fleet} from './mesh.js'
import {formula,farCar,shadow,rearLivery} from './car.js'
import {point,delta,mix,clamp,circuit} from './track.js'

// Small, premade flares are composited only at projected light positions.
function flare(red=false,reflection=false){
 const c=document.createElement('canvas')
 c.width=128;c.height=128
 const g=c.getContext('2d'),rand=random(954)
 const tint=red?'255,23,7':'167,201,255'
 function glow(radius,brightness){
   const radial=g.createRadialGradient(64,64,0,64,64,radius)
   for(const [at,b] of [[0,1],[.07,.85],[.18,.43],[.4,.16],[.7,.054],[1,0]])
     radial.addColorStop(at,'rgba('+tint+','+b*brightness+')')
   g.fillStyle=radial;g.fillRect(0,0,128,128)
 }
 glow(64,reflection?.99:.91)
 if(reflection){
   g.globalCompositeOperation='destination-out'
   for(let y=0;y<128;y++){
    g.fillStyle='rgba(0,0,0,'+rand()**2*.83+')';g.fillRect(0,y,128,1)
   }
 }else{
   g.translate(0,64);g.scale(1,.064);g.translate(0,-64);glow(64,.98)
 }
 return c
}
const PI=Math.PI,rad=PI/180
const screenPos=new T.Vector3(),temp=new T.Object3D(),inverse=new T.Quaternion()
function pose(obj,c,loc,spin=0,steer=0,lift=0){
 obj.position.set(loc.x,loc.y+.037+lift,loc.z)
 obj.rotation.set(Math.atan(loc.grade),loc.yaw+spin-steer,-loc.bank,'YXZ')
}
function buildFleet(materials){
 const paint=materials.plain.clone()
 paint.onBeforeCompile=shader=>{
  const replace=T.ShaderChunk.color_vertex.replace('vColor.xyz *= instanceColor.xyz;',`
    if(vColor.r > 2.0*vColor.g) vColor.xyz = vColor.rrr * instanceColor.xyz;
    else if(vColor.g > 2.0*vColor.r && vColor.b > 2.0*vColor.r) vColor.xyz = vColor.ggg * wingPaint;
    else if(vColor.g > 2.0*vColor.r) vColor.xyz = vColor.ggg * coverPaint;
    else if(vColor.b > 2.0*vColor.r) vColor.xyz = vColor.bbb * flashPaint;
  `)
  shader.vertexShader='attribute vec3 coverPaint;\nattribute vec3 wingPaint;\nattribute vec3 flashPaint;\n'+shader.vertexShader.replace('#include <color_vertex>',replace)
 }
 const tiers=[formula(materials,0xff0000,.5).children[0],formula(materials,0xff0000,1).children[0],farCar(0xff0000).mesh(paint)]
 return tiers.map(model=>{
   const mesh=fleet(model,paint,19)
   for(const key of ['coverPaint','flashPaint','wingPaint'])
    mesh.geometry.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(19*3),3).setUsage(T.DynamicDrawUsage))
   return mesh
 })
}
export class View{
 constructor(){
  this.renderer=new Renderer(document.getElementById('view'))
  this.onboard=false;this.onCar=false
  this.mirrors=new Mirrors();this.shiftLights=0
  this.scene=new T.Scene();this.camera=new T.PerspectiveCamera(52,1,.25,500)
  this.sky=document.getElementById('sky').getContext('2d',{alpha:false})
  this.fx=document.getElementById('fx').getContext('2d')
  this.mist=document.createElement('canvas');this.mist.width=this.mist.height=64
  let g=this.mist.getContext('2d'),spray=g.createRadialGradient(32,32,0,32,32,31)
  spray.addColorStop(0,'#e8f6ff48');spray.addColorStop(.5,'#dceeff1a');spray.addColorStop(1,'#d5eaff00')
  g.fillStyle=spray;g.fillRect(0,0,64,64)
  this.startCount=0
  this.headlight=flare();this.tail=flare(true);this.reflection=flare(true,true)
  this.loc={};this.ahead={};this.behind={};this.bot={};this.shake=0;this.open=0;this.particles=Array.from({length:96},()=>({x:0,y:0,vx:0,vy:0,life:0}));this.cursor=0
  this.lens=new T.Frustum();this.combined=new T.Matrix4();this.ball=new T.Sphere(new T.Vector3(),3.45)
 }
 async init(r){
   if(!this.initialized){await this.renderer.init();this.initialized=true}
   if(this.m){
    const unique=new Set(Object.values(this.m).filter(m=>m?.isMaterial))
    this.scene.traverse(o=>{
      if(o.material)unique.add(o.material)
      if(o.isInstancedMesh)o.dispose()
      o.geometry?.dispose()
    })
    const textures=new Set()
    for(const mat of unique){if(mat.map)textures.add(mat.map);if(mat.envMap)textures.add(mat.envMap);mat.dispose()}
    for(const map of textures)map.dispose()
    this.scene.clear();this.renderer.clearScene();this.skyTexture=null
    this.track=this.field=this.instances=this.mechanic=this.player=this.m=null
   }
   this.accelerated=!!this.renderer.gpu
   const m=this.m=await materials(r.p,this.accelerated)
   this.track=buildTrack(m,r.p.color,!this.accelerated);this.scene.add(this.track.world)
   this.mechanic=crew(m,r.p.color,teams[r.p.team].trim);this.scene.add(this.mechanic.team)
   this.player=formula(m,r.p.color,0,'Soft',r.p)
   this.cockpit=onboard(m,r.p)
   this.cockpit.visible=false
   this.player.add(this.cockpit);this.scene.add(this.player)
   this.onCar=false
   if(this.accelerated){
    this.sun=new T.DirectionalLight(0xfff4d9,2.05);this.sun.position.set(4,9,-2)
    this.fill=new T.HemisphereLight(0xd4e5ff,0x514865,1.08)
    this.scene.add(this.sun,this.fill)
    this.instances=buildFleet(m)
    this.scene.add(...this.instances)

   }
   const sh=shadow(m),models=new Map()
   this.shadows=this.accelerated?fleet(sh,m.alpha,r.cars.length):null
   if(this.shadows){this.shadows.renderOrder=1;this.scene.add(this.shadows)}
   this.field=r.cars.map(c=>{
     const mark=this.shadows?new T.Object3D():sh.clone()
     const f={mark,color:new T.Color(c.color),level:2,cover:new T.Color(kits[c.team][6]),
              flash:new T.Color(teams[c.team].trim),wing:new T.Color(kits[c.team][7])}
     if(!this.shadows)this.scene.add(mark)
     if(c!==r.p){
       const plate=rearLivery(m,c)
       f.mount=new T.Group();f.mount.add(plate);this.scene.add(f.mount)
       f.plate=plate
       if(!this.accelerated){
         if(!models.has(c.color))models.set(c.color,[formula(m,c.color,.5,'Soft',c),formula(m,c.color,1,'Soft',c),farCar(c.color).mesh(m.plain)])
         f.models=models.get(c.color).map(o=>o.clone())
         this.scene.add(...f.models)
       }
     }
     return f
   })
   if(this.accelerated)this.scene.traverse(o=>{if(o.geometry)delete o.geometry.userData.source})
   this.resize();this.reset(r)
 }
 reset(r){
  for(const a of this.particles)a.life=0
  for(const f of this.field)f.level=2
  this.cursor=0;this.open=0;this.camX=r.p.x;this.boost=0
  this.far=this.accelerated?(r.rain?335:540):(r.rain?265:376)
  this.scene.fog=new T.Fog(r.night?(r.rain?0x48546b:0x333a61):r.rain?0x9ba1ad:circuit.id==='yas'?0xe5afa0:0xbed3df,.16*this.far,this.far)
  this.camera.far=this.far+24
  this.camera.updateProjectionMatrix()
  if(this.skyTexture==null||this.previousWet!==r.rain||this.previousNight!==r.night)this.skyTexture=skyTexture(this.m.sky,r.rain,r.night)
  this.previousNight=r.night
  if(this.sun){this.sun.color.setHex(r.night?0xe1ecff:0xffefcc);this.sun.intensity=r.night?1.45:2.2}
  document.body.classList.toggle("night",r.night)
  this.previousWet=r.rain
  if(r.rain&&!this.rainFX)this.rainFX=new Rain()
  this.track.light(r.night,r.rain)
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
 draw(r,dt,alpha=1){
   const quality=this.renderer.quality
   const p=r.p,s=mix(p.prevS,p.s,alpha),x=mix(p.prevX,p.x,alpha)
   const cam=this.camera,loc=point(s,x,this.loc),ar=cam.aspect,boost=p.v/350
   const pit=r.pit==='stop'
   this.camX=mix(this.camX,clamp(p.x,-8.3,r.pit?18:8.3),1-Math.exp(-9*dt))
   this.boost=mix(this.boost,r.drs?1:0,1-Math.exp(-dt*4.7))
   const dist=7.15+.57*boost+Math.max(0,1.07-ar)*3.9
   const dest=point(s+clamp(p.v*.022,2.5,8),0,this.ahead)
   let yaw=loc.yaw+Math.atan2(Math.sin(dest.yaw-loc.yaw),Math.cos(dest.yaw-loc.yaw))*.39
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
   this.track.show(s,loc,this.far,p.v,quality)
   this.mechanic.update(r)
   const car=this.player
   car.userData.compound(r.tyre)
   let steer=clamp(p.vx/(Math.max(60,p.v)/3.6)*.55,-.15,.15)+r.slip*.047
   if(r.pit)steer=0
   pose(car,p,loc,r.spinYaw,steer,pit?.12*Math.min(1,r.stop*4,(2.2-r.stop)*4):0)
   // Vary the clearcoat with the actual nearby floodlights in track space.
   const pool=r.night?this.track.illumination(s,x):1
   if(this.accelerated){
     this.m.paint.envMapIntensity=.78+pool*.53
     this.m.trim.color.setScalar(.62+pool*.47)
   }else if(!this.onboard||pit||r.spin)car.userData.polish(loc.yaw+r.spinYaw,pool)
   car.rotation.z=-loc.bank+clamp(-loc.k*p.v/210,-.035,.035)+r.steer*.026
   this.open=mix(this.open,r.drs?1:0,1-Math.exp(-dt*10))
   car.userData.wing.rotation.x=-1.43*this.open
   car.userData.rear.visible=!!(p.braking||(r.rain||r.pit)&&r.time%1<.43)
   let swap=pit?Math.sin(Math.PI*clamp((2.2-r.stop-.39)/1.37,0,1)):0
   const travel=clamp(p.v/210,0,1)*(.011*Math.sin(s*1.65)+.006*Math.sin(s*2.17))
   car.position.y+=travel
   for(const wheel of car.userData.rotors){
     const [wx,wy,wz]=wheel.userData.center
     wheel.position.set(wx+Math.sign(wx)*swap*.405,wy-travel,wz)
     wheel.children[1].rotation.x=-s/.382
     wheel.rotation.y=wz<0?-r.steer*(.3-.17*boost):0
   }
   // One pass in either camera. Show the exterior automatically during a
   // spin or tyre service, keeping the selected view for the restart.
   const onboard=this.onboard&&!r.spin&&!pit
   if(this.onCar!==onboard){
     for(const spark of this.particles)spark.life=0
     this.onCar=onboard
     for(const mesh of car.children){
       const front=mesh.userData.center?.[2]<0
       if(mesh!==car.userData.rear)mesh.visible=mesh===this.cockpit?onboard:!onboard||front
     }
   }
   if(onboard){
     car.userData.rear.visible=false
     yaw=car.rotation.y
     const portrait=clamp((1.28-ar)/.86,0,1)
     fov=61+portrait*30+boost*3+this.boost*1.6
     pitch=.197-.073*portrait
     cam.position.set(0,1.386+.08*portrait,.295+.17*portrait).applyQuaternion(car.quaternion).add(car.position)
     cam.rotation.set(car.rotation.x-pitch,yaw,car.rotation.z,'YXZ')
   }
   if(Math.abs(fov-cam.fov)>.02){cam.fov=fov;cam.updateProjectionMatrix()}
   // The outside wheel art faces away from a centred camera. Keep it for
   // steering, lateral camera motion and spins when that side becomes visible.
   screenPos.copy(cam.position).sub(car.position).applyQuaternion(inverse.copy(car.quaternion).invert())
   for(const wheel of car.userData.rotors){
     const {x,z}=wheel.position,angle=wheel.rotation.y
     const side=(screenPos.x-x)*Math.cos(angle)-(screenPos.z-z)*Math.sin(angle)
     wheel.children[1].visible=Math.sign(x)*side>(z<0?.17:.22)
   }
   cam.updateMatrixWorld()
   this.combined.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
   this.lens.setFromProjectionMatrix(this.combined)
   if(this.accelerated)for(const g of this.instances)g.count=0
   for(let c of r.cars){
    let f=this.field[c.id]
    if(c===p){pose(f.mark,c,loc,r.spinYaw,steer);continue}
    const cs=mix(c.prevS,c.s,alpha),gap=delta(cs-s)
    let visible=gap>=-8&&gap<this.far-12
    const a=this.bot
    if(visible){
      point(cs,mix(c.prevX,c.x,alpha),a)
      this.ball.center.set(a.x,a.y+.4,a.z)
      visible=this.lens.intersectsSphere(this.ball)
    }
    // The software path spends its triangle budget on nearby rivals.
    f.level=lod(f.level,this.accelerated?gap:gap+Math.max(0,gap-16)*.48,quality.level)
    const tier=f.level
    if(!this.accelerated)for(let i=0;i<3;i++)f.models[i].visible=visible&&tier===i
    f.mark.visible=visible&&gap<quality.near*.55
    f.mount.visible=visible&&tier===0
    if(!visible)continue
    const drift=clamp(c.vx/Math.max(20,c.v/3.6),-.1,.1)
    if(this.accelerated){
     const g=this.instances[tier]
     pose(temp,c,a,0,drift);temp.updateMatrix()
     const attrs=g.geometry.attributes,j=g.count++
     g.setMatrixAt(j,temp.matrix);g.setColorAt(j,f.color)
     attrs.coverPaint.setXYZ(j,f.cover.r,f.cover.g,f.cover.b)
     attrs.flashPaint.setXYZ(j,f.flash.r,f.flash.g,f.flash.b)
     attrs.wingPaint.setXYZ(j,f.wing.r,f.wing.g,f.wing.b)
    }else pose(f.models[tier],c,a,0,drift)
    if(f.mount.visible){
      pose(f.mount,c,a,0,drift)
      f.plate.userData.update(c)
    }
    if(f.mark.visible)pose(f.mark,c,a,0,drift)
   }
   if(this.shadows){
     const sh=this.shadows
     sh.count=0
     for(const field of this.field){
       if(!field.mark.visible)continue
       field.mark.updateMatrix()
       sh.setMatrixAt(sh.count++,field.mark.matrix)
     }
     sh.instanceMatrix.needsUpdate=true
   }
   if(this.accelerated)for(let g of this.instances){
    g.visible=!!g.count
    if(g.count){
     const a=g.geometry.attributes
     g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=true
     a.coverPaint.needsUpdate=a.flashPaint.needsUpdate=a.wingPaint.needsUpdate=true
    }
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
   const ctx=this.fx,w=ctx.canvas.width,h=ctx.canvas.height,detail=this.renderer.quality.effects
   ctx.clearRect(0,0,w,h)
   if(this.onCar)this.mirrors.draw(this,r)
   if(r.rain)this.rainFX.draw(this,r,dt)
   ctx.globalCompositeOperation='lighter'
   // The physical start gantry follows the five timing lamps on the HUD.
   if(this.startCount){
     const P=point(5.87,0,this.bot)
     for(let j=0;j<this.startCount;j++){
       const x=(j-2)*.83
       screenPos.set(P.x-P.fz*x,P.y+5.16-x*P.bank,P.z+P.fx*x).project(this.camera)
       const sx=(screenPos.x+1)*w*.5,sy=(1-screenPos.y)*h*.5
       const q=h*this.camera.projectionMatrix.elements[5]/(this.onCar?168:182)
       ctx.drawImage(this.tail,sx-2.5*q,sy-3*q,q*5,q*6)
       ctx.fillStyle='#ff3931'
       ctx.fillRect(sx-.218*q,sy-.50*q,q*.436,q)
     }
   }
   if(r.night){
     for(const chunk of this.track.chunks){
      if(!chunk.base.visible)continue
      const d=delta(chunk.s-r.p.s)
      if(d< -56||d>268)continue
      for(const lamp of chunk.lamps){
       screenPos.fromArray(lamp).project(this.camera)
       if(screenPos.z>=1||screenPos.z<0||Math.abs(screenPos.x)>1.09||Math.abs(screenPos.y)>1.18)continue
       const sx=(screenPos.x+1)*w/2,sy=(1-screenPos.y)*h/2
       const radius=h*clamp(8.6*(1-screenPos.z)/.5+8.6/this.far,.014,.128)
       ctx.globalAlpha=r.rain?.99:.8
       ctx.drawImage(this.headlight,sx-radius*1.7,sy-radius,radius*3.4,radius*2)
      }
     }
   }
   // Project brake LEDs and the rain flash on the ground below each car.
   // Discard lights behind the player or outside the near viewing range.
   for(const c of r.cars){
     const me=c===r.p
     if(me?!car.userData.rear.visible:!c.braking&&!(r.rain&&(r.time+c.id*.19)%1<.42))continue
     const gap=me?0:delta(c.s-r.p.s)
     if(me&&r.spin||!me&&(gap<4.6||gap>54||!this.field[c.id].mark.visible))continue
     if(me)screenPos.set(0,.30,2.51).applyMatrix4(car.matrixWorld)
     else{
       const a=point(c.s-2.46,c.x,this.bot)
       screenPos.set(a.x,a.y+.34,a.z)
     }
     screenPos.project(this.camera)
     if(screenPos.z>=1||screenPos.z<0||Math.abs(screenPos.x)>1.06)continue
     const x=(screenPos.x+1)*w/2,y=(1-screenPos.y)*h/2
     const scale=h*((1-screenPos.z)*2+1/this.camera.far)*this.camera.projectionMatrix.elements[5]*.5
     const size=scale*(r.rain?.52:.36)
     ctx.globalAlpha=r.rain?.98:.80
     ctx.drawImage(this.tail,x-size,y-size,size*2,size*2)
     if(!me){ctx.fillStyle='#ff402b';ctx.fillRect(x-.039*scale,y-.056*scale,.078*scale,.112*scale)}
     if(r.rain||me&&r.night){
       ctx.globalAlpha=r.rain?.95:.24
       const ground=y+scale*(r.rain?.35:.27)
       ctx.drawImage(this.reflection,x-size*.63,ground-size*.55,size*1.26,size*(r.rain?2.1:.77))
     }
     if(me&&detail>.55){
       for(let edge=-1;edge<=1;edge+=2){
         screenPos.set(.599*edge,.783,2.487).applyMatrix4(car.matrixWorld).project(this.camera)
         ctx.globalAlpha=.63
         ctx.drawImage(this.tail,(screenPos.x+1)*w/2-size*.41,(1-screenPos.y)*h/2-size*.6,size*.82,size*1.2)
       }
     }
   }
   ctx.globalAlpha=1
   if(!this.onCar&&(r.sparks||r.flash>.2)){
     for(let j=0;j<Math.min(11,dt*285)*detail;j++){
       let side=Math.random()<.5?-1:1
       screenPos.set(side*(.24+Math.random()*.52),.132,2.46).applyMatrix4(car.matrixWorld).project(this.camera)
       const spark=this.particles[this.cursor++%this.particles.length]
       spark.x=(screenPos.x+1)*w/2;spark.y=(1-screenPos.y)*h/2
       spark.vx=side*(.12+Math.random()*.57)*h;spark.vy=(Math.random()-.72)*h
       spark.life=.14+Math.random()*.19
     }
   }
   ctx.lineWidth=Math.max(1.05,h*.0025)
   for(let i=this.particles.length-1;i>=0;i--){
    let a=this.particles[i];if(a.life<=0)continue
    ctx.globalAlpha=Math.min(1,a.life*14)
    if(a.life>.15&&detail>.55)ctx.drawImage(this.tail,a.x-h*.015,a.y-h*.015,h*.03,h*.03)
    ctx.strokeStyle=a.life>.21?'#fff4a7':a.life>.12?'#ffb129':'#fc4b0e'
    ctx.beginPath();ctx.moveTo(a.x,a.y)
    a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=3.6*h*dt;a.life-=dt
    ctx.lineTo(a.x+.018*a.vx,a.y+.018*a.vy);ctx.stroke()

   }
   ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
   if(r.flash>0){
    let f=ctx.createRadialGradient(w*.5,h*.5,h*.22,w*.5,h*.5,w*.56)
    f.addColorStop(0,'rgba(255,25,8,0)');f.addColorStop(1,'rgba(255,25,8,'+r.flash+')');ctx.fillStyle=f;ctx.fillRect(0,0,w,h)
   }
 }
}
function skyTexture(img,rain,night){
 const c=document.createElement('canvas');c.width=2048;c.height=1024
 const g=c.getContext('2d')
 g.scale(2/3,2/3)
 g.filter=rain?'saturate(.17) brightness(.77) contrast(1.17)':'saturate(1.3) contrast(1.1)'
 g.drawImage(img,0,0,3072,1536);g.filter='none'
 const grad=g.createLinearGradient(0,405,0,790)
 const colors=night?(rain?['#080d1aef','#111c39ed','#29314ee8','#697688ff']:['#060922f8','#131f4cf4','#423c77f7','#ad648afb']):rain?['#1e25486b','#263b565e','#8290a8bb','#a3a8bb']:circuit.id==='yas'?['#1b175496','#62337075','#f755307e','#ffbb83ed']:['#1b4d83b0','#468fd7a7','#8cb1dca1','#c5dcebe8']
 colors.forEach((a,i)=>grad.addColorStop([0,.47,.84,1][i],a));g.fillStyle=grad;g.fillRect(0,0,3072,1536)
 if(night&&!rain){
   const star=random(1123)
   for(let i=0;i<930;i++){g.globalAlpha=.15+.6*star();g.fillStyle='#eef4ff';g.fillRect(star()*3072,390+star()*310,1.15,1.15)}
   g.globalAlpha=1
   const moon=g.createRadialGradient(1745,638,2,1745,638,92)
   moon.addColorStop(0,'#fff8e6');moon.addColorStop(.13,'#f4f2fa');moon.addColorStop(.145,'#dfeaff77');moon.addColorStop(1,'#afcfff00')
   g.fillStyle=moon;g.fillRect(1644,530,210,210)
 }
 if(!rain&&!night){
  const sun=g.createRadialGradient(1612,701,0,1612,701,203)
  sun.addColorStop(0,'#fffbee');sun.addColorStop(.055,'#fffcea');sun.addColorStop(.067,'#ffec98');sun.addColorStop(.22,'#ff9f247e');sun.addColorStop(1,'#fe800000')
  g.fillStyle=sun;g.fillRect(1350,480,530,456)
 }
 // A seamless, layered horizon baked once into the sky, independent of mesh LOD.
 const rand=random(594),yas=circuit.id==='yas',alpine=circuit.id==='spielberg'
 for(let j=0;j<3;j++){
  const peak=alpine?117:yas?19:circuit.id==='monza'?36:71
  const haze=night?['#4343699f','#262e59cc','#131834da']:rain?['#727f954d','#62778a68','#515d7280']:yas?['#986e7e44','#82627d70','#68567669']:['#6377a044','#516b8b63','#38547080']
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
 if(night&&yas){
   const city=random(569)
   for(let i=0;i<210;i++){
     const x=city()*3072,y=768-city()**3*94,w=8+city()*25
     g.fillStyle=city()<.6?'#19203e':'#212951';g.fillRect(x,y,w,165)
     g.fillStyle=city()<.72?'#72defb':'#ff76b4';g.fillRect(x,y,w,1.6)
     for(let row=y+4;row<786;row+=5)for(let col=x+2;col<x+w-2;col+=4){
      if(city()<.58)continue
      g.fillStyle=city()<.57?'#f9d290':'#a4cefe';g.fillRect(col,row,1.85,1.9)
     }
   }
 }
 return c
}
