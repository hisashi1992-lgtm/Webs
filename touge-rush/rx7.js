// RX-7 front clip. The wing, light covers and hood share a grid, so each
// cover can lie flush with the body, then rotate about its actual rear edge.
import {color,shade,v} from './geometry.js'

const black='#090c14',white='#ffffff'
const clamp=t=>Math.max(0,Math.min(1,t))
const lerp=(a,b,t)=>a+(b-a)*t
const blend=(a,b,t)=>color(a).clone().lerp(color(b),clamp(t))
function pairs(list,draw){
 for(let i=1;i<list.length;i++)draw(list[i-1],list[i])
}
function strip(rows,t){
 let j=1
 while(j<rows.length-1&&t>rows[j][0])j++
 const [a,x]=rows[j-1],[b,y]=rows[j]
 return lerp(x,y,clamp((t-a)/(b-a)))
}
// Bumper setback in metres at successive heights. The FC has a separate
// impact strip and a deeper air dam. The FD rolls over into the lower lip.
const fdProfile=[[0,.238],[.093,.168],[.196,.097],[.306,.047],[.406,.013],[.5,0],[.56,.004],[.643,.024],[.807,.041],[.89,.032],[.953,.012],[1,.019]]
const fcProfile=[[0,.188],[.086,.135],[.207,.089],[.332,.062],[.378,.055],[.41,.018],[.486,0],[.567,0],[.624,.01],[.657,.047],[.834,.067],[.892,.05],[.961,.015],[1,.015]]
const uv=[0,0,0,0]
const ribs=[0,.185,.39,.46,.515,.55,.617,.671,.745,.802,.846,.88,.934,.976,.991,.998,1]

export function rotaryFront({s,L,b,m,pods,fd,f,section,deck,grid,cowlRibs,quad,paint,hi,lo,dark}){
 const hinge=s.lamps,profile=fd?fdProfile:fcProfile
 const start=s.body[0][0],side=section(start,f)
 const edge=t=>{
  let i=1
  while(i<s.back.length-1&&t>s.back[i][0])i++
  const a=s.back[i-1][0],d=s.back[i][0]
  return side[i-1].clone().lerp(side[i],(t-a)/(d-a))
 }
 const corner=(u,t)=>{
  const root=edge(t)
  const roll=fd?.37:.16
  const arc=roll*u*u+(1-roll)*(1-Math.sqrt(Math.max(0,1-u**(fd?6:14))))
  const crown=fd?.538+.047*u**2+.024*u**6:.571+.026*u**2+.011*u**4
  const band=clamp((t-.564)*18)*clamp((.91-t)*16)
  const centre=clamp(((fd?.507:.576)-u)*23)
  const duct=clamp((u-(fd?.646:.70))*26)*clamp(((fd?.885:.897)-u)*28)
  const recess=band*(.052*centre+.064*duct)
  const depth=-L+strip(profile,t)+recess
  const x=root.x*u*(1+(fd?.096:.038)*(1-u*u))
  return v(x,lerp(crown,.132,t),lerp(depth,start,arc))
 }
 const lip=q=>q.clone().add(v(f*.032*(Math.abs(q.x)/.84)**3,0,-.049*clamp((start-q.z)*7)))
 const under=q=>q.clone().add(v(0,fd?-.042:-.035,0))
 const levels=[...new Set([...s.back,...profile].map(r=>r[0]))].sort((a,b)=>a-b)
 pairs(ribs,(u,U)=>{
  const tone=shade(white,1-.17*((u+U)*.5)**7)
  pairs(levels,(t,T)=>{
   // The front quarter of the atlas runs right-to-left when viewed from -Z.
   m.q(corner(u,t),corner(U,t),corner(U,T),corner(u,T),tone,
    .875-f*u*.1238,.499-t*.126,.875-f*U*.1238,.499-T*.126)
  })
  const a=corner(u,1),d=corner(U,1),A=lip(a),D=lip(d)
  b.q(a,d,D,A,fd?'#495269':hi,0,0,1,1,fd?'#151a28':lo)
  b.q(A,D,under(D),under(A),fd?'#1d2332':paint,0,0,1,1,fd?'#060712':dark)
  b.q(under(A),under(D),v(f*U*.8,.139,start),v(f*u*.8,.139,start),black)
 })
 const aft=section(s.front-s.radius-.059,f).at(-1),tip=lip(side.at(-1))
 b.q(tip,aft,under(aft),under(tip),fd?black:lo)
 b.tri(side.at(-1),tip,aft,fd?'#354158':paint)
 // The plinth projects just far enough that its upper edge clears the curve.
 // Reuse the actual rear plate region, so the numbers always agree.
 if(f>0){
  const y=fd?.317:.307,z=-L-.014
  b.box(0,y,z+.036,.354,.18,.069,black)
  const plate=(x,h)=>v(x,y+h,z+.075*h-.009)
  const w=fd?.0985:.108,t=1-(fd?246:99)/800
  m.q(plate(.171,.087),plate(-.171,.087),plate(-.171,-.087),plate(.171,-.087),white,.5-w,t,.5+w,t-w*1.27)
 }
 // Lateral stations of the hood. The first rim is exactly the bumper seam,
 // the final one is the windshield edge in the main shell.
 const inner=.515,outer=.88,rows=s.body.filter(r=>r[0]<=hinge.cowl)
 const sections=rows.map(([z])=>z),wings=sections.map(z=>section(z,f)[0])
 const hood=(u,i)=>{
  if(i===0)return corner(u,0)
  if(i===rows.length-1)return deck(hinge.cowl,u)
  const [z,,h,mid]=rows[i],wing=wings[i]
  const roof=fd?.21*u*u+.79*Math.exp(-(((u-.79)/.25)**2)):u*.62+.38*u*u
  const height=lerp(mid,h,roof)+.005*(1-u)
  return v(wing.x*u,lerp(height,wing.y,u**14),z)
 }
 // Intermediate rows along the arch let the skin follow the flare.
 const line=(u,k)=>{
  const j=Math.min(sections.length-2,Math.floor(k))
  return hood(u,j).lerp(hood(u,j+1),k-j)
 }
 const zBands=[0,.135,.39,.66,.882,1,1.3,1.7,2,2.23,3,4]
 const seam=k=>inner+(fd?.202:.246)*clamp((k-1)/1.23)
 const ht=(u,k)=>{
  const p=line(u,k)
  if(k<1)p.y+=Math.sin(Math.PI*k)*(fd?.014:.004)*(1-u**14)
  return p
 }
 const sweep=(q,k)=>q<=inner?q*seam(k)/inner:lerp(seam(k),1,(q-inner)/(1-inner))
 const skin=(q,k)=>ht(sweep(q,k),k)
 const shaded=(q,k,carbon)=>{
  const u=sweep(q,k)
  if(carbon){
   const reflected=.47+.39*Math.cos(8*u-1.44*k)+.08*Math.sin(k*3.4)
   return blend('#060912','#313c4c',reflected*.68+.19*u)
  }
  const gleam=Math.exp(-(((u-.84+.029*Math.cos(k*2))/.061)**2))
  const gloss=blend(paint,hi,.03+gleam*.75)
  return gloss.lerp(color(lo),clamp((u-.916)*9)*.49)
 }
 const local=p=>p.clone().sub(v(0,hinge.y,hinge.z))
 const lid=(u,k)=>local(ht(u,k)).add(v(0,.004,0))
 pairs(zBands,(k,K)=>{
  pairs(ribs,(q,Q)=>{
   const lamp=K<=1&&q>=inner&&Q<=outer
   const carbon=fd&&Q<=inner
   const A=skin(q,k),B=skin(Q,k),C=skin(Q,K),D=skin(q,K)
   const colors=[shaded(q,k,carbon),shaded(q,K,carbon),shaded(Q,K,carbon),shaded(Q,k,carbon)]
   if(lamp){
    b.q(A,B,C,D,black)
    quad(pods,lid(q,k),lid(q,K),lid(Q,K),lid(Q,k),colors,uv,uv)
   }else quad(b,A,D,C,B,colors,uv,uv)
   if(k===0)b.rod(A,B,.0045,fd?'#6b4213':'#505668',4)
   if(lamp&&K===1)pods.rod(lid(q,1),lid(Q,1),.004,black,4)
  })
  b.rod(skin(inner,k),skin(inner,K),.0045,fd?'#090c13':'#5b6577',4)
  if(K<=1)b.rod(ht(outer,k),ht(outer,K),.005,dark,4)
 })
 // Close the narrow strip between the hood and the wheel arch.
 pairs(grid.filter(z=>z<=hinge.cowl),(a,d)=>{
  const rim=z=>{
   let i=1
   while(i<sections.length-1&&z>sections[i])i++
   const t=(z-sections[i-1])/(sections[i]-sections[i-1])
   return line(1,i-1+t)
  }
  b.q(rim(a),rim(d),section(d,f)[0],section(a,f)[0],lo)
 })
 // Join the last panel to the existing cross-section exactly, including the
 // smaller intermediate samples on the rotary hood.
 pairs(ribs,(q,Q)=>{
  const edge=u=>{
   let j=1
   while(j<cowlRibs.length-1&&u>cowlRibs[j])j++
   const a=cowlRibs[j-1],d=cowlRibs[j]
   return deck(hinge.cowl,a).lerp(deck(hinge.cowl,d),(u-a)/(d-a))
  }
  b.q(skin(q,4),skin(Q,4),edge(sweep(Q,4)),edge(sweep(q,4)),black)
 })
 // Black vent banks on the FD. White, raised intercooler duct on the FC.
 if(fd){
  for(const k of [1.15,1.52,1.89]){
   const slot=(u,j,y)=>skin(u,k+j+.31*u).add(v(0,y,0))
   const a=slot(.093,0,.01),d=slot(.364,0,.01)
   b.q(a,d,slot(.35,.223,.009),slot(.099,.223,.009),'#02040a')
   b.q(a,d,slot(.364,.061,.017),slot(.093,.061,.017),'#63758e',0,0,1,1,'#1b2434')
   b.rod(slot(.101,.203,.013),slot(.35,.203,.013),.004,'#3a4252',4)
  }
 }else{
  const mouth=(u,t)=>v(f*u*.263,.771-.013*u**4-.067*t,-1.425+.027*u**2-.018*t)
  const rear=(u,t)=>v(f*u*.233,.744-.007*u**2-.04*t,-.992)
  for(let j=0;j<6;j++){
   const a=j/6,d=(j+1)/6
   b.q(mouth(a,0),mouth(d,0),rear(d,0),rear(a,0),d===1?lo:hi,0,0,1,1,paint)
   b.q(mouth(a,0),mouth(d,0),mouth(d,1),mouth(a,1),black)
   b.rod(mouth(a,0),mouth(d,0),.01,hi,5)
   b.rod(mouth(a,.9),mouth(d,.9),.008,lo,4)
   for(const t of [.32,.64])b.rod(mouth(a,t),mouth(d,t),.003,'#34394a',4)
  }
  b.q(mouth(1,0),mouth(1,1),rear(1,1),rear(1,0),lo)
  b.rod(mouth(1,0),rear(1,0),.01,paint,4)
 }
 popup(pods,fd,hinge,f,lid,paint,hi,lo,inner,outer)
}

// Build the reflector in its raised position, then put it into hinge-local
// space. The entire bucket (lens, bezel and painted lid) moves as one part.
function popup(pods,fd,hinge,f,lid,paint,hi,lo,inner,outer){
 const c=Math.cos(hinge.angle),s=Math.sin(hinge.angle)
 const rotate=(p,sn)=>v(p.x,c*p.y-sn*p.z,sn*p.y+c*p.z)
 const head=(u,k=0)=>rotate(lid(lerp(inner,outer,u),k),s)
 const a=head(0),d=head(1)
 const width=(d.x-a.x)*f
 const face=(u,t,depth=0)=>{
  const p=a.clone().lerp(d,u)
  p.z+=.009-.009*t+depth
  p.y-=t*(fd?.188:.19)
  return rotate(p,-s)
 }
 const bands=[0,.095,.205,.37,.55,.75,.9,1]
 pairs(bands,(u,U)=>{
  const h=lid(lerp(inner,outer,u),0),H=lid(lerp(inner,outer,U),0)
  pods.q(h,H,face(U,1),face(u,1),'#0a0d14',0,0,1,1,'#151925')
  pods.rod(h,H,.009,paint,5)
  pods.rod(face(u,.061,-.007),face(U,.061,-.007),.006,black,4)
 })
 for(const j of [0,1]){
  const x=j?outer:inner
  const end=face(j,1)
  pairs([0,.135,.39,.66,.882,1],(k,K)=>{
   pods.tri(lid(x,k),lid(x,K),end,'#101422')
   pods.rod(lid(x,k),lid(x,K),.007,j?lo:hi,4)
  })
  pods.rod(lid(x,0),end,.007,black,4)
 }
 // A rounded rectangular sealed beam for the FC and an oval, deep housing
 // for the FD. Each ring steps forward to keep the glass clear of the bezel.
 const power=fd?.59:.31
 const arc=x=>Math.sign(x)*Math.abs(x)**power
 const optic=(i,r,z)=>{
  const angle=i*Math.PI/10
  return face(.5+arc(Math.cos(angle))*r*(fd?.106:.111)/width,.514+arc(Math.sin(angle))*r*.351,z)
 }
 const ring=[[1.21,-.013],[1.105,-.02],[1.038,-.021],[.98,-.02],[.86,-.022],[.53,-.027],[0,-.03]]
 for(let i=0;i<20;i++){
  const t=Math.sin((i+.5)*Math.PI/10)
  const metal=t<-.5?'#bac5d0':t>.5?'#697687':'#eef7fc'
  const edge=t<-.5?'#91a5bf':t>.6?'#fde1ae':'#e6f6ff'
  const lamp=t<-.5?'#d5e9f6':t>.6?'#ffeac2':'#fffdf0'
  const col=[black,'#333b49',metal,'#b5c0c9',edge,lamp,'#fffef6']
  for(let j=1;j<ring.length;j++){
   const P=(i,j)=>optic(i,...ring[j])
   pods.q(P(i,j-1),P(i+1,j-1),P(i+1,j),P(i,j),col[j-1],0,0,1,1,col[j])
  }
 }
 for(let j=-3;j<=3;j++){
  const h=.235-.07*(j/3)**2,u=.5+j*.025/width
  pods.rod(face(u,.5-h,-.03),face(u,.5+h,-.03),.0017,'#f1daac',3)
 }
}
