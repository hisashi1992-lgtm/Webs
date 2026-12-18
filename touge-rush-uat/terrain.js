import * as T from './lib/three.module.min.js'
import {v,Batch,shade,rng} from './geometry.js'
import {themes,panorama,pavement,signs} from './materials.js'

const white='#faf4e5'
function pine(snow){
 const b=new Batch()
 b.rod(v(0,-.5,0),v(0,.72,0),.023,'#96867a',5,.011)
 for(let j=0;j<4;j++){
  const r=.235-j*.032,y=.16+j*.16
  for(let i=0;i<9;i++){
   const pt=k=>v(Math.cos(k*.69813+j)*r,y+(k%3)*.021,Math.sin(k*.69813+j)*r)
   b.tri(pt(i),pt(i+1),v(0,y+.418-j*.018,0),shade('#fff',snow?[.28,.65,.54,1.02][j]+.068*(i%3):.49+.133*j+.068*(i%3)))
  }
 }
 return b.geo()
}
function broadleaf(){
 const b=new Batch()
 b.rod(v(0,-.6,0),v(0,.78,0),.035,'#998171',5,.013)
 for(let j=0;j<4;j++){
  const rad=j===3?.26:.23,x=j===3?0:.174*Math.sin(j*2.094),z=j===3?0:.174*Math.cos(j*2.094),y=j===3?.82:.57+j*.025
  for(let i=0;i<7;i++){
   const p=(k,r,h)=>v(x+Math.cos(k*.898)*r,y+h,z+Math.sin(k*.898)*r)
   b.tri(p(i,rad,-.06),p(i+1,rad,-.06),p(0,0,-.24),shade('#fff',.42+i*.02))
   b.tri(p(i,rad,-.06),p(i+1,rad,-.06),p(0,0,.216),shade('#fff',.80+i*.06))
  }
 }
 return b.geo()
}
export function terrain(idx,route){
 const t=themes[idx],night=idx===2,root=new T.Group(),rand=rng(route.data.seed)
 const maple=idx===3,coast=idx===4,snow=idx===5
 const isBridge=s=>coast&&((s>=-8&&s<162)||(s>=1392&&s<1532)||(s>=2240&&s<2380))
 const sky=panorama(idx),asphalt=pavement(),atlas=signs(route),chunks=[]
 root.add(sky)
 const models=[pine(snow),broadleaf(),new T.BoxGeometry(1,1,1),new T.BoxGeometry(1,1,1)]
 const materials=models.map((_,i)=>new T.MeshBasicMaterial({vertexColors:i<2,side:T.DoubleSide}))
 const m=new T.Object3D(),p=(s,x,y)=>{let a=route.at(s,x);return v(a.x,a.y+y,a.z)}
 // The roadway is split into short sectors. Each visible sector uses one instanced draw per repeated model.
 const groupSize=126,extent=route.length+178
 for(let start=-42;start<extent;start+=groupSize){
  let end=start+groupSize,props=new Batch(),surface=new Batch(),sign=new Batch(),group=new T.Group(),instances=models.map(()=>[])
  const inst=(type,s,x,y,w,h,d,tint,turn=0)=>{
   const a=route.at(s,x)
   m.position.set(a.x,a.y+y,a.z);m.scale.set(w,h,d);m.rotation.set(0,-a.h+turn,0);m.updateMatrix()
   instances[type].push({matrix:m.matrix.clone(),color:tint})
  }
  function box(s,x,y,w,h,d,c){
   const a=route.at(s,x);props.box(a.x,a.y+y,a.z,w,h,d,c,a.h)
  }
  function board(tile,s,x,y,w,h,rotation=0,tint=white){
   const a=route.at(s,x),dir=a.h+rotation
   const pt=(i,j)=>v(a.x+i*w*Math.cos(dir)*.5,a.y+y+j*h*.5,a.z+i*w*Math.sin(dir)*.5)
   const u=(tile%4)*.25,l=1-Math.floor(tile/4)*.125
   sign.q(pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1),tint,u+.001,l-.124,u+.249,l-.001)
  }
  function band(s,n,l,r,y,Y,c,c2=c){
   props.q(p(s,l,y),p(s,r,Y),p(n,r,Y),p(n,l,y),c,0,0,1,1,c2)
  }
  const light=s=>night?.92+.47*Math.pow(Math.cos((s-6)*Math.PI/42),6):.92+.085*Math.cos(s*.19)+.084*Math.sin(s*.075)
  const village=s=>(!coast&&s>=-12&&s<68)||(s>route.length-70&&s<route.length+84)
  const hillSide=s=>isBridge(s)?0:coast?-1:(Math.floor((s+150)/460)%2===0?-1:1)
  for(let s=start;s<end;s+=2){
   const n=s+2,a=route.at(s),k=a.k,hill=hillSide(s),inTown=village(s),turn=Math.abs(k)>.015
   let sh=shade(t.street,light(s)),sh2=shade(t.street,light(n))
   surface.q(p(s,-5.66,0),p(s,5.66,0),p(n,5.66,0),p(n,-5.66,0),sh,0,s/21,1,n/21,sh2)
   if(turn&&idx!==1&&!coast&&!snow)band(s,n,-5,5,.007,.007,shade(night?'#572e46':'#86434e',light(s)))
   band(s,n,-.077,.077,.022,.022,night?'#f7ac41':'#ffb32c')
   if(turn){band(s,n,-.23,-.157,.022,.022,'#ed8925');band(s,n,.157,.23,.022,.022,'#ed8925')}
   for(let f of [-1,1]){
    band(s,n,f*4.94,f*5.065,.024,.024,night?'#e9e2db':'#fff6da')
    band(s,n,f*5.39,f*5.7,.017,.017,s%4?t.edge:t.brick)
    if(snow){
     band(s,n,f*5.27,f*5.84,.019,.492,'#c0cfe6')
     band(s,n,f*5.84,f*6.866,.492,.582,'#f7fbff')
     band(s,n,f*6.866,f*7.2,.582,.02,'#aec8e5')
    }
    if(isBridge(s)){
     band(s,n,f*5.99,f*5.99,.72,1.095,'#157aab')
     band(s,n,f*5.86,f*6.129,1.10,1.10,'#edfdff')
    }
    const hillHere=!inTown&&f===hill
    const bank=(q)=>village(q)?0:hillSide(q)===f?Math.min(5.9,Math.max(0,1.2+Math.sin(q*.019)*3+3)):0
    let h1=bank(s),h2=bank(n)
    band(s,n,f*5.65,f*6.78,-.01,.016,inTown?t.edge:t.land)
    if(h1>0||h2>0){
     sign.q(p(s,f*6.74,-.04),p(n,f*6.74,-.04),p(n,f*7.72,h2),p(s,f*7.72,h1),t.brick,.002,.377,.248,.498)
     props.q(p(s,f*7.66,h1),p(n,f*7.66,h2),p(n,f*7.98,h2),p(s,f*7.98,h1),t.edge)
    }
    const outer=(q,h)=>village(q)?-.29:h>0?h+8:coast?-38:-9
    if(!isBridge(s))props.q(p(s,f*(h1?7.7:6.73),h1-.03),p(n,f*(h2?7.7:6.73),h2-.03),p(n,f*23,outer(n,h2)),p(s,f*23,outer(s,h1)),t.land)
    if(!hillHere&&!inTown){
     band(s,n,f*5.77,f*5.77,.398,.711,shade(t.edge,1.03))
     band(s,n,f*5.74,f*5.84,.716,.716,white)
     band(s,n,f*5.749,f*5.749,.51,.57,shade(t.edge,.72))
     if(s%4===0)inst(2,s,5.88*f,.43,.15,.9,.14,t.brick)
     if(s%12===0){
      inst(3,s,5.81*f,.92,.095,.37,.092,white);inst(3,s,5.81*f,1.124,.147,.109,.118,f===-1?'#ffb145':'#ff6c42')
     }
    }
    if(!inTown&&Math.abs(k)>.012&&f*k<0&&s%14===0){
     const x=6.13*f
     inst(2,s,x,.92,.1,1.84,.11,'#747384')
     board(k>0?1:0,s-.102,x,1.8,1.57,.8,-f*.36)
    }
    if(turn&&s%6===0){
     band(s,s+.26,f*4.22,f*4.87,.031,.031,'#fff3de')
     band(s,s+.26,f*.34,f*.89,.031,.031,'#fff3de')
    }
    if(!inTown&&s%4===0&&!isBridge(s)&&!(coast&&f===1)){
     for(let row=0;row<3;row++){
      const q=s+rand()*3.4,offset=rand()*3.7+8.55+row*4.77
      if(row>0&&!hillHere&&Math.cos(s*.036)>.23)continue
      if(row===0&&!hillHere&&rand()>.48)continue
      const type=snow?0:rand()<(maple?.84:idx===1?.46:.22)?1:0,size=type?4+rand()*6:7+rand()*11
      const base=hillHere?bank(q)+(offset-8)*.45-1:-.59*(offset-7)-.6
      inst(type,q,f*offset,base,size*(.75+rand()*.35),size,size,t.tree[Math.floor(rand()*t.tree.length)],rand()*6)
     }
     if(rand()>.3&&!hillHere)inst(1,s,f*6.65,-1.12,2+rand()*2,1.8+rand(),4,t.tree[Math.floor(rand()*t.tree.length)])
    }
   }
  }
  // Traditional storefronts, eaves and roadside vending machines.
  function shop(s,f,tile){
   if(coast && s<68)return
   if(snow && f===1 && s<68)return
   if(maple && f===1 && s<68)return
   if(s===7&&idx>2)tile=maple?20:22
   if(coast&&s===route.length-57)tile=21
   const x=f*10.9,h=4+rand()*1.9
   box(s,x,h/2,6.8,h,10.3,night?'#393649':'#a47a68')
   box(s,x,1.37,6.97,2.77,10.42,'#513844')
   box(s,x,h+.23,7.95,.38,11.55,'#252935');box(s,x,h+.55,6.9,.35,10.46,snow?'#f0f5ff':'#353448')
   box(s,x,3.1,7.84,.23,11.3,'#282638')
   for(let j=-4;j<=4;j+=2){
    board(8,s+j,f*7.366,1.54,1.74,2.16,f*Math.PI*.5)
    board(night?8:9,s+j,f*7.471,h-.86,1.38,1.1,f*Math.PI*.5)
    box(s+j-.93,f*7.23,1.5,.23,3,.16,'#33212b')
   }
   board(tile,s,6.944*f,3.59,7.55,1.09,f*Math.PI*.5)
   board(tile,s-5.25,f*9.22,3.25,3.6,1.3)
   box(s-4.3,f*6.82,1.14,.88,2.27,1.24,'#c32b36')
   board(10,s-4.3,f*6.37,1.14,1.23,2.22,f*Math.PI*.5)
   for(let j=-3;j<4;j+=1.6)box(s+j,f*6.86,2.68,.28,.51,.28,'#ff793d')
  }
  for(const [s,f,n] of [[7,-1,5],[22,-1,6],[37,-1,11],[15,1,7],[32,1,5],[51,1,11],[route.length-57,-1,7],[route.length-31,1,5],[route.length-13,-1,11],[route.length+17,1,6]])if(s>=start&&s<end)shop(s,f,n)
  for(let s=start;s<end;s++){
   // Vermilion gates and lanterns on the maple route.
   if(maple&&(s===16||s===54||s%472===155||s%472===178||s===route.length-36)){
    for(let f of [-1,1]){
     box(s,f*6.19,3.42,.45,6.87,.45,'#c9361d')
     box(s,f*6.19,.56,.54,1.12,.54,'#2f2630')
     box(s,4.83*f,4.98,.065,.81,.065,'#37222b')
     box(s,4.83*f,4.46,.41,.59,.41,'#ff9b28')
     box(s,4.83*f,4.78,.28,.083,.31,'#2f2630')
     box(s,4.83*f,4.13,.23,.084,.28,'#392b28')
    }
    box(s,0,5.44,14.18,.294,.31,'#d93c1a')
    box(s,0,6.748,14.77,.48,.54,'#c63018')
    box(s,0,7.07,15.33,.232,.83,'#232231')
    box(s,0,6.06,1.28,1.35,.31,'#271c23')
    board(17,s-.236,0,6.06,1.31,1.14)
   }
   if(maple&&s%16===0){
    for(let f of [-1,1]){
     inst(1,s,f*(village(s)?12.4:9.92),village(s)?-.35:1.1,9,9.4,8.7,t.tree[Math.floor(rand()*6)])
     if(!village(s)){
      inst(2,s,f*6.29,.962,.11,1.97,.11,'#42242b')
      inst(3,s,f*6.29,2.06,.298,.483,.29,'#ffac3c')
      inst(3,s,f*6.29,2.329,.399,.088,.39,'#462535')
     }
    }
   }
   // Blue bridge towers, handrails and suspension stays.
   if(coast&&isBridge(s)&&s%30===0){
    for(let f of [-1,1]){
     const steel='#147ca8',x=f*6.32
     box(s,x,5.4,.754,12.48,.956,steel)
     box(s,x,1.26,.882,2.52,1.16,'#e2e6e2')
     box(s,x,11.72,.37,.246,.31,'#f54a30')
     for(let j of [-12,-8,-4,4,8,12])props.rod(p(s,x,7.65+.21*Math.abs(j)),p(s+j,x,1.04),.072,'#ebf8ff',4)
     props.rod(p(s,x,5.92),p(s,x*.55,8.96),.283,steel,4)
    }
    box(s,0,9.13,13.32,.694,.847,'#0d6692')
    box(s,0,9.52,13.34,.11,.872,'#bfe5ed')
   }
   if(coast&&s%456===306&&!isBridge(s)){
    const q=p(s,17,-7)
    props.rod(q,q.clone().add(v(0,17,0)),2.11,'#fff4e9',12,1.017)
    props.rod(q.clone().add(v(0,12,0)),q.clone().add(v(0,14,0)),1.43,'#e43731',12,1.28)
    box(s,17,10.06,2.86,.428,2.86,'#28415a')
    box(s,17,11.22,1.98,2.025,1.98,'#fff5b7')
    props.rod(p(s,17,12.19),p(s,17,13.88),1.93,'#db452d',12,.19)
   }
   if(snow){
    if(s%10===0){
     for(const f of [-1,1]){
      inst(2,s,5.983*f,1.41,.114,2.82,.108,'#fd4339')
      for(let j=0;j<3;j++)inst(3,s,5.983*f,1.14+j*.55,.123,.282,.127,'#fff')
     }
    }
    if(s%18===0){
     inst(0,s,-9.48,.26,11.4,14.08,11.7,'#e3f5ff')
     inst(0,s,9.51,.42,10.65,11.69,10.88,'#d1e4fc')
    }
   }
   if(!coast&&(s-6)%42===0){
    const x=6.29
    props.rod(p(s,x,0),p(s,x,9.36),.13,night?'#33344c':'#564957',7,.09)
    box(s,x,8.5,2,.097,.1,'#484556')
    for(let i=-1;i<=1;i++){
     let d=x+i*.86
     box(s,d,8.66,.158,.263,.156,t.edge)
     let prev=p(s,d,8.78)
     for(let j=1;j<=7;j++){
      let a=prev,b=p(s,d,8.78).lerp(p(s+42,d,8.78),j/7);b.y-=.92*Math.sin(Math.PI*j/7)
      props.rod(a,b,.018,'#252334',3);prev=b
     }
    }
    props.rod(p(s,x,5.56),p(s,4.47,6.32),.066,t.edge)
    box(s,4.24,6.33,1,.14,.42,'#414456');box(s,4.25,6.243,.94,.056,.394,'#fff2ba')
    if(night)for(let j=0;j<5;j++)box(s,4.25,6.20-j*.008,.89-j*.11,.07,.35,'#fff9de')
   }
   if((s-29)%336===0&&s>0&&s<route.length-110){
    box(s,-5.98,3,.144,6,.152,t.edge)
    box(s,-4.14,5.7,3.86,.14,.14,t.edge)
    box(s,-2.5,5.58,4.53,2.16,.14,'#223848')
    board(coast?18:snow?19:s===29?2:3,s-.107,-2.5,5.58,4.45,2.09)
   }
   if((s-52)%168===0){box(s,-5.73,1.41,.096,2.82,.092,t.edge);board(s===52?14:4,s-.086,-5.73,2.48,1.14,.881,.17)}
   if(!coast&&s%490===147){
    for(let j of [-1,1])box(s+j*1.9,-8.42,2.79,.43,5.58,.43,'#c03524')
    box(s,-8.42,4.32,.44,.29,5.61,'#c03524');box(s,-8.42,5.61,.56,.46,6.12,'#cd3621');box(s,-8.42,5.93,.66,.29,6.89,'#241c28')
   }
   if(s===route.length||s===-4){
    for(let i=0;i<18;i++)for(let j=0;j<2;j++)band(s+j*.57,s+(j+1)*.57,-5+i*10/18,-5+(i+1)*10/18,.038,.038,(i+j)%2?white:'#1a1922')
    if(s>0){
     for(let f of [-1,1])box(s,5.9*f,3.15,.28,6.3,.25,black)
     board(12,s,0,5.39,6,1.82);for(let f of [-1,1])board(13,s,f*4.52,5.39,3.04,1.82)
    }
   }
  }
  group.add(props.mesh(),surface.mesh(asphalt),sign.mesh(atlas))
  instances.forEach((list,j)=>{
   if(!list.length)return
   const o=new T.InstancedMesh(models[j],materials[j],list.length)
   list.forEach(({matrix,color},i)=>{o.setMatrixAt(i,matrix);o.setColorAt(i,new T.Color(color))});o.computeBoundingSphere()
   group.add(o)
  })
  chunks.push({start,end,group});root.add(group)
 }
 // One batch of snowflakes follows the moving camera.
 let flakes
 if(snow){
  const f=new Batch()
  for(let i=0;i<390;i++){
   const x=rand()*34-17,z=rand()*34-17,y=rand()*13-6.5,d=.013+rand()*.026
   f.tri(v(x-d,y-d,z),v(x+d,y-d,z),v(x,y+d,z+.01),'#fff')
  }
  flakes=f.mesh();root.add(flakes)
 }
 return {root,sky,update(s,cam){
  for(let i=0;i<chunks.length;i++){const q=chunks[i];q.group.visible=s+314>=q.start&&s-31<q.end}
  if(flakes){
   flakes.position.set(Math.floor(cam.position.x/10)*10,cam.position.y+2-(s*.054)%5,Math.floor(cam.position.z/10)*10)
  }
  sky.position.copy(cam.position)
 }}
}
const black='#171625'
