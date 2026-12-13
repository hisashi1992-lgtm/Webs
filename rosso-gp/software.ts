// CPU rasterizer for Three.js BufferGeometry on browsers without WebGL 2.
// Mesh buffers: xyz, rgb, uv. Clip with the same MVP as the WebGL path.
// The JS host owns a single growable arena above __heap_base.
export function base(): i32 {return i32(__heap_base)}
let W:i32,H:i32,out:i32,depth:i32,fogR:f32,fogG:f32,fogB:f32,fogEnd:f32
export function start(w:i32,h:i32,rgb:i32,dist:f32,ptr:i32):void{
 W=w;H=h;out=ptr;depth=out+4*w*h;fogEnd=dist
 fogR=f32((rgb>>16)&255);fogG=f32((rgb>>8)&255);fogB=f32(rgb&255)
 memory.fill(out,0,8*w*h)
}
@inline function get(p:i32,n:i32):f32{return load<f32>(p+n*4)}
@inline function put(p:i32,n:i32,v:f32):void{store<f32>(p+n*4,v)}
@inline function minimum(a:f32,b:f32,c:f32):f32{return min(a,min(b,c))}
@inline function maximum(a:f32,b:f32,c:f32):f32{return max(a,max(b,c))}
@inline function color(c:f32):i32{return c<0?0:c>255?255:i32(c)}
function triangle(a:i32,b:i32,c:i32,tex:i32,tw:i32,th:i32):void{
 let ax=get(a,0),ay=get(a,1),bx=get(b,0),by=get(b,1),cx=get(c,0),cy=get(c,1)
 let x0=max(0,i32(Mathf.ceil(minimum(ax,bx,cx)))),x1=min(W-1,i32(maximum(ax,bx,cx)))
 let y0=max(0,i32(Mathf.ceil(minimum(ay,by,cy)))),y1=min(H-1,i32(maximum(ay,by,cy)))
 if(x0>x1||y0>y1)return
 let dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay
 let det=dx*ey-ex*dy
 if(abs(det)<0.045)return
 let inv:f32=1/det
 let kx=ey*inv,ky=-ex*inv,lx=-dy*inv,ly=dx*inv
 let az=get(a,2),bz=get(b,2)-az,cz=get(c,2)-az
 let ar=get(a,3),ag=get(a,4),ab=get(a,5)
 let br=get(b,3)-ar,bg=get(b,4)-ag,bb=get(b,5)-ab
 let cr=get(c,3)-ar,cg=get(c,4)-ag,cb=get(c,5)-ab
 let au=get(a,6),av=get(a,7),bu=get(b,6)-au,bv=get(b,7)-av,cu=get(c,6)-au,cv=get(c,7)-av
 let af=get(a,8),bf=get(b,8)-af,cf=get(c,8)-af
 let flat=(br==0&&bg==0&&bb==0&&cr==0&&cg==0&&cb==0&&af==0&&bf==0&&cf==0)
 let solid:i32=0xff000000|(color(ab)<<16)|(color(ag)<<8)|color(ar)
 let edge0=(cx-bx)/(cy-by),edge1=(cx-ax)/(cy-ay),edge2=(bx-ax)/(by-ay)
 for(let y=y0;y<=y1;y++){
   let Y=f32(y),lo=f32(x1)+1,hi=f32(x0)-1
   if((by<=Y&&cy>=Y)||(by>=Y&&cy<=Y)){
     let xx=by==cy?bx:bx+(Y-by)*edge0;lo=min(lo,xx);hi=max(hi,xx)
   }
   if((ay<=Y&&cy>=Y)||(ay>=Y&&cy<=Y)){
     let xx=ay==cy?cx:ax+(Y-ay)*edge1;lo=min(lo,xx);hi=max(hi,xx)
   }
   if((ay<=Y&&by>=Y)||(ay>=Y&&by<=Y)){
     let xx=ay==by?ax:ax+(Y-ay)*edge2;lo=min(lo,xx);hi=max(hi,xx)
   }
   let left=max(x0,i32(Mathf.ceil(lo-.01))),right=min(x1,i32(hi+.01))
   let k=(f32(left)-ax)*kx+(Y-ay)*ky,l=(f32(left)-ax)*lx+(Y-ay)*ly
   let p=(y*W+left)<<2
   if(flat&&!tex){
     let z=az+bz*k+cz*l,dz=bz*kx+cz*lx
     for(let x=left;x<=right;x++,p+=4,z+=dz){
       if(z<=get(depth+p,0))continue
       put(depth+p,0,z);store<i32>(out+p,solid)
     }
     continue
   }
   if(flat&&tex&&ar==255&&ag==255&&ab==255){
     let z=az+bz*k+cz*l,dz=bz*kx+cz*lx,uu=au+bu*k+cu*l,du=bu*kx+cu*lx,vv=av+bv*k+cv*l,dv=bv*kx+cv*lx
     for(let x=left;x<=right;x++,p+=4,z+=dz,uu+=du,vv+=dv){
       if(z<=get(depth+p,0))continue
       let u=i32(uu/z)&(tw-1),v=i32(vv/z)&(th-1),px=load<i32>(tex+((u+v*tw)<<2))
       let alpha=px>>>24
       if(alpha<12)continue
       put(depth+p,0,z)
       if(alpha>248||load<i32>(out+p)==0){store<i32>(out+p,px);continue}
       let prev=load<i32>(out+p),t=256-alpha
       let rb=(((prev&0xff00ff)*t+(px&0xff00ff)*alpha)>>>8)&0xff00ff
       let g=(((prev&0xff00)*t+(px&0xff00)*alpha)>>>8)&0xff00
       store<i32>(out+p,0xff000000|rb|g)
     }
     continue
   }
   for(let x=left;x<=right;x++,p+=4,k+=kx,l+=lx){
    let z=az+bz*k+cz*l
    if(z<=get(depth+p,0))continue
    let r=ar+br*k+cr*l,g=ag+bg*k+cg*l,h=ab+bb*k+cb*l
    let alpha:i32=255
    if(tex){
      let u=i32((au+bu*k+cu*l)/z)&(tw-1),v=i32((av+bv*k+cv*l)/z)&(th-1)
      let pix=load<i32>(tex+((u+v*tw)<<2))
      alpha=pix>>>24
      if(alpha<12)continue
      r*=f32(pix&255)*.003921569;g*=f32((pix>>8)&255)*.003921569;h*=f32((pix>>16)&255)*.003921569
    }
    let f=af+bf*k+cf*l
    r+=(fogR-r)*f;g+=(fogG-g)*f;h+=(fogB-h)*f
    let mask:i32=0xff000000
    if(alpha<250){
     let prev=load<i32>(out+p),t=(f32(255)-f32(alpha))*.003921569
     if(prev==0)mask=alpha<<24
     else {r+=(f32(prev&255)-r)*t;g+=(f32((prev>>8)&255)-g)*t;h+=(f32((prev>>16)&255)-h)*t}
    }
    put(depth+p,0,z)
    store<i32>(out+p,mask|(color(h)<<16)|(color(g)<<8)|color(r))
   }
 }
}
@inline function project(v:i32):void{
 let iz:f32=1/get(v,2)
 put(v,0,(get(v,0)*iz+1)*.5*f32(W));put(v,1,(1-get(v,1)*iz)*.5*f32(H));put(v,2,iz)
 put(v,6,get(v,6)*iz);put(v,7,get(v,7)*iz)
}
function clip(a:i32,b:i32,c:i32,tmp:i32,tex:i32,tw:i32,th:i32):void{
 let n=0
 for(let i=0;i<3;i++){
  let v=i==0?a:i==1?b:c,w=i==0?b:i==1?c:a
  let z=get(v,2),z2=get(w,2)
  if(z>=.25){memory.copy(tmp+n*36,v,36);n++}
  if((z<.25)!=(z2<.25)){
   let f=(f32(.25)-z)/(z2-z)
   for(let j=0;j<9;j++)put(tmp+n*36,j,get(v,j)+(get(w,j)-get(v,j))*f)
   n++
  }
 }
 for(let i=0;i<n;i++)project(tmp+i*36)
 if(n>=3)triangle(tmp,tmp+36,tmp+72,tex,tw,th)
 if(n==4)triangle(tmp,tmp+72,tmp+108,tex,tw,th)
}
export function draw(mat:i32,verts:i32,count:i32,index:i32,num:i32,scratch:i32,tex:i32,tw:i32,th:i32):void{
 let raw=scratch+count*40,tmp=raw+count*36
 for(let i=0;i<count;i++){
  let src=verts+i*32,p=raw+i*36,d=scratch+i*40
  let x=get(src,0),y=get(src,1),z=get(src,2)
  let x1=get(mat,0)*x+get(mat,4)*y+get(mat,8)*z+get(mat,12)
  let y1=get(mat,1)*x+get(mat,5)*y+get(mat,9)*z+get(mat,13)
  let z1=get(mat,3)*x+get(mat,7)*y+get(mat,11)*z+get(mat,15)
  let code=(z1<.25?1:0)|(x1< -z1?2:0)|(x1>z1?4:0)|(y1< -z1?8:0)|(y1>z1?16:0)|(z1>fogEnd?32:0)
  put(p,0,x1);put(p,1,y1);put(p,2,z1)
  put(p,3,get(src,3));put(p,4,get(src,4));put(p,5,get(src,5))
  put(p,6,get(src,6)*f32(tw));put(p,7,(1-get(src,7))*f32(th))
  let f=max(f32(0),min(f32(1),(z1/fogEnd-.16)*1.1904762));put(p,8,f*f*(3-2*f))
  memory.copy(d,p,36);store<i32>(d+36,code)
  if(z1>=.25)project(d)
 }
 for(let j=0;j<num;j+=3){
  let i=index+j*4,ia=load<i32>(i),ib=load<i32>(i+4),ic=load<i32>(i+8)
  let a=scratch+ia*40,b=scratch+ib*40,c=scratch+ic*40
  let ca=load<i32>(a+36),cb=load<i32>(b+36),cc=load<i32>(c+36)
  if((ca&cb&cc)!=0)continue
  if(((ca|cb|cc)&1)!=0)clip(raw+ia*36,raw+ib*36,raw+ic*36,tmp,tex,tw,th)
  else triangle(a,b,c,tex,tw,th)
 }
}
