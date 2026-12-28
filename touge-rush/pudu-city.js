import {v,shade} from './geometry.js'

const steel='#475274',ivory='#fff2d3',amber='#ffb44b',teal='#85f8ff',pink='#ff4681'
const sides=[-1,1],stripes=[102,306,558,733,968,1320,1584,1820,1950,2170,2391]
const scramble=1884
export const crossingPaint=s=>Math.abs(s-scramble)<18||stripes.some(q=>s>q-7&&s<q+6)
export function puduShop(s,side){
 if(s<690)return Math.abs(s-306)>12&&Math.abs(s-558)>12&&!(side<0&&s>=12&&s<96)
 if(s<1040)return side>0&&s<920
 return (side<0&&s>=1128&&s<1452)||(side>0&&s>=1500&&s<=1668)
}
export function streetLight(s,side){
 if(s<690)return side>0?'#5289c6':'#f4594d'
 if(s<1038)return side>0?'#6766a6':'#ff9653'
 if(s<1640)return side>0?'#e59150':'#42b6d8'
 if(s<2110)return side>0?'#22bbeb':'#f446a3'
 return side<0?'#ffae66':'#7783bf'
}

// A rigid frame for freestanding structures, independent of the curve of the
// pavement underneath. Positive depth runs into the facade, away from the car.
function facade(env,s,x,turn=0,forward=0){
 const {route,solid,tiles}=env,a=route.at(s,x)
 const angle=a.h+turn,C=Math.cos(angle),S=Math.sin(angle)
 const X=a.x+forward*Math.sin(a.h),Z=a.z-forward*Math.cos(a.h)
 const at=(u,y,d=0)=>v(X+u*C+d*S,a.y+y,Z+u*S-d*C)
 function block(u,y,d,w,h,depth,tint,offset=0){
  const p=at(u,y,d)
  solid.box(p.x,p.y,p.z,w,h,depth,tint,angle+offset)
 }
 function sign(tile,u,y,d,w,h,tint='#fff'){
  const U=tile%4*.25,T=1-Math.floor(tile/4)*.125
  tiles.q(at(u-w/2,y-h/2,d),at(u+w/2,y-h/2,d),at(u+w/2,y+h/2,d),at(u-w/2,y+h/2,d),
   tint,U+.002,T-.123,U+.248,T-.002)
 }
 return {at,block,sign}
}

function crossing(s,env){
 const {mark,solid,point,post,box,glow}=env
 for(let j=-7;j<=7;j++)mark(s-1.8,s+1.8,j*.69,.4,'#ebe7d8',.045)
 mark(s-3.5,s-3.1,0,10.3,'#ecebdc',.039)
 for(const side of sides){
  const x=side*6.66
  post(s+2,x,0,5.35,.093,steel)
  box(s+2,x,4.62,.57,1.56,.38,'#171935')
  for(let j=0;j<3;j++)box(s+1.78,x,4.13+j*.48,.32,.32,.1,j?'#433344':'#14ff94')
  glow(s+1.65,x,4.13,1.92,'#29ff97')
  for(let k=0;k<4;k++){
   const q=s-4.8+.19*k
   solid.q(point(q,side*5.19,.056),point(q,side*5.54,.056),point(q+.08,side*5.54,.056),point(q+.08,side*5.19,.056),steel)
  }
 }
}
function scrambleCrossing(env){
 const {solid,point,box,post,mark,glow}=env
 // The stripes are projected on the bend in small segments. Leave a diamond
 // at the meeting point of the diagonals and keep the racing line continuous.
 for(const side of sides){
  for(let i=-9;i<=9;i++){
   const x=i*.54,s=scramble+side*x*1.32
   if(side<0&&Math.abs(i)<3)continue
   const p=(a,b)=>point(s+side*(a-b),x+a+b,.057)
   solid.q(p(-.16,-1.02),p(.16,-1.02),p(.16,1.02),p(-.16,1.02),'#f6ead9')
  }
  const stop=scramble+side*10
  for(let i=-7;i<=7;i++)mark(stop-1,stop+1,i*.72,.39,'#fff1d4',.06)
  mark(stop-2,stop-1.69,0,10.45,'#fae7bd',.052)
  const x=side*6.5
  post(stop,x,0,6.28,.127,steel)
  box(stop,x*.69,6.22,4.3,.19,.21,steel)
  box(stop,x*.44,5.81,1.62,.68,.44,'#11162b')
  for(let j=-1;j<=1;j++)box(stop-.25,x*.44+j*.48,5.82,.35,.35,.1,j===-1?'#54ffd7':'#462b46')
  glow(stop-.37,x*.44-.48,5.82,2.1,'#18ffb9')
 }
}

function market(env){
 const {box,post,glow,panel}=env
 for(let s=30;s<=78;s+=12){
  box(s,-14.45,3.8,11.6,8,12.1,'#893144')
  panel([1,0,2,0,1][(s-30)/12]+4,s,-8.63,2,11.96,4,-Math.PI/2)
  box(s,-9.6,4.05,4.58,.44,12.03,'#ef5831')
  box(s,-7.33,3.84,.14,.26,12,amber)
  post(s-5.8,-7.68,0,4,.13,ivory)
  for(const i of [-4,0,4]){
   box(s+i,-8.33,6,.09,2.8,3.89,'#313548')
   box(s+i,-8.25,6.3,.1,.15,3.85,'#fcec99')
  }
 }
 box(23.78,-14.33,4.18,12.1,8.5,.67,'#721e35')
 panel(25,23.4,-14.33,6.26,11.82,4.2)
 for(let s=9;s<24;s+=5){
  box(s,-9.64,1.8,3.75,3.6,4.96,'#5f4255')
  panel(4,s,-7.71,1.75,5,3.35,-Math.PI/2)
  box(s,-8.5,3.72,3.3,.28,5.02,'#db4436')
 }
 panel(25,50,-8.16,6.43,18,3.55,-Math.PI/2)
 for(let i=0;i<5;i++)glow(23.23,-19.1+i*2.42,7.98,1.7,'#ff7056')
}
function lanterns(s,env){
 const {solid,point,post,glow,gpu}=env
 for(const side of sides)post(s,side*7.62,0,7.5,.064,steel)
 const sag=x=>6+.025*x*x
 for(let i=-5;i<=5;i++){
  const x=i*1.4,y=sag(x)
  solid.rod(point(s,x-.7,sag(x-.7)),point(s,x+.7,sag(x+.7)),.024,'#1b1d33',3)
  post(s,x,y-.82,.94,.07,amber)
  post(s,x,y-.73,.27,.18,'#ef2619',.36)
  post(s,x,y-.46,.28,.36,'#ff5931',.18)
  if(gpu)glow(s-.3,x,y-.42,2.2,'#ff5027')
 }
}

// A castellated gateway, a colonnade and a warm, stepped entrance set
// against the long ivory fins and the blue sign of the BBCC complex.
function lalaport(env){
 const {inside,solid,glow,box,panel,post,building,day}=env
 if(inside(760)){
  const {at,block,sign}=facade(env,760,-16,-1.09)
  const stone=day?'#e0d5bb':'#ead3b3'
  for(const side of sides){
   block(side*4.7,3.3,1,4.4,6.9,3.6,stone)
   block(side*4.7,6.9,1,4.8,.4,3.93,ivory)
   block(side*4.7,4.2,-.87,.77,2,.1,steel)
   for(let j=-2;j<=2;j++)block(side*4.7+j,7.43,-.4,.48,.75,.73,stone)
  }
  block(0,7,1,5.23,2,2.1,stone)
  for(let j=0;j<14;j++){
   const pt=(k,r)=>at(r*Math.cos(k*Math.PI/14),3.6+r*Math.sin(k*Math.PI/14),-.42)
   solid.q(pt(j,2.48),pt(j+1,2.48),pt(j+1,3.57),pt(j,3.57),ivory)
  }
  sign(31,0,7.26,-.57,3.94,1.39)
  block(0,3.6,4.4,14,7.5,.33,'#252039')
 }
 for(let s=726;s<972;s+=24)if(inside(s)){
  const atrium=s>=798&&s<=870
  box(s,-27.3,8.3,16.1,17.4,24.1,day?'#dad9cc':'#ad897e')
  panel(14,s,-19.17,4,24,8,-Math.PI/2)
  panel(atrium?14:28,s,-19.17,12.51,24,9,-Math.PI/2)
  for(let i=-11;i<12;i+=2){
   box(s+i,-18.96,atrium?12.5:10.62,.79,atrium?9.25:13.25,.49,atrium?'#cc935e':ivory)
  }
  for(const y of [4,8,17]){
   box(s,-18.6,y,1.7,.42,24.03,'#fec78b')
   box(s,-17.73,y-.07,.07,.135,24,ivory)
  }
  if(s===726){
   panel(14,713.9,-27.3,8.5,16.03,16.9)
   panel(15,713.82,-27.3,9.82,15.8,6.5)
  }
  if(s===822||s===942){
   building(s,-1,33,23,30,27,2)
   const {block,sign}=facade(env,s,-12.9,-1.06)
   block(0,9.55,.4,17.96,5.87,.65,'#e5b27d')
   for(const k of sides)block(k*5,9.35,3.45,.32,.34,6.25,'#bd9569')
   sign(15,0,9.55,-.03,17.79,5.69)
  }
  if(atrium){
   for(let i=0;i<12;i++){
    const x=-10.45-i*.58,y=.24+i*.24
    box(s,x,y*.5,.59,y+.27,24.02,'#91333c')
    box(s,x+.3,y,.06,.124,23.99,i%3?'#ff5b29':'#ffca43')
   }
   box(s,-18.2,2.93,2.22,.23,24.02,'#f28949')
   for(const side of sides)glow(s+side*6,-10,1,5,'#ff4a23')
  }else if(s!==750&&s!==774){
   for(let i=-10;i<=10;i+=5)post(s+i,-12,0,4,.112,'#e5ba8b')
   box(s,-15.3,4,8,.21,24,steel)
   box(s,-11.23,3.94,.16,.19,24,ivory)
  }
 }
}

function monorail(s,env){
 const {band,box,panel,glow,post}=env,n=s+3
 // Move the beams onto the outside verge at each end. Only cantilevers
 // support them over the racing lanes. All of the rail joints share vertices.
 const offset=q=>Math.min(1,Math.max(0,(1110-q)/147,(q-1782)/117))**2 * 32
 for(const side of sides){
  const x=side*2.24
  for(const d of [-.4,.4]){
   const p=(q,h)=>env.point(q,x+d-offset(q),h)
   env.solid.q(p(s,8),p(n,8),p(n,9.14),p(s,9.14),'#8998ae')
  }
  const pt=(q,d,h)=>env.point(q,x+d-offset(q),h)
  for(const h of [8,9.14])env.solid.q(pt(s,-.4,h),pt(s,.4,h),pt(n,.4,h),pt(n,-.4,h),h===8?'#384364':'#b9bdd3')
 }
 if(s%24===0){
  const X=-offset(s),x=X<-9?X:-7.47
  post(s,x,0,7.71,.48,'#6d7996',.68)
  const left=Math.min(x-.92,X-3.2)
  box(s,(left+X+3.2)/2,7.65,X+3.2-left,.7,1.67,'#929cb0')
  if(X>-2.4)env.solid.rod(env.point(s,x,4.2),env.point(s,-1.87,7.45),.37,'#556888',4)
  box(s,X,7.27,3.1,.12,.32,teal)
  glow(s-.13,X,7.1,4.38,'#6bbfff')
 }
 if(s>=1284&&s<1368)for(const side of sides){
  band(s,n,side*3.8,side*8.17,9.22,9.22,steel)
  band(s,n,side*8.11,side*8.11,9.2,13.6,'#4771a2')
  band(s,n,side*8.22,0,13.5,15.6,'#4d6882')
  band(s,n,side*3.79,side*3.79,8.77,9.26,amber)
  if(s%12===0){
   post(s,side*5,9.16,4.9,.11,ivory)
   box(s,side*5,13.55,1.5,.14,5,ivory)
  }
 }
 if(s===1284){
  for(const x of [-6.6,6.6])box(s,x,11.7,3.16,4.36,.39,'#285888')
  box(s,0,13.59,16.62,.51,.39,teal)
  box(s-1.12,0,6.8,9.95,1.81,.33,steel)
  for(const x of [-3,3])post(s-1.12,x,7.58,.55,.12,ivory)
  panel(16,s-1.33,0,6.81,9.74,1.72)
  box(s,0,9.48,16.74,.16,.52,teal)
 }
 if(s===1110||s===1302){
  for(let j=0;j<4;j++){
   const q=s+j*14.4
   box(q,2.24,10.55,2.94,2.99,14.18,'#d3ebf5')
   box(q,2.24,12.18,2.31,.38,12,'#65759a')
   for(const side of sides)panel(24,q,2.24+side*1.49,10.55,14,2.87,-side*Math.PI/2)
   if(!j){
    box(q-7.14,2.24,10.86,2.7,1.75,.23,'#132637')
    box(q-7.2,2.24,9.87,2.95,.35,.26,'#d73d51')
    for(const x of [1.22,3.26]){
     box(q-7.36,x,10.17,.4,.23,.14,ivory)
     glow(q-7.52,x,10.17,2.61)
    }
   }
  }
 }
}

// Roofline and paired towers flank the orange podium at Imbi.
function timesSquare(env){
 const {inside,box,panel,building,glow}=env
 for(let s=1134;s<1400;s+=24)if(inside(s)){
  box(s,23.6,8.5,23,18,24.8,'#924f42')
  for(const y of [2.3,6.2,10.1,14]){
   panel(y<3&&s%48===30?26:14,s,12.01,y,24,3.72,Math.PI/2,'#ffc78a')
   box(s,11.9,y+1.85,.62,.32,24.1,'#eda66a')
  }
  for(let j=-12;j<12;j+=4)box(s+j,11.7,10,.6,14.7,.51,'#ffba64')
  if(s===1134){
   panel(14,1121.47,23.6,8.5,22.99,17.5)
   panel(17,1121.37,23.6,9.36,22.56,7.74)
   box(1121.3,23.6,4.6,23,.42,1.38,amber)
  }
  if(s===1134||s===1302){
   building(s+6,1,18,19,23,21,2)
   box(s+6,27.5,64,16,5,19,'#4b8889')
   box(s+6,27.5,67,9,3,11,teal)
   const {block,sign}=facade(env,s+1,9.9,1.34)
   block(0,9.23,.4,16.4,5.74,.67,'#da8a53')
   for(const j of [-6,6])block(j,8.1,2.35,.23,.32,4,'#8b5434')
   sign(17,0,9.23,-.05,16.27,5.56)
   glow(s-10,13.5,7,5,amber)
  }
 }
}

function led(env,s,x,turn,w,h,y,tile){
 const {block,sign}=facade(env,s,x,turn)
 const tint=tile===19||tile===23?pink:teal
 block(0,y,.42,w+.6,h+.6,.8,'#11162c')
 sign(tile,0,y,-.02,w,h)
 for(const k of sides){
  block(0,y+k*(h+.2)/2,-.08,w+.23,.115,.12,tint)
  block(k*(w+.2)/2,y,-.08,.115,h+.23,.12,ivory)
  block(k*w*.33,y/2,.62,.25,y,.25,steel)
 }
 env.glow(s-.22,x,y-h/2,h*.83,tint)
}
function district(env){
 const {inside,box,building,panel,post,glow}=env
 // The four large corner screens face the preceding approach rather than
 // lying flat along the side walls. The streets remain clear on the inside.
 for(const [s,x,a,w,h,y,id] of [
  [178,-14,-.72,15,9,11,22],[482,-14,-.82,13,7,10,23],
  [687,13,.94,13,6,7,15],[1044,-17,-.82,16,8,14.8,22],
  [1460,15,.74,15,9,10,23],[1610,-14,-.73,12,9,10,19],
  [1695,-13,-.94,14,6,9,30],[1760,14,.77,14,11,11,22],
  [1804,-14,-1,16,10,12,23],[1840,11.5,1.01,13.3,8,9,18],
  [1878,-14,-.77,18,10,9,19],[1904,-16,-.91,19,12,11,23],
  [1940,11,1.04,13,8,9,18],[1978,-14,-.87,16,10,9,22],
  [2040,9,1.36,12,7,9,19],[2084,9,1.39,14,8,9,23],
  [2220,-9,-1.36,12,8,9,22],[2334,9,1.38,12,8,9,23]
 ])if(inside(s))led(env,s,x,a,w,h,y,id)
 // Sungei Wang and Lot 10 have distinct striped and lime-coloured podiums.
 for(let s=1674;s<1810;s+=24)if(inside(s)){
  building(s,-1,16.7,14,24.2,6,1)
  for(let y=4;y<18;y+=2.5)box(s,-16.39,y,.82,.7,24.24,y===4?amber:'#d93d54')
  panel(26,s,-16.63,2,24,3.88,-Math.PI/2)
  if(s===1770)panel(30,s,-15.9,8,24,5.2,-Math.PI/2)
 }
 for(let s=1830;s<2010;s+=18)if(inside(s)){
  box(s,20,6.71,9,14,20,'#578332')
  for(let j=-9;j<9;j+=2)box(s+j,15.43,8,.5,11.7,.54,'#a4da51')
  panel(s%36===30?26:14,s,15.23,2,18,4,Math.PI/2)
  box(s,14.7,4.22,1.95,.27,18,ivory)
  if(s===1884||s===1974)panel(18,s,15.02,9.7,18,7,Math.PI/2)
 }
 // Lit display cases, covered walkway and double rows of gold canopy lamps.
 for(let s=1998;s<2712;s+=12)if(inside(s))for(const side of sides){
  if(side<0&&(s<2040||s>=2500))continue
  const x=side*10.71
  box(s,side*15,6.7,8.49,14.4,12.25,'#3b3141')
  const index=Math.floor(s/12)+(side===1?0:2)
  const windowTile=[26,14,28,26,14,28,14][index%7]
  const upperTile=[28,14,2,14,3,28,14,3,2][Math.floor(index/2)%9]
  panel(windowTile,s,x,2.22,12,4.4,side*Math.PI/2)
  panel(upperTile,s,x,9.3,12,9.2,side*Math.PI/2)
  if(index%5===1){
   box(s,side*10.41,2.15,.4,4.3,3.32,'#43364d')
   panel(14,s,side*10.16,2.08,3.06,3.8,side*Math.PI/2)
   for(const j of [-1.6,0,1.6])box(s+j,side*10,2,.09,4,.09,amber)
  }
  if(s===(side<0?2046:1998)){
   const {block,sign}=facade(env,s,side*15)
   sign(14,0,7,-6.2,8.6,14)
   for(const y of [4.5,13.82])block(0,y,-6.3,8.8,.23,.42,ivory)
  }
  box(s,side*9.4,4.56,3.12,.36,12.21,'#684246')
  const edge=upperTile===3?teal:upperTile===2?'#efa1cc':'#ffe19c'
  box(s,side*7.8,4.52,.19,.18,12.09,edge)
  box(s,side*10.53,13.8,.44,.24,12.22,amber)
  for(const j of [-3,3]){
   post(s+j,side*8.1,.1,4.46,.095,'#b59567')
   box(s+j,side*8.42,4.32,.43,.12,.43,ivory)
   glow(s+j,side*8.42,4.2,2.65,'#ffb862')
  }
 }
}

// The fountain is made from fluted bands with different profiles on all
// three tiers. Alternating facet colours give a crystal finish in one batch.
function fountain(env){
 const {route,solid,glow,gpu}=env
 const f=route.length,origin=route.at(f,-12.9),steps=gpu?48:24
 const pt=(i,r,y)=>{
  const a=i*Math.PI*2/steps
  return v(origin.x+Math.cos(a)*r,origin.y+y,origin.z+Math.sin(a)*r)
 }
 function ring(y,Y,r,R,tint,flute=0){
  const vertex=(i,t,h)=>pt(i,t+(i%2)*flute,h+Math.sin(i*8*Math.PI/steps)*flute)
  for(let i=0;i<steps;i++){
   const a=vertex(i,r,y),b=vertex(i+1,r,y),c=vertex(i+1,R,Y),d=vertex(i,R,Y)
   solid.q(a,b,c,d,shade(tint,i%2?.68:1.16))
  }
 }
 ring(.15,.62,4.97,4.85,'#a28768')
 ring(.62,.68,4.85,4.32,ivory)
 ring(.68,.55,4.32,4.28,teal)
 ring(.55,.55,4.28,0,'#289fd6')
 for(const [y,r,tint,edge] of [[.55,3.38,'#843aba','#fc8edf'],[2.28,2.81,'#ef214f','#ffafcf'],[4,2.24,'#db2022','#ff8955']]){
  ring(y,y+.67,.58,r*.49,tint,.13)
  ring(y+.67,y+1.47,r*.49,r,tint,.14)
  ring(y+1.47,y+1.61,r,r+.04,edge,.14)
  ring(y+1.61,y+1.79,r+.04,.55,tint,.13)
  for(let j=0;j<steps;j+=4){
   solid.rod(pt(j,r+.05,y+1.55),pt(j,r+.14,y+.26),.025,'#b3e8ff',3)
  }
  glow(f-r,-12.9,y+1.45,r*1.55,edge)
 }
 for(let j=0;j<steps;j+=2){
  solid.rod(pt(j,4,.59),pt(j,3.6,1.2+.6*(j%4)),.05,'#b9fdff',3)
 }
 glow(f-4,-12.9,.82,5.8,'#25d5ff')
}

function pavilion(env){
 const {route,box,glow,building,day,palm,post}=env
 const f=route.length
 // A fixed plaza frame deliberately spans the tangent of the finish line.
 // The road curves away to the right past it, keeping the entrance in view.
 const {sign,block,at}=facade(env,f,-21,-.69,33)
 const bronze=day?'#c49054':'#ffb243'
 const pearl=day?'#fff9e2':'#ffe5bf'
 box(f,-25,.058,37,.26,75,day?'#c6b49c':'#875c60')
 // Paved forecourt with inset lights and stone planters along the kerb.
 for(let i=-8;i<=7;i++){
  box(f,-24.81+i*2.25,.196,.044,.012,74.95,'#ac8980')
  box(f+i*4.5,-24.81,.197,36.38,.014,.043,'#d1ab98')
 }
 for(const s of [f-59,f-43,f-29,f-17]){
  box(s,-11,.46,4.55,.86,5.3,'#725260')
  box(s,-11,.9,4.68,.16,5.44,ivory)
  box(s,-11,1.14,4.41,.36,5.14,'#254944')
  if(s<f-30)palm(s,-1,11)
  else for(let i=-1;i<=1;i++)post(s+i*1.5,-11,1.22,.64,.96,'#326056',.64)
 }
 for(let s=f-56;s<f+6;s+=4){
  post(s,-7.1,.16,.78,.105,'#674444')
  post(s,-7.1,.94,.22,.11,ivory)
  glow(s-.11,-7.1,1.06,1.62,amber)
 }
 for(let i=0;i<10;i++)box(f-34+i*3.5,-17,.23,.2,.06,2.75,'#ffb985')
 for(let j=0;j<8;j++){
  block(0,.19+j*.19,-5.35+j*.64,24,.3,.69,j%2?'#d5a485':pearl)
 }
 block(0,11.9,9.2,54,24.4,18,'#5c4040')
 for(const side of sides){
  const x=side*17.9
  block(x,12.2,-.67,16,25,3.8,'#99552e')
  sign(14,x,15.36,-2.65,16,18.75)
  for(let i=-9;i<=9;i++){
   block(x+i*.83,15.44,-2.86,.31,19.24,.85,i%2?bronze:'#ffdc80')
   block(x+i*.83,15.44,-3.31,.066,19.24,.12,ivory)
  }
  sign(26,x,2.94,-2.65,15.84,6.11)
  for(const y of [6.12,24.84]){
   block(x,y,-2.88,16.17,.47,1.88,pearl)
   block(x,y-.33,-3.68,16.25,.15,.12,amber)
  }
  // Diamond lattice on the ivory base of each lantern tower.
  for(let i=-3;i<=3;i++){
   for(const d of sides)env.solid.rod(at(x+i*2-d,3.57,-2.87),at(x+i*2+d,5.9,-2.87),.09,pearl,4)
  }
  block(side*10,8.93,-1.99,1.12,18.5,2.33,pearl)
  for(let i=0;i<6;i++){
   block(side*(10.62+i*2.6),.98,-3.1,.24,2,.29,'#fff3b4')
  }
 }
 sign(14,0,12.21,-.05,19.92,23.67)
 for(let i=-4;i<=4;i++)block(i*2.08,10.7,-.33,.22,19.9,.58,'#d3a781')
 for(let i=0;i<4;i++)block(0,15+i*1.86,-.42,19.7,.36,.98,pearl)
 block(0,11.3,-1.92,20.12,5.54,3.56,'#643a30')
 sign(13,0,11.3,-3.78,19.97,5.44)
 block(0,6.63,-3.6,21,.37,7.4,'#d0995f')
 block(0,6.65,-7.36,21.48,.26,.27,'#fff2cd')
 for(const x of [-9,-6,6,9])block(x,3.64,-6.42,.29,5.97,.29,pearl)
 for(let j=-2;j<3;j++)building(f+j*17,-1,46+j*3,24,27,18+(j+2)*5,j%2?3:2)
 for(let j=0;j<3;j++)building(f+84+j*17,-1,22,17,23,16+5*j,j%2?2:3)
 for(let i=-3;i<4;i++)glow(f+25,-21+i*4,6.83,4.6,'#ffb344')
 fountain(env)
}

function timingLine(s,env,finish){
 const {box,mark,panel,glow}=env
 for(let j=-10;j<10;j++)for(let i=0;i<3;i++)
  mark(s+i*.5,s+(i+1)*.5,j*.5+.25,.5,(i+j)%2?'#181930':ivory,.052)
 if(!finish)return
 for(const side of sides){
  const x=side*5.92
  box(s,x,3.52,.43,7.04,.57,'#272139')
  box(s-.31,x,3.58,.21,6.85,.12,amber)
  for(let j=0;j<5;j++)glow(s-.42,x,1.2+j*1.32,1.84,'#ff8932')
 }
 box(s,0,6.9,12.4,.4,.52,'#3c2939')
 box(s-.32,0,6.87,12.46,.17,.13,'#ffc557')
 panel(27,s-.4,0,6.87,7.48,1.77)
}

export function puduStreet(start,end,env){
 const {route,inside,rand,roadbed,shop,lamp,building,palm,verge,post,box,mark,gantry,glow}=env
 const f=route.length
 for(let s=start;s<end;s+=3){
  roadbed(s)
  if(s>=963&&s<1899)monorail(s,env)
  if(s%12!==0)continue
  for(const side of sides){
   const plaza=side<0&&s>=2496&&s<2676
   if(puduShop(s,side))shop(s,side)
   if(plaza)continue
   const clearView=side<0&&(s<30||s>=719&&s<967||s>1790&&s<1910)||side>0&&(s>=1090&&s<1152||s>=1816&&s<1860)
   if(!clearView&&s%36===12&&s>0&&Math.abs(s-f)>8)lamp(s+side*2,side,true)
   if(s%24===0){
    const modern=s>684,far=s>=720&&s<1428
    const dist=far?32:modern?19:18
    building(s,side,dist+rand()*5,13,22+rand()*6,(modern?10:4)+Math.floor(rand()*(modern?14:6)),modern?(s%48?2:3):s%48?1:0)
    if(!clearView&&!puduShop(s,side)&&!(s>=963&&s<1899&&side<0)&&!(s>1996&&s<2700)){
     if(s%48===0)palm(s,side,modern?8.91:9.15)
     else if(s<690||s>2700)verge(s,side,10.7)
    }
   }
   if(!crossingPaint(s)&&s%24===12){
    post(s,side*6.16,.15,.96,.083,steel)
    box(s,side*6.16,.92,.2,.16,.18,side<0?amber:teal)
    glow(s-.1,side*6.16,1,1,streetLight(s,side))
   }
  }
 }
 for(const s of stripes)if(inside(s))crossing(s,env)
 if(inside(scramble))scrambleCrossing(env)
 if(inside(24))market(env)
 // Ground floor stalls and lanterns break up the rows of old shophouses.
 for(const [s,side] of [[125,1],[191,-1],[243,1],[334,-1],[419,1],[474,-1],[524,1],[589,-1],[657,1]])if(inside(s)){
  const x=side*7.45,tint=s%2?'#dc3736':'#249f9a'
  box(s,x,.59,1.56,1.05,6.9,'#684345')
  box(s,x,1.18,1.75,.12,7,ivory)
  box(s,x,2.74,2.14,.18,7.51,tint)
  for(const j of [-3.25,3.25])post(s+j,x,0,2.68,.057,steel)
  for(let j=-3;j<=3;j++){
   box(s+j,side*6.36,2.51,.16,.38,.98,j%2?tint:ivory)
   box(s+j,side*7.2,1.41,.78,.36,.84,j%3?amber:'#68bf44')
  }
  glow(s,side*6.67,2.21,3.54,'#ff9d62')
 }
 for(const s of [42,57,72,228,242,256,363,378,393,586,601])if(inside(s))lanterns(s,env)
 lalaport(env)
 timesSquare(env)
 district(env)
 for(const [s,tile] of [[24,8],[624,9],[946,10],[1410,11],[1792,12]])if(inside(s))gantry(s,tile)
 for(const s of [950,1418,1817])if(inside(s))for(let j=0;j<5;j++)mark(s-j*2,s-j*2+.28,0,10,'#ed9f45',.035)
 if(inside(12))timingLine(12,env,false)
 if(inside(f)){
  pavilion(env)
  timingLine(f,env,true)
 }
}
