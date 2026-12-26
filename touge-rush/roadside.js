// All detail below is baked into the current 120 m sector. The materials
// and atlas are shared by every visible sector, including the long descent.
import {bankTaper} from './roadbed.js'
import {color,rng,shade} from './geometry.js'
const sides=[-1,1],pi=Math.PI
const ramp=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)))
export function roadSector({route,seed,start,point,offset,profile,inst,band,solid,road,sign,foliage,halos,stage}){
 const rand=rng(seed+start*127)
 const coast=stage.coast,snow=stage.snow,maple=stage.maple
 const sunlit=!stage.night&&!stage.dusk
 function tree(s,x,y,w,h,i){
  const a=route.at(s,x),u=(i+.012)/4,r=u+.244
  // Keep the base behind the bank cap and the closest branches off the road.
  w=Math.min(w,2*(Math.abs(x)-(i===3?6.7:6.15)))
  const yaw=a.h+rand()*.86-.43
  const scale=.7+rand()*.69,dir=rand()>.5
  const base=shade('#cddfea',scale*.53),top=shade('#ffffff',scale*1.2)
  for(const turn of [-.73,.81]){
   a.h=yaw+turn
   const p=(f,z)=>offset(a,f*w*.5,y+z,0)
   foliage.q(p(-1,0),p(1,0),p(1,h),p(-1,h),base,dir?u:r,.004,dir?r:u,.996,top)
  }
 }
 function forest(s,f,{bank,exposed,bridge,shops,tunnel,awana,q}){
  if(tunnel||shops||s%4||coast&&f===1)return
  const high=f===bank
  if(bridge){
   if(!profile(s-12).bridge||!profile(s+12).bridge)tree(s,f*11.6,-4.6,8.4,7,3)
   if(!coast&&s%8===0&&q>110)tree(s,f*(14+rand()*9),-15,16,13+rand()*6,2)
   return
  }
  if(exposed){
   tree(s,f*8.98,-1.7,5.3,2.5+rand()*1.3,3)
   if(s%12===0&&!(q<118&&f===1))tree(s,f*10.5,-2.1,5.5+rand(),8+rand()*5,rand()<.5?1:2)
   return
  }
  if(!stage.highland&&!high&&!maple&&Math.cos(s*.027)>.16){
   // Leave sightlines through the valley side of the guardrail.
   tree(s,f*9.61,-1.9,6,2.55+rand(),3)
   return
  }
  const dense=high||Math.sin(s*.029)>.21
  const rise=bankTaper(profile,s,f),height=u=>stage.bankHeight(u)*rise
  for(let j=0;j<(dense?3:1);j++){
   const u=s+3.8*rand(),x=10+j*5+rand()*2
   const y=height(u)+(.96*rise-.53)*(x-8)-1.4
   const h=dense?9+rand()*10:4+rand()*6
   const i=maple?2:snow?(rand()>.5?1:0):rand()<(awana?.55:.32)?2:rand()>.5?1:0
   tree(u,f*x,y,h*(i===2?.83:.54),h,i)
  }
  tree(s,f*(high?10.7:9.32),high?height(s)-.35:-1.54,6+rand(),3+rand()*2.39,3)
  if(high&&rise<1)tree(s,f*8.86,-.6,4.2,2.6,3)
  if(high&&!stage.highland&&!snow&&s%6===0)tree(s,f*8.64,height(s)-.95,4,1.65,3)
  if(high&&s%8===0)tree(s,f*10.9,height(s)-1,8,8+rand()*4,2)
 }
 function glow(s,x,y,w,h,tint){
  if(sunlit&&!profile(s).tunnel)return
  const a=route.at(s,x);a.h-=Math.sign(x)*.43
  const p=(f,t)=>offset(a,f*w*.5,y+t*h*.5,.02)
  halos.q(p(-1,-1),p(1,-1),p(1,1),p(-1,1),tint)
 }
 function mirror(s,f){
  const x=f*5.98
  inst(0,s,x,1.56,.082,3.12,.082,'#cf5521')
  inst(0,s,x,.43,.105,.86,.104,'#48516a')
  const a=route.at(s-.11,x);a.h-=f*.67
  const pt=(x,y,z)=>offset(a,x,2.88+y,z)
  for(let j=0;j<20;j++){
   const ring=(u,r,z)=>pt(r*Math.cos(u*pi/10),r*Math.sin(u*pi/10),z)
   solid.q(ring(j,.46,0),ring(j+1,.46,0),ring(j+1,.406,.045),ring(j,.406,.045),j>10?'#c63509':'#ff9852')
   const n=sign.pos.length/3
   for(const k of [j,j+1,null]){
    const u=k===null?0:Math.cos(k*pi/10),v=k===null?0:Math.sin(k*pi/10)
    sign.pt(pt(.406*u,.406*v,k===null?.092:.045),color('#fff'),(stage.highland?.625:.875)+u*.119,(stage.highland?.0625:.3125)+v*.059)
   }
   sign.idx.push(n,n+1,n+2)
  }
 }
 function powerLine(s){
  // Fixed side so wires stay out of the racing line as the bank changes.
  const x=7.48,d=32,tint='#0c1125',p=profile(s)
  if(p.tunnel||p.shops||p.bridge)return
  const y=10.7+Math.sin(s*.04)*.38
  inst(0,s,x,4.84,.189,11.7,.22,tint)
  inst(0,s,x-.1,4.84,.043,11.7,.217,'#414664')
  inst(0,s,x,y-.22,2.08,.09,.117,tint)
  inst(0,s,x,y-1.2,1.32,.091,.121,tint)
  inst(0,s,x,1.03,.21,1.5,.26,'#302939')
  for(let j=0;j<3;j++)inst(0,s,x,.55+j*.48,.214,.215,.27,'#c87c2c')
  if(s%96===0){
   inst(0,s,x-.31,y-2.13,.44,1.13,.41,'#272842')
   inst(0,s,x-.31,y-1.61,.51,.101,.45,'#596783')
   solid.rod(point(s,x-.44,y-1.61),point(s,x-.62,y-.14),.024,tint,4)
  }
  const next=profile(s+d)
  for(let i=0;i<4;i++){
   const u=x+[-.9,-.32,.91,.54][i],h=i===3?1:0
   inst(0,s,u,y-.12-h,.098,.248,.113,'#545575')
   if(next.tunnel||next.shops||next.bridge||profile(s+16).tunnel)continue
   const a=point(s,u,y-h),b=point(s+d,u,10.7+Math.sin((s+d)*.04)*.38-h)
   let prev=a
   for(let j=1;j<=6;j++){
    const t=j/6,q=a.clone().lerp(b,t)
    q.y-=t*(1-t)*(i===3?3.1:1.64+.21*i)
    solid.rod(prev,q,i===3?.028:.018,tint,3)
    prev=q
   }
  }
 }

 const lane=[-5.67,-4.85,-4.17,-3.57,-2.3,0,2.3,3.57,4.17,4.85,5.67]
 const moon=color(stage?.street||'#2b395b'),yellow=color('#ffa32b'),curb=color('#d9e7f2')
 function surface(s,n,p,turn){
  const {tunnel,shops}=p
  const hairpin=turn&&Math.abs(turn.degrees)>=105&&!tunnel&&!shops
  const entry=hairpin?turn.start-s:Infinity
  const rumble=entry<=34&&entry>4
  const lamp=Math.round((s+1)/36),side=lamp%2===0||profile(lamp*36).bridge?-1:1
  function tone(u,x){
   const dx=Math.abs(x-4.17*side),dy=Math.abs(u-lamp*36)
   const pool=Math.max(0,1-.009*dx*dx-.0059*dy*dy)
   const gleam=(1-ramp(dx,0,1.2))*Math.max(0,1-dy/16)
   const shade=tunnel?.043+.088*(.5+.5*Math.cos((u-1)*pi/3)):shops?.10+.076*Math.cos(u*.6):.12*pool*pool
   const c=moon.clone().multiplyScalar(.82+.17*Math.sin(u*.36)+.09*Math.sin(u*2.02))
   if(!tunnel){
    // Cast canopy shadows across the lanes and short shadows behind bridge beams.
    const phase=u+x*.68
    const shadow=coast&&p.bridge?Math.abs((u+30)%30-4)<1.1:
     Math.cos(phase*.34)+.48*Math.sin(u*.83-x*.29)+.74*Math.sin(phase*.126)>.53
    if(sunlit||maple&&!stage.night)c.multiplyScalar(shadow?.59:1.24)
    if(snow){
     const shoulder=ramp(Math.abs(x),3.45,5.67)
     c.lerp(color('#b2d2ed'),shoulder*.66+(Math.abs(Math.abs(x)-2.3)<.03?.09:0))
    }
    if(sunlit)return c
   }
   if(hairpin&&!snow&&entry<=34&&u<turn.end-6){
    c.multiplyScalar(.55);c.r+=rumble?.13:.065;c.g+=.008
   }
   const glint=gleam*(.12+.2*(.5+.5*Math.cos(u*1.8)))
   const l=shade+glint
   c.r+=l;c.g+=l*.60;c.b+=l*.30
   return c
  }
  const row=(u,x)=>road.pt(point(u,x,0),tone(u,x),.5+x/11.34,u/21)
  for(const u of [s,n])for(const x of lane)row(u,x)
  const j=road.pos.length/3-lane.length*2
  for(let m=j;m<j+lane.length-1;m++){
   const k=m+lane.length
   road.idx.push(m,m+1,k+1,m,k+1,k)
  }
  if(s%32===0&&!coast)powerLine(s)
  if(tunnel&&s%6===0)for(const f of sides)glow(s-.31,f*3.46,6.029,2.62,1.32,'#fff0d0')
  if(stage.highland&&!sunlit&&shops&&s%10===0)for(const f of sides)glow(s,f*6.43,2.36,4.4,3.6,f===1?'#ff7441':'#ff9886')
  for(const f of sides){
   band(s,n,f*.062,f*.164,.021,.021,snow?'#ffb738':yellow)
   if(shops||tunnel)continue
   if(s%6===0)inst(0,s,f*5.18,.05,.118,.048,.16,'#e9faff')
   if(hairpin&&entry<=0&&entry> -2&&f===-Math.sign(turn.degrees))mirror(s+2,f)
   if(rumble&&!snow&&s%4===0)band(s,s+.47,f*.28,f*4.88,.023,.023,'#eca24f')
   if(entry>=40&&entry<42){
    // Squared-off numerals stretched in the direction of travel.
    const seg=(a,b,l,r)=>band(s+a,s+b,2.15*f+l,2.15*f+r,.027,.027,curb)
    seg(0,3.9,-.28,-.12);seg(1.38,3.9,-.99,-.83);seg(1.38,1.7,-.99,-.04)
    seg(0,3.9,.16,.32);seg(0,3.9,.89,1.05);seg(0,.3,.16,1.05);seg(3.6,3.9,.16,1.05)
   }
  }
  if(s%6===0){
   inst(0,s,0,.055,.093,.048,.12,'#fff4ab')
   if(!sunlit)glow(s-.12,0,.087,.59,.17,'#ffad42')
  }
  if(!turn||tunnel||shops)return
  const dir=Math.sign(turn.degrees),mix=(u)=>ramp(u,turn.start-20,turn.end+16)
  const x=u=>dir*(-2.54+5.52*Math.sin(pi*mix(u))**2)
  const fade=u=>ramp(u,turn.start-20,turn.start+18)*ramp(turn.end-u,-12,20)
  if(s<turn.start-20||Math.abs(turn.degrees)<64)return
  // Paired rubber traces cut to the apex, with their own perspective curve.
  for(const f of sides)for(let pass=0;pass<2;pass++){
   const track=u=>x(u)+f*.72+pass*(.58+Math.sin(u*.045)*.61)
   const width=u=>(pass?.038:.104)*fade(u)
   const pt=(u,i)=>point(u,track(u)+i*width(u),.012+pass*.002)
   const ink=snow?'#34486b':sunlit?'#36374b':pass?'#222339':'#16192b'
   solid.q(pt(s,-1),pt(s,1),pt(n,1),pt(n,-1),ink)
  }
 }

 function shoulder(s,n,f,p){
  band(s,n,f*4.94,f*5.065,.022,.022,curb)
  band(s,n,f*5.34,f*5.74,.013,.014,'#121926')
  band(s,n,f*5.61,f*5.74,.025,.155,'#424964')
  band(s,n,f*5.74,f*5.88,.155,.159,'#73809b')
  if(s%8===0){
   for(let j=0;j<6;j++)band(s+j*.12,s+j*.12+.046,f*5.37,f*5.57,.022,.022,'#576076')
   if(!p.tunnel&&!p.shops&&p.bank!==f){
    inst(0,s,f*5.7,.855,.077,.196,.091,'#161831')
    inst(0,s-.048,f*5.7,.909,.084,.079,.035,f<0?'#ffb540':'#ff4947')
    if(!sunlit)glow(s-.093,f*5.7,.912,.75,.55,f<0?'#ffa946':'#ff4935')
   }
  }
  forest(s,f,p)
 }
 return {surface,shoulder,glow,tree}
}
