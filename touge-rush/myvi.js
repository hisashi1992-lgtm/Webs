// Perodua Myvi D20N. The hatch, bonnet and door skins meet on the same
// longitudinal rails. Use the regular car batches and texture atlas throughout.
import {v,shade,color} from './geometry.js'
import {palette} from './finish.js'

const black='#0b0e19',steel='#536077',white='#fff'
const clamp=t=>Math.max(0,Math.min(1,t))
const mix=(a,b,t)=>a+(b-a)*t
const blend=(a,b,t)=>color(a).clone().lerp(color(b),clamp(t))
function at(rows,z){
 let i=1
 while(i<rows.length-1&&z>rows[i][0])i++
 const a=rows[i-1],b=rows[i],t=clamp((z-a[0])/(b[0]-a[0]))
 return a.map((n,k)=>mix(n,b[k],t))
}
function each(values,draw){
 for(let i=1;i<values.length;i++)draw(values[i-1],values[i])
}
function patch(batch,point,x,X,y,Y,col,u=0,t=0,U=1,T=1,other=col){
 batch.q(point(x,y),point(X,y),point(X,Y),point(x,Y),col,u,t,U,T,other)
}
export function myvi(s,L,b,m,brakes){
 const [paint,shine,shadow,deep]=palette(11)
 const front=s.body[0][0],back=s.body.at(-1)[0],arches=[s.front,s.rear]
 const opening=s.radius+.038
 const stations=new Set(s.body.map(r=>r[0]))
 for(const hub of arches){
  for(let i=0;i<=14;i++)stations.add(hub+opening*Math.cos(i*Math.PI/14))
  for(const f of [-1,1])stations.add(hub+f*(opening+.018))
 }
 const grid=[...stations].sort((a,b)=>a-b)
 const bands=[0,.036,.088,.137,.212,.272,.38,.49,.592,.63,.673,.739,.84,.926,.96,1]
 const sideBands=[0,.06,.14,.24,.34,.5,.68,.82,.93,1]
 const ribs=[0,.16,.28,.39,.466,.515,.58,.657,.72,.785,.84,.901,.943,.977,.993,1]
 const wind=s.roof[4][0],hatch=s.roof[10][0]
 for(const f of [-1,1]){
  const side=(z,t)=>{
   const [,w,h,top]=at(s.body,z)
   const d=Math.min(...arches.map(u=>Math.abs(z-u)))
   const arch=d<=opening+1e-6?s.radius+Math.sqrt(Math.max(0,opening**2-d*d)):0
   const flare=clamp((opening+.094-d)*12)*clamp((t-.13)*4)
   const floor=.195+.04*clamp((z-1.49)*5)
   const x=mix(top,w,1-(1-clamp(t*3))**2)-.022*t-.023*t**7+.02*flare*t
   return v(f*x,Math.max(mix(h,floor,t),arch),z)
  }
  const sideU=z=>.003+.994*(z-front)/(back-front)
  const sideV=(p,z)=>{
   const top=at(s.body,z)[2]
   return .249-.247*(top-p.y)/(top-.195-.04*clamp((z-1.49)*5))
  }
  each(grid,(a,z)=>{
   const rows=q=>sideBands.map(t=>side(q,t)),A=rows(a),B=rows(z)
   for(let j=1;j<sideBands.length;j++){
    const l=A[j-1],r=B[j-1],c=B[j],d=A[j]
    if(l.y===d.y&&r.y===c.y)continue
    const shadeAt=(q,p)=>shade(white,(f<0?.96:1)*(.88+.12*Math.cos(q*4))*(p.y<.25?.72:1))
    const k=m.pos.length/3
    for(const [p,q] of [[l,a],[r,z],[c,z],[d,a]])m.pt(p,shadeAt(q,p),sideU(q),sideV(p,q))
    m.idx.push(k,k+1,k+2,k,k+2,k+3)
   }
   const hub=z<0?s.front:s.rear
   if(Math.max(Math.abs(z-hub),Math.abs(a-hub))>opening+.019)return
   const lip=p=>p.clone().add(v(f*.01,Math.max(0,p.y-s.radius)*.066,(p.z-hub)*.066))
   const well=p=>p.clone().add(v(-f*.25,0,0))
   const l=A.at(-1),r=B.at(-1)
   b.q(l,r,lip(r),lip(l),shade(paint,.55+Math.max(0,l.y-.27)*1.4),0,0,1,1,l.y>.49?shine:paint)
   b.q(l,r,well(r),well(l),black)
   b.tri(well(l),well(r),v(f*.57,s.radius,hub),black)
  })
  // Fold the outer corners around the lights and form a recess below the hatch.
  const face=(tail,u,t)=>{
   const q=tail?back:front,edge=side(q,t)
   const bend=1-Math.sqrt(Math.max(0,1-u**(tail?6:5)))
   const wrap=.24*u**2+.76*bend
   const top=tail?1.072+.05*u*u:.736+.133*u**2.45
   const floor=tail?.209+.026*u*u:.155+.04*u*u
   const z=tail?at(tailDepth,t)[1]:at(noseDepth,t)[1]
   const inset=tail?.05*clamp((t-.705)*19)*clamp((.457+.57*(t-.74)-u)*16):0
   return v(edge.x*u*(1+(.155-.032*t)*(1-u*u)),mix(top,floor,t),mix((tail?1:-1)*(L-z-inset),q,wrap))
  }
  const noseDepth=[[0,.077],[.137,.051],[.272,.019],[.38,.002],[.49,0],[.63,.027],[.84,.036],[.926,.006],[1,.006]]
  const tailDepth=[[0,.1335],[.088,.102],[.137,.095],[.272,.084],[.49,.082],[.592,.089],[.63,.04],[.673,.004],[.739,0],[.84,.024],[.96,.057],[1,.067]]
  const tail=(u,t)=>face(true,u,t),nose=(u,t)=>face(false,u,t)
  const glassRail=(z,u)=>{
   if(z===back)return tail(u,0)
   const [,x,h,rise,sweep]=at(s.roof,z)
   const round=1-u*u*.68-u**6*.32
   return v(f*x*u,h+rise*round,z+sweep*(1-u*u))
  }
  const cowl=(z,u)=>{
   const t=(z-front)/(-1.015-front)
   const a=nose(u,0),c=glassRail(-1.015,u)
   const edge=side(z,0),p=a.lerp(c,t)
   const bulge=.035*Math.sin(t*Math.PI)
   p.y+=bulge*(1+.4*Math.sin(u*Math.PI)**2)
   p.x+=f*u*(Math.abs(edge.x)-mix(s.body[0][3],.794,t))
   p.y+=u*u*(edge.y-mix(.869,.969,t)-bulge)
   return p
  }
  const hood=grid.filter(z=>z<=-1.015)
  each(ribs,(u,U)=>{
   each(bands,(t,T)=>{
    patch(m,tail,u,U,t,T,white,.5+f*u*.498,.999-t*.498,.5+f*U*.498,.999-T*.498)
    patch(m,nose,u,U,t,T,white,.875-f*u*.124,.499-t*.126,.875-f*U*.124,.499-T*.126)
   })
   each(hood,(a,z)=>{
    const stripe=x=>blend(paint,shine,.08+.29*x**4+.39*Math.exp(-((x-.72)**2)/.002))
    b.q(cowl(a,u),cowl(z,u),cowl(z,U),cowl(a,U),stripe(u),0,0,1,1,stripe(U))
    if(u===.72)b.rod(cowl(a,u),cowl(z,u),.0031,deep,4)
   })
   // Full width windscreen and tail glass with slim body-coloured rails.
   each(s.roof.map(row=>row[0]),(a,z)=>{
    const edge=u>=.943
    if(z<=wind&&!edge){
     const x=k=>.875-f*k/.943*.123,y=q=>.253+.115*clamp((q+1.015)/(wind+1.015))
     m.q(glassRail(a,u),glassRail(a,U),glassRail(z,U),glassRail(z,u),white,x(u),y(a),x(U),y(z))
    }else if(a>=hatch&&!edge){
     const x=k=>.25+f*k/.943*.248,y=q=>.498-.246*clamp((q-hatch)/(back-hatch))
     m.q(glassRail(a,u),glassRail(a,U),glassRail(z,U),glassRail(z,u),white,x(u),y(a),x(U),y(z))
    }else{
     const col=x=>x>=.977?paint:x>=.943?(a>=hatch?black:shadow):x>=.901?shine:shade(paint,1.16)
     patch(b,glassRail,a,z,u,U,col(u),0,0,1,1,col(U))
    }
   })
   b.q(nose(u,1),nose(U,1),v(f*U*.79,.195,front),v(f*u*.79,.195,front),black)
   b.q(tail(u,1),tail(U,1),v(f*U*.77,.23,back),v(f*u*.77,.23,back),black)
  })
  // Glass follows the curved roof. The five-door's rear quarter light ends
  // above the door seam and points back under the base of the spoiler.
  const pane=(z,t,out=0)=>{
   const foot=side(z,0),rail=glassRail(z,1)
   const p=foot.lerp(rail,t)
   p.x+=f*(.019*Math.sin(Math.PI*t)*clamp((z+1.015)*4)+out)
   return p
  }
  const joins=[...new Set([...s.roof.map(r=>r[0]),...s.body.map(r=>r[0]).filter(z=>z>=-1.015),
   -.85,-.699,-.48,-.29,-.09,.218,.274,.36,.921,1.087,1.15,1.37,1.43])].sort((a,b)=>a-b)
  const border=z=>clamp(1-.047/Math.max(.001,pane(z,1).y-pane(z,0).y))
  const lower=z=>clamp((z-1.15)/.311)*border(z)
  const marks=[0,.041,.41,.76,.955,1]
  const glass=(z,t)=>pane(z,mix(lower(z),border(z),t))
  each(joins,(z,Z)=>{
   if(z>=1.461){
    patch(b,pane,z,Z,0,1,paint,0,0,1,1,shadow)
    return
   }
   const post=z>=.218&&z<.36||z>=1.087&&z<1.15||z<-.85
   const tint=t=>blend('#080f20','#526c8a',.085+.55*t)
   each(marks,(t,T)=>{
    const seal=post||t===0||T===1
    patch(b,glass,z,Z,t,T,seal?black:tint(t),0,0,1,1,seal?black:tint(T))
   })
   b.q(glass(z,1),glass(Z,1),pane(Z,1),pane(z,1),deep,0,0,1,1,paint)
   if(z>=1.15)b.q(pane(z,0),pane(Z,0),glass(Z,0),glass(z,0),paint,0,0,1,1,shade(paint,1.12))
   if(!post){
    const streak=(q,k)=>pane(q,mix(lower(q),border(q),.54+.17*Math.sin(q*3.1)+k),.006)
    patch(b,streak,z,Z,0,.041,'#5a7091')
   }
   for(const t of [0,1])b.rod(glass(z,t),glass(Z,t),.009,black,4)
  })
  b.rod(pane(.907,0,.004),pane(.907,.88,.004),.011,black,4)
  b.rod(pane(1.15,0,.007),pane(1.267,.86,.008),.022,black,5)
  // A slim stock sill, door releases and colour-keyed mirrors.
  const zc=(s.front+s.rear)*.5
  b.box(f*.797,.198,zc,.09,.067,1.79,shadow)
  b.box(f*.836,.222,zc,.019,.039,1.782,black)
  b.box(f*.847,.238,zc,.006,.007,1.74,steel)
  for(const z of [.104,1.005]){
   const p=side(z,.141)
   p.x+=f*.009
   const line=(y,w,dx)=>p.clone().add(v(f*dx,y,w))
   b.rod(line(-.004,-.102,0),line(-.004,.103,0),.021,deep,6)
   b.rod(line(.004,-.113,.011),line(.013,.103,.01),.015,'#ccd3db',6,.011)
   b.rod(line(.012,-.1,.02),line(.02,.086,.019),.005,white,4)
  }
  const M=(x,y,z)=>v(f*(.916+x),1.064+y,-.745+z)
  b.rod(pane(-.756,.22),M(-.035,-.045,.013),.027,black,6,.039)
  const mirror=(i,t)=>M(.119*Math.cos(i),.075*Math.sin(i)+.014*Math.cos(i),t)
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6,c=a+Math.PI/6
   b.q(mirror(a,.05),mirror(c,.05),mirror(c,-.029),mirror(a,-.029),i<6?paint:black)
   b.tri(mirror(a,-.029),mirror(c,-.029),M(0,0,-.115),i<6?paint:shadow)
   b.tri(mirror(a,.05),mirror(c,.05),M(0,0,.052),i<6?'#8497b6':'#50627a')
   b.rod(mirror(a,.051),mirror(c,.051),.007,black,4)
  }
  b.rod(M(.061,-.013,-.074),M(.115,.005,-.015),.009,'#c9dfff',4)
  // Wrap the stop lights into the two-piece tail assembly.
  for(const [u,U,t,T] of [[.46,.58,.067,.09],[.58,.72,.047,.09],[.72,.84,.026,.092],[.84,.943,.035,.096],[.943,.993,.055,.108],[.934,.989,.109,.23],[.75,.945,.222,.252]]){
   patch(brakes,(x,k)=>tail(x,k).add(v(.009*f*x,0,.009)),u,U,t,T,'#ff3a27')
  }
 }
 b.box(0,.249,0,1.35,.138,3.55,black)
 b.box(0,.266,s.rear,1.48,.125,.429,'#14141e')
 // Short roof extension with an inset high-mounted stop lamp and shark fin.
 const wing=(x,z)=>v(x,1.477-.108*x*x-.078*(z-1.46),z-.083*x*x)
 each([-.62,-.5,-.26,0,.26,.5,.62],(x,X)=>{
  const low=q=>wing(q,1.677).add(v(0,-.042,0))
  patch(b,wing,x,X,1.352,1.677,shade(paint,1.17),0,0,1,1,paint)
  b.q(wing(x,1.677),wing(X,1.677),low(X),low(x),shadow)
  b.q(low(x),low(X),wing(X,1.352),wing(x,1.352),black)
 })
 b.box(0,1.437,1.677,.439,.033,.018,black)
 b.box(0,1.438,1.689,.4,.022,.008,'#b60f20')
 brakes.box(0,1.438,1.696,.397,.018,.008,'#ff4733')
 for(const f of [-1,1]){
  const tip=v(0,1.566,1.268),base=v(f*.051,1.475,1.284)
  b.tri(tip,base,v(0,1.492,1.064),paint)
  b.tri(tip,base,v(0,1.471,1.321),shadow)
  const root=wing(f*.62,1.352),end=wing(f*.62,1.677)
  b.q(root,end,end.clone().add(v(0,-.042,0)),v(f*.62,1.363,1.505),paint)
 }
 return v(.657,.982,1.907)
}
