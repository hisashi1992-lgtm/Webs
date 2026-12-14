import {Batch,tint,white} from './mesh.js'
import {haloUV,panelUV,mirrorUV} from './livery.js'
import {Vector3} from 'three/src/math/Vector3.js'
import {clamp,delta} from './track.js'
import {teams} from './grid.js'

const solid=[.75,.11,.75,.11]
const ink=0x0c101b, graphite=0x272d3b
// A single front-half shell replaces the exterior in the T camera. Its
// two tyres are the actual steerable front wheels. All UVs share the skin.
export function onboard(m,driver){
 const team=teams[driver.team],paint=team.color,trim=team.trim
 const b=new Batch(solid)
 // Front spine. Run the nose print from tip to cockpit with a bevel on each side.
 const rows=[[-2.9,.17,.122],[-2.65,.29,.149],[-2.32,.401,.177],[-1.67,.529,.218],[-1.14,.61,.252],[-.86,.67,.281],[-.58,.666,.322]]
 let last
 const [u,v,r,t]=panelUV.nose
 for(const [z,h,w] of rows){
   const id=b.data.length/8
   for(const [a,bend,c] of [[-1,-.19,0x393342],[-.95,-.052,0x958b99],[-.82,-.012,0xd6ddf0],[-.64,0,white],[.63,0,0xfdfdff],[.82,-.012,0xc5c2db],[.95,-.052,0x786e84],[1,-.19,0x383045]]){
     b.v([w*a,h+bend,z],c,u+(r-u)*(.5+.5*a),t+(v-t)*(z+2.9)/2.32)
   }
   if(last!=null)for(let k=0;k<7;k++)b.idx.push(last+k,id+k,id+k+1,last+k,id+k+1,last+k+1)
   last=id
 }
 for(const side of [-1,1]){
   const x=n=>side*n
   // The upper and lower wishbones use a polished edge over a dark underside.
   for(const [z,y,h] of [[-2.11,.353,.46],[-1.28,.507,.455],[-1.14,.334,.295],[-1.93,.357,.354]]){
     const A=[x(.152),y,z],B=[x(.896),h,-1.78]
     b.rod(A,B,.024,graphite,6)
     b.rod([A[0],y+.021,z],[B[0],h+.021,-1.78],.0045,0x8793a9,3)
   }
   b.rod([x(.145),.503,-1.51],[x(.822),.254,-1.77],.026,ink,6)
   b.rod([x(.229),.422,-1.33],[x(.729),.42,-1.77],.015,0x626479,5)
   for(let j=0;j<4;j++){
     const dz=-2.89+j*.127,y=.09+.051*j
     b.quad([x(.11),y,dz],[x(1.113),y+.065,dz+.12],[x(1.11),y+.108,dz+.259],[x(.116),y+.05,dz+.121],j===3||j===0?paint:graphite)
   }
   b.box(x(1.093),.214,-2.45,.028,.25,.55,paint)
   b.box(x(1.092),.334,-2.46,.037,.017,.54,trim)
   // Sculpted cockpit shoulders and mirror pods.
   b.quad([x(.238),.59,-1.21],[x(.357),.652,-.32],[x(.62),.531,.1],[x(.417),.509,-.55],[paint,tint(paint,.81),ink,tint(paint,.61)])
   b.quad([x(.242),.615,-1.08],[x(.301),.663,-.63],[x(.42),.581,-.47],[x(.302),.574,-.8],paint)
   b.quad([x(.277),.62,-.78],[x(.427),.574,-.55],[x(.84),.538,-.19],[x(.783),.568,-.58],[paint,tint(paint,.67),tint(paint,.9),paint])
   b.quad([x(.427),.574,-.55],[x(.84),.538,-.19],[x(.762),.43,.31],[x(.303),.5,.21],tint(paint,.61))
   b.rod([x(.276),.64,-.835],[x(.565),.68,-.775],.015,ink)
   b.rod([x(.388),.57,-.619],[x(.555),.696,-.795],.011,graphite)
   b.box(x(.589),.735,-.799,.224,.109,.124,paint)
   b.box(x(.588),.742,-.73,.222,.09,.023,ink)
   b.quad([x(.462),.786,-.862],[x(.709),.786,-.862],[x(.689),.818,-.723],[x(.478),.818,-.723],[tint(paint,.65),paint,tint(paint,1.2),paint])
   b.rod([x(.478),.818,-.723],[x(.689),.818,-.723],.004,trim,4)
   const mirror=(a,y)=>[x(a),y,-.715+.04*(a-.49)]
   const [u,v,r,t]=mirrorUV
   b.quad(mirror(.49,.707),mirror(.687,.707),mirror(.687,.777),mirror(.49,.777),white,side<0?mirrorUV:[r,v,u,t])
   b.rod([x(.307),.649,-.598],[x(.366),.687,-.066],.08,graphite,8)
   b.rod([x(.309),.663,-.598],[x(.34),.697,-.041],.066,paint,9)
   b.rod([x(.286),.717,-.63],[x(.336),.76,-.051],.007,trim,5)
 }
 // Flattened carbon halo hoop with swept edges and a printed team insert.
 // Its nose stays entirely below the horizon, including at speed.
 b.rod([0,.564,-1.04],[0,.849,-.907],.036,ink,8,.025)
 b.rod([0,.63,-1.019],[0,.852,-.929],.009,0x7a8094,5)
 const hoop=(a,h,R)=>[Math.sin(a)*(.371+R),.844+h-.037*(1-Math.cos(a))**2,-.487-Math.cos(a)*(.415+R)]
 const sections=[[-.046,-.002,0x090b11],[-.027,.038,ink],[.01,.046,0x4e5462],[.033,.03,0x6f7483],[.043,.013,0x333844],[.038,-.026,0x2b2f3c],[.026,-.05,0x171822],[.002,-.046,0x101119],[-.039,-.02,ink]]
 const [l,bottom,right,top]=haloUV
 for(let i=0;i<=40;i++){
   const a=(i-20)*.105
   for(let j=0;j<sections.length;j++){
     const [h,R,c]=sections[j],n=b.v(hoop(a,h,R),c)
     if(i&&j){
       if(i>14&&i<=26&&j>=5&&j<=7)continue
       const p=n-sections.length
       b.idx.push(p-1,n-1,n,p-1,n,p)
     }
   }
 }
 for(let i=1;i<=40;i++){
     const a=(i-20)*.105
     const A=a-.105
     b.quad(hoop(A,.035,.029),hoop(a,.035,.029),hoop(a,.042,.019),hoop(A,.042,.019),trim)
     if(i>14&&i<=26){
       const L=l+(right-l)*(i-15)/12,X=L+(right-l)/12
       b.quad(hoop(A,.002,-.046),hoop(a,.002,-.046),hoop(a,.043,.013),hoop(A,.043,.013),white,[L,bottom,X,top])
     }
 }
 // Headrest surround, cockpit and steering wheel tucked behind the instruments.
 b.box(0,.54,-.404,.505,.132,.634,ink)
 b.box(0,.702,-.678,.407,.181,.09,0x090b11)
 b.box(0,.709,-.624,.244,.129,.034,0x242a35)
 b.box(0,.716,-.602,.233,.118,.017,ink)
 b.quad([-.058,.665,-.592],[.058,.665,-.592],[.058,.766,-.592],[-.058,.766,-.592],white,panelUV.cowl)
 b.box(0,.787,-.621,.237,.014,.008,ink)
 for(const side of [-1,1]){
   b.rod([side*.188,.627,-.59],[side*.188,.765,-.66],.04,graphite,7)
   for(let i=0;i<3;i++)b.rod([side*.15,.738-.032*i,-.614],[side*.15,.738-.032*i,-.595],.012,[trim,0xe83140,0x62a7ed][i],6)
 }
 return b.mesh(m.trim)
}

// Each glass shows the nearest pursuer on that side. Use signed race
// distances (including the lap seam) and keep pit traffic separate.
export function behind(r,out){
 const p=r.p
 for(const m of out){m.distance=52;m.car=null}
 for(const c of r.cars){
   if(c===p||c.finish||!!r.pit!==!!c.pit)continue
   const d=delta(p.s-c.s),x=c.x-p.x
   if(d<1.2||d>=52||Math.abs(x)>d*.71+3.4)continue
   const m=out[x<0?0:1]
   if(d>=m.distance)continue
   m.distance=d;m.car=c;m.offset=Math.abs(x)
 }
}
// Project team-coloured silhouettes onto the glass instead of rendering
// two extra 3D scenes. The instruments and the glass share the HUD canvas.
export class Mirrors{
 slots=[{},{}]
 point=new Vector3()
 draw(view,r){
   const ctx=view.fx,w=ctx.canvas.width,h=ctx.canvas.height
   const project=(x,y,z)=>this.point.set(x,y,z).applyMatrix4(view.player.matrixWorld).project(view.camera)
   behind(r,this.slots)
   for(let i=0;i<2;i++){
     const {car,distance,offset}=this.slots[i]
     if(!car)continue
     const side=i===0?-1:1
     const a=project(.588*side,.74,-.711)
     const x=(a.x+1)*w*.5,y=(1-a.y)*h*.5
     const corner=project(.683*side,.776,-.708)
     const W=Math.abs((corner.x+1)*w-2*x)
     const H=Math.abs((1-corner.y)*h-2*y)
     if(x+W*.5<0||x-W*.5>w||H<4)continue
     const center=x+side*W*clamp(offset/Math.max(distance,5)-.19,-.24,.32)
     const length=W*clamp(5.9/(distance+3),.13,.58)
     const top=y+H*.02-length*.15
     ctx.save()
     ctx.beginPath();ctx.rect(x-W*.5,y-H*.45,W,H*.91);ctx.clip()
     ctx.translate(center,top);ctx.scale(length,length)
     ctx.fillStyle='#0b0e16'
     ctx.fillRect(-.48,.085,.18,.254);ctx.fillRect(.30,.085,.18,.254)
     ctx.fillRect(-.31,.119,.62,.17);ctx.fillRect(-.5,.315,1,.062)
     ctx.fillStyle=teams[car.team].light
     ctx.fillRect(-.29,0,.58,.065);ctx.fillRect(-.068,.03,.136,.293)
     ctx.fillRect(-.5,.27,1,.052)
     ctx.fillStyle='#fff6db';ctx.fillRect(-.035,.074,.07,.09)
     ctx.restore()
   }
   const led=project(0,.788,-.616),x=(led.x+1)*w*.5,y=(1-led.y)*h*.5
   const dx=Math.abs((project(.108,.788,-.616).x+1)*w*.5-x)/7.5
   for(let j=0;j<view.shiftLights;j++){
     ctx.fillStyle=j<6?'#49ffbb':j<11?'#ff3053':'#9adcff'
     ctx.fillRect(x+(j-7.9)*dx,y-dx*.21,dx*.73,dx*.48)
   }
 }
}
