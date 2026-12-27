// AE86 Trueno front clip. A separate angular hood, wraparound black
// bumper and two sealed-beam retractable units share the existing batches.
import {v,color,shade} from './geometry.js'

const black='#090c12',rubber='#171c24'
const clamp=t=>Math.max(0,Math.min(1,t))
const mix=(a,b,t)=>a+(b-a)*t
const pairs=(a,fn)=>{for(let i=1;i<a.length;i++)fn(a[i-1],a[i])}
const blend=(a,b,t)=>color(a).clone().lerp(color(b),clamp(t))
// First coordinate is height fraction, second is the nose's setback.
// The steep white header rolls into a projecting, square rubber bumper.
const profile=[[0,0],[.09,-.013],[.19,-.026],[.29,-.055],[.32,-.075],
 [.38,-.081],[.48,-.079],[.53,-.061],[.59,-.048],[.78,-.043],
 [.88,-.019],[.95,-.039],[1,-.036]]
function interpolate(rows,t){
 let i=1
 while(i<rows.length-1&&t>rows[i][0])i++
 const [a,x]=rows[i-1],[d,y]=rows[i]
 return mix(x,y,clamp((t-a)/(d-a)))
}
export function truenoFront({s,L,b,m,pods,f,section,deck,grid,cowlRibs,quad,paint,hi,lo}){
 const hinge=s.ae86Lamps,start=s.body[0][0],cowl=hinge.cowl
 const side=section(start,f)
 const edge=t=>{
  let i=1
  while(i<s.back.length-1&&t>s.back[i][0])i++
  const a=s.back[i-1][0],d=s.back[i][0]
  return side[i-1].clone().lerp(side[i],clamp((t-a)/(d-a)))
 }
 const front=(u,t,depth=0)=>{
  const p=edge(t),wrap=u**9
  return v(p.x*u*(1+.031*(1-u*u)),
   p.y+.021*(1-u*u)*(1-t),
   mix(-L+interpolate(profile,t),start,wrap)+depth)
 }
 // Holes in the front skin are genuinely recessed, not painted circles.
 const openings=[
  {a:0,d:.515,t:.105,T:.245,depth:.028,type:'grille'},
  {a:.625,d:.95,t:.35,T:.52,depth:.024,type:'marker'},
  {a:0,d:.64,t:.64,T:.87,depth:.042,type:'intake'}
 ]
 const ribs=[0,.13,.26,.39,.515,.57,.625,.74,.82,.89,.95,.98,1]
 const levels=[...new Set([...profile.map(p=>p[0]),...s.back.map(p=>p[0]),
  ...openings.flatMap(p=>[p.t,p.T])])].sort((a,d)=>a-d)
 const panel=t=>t<.29?paint:t<.32?'#38424e':t<.48?'#252b34':
  t<.53?'#161a20':t<.59?'#333941':t<.87?'#202731':t<.95?'#151b24':'#090e17'
 pairs(ribs,(u,U)=>{
  pairs(levels,(t,T)=>{
   const mid=(t+T)/2,midU=(u+U)/2
   if(openings.some(p=>mid>p.t&&mid<p.T&&midU>p.a&&midU<p.d))return
   const base=panel(mid),tone=1-.24*midU**7
   b.q(front(u,t),front(U,t),front(U,T),front(u,T),shade(base,tone*(1-.18*t)),0,0,1,1,
    shade(base,tone*(1-.18*T)))
  })
  const a=front(u,1),d=front(U,1),lip=p=>p.clone().add(v(f*.012*Math.abs(p.x)/.77,-.028,-.009))
  b.q(a,d,lip(d),lip(a),'#121721')
  b.q(lip(a),lip(d),v(d.x,.104,start+.09),v(a.x,.104,start+.09),black)
 })
 // Each opening gets a bevel, an inset back and simple molded details.
 for(const o of openings){
  const {a,d,t,T,depth,type}=o
  const du=type==='marker'?.018:.012,dt=.018
  const l=a===0?0:a+du,r=d-du,top=t+dt,bottom=T-dt
  const at=(u,h,z=depth)=>front(u,h,z)
  const a0=at(a,t,0),a1=at(d,t,0),a2=at(d,T,0),a3=at(a,T,0)
  const p0=at(l,top),p1=at(r,top),p2=at(r,bottom),p3=at(l,bottom)
  b.q(a0,a1,p1,p0,'#353c46');b.q(a1,a2,p2,p1,'#1a2029')
  b.q(a2,a3,p3,p2,'#454c55')
  if(a>0)b.q(a3,a0,p0,p3,'#171b22')
  b.q(p0,p1,p2,p3,black)
  if(type==='marker'){
   // Wide two-colour rectangular corner lights with fluted amber and clear lenses.
   const split=mix(l,r,.6)
   const lens=(u,U,tint,shadow,glint)=>{
    const z=depth-.011
    b.q(at(u,top+.012,z),at(U,top+.012,z),at(U,bottom-.01,z),at(u,bottom-.01,z),tint,0,0,1,1,shadow)
    b.q(at(u,top+.012,z-.002),at(U,top+.012,z-.002),at(U,top+.031,z-.002),at(u,top+.031,z-.002),glint)
    for(let k=1;k<9;k++){
     const x=mix(u,U,k/9)
     b.rod(at(x,top+.04,z-.002),at(x,bottom-.015,z-.002),.0013,glint,3)
    }
   }
   lens(l+.009,split-.006,'#cdd7de','#626f81','#eef9ff')
   lens(split+.004,r-.006,'#ffb52e','#a9500d','#ffdd83')
  }else{
   const n=type==='grille'?3:4
   for(let i=1;i<=n;i++){
    const h=mix(top,bottom,i/(n+1))
    b.q(at(l,h,depth-.012),at(r,h,depth-.012),at(r,h+.011,depth-.012),at(l,h+.011,depth-.012),'#454b54',0,0,1,1,'#20262f')
   }
   if(type==='intake')for(let i=1;i<=5;i++){
    const u=mix(l,r,i/6)
    b.rod(at(u,top+.008,depth-.009),at(u,bottom-.012,depth-.009),.004,'#252d36',3)
   }
  }
 }
 // Reuse the front badge and matching rear license number from the existing atlas.
 if(f>0){
  const label=(x,y)=>v(x,.474+y,-L-.05)
  b.box(0,.474,-L-.027,.197,.048,.027,black)
  m.q(label(.09,.019),label(-.09,.019),label(-.09,-.019),label(.09,-.019),'#fff',
   .75+211/512*.25,1-(512+33/210*132)/1024,
   .75+301/512*.25,1-(512+65/210*132)/1024)
  const plate=(x,y)=>v(x,.288+y,-L-.207/2)
  b.box(0,.288,-L-.058,.338,.161,.065,black)
  m.q(plate(.156,.078),plate(-.156,.078),plate(-.156,-.078),plate(.156,-.078),'#fff',
   .398,.8475,.602,.7186)
 }
 // Hood and fender meet exactly on the side skin. The mostly flat hood
 // keeps the AE86's creases rather than the rounded RX-7 shoulder.
 function skin(z,u){
  const wing=section(z,f)[0]
  if(z===start)return front(u,0)
  if(z===cowl)return deck(z,u)
  const h=deck(z,0).y
  const crown=mix(h+.006,wing.y,u**7)
  return v(wing.x*u,crown-.009*Math.sin(Math.PI*u)**2,z)
 }
 const inner=.50,outer=.91,z0=start+.028,z1=hinge.z
 const U=[0,.26,.42,inner-.012,inner,inner+.012,.68,.82,outer-.012,outer,outer+.012,.965,1]
 const Z=[...new Set([start,z0-.008,z0,z1,z1+.009,cowl,
  ...s.body.map(r=>r[0]).filter(z=>z>start&&z<cowl),
  ...grid.filter(z=>z>start&&z<cowl)])].sort((a,d)=>a-d)
 const uv=[0,0,0,0]
 const tint=(z,u)=>{
  const crest=Math.exp(-(((u-.95)/.07)**2))
  const base=blend(paint,hi,.16+crest*.52)
  return base.lerp(color(lo),.12*(1-u)*clamp((z-start)/.9))
 }
 // Make a thin shut line on all four sides of each white lamp lid.
 const isOpening=(z,u)=>z>z0&&z<z1&&u>inner&&u<outer
 const loc=p=>p.clone().sub(v(0,hinge.y,hinge.z))
 const lid=(z,u)=>loc(skin(z,u)).add(v(0,.004,0))
 pairs(Z,(z,Z1)=>{
  pairs(U,(u,U1)=>{
   const a=skin(z,u),d=skin(Z1,u),c=skin(Z1,U1),e=skin(z,U1)
   const colors=[tint(z,u),tint(Z1,u),tint(Z1,U1),tint(z,U1)]
   if(isOpening((z+Z1)/2,(u+U1)/2)){
    const down=p=>p.clone().add(v(0,-.034,0))
    b.q(down(a),down(d),down(c),down(e),black)
    const innerL=inner+.011,outerL=outer-.011
    const left=Math.max(innerL,u),right=Math.min(outerL,U1)
    const frontZ=Math.max(z0+.009,z),rearZ=Math.min(z1-.008,Z1)
    if(right>left&&rearZ>frontZ)
     quad(pods,lid(frontZ,left),lid(rearZ,left),lid(rearZ,right),lid(frontZ,right),colors,uv,uv)
   }else quad(b,a,d,c,e,colors,uv,uv)
  })
 })
 // Fill the gap where the finer hood samples meet the windshield mesh.
 pairs(U,(u,U1)=>{
  const at=x=>{
   let j=1
   while(j<cowlRibs.length-1&&x>cowlRibs[j])j++
   return deck(cowl,cowlRibs[j-1]).lerp(deck(cowl,cowlRibs[j]),(x-cowlRibs[j-1])/(cowlRibs[j]-cowlRibs[j-1]))
  }
  b.q(skin(cowl,u),skin(cowl,U1),at(U1),at(u),lo)
 })
 // Fine crease of the bonnet on either side of the headlight aperture.
 const seam=(z,u)=>skin(z,u).add(v(0,.0045,0))
 pairs(Z.filter(z=>z>=z1),(z,Z1)=>{
  b.q(seam(z,.69),seam(Z1,.69),seam(Z1,.7),seam(z,.7),'#8490a2')
  b.q(seam(z,.932),seam(Z1,.932),seam(Z1,.94),seam(z,.94),hi)
 })
 // Construct the raised bucket in hinge space, then inverse-rotate its
 // lens and housing. Closing the hinge hides them beneath the hood.
 const a=inner+.011,d=outer-.011,z=z0+.009,Z1=z1-.008
 const rotate=(p,angle)=>v(p.x,p.y*Math.cos(angle)-p.z*Math.sin(angle),p.y*Math.sin(angle)+p.z*Math.cos(angle))
 const opened=u=>rotate(lid(z,mix(a,d,u)),hinge.angle)
 const optic=(u,t,push=0)=>{
  const p=opened(u);p.y-=.205*t;p.z+=.024*t-push
  return rotate(p,-hinge.angle)
 }
 pods.q(optic(0,0),optic(1,0),optic(1,1),optic(0,1),rubber)
 for(const u of [0,1]){
  const U1=mix(a,d,u)
  const line=Z.filter(k=>k>z&&k<Z1)
  pairs([z,...line,Z1],(k,K)=>{
   pods.tri(lid(k,U1),lid(K,U1),optic(u,1),'#202631')
   pods.rod(lid(k,U1),lid(K,U1),.0035,paint,4)
  })
  pods.rod(optic(u,0),optic(u,1),.0035,black,4)
 }
 pods.q(lid(Z1,a),lid(Z1,d),optic(1,1),optic(0,1),black)
 const rect=(x0,y0,x1,y1,depth,col,low=col)=>pods.q(optic(x0,y0,depth),optic(x1,y0,depth),optic(x1,y1,depth),optic(x0,y1,depth),col,0,0,1,1,low)
 rect(.04,.075,.96,.925,.004,'#424953','#181e29')
 rect(.075,.12,.925,.88,.009,'#b8c2cb','#596778')
 rect(.102,.15,.898,.85,.013,'#fffbe8','#bac9d3')
 rect(.125,.18,.875,.35,.015,'#fcffff','#dfe9e8')
 rect(.125,.64,.875,.82,.015,'#a7b3bd','#f6ead0')
 for(let i=1;i<12;i++){
  const u=mix(.13,.87,i/12)
  pods.rod(optic(u,.18,.017),optic(u,.82,.017),.0015,'#d7e4e7',3)
 }
 for(const t of [.38,.59])pods.rod(optic(.12,t,.017),optic(.88,t,.017),.0014,'#8697a8',3)
}
