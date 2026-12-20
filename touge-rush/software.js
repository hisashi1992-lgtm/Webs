// Depth-buffered renderer for browsers without WebGL2. Reads the same geometry,
// instance matrices, camera, colours and texture coordinates as the GPU path.
import * as T from './lib/three.module.min.js'
const textures=new WeakMap(),cache=new WeakMap(),toRGB=x=>Math.min(255,Math.round(255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055)))
function bitmap(map){
 if(!map)return null
 if(!textures.has(map)){
  const {width:w,height:h}=map.image,c=map.image.getContext('2d')
  textures.set(map,{w,h,p:new Uint32Array(c.getImageData(0,0,w,h).data.buffer)})
 }
 return textures.get(map)
}
function attrs(g){
 if(!cache.has(g)){
  let a=g.attributes,n=a.position.count
  cache.set(g,{pos:a.position.array,rgb:a.color?Uint8ClampedArray.from(a.color.array,toRGB):null,uv:a.uv.array,idx:g.index.array,tmp:new Float32Array(n*3)})
 }
 return cache.get(g)
}
export function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:false}),m=new T.Matrix4(),mv=new T.Matrix4(),local=new T.Matrix4(),fcolor=new T.Color()
 let w,h,halfX,halfY,F,im,zbuf,pixels,sky,far,near,fr,fg,fb
 function resize(W,H){
  w=W;h=H;halfX=w/2;halfY=h/2;canvas.width=w;canvas.height=h
  im=ctx.createImageData(w,h);pixels=new Uint32Array(im.data.buffer);zbuf=new Float32Array(w*h)
 }
 function triangle(x0,y0,z0,x1,y1,z1,x2,y2,z2,r,g,b,map,u0,v0,u1,v1,u2,v2,opacity,alphaTest){
  let dx=x1-x0,dy=y1-y0,bx=x2-x0,by=y2-y0,area=dx*by-bx*dy
  if(Math.abs(area)<.22)return
  let minY=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),maxY=Math.min(h-1,Math.floor(Math.max(y0,y1,y2)))
  if(maxY<minY)return
  let zi=(by*(z1-z0)-dy*(z2-z0))/area,zj=(dx*(z2-z0)-bx*(z1-z0))/area
  let ax=0,ay=0,cx=0,cy=0,tw=0,th=0,tex
  if(map){
   tw=map.w;th=map.h;tex=map.p
   u0*=z0;u1*=z1;u2*=z2;v0*=z0;v1*=z1;v2*=z2
   ax=(by*(u1-u0)-dy*(u2-u0))/area;ay=(dx*(u2-u0)-bx*(u1-u0))/area
   cx=(by*(v1-v0)-dy*(v2-v0))/area;cy=(dx*(v2-v0)-bx*(v1-v0))/area
  }
  const flat=0xff000000|b<<16|g<<8|r
  const s1=dx/dy,s2=bx/by,s3=(bx-dx)/(by-dy)
  for(let y=minY;y<=maxY;y++){
   let lo=1e8,hi=-1e8
   if(dy&&(y-y0)*(y-y1)<=0){lo=hi=x0+(y-y0)*s1}
   if(by&&(y-y0)*(y-y2)<=0){const x=x0+(y-y0)*s2;lo=Math.min(lo,x);hi=Math.max(hi,x)}
   if(by!==dy&&(y-y1)*(y-y2)<=0){const x=x1+(y-y1)*s3;lo=Math.min(lo,x);hi=Math.max(hi,x)}
   let l=Math.max(0,Math.ceil(lo-.0001)),end=Math.min(w-1,Math.floor(hi+.0001))
   if(l>end)continue
   let z=z0+zi*(l-x0)+zj*(y-y0),offset=y*w+l,last=y*w+end
   if(!map){
    for(;offset<=last;offset++,z+=zi)if(z>zbuf[offset]){zbuf[offset]=z;pixels[offset]=flat}
   }else{
    let u=u0+ax*(l-x0)+ay*(y-y0),v=v0+cx*(l-x0)+cy*(y-y0)
    for(;offset<=last;offset++,z+=zi,u+=ax,v+=cx){
     if(z<zbuf[offset])continue
     const f=1/z
     const ix=((u*f*tw)|0)&(tw-1),iy=Math.floor((1-v*f)*th)&(th-1),t=tex[iy*tw+ix]
     if((t>>>24)<alphaTest)continue
     let red=(t&255)*r>>8,green=((t>>8)&255)*g>>8,blue=((t>>16)&255)*b>>8
     if(opacity<1){
      const a=(t>>>24)*opacity/255,d=pixels[offset]
      red=(d&255)*(1-a)+red*a;green=((d>>8)&255)*(1-a)+green*a;blue=((d>>16)&255)*(1-a)+blue*a
     }else zbuf[offset]=z
     pixels[offset]=0xff000000|blue<<16|green<<8|red
    }
   }
  }
 }
 function mesh(o,matrix,cr,cg,cb){
  let e=matrix.elements
  const {pos,rgb,uv,idx,tmp}=attrs(o.geometry),map=bitmap(o.material.map),alpha=o.material.opacity,alphaTest=o.material.alphaTest*255
  for(let i=0;i<pos.length;i+=3){
   let x=pos[i],y=pos[i+1],z=pos[i+2],d=-(e[2]*x+e[6]*y+e[10]*z+e[14]),s=F/Math.max(.12,d)
   tmp[i]=halfX+(e[0]*x+e[4]*y+e[8]*z+e[12])*s
   tmp[i+1]=halfY-(e[1]*x+e[5]*y+e[9]*z+e[13])*s
   tmp[i+2]=d
  }
  for(let j=0;j<idx.length;j+=3){
   let i0=idx[j],i1=idx[j+1],i2=idx[j+2],a=i0*3,b=i1*3,c=i2*3
   let z0=tmp[a+2],z1=tmp[b+2],z2=tmp[c+2]
   if(Math.max(z0,z1,z2)<=.12||Math.min(z0,z1,z2)>far)continue
   let x0=tmp[a],x1=tmp[b],x2=tmp[c],y0=tmp[a+1],y1=tmp[b+1],y2=tmp[c+1]
   if(Math.max(x0,x1,x2)<0||Math.min(x0,x1,x2)>w||Math.max(y0,y1,y2)<0||Math.min(y0,y1,y2)>h)continue
   const t=Math.min(1,Math.max(0,((z0+z1+z2)/3-near)/(far-near))),fog=t*t*(3-2*t),v=1-fog
   const red=Math.min(255,(rgb?rgb[a]:255)*cr*v+fog*fr),green=Math.min(255,(rgb?rgb[a+1]:255)*cg*v+fog*fg),blue=Math.min(255,(rgb?rgb[a+2]:255)*cb*v+fog*fb)
   i0*=2;i1*=2;i2*=2
   triangle(x0,y0,1/Math.max(z0,.12),x1,y1,1/Math.max(z1,.12),x2,y2,1/Math.max(z2,.12),red,green,blue,map,uv[i0],uv[i0+1],uv[i1],uv[i1+1],uv[i2],uv[i2+1],alpha,alphaTest)
  }
 }
 function render(scene,cam){
  scene.updateMatrixWorld();cam.updateMatrixWorld()
  F=halfY*cam.projectionMatrix.elements[5]
  far=scene.fog.far;near=scene.fog.near
  fcolor.copy(scene.fog.color).convertLinearToSRGB();fr=255*fcolor.r;fg=255*fcolor.g;fb=255*fcolor.b
  const transparent=[],sprites=[],opaque=[]
  scene.traverseVisible(o=>{
   if(o.isSprite)sprites.push(o)
   else if(o.isMesh){if(o.renderOrder===-100)sky=o;else (o.material.transparent?transparent:opaque).push(o)}
  })
  const e=cam.matrixWorld.elements,yaw=Math.atan2(-e[8],e[10]),pitch=Math.asin(e[9])
  zbuf.fill(0)
  if(scene.background?.isTexture){
   const src=bitmap(scene.background)
   for(let y=0;y<h;y++){
    const row=Math.floor(y*src.h/h)*src.w
    for(let x=0;x<w;x++)pixels[y*w+x]=src.p[row+Math.floor(x*src.w/w)]
   }
  }else{
   const src=bitmap(sky.material.map),sx=src.w*(.5+yaw/(2*Math.PI)),sy=src.h*(.5+pitch/1.57),scale=src.w/(2*Math.PI*F)
   for(let y=0;y<h;y++){
    const row=Math.max(0,Math.min(src.h-1,Math.floor(sy+(y-halfY)*scale)))*src.w
    for(let x=0;x<w;x++)pixels[y*w+x]=src.p[row+((sx+(x-halfX)*scale)&(src.w-1))]
   }
  }
  for(const o of opaque.concat(transparent)){
   mv.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld)
   if(o.isInstancedMesh){
    const tint=o.instanceColor.array
    for(let i=0;i<o.count;i++){
     o.getMatrixAt(i,local);m.multiplyMatrices(mv,local)
     const e=m.elements,z=-e[14],radius=Math.sqrt(e[4]*e[4]+e[5]*e[5]+e[6]*e[6])
     if(z< -radius||z>far||Math.abs(e[12])>z*halfX/F+radius||Math.abs(e[13])>z*halfY/F+radius*1.4)continue
     if(!o.tint)o.tint=Float32Array.from(tint,n=>toRGB(n)/255)
     mesh(o,m,o.tint[i*3],o.tint[i*3+1],o.tint[i*3+2])
    }
   }else{
    let k=Math.sqrt(o.material.color.r)
    mesh(o,mv,k,k,k)
   }
  }
  ctx.putImageData(im,0,0)
  for(const o of sprites){
   mv.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld)
   const a=mv.elements,z=-a[14],s=F/z
   if(z<.2||z>far)continue
   const x=halfX+a[12]*s,y=halfY-a[13]*s
   if(o.material.opacity<=0)continue
   if(o.material.blending===T.AdditiveBlending&&x>=0&&y>=0&&x<w&&y<h&&zbuf[Math.floor(y)*w+Math.floor(x)]>1/(z-.014))continue
   ctx.globalAlpha=o.material.opacity;ctx.drawImage(o.material.map.image,x-s*o.scale.x/2,y-s*o.scale.y/2,s*o.scale.x,s*o.scale.y)
  }
  ctx.globalAlpha=1
 }
 return {render,setSize:resize}
}
