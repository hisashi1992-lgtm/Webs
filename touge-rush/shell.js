import {v,shade,color} from './geometry.js'
import {palette} from './finish.js'
const clamp=x=>Math.min(1,Math.max(0,x))
const mix=(a,b,t)=>a+(b-a)*t
const rubber='#0a0d15',white='#fff',sides=[-1,1]
function sample(rows,z){
 let i=1
 while(i<rows.length-1&&z>rows[i][0])i++
 const a=rows[i-1],b=rows[i],t=clamp((z-a[0])/(b[0]-a[0]))
 return a.map((x,j)=>mix(x,b[j],t))
}
function quad(batch,a,b,c,d,colors,us,vs){
 const i=batch.pos.length/3
 batch.pt(a,color(colors[0]),us[0],vs[0]);batch.pt(b,color(colors[1]),us[1],vs[1])
 batch.pt(c,color(colors[2]),us[2],vs[2]);batch.pt(d,color(colors[3]),us[3],vs[3])
 batch.idx.push(i,i+1,i+2,i,i+2,i+3)
}
const samples=[0,.137,.245,.39,.485,.56,.64,.716,.79,.861,.922,.967,.992,1]
export function shell(id,s,L,b,m,brakes,ink=false){
 const [paint,high,low,deep]=palette(id,ink),fd=id===1,nsx=id===5,civic=id===4
 const rows=s.body.map(([z,w,y,h])=>[z,w,y,h??y])
 const first=rows[0],last=rows.at(-1),start=first[0],end=last[0],R=s.radius+.022
 // Wrapped rear volume with model-specific curvature, setback and valance.
 function rear(u,t,offset=0){
  const n=Math.abs(u),[,r,dz]=sample(s.back,t)
  const wrap=s.corners*n*n+(1-s.corners)*(1-Math.sqrt(1-n**(fd||nsx?5:9)))
  let floor=s.sill
  if(fd)floor+=.035*clamp((.84-n)*5)
  if(nsx)floor+=.052*clamp((.76-n)*6)
  const crown=s.round*(.35*n*n+.65*n**6)
  return v(s.shoulder*r*u,mix(s.top-crown,floor,t),mix(L+dz,end,wrap)+offset)
 }
 function nose(u,t){
  const a=Math.abs(u),width=first[1]*(.946+.054*Math.sin(t*3))
  return v(width*u,mix(first[2]-.041*a*a,.132,t),-L-.055*(1-a**3)*Math.sin(t*3))
 }
 for(const f of sides){
  for(let i=1;i<samples.length;i++){
   const u=samples[i-1]*f,d=samples[i]*f
   for(let j=1;j<s.back.length;j++){
    const t=s.back[j-1][0],a=s.back[j][0]
    m.q(rear(u,t),rear(d,t),rear(d,a),rear(u,a),white,.5+u*.496,.997-t*.495,.5+d*.496,.997-a*.495)
    m.q(nose(u,t),nose(d,t),nose(d,a),nose(u,a),white,.875-u*.123,.497-t*.121,.875-d*.123,.497-a*.121)
   }
   // Curved boot lid joins the rear face, including the overhanging centre.
   const outer=q=>v(q*s.shoulder*s.back[0][1],s.top-s.round*(.35*q*q+.65*q**6),end)
   const outerCol=q=>Math.abs(q)>.925?high:Math.abs(q)>.777?shade(paint,1.09):paint
   b.q(outer(u),outer(d),rear(d,0),rear(u,0),outerCol(d),0,0,1,1,shade(outerCol(d),id===3?.88:1.05))
   b.q(rear(u,1),rear(d,1),v(d*.73,.12,end-.14),v(u*.73,.12,end-.14),rubber)
  }
 }
 // Cut the wheel openings out of the side skin; the dark inner liner and
 // folded rim follow the same edge so the sides stay closed in a drift.
 const wheelZ=[s.front,s.rear]
 const stations=new Set(rows.map(r=>r[0]))
 for(const z of wheelZ){
  for(let k=0;k<=12;k++)stations.add(z+R*Math.cos(Math.PI*k/12))
  for(const f of sides)stations.add(z+f*(R+.017))
 }
 const grid=[...stations].sort((a,b)=>a-b)
 function section(z,f){
  const [,w,h]=sample(rows,z),dist=Math.min(...wheelZ.map(p=>Math.abs(z-p)))
  const flare=clamp((R+.088-dist)*12),crown=id===0?.023:fd?.055:.038
  const merge=clamp((z-rows.at(-2)[0])/(end-rows.at(-2)[0]))
  const front=clamp((rows[1][0]-z)/(rows[1][0]-start))
  const base=mix(.132,s.sill,merge)
  const arch=dist<=R+.00001?s.radius+Math.sqrt(Math.max(0,R*R-dist*dist)):base
  const top=h-crown
  return s.back.map(([t])=>{
   let x=w*(.968+.032*Math.sin((t+.062)*3))+.015*flare*(.52+.48*t)
   const y=top-t*(top-base)
   let pos=v(f*x,Math.max(y,arch),z)
   if(merge)pos.lerp(rear(f,t),merge)
   if(front)pos.lerp(nose(f,t),front)
   return pos
  })
 }
 function archEdge(z,f){
  const A=section(z,f).at(-1),d=z-(z<0?s.front:s.rear)
  if(Math.abs(d)>R+.02)return null
  const lip=A.clone();lip.x+=f*.008;lip.z+=d*.064;lip.y+=Math.max(0,A.y-s.radius)*.064
  const inset=A.clone();inset.x-=f*(s.tyre+.051)
  return {A,lip,inset}
 }
 for(const f of sides){
  let prev=section(grid[0],f),edge=null
  for(let i=1;i<grid.length;i++){
   const a=grid[i-1],z=grid[i],nxt=section(z,f)
   const texU=z=>.006+.988*(z-start)/(end-start)
   const texV=(p,z)=>{
    const v=.246-.242*clamp((sample(rows,z)[2]-.035-p.y)/(sample(rows,z)[2]-.166))
    return civic?v*.5+(f<0?.125:0):v
   }
   for(let j=1;j<prev.length;j++){
    const A=prev[j-1],B=nxt[j-1],C=nxt[j],D=prev[j]
    if(A.y===D.y&&B.y===C.y)continue
    const intensity=f===1?.9:.785
    const tone=(x,pt)=>shade(white,intensity*(.92+.08*Math.cos(x*3))*(pt.y<.22?.8:1))
    quad(m,A,B,C,D,[tone(a,A),tone(z,B),tone(z,C),tone(a,D)],[texU(a),texU(z),texU(z),texU(a)],[texV(A,a),texV(B,z),texV(C,z),texV(D,a)])
   }
   const next=archEdge(z,f)
   if(edge&&next){
    b.q(edge.A,next.A,next.inset,edge.inset,rubber)
    b.q(edge.A,next.A,next.lip,edge.lip,id===0&&next.A.y<.484?rubber:shade(paint,next.A.y>.49?1.14:.76))
    const centre=v(f*(s.w-s.tyre-.07),s.radius,z<0?s.front:s.rear)
    b.tri(edge.inset,next.inset,centre,'#080910')
   }
   edge=next;prev=nxt
  }
  const deck=(z,u)=>{
   if(z===end)return v(f*u*s.shoulder*s.back[0][1],s.top-s.round*(.35*u*u+.65*u**6),z)
   if(z===start)return nose(f*u,0)
   const [,w,h,mid]=sample(rows,z)
   const top=section(z,f)[0]
   return v(f*u*Math.abs(top.x),mix(mid,h,Math.sin(u*1.95))+.012*(1-u)-u**9*(h-top.y),z)
  }
  // Tangent highlights accentuate the shoulder outside the glass.
  const pts=[0,.46,.652,.716,.762,.83,.905,.955,1]
  for(let j=1;j<rows.length;j++){
   const a=rows[j-1][0],z=rows[j][0]
   for(let k=1;k<pts.length;k++){
    const u=pts[k-1],d=pts[k]
    const gloss=(q,t)=>{
     // Black bonnet between the FD's yellow pop-ups and curved front wings.
     if(fd&&a>=-2.02&&z<=-.983&&d<=.716){
      const gleam=Math.max(0,1-Math.abs(q-.53-.1*Math.sin(5*t))*6)
      return color('#080b13').clone().lerp(color('#343a49'),.24+.62*gleam+.14*Math.cos(t*9))
     }
     const bright=clamp(1-Math.abs(q-.93-.024*Math.sin(4*t))*14)
     return color(paint).clone().lerp(color(high),bright*(f===1?.86:.64)).multiplyScalar(q>.995?.78:1)
    }
    quad(b,deck(a,u),deck(z,u),deck(z,d),deck(a,d),[gloss(u,a),gloss(u,z),gloss(d,z),gloss(d,a)],[0,0,0,0],[0,0,0,0])
   }
  }
  // Rolled edges of the bonnet and the shut line between hood and wing.
  for(let j=1;j<rows.length&&rows[j][0]<=-.55;j++){
   const z=rows[j][0],a=rows[j-1][0]
   const lip=(at,u)=>deck(at,u).add(v(0,.004,0))
   const u=fd?.716:nsx?.46:.762
   b.q(lip(a,u),lip(z,u),lip(z,u+.009),lip(a,u+.009),shade(paint,.55))
   b.q(lip(a,u+.009),lip(z,u+.009),lip(z,u+.026),lip(a,u+.026),shade(paint,1.23))
  }
  // Details sit on the same cross-sections as the bonnet.
  const skin=(z,u,y=.009)=>deck(z,u).add(v(0,y,0))
  if(fd){
   for(const z of [-1.55,-1.474,-1.398]){
    b.q(skin(z,.205),skin(z,.49),skin(z+.048,.48),skin(z+.048,.2),'#03040b')
    b.rod(skin(z,.205,.015),skin(z,.49,.015),.007,'#444959',4)
   }
  }else if(id===8){
   const a=skin(-1.59,0,.114),p=skin(-1.59,.36,.104),q=skin(-1.04,.29,.018),d=skin(-1.04,0,.018)
   b.q(a,p,q,d,paint,0,0,1,1,high)
   b.q(a,p,skin(-1.59,.36),skin(-1.59,0),rubber)
   b.tri(p,skin(-1.59,.36,-.003),q,low)
   b.rod(p,a,.013,high,5);b.rod(p,q,.014,paint,5)
   b.rod(skin(-1.59,0),a,.009,paint,4)
   b.q(skin(-1.51,.449),skin(-1.51,.626),skin(-1.202,.609),skin(-1.222,.43),deep)
   for(let k=0;k<4;k++)b.rod(skin(-1.46+k*.063,.446,.018),skin(-1.46+k*.063,.61,.017),.01,low,4)
  }else if(id===9){
   for(let k=0;k<5;k++){
    const z=-1.72+k*.105
    b.q(skin(z,.041),skin(z+.06,.467),skin(z+.14,.438),skin(z+.09,.041),rubber)
    b.rod(skin(z,.04,.015),skin(z+.06,.467,.016),.009,low,4)
   }
  }else if(id===11){
   // Follow the bonnet tessellation so the swept lamps stay flush.
   const tip=skin(-1.621,.955,.006)
   for(let k=2;k<pts.length;k++){
    const u=pts[k-1],d=pts[k]
    const near=q=>skin(start,q,.005),mid=q=>skin(-1.854,q,.005)
    if(u>=.716){
     b.q(near(u),near(d),mid(d),mid(u),u>.955?rubber:'#dce5ea',0,0,1,1,'#67738e')
     b.tri(mid(u),mid(d),tip,u>.95?rubber:'#8899af')
    }else b.tri(near(u),near(d),mid(.716),'#b4cadc')
   }
   b.rod(skin(-1.854,.716,.005),tip,.006,rubber,4)
  }else if(id===10){
   const a=skin(-2.228,.625),c=skin(-1.653,.89,.021),d=skin(-1.945,.895,.017)
   b.q(a,skin(-1.945,.709,.021),c,d,'#27354a')
   b.rod(a,d,.028,'#fdf9e9',5);b.rod(d,c,.018,'#d1e3fb',5)
   b.rod(a,skin(-1.945,.715,.022),.018,'#91a5bf',5)
   b.q(skin(-1.733,.307),skin(-1.733,.491),skin(-1.375,.384),skin(-1.375,.362),rubber)
  }
  if(ink){
   // Stainless hood edge, fender top and black lower lip. Stay on the
   // original stations so the accents follow each car's actual contours.
   for(let j=1;j<rows.length;j++){
    const a=rows[j-1][0],z=rows[j][0],lit=(a<-.8||a>.56)
    if(id===11&&z<=-1.621)continue
    const at=(t,u)=>deck(t,u).add(v(0,.005,0))
    b.q(at(a,.955),at(z,.955),at(z,.973),at(a,.973),lit?'#f8edce':high)
    if(lit)b.q(at(a,.746),at(z,.81),at(z,.85),at(a,.751),shade(high,1.11))
   }
   const trim=rubber
   b.box(f*(s.w-.054),.129,(s.front+s.rear)/2,.124,.076,s.rear-s.front-2*R-.05,trim)
   b.box(f*(s.w+.009),.155,(s.front+s.rear)/2,.009,.012,s.rear-s.front-2*R-.07,fd?high:'#667491')
   const lipEdge=nose(f,1).add(v(f*.032,0,-.041))
   const corner=section(rows[1][0],f).at(-1),kick=section(s.front-R-.05,f).at(-1)
   const lower=p=>p.clone().add(v(0,-.039,0))
   b.q(lipEdge,corner,lower(corner),lower(lipEdge),rubber)
   b.q(corner,kick,lower(kick),lower(corner),rubber)
   b.tri(nose(f,1),corner,lipEdge,'#475276')
   for(let j=1;j<samples.length;j++){
    const u=samples[j-1]*f,d=samples[j]*f
    const edge=(x,k)=>nose(x,1).add(v(.032*x,-.039*k,-.041))
    b.q(edge(u,0),edge(d,0),edge(d,1),edge(u,1),rubber)
    b.q(nose(u,1),nose(d,1),edge(d,0),edge(u,0),'#48516c')
   }
  }
  // Fill the tiny shoulder gap where the fender follows the wheel flare.
  for(let i=1;i<grid.length;i++){
   const z=grid[i],a=grid[i-1]
   let j=1
   while(rows[j][0]<z)j++
   const x=rows[j-1][0],y=rows[j][0]
   const edge=z=>deck(x,1).lerp(deck(y,1),(z-x)/(y-x))
   b.q(edge(a),edge(z),section(z,f)[0],section(a,f)[0],shade(paint,.76))
  }
 }
 b.box(0,.187,.005,s.w*1.38,.139,2*L-.46,rubber)
 b.box(0,.216,s.rear,1.44,.124,.416,'#10101a')
 // Brake overlays follow the lamp positions on the actual curved face.
 const lens=(cx,cy,rx,ry,box=false)=>{
  const point=(x,y)=>rear(x/500-1,y/400,.009)
  const ctr=point(cx,cy)
  let prev
  for(let i=0;i<=16;i++){
   const a=i*Math.PI/8,shape=x=>box?Math.sign(x)*Math.abs(x)**.29:x
   let q=point(cx+rx*shape(Math.cos(a)),cy+ry*shape(Math.sin(a)))
   if(prev)brakes.tri(ctr,prev,q,'#ff3829')
   prev=q
  }
 }
 const pairs=[
  [[167,153,93,24,1],[171,97,129,11,1]],
  [[159,76,20,23],[216,76,20,23]],
  [[138,147,34,35],[220,147,34,35]],
  [[101,83,47,48],[216,96,37,37]],
  [[71,67,42,22,1],[67,149,47,14,1]],
  [[226,92,126,15,1]],
  [[171,162,71,30,1]],
  [[97,101,47,49],[226,101,43,46]],
  [[152,139,115,19,1]],
  [[110,80,76,19,1],[196,133,64,14,1]],
  [[117,102,47,47],[240,106,36,36]],
  [[63,29,41,15,1],[146,45,41,9,1],[64,111,41,7,1]]
 ][id]
 for(let f of sides)for(const [x,y,w,h,r] of pairs)lens(f<0?x:1000-x,y,w,h,r)
 if(fd||id===3||id===2)lens(500,id===3?18:24,fd?71:id===3?51:32,5,true)
 // Project the glow onto the same curved surface as the lit lenses.
 const mean=i=>pairs.reduce((n,p)=>n+p[i],0)/pairs.length
 return rear(1-mean(0)/500,mean(1)/400,.031)
}

export function cabin(id,s,b,m,ink=false){
 const [paint,hi,lo]=palette(id,ink),fd=id===1,nsx=id===5,civic=id===4
 const back=s.hatch??4,wind=s.wind??1,roof=s.roof,base=s.body
 const top=(i,f,t)=>{
  const [z,w,h]=roof[i],edge=(fd?.066:.041)*(t*t*.31+t**8*.69)
  return v(f*w*t,h-edge,z-(i>=back?.055:i<=wind?-.049:0)*t*t)
 }
 const postColor=nsx?'#111725':paint
 const foot=(z,f,offset=0)=>{
  const [,w,h]=sample(base,z)
  const t=civic?clamp((z-1.6)/.216):0
  return v(f*(w*(fd?.895:.919)+offset-.085*t),h-.029-.008*t,z)
 }
 const sections=[0,.39,.742,.91,1]
 for(const f of sides){
  for(let i=1;i<roof.length;i++){
   const screen=i<=wind,hatch=i>back,n=roof.length-1
   const width=hatch?1-s.border:screen?.948:1
   const at=(i,t)=>top(i,f,t*width)
   for(let j=1;j<sections.length;j++){
    const a=sections[j-1],z=sections[j]
    const A=at(i-1,a),B=at(i-1,z),C=at(i,z),D=at(i,a)
    if(hatch){
     const uv=x=>.25+f*x*.246
     const v=i=>.498-(roof[i][0]-roof[back][0])/(roof[n][0]-roof[back][0])*.244
     m.q(A,B,C,D,white,uv(a),v(i-1),uv(z),v(i))
    }else if(screen){
     const uv=x=>.875-f*x*.122
     const v=i=>.255+(roof[i][0]-roof[0][0])/(roof[wind][0]-roof[0][0])*.113
     m.q(A,B,C,D,white,uv(a),v(i-1),uv(z),v(i))
    }else{
     const material=nsx?(j===4?'#3f5066':'#151c2d'):j===4?hi:j===3?shade(paint,1.048):paint
     b.q(A,B,C,D,material)
    }
   }
   const e=top(i-1,f,1),g=top(i,f,1)
   if(width<1)b.q(at(i-1,1),at(i,1),g,e,id===6||nsx||id===11&&hatch?rubber:postColor)
   const lowerA=foot(e.z,f),lowerB=foot(g.z,f)
   const panel=(civic||id>=7)&&hatch
   if(panel){
    if(id>=7&&id!==11&&i===back+1){
     const corner=foot(e.z+.22,f,.007)
     b.tri(e,corner,lowerA,'#192541')
     b.q(e,g,lowerB,corner,postColor)
     b.rod(e,corner,.015,rubber,5)
    }else b.q(e,g,lowerB,lowerA,postColor)
   }
   else{
    // Tint, a fine belt seal and the sky reflection on each pane.
    const pane=[0,.12,.39,.48,.92,1],tints=ink?['#0a142f','#254374','#516e9d','#162446','#0a132b']:['#111728','#273451','#495a73','#202e43','#111827']
    for(let j=1;j<pane.length;j++){
     const a=pane[j-1],d=pane[j]
     b.q(e.clone().lerp(lowerA,a),g.clone().lerp(lowerB,a),g.clone().lerp(lowerB,d),e.clone().lerp(lowerA,d),tints[j-1],0,0,1,1,tints[j]||rubber)
    }
   }
   if(ink){
    const right=top(i,f,.906),left=top(i-1,f,.906)
    b.rod(e,g,.02,rubber,4)
    if(screen||hatch)b.rod(at(i-1,1),at(i,1),.012,rubber,4)
    else{
     b.rod(left,right,.011,'#b8d4ff',4)
     const seam=(a,b,x)=>a.clone().lerp(b,x).add(v(0,.005,0))
     b.q(seam(left,e,.22),seam(right,g,.22),seam(right,g,.49),seam(left,e,.47),'#6987bf')
    }
   }
   b.rod(e,g,screen?.017:.011,screen?postColor:nsx||id===6?rubber:postColor,4)
   if(!panel&&(!hatch||id===6||nsx))b.rod(lowerA,lowerB,.012,rubber,4)
   if(i===n){
    b.q(g,lowerB,foot(roof[n][0]+.012,f),top(n,f,.84),postColor)
   }
  }
  // Angled window divider and fixed quarter glass. Extend it to the beltline.
  const head=sample(roof,s.pillar),post=v((head[1]+.006)*f,head[2]-(fd?.077:.048),s.pillar)
  const bottom=foot(s.pillar+(civic?.025:fd?.117:.059),f,.018);bottom.y+=.027
  b.rod(post,bottom,fd?.04:.027,rubber,5)
  if(id<7&&!fd&&id!==5&&id!==6&&id!==4){
   const a=top(back,f,1),d=foot(a.z+(id===0?.602:.421),f,.008)
   d.y+=.034
   const k=top(roof.length-1,f,1)
   b.tri(a,d,k,postColor)
   b.tri(k,d,foot(k.z,f,.013),postColor)
   b.rod(a,d,.013,rubber,4)
  }
  if(fd){
   // The dark quarter window tapers into the hatch behind the door handle.
   const join=top(back+2,f,1),belt=foot(1.385,f,.008)
   belt.y+=.025
   b.rod(join,belt,.026,paint,5,.071)
   b.rod(foot(.715,f,.01),belt,.014,rubber,5)
   const p=foot(.718,f,.023)
   b.rod(p,v(f*.748,.912,.655),.027,rubber,4)
  }
  if(id===6)b.rod(top(4,f,1).add(v(0,-.026,0)),foot(.71,f,.012),.039,paint,5)
  if(id===11){
   const pillar=foot(1.097,f,.014),edge=top(5,f,1)
   b.rod(edge,pillar,.024,rubber,4)
   // The garnishes sit directly on the sloping sides of the hatch.
   const upper=top(7,f,1),lower=top(8,f,1)
   const seam=top(8,f,.912)
   b.rod(upper,lower,.009,'#fc2341',4,.015)
   b.rod(top(7,f,.909),seam,.009,rubber,4)
  }
  if(civic){
   const p=top(roof.length-1,f,1),q=top(roof.length-2,f,1)
   const z=base.at(-1)[0]
   const corner=v(f*.71,.903,z),from=v(f*.687,.903,z+.034)
   b.tri(q,p,corner,paint);b.tri(corner,p,from,paint)
  }
  // Streamlined mirrors, with a dark seal and a silver-blue reflecting face.
  const x=f*(s.w+.095),z=base[0][0]*.254,y=s.base+.096
  b.rod(foot(z-.06,f),v(x-f*.049,y-.014,z),.024,rubber,5,.037)
  const mirror=(n,r,off)=>{
   const a=n*Math.PI/6
   return v(x+f*(Math.cos(a)*r*.096),y+Math.sin(a)*r*.053+Math.cos(a)*.009,z+off)
  }
  for(let i=0;i<12;i++){
   const col=id===0?rubber:i<5?paint:lo
   b.q(mirror(i,1,.032),mirror(i+1,1,.032),mirror(i+1,.68,-.055),mirror(i,.68,-.055),col)
   b.q(mirror(i,1,.032),mirror(i+1,1,.032),mirror(i+1,.81,.039),mirror(i,.81,.039),rubber)
   b.tri(mirror(i,.81,.039),mirror(i+1,.81,.039),v(x,y,z+.037),i<5?'#b4c9df':'#536682')
   b.tri(mirror(i,.68,-.055),mirror(i+1,.68,-.055),v(x,y,z-.083),col)
  }
 }
 if(id===2){
  const a=v(-.29,.768,-1.49),d=v(.29,.768,-1.49)
  b.q(a,d,v(.29,.706,-1.49),v(-.29,.706,-1.49),rubber)
  b.q(a,d,v(.232,.762,-1.04),v(-.232,.762,-1.04),hi)
  for(const f of sides)b.tri(v(f*.29,.768,-1.49),v(f*.29,.706,-1.49),v(f*.232,.762,-1.04),lo)
 }
 if(nsx)for(let j=0;j<4;j++)b.box(0,.864,1.614+j*.069,1.1,.012,.035,'#661422')
 // Hood seams and raised pop-up lights on the 80s/90s coupes.
 for(const f of sides){
  const a=base[0][0],x=f*s.w*.676
  if(id<7&&id!==3&&!civic){
   const z=a+.154,ht=sample(base,z+.179)[2]+.092,ww=fd?.227:nsx?.258:.279
   const left=x-ww/2,right=x+ww/2
   const p=v(left,ht,z),q=v(right,ht,z),r=v(right,ht-.151,z),t=v(left,ht-.151,z)
   const a0=v(left,ht-.135,z+.297),a1=v(right,ht-.135,z+.297)
   b.q(p,q,r,t,rubber);b.q(p,q,a1,a0,paint)
   b.tri(p,t,a0,rubber);b.tri(q,r,a1,rubber)
   b.box(x,ht-.075,z-.004,ww*.83,.103,.007,'#fff8d3')
   b.box(x,ht-.034,z-.009,ww*.824,.024,.005,white)
   b.box(x,ht-.087,z-.009,ww*.816,.009,.006,'#f4daac')
   b.box(x,ht-.133,z-.004,ww*.804,.014,.013,'#65616a')
   if(ink){
    b.rod(p,q,.008,rubber,4)
    b.rod(p,a0,.007,rubber,4);b.rod(q,a1,.007,rubber,4)
    b.box(x,ht-.117,z-.012,ww*.795,.013,.01,'#ffb34d')
    b.box(x,ht-.069,z-.012,ww*.44,.055,.014,'#fffef4')
    for(let i=-3;i<=3;i++)b.box(x+i*ww*.106,ht-.071,z-.018,.003,.078,.004,'#ffd998')
   }
  }
 }
}

export function spoiler(id,s,L,b,brakes,ink=false){
 const [paint,hi,lo,deep]=palette(id,ink)
 // Sections of the aerofoil. Each row places its leading and trailing edges.
 function wing(xs,y,z,chord,t,rise,drop,main=paint,tip=hi){
  const edge=(x,f)=>{
   const k=(x/xs.at(-1))**2,Y=y-drop*k,Z=z-k*.047
   return [v(f*x,Y,Z-chord*.5),v(f*x,Y+rise,Z+chord*.5),v(f*x,Y+rise-t,Z+chord*.5),v(f*x,Y-t*.72,Z-chord*.5)]
  }
  for(const f of sides){
   let prev=edge(0,f)
   for(const x of xs){
    const cur=edge(x,f)
    for(let j=0;j<4;j++){
     const n=(j+1)%4
     b.q(prev[j],cur[j],cur[n],prev[n],[main,tip,shade(main,.39),shade(main,.6)][j])
    }
    prev=cur
   }
   b.q(...prev,main)
  }
 }
 // Variable cross section for the twin sculpted wing stays.
 function stays(rows,col=paint){
  for(const f of sides){
   let prev
   for(const [x,y,z,w,h,d] of rows){
    const pts=[]
    for(let j=0;j<8;j++){
     const t=j*Math.PI*.25
     pts.push(v(f*(x-w*Math.sin(t)),y+h*Math.sin(t),z+d*Math.cos(t)))
    }
    if(prev)for(let j=0;j<8;j++){
     const n=(j+1)%8
     b.q(prev[j],pts[j],pts[n],prev[n],shade(col,[.9,1.19,1.13,.8,.62,.45,.43,.64][j]))
    }
    prev=pts
   }
   for(let j=2;j<8;j++)b.tri(prev[0],prev[j-1],prev[j],col)
  }
 }
 if(id===11){
  // Small roof spoiler following the glass, integrated third brake light.
  wing([.28,.54,.658],1.468,1.481,.237,.041,-.012,.04)
  for(const f of sides){
   const a=v(f*.63,1.399,1.52),c=v(f*.65,1.417,1.334)
   b.tri(a,c,v(f*.654,1.309,1.526),rubber)
   b.rod(c,a,.019,paint,5)
  }
  b.box(0,1.428,1.595,.55,.036,.02,rubber)
  b.box(0,1.433,1.61,.496,.018,.012,'#b91424')
  brakes.box(0,1.433,1.619,.489,.017,.009,'#ff473c')
  b.rod(v(0,1.476,1.091),v(0,1.554,1.215),.051,rubber,6,.013)
 }else if(id===7){
  wing([.21,.48,.712],1.04,2.089,.191,.047,.023,.024)
  stays([[.592,.889,1.977,.075,0,.163],[.632,.935,2.001,.033,0,.121],[.65,1.021,2.054,.022,0,.099]])
  b.box(0,1.038,2.185,.621,.021,.009,'#aa0d1e')
 }else if(id===8){
  wing([.29,.61,.742],1.205,1.966,.208,.055,.026,.019)
  stays([[.611,.893,1.862,.085,0,.165],[.668,.981,1.884,.039,0,.144],[.707,1.176,1.91,.024,0,.109],[.711,1.224,1.923,.017,0,.083]])
  b.box(0,1.203,2.073,.482,.024,.018,'#970e28')
  brakes.box(0,1.204,2.085,.46,.018,.008,'#ff4532')
 }else if(id===9){
  wing([.425,.706],1.244,1.984,.196,.033,.024,0)
  wing([.417,.711],1.143,1.976,.156,.023,.021,0,rubber,'#3e4550')
  stays([[.593,.919,1.887,.081,0,.159],[.683,1.025,1.911,.032,0,.196],[.713,1.246,1.95,.021,0,.129],[.717,1.304,1.977,.013,0,.081]])
 }else if(id===10){
  wing([.25,.515,.757,.81],1.176,2.108,.226,.064,.027,.069)
  stays([[.68,.997,2.016,.086,0,.132],[.635,1.076,2.053,.064,0,.112],[.569,1.138,2.096,.039,0,.087]])
  b.box(0,1.17,2.222,.541,.02,.009,'#c61724')
 }else if(ink&&id===0){
  wing([.43,.714,.76],.903,1.984,.122,.027,.021,.021,'#11182c','#536380')
  b.box(0,.88,1.962,1.38,.029,.064,rubber)
 }else if(ink&&id===6){
  wing([.45,.717,.764],.824,1.993,.166,.027,.035,.023,rubber,'#476172')
  b.box(0,.79,1.994,1.32,.042,.069,rubber)
 }else if(id===1){
  // The S8 spoiler sweeps outward from the hatch, then curls up at each end.
  wing([.218,.41,.532,.635],1.055,2.019,.175,.037,.039,.017)
  stays([[.318,.848,1.891,.019,.018,.069],[.465,.863,1.899,.019,.037,.104],[.601,.875,1.918,.023,.054,.128],[.655,.904,1.935,.044,.048,.13],[.669,.977,1.952,.047,.024,.128],[.655,1.077,1.969,.036,.011,.107],[.643,1.113,1.978,.018,.005,.066],[.641,1.121,1.977,.009,.002,.026]])
 }else if(id===3){
  wing([.532,.76],1.157,2.098,.191,.024,.002,0)
  wing([.5,.746],1.224,2.161,.152,.045,.034,0,'#242737','#090e17')
  stays([[.493,.977,2.048,.079,0,.164],[.48,1.016,2.056,.028,0,.132],[.478,1.16,2.09,.013,0,.097]])
  stays([[.753,1.081,2.06,.015,0,.125],[.76,1.127,2.081,.024,0,.172],[.736,1.267,2.123,.014,0,.102]])
  for(const f of sides)b.box(f*.423,1.18,2.136,.018,.054,.053,rubber)
 }else if(id===4){
  wing([.28,.464,.583],1.429,1.585,.259,.048,.022,.037)
  stays([[.602,1.299,1.494,.038,0,.089],[.552,1.398,1.544,.03,0,.13],[.527,1.429,1.548,.018,0,.062]])
  for(let f of sides)b.box(f*.374,1.364,1.589,.1,.102,.138,lo)
  b.box(0,1.355,1.611,.626,.034,.037,rubber)
 }else if(id===5){
  wing([.274,.487,.664],.952,2.055,.191,.034,.011,.018)
  stays([[.778,.806,1.97,.09,0,.177],[.743,.868,1.999,.064,0,.15],[.677,.944,2.01,.041,0,.11]])
  b.box(0,.918,2.128,1.19,.045,.047,'#870d1c')
  brakes.box(0,.919,2.154,1.16,.026,.008,'#ff4c39')
 }else if(id===2){
  wing([.188,.635,.772],.899,1.984,.173,.036,.021,.03)
  for(let x of [-.65,-.232,.232,.65])b.box(x,.861,1.958,.066,.082,.128,paint)
 }
}
