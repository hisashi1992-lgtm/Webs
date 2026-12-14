import {Vector3} from 'three/src/Three.js'
import {clamp,delta} from './track.js'
import {random} from './materials.js'

// A single translucent plume, drawn in perspective from the contact patch.
// The spray dissipates as it widens. Individual streaks are baked just once.
function plume(rand){
 const c=document.createElement('canvas')
 c.width=160;c.height=112
 const g=c.getContext('2d'),bits=g.createImageData(160,112)
 for(let y=0;y<112;y++)for(let x=0;x<160;x++){
   const t=y/111,x0=(x-80)/(19+t*59),i=(y*160+x)*4
   const alpha=Math.exp(-2*x0*x0)*(1-t)**1.5*Math.min(1,t*16)
   const mist=(.46+.36*rand()+.12*Math.sin(x*.16-y*.021)+.1*Math.cos(x*.48-y*.32))
   bits.data[i]=191;bits.data[i+1]=219;bits.data[i+2]=246;bits.data[i+3]=alpha*mist*121
 }
 g.putImageData(bits,0,0)
 g.beginPath()
 for(let i=0;i<365;i++){
   const t=rand()*.85,v=rand()+rand()-1,x=80+v*(26+t*68),y=3+t*112
   g.moveTo(x,y);g.lineTo(x+v*7,y+1+rand()*7)
 }
 g.strokeStyle='#e8f5ff38';g.lineWidth=.83;g.stroke()
 return c
}
// One paired spray sprite. Start at the contact patches and fan out behind
// the tyres, with a gap in the middle for the diffuser light. It is generated
// only for a wet race, then reused across teams, tracks and camera switches.
function wake(){
 const c=document.createElement('canvas')
 const w=c.width=192,h=c.height=80,g=c.getContext('2d')
 const image=g.createImageData(w,h),rand=random(713)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const t=y/(h-1),dx=Math.abs((x+.5)/w-.5)*4.8
   const edge=dx-.88-.58*t*t
   const core=Math.exp(-1.7*(edge/(.17+t*.7))**2)
   const haze=Math.exp(-2*(edge/(.3+t*1.24))**2)
   const strand=.64+.43*rand()+.13*Math.cos(8*edge/(t+.16)+t*3)
   const alpha=Math.sin(t*Math.PI)**1.42*strand*(87*core+46*haze)
   const i=(y*w+x)*4
   image.data[i]=198;image.data[i+1]=222;image.data[i+2]=246;image.data[i+3]=alpha
 }
 g.putImageData(image,0,0)
 return c
}
export class Rain{
 constructor(){
   const rand=this.rand=random(896)
   this.plume=plume(rand);this.wake=wake()
   this.drops=Array.from({length:220},()=>({x:rand(),y:rand(),d:rand()}))
   this.proj=new Vector3()
 }
 draw(view,r,dt){
   const g=view.fx,w=g.canvas.width,h=g.canvas.height,quality=view.renderer.quality
   const speed=clamp(r.p.v/300,0,1),weight=quality.effects
   const rand=this.rand,screen=this.proj,cam=view.camera
   const flow=clamp(dt,0,.06),horizon=h*.34
   g.strokeStyle=r.night?'#d0e2ff65':'#e0f3ff87'
   g.lineWidth=Math.max(.8,Math.min(1.32,h/550));g.beginPath()
   const count=Math.min(this.drops.length,Math.sqrt(w*h)*.24)*weight
   for(let i=0;i<count;i++){
     const a=this.drops[i],u=(.55+a.d)*(.5+speed*2.84)
     const x=a.x*w,y=a.y*h
     const vx=(x-.5*w)*speed*u-r.steer*speed*w*.18
     const vy=h*(.48+a.d*.77)+(y-horizon)*speed*u
     const len=.012+a.d*.012
     g.moveTo(x,y);g.lineTo(x+vx*len,y+vy*len)
     a.x+=vx*flow/w;a.y+=vy*flow/h
     if(a.y>1||a.x<0||a.x>1||a.y<-.04){
       a.x=rand();a.y=rand()*.32-.038;a.d=rand()
     }
   }
   g.stroke()
   if(r.p.v<30)return
   const focal=h*.5*cam.projectionMatrix.elements[5],intensity=clamp((r.p.v-30)/152,0,1)
   // Mist is limited to nearby, already visible cars and the front pair of
   // tyres in onboard view. No off-screen buffers or additional scene pass.
   for(const c of r.cars){
     if(c===r.p||c.v<38||!view.field[c.id].mark.visible)continue
     const gap=delta(c.s-r.p.s)
     if(gap<3.6||gap>46)continue
     // Use the interpolated car transform so spray follows steering and banking.
     const mark=view.field[c.id].mark
     screen.set(0,.085,1.84).applyQuaternion(mark.quaternion).add(mark.position)
       .applyMatrix4(cam.matrixWorldInverse)
     if(screen.z>=-1.48)continue
     const unit=focal/-screen.z
     const x=w*.5+screen.x*unit,y=h*.5-screen.y*unit
     if(x< -unit*2.6||x>w+unit*2.6||y< -unit*1.3||y>h+unit)continue
     const phase=r.time*12+c.id*3.7,wind=Math.sin(phase)
     const span=unit*(4.48+.16*wind),height=unit*(1.34+.14*Math.sin(phase*1.61))
     const opacity=intensity*clamp((c.v-36)/105,0,1)*(.46+.47*weight)
     g.globalAlpha=opacity*clamp((46-gap)*.16,0,1)
     g.drawImage(this.wake,x-span*.5+unit*wind*.044,y-height*.5,span,height)
   }
   if(!r.spin&&!r.pit){
     const car=view.player,speedWave=Math.sin(r.time*37)
     for(let side=-1;side<=1;side+=2){
       screen.set(side*(view.onCar?.97:.92),view.onCar?.44:.085,view.onCar?-1.48:1.86)
         .applyMatrix4(car.matrixWorld).applyMatrix4(cam.matrixWorldInverse)
       if(screen.z>=-.25)continue
       const unit=focal/-screen.z,x=w*.5+screen.x*unit,y=h*.5-screen.y*unit
       const size=unit*(view.onCar?.9:1.68)*(1+side*speedWave*.038)
       g.globalAlpha=intensity*(view.onCar?.48:.95)
       g.drawImage(this.plume,x-size*.5+side*size*.1,y-size*.08,size,size*(view.onCar?.74:1.12))
       if(quality.level>0){
         g.globalAlpha=intensity*(view.onCar?.10:.31)
         g.drawImage(this.plume,x-size*.39+side*size*.052,y-size*.02,size*.78,size*1.3)
       }
     }
   }
   g.globalAlpha=1
 }
}
