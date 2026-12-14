import{$ as dn,$a as fr,$b as Wi,A as ds,Aa as Jr,Ab as Eo,B as us,Ba as Qt,Bb as To,Bc as cc,C as hs,Ca as na,Cb as bo,Cc as fc,D as El,Da as Li,Db as yo,E as Zi,Ea as Bt,Eb as Ao,F as Tl,Fa as ra,Fb as Zl,G as bl,Ga as oa,Gb as Jl,H as yl,Ha as Ji,Hb as da,I as Al,Ia as nr,Ib as $l,J as Rl,Ja as mi,Jb as Ei,K as wl,Ka as Ht,Kb as Et,L as Cl,La as zi,Lb as Ui,M as Pl,Ma as rr,Mb as On,N as Yr,Na as or,Nb as $e,O as jr,Oa as $i,Ob as Bn,P as Dl,Pa as aa,Pb as ms,Q as Ll,Qa as sa,Qb as Ql,R as Ul,Ra as la,Rb as ec,S as Il,Sa as ca,Sb as tc,T as Fl,Ta as Gt,Tb as ua,U as Nl,Ua as Qi,Ub as ic,V as Ol,Va as en,Vb as nc,W as Bl,Wa as ar,Wb as rc,X as Gl,Xa as sr,Xb as oc,Y as Ko,Ya as fa,Yb as gs,Z as Zo,Za as lr,Zb as hn,_ as Jo,_a as cr,_b as _s,aa as $o,ab as dr,ac as ha,b as hi,ba as Qo,bb as ur,bc as je,c as Xo,ca as ea,cb as hr,cc as ac,da as ta,db as $r,e as qo,ea as ia,eb as Qr,ec as pa,f as qr,fa as Vl,fb as eo,fc as mt,g as Hi,ga as Hl,gb as to,h as Mt,ha as Si,hb as io,i as xl,ia as kl,ib as no,ic as Dt,j as Yo,ja as zl,jb as ro,jc as xs,k as ir,ka as Wl,kb as oo,kc as sc,l as $t,la as Xl,lb as ao,lc as pn,m as ji,ma as ql,mb as so,mc as Ti,n as G,na as Yl,nb as lo,o as ze,oa as jl,ob as co,oc as vs,p as vl,pa as ps,pb as fo,q as fs,qa as Pi,qb as uo,qc as tn,r as Ml,ra as ki,rb as ho,rc as ni,s as jo,sa as Fn,sb as po,sc as Je,t as Sl,ta as Kr,tb as mo,u as Ci,ua as un,ub as go,uc as mn,v as pi,va as Nn,vb as _o,w as St,wa as Di,wb as xo,wc as Me,x as Wt,xa as Zr,xb as vo,xc as lc,y as Mi,ya as It,yb as Mo,z as Ki,za as Kl,zb as So,zc as ma}from"./apex-KXPPXNAG.js";var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,e);e.target=null}}};var Oe=class i{constructor(e,t,n,r,o,a,s,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,o,a,s,l,c)}set(e,t,n,r,o,a,s,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=s,d[3]=t,d[4]=o,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,o=this.elements,a=n[0],s=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],g=n[5],m=n[8],x=r[0],p=r[3],f=r[6],b=r[1],M=r[4],S=r[7],w=r[2],A=r[5],L=r[8];return o[0]=a*x+s*b+l*w,o[3]=a*p+s*M+l*A,o[6]=a*f+s*S+l*L,o[1]=c*x+d*b+u*w,o[4]=c*p+d*M+u*A,o[7]=c*f+d*S+u*L,o[2]=h*x+g*b+m*w,o[5]=h*p+g*M+m*A,o[8]=h*f+g*S+m*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*s*c-n*o*d+n*s*l+r*o*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],d=e[8],u=d*a-s*c,h=s*l-d*o,g=c*o-a*l,m=t*u+n*h+r*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*c-d*n)*x,e[2]=(s*n-r*a)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*o-s*t)*x,e[6]=g*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,o,a,s){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*s)+a+e,-r*c,r*l,-r*(-c*a+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Ms.makeScale(e,t)),this}rotate(e){return this.premultiply(Ms.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ms.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ms=new Oe;function ga(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=pr("canvas");return i.style.display="block",i}var dc={};function gn(i){i in dc||(dc[i]=!0,console.warn(i))}function hc(i,e,t){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var pc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kh(){let i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===$e&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(r.r=Gn(r.r),r.g=Gn(r.g),r.b=Gn(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ei?On:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return gn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return gn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:e,whitePoint:n,transfer:On,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var Ye=kh();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=pr("canvas")),mr.width=e.width,mr.height=e.height;let r=mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Ii(o[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var zh=0,_n=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?o.push(Ss(r[a].image)):o.push(Ss(r[a]))}else o=Ss(r);n.url=o}return t||(e.images[this.uuid]=n),n}};function Ss(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wh=0,Es=new G,Tt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,r=Di,o=Qt,a=Li,s=Gt,l=Bt,c=i.DEFAULT_ANISOTROPY,d=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Hi(),this.name="",this.source=new _n(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Es).x}get height(){return this.source.getSize(Es).y}get depth(){return this.source.getSize(Es).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ps)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=ps;Tt.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,o,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],g=l[5],m=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(g+1)/2,w=(f+1)/2,A=(d+h)/4,L=(u+x)/4,U=(m+p)/4;return M>S&&M>w?M<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(M),r=A/n,o=L/n):S>w?S<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(S),n=A/r,o=U/r):w<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(w),n=L/o,r=U/o),this.set(n,r,o,t),this}let b=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(u-x)/b,this.z=(h-d)/b,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var xa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let r={width:e,height:t,depth:n.depth},o=new Tt(r);this.textures=[];let a=n.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oi=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}};var gr=class extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(o,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let r=e.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Sa.subVectors(this.max,Ro),_r.subVectors(e.a,Ro),xr.subVectors(e.b,Ro),vr.subVectors(e.c,Ro),xn.subVectors(xr,_r),vn.subVectors(vr,xr),Vn.subVectors(_r,vr);let t=[0,-xn.z,xn.y,0,-vn.z,vn.y,0,-Vn.z,Vn.y,xn.z,0,-xn.x,vn.z,0,-vn.x,Vn.z,0,-Vn.x,-xn.y,xn.x,0,-vn.y,vn.x,0,-Vn.y,Vn.x,0];return!Ts(t,_r,xr,vr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!Ts(t,_r,xr,vr,Sa))?!1:(Ea.crossVectors(xn,vn),t=[Ea.x,Ea.y,Ea.z],Ts(t,_r,xr,vr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nn=[new G,new G,new G,new G,new G,new G,new G,new G],Fi=new G,Ma=new bi,_r=new G,xr=new G,vr=new G,xn=new G,vn=new G,Vn=new G,Ro=new G,Sa=new G,Ea=new G,Hn=new G;function Ts(i,e,t,n,r){for(let o=0,a=i.length-3;o<=a;o+=3){Hn.fromArray(i,o);let s=r.x*Math.abs(Hn.x)+r.y*Math.abs(Hn.y)+r.z*Math.abs(Hn.z),l=e.dot(Hn),c=t.dot(Hn),d=n.dot(Hn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>s)return!1}return!0}var Xh=new bi,wo=new G,bs=new G,Xt=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xh.setFromPoints(e).getCenter(n);let r=0;for(let o=0,a=e.length;o<a;o++)r=Math.max(r,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(wo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(bs)),this.expandByPoint(wo.copy(e.center).sub(bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var rn=new G,ys=new G,Ta=new G,Mn=new G,As=new G,ba=new G,Rs=new G,ya=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rn.copy(this.origin).addScaledVector(this.direction,t),rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ys.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Mn.copy(this.origin).sub(ys);let o=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),s=Mn.dot(this.direction),l=-Mn.dot(Ta),c=Mn.lengthSq(),d=Math.abs(1-a*a),u,h,g,m;if(d>0)if(u=a*l-s,h=a*s-l,m=o*d,u>=0)if(h>=-m)if(h<=m){let x=1/d;u*=x,h*=x,g=u*(u+a*h+2*s)+h*(a*u+h+2*l)+c}else h=o,u=Math.max(0,-(a*h+s)),g=-u*u+h*(h+2*l)+c;else h=-o,u=Math.max(0,-(a*h+s)),g=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-a*o+s)),h=u>0?-o:Math.min(Math.max(-o,-l),o),g=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-o,-l),o),g=h*(h+2*l)+c):(u=Math.max(0,-(a*o+s)),h=u>0?o:Math.min(Math.max(-o,-l),o),g=-u*u+h*(h+2*l)+c);else h=a>0?-o:o,u=Math.max(0,-(a*h+s)),g=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ys).addScaledVector(Ta,h),g}intersectSphere(e,t){rn.subVectors(e.center,this.origin);let n=rn.dot(this.direction),r=rn.dot(rn)-n*n,o=e.radius*e.radius;if(r>o)return null;let a=Math.sqrt(o-r),s=n-a,l=n+a;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,o,a,s,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(o=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(o=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||o>r||((o>n||isNaN(n))&&(n=o),(a<r||isNaN(r))&&(r=a),u>=0?(s=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(s=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||s>r)||((s>n||n!==n)&&(n=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rn)!==null}intersectTriangle(e,t,n,r,o){As.subVectors(t,e),ba.subVectors(n,e),Rs.crossVectors(As,ba);let a=this.direction.dot(Rs),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Mn.subVectors(this.origin,e);let l=s*this.direction.dot(ba.crossVectors(Mn,ba));if(l<0)return null;let c=s*this.direction.dot(As.cross(Mn));if(c<0||l+c>a)return null;let d=-s*Mn.dot(Rs);return d<0?null:this.at(d/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var gc=new je,_c=new ji,qt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,o=r[0],a=r[4],s=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(s,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(s,g));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var qh=0,xc=new G,Sr=new ji,on=new je,Aa=new G,Co=new G,Yh=new G,jh=new ji,vc=new G(1,0,0),Mc=new G(0,1,0),Sc=new G(0,0,1),Ec={type:"added"},Kh={type:"removed"},Er={type:"childadded",child:null},ws={type:"childremoved",child:null},ot=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new qt,n=new ji,r=new G(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Oe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Co,Aa,this.up):on.lookAt(Aa,Co,this.up),this.quaternion.setFromRotationMatrix(on),r&&(on.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(on),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kh),ws.child=e,this.dispatchEvent(ws),ws.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,Yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(s=>({...s})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));r.material=s}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];r.animations.push(o(e.animations,l))}}if(t){let s=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),g=a(e.animations),m=a(e.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(s){let l=[];for(let c in s){let d=s[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ot.DEFAULT_UP=new G(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new G,an=new G,Cs=new G,sn=new G,Tr=new G,br=new G,Tc=new G,Ps=new G,Ds=new G,Ls=new G,Us=new rt,Is=new rt,Fs=new rt,Sn=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ni.subVectors(e,t),r.cross(Ni);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,n,r,o){Ni.subVectors(r,t),an.subVectors(n,t),Cs.subVectors(e,t);let a=Ni.dot(Ni),s=Ni.dot(an),l=Ni.dot(Cs),c=an.dot(an),d=an.dot(Cs),u=a*c-s*s;if(u===0)return o.set(0,0,0),null;let h=1/u,g=(c*l-s*d)*h,m=(a*d-s*l)*h;return o.set(1-g-m,m,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(e,t,n,r,o,a,s,l){return this.getBarycoord(e,t,n,r,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,sn.x),l.addScaledVector(a,sn.y),l.addScaledVector(s,sn.z),l)}static getInterpolatedAttribute(e,t,n,r,o,a){return Us.setScalar(0),Is.setScalar(0),Fs.setScalar(0),Us.fromBufferAttribute(e,t),Is.fromBufferAttribute(e,n),Fs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Us,o.x),a.addScaledVector(Is,o.y),a.addScaledVector(Fs,o.z),a}static isFrontFacing(e,t,n,r){return Ni.subVectors(n,t),an.subVectors(e,t),Ni.cross(an).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Ni.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,o=this.c,a,s;Tr.subVectors(r,n),br.subVectors(o,n),Ps.subVectors(e,n);let l=Tr.dot(Ps),c=br.dot(Ps);if(l<=0&&c<=0)return t.copy(n);Ds.subVectors(e,r);let d=Tr.dot(Ds),u=br.dot(Ds);if(d>=0&&u<=d)return t.copy(r);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(Tr,a);Ls.subVectors(e,o);let g=Tr.dot(Ls),m=br.dot(Ls);if(m>=0&&g<=m)return t.copy(o);let x=g*c-l*m;if(x<=0&&c>=0&&m<=0)return s=c/(c-m),t.copy(n).addScaledVector(br,s);let p=d*m-g*u;if(p<=0&&u-d>=0&&g-m>=0)return Tc.subVectors(o,r),s=(u-d)/(u-d+(g-m)),t.copy(r).addScaledVector(Tc,s);let f=1/(p+x+h);return a=x*f,s=h*f,t.copy(n).addScaledVector(Tr,a).addScaledVector(br,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function Ns(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ye.workingColorSpace){if(e=xl(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=Ns(a,o,e+1/3),this.g=Ns(a,o,e),this.b=Ns(a,o,e-1/3)}return Ye.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Ye.workingToColorSpace(Yt.copy(this),e),Math.round(Mt(Yt.r*255,0,255))*65536+Math.round(Mt(Yt.g*255,0,255))*256+Math.round(Mt(Yt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,r=Yt.g,o=Yt.b,a=Math.max(n,r,o),s=Math.min(n,r,o),l,c,d=(s+a)/2;if(s===a)l=0,c=0;else{let u=a-s;switch(c=d<=.5?u/(a+s):u/(2-a-s),a){case n:l=(r-o)/u+(r<o?6:0);break;case r:l=(o-n)/u+2;break;case o:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Et){Ye.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,r=Yt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(En),this.setHSL(En.h+e,En.s+t,En.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(En),e.getHSL(Ra);let n=Yo(En.h,Ra.h,t),r=Yo(En.s,Ra.s,t),o=Yo(En.l,Ra.l,t);return this.setHSL(n,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*r,this.g=o[1]*t+o[4]*n+o[7]*r,this.b=o[2]*t+o[5]*n+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new be;be.NAMES=bc;var Zh=0,yi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Ki,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=jr,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=dn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ms,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bn,this.stencilZFail=Bn,this.stencilZPass=Bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ms&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let a=[];for(let s in o){let l=o[s];delete l.metadata,a.push(l)}return a}if(t){let o=r(e.textures),a=r(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ln=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new G,wa=new ze,Jh=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gs,this.updateRanges=[],this.gpuType=Ht,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ir(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,o){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),r=$t(r,this.array),o=$t(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gs&&(e.usage=this.usage),e}};var yr=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ar=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ai=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var $h=0,Ri=new je,Os=new ot,Rr=new G,gi=new bi,Po=new bi,Vt=new G,kt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ga(e)?Ar:yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Oe().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return Os.lookAt(e),Os.updateMatrix(),this.applyMatrix4(Os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,o=e.length;r<o;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ai(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let o=t[n];gi.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];Po.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(gi.min,Po.min),gi.expandByPoint(Vt),Vt.addVectors(gi.max,Po.max),gi.expandByPoint(Vt)):(gi.expandByPoint(Po.min),gi.expandByPoint(Po.max))}gi.getCenter(n);let r=0;for(let o=0,a=e.count;o<a;o++)Vt.fromBufferAttribute(e,o),r=Math.max(r,n.distanceToSquared(Vt));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],l=this.morphTargetsRelative;for(let c=0,d=s.count;c<d;c++)Vt.fromBufferAttribute(s,c),l&&(Rr.fromBufferAttribute(e,c),Vt.add(Rr)),r=Math.max(r,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),s=[],l=[];for(let U=0;U<n.count;U++)s[U]=new G,l[U]=new G;let c=new G,d=new G,u=new G,h=new ze,g=new ze,m=new ze,x=new G,p=new G;function f(U,v,_){c.fromBufferAttribute(n,U),d.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),h.fromBufferAttribute(o,U),g.fromBufferAttribute(o,v),m.fromBufferAttribute(o,_),d.sub(c),u.sub(c),g.sub(h),m.sub(h);let R=1/(g.x*m.y-m.x*g.y);isFinite(R)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(u,-g.y).multiplyScalar(R),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(R),s[U].add(x),s[v].add(x),s[_].add(x),l[U].add(p),l[v].add(p),l[_].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,v=b.length;U<v;++U){let _=b[U],R=_.start,y=_.count;for(let P=R,F=R+y;P<F;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new G,S=new G,w=new G,A=new G;function L(U){w.fromBufferAttribute(r,U),A.copy(w);let v=s[U];M.copy(v),M.sub(w.multiplyScalar(w.dot(v))).normalize(),S.crossVectors(A,v);let R=S.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,R)}for(let U=0,v=b.length;U<v;++U){let _=b[U],R=_.start,y=_.count;for(let P=R,F=R+y;P<F;P+=3)L(e.getX(P+0)),L(e.getX(P+1)),L(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let r=new G,o=new G,a=new G,s=new G,l=new G,c=new G,d=new G,u=new G;if(e)for(let h=0,g=e.count;h<g;h+=3){let m=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),d.subVectors(a,o),u.subVectors(r,o),d.cross(u),s.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),s.add(d),l.add(d),c.add(d),n.setXYZ(m,s.x,s.y,s.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)r.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,o),u.subVectors(r,o),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(s,l){let c=s.array,d=s.itemSize,u=s.normalized,h=new c.constructor(l.length*d),g=0,m=0;for(let x=0,p=l.length;x<p;x++){s.isInterleavedBufferAttribute?g=l[x]*s.data.stride+s.offset:g=l[x]*d;for(let f=0;f<d;f++)h[m++]=c[g++]}return new bt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let s in r){let l=r[s],c=e(l,n);t.setAttribute(s,c)}let o=this.morphAttributes;for(let s in o){let l=[],c=o[s];for(let d=0,u=c.length;d<u;d++){let h=c[d],g=e(h,n);l.push(g)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,l=a.length;s<l;s++){let c=a[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let g=c[u];d.push(g.toJSON(e.data))}d.length>0&&(r[l]=d,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let o=e.morphAttributes;for(let c in o){let d=[],u=o[c];for(let h=0,g=u.length;h<g;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new je,kn=new ya,Ca=new Xt,Ac=new G,Pa=new G,Da=new G,La=new G,Bs=new G,Ua=new G,Rc=new G,Ia=new G,gt=class extends ot{constructor(e=new kt,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let s=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(o&&s){Ua.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let d=s[l],u=o[l];d!==0&&(Bs.fromBufferAttribute(u,e),a?Ua.addScaledVector(Bs,d):Ua.addScaledVector(Bs.sub(t),d))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(o),kn.copy(e.ray).recast(e.near),!(Ca.containsPoint(kn.origin)===!1&&(kn.intersectSphere(Ca,Ac)===null||kn.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(yc.copy(o).invert(),kn.copy(e.ray).applyMatrix4(yc),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kn)))}_computeIntersections(e,t,n){let r,o=this.geometry,a=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,h=o.groups,g=o.drawRange;if(s!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],f=a[p.materialIndex],b=Math.max(p.start,g.start),M=Math.min(s.count,Math.min(p.start+p.count,g.start+g.count));for(let S=b,w=M;S<w;S+=3){let A=s.getX(S),L=s.getX(S+1),U=s.getX(S+2);r=Fa(this,f,e,n,c,d,u,A,L,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,g.start),x=Math.min(s.count,g.start+g.count);for(let p=m,f=x;p<f;p+=3){let b=s.getX(p),M=s.getX(p+1),S=s.getX(p+2);r=Fa(this,a,e,n,c,d,u,b,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let p=h[m],f=a[p.materialIndex],b=Math.max(p.start,g.start),M=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let S=b,w=M;S<w;S+=3){let A=S,L=S+1,U=S+2;r=Fa(this,f,e,n,c,d,u,A,L,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let p=m,f=x;p<f;p+=3){let b=p,M=p+1,S=p+2;r=Fa(this,a,e,n,c,d,u,b,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Qh(i,e,t,n,r,o,a,s){let l;if(e.side===St?l=n.intersectTriangle(a,o,r,!0,s):l=n.intersectTriangle(r,o,a,e.side===pi,s),l===null)return null;Ia.copy(s),Ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:i}}function Fa(i,e,t,n,r,o,a,s,l,c){i.getVertexPosition(s,Pa),i.getVertexPosition(l,Da),i.getVertexPosition(c,La);let d=Qh(i,e,t,n,Pa,Da,La,Rc);if(d){let u=new G;Sn.getBarycoord(Rc,Pa,Da,La,u),r&&(d.uv=Sn.getInterpolatedAttribute(r,s,l,c,u,new ze)),o&&(d.uv1=Sn.getInterpolatedAttribute(o,s,l,c,u,new ze)),a&&(d.normal=Sn.getInterpolatedAttribute(a,s,l,c,u,new G),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:s,b:l,c,normal:new G,materialIndex:0};Sn.getNormal(Pa,Da,La,h.normal),d.face=h,d.barycoord=u}return d}var Tn=class i extends kt{constructor(e=1,t=1,n=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:o,depthSegments:a};let s=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,g=0;m("z","y","x",-1,-1,n,t,e,a,o,0),m("z","y","x",1,-1,n,t,-e,a,o,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,o,4),m("x","y","z",-1,-1,e,t,-n,r,o,5),this.setIndex(l),this.setAttribute("position",new Ai(c,3)),this.setAttribute("normal",new Ai(d,3)),this.setAttribute("uv",new Ai(u,2));function m(x,p,f,b,M,S,w,A,L,U,v){let _=S/L,R=w/U,y=S/2,P=w/2,F=A/2,O=L+1,V=U+1,j=0,H=0,ee=new G;for(let Q=0;Q<V;Q++){let me=Q*R-P;for(let Ee=0;Ee<O;Ee++){let W=Ee*_-y;ee[x]=W*b,ee[p]=me*M,ee[f]=F,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[p]=0,ee[f]=A>0?1:-1,d.push(ee.x,ee.y,ee.z),u.push(Ee/L),u.push(1-Q/U),j+=1}}for(let Q=0;Q<U;Q++)for(let me=0;me<L;me++){let Ee=h+me+O*Q,W=h+me+O*(Q+1),ce=h+(me+1)+O*(Q+1),te=h+(me+1)+O*Q;l.push(Ee,W,te),l.push(W,ce,te),H+=6}s.addGroup(g,H,v),g+=H,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=cn(i[t]);for(let r in n)e[r]=n[r]}return e}function wc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Na(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Cc={clone:cn,merge:jt};var Pc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Dc=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var ei=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pc,this.fragmentShader=Dc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cn(e.uniforms),this.uniformsGroups=wc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}};var wr=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var bn=new G,Lc=new ze,Uc=new ze,Ut=class extends wr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bn.x,bn.y).multiplyScalar(-e/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bn.x,bn.y).multiplyScalar(-e/bn.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Uc),t.subVectors(Uc,Lc)}setViewOffset(e,t,n,r,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cr=-90,Pr=1,Oa=class extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ut(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let o=new Ut(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new Ut(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let s=new Ut(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let l=new Ut(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,o,a,s,l]=t;for(let c of t)this.remove(c);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,s,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,o),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,s),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,h,g),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}};var Dr=class extends Tt{constructor(e=[],t=Pi,n,r,o,a,s,l,c,d){super(e,t,n,r,o,a,s,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ba=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Dr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Tn(5,5,5),o=new ei({name:"CubemapFromEquirect",uniforms:cn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:Mi});o.uniforms.tEquirect.value=t;let a=new gt(r,o),s=t.minFilter;return t.minFilter===Li&&(t.minFilter=Qt),new Oa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(o)}};var Kt=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ep={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,o=null,a=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),g=.02,m=.005;c.inputState.pinching&&h>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Do=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}};var Lo=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ga=class extends Tt{constructor(e=null,t=1,n=1,r,o,a,s,l,c=It,d=It,u,h){super(null,a,s,l,c,d,r,o,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class extends bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ur=new je,Ic=new je,Va=[],Fc=new bi,tp=new je,Uo=new gt,Io=new Xt,zn=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Fc.copy(e.boundingBox).applyMatrix4(Ur),this.boundingBox.union(Fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ur),Io.copy(e.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,a=e*o+1;for(let s=0;s<n.length;s++)n[s]=r[a+s]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ur),Ic.multiplyMatrices(n,Ur),Uo.matrixWorld=Ic,Uo.raycast(e,Va);for(let a=0,s=Va.length;a<s;a++){let l=Va[a];l.instanceId=o,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ga(new Float32Array(r*this.count),r,this.count,ar,Ht));let o=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let s=this.geometry.morphTargetsRelative?1:1-a,l=r*e;o[l]=s,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Gs=new G,ip=new G,np=new Oe,Oi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gs.subVectors(n,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gs),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||np.getNormalMatrix(e),r=this.coplanarPoint(Gs).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var Wn=new Xt,rp=new ze(.5,.5),Ha=new G,_i=class{constructor(e=new Oi,t=new Oi,n=new Oi,r=new Oi,o=new Oi,a=new Oi){this.planes=[e,t,n,r,o,a]}set(e,t,n,r,o,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(r),s[4].copy(o),s[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi,n=!1){let r=this.planes,o=e.elements,a=o[0],s=o[1],l=o[2],c=o[3],d=o[4],u=o[5],h=o[6],g=o[7],m=o[8],x=o[9],p=o[10],f=o[11],b=o[12],M=o[13],S=o[14],w=o[15];if(r[0].setComponents(c-a,g-d,f-m,w-b).normalize(),r[1].setComponents(c+a,g+d,f+m,w+b).normalize(),r[2].setComponents(c+s,g+u,f+x,w+M).normalize(),r[3].setComponents(c-s,g-u,f-x,w-M).normalize(),n)r[4].setComponents(l,h,p,S).normalize(),r[5].setComponents(c-l,g-h,f-p,w-S).normalize();else if(r[4].setComponents(c-l,g-h,f-p,w-S).normalize(),t===Wi)r[5].setComponents(c+l,g+h,f+p,w+S).normalize();else if(t===ha)r[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(e){Wn.center.set(0,0,0);let t=rp.distanceTo(e.center);return Wn.radius=.7071067811865476+t,Wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ha.x=r.normal.x>0?e.max.x:e.min.x,Ha.y=r.normal.y>0?e.max.y:e.min.y,Ha.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xn=class extends Tt{constructor(e,t,n,r,o,a,s,l,c){super(e,t,n,r,o,a,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ir=class extends Tt{constructor(e,t,n=mi,r,o,a,s=It,l=It,c,d=Qi,u=1){if(d!==Qi&&d!==en)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,o,a,s,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Fr=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nr=class i extends kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let o=e/2,a=t/2,s=Math.floor(n),l=Math.floor(r),c=s+1,d=l+1,u=e/s,h=t/l,g=[],m=[],x=[],p=[];for(let f=0;f<d;f++){let b=f*h-a;for(let M=0;M<c;M++){let S=M*u-o;m.push(S,-b,0),x.push(0,0,1),p.push(M/s),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<s;b++){let M=b+c*f,S=b+c*(f+1),w=b+1+c*(f+1),A=b+1+c*f;g.push(M,S,A),g.push(S,w,A)}this.setIndex(g),this.setAttribute("position",new Ai(m,3)),this.setAttribute("normal",new Ai(x,3)),this.setAttribute("uv",new Ai(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fo=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ka=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var za=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Or=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var No=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};var Vs=new je,Nc=new G,Oc=new G,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Bt,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nc),Oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oc),t.updateMatrixWorld(),Vs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vs,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Br=class extends wr{constructor(e=-1,t=1,n=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-e,a=n+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,s-=d*this.view.offsetY,l=s-d*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xa=class extends Wa{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Oo=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Xa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qa=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};function Hs(i,e,t,n){let r=op(n);switch(t){case la:return i*e;case ar:return i*e/r.components*r.byteLength;case sr:return i*e/r.components*r.byteLength;case fa:return i*e*2/r.components*r.byteLength;case lr:return i*e*2/r.components*r.byteLength;case ca:return i*e*3/r.components*r.byteLength;case Gt:return i*e*4/r.components*r.byteLength;case cr:return i*e*4/r.components*r.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qr:case to:return Math.max(i,16)*Math.max(e,8)/4;case $r:case eo:return Math.max(i,8)*Math.max(e,8)/2;case io:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mo:case So:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case To:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function op(i){switch(i){case Bt:case ra:return{byteLength:1,components:1};case Ji:case oa:case zi:return{byteLength:2,components:1};case rr:case or:return{byteLength:2,components:4};case mi:case nr:case Ht:return{byteLength:4,components:1};case aa:case sa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ya(){let i=null,e=!1,t=null,n=null;function r(o,a){t(o,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Bc(i){let e=new WeakMap;function t(s,l){let c=s.array,d=s.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),s.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:u}}function n(s,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,s),u.length===0)i.bufferSubData(c,0,d);else{u.sort((g,m)=>g.start-m.start);let h=0;for(let g=1;g<u.length;g++){let m=u[h],x=u[g];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,u[h]=x)}u.length=h+1;for(let g=0,m=u.length;g<m;g++){let x=u[g];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(i.deleteBuffer(l.buffer),e.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let d=e.get(s);(!d||d.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,s,l),c.version=s.version}}return{get:r,remove:o,update:a}}var Gc=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Vc=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (\u03B1\u03C4)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids \u03B1\u03C4 == 0. Could also do \u03B1\u03C4 =1-\u03B1\u03C4
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var Hc=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var kc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var zc=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Wc=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Xc=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );

	#endif

#endif
`;var qc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Yc=`
#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif

	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {

		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );

	}

	float getIndirectIndex( const in int i ) {

		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );

	}

#endif

#ifdef USE_BATCHING_COLOR

	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {

		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;

	}

#endif
`;var jc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Kc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Zc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Jc=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( specularColor, 1.0, dotVH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var $c=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;

		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;

	}

	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var Qc=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var ef=`
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

	#ifdef ALPHA_TO_COVERAGE

		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			if ( clipOpacity == 0.0 ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			float unionClipOpacity = 1.0;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );

			}
			#pragma unroll_loop_end

			clipOpacity *= 1.0 - unionClipOpacity;

		#endif

		diffuseColor.a *= clipOpacity;

		if ( diffuseColor.a == 0.0 ) discard;

	#else

		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {

			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;

		}
		#pragma unroll_loop_end

		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES

			bool clipped = true;

			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {

				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;

			}
			#pragma unroll_loop_end

			if ( clipped ) discard;

		#endif

	#endif

#endif
`;var tf=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var nf=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var rf=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var of=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var af=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var sf=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var lf=`
#if defined( USE_COLOR_ALPHA )

	vColor = vec4( 1.0 );

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	vColor = vec3( 1.0 );

#endif

#ifdef USE_COLOR

	vColor *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.xyz *= instanceColor.xyz;

#endif

#ifdef USE_BATCHING_COLOR

	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );

	vColor.xyz *= batchingColor.xyz;

#endif
`;var cf=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {

	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );

	return fract( sin( sn ) * c );

}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif

struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};

struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};

#ifdef USE_ALPHAHASH

	varying vec3 vPosition;

#endif

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {

	// dir can be either a direction vector or a normal vector
	// upper-left 3x3 of matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );

}

mat3 transposeMat3( const in mat3 m ) {

	mat3 tmp;

	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );

	return tmp;

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var ff=`
#ifdef ENVMAP_TYPE_CUBE_UV

	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0

	// These shader functions convert between the UV coordinates of a single face of
	// a cubemap, the 0-5 integer index of a cube face, and the direction vector for
	// sampling a textureCube (not generally normalized ).

	float getFace( vec3 direction ) {

		vec3 absDirection = abs( direction );

		float face = - 1.0;

		if ( absDirection.x > absDirection.z ) {

			if ( absDirection.x > absDirection.y )

				face = direction.x > 0.0 ? 0.0 : 3.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		} else {

			if ( absDirection.z > absDirection.y )

				face = direction.z > 0.0 ? 2.0 : 5.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		}

		return face;

	}

	// RH coordinate system; PMREM face-indexing convention
	vec2 getUV( vec3 direction, float face ) {

		vec2 uv;

		if ( face == 0.0 ) {

			uv = vec2( direction.z, direction.y ) / abs( direction.x ); // pos x

		} else if ( face == 1.0 ) {

			uv = vec2( - direction.x, - direction.z ) / abs( direction.y ); // pos y

		} else if ( face == 2.0 ) {

			uv = vec2( - direction.x, direction.y ) / abs( direction.z ); // pos z

		} else if ( face == 3.0 ) {

			uv = vec2( - direction.z, direction.y ) / abs( direction.x ); // neg x

		} else if ( face == 4.0 ) {

			uv = vec2( - direction.x, direction.z ) / abs( direction.y ); // neg y

		} else {

			uv = vec2( direction.x, direction.y ) / abs( direction.z ); // neg z

		}

		return 0.5 * ( uv + 1.0 );

	}

	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {

		float face = getFace( direction );

		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );

		mipInt = max( mipInt, cubeUV_minMipLevel );

		float faceSize = exp2( mipInt );

		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0; // #25071

		if ( face > 2.0 ) {

			uv.y += faceSize;

			face -= 3.0;

		}

		uv.x += face * faceSize;

		uv.x += filterInt * 3.0 * cubeUV_minTileSize;

		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );

		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;

		#ifdef texture2DGradEXT

			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb; // disable anisotropic filtering

		#else

			return texture2D( envMap, uv ).rgb;

		#endif

	}

	// These defines must match with PMREMGenerator

	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0

	float roughnessToMip( float roughness ) {

		float mip = 0.0;

		if ( roughness >= cubeUV_r1 ) {

			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;

		} else if ( roughness >= cubeUV_r4 ) {

			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;

		} else if ( roughness >= cubeUV_r5 ) {

			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;

		} else if ( roughness >= cubeUV_r6 ) {

			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;

		} else {

			mip = - 2.0 * log2( 1.16 * roughness ); // 1.16 = 1.79^0.25
		}

		return mip;

	}

	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {

		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );

		float mipF = fract( mip );

		float mipInt = floor( mip );

		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );

		if ( mipF == 0.0 ) {

			return vec4( color0, 1.0 );

		} else {

			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );

			return vec4( mix( color0, color1, mipF ), 1.0 );

		}

	}

#endif
`;var df=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = im * transformedTangent;

	#endif

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;

	#ifdef FLIP_SIDED

		transformedTangent = - transformedTangent;

	#endif

#endif
`;var uf=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var hf=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var pf=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var mf=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var gf=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var _f=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var xf=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );

	#else

		vec4 envColor = vec4( 0.0 );

	#endif

	#ifdef ENVMAP_BLENDING_MULTIPLY

		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_MIX )

		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_ADD )

		outgoingLight += envColor.xyz * specularStrength * reflectivity;

	#endif

#endif
`;var vf=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`;var Mf=`
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`;var Sf=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var Ef=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`;var Tf=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var bf=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var yf=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Af=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var Rf=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( texture2D( gradientMap, coord ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var wf=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Cf=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var Pf=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var Df=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

#if defined( USE_LIGHT_PROBES )

	uniform vec3 lightProbe[ 9 ];

#endif

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometryPosition;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif
`;var Lf=`
#ifdef USE_ENVMAP

	vec3 getIBLIrradiance( const in vec3 normal ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );

			return PI * envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

		#ifdef ENVMAP_TYPE_CUBE_UV

			vec3 reflectVec = reflect( - viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );

			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );

			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );

			return envMapColor.rgb * envMapIntensity;

		#else

			return vec3( 0.0 );

		#endif

	}

	#ifdef USE_ANISOTROPY

		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {

			#ifdef ENVMAP_TYPE_CUBE_UV

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );

				return getIBLRadiance( viewDir, bentNormal, roughness );

			#else

				return vec3( 0.0 );

			#endif

		}

	#endif

#endif
`;var Uf=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var If=`
varying vec3 vViewPosition;

struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var Ff=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Nf=`
varying vec3 vViewPosition;

struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var Of=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

material.roughness = max( roughnessFactor, 0.0525 );// 0.0525 corresponds to the base mip of a 256 cubemap.
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );

#ifdef IOR

	material.ior = ior;

	#ifdef USE_SPECULAR

		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;

		#ifdef USE_SPECULAR_COLORMAP

			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;

		#endif

		#ifdef USE_SPECULAR_INTENSITYMAP

			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;

		#endif

		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );

	#else

		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;

	#endif

	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;

#endif

#ifdef USE_CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_DISPERSION

	material.dispersion = dispersion;

#endif

#ifdef USE_IRIDESCENCE

	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;

	#ifdef USE_IRIDESCENCEMAP

		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;

	#endif

	#ifdef USE_IRIDESCENCE_THICKNESSMAP

		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;

	#else

		material.iridescenceThickness = iridescenceThicknessMaximum;

	#endif

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheenColor;

	#ifdef USE_SHEEN_COLORMAP

		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;

	#endif

	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );

	#ifdef USE_SHEEN_ROUGHNESSMAP

		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;

	#endif

#endif

#ifdef USE_ANISOTROPY

	#ifdef USE_ANISOTROPYMAP

		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;

	#else

		vec2 anisotropyV = anisotropyVector;

	#endif

	material.anisotropy = length( anisotropyV );

	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var Bf=`

struct PhysicalMaterial {

	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;

	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif

	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif

	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif

	#ifdef IOR
		float ior;
	#endif

	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif

	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif

};

// temporary
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );

vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );

    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );

	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney\u2019s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
#ifdef USE_ANISOTROPY

	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {

		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );

		return saturate(v);

	}

	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {

		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;

		return RECIPROCAL_PI * a2 * pow2 ( w2 );

	}

#endif

#ifdef USE_CLEARCOAT

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;

		float alpha = pow2( roughness ); // UE4's roughness

		vec3 halfDir = normalize( lightDir + viewDir );

		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );

		vec3 F = F_Schlick( f0, f90, dotVH );

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

		return F * ( V * D );

	}

#endif

vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {

	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );

	vec3 F = F_Schlick( f0, f90, dotVH );

	#ifdef USE_IRIDESCENCE

		F = mix( F, material.iridescenceFresnel, material.iridescence );

	#endif

	#ifdef USE_ANISOTROPY

		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );

		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );

		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );

	#else

		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );

		float D = D_GGX( alpha, dotNH );

	#endif

	return F * ( V * D );

}

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );

}

vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {

	vec3 halfDir = normalize( lightDir + viewDir );

	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );

	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );

	return sheenColor * ( D * V );

}

#endif

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF". The analysis can be found
// in the Sheen section of https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	float r2 = roughness * roughness;

	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;

	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;

	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );

	return saturate( DG * RECIPROCAL_PI );

}

// Analytical approximation of the DFG LUT, one half of the
// split-sum approximation used in indirect specular lighting.
// via 'environmentBRDF' from "Physically Based Shading on Mobile"
// https://www.unrealengine.com/blog/physically-based-shading-on-mobile
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );

	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );

	vec4 r = roughness * c0 + c1;

	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;

	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;

	return fab;

}

vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	return specularColor * fab.x + specularF90 * fab.y;

}

// Fdez-Ag\xFCera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif

	vec2 fab = DFGApprox( normal, viewDir, roughness );

	#ifdef USE_IRIDESCENCE

		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );

	#else

		vec3 Fr = specularColor;

	#endif

	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;

	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;

		vec2 uv = LTC_Uv( normal, viewDir, roughness );

		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );

		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifdef USE_CLEARCOAT

		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = dotNLcc * directLight.color;

		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

	#endif

	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef USE_CLEARCOAT

		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );

	#endif

	#ifdef USE_SHEEN

		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );

	#endif

	// Both indirect specular and indirect diffuse light accumulate here

	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );

	#else

		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );

	#endif

	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );

	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;

	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`;var Gf=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometryViewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;var Vf=`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )

		iblIrradiance += getIBLIrradiance( geometryNormal );

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	#ifdef USE_ANISOTROPY

		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );

	#else

		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );

	#endif

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;var Hf=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var kf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var zf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Wf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Xf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var qf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Yf=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var jf=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	#if defined( USE_POINTS_UV )

		vec2 uv = vUv;

	#else

		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

	#endif

#endif

#ifdef USE_MAP

	diffuseColor *= texture2D( map, uv );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`;var Kf=`
#if defined( USE_POINTS_UV )

	varying vec2 vUv;

#else

	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

		uniform mat3 uvTransform;

	#endif

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Zf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Jf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var $f=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Qf=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	vColor *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		#if defined( USE_COLOR_ALPHA )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];

		#elif defined( USE_COLOR )

			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];

		#endif

	}

#endif
`;var ed=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var td=`
#ifdef USE_MORPHTARGETS

	#ifndef USE_INSTANCING_MORPH

		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	#endif

	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;

	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {

		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;

		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );

	}

#endif
`;var id=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var nd=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var rd=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( USE_NORMALMAP_TANGENTSPACE )

	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;

	normal = normalize( tbn * mapN );

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`;var od=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var ad=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var sd=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var ld=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var cd=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var fd=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var dd=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var ud=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var hd=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var pd=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;

const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );

const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );

vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}

vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}

vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}

float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}

float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}

vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}

vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps orthographic depth in [ 0, 1 ] to viewZ
	return depth * ( near - far ) - near;
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	// maps perspective depth in [ 0, 1 ] to viewZ
	return ( near * far ) / ( ( far - near ) * depth - far );
}
`;var md=`
#ifdef PREMULTIPLIED_ALPHA

	// Get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var gd=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var _d=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var xd=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var vd=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Md=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Sd=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			return step( depth, compare );

		#else

			return step( compare, depth );

		#endif

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			float hard_shadow = step( distribution.x, compare );

		#else

			float hard_shadow = step( compare, distribution.x );

		#endif

		if ( hard_shadow != 1.0 ) {

			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			// dp = normalized distance from light to fragment position
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
			dp += shadowBias;

			// bd3D = base direction 3D
			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );

			#else // no percentage-closer filtering

				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

			#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif
`;var Ed=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var Td=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;

#endif

#if defined( USE_SHADOWMAP )

	#if NUM_DIR_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;

		}
		#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

#if NUM_SPOT_LIGHT_COORDS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {

		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

#endif


`;var bd=`
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var yd=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Ad=`
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	uniform highp sampler2D boneTexture;

	mat4 getBoneMatrix( const in float i ) {

		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );

		return mat4( v1, v2, v3, v4 );

	}

#endif
`;var Rd=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var wd=`
#ifdef USE_SKINNING

	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;

	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;

	#ifdef USE_TANGENT

		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#endif

#endif
`;var Cd=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var Pd=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Dd=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Ld=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
vec3 agxDefaultContrastApprox( vec3 x ) {

	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;

	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;

}

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

vec3 NeutralToneMapping( vec3 color ) {

	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;

	color *= toneMappingExposure;

	float x = min( color.r, min( color.g, color.b ) );

	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;

	color -= offset;

	float peak = max( color.r, max( color.g, color.b ) );

	if ( peak < StartCompression ) return color;

	float d = 1. - StartCompression;

	float newPeak = 1. - d * d / ( peak + d - StartCompression );

	color *= newPeak / peak;

	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );

	return mix( color, vec3( newPeak ), g );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Ud=`
#ifdef USE_TRANSMISSION

	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;

	#endif

	#ifdef USE_THICKNESSMAP

		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;

	#endif

	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );

	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );

	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );

	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );

#endif
`;var Id=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;

	#ifdef USE_TRANSMISSIONMAP

		uniform sampler2D transmissionMap;

	#endif

	#ifdef USE_THICKNESSMAP

		uniform sampler2D thicknessMap;

	#endif

	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;

	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;

	varying vec3 vWorldPosition;

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

	float w0( float a ) {

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );

	}

	float w1( float a ) {

		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );

	}

	float w2( float a ){

		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );

	}

	float w3( float a ) {

		return ( 1.0 / 6.0 ) * ( a * a * a );

	}

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
	float h0( float a ) {

		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );

	}

	float h1( float a ) {

		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );

	}

	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {

		uv = uv * texelSize.zw + 0.5;

		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );

		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );

		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;

		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );

	}

	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {

		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );

	}

	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +\u221E, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

		}

	}

	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {

		vec4 transmittedLight;
		vec3 transmittance;

		#ifdef USE_DISPERSION

			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );

			for ( int i = 0; i < 3; i ++ ) {

				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var Fd=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	varying vec2 vNormalMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_SPECULARMAP

	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var Nd=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`;var Od=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	vUv = vec3( uv, 1 ).xy;

#endif
#ifdef USE_MAP

	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ALPHAMAP

	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_LIGHTMAP

	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_AOMAP

	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_BUMPMAP

	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_NORMALMAP

	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_EMISSIVEMAP

	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_METALNESSMAP

	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ROUGHNESSMAP

	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_ANISOTROPYMAP

	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOATMAP

	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULARMAP

	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;

#endif
#ifdef USE_THICKNESSMAP

	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;

#endif
`;var Bd=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var Gd=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Vd=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Hd=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,kd=`

#ifdef ENVMAP_TYPE_CUBE

	uniform samplerCube envMap;

#elif defined( ENVMAP_TYPE_CUBE_UV )

	uniform sampler2D envMap;

#endif

uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;

varying vec3 vWorldDirection;

#include <cube_uv_reflection_fragment>

void main() {

	#ifdef ENVMAP_TYPE_CUBE

		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );

	#elif defined( ENVMAP_TYPE_CUBE_UV )

		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );

	#else

		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var zd=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Wd=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Xd=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vHighPrecisionZW = gl_Position.zw;

}
`,qd=`
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var Yd=`
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <batching_vertex>
	#include <skinbase_vertex>

	#include <morphinstance_vertex>

	#ifdef USE_DISPLACEMENTMAP

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>

	vWorldPosition = worldPosition.xyz;

}
`,jd=`
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>

void main () {

	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = packDepthToRGBA( dist );

}
`;var Kd=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Zd=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Jd=`
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,$d=`
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var Qd=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )

		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`,eu=`
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var tu=`
#define LAMBERT

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,iu=`
#define LAMBERT

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var nu=`
#define MATCAP

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`,ru=`
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var ou=`
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	vViewPosition = - mvPosition.xyz;

#endif

}
`,au=`
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )

	varying vec3 vViewPosition;

#endif

#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );

	#ifdef OPAQUE

		gl_FragColor.a = 1.0;

	#endif

}
`;var su=`
#define PHONG

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,lu=`
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var cu=`
#define STANDARD

varying vec3 vViewPosition;

#ifdef USE_TRANSMISSION

	varying vec3 vWorldPosition;

#endif

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

#ifdef USE_TRANSMISSION

	vWorldPosition = worldPosition.xyz;

#endif
}
`,fu=`
#define STANDARD

#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef IOR
	uniform float ior;
#endif

#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;

	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif

	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif

#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_DISPERSION
	uniform float dispersion;
#endif

#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;

	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif

	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif

#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;

	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif

varying vec3 vViewPosition;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;

	#include <transmission_fragment>

	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;

	#ifdef USE_SHEEN

		// Sheen energy compensation approximation calculation can be found at the end of
		// https://drive.google.com/file/d/1T0D1VSyR4AllqIJTQAraEIzjlb5h4FKH/view?usp=sharing
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );

		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;

	#endif

	#ifdef USE_CLEARCOAT

		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );

		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );

		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;

	#endif

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var du=`
#define TOON

varying vec3 vViewPosition;

#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	vViewPosition = - mvPosition.xyz;

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,uu=`
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var hu=`
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_POINTS_UV

	varying vec2 vUv;
	uniform mat3 uvTransform;

#endif

void main() {

	#ifdef USE_POINTS_UV

		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	#endif

	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>

	gl_PointSize = size;

	#ifdef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );

	#endif

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>

}
`,pu=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var mu=`
#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <batching_vertex>

	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,gu=`
uniform vec3 color;
uniform float opacity;

#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	#include <logdepthbuf_fragment>

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var _u=`
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix[ 3 ];

	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );

	#ifndef USE_SIZEATTENUATION

		bool isPerspective = isPerspectiveMatrix( projectionMatrix );

		if ( isPerspective ) scale *= - mvPosition.z;

	#endif

	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;

	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;

	mvPosition.xy += rotatedPosition;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,xu=`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>

	outgoingLight = diffuseColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>

}
`;var He={alphahash_fragment:Gc,alphahash_pars_fragment:Vc,alphamap_fragment:Hc,alphamap_pars_fragment:kc,alphatest_fragment:zc,alphatest_pars_fragment:Wc,aomap_fragment:Xc,aomap_pars_fragment:qc,batching_pars_vertex:Yc,batching_vertex:jc,begin_vertex:Kc,beginnormal_vertex:Zc,bsdfs:Jc,iridescence_fragment:$c,bumpmap_pars_fragment:Qc,clipping_planes_fragment:ef,clipping_planes_pars_fragment:tf,clipping_planes_pars_vertex:nf,clipping_planes_vertex:rf,color_fragment:of,color_pars_fragment:af,color_pars_vertex:sf,color_vertex:lf,common:cf,cube_uv_reflection_fragment:ff,defaultnormal_vertex:df,displacementmap_pars_vertex:uf,displacementmap_vertex:hf,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:_f,envmap_fragment:xf,envmap_common_pars_fragment:vf,envmap_pars_fragment:Mf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Lf,envmap_vertex:Ef,fog_vertex:Tf,fog_pars_vertex:bf,fog_fragment:yf,fog_pars_fragment:Af,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:wf,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Pf,lights_pars_begin:Df,lights_toon_fragment:Uf,lights_toon_pars_fragment:If,lights_phong_fragment:Ff,lights_phong_pars_fragment:Nf,lights_physical_fragment:Of,lights_physical_pars_fragment:Bf,lights_fragment_begin:Gf,lights_fragment_maps:Vf,lights_fragment_end:Hf,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:jf,map_particle_pars_fragment:Kf,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:$f,morphcolor_vertex:Qf,morphnormal_vertex:ed,morphtarget_pars_vertex:td,morphtarget_vertex:id,normal_fragment_begin:nd,normal_fragment_maps:rd,normal_pars_fragment:od,normal_pars_vertex:ad,normal_vertex:sd,normalmap_pars_fragment:ld,clearcoat_normal_fragment_begin:cd,clearcoat_normal_fragment_maps:fd,clearcoat_pars_fragment:dd,iridescence_pars_fragment:ud,opaque_fragment:hd,packing:pd,premultiplied_alpha_fragment:md,project_vertex:gd,dithering_fragment:_d,dithering_pars_fragment:xd,roughnessmap_fragment:vd,roughnessmap_pars_fragment:Md,shadowmap_pars_fragment:Sd,shadowmap_pars_vertex:Ed,shadowmap_vertex:Td,shadowmask_pars_fragment:bd,skinbase_vertex:yd,skinning_pars_vertex:Ad,skinning_vertex:Rd,skinnormal_vertex:wd,specularmap_fragment:Cd,specularmap_pars_fragment:Pd,tonemapping_fragment:Dd,tonemapping_pars_fragment:Ld,transmission_fragment:Ud,transmission_pars_fragment:Id,uv_pars_fragment:Fd,uv_pars_vertex:Nd,uv_vertex:Od,worldpos_vertex:Bd,background_vert:Gd,background_frag:Vd,backgroundCube_vert:Hd,backgroundCube_frag:kd,cube_vert:zd,cube_frag:Wd,depth_vert:Xd,depth_frag:qd,distanceRGBA_vert:Yd,distanceRGBA_frag:jd,equirect_vert:Kd,equirect_frag:Zd,linedashed_vert:Jd,linedashed_frag:$d,meshbasic_vert:Qd,meshbasic_frag:eu,meshlambert_vert:tu,meshlambert_frag:iu,meshmatcap_vert:nu,meshmatcap_frag:ru,meshnormal_vert:ou,meshnormal_frag:au,meshphong_vert:su,meshphong_frag:lu,meshphysical_vert:cu,meshphysical_frag:fu,meshtoon_vert:du,meshtoon_frag:uu,points_vert:hu,points_frag:pu,shadow_vert:mu,shadow_frag:gu,sprite_vert:_u,sprite_frag:xu};var ue={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}};var wi={basic:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:jt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:jt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:jt([ue.points,ue.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:jt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:jt([ue.common,ue.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:jt([ue.sprite,ue.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:jt([ue.common,ue.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:jt([ue.lights,ue.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};wi.physical={uniforms:jt([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var ja={r:0,b:0,g:0},qn=new qt,Tp=new je;function vu(i,e,t,n,r,o,a){let s=new be(0),l=o===!0?0:1,c,d,u=null,h=0,g=null;function m(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?t:e).get(S)),S}function x(M){let S=!1,w=m(M);w===null?f(s,l):w&&w.isColor&&(f(w,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,S){let w=m(S);w&&(w.isCubeTexture||w.mapping===un)?(d===void 0&&(d=new gt(new Tn(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:cn(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),qn.copy(S.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(qn)),d.material.toneMapped=Ye.getTransfer(w.colorSpace)!==$e,(u!==w||h!==w.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,u=w,h=w.version,g=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new gt(new Nr(2,2),new ei({name:"BackgroundMaterial",uniforms:cn(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(w.colorSpace)!==$e,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||h!==w.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,h=w.version,g=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,S){M.getRGB(ja,Na(i)),n.buffers.color.setClear(ja.r,ja.g,ja.b,S,a)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,S=1){s.set(M),l=S,f(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(s,l)},render:x,addToRenderList:p,dispose:b}}function Mu(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),o=r,a=!1;function s(_,R,y,P,F){let O=!1,V=u(P,y,R);o!==V&&(o=V,c(o.object)),O=g(_,P,y,F),O&&m(_,P,y,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,S(_,R,y,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,R,y){let P=y.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let O=F[R.id];O===void 0&&(O={},F[R.id]=O);let V=O[P];return V===void 0&&(V=h(l()),O[P]=V),V}function h(_){let R=[],y=[],P=[];for(let F=0;F<t;F++)R[F]=0,y[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:y,attributeDivisors:P,object:_,attributes:{},index:null}}function g(_,R,y,P){let F=o.attributes,O=R.attributes,V=0,j=y.getAttributes();for(let H in j)if(j[H].location>=0){let Q=F[H],me=O[H];if(me===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(me=_.instanceColor)),Q===void 0||Q.attribute!==me||me&&Q.data!==me.data)return!0;V++}return o.attributesNum!==V||o.index!==P}function m(_,R,y,P){let F={},O=R.attributes,V=0,j=y.getAttributes();for(let H in j)if(j[H].location>=0){let Q=O[H];Q===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));let me={};me.attribute=Q,Q&&Q.data&&(me.data=Q.data),F[H]=me,V++}o.attributes=F,o.attributesNum=V,o.index=P}function x(){let _=o.newAttributes;for(let R=0,y=_.length;R<y;R++)_[R]=0}function p(_){f(_,0)}function f(_,R){let y=o.newAttributes,P=o.enabledAttributes,F=o.attributeDivisors;y[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),F[_]!==R&&(i.vertexAttribDivisor(_,R),F[_]=R)}function b(){let _=o.newAttributes,R=o.enabledAttributes;for(let y=0,P=R.length;y<P;y++)R[y]!==_[y]&&(i.disableVertexAttribArray(y),R[y]=0)}function M(_,R,y,P,F,O,V){V===!0?i.vertexAttribIPointer(_,R,y,F,O):i.vertexAttribPointer(_,R,y,P,F,O)}function S(_,R,y,P){x();let F=P.attributes,O=y.getAttributes(),V=R.defaultAttributeValues;for(let j in O){let H=O[j];if(H.location>=0){let ee=F[j];if(ee===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let Q=ee.normalized,me=ee.itemSize,Ee=e.get(ee);if(Ee===void 0)continue;let W=Ee.buffer,ce=Ee.type,te=Ee.bytesPerElement,z=ce===i.INT||ce===i.UNSIGNED_INT||ee.gpuType===nr;if(ee.isInterleavedBufferAttribute){let Y=ee.data,ie=Y.stride,ge=ee.offset;if(Y.isInstancedInterleavedBuffer){for(let oe=0;oe<H.locationSize;oe++)f(H.location+oe,Y.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<H.locationSize;oe++)p(H.location+oe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let oe=0;oe<H.locationSize;oe++)M(H.location+oe,me/H.locationSize,ce,Q,ie*te,(ge+me/H.locationSize*oe)*te,z)}else{if(ee.isInstancedBufferAttribute){for(let Y=0;Y<H.locationSize;Y++)f(H.location+Y,ee.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Y=0;Y<H.locationSize;Y++)p(H.location+Y);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Y=0;Y<H.locationSize;Y++)M(H.location+Y,me/H.locationSize,ce,Q,me*te,me/H.locationSize*Y*te,z)}}else if(V!==void 0){let Q=V[j];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(H.location,Q);break;case 3:i.vertexAttrib3fv(H.location,Q);break;case 4:i.vertexAttrib4fv(H.location,Q);break;default:i.vertexAttrib1fv(H.location,Q)}}}}b()}function w(){U();for(let _ in n){let R=n[_];for(let y in R){let P=R[y];for(let F in P)d(P[F].object),delete P[F];delete R[y]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let y in R){let P=R[y];for(let F in P)d(P[F].object),delete P[F];delete R[y]}delete n[_.id]}function L(_){for(let R in n){let y=n[R];if(y[_.id]===void 0)continue;let P=y[_.id];for(let F in P)d(P[F].object),delete P[F];delete y[_.id]}}function U(){v(),a=!0,o!==r&&(o=r,c(o.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:U,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function Su(i,e,t){let n;function r(c){n=c}function o(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function s(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let g=0;for(let m=0;m<u;m++)g+=d[m];t.update(g,n,1)}function l(c,d,u,h){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<c.length;m++)a(c[m],d[m],h[m]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=d[x]*h[x];t.update(m,n,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Eu(i,e,t,n){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==Gt&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(L){let U=L===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Bt&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ht&&!U)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:w,maxSamples:A}}function Tu(i){let e=this,t=null,n=0,r=!1,o=!1,a=new Oi,s=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let g=u.length!==0||h||n!==0||r;return r=h,n=u.length,g},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,g){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!r||m===null||m.length===0||o&&!p)o?d(null):c();else{let b=o?0:n,M=b*4,S=f.clippingState||null;l.value=S,S=d(m,h,M,g);for(let w=0;w!==M;++w)S[w]=t[w];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,g,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let f=g+x*4,b=h.matrixWorldInverse;s.getNormalMatrix(b),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,S=g;M!==x;++M,S+=4)a.copy(u[M]).applyMatrix4(b,s),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function bu(i){let e=new WeakMap;function t(a,s){return s===Fn?a.mapping=Pi:s===Kr&&(a.mapping=ki),a}function n(a){if(a&&a.isTexture){let s=a.mapping;if(s===Fn||s===Kr)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ba(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let s=a.target;s.removeEventListener("dispose",r);let l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}var Vr=4,yu=[.125,.215,.35,.446,.526,.582],jn=20,zs=new Br,Au=new be,Ws=null,Xs=0,qs=0,Ys=!1,Yn=(1+Math.sqrt(5))/2,Gr=1/Yn,Ru=[new G(-Yn,Gr,0),new G(Yn,Gr,0),new G(-Gr,0,Yn),new G(Gr,0,Yn),new G(0,Yn,-Gr),new G(0,Yn,Gr),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],bp=new G,Bo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,o={}){let{size:a=256,position:s=bp}=o;Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Ys=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ws,Xs,qs),this._renderer.xr.enabled=Ys,e.scissorTest=!1,Ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),Ys=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:zi,format:Gt,colorSpace:Ui,depthBuffer:!1},r=wu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yp(o)),this._blurMaterial=Ap(o,e,t)}return r}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,zs)}_sceneToCubeUV(e,t,n,r,o){let l=new Ut(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,g=u.toneMapping;u.getClearColor(Au),u.toneMapping=Si,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new ln({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),p=new gt(new Tn,x),f=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,f=!0):(x.color.copy(Au),f=!0);for(let M=0;M<6;M++){let S=M%3;S===0?(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+d[M],o.y,o.z)):S===1?(l.up.set(0,0,c[M]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+d[M],o.z)):(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+d[M]));let w=this._cubeSize;Ka(r,S*w,M>2?w:0,w,w),u.setRenderTarget(r),f&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=g,u.autoClear=h,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Pi||e.mapping===ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let o=r?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;let l=this._cubeSize;Ka(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,zs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let o=1;o<r;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Ru[(r-o-1)%Ru.length];this._blur(e,o-1,o,a,s)}t.autoClear=n}_blur(e,t,n,r,o){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",o),this._halfBlur(a,e,n,n,r,"longitudinal",o)}_halfBlur(e,t,n,r,o,a,s){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new gt(this._lodPlanes[r],c),h=c.uniforms,g=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*jn-1),x=o/m,p=isFinite(o)?1+Math.floor(d*x):jn;p>jn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${jn}`);let f=[],b=0;for(let L=0;L<jn;++L){let U=L/x,v=Math.exp(-U*U/2);f.push(v),L===0?b+=v:L<p&&(b+=2*v)}for(let L=0;L<f.length;L++)f[L]=f[L]/b;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=f,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:M}=this;h.dTheta.value=m,h.mipInt.value=M-n;let S=this._sizeLods[r],w=3*S*(r>M-Vr?r-M+Vr:0),A=4*(this._cubeSize-S);Ka(t,w,A,3*S,2*S),l.setRenderTarget(t),l.render(u,zs)}};function yp(i){let e=[],t=[],n=[],r=i,o=i-Vr+1+yu.length;for(let a=0;a<o;a++){let s=Math.pow(2,r);t.push(s);let l=1/s;a>i-Vr?l=yu[a-i+Vr-1]:a===0&&(l=0),n.push(l);let c=1/(s-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],g=6,m=6,x=3,p=2,f=1,b=new Float32Array(x*m*g),M=new Float32Array(p*m*g),S=new Float32Array(f*m*g);for(let A=0;A<g;A++){let L=A%3*2/3-1,U=A>2?0:-1,v=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];b.set(v,x*m*A),M.set(h,p*m*A);let _=[A,A,A,A,A,A];S.set(_,f*m*A)}let w=new kt;w.setAttribute("position",new bt(b,x)),w.setAttribute("uv",new bt(M,p)),w.setAttribute("faceIndex",new bt(S,f)),e.push(w),r>Vr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wu(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=un,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ka(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ap(i,e,t){let n=new Float32Array(jn),r=new G(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:js(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Cu(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:js(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Pu(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:js(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function js(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Du(i){let e=new WeakMap,t=null;function n(s){if(s&&s.isTexture){let l=s.mapping,c=l===Fn||l===Kr,d=l===Pi||l===ki;if(c||d){let u=e.get(s),h=u!==void 0?u.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==h)return t===null&&(t=new Bo(i)),u=c?t.fromEquirectangular(s,u):t.fromCubemap(s,u),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),u.texture;if(u!==void 0)return u.texture;{let g=s.image;return c&&g&&g.height>0||d&&g&&r(g)?(t===null&&(t=new Bo(i)),u=c?t.fromEquirectangular(s):t.fromCubemap(s),u.texture.pmremVersion=s.pmremVersion,e.set(s,u),s.addEventListener("dispose",o),u.texture):null}}}return s}function r(s){let l=0,c=6;for(let d=0;d<c;d++)s[d]!==void 0&&l++;return l===c}function o(s){let l=s.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Lu(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&gn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Uu(i,e,t,n){let r={},o=new WeakMap;function a(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete r[h.id];let g=o.get(h);g&&(e.remove(g),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function s(u,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER)}function c(u){let h=[],g=u.index,m=u.attributes.position,x=0;if(g!==null){let b=g.array;x=g.version;for(let M=0,S=b.length;M<S;M+=3){let w=b[M+0],A=b[M+1],L=b[M+2];h.push(w,A,A,L,L,w)}}else if(m!==void 0){let b=m.array;x=m.version;for(let M=0,S=b.length/3-1;M<S;M+=3){let w=M+0,A=M+1,L=M+2;h.push(w,A,A,L,L,w)}}else return;let p=new(ga(h)?Ar:yr)(h,1);p.version=x;let f=o.get(u);f&&e.remove(f),o.set(u,p)}function d(u){let h=o.get(u);if(h){let g=u.index;g!==null&&h.version<g.version&&c(u)}else c(u);return o.get(u)}return{get:s,update:l,getWireframeAttribute:d}}function Iu(i,e,t){let n;function r(h){n=h}let o,a;function s(h){o=h.type,a=h.bytesPerElement}function l(h,g){i.drawElements(n,g,o,h*a),t.update(g,n,1)}function c(h,g,m){m!==0&&(i.drawElementsInstanced(n,g,o,h*a,m),t.update(g,n,m))}function d(h,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,h,0,m);let p=0;for(let f=0;f<m;f++)p+=g[f];t.update(p,n,1)}function u(h,g,m,x){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<h.length;f++)c(h[f]/a,g[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(n,g,0,o,h,0,x,0,m);let f=0;for(let b=0;b<m;b++)f+=g[b]*x[b];t.update(f,n,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Fu(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,s){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=s*(o/3);break;case i.LINES:t.lines+=s*(o/2);break;case i.LINE_STRIP:t.lines+=s*(o-1);break;case i.LINE_LOOP:t.lines+=s*o;break;case i.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Nu(i,e,t){let n=new WeakMap,r=new rt;function o(a,s,l){let c=a.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(s);if(h===void 0||h.count!==u){let v=function(){L.dispose(),n.delete(s),s.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let g=s.morphAttributes.position!==void 0,m=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],b=s.morphAttributes.color||[],M=0;g===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let S=s.attributes.position.count*M,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*w*4*u),L=new gr(A,S,w,u);L.type=Ht,L.needsUpdate=!0;let U=M*4;for(let _=0;_<u;_++){let R=p[_],y=f[_],P=b[_],F=S*w*4*_;for(let O=0;O<R.count;O++){let V=O*U;g===!0&&(r.fromBufferAttribute(R,O),A[F+V+0]=r.x,A[F+V+1]=r.y,A[F+V+2]=r.z,A[F+V+3]=0),m===!0&&(r.fromBufferAttribute(y,O),A[F+V+4]=r.x,A[F+V+5]=r.y,A[F+V+6]=r.z,A[F+V+7]=0),x===!0&&(r.fromBufferAttribute(P,O),A[F+V+8]=r.x,A[F+V+9]=r.y,A[F+V+10]=r.z,A[F+V+11]=P.itemSize===4?r.w:1)}}h={count:u,texture:L,size:new ze(S,w)},n.set(s,h),s.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let m=s.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function Ou(i,e,t,n){let r=new WeakMap;function o(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function a(){r=new WeakMap}function s(l){let c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}var Xu=new Tt,Bu=new Ir(1,1),qu=new gr,Yu=new va,ju=new Dr,Gu=[],Vu=[],Hu=new Float32Array(16),ku=new Float32Array(9),zu=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,o=Gu[r];if(o===void 0&&(o=new Float32Array(r),Gu[r]=o),e!==0){n.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,i[a].toArray(o,s)}return o}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Za(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Dp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;zu.set(n),i.uniformMatrix2fv(this.addr,!1,zu),Nt(t,n)}}function Lp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),Nt(t,n)}}function Up(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),Nt(t,n)}}function Ip(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Bp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function kp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=ua,o=Bu):o=Xu,t.setTexture2D(e||o,r)}function zp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Yu,r)}function Wp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ju,r)}function Xp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||qu,r)}function qp(i){switch(i){case 5126:return Rp;case 35664:return wp;case 35665:return Cp;case 35666:return Pp;case 35674:return Dp;case 35675:return Lp;case 35676:return Up;case 5124:case 35670:return Ip;case 35667:case 35671:return Fp;case 35668:case 35672:return Np;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return Gp;case 36295:return Vp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}function Yp(i,e){i.uniform1fv(this.addr,e)}function jp(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kp(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zp(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function Jp(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $p(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qp(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function em(i,e){i.uniform1iv(this.addr,e)}function tm(i,e){i.uniform2iv(this.addr,e)}function im(i,e){i.uniform3iv(this.addr,e)}function nm(i,e){i.uniform4iv(this.addr,e)}function rm(i,e){i.uniform1uiv(this.addr,e)}function om(i,e){i.uniform2uiv(this.addr,e)}function am(i,e){i.uniform3uiv(this.addr,e)}function sm(i,e){i.uniform4uiv(this.addr,e)}function lm(i,e,t){let n=this.cache,r=e.length,o=Za(t,r);Ft(n,o)||(i.uniform1iv(this.addr,o),Nt(n,o));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Xu,o[a])}function cm(i,e,t){let n=this.cache,r=e.length,o=Za(t,r);Ft(n,o)||(i.uniform1iv(this.addr,o),Nt(n,o));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Yu,o[a])}function fm(i,e,t){let n=this.cache,r=e.length,o=Za(t,r);Ft(n,o)||(i.uniform1iv(this.addr,o),Nt(n,o));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ju,o[a])}function dm(i,e,t){let n=this.cache,r=e.length,o=Za(t,r);Ft(n,o)||(i.uniform1iv(this.addr,o),Nt(n,o));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||qu,o[a])}function um(i){switch(i){case 5126:return Yp;case 35664:return jp;case 35665:return Kp;case 35666:return Zp;case 35674:return Jp;case 35675:return $p;case 35676:return Qp;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return im;case 35669:case 35673:return nm;case 5125:return rm;case 36294:return om;case 36295:return am;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}var Zs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qp(t.type)}},Js=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=um(t.type)}},$s=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let s=r[o];s.setValue(e,t[s.id],n)}}},Ks=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function hm(i,e,t){let n=i.name,r=n.length;for(Ks.lastIndex=0;;){let o=Ks.exec(n),a=Ks.lastIndex,s=o[1],l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===r){Wu(t,c===void 0?new Zs(s,i,e):new Js(s,i,e));break}else{let u=t.map[s];u===void 0&&(u=new $s(s),Wu(t,u)),t=u}}}var An=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);hm(o,a,this)}}setValue(e,t,n,r){let o=this.map[t];o!==void 0&&o.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let o=0,a=t.length;o!==a;++o){let s=t[o],l=n[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,o=e.length;r!==o;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Qs(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var pm=37297,mm=0;function gm(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=r;a<o;a++){let s=a+1;n.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return n.join(`
`)}var Ku=new Oe;function _m(i){Ye._getMatrix(Ku,Ye.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case On:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+gm(i.getShaderSource(e),s)}else return o}function xm(i,e){let t=_m(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vm(i,e){let t;switch(e){case kl:t="Linear";break;case zl:t="Reinhard";break;case Wl:t="Cineon";break;case Xl:t="ACESFilmic";break;case Yl:t="AgX";break;case jl:t="Neutral";break;case ql:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ja=new G;function Mm(){Ye.getLuminanceCoefficients(Ja);let i=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function Em(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(e,r),a=o.name,s=1;o.type===i.FLOAT_MAT2&&(s=2),o.type===i.FLOAT_MAT3&&(s=3),o.type===i.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:s}}return t}function Go(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(i){return i.replace(bm,Am)}var ym=new Map;function Am(i,e){let t=He[e];if(t===void 0){let n=ym.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return el(t)}var Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(Rm,wm)}function wm(i,e,t,n){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function eh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Pm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case ki:e="ENVMAP_TYPE_CUBE";break;case un:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ki:e="ENVMAP_MODE_REFRACTION";break}return e}function Lm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ia:e="ENVMAP_BLENDING_MULTIPLY";break;case Vl:e="ENVMAP_BLENDING_MIX";break;case Hl:e="ENVMAP_BLENDING_ADD";break}return e}function Um(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function th(i,e,t,n){let r=i.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,l=Cm(t),c=Pm(t),d=Dm(t),u=Lm(t),h=Um(t),g=Sm(t),m=Em(o),x=r.createProgram(),p,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Go).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Go).join(`
`),f.length>0&&(f+=`
`)):(p=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),f=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?He.tonemapping_pars_fragment:"",t.toneMapping!==Si?vm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),Mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),a=el(a),a=Ju(a,t),a=$u(a,t),s=el(s),s=Ju(s,t),s=$u(s,t),a=Qu(a),s=Qu(s),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===_s?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_s?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=b+p+a,S=b+f+s,w=Qs(r,r.VERTEX_SHADER,M),A=Qs(r,r.FRAGMENT_SHADER,S);r.attachShader(x,w),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(R){if(i.debug.checkShaderErrors){let y=r.getProgramInfoLog(x)||"",P=r.getShaderInfoLog(w)||"",F=r.getShaderInfoLog(A)||"",O=y.trim(),V=P.trim(),j=F.trim(),H=!0,ee=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,A);else{let Q=Zu(r,w,"vertex"),me=Zu(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Q+`
`+me)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||j==="")&&(ee=!1);ee&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:V,prefix:p},fragmentShader:{log:j,prefix:f}})}r.deleteShader(w),r.deleteShader(A),U=new An(r,x),v=Tm(r,x)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,pm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var Im=0,$a=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tl(e),t.set(e,n)),n}},tl=class{constructor(e){this.id=Im++,this.code=e,this.usedTimes=0}};function ih(i,e,t,n,r,o,a){let s=new Mr,l=new $a,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,g=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,_,R,y,P){let F=y.fog,O=P.geometry,V=v.isMeshStandardMaterial?y.environment:null,j=(v.isMeshStandardMaterial?t:e).get(v.envMap||V),H=j&&j.mapping===un?j.image.height:null,ee=m[v.type];v.precision!==null&&(g=r.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,me=Q!==void 0?Q.length:0,Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let W,ce,te,z;if(ee){let nt=wi[ee];W=nt.vertexShader,ce=nt.fragmentShader}else W=v.vertexShader,ce=v.fragmentShader,l.update(v),te=l.getVertexShaderID(v),z=l.getFragmentShaderID(v);let Y=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),ge=P.isInstancedMesh===!0,oe=P.isBatchedMesh===!0,Pe=!!v.map,_t=!!v.matcap,D=!!j,et=!!v.aoMap,Ne=!!v.lightMap,Le=!!v.bumpMap,Se=!!v.normalMap,st=!!v.displacementMap,xe=!!v.emissiveMap,ke=!!v.metalnessMap,Ot=!!v.roughnessMap,wt=v.anisotropy>0,C=v.clearcoat>0,E=v.dispersion>0,k=v.iridescence>0,Z=v.sheen>0,ne=v.transmission>0,K=wt&&!!v.anisotropyMap,De=C&&!!v.clearcoatMap,fe=C&&!!v.clearcoatNormalMap,Re=C&&!!v.clearcoatRoughnessMap,we=k&&!!v.iridescenceMap,se=k&&!!v.iridescenceThicknessMap,_e=Z&&!!v.sheenColorMap,Ge=Z&&!!v.sheenRoughnessMap,Ce=!!v.specularMap,he=!!v.specularColorMap,Xe=!!v.specularIntensityMap,I=ne&&!!v.transmissionMap,le=ne&&!!v.thicknessMap,de=!!v.gradientMap,Te=!!v.alphaMap,re=v.alphaTest>0,$=!!v.alphaHash,Ae=!!v.extensions,We=Si;v.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(We=i.toneMapping);let ht={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:ce,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:oe,batchingColor:oe&&P._colorsTexture!==null,instancing:ge,instancingColor:ge&&P.instanceColor!==null,instancingMorph:ge&&P.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ui,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:_t,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:H,aoMap:et,lightMap:Ne,bumpMap:Le,normalMap:Se,displacementMap:h&&st,emissiveMap:xe,normalMapObjectSpace:Se&&v.normalMapType===$l,normalMapTangentSpace:Se&&v.normalMapType===da,metalnessMap:ke,roughnessMap:Ot,anisotropy:wt,anisotropyMap:K,clearcoat:C,clearcoatMap:De,clearcoatNormalMap:fe,clearcoatRoughnessMap:Re,dispersion:E,iridescence:k,iridescenceMap:we,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:_e,sheenRoughnessMap:Ge,specularMap:Ce,specularColorMap:he,specularIntensityMap:Xe,transmission:ne,transmissionMap:I,thicknessMap:le,gradientMap:de,opaque:v.transparent===!1&&v.blending===Ki&&v.alphaToCoverage===!1,alphaMap:Te,alphaTest:re,alphaHash:$,combine:v.combine,mapUv:Pe&&x(v.map.channel),aoMapUv:et&&x(v.aoMap.channel),lightMapUv:Ne&&x(v.lightMap.channel),bumpMapUv:Le&&x(v.bumpMap.channel),normalMapUv:Se&&x(v.normalMap.channel),displacementMapUv:st&&x(v.displacementMap.channel),emissiveMapUv:xe&&x(v.emissiveMap.channel),metalnessMapUv:ke&&x(v.metalnessMap.channel),roughnessMapUv:Ot&&x(v.roughnessMap.channel),anisotropyMapUv:K&&x(v.anisotropyMap.channel),clearcoatMapUv:De&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(v.sheenRoughnessMap.channel),specularMapUv:Ce&&x(v.specularMap.channel),specularColorMapUv:he&&x(v.specularColorMap.channel),specularIntensityMapUv:Xe&&x(v.specularIntensityMap.channel),transmissionMapUv:I&&x(v.transmissionMap.channel),thicknessMapUv:le&&x(v.thicknessMap.channel),alphaMapUv:Te&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Se||wt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Pe||Te),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ee,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&Ye.getTransfer(v.map.colorSpace)===$e,decodeVideoTextureEmissive:xe&&v.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(v.emissiveMap.colorSpace)===$e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wt,flipSided:v.side===St,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function f(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(b(_,v),M(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function b(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function M(v,_){s.disableAll(),_.supportsVertexTextures&&s.enable(0),_.instancing&&s.enable(1),_.instancingColor&&s.enable(2),_.instancingMorph&&s.enable(3),_.matcap&&s.enable(4),_.envMap&&s.enable(5),_.normalMapObjectSpace&&s.enable(6),_.normalMapTangentSpace&&s.enable(7),_.clearcoat&&s.enable(8),_.iridescence&&s.enable(9),_.alphaTest&&s.enable(10),_.vertexColors&&s.enable(11),_.vertexAlphas&&s.enable(12),_.vertexUv1s&&s.enable(13),_.vertexUv2s&&s.enable(14),_.vertexUv3s&&s.enable(15),_.vertexTangents&&s.enable(16),_.anisotropy&&s.enable(17),_.alphaHash&&s.enable(18),_.batching&&s.enable(19),_.dispersion&&s.enable(20),_.batchingColor&&s.enable(21),_.gradientMap&&s.enable(22),v.push(s.mask),s.disableAll(),_.fog&&s.enable(0),_.useFog&&s.enable(1),_.flatShading&&s.enable(2),_.logarithmicDepthBuffer&&s.enable(3),_.reversedDepthBuffer&&s.enable(4),_.skinning&&s.enable(5),_.morphTargets&&s.enable(6),_.morphNormals&&s.enable(7),_.morphColors&&s.enable(8),_.premultipliedAlpha&&s.enable(9),_.shadowMapEnabled&&s.enable(10),_.doubleSided&&s.enable(11),_.flipSided&&s.enable(12),_.useDepthPacking&&s.enable(13),_.dithering&&s.enable(14),_.transmission&&s.enable(15),_.sheen&&s.enable(16),_.opaque&&s.enable(17),_.pointsUvs&&s.enable(18),_.decodeVideoTexture&&s.enable(19),_.decodeVideoTextureEmissive&&s.enable(20),_.alphaToCoverage&&s.enable(21),v.push(s.mask)}function S(v){let _=m[v.type],R;if(_){let y=wi[_];R=Cc.clone(y.uniforms)}else R=v.uniforms;return R}function w(v,_){let R;for(let y=0,P=d.length;y<P;y++){let F=d[y];if(F.cacheKey===_){R=F,++R.usedTimes;break}}return R===void 0&&(R=new th(i,_,v,o),d.push(R)),R}function A(v){if(--v.usedTimes===0){let _=d.indexOf(v);d[_]=d[d.length-1],d.pop(),v.destroy()}}function L(v){l.remove(v)}function U(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:S,acquireProgram:w,releaseProgram:A,releaseShaderCache:L,programs:d,dispose:U}}function nh(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let s=i.get(a);return s===void 0&&(s={},i.set(a,s)),s}function n(a){i.delete(a)}function r(a,s,l){i.get(a)[s]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:o}}function Fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function oh(){let i=[],e=0,t=[],n=[],r=[];function o(){e=0,t.length=0,n.length=0,r.length=0}function a(u,h,g,m,x,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:g,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=g,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=p),e++,f}function s(u,h,g,m,x,p){let f=a(u,h,g,m,x,p);g.transmission>0?n.push(f):g.transparent===!0?r.push(f):t.push(f)}function l(u,h,g,m,x,p){let f=a(u,h,g,m,x,p);g.transmission>0?n.unshift(f):g.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,h){t.length>1&&t.sort(u||Fm),n.length>1&&n.sort(h||rh),r.length>1&&r.sort(h||rh)}function d(){for(let u=e,h=i.length;u<h;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:o,push:s,unshift:l,finish:d,sort:c}}function ah(){let i=new WeakMap;function e(n,r){let o=i.get(n),a;return o===void 0?(a=new oh,i.set(n,[a])):r>=o.length?(a=new oh,o.push(a)):a=o[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new be};break;case"SpotLight":t={position:new G,direction:new G,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bm=0;function Gm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sh(i){let e=new Nm,t=Om(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let r=new G,o=new je,a=new je;function s(c){let d=0,u=0,h=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let g=0,m=0,x=0,p=0,f=0,b=0,M=0,S=0,w=0,A=0,L=0;c.sort(Gm);for(let v=0,_=c.length;v<_;v++){let R=c[v],y=R.color,P=R.intensity,F=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=y.r*P,u+=y.g*P,h+=y.b*P;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],P);L++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=R.shadow.matrix,b++}n.directional[g]=V,g++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(y).multiplyScalar(P),V.distance=F,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[x]=V;let j=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,j.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=O,S++}x++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(y).multiplyScalar(P),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=V,p++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let j=R.shadow,H=t.get(R);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=R.shadow.matrix,M++}n.point[m]=V,m++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(P),V.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[f]=V,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let U=n.hash;(U.directionalLength!==g||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==p||U.hemiLength!==f||U.numDirectionalShadows!==b||U.numPointShadows!==M||U.numSpotShadows!==S||U.numSpotMaps!==w||U.numLightProbes!==L)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,U.directionalLength=g,U.pointLength=m,U.spotLength=x,U.rectAreaLength=p,U.hemiLength=f,U.numDirectionalShadows=b,U.numPointShadows=M,U.numSpotShadows=S,U.numSpotMaps=w,U.numLightProbes=L,n.version=Bm++)}function l(c,d){let u=0,h=0,g=0,m=0,x=0,p=d.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let M=c[f];if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),u++}else if(M.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let S=n.rectArea[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let S=n.point[h];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),x++}}}return{setup:s,setupView:l,state:n}}function lh(i){let e=new sh(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function o(d){t.push(d)}function a(d){n.push(d)}function s(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function ch(i){let e=new WeakMap;function t(r,o=0){let a=e.get(r),s;return a===void 0?(s=new lh(i),e.set(r,[s])):o>=a.length?(s=new lh(i),a.push(s)):s=a[o],s}function n(){e=new WeakMap}return{get:t,dispose:n}}var fh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,dh=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

#include <packing>

void main() {

	const float samples = float( VSM_SAMPLES );

	float mean = 0.0;
	float squared_mean = 0.0;

	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {

		float uvOffset = uvStart + i * uvStride;

		#ifdef HORIZONTAL_PASS

			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean / samples;
	squared_mean = squared_mean / samples;

	float std_dev = sqrt( squared_mean - mean * mean );

	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );

}
`;function uh(i,e,t){let n=new _i,r=new ze,o=new ze,a=new rt,s=new ka({depthPacking:Jl}),l=new za,c={},d=t.maxTextureSize,u={[pi]:St,[St]:pi,[Wt]:Wt},h=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:fh,fragmentShader:dh}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let f=this.type;this.render=function(A,L,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),y=i.state;y.setBlending(Mi),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let P=f!==Ci&&this.type===Ci,F=f===Ci&&this.type!==Ci;for(let O=0,V=A.length;O<V;O++){let j=A[O],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ee=H.getFrameExtents();if(r.multiply(ee),o.copy(H.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(o.x=Math.floor(d/ee.x),r.x=o.x*ee.x,H.mapSize.x=o.x),r.y>d&&(o.y=Math.floor(d/ee.y),r.y=o.y*ee.y,H.mapSize.y=o.y)),H.map===null||P===!0||F===!0){let me=this.type!==Ci?{minFilter:It,magFilter:It}:{};H.map!==null&&H.map.dispose(),H.map=new oi(r.x,r.y,me),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let Q=H.getViewportCount();for(let me=0;me<Q;me++){let Ee=H.getViewport(me);a.set(o.x*Ee.x,o.y*Ee.y,o.x*Ee.z,o.y*Ee.w),y.viewport(a),H.updateMatrices(j,me),n=H.getFrustum(),S(L,U,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Ci&&b(H,U),H.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(v,_,R)};function b(A,L){let U=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new oi(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(L,null,U,h,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(L,null,U,g,x,null)}function M(A,L,U,v){let _=null,R=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)_=R;else if(_=U.isPointLight===!0?l:s,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let y=_.uuid,P=L.uuid,F=c[y];F===void 0&&(F={},c[y]=F);let O=F[P];O===void 0&&(O=_.clone(),F[P]=O,L.addEventListener("dispose",w)),_=O}if(_.visible=L.visible,_.wireframe=L.wireframe,v===Ci?_.side=L.shadowSide!==null?L.shadowSide:L.side:_.side=L.shadowSide!==null?L.shadowSide:u[L.side],_.alphaMap=L.alphaMap,_.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,_.map=L.map,_.clipShadows=L.clipShadows,_.clippingPlanes=L.clippingPlanes,_.clipIntersection=L.clipIntersection,_.displacementMap=L.displacementMap,_.displacementScale=L.displacementScale,_.displacementBias=L.displacementBias,_.wireframeLinewidth=L.wireframeLinewidth,_.linewidth=L.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let y=i.properties.get(_);y.light=U}return _}function S(A,L,U,v,_){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Ci)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let P=e.update(A),F=A.material;if(Array.isArray(F)){let O=P.groups;for(let V=0,j=O.length;V<j;V++){let H=O[V],ee=F[H.materialIndex];if(ee&&ee.visible){let Q=M(A,ee,v,_);A.onBeforeShadow(i,A,L,U,P,Q,H),i.renderBufferDirect(U,null,P,Q,A,H),A.onAfterShadow(i,A,L,U,P,Q,H)}}}else if(F.visible){let O=M(A,F,v,_);A.onBeforeShadow(i,A,L,U,P,O,null),i.renderBufferDirect(U,null,P,O,A,null),A.onAfterShadow(i,A,L,U,P,O,null)}}let y=A.children;for(let P=0,F=y.length;P<F;P++)S(y[P],L,U,v,_)}function w(A){A.target.removeEventListener("dispose",w);for(let U in c){let v=c[U],_=A.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var Hm={[Ko]:Zo,[Jo]:ea,[$o]:ta,[dn]:Qo,[Zo]:Ko,[ea]:Jo,[ta]:$o,[Qo]:dn};function hh(i,e){function t(){let I=!1,le=new rt,de=null,Te=new rt(0,0,0,0);return{setMask:function(re){de!==re&&!I&&(i.colorMask(re,re,re,re),de=re)},setLocked:function(re){I=re},setClear:function(re,$,Ae,We,ht){ht===!0&&(re*=We,$*=We,Ae*=We),le.set(re,$,Ae,We),Te.equals(le)===!1&&(i.clearColor(re,$,Ae,We),Te.copy(le))},reset:function(){I=!1,de=null,Te.set(-1,0,0,0)}}}function n(){let I=!1,le=!1,de=null,Te=null,re=null;return{setReversed:function($){if(le!==$){let Ae=e.get("EXT_clip_control");$?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),le=$;let We=re;re=null,this.setClear(We)}},getReversed:function(){return le},setTest:function($){$?Y(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function($){de!==$&&!I&&(i.depthMask($),de=$)},setFunc:function($){if(le&&($=Hm[$]),Te!==$){switch($){case Ko:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case dn:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=$}},setLocked:function($){I=$},setClear:function($){re!==$&&(le&&($=1-$),i.clearDepth($),re=$)},reset:function(){I=!1,de=null,Te=null,re=null,le=!1}}}function r(){let I=!1,le=null,de=null,Te=null,re=null,$=null,Ae=null,We=null,ht=null;return{setTest:function(nt){I||(nt?Y(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(nt){le!==nt&&!I&&(i.stencilMask(nt),le=nt)},setFunc:function(nt,Yi,Vi){(de!==nt||Te!==Yi||re!==Vi)&&(i.stencilFunc(nt,Yi,Vi),de=nt,Te=Yi,re=Vi)},setOp:function(nt,Yi,Vi){($!==nt||Ae!==Yi||We!==Vi)&&(i.stencilOp(nt,Yi,Vi),$=nt,Ae=Yi,We=Vi)},setLocked:function(nt){I=nt},setClear:function(nt){ht!==nt&&(i.clearStencil(nt),ht=nt)},reset:function(){I=!1,le=null,de=null,Te=null,re=null,$=null,Ae=null,We=null,ht=null}}}let o=new t,a=new n,s=new r,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,g=[],m=null,x=!1,p=null,f=null,b=null,M=null,S=null,w=null,A=null,L=new be(0,0,0),U=0,v=!1,_=null,R=null,y=null,P=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=j>=2);let ee=null,Q={},me=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),W=new rt().fromArray(me),ce=new rt().fromArray(Ee);function te(I,le,de,Te){let re=new Uint8Array(4),$=i.createTexture();i.bindTexture(I,$),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<de;Ae++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(le+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return $}let z={};z[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),Y(i.DEPTH_TEST),a.setFunc(dn),Le(!1),Se(fs),Y(i.CULL_FACE),et(Mi);function Y(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function ie(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function ge(I,le){return u[I]!==le?(i.bindFramebuffer(I,le),u[I]=le,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function oe(I,le){let de=g,Te=!1;if(I){de=h.get(le),de===void 0&&(de=[],h.set(le,de));let re=I.textures;if(de.length!==re.length||de[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Ae=re.length;$<Ae;$++)de[$]=i.COLOR_ATTACHMENT0+$;de.length=re.length,Te=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Te=!0);Te&&i.drawBuffers(de)}function Pe(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let _t={[Zi]:i.FUNC_ADD,[Tl]:i.FUNC_SUBTRACT,[bl]:i.FUNC_REVERSE_SUBTRACT};_t[yl]=i.MIN,_t[Al]=i.MAX;let D={[Rl]:i.ZERO,[wl]:i.ONE,[Cl]:i.SRC_COLOR,[Yr]:i.SRC_ALPHA,[Fl]:i.SRC_ALPHA_SATURATE,[Ul]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[Pl]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[Il]:i.ONE_MINUS_DST_COLOR,[Ll]:i.ONE_MINUS_DST_ALPHA,[Nl]:i.CONSTANT_COLOR,[Ol]:i.ONE_MINUS_CONSTANT_COLOR,[Bl]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function et(I,le,de,Te,re,$,Ae,We,ht,nt){if(I===Mi){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),I!==El){if(I!==p||nt!==v){if((f!==Zi||S!==Zi)&&(i.blendEquation(i.FUNC_ADD),f=Zi,S=Zi),nt)switch(I){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFunc(i.ONE,i.ONE);break;case us:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hs:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case us:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hs:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,M=null,w=null,A=null,L.set(0,0,0),U=0,p=I,v=nt}return}re=re||le,$=$||de,Ae=Ae||Te,(le!==f||re!==S)&&(i.blendEquationSeparate(_t[le],_t[re]),f=le,S=re),(de!==b||Te!==M||$!==w||Ae!==A)&&(i.blendFuncSeparate(D[de],D[Te],D[$],D[Ae]),b=de,M=Te,w=$,A=Ae),(We.equals(L)===!1||ht!==U)&&(i.blendColor(We.r,We.g,We.b,ht),L.copy(We),U=ht),p=I,v=!1}function Ne(I,le){I.side===Wt?ie(i.CULL_FACE):Y(i.CULL_FACE);let de=I.side===St;le&&(de=!de),Le(de),I.blending===Ki&&I.transparent===!1?et(Mi):et(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),o.setMask(I.colorWrite);let Te=I.stencilWrite;s.setTest(Te),Te&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(I){_!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),_=I)}function Se(I){I!==vl?(Y(i.CULL_FACE),I!==R&&(I===fs?i.cullFace(i.BACK):I===Ml?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),R=I}function st(I){I!==y&&(V&&i.lineWidth(I),y=I)}function xe(I,le,de){I?(Y(i.POLYGON_OFFSET_FILL),(P!==le||F!==de)&&(i.polygonOffset(le,de),P=le,F=de)):ie(i.POLYGON_OFFSET_FILL)}function ke(I){I?Y(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Ot(I){I===void 0&&(I=i.TEXTURE0+O-1),ee!==I&&(i.activeTexture(I),ee=I)}function wt(I,le,de){de===void 0&&(ee===null?de=i.TEXTURE0+O-1:de=ee);let Te=Q[de];Te===void 0&&(Te={type:void 0,texture:void 0},Q[de]=Te),(Te.type!==I||Te.texture!==le)&&(ee!==de&&(i.activeTexture(de),ee=de),i.bindTexture(I,le||z[I]),Te.type=I,Te.texture=le)}function C(){let I=Q[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(I){W.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),W.copy(I))}function Ge(I){ce.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function Ce(I,le){let de=c.get(le);de===void 0&&(de=new WeakMap,c.set(le,de));let Te=de.get(I);Te===void 0&&(Te=i.getUniformBlockIndex(le,I.name),de.set(I,Te))}function he(I,le){let Te=c.get(le).get(I);l.get(le)!==Te&&(i.uniformBlockBinding(le,Te,I.__bindingPointIndex),l.set(le,Te))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ee=null,Q={},u={},h=new WeakMap,g=[],m=null,x=!1,p=null,f=null,b=null,M=null,S=null,w=null,A=null,L=new be(0,0,0),U=0,v=!1,_=null,R=null,y=null,P=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:Y,disable:ie,bindFramebuffer:ge,drawBuffers:oe,useProgram:Pe,setBlending:et,setMaterial:Ne,setFlipSided:Le,setCullFace:Se,setLineWidth:st,setPolygonOffset:xe,setScissorTest:ke,activeTexture:Ot,bindTexture:wt,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:we,texImage3D:se,updateUBOMapping:Ce,uniformBlockBinding:he,texStorage2D:fe,texStorage3D:Re,texSubImage2D:Z,texSubImage3D:ne,compressedTexSubImage2D:K,compressedTexSubImage3D:De,scissor:_e,viewport:Ge,reset:Xe}}function ph(i,e,t,n,r,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,d=new WeakMap,u,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return g?new OffscreenCanvas(C,E):pr("canvas")}function x(C,E,k){let Z=1,ne=wt(C);if((ne.width>k||ne.height>k)&&(Z=k/Math.max(ne.width,ne.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(Z*ne.width),De=Math.floor(Z*ne.height);u===void 0&&(u=m(K,De));let fe=E?m(K,De):u;return fe.width=K,fe.height=De,fe.getContext("2d").drawImage(C,0,0,K,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+De+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function p(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,k,Z,ne=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=E;if(E===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8)),E===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),E===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8)),E===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let De=ne?On:Ye.getTransfer(Z);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=De===$e?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function S(C,E){let k;return C?E===null||E===mi||E===$i?k=i.DEPTH24_STENCIL8:E===Ht?k=i.DEPTH32F_STENCIL8:E===Ji&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mi||E===$i?k=i.DEPTH_COMPONENT24:E===Ht?k=i.DEPTH_COMPONENT32F:E===Ji&&(k=i.DEPTH_COMPONENT16),k}function w(C,E){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){let E=C.target;E.removeEventListener("dispose",A),U(E),E.isVideoTexture&&d.delete(E)}function L(C){let E=C.target;E.removeEventListener("dispose",L),_(E)}function U(C){let E=n.get(C);if(E.__webglInit===void 0)return;let k=C.source,Z=h.get(k);if(Z){let ne=Z[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&v(C),Object.keys(Z).length===0&&h.delete(k)}n.remove(C)}function v(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let k=C.source,Z=h.get(k);delete Z[E.__cacheKey],a.memory.textures--}function _(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ne=0;ne<E.__webglFramebuffer[Z].length;ne++)i.deleteFramebuffer(E.__webglFramebuffer[Z][ne]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let k=C.textures;for(let Z=0,ne=k.length;Z<ne;Z++){let K=n.get(k[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(C)}let R=0;function y(){R=0}function P(){let C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function F(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function O(C,E){let k=n.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(k,C,E);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+E)}function V(C,E){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){z(k,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+E)}function j(C,E){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){z(k,C,E);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+E)}function H(C,E){let k=n.get(C);if(C.version>0&&k.__version!==C.version){Y(k,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+E)}let ee={[Nn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},Q={[It]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},me={[Ql]:i.NEVER,[oc]:i.ALWAYS,[ec]:i.LESS,[ua]:i.LEQUAL,[tc]:i.EQUAL,[rc]:i.GEQUAL,[ic]:i.GREATER,[nc]:i.NOTEQUAL};function Ee(C,E){if(E.type===Ht&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Qt||E.magFilter===na||E.magFilter===Jr||E.magFilter===Li||E.minFilter===Qt||E.minFilter===na||E.minFilter===Jr||E.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Q[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===It||E.minFilter!==Jr&&E.minFilter!==Li||E.type===Ht&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function W(C,E){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A));let Z=E.source,ne=h.get(Z);ne===void 0&&(ne={},h.set(Z,ne));let K=F(E);if(K!==C.__cacheKey){ne[K]===void 0&&(ne[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ne[K].usedTimes++;let De=ne[C.__cacheKey];De!==void 0&&(ne[C.__cacheKey].usedTimes--,De.usedTimes===0&&v(E)),C.__cacheKey=K,C.__webglTexture=ne[K].texture}return k}function ce(C,E,k){return Math.floor(Math.floor(C/k)/E)}function te(C,E,k,Z){let K=C.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,k,Z,E.data);else{K.sort((se,_e)=>se.start-_e.start);let De=0;for(let se=1;se<K.length;se++){let _e=K[De],Ge=K[se],Ce=_e.start+_e.count,he=ce(Ge.start,E.width,4),Xe=ce(_e.start,E.width,4);Ge.start<=Ce+1&&he===Xe&&ce(Ge.start+Ge.count-1,E.width,4)===he?_e.count=Math.max(_e.count,Ge.start+Ge.count-_e.start):(++De,K[De]=Ge)}K.length=De+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let se=0,_e=K.length;se<_e;se++){let Ge=K[se],Ce=Math.floor(Ge.start/4),he=Math.ceil(Ge.count/4),Xe=Ce%E.width,I=Math.floor(Ce/E.width),le=he,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Xe,I,le,de,k,Z,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function z(C,E,k){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let ne=W(C,E),K=E.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+k);let De=n.get(K);if(K.version!==De.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let fe=Ye.getPrimaries(Ye.workingColorSpace),Re=E.colorSpace===Ei?null:Ye.getPrimaries(E.colorSpace),we=E.colorSpace===Ei||fe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let se=x(E.image,!1,r.maxTextureSize);se=Ot(E,se);let _e=o.convert(E.format,E.colorSpace),Ge=o.convert(E.type),Ce=M(E.internalFormat,_e,Ge,E.colorSpace,E.isVideoTexture);Ee(Z,E);let he,Xe=E.mipmaps,I=E.isVideoTexture!==!0,le=De.__version===void 0||ne===!0,de=K.dataReady,Te=w(E,se);if(E.isDepthTexture)Ce=S(E.format===en,E.type),le&&(I?t.texStorage2D(i.TEXTURE_2D,1,Ce,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ce,se.width,se.height,0,_e,Ge,null));else if(E.isDataTexture)if(Xe.length>0){I&&le&&t.texStorage2D(i.TEXTURE_2D,Te,Ce,Xe[0].width,Xe[0].height);for(let re=0,$=Xe.length;re<$;re++)he=Xe[re],I?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he.width,he.height,_e,Ge,he.data):t.texImage2D(i.TEXTURE_2D,re,Ce,he.width,he.height,0,_e,Ge,he.data);E.generateMipmaps=!1}else I?(le&&t.texStorage2D(i.TEXTURE_2D,Te,Ce,se.width,se.height),de&&te(E,se,_e,Ge)):t.texImage2D(i.TEXTURE_2D,0,Ce,se.width,se.height,0,_e,Ge,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){I&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ce,Xe[0].width,Xe[0].height,se.depth);for(let re=0,$=Xe.length;re<$;re++)if(he=Xe[re],E.format!==Gt)if(_e!==null)if(I){if(de)if(E.layerUpdates.size>0){let Ae=Hs(he.width,he.height,E.format,E.type);for(let We of E.layerUpdates){let ht=he.data.subarray(We*Ae/he.data.BYTES_PER_ELEMENT,(We+1)*Ae/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,We,he.width,he.height,1,_e,ht)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,he.width,he.height,se.depth,_e,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ce,he.width,he.height,se.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,he.width,he.height,se.depth,_e,Ge,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ce,he.width,he.height,se.depth,0,_e,Ge,he.data)}else{I&&le&&t.texStorage2D(i.TEXTURE_2D,Te,Ce,Xe[0].width,Xe[0].height);for(let re=0,$=Xe.length;re<$;re++)he=Xe[re],E.format!==Gt?_e!==null?I?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,he.width,he.height,_e,he.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ce,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he.width,he.height,_e,Ge,he.data):t.texImage2D(i.TEXTURE_2D,re,Ce,he.width,he.height,0,_e,Ge,he.data)}else if(E.isDataArrayTexture)if(I){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ce,se.width,se.height,se.depth),de)if(E.layerUpdates.size>0){let re=Hs(se.width,se.height,E.format,E.type);for(let $ of E.layerUpdates){let Ae=se.data.subarray($*re/se.data.BYTES_PER_ELEMENT,($+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,se.width,se.height,1,_e,Ge,Ae)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,Ge,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,se.width,se.height,se.depth,0,_e,Ge,se.data);else if(E.isData3DTexture)I?(le&&t.texStorage3D(i.TEXTURE_3D,Te,Ce,se.width,se.height,se.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,Ge,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,se.width,se.height,se.depth,0,_e,Ge,se.data);else if(E.isFramebufferTexture){if(le)if(I)t.texStorage2D(i.TEXTURE_2D,Te,Ce,se.width,se.height);else{let re=se.width,$=se.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Ce,re,$,0,_e,Ge,null),re>>=1,$>>=1}}else if(Xe.length>0){if(I&&le){let re=wt(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ce,re.width,re.height)}for(let re=0,$=Xe.length;re<$;re++)he=Xe[re],I?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,_e,Ge,he):t.texImage2D(i.TEXTURE_2D,re,Ce,_e,Ge,he);E.generateMipmaps=!1}else if(I){if(le){let re=wt(se);t.texStorage2D(i.TEXTURE_2D,Te,Ce,re.width,re.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ge,se)}else t.texImage2D(i.TEXTURE_2D,0,Ce,_e,Ge,se);p(E)&&f(Z),De.__version=K.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Y(C,E,k){if(E.image.length!==6)return;let Z=W(C,E),ne=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let K=n.get(ne);if(ne.version!==K.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let De=Ye.getPrimaries(Ye.workingColorSpace),fe=E.colorSpace===Ei?null:Ye.getPrimaries(E.colorSpace),Re=E.colorSpace===Ei||De===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let we=E.isCompressedTexture||E.image[0].isCompressedTexture,se=E.image[0]&&E.image[0].isDataTexture,_e=[];for(let $=0;$<6;$++)!we&&!se?_e[$]=x(E.image[$],!0,r.maxCubemapSize):_e[$]=se?E.image[$].image:E.image[$],_e[$]=Ot(E,_e[$]);let Ge=_e[0],Ce=o.convert(E.format,E.colorSpace),he=o.convert(E.type),Xe=M(E.internalFormat,Ce,he,E.colorSpace),I=E.isVideoTexture!==!0,le=K.__version===void 0||Z===!0,de=ne.dataReady,Te=w(E,Ge);Ee(i.TEXTURE_CUBE_MAP,E);let re;if(we){I&&le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Xe,Ge.width,Ge.height);for(let $=0;$<6;$++){re=_e[$].mipmaps;for(let Ae=0;Ae<re.length;Ae++){let We=re[Ae];E.format!==Gt?Ce!==null?I?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,We.width,We.height,Ce,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,Xe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,0,0,We.width,We.height,Ce,he,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae,Xe,We.width,We.height,0,Ce,he,We.data)}}}else{if(re=E.mipmaps,I&&le){re.length>0&&Te++;let $=wt(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Xe,$.width,$.height)}for(let $=0;$<6;$++)if(se){I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_e[$].width,_e[$].height,Ce,he,_e[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,_e[$].width,_e[$].height,0,Ce,he,_e[$].data);for(let Ae=0;Ae<re.length;Ae++){let ht=re[Ae].image[$].image;I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,ht.width,ht.height,Ce,he,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,Xe,ht.width,ht.height,0,Ce,he,ht.data)}}else{I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce,he,_e[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,Ce,he,_e[$]);for(let Ae=0;Ae<re.length;Ae++){let We=re[Ae];I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,0,0,Ce,he,We.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae+1,Xe,Ce,he,We.image[$])}}}p(E)&&f(i.TEXTURE_CUBE_MAP),K.__version=ne.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ie(C,E,k,Z,ne,K){let De=o.convert(k.format,k.colorSpace),fe=o.convert(k.type),Re=M(k.internalFormat,De,fe,k.colorSpace),we=n.get(E),se=n.get(k);if(se.__renderTarget=E,!we.__hasExternalTextures){let _e=Math.max(1,E.width>>K),Ge=Math.max(1,E.height>>K);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Re,_e,Ge,E.depth,0,De,fe,null):t.texImage2D(ne,K,Re,_e,Ge,0,De,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ne,se.__webglTexture,0,st(E)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ne,se.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(C,E,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let Z=E.depthTexture,ne=Z&&Z.isDepthTexture?Z.type:null,K=S(E.stencilBuffer,ne),De=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=st(E);xe(E)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,E.width,E.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,C)}else{let Z=E.textures;for(let ne=0;ne<Z.length;ne++){let K=Z[ne],De=o.convert(K.format,K.colorSpace),fe=o.convert(K.type),Re=M(K.internalFormat,De,fe,K.colorSpace),we=st(E);k&&xe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Re,E.width,E.height):xe(E)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let ne=Z.__webglTexture,K=st(E);if(E.depthTexture.format===Qi)xe(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(E.depthTexture.format===en)xe(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Pe(C){let E=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ne)};Z.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?oe(E.__webglFramebuffer[0],C):oe(E.__webglFramebuffer,C)}else if(k){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),ge(E.__webglDepthbuffer[Z],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ge(E.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(C,E,k){let Z=n.get(C);E!==void 0&&ie(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Pe(C)}function D(C){let E=C.texture,k=n.get(C),Z=n.get(E);C.addEventListener("dispose",L);let ne=C.textures,K=C.isWebGLCubeRenderTarget===!0,De=ne.length>1;if(De||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,a.memory.textures++),K){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let Re=0;Re<E.mipmaps.length;Re++)k.__webglFramebuffer[fe][Re]=i.createFramebuffer()}else k.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)k.__webglFramebuffer[fe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(De)for(let fe=0,Re=ne.length;fe<Re;fe++){let we=n.get(ne[fe]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let fe=0;fe<ne.length;fe++){let Re=ne[fe];k.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[fe]);let we=o.convert(Re.format,Re.colorSpace),se=o.convert(Re.type),_e=M(Re.internalFormat,we,se,Re.colorSpace,C.isXRRenderTarget===!0),Ge=st(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,_e,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,k.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,E);for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)ie(k.__webglFramebuffer[fe][Re],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re);else ie(k.__webglFramebuffer[fe],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);p(E)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let fe=0,Re=ne.length;fe<Re;fe++){let we=ne[fe],se=n.get(we),_e=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_e=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,se.__webglTexture),Ee(_e,we),ie(k.__webglFramebuffer,C,we,i.COLOR_ATTACHMENT0+fe,_e,0),p(we)&&f(_e)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Ee(fe,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)ie(k.__webglFramebuffer[Re],C,E,i.COLOR_ATTACHMENT0,fe,Re);else ie(k.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,fe,0);p(E)&&f(fe),t.unbindTexture()}C.depthBuffer&&Pe(C)}function et(C){let E=C.textures;for(let k=0,Z=E.length;k<Z;k++){let ne=E[k];if(p(ne)){let K=b(C),De=n.get(ne).__webglTexture;t.bindTexture(K,De),f(K),t.unbindTexture()}}}let Ne=[],Le=[];function Se(C){if(C.samples>0){if(xe(C)===!1){let E=C.textures,k=C.width,Z=C.height,ne=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(C),fe=E.length>1;if(fe)for(let we=0;we<E.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Re=C.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let we=0;we<E.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);let se=n.get(E[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,ne,i.NEAREST),l===!0&&(Ne.length=0,Le.length=0,Ne.push(i.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(K),Le.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let we=0;we<E.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,De.__webglColorRenderbuffer[we]);let se=n.get(E[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function st(C){return Math.min(r.maxSamples,C.samples)}function xe(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(C){let E=a.render.frame;d.get(C)!==E&&(d.set(C,E),C.update())}function Ot(C,E){let k=C.colorSpace,Z=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Ui&&k!==Ei&&(Ye.getTransfer(k)===$e?(Z!==Gt||ne!==Bt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=y,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=_t,this.setupRenderTarget=D,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=xe}function mh(i,e){function t(n,r=Ei){let o,a=Ye.getTransfer(r);if(n===Bt)return i.UNSIGNED_BYTE;if(n===rr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===or)return i.UNSIGNED_SHORT_5_5_5_1;if(n===aa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ra)return i.BYTE;if(n===oa)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===nr)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Ht)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===la)return i.ALPHA;if(n===ca)return i.RGB;if(n===Gt)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===en)return i.DEPTH_STENCIL;if(n===ar)return i.RED;if(n===sr)return i.RED_INTEGER;if(n===fa)return i.RG;if(n===lr)return i.RG_INTEGER;if(n===cr)return i.RGBA_INTEGER;if(n===fr||n===dr||n===ur||n===hr)if(a===$e)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===fr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===fr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$r||n===Qr||n===eo||n===to)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===$r)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===no||n===ro)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===io||n===no)return a===$e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ro)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oo||n===ao||n===so||n===lo||n===co||n===fo||n===uo||n===ho||n===po||n===mo||n===go||n===_o||n===xo||n===vo)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===oo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ho)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===So||n===Eo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Mo)return a===$e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===So)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===To||n===bo||n===yo||n===Ao)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===To)return o.COMPRESSED_RED_RGTC1_EXT;if(n===bo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:km,fragmentShader:zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var es=class extends ri{constructor(e,t){super();let n=this,r=null,o=1,a=null,s="local-floor",l=1,c=null,d=null,u=null,h=null,g=null,m=null,x=typeof XRWebGLBinding<"u",p=new Qa,f={},b=t.getContextAttributes(),M=null,S=null,w=[],A=[],L=new ze,U=null,v=new Ut;v.viewport=new rt;let _=new Ut;_.viewport=new rt;let R=[v,_],y=new qa,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=w[z];return Y===void 0&&(Y=new Lr,w[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=w[z];return Y===void 0&&(Y=new Lr,w[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=w[z];return Y===void 0&&(Y=new Lr,w[z]=Y),Y.getHandSpace()};function O(z){let Y=A.indexOf(z.inputSource);if(Y===-1)return;let ie=w[Y];ie!==void 0&&(ie.update(z.inputSource,z.frame,c||a),ie.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let z=0;z<w.length;z++){let Y=A[z];Y!==null&&(A[z]=null,w[z].disconnect(Y))}P=null,F=null,p.reset();for(let z in f)delete f[z];e.setRenderTarget(M),g=null,h=null,u=null,r=null,S=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){s=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ge=null,oe=null;b.depth&&(oe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=b.stencil?en:Qi,ge=b.stencil?$i:mi);let Pe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:o};u=this.getBinding(),h=u.createProjectionLayer(Pe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new oi(h.textureWidth,h.textureHeight,{format:Gt,type:Bt,depthTexture:new Ir(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new oi(g.framebufferWidth,g.framebufferHeight,{format:Gt,type:Bt,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(s),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(z){for(let Y=0;Y<z.removed.length;Y++){let ie=z.removed[Y],ge=A.indexOf(ie);ge>=0&&(A[ge]=null,w[ge].disconnect(ie))}for(let Y=0;Y<z.added.length;Y++){let ie=z.added[Y],ge=A.indexOf(ie);if(ge===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=A.length){A.push(ie),ge=Pe;break}else if(A[Pe]===null){A[Pe]=ie,ge=Pe;break}if(ge===-1)break}let oe=w[ge];oe&&oe.connect(ie)}}let H=new G,ee=new G;function Q(z,Y,ie){H.setFromMatrixPosition(Y.matrixWorld),ee.setFromMatrixPosition(ie.matrixWorld);let ge=H.distanceTo(ee),oe=Y.projectionMatrix.elements,Pe=ie.projectionMatrix.elements,_t=oe[14]/(oe[10]-1),D=oe[14]/(oe[10]+1),et=(oe[9]+1)/oe[5],Ne=(oe[9]-1)/oe[5],Le=(oe[8]-1)/oe[0],Se=(Pe[8]+1)/Pe[0],st=_t*Le,xe=_t*Se,ke=ge/(-Le+Se),Ot=ke*-Le;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Ot),z.translateZ(ke),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),oe[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let wt=_t+ke,C=D+ke,E=st-Ot,k=xe+(ge-Ot),Z=et*D/C*wt,ne=Ne*D/C*wt;z.projectionMatrix.makePerspective(E,k,Z,ne,wt,C),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function me(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let Y=z.near,ie=z.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),y.near=_.near=v.near=Y,y.far=_.far=v.far=ie,(P!==y.near||F!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,F=y.far),y.layers.mask=z.layers.mask|6,v.layers.mask=y.layers.mask&3,_.layers.mask=y.layers.mask&5;let ge=z.parent,oe=y.cameras;me(y,ge);for(let Pe=0;Pe<oe.length;Pe++)me(oe[Pe],ge);oe.length===2?Q(y,v,_):y.projectionMatrix.copy(v.projectionMatrix),Ee(z,y,ge)};function Ee(z,Y,ie){ie===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(ie.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=qr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(y)},this.getCameraTexture=function(z){return f[z]};let W=null;function ce(z,Y){if(d=Y.getViewerPose(c||a),m=Y,d!==null){let ie=d.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let ge=!1;ie.length!==y.cameras.length&&(y.cameras.length=0,ge=!0);for(let D=0;D<ie.length;D++){let et=ie[D],Ne=null;if(g!==null)Ne=g.getViewport(et);else{let Se=u.getViewSubImage(h,et);Ne=Se.viewport,D===0&&(e.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(S))}let Le=R[D];Le===void 0&&(Le=new Ut,Le.layers.enable(D),Le.viewport=new rt,R[D]=Le),Le.matrix.fromArray(et.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(et.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),D===0&&(y.matrix.copy(Le.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ge===!0&&y.cameras.push(Le)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(ie[0]);D&&D.isValid&&D.texture&&p.init(D,r.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ie.length;D++){let et=ie[D].camera;if(et){let Ne=f[et];Ne||(Ne=new Fr,f[et]=Ne);let Le=u.getCameraImage(et);Ne.sourceTexture=Le}}}}for(let ie=0;ie<w.length;ie++){let ge=A[ie],oe=w[ie];ge!==null&&oe!==void 0&&oe.update(ge,Y,c||a)}W&&W(z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let te=new Ya;te.setAnimationLoop(ce),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}};var Kn=new qt,Wm=new je;function gh(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Na(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,b,M,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(p,f):f.isMeshToonMaterial?(o(p,f),u(p,f)):f.isMeshPhongMaterial?(o(p,f),d(p,f)):f.isMeshStandardMaterial?(o(p,f),h(p,f),f.isMeshPhysicalMaterial&&g(p,f,S)):f.isMeshMatcapMaterial?(o(p,f),m(p,f)):f.isMeshDepthMaterial?o(p,f):f.isMeshDistanceMaterial?(o(p,f),x(p,f)):f.isMeshNormalMaterial?o(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&s(p,f)):f.isPointsMaterial?l(p,f,b,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===St&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===St&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let b=e.get(f),M=b.envMap,S=b.envMapRotation;M&&(p.envMap.value=M,Kn.copy(S),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),p.envMapRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Kn)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function s(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,b,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*b,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function d(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,b){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===St&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let b=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function _h(i,e,t,n){let r={},o={},a=[],s=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let S=M.program;n.uniformBlockBinding(b,S)}function c(b,M){let S=r[b.id];S===void 0&&(m(b),S=d(b),r[b.id]=S,b.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(b,w);let A=e.render.frame;o[b.id]!==A&&(h(b),o[b.id]=A)}function d(b){let M=u();b.__bindingPointIndex=M;let S=i.createBuffer(),w=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function u(){for(let b=0;b<s;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let M=r[b.id],S=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,L=S.length;A<L;A++){let U=Array.isArray(S[A])?S[A]:[S[A]];for(let v=0,_=U.length;v<_;v++){let R=U[v];if(g(R,A,v,w)===!0){let y=R.__offset,P=Array.isArray(R.value)?R.value:[R.value],F=0;for(let O=0;O<P.length;O++){let V=P[O],j=x(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,y+F,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,y,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(b,M,S,w){let A=b.value,L=M+"_"+S;if(w[L]===void 0)return typeof A=="number"||typeof A=="boolean"?w[L]=A:w[L]=A.clone(),!0;{let U=w[L];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return w[L]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function m(b){let M=b.uniforms,S=0,w=16;for(let L=0,U=M.length;L<U;L++){let v=Array.isArray(M[L])?M[L]:[M[L]];for(let _=0,R=v.length;_<R;_++){let y=v[_],P=Array.isArray(y.value)?y.value:[y.value];for(let F=0,O=P.length;F<O;F++){let V=P[F],j=x(V),H=S%w,ee=H%j.boundary,Q=H+ee;S+=ee,Q!==0&&w-Q<j.storage&&(S+=w-Q),y.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=S,S+=j.storage}}}let A=S%w;return A>0&&(S+=w-A),b.__size=S,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){let M=b.target;M.removeEventListener("dispose",p);let S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete o[M.id]}function f(){for(let b in r)i.deleteBuffer(r[b]);a=[],r={},o={}}return{bind:l,update:c,dispose:f}}var Vo=class{constructor(e={}){let{canvas:t=uc(),context:n=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,w=!1;this._outputColorSpace=Et;let A=0,L=0,U=null,v=-1,_=null,R=new rt,y=new rt,P=null,F=new be(0),O=0,V=t.width,j=t.height,H=1,ee=null,Q=null,me=new rt(0,0,V,j),Ee=new rt(0,0,V,j),W=!1,ce=new _i,te=!1,z=!1,Y=new je,ie=new G,ge=new rt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function _t(){return U===null?H:1}let D=n;function et(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){let N="webgl2";if(D=et(N,T),D===null)throw et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ne,Le,Se,st,xe,ke,Ot,wt,C,E,k,Z,ne,K,De,fe,Re,we,se,_e,Ge,Ce,he,Xe;function I(){Ne=new Lu(D),Ne.init(),Ce=new mh(D,Ne),Le=new Eu(D,Ne,e,Ce),Se=new hh(D,Ne),Le.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),st=new Fu(D),xe=new nh,ke=new ph(D,Ne,Se,xe,Le,Ce,st),Ot=new bu(S),wt=new Du(S),C=new Bc(D),he=new Mu(D,C),E=new Uu(D,C,st,he),k=new Ou(D,E,C,st),se=new Nu(D,Le,ke),fe=new Tu(xe),Z=new ih(S,Ot,wt,Ne,Le,he,fe),ne=new gh(S,xe),K=new ah,De=new ch(Ne),we=new vu(S,Ot,wt,Se,k,g,l),Re=new uh(S,k,Le),Xe=new _h(D,st,Le,Se),_e=new Su(D,Ne,st),Ge=new Iu(D,Ne,st),st.programs=Z.programs,S.capabilities=Le,S.extensions=Ne,S.properties=xe,S.renderLists=K,S.shadowMap=Re,S.state=Se,S.info=st}I();let le=new es(S,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(V,j,!1))},this.getSize=function(T){return T.set(V,j)},this.setSize=function(T,N,X=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,j=N,t.width=Math.floor(T*H),t.height=Math.floor(N*H),X===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(V*H,j*H).floor()},this.setDrawingBufferSize=function(T,N,X){V=T,j=N,H=X,t.width=Math.floor(T*X),t.height=Math.floor(N*X),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(me)},this.setViewport=function(T,N,X,q){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,N,X,q),Se.viewport(R.copy(me).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,N,X,q){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,N,X,q),Se.scissor(y.copy(Ee).multiplyScalar(H).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(T){Se.setScissorTest(W=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){Q=T},this.getClearColor=function(T){return T.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,X=!0){let q=0;if(T){let B=!1;if(U!==null){let ae=U.texture.format;B=ae===cr||ae===lr||ae===sr}if(B){let ae=U.texture.type,pe=ae===Bt||ae===mi||ae===Ji||ae===$i||ae===rr||ae===or,ye=we.getClearColor(),ve=we.getClearAlpha(),Be=ye.r,Ve=ye.g,Ue=ye.b;pe?(m[0]=Be,m[1]=Ve,m[2]=Ue,m[3]=ve,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Be,x[1]=Ve,x[2]=Ue,x[3]=ve,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}N&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",re,!1),we.dispose(),K.dispose(),De.dispose(),xe.dispose(),Ot.dispose(),wt.dispose(),k.dispose(),he.dispose(),Xe.dispose(),Z.dispose(),le.dispose(),le.removeEventListener("sessionstart",Vi),le.removeEventListener("sessionend",ul),Un.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=st.autoReset,N=Re.enabled,X=Re.autoUpdate,q=Re.needsUpdate,B=Re.type;I(),st.autoReset=T,Re.enabled=N,Re.autoUpdate=X,Re.needsUpdate=q,Re.type=B}function re(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $(T){let N=T.target;N.removeEventListener("dispose",$),Ae(N)}function Ae(T){We(T),xe.remove(T)}function We(T){let N=xe.get(T).programs;N!==void 0&&(N.forEach(function(X){Z.releaseProgram(X)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,X,q,B,ae){N===null&&(N=oe);let pe=B.isMesh&&B.matrixWorld.determinant()<0,ye=Nh(T,N,X,q,B);Se.setMaterial(q,pe);let ve=X.index,Be=1;if(q.wireframe===!0){if(ve=E.getWireframeAttribute(X),ve===void 0)return;Be=2}let Ve=X.drawRange,Ue=X.attributes.position,Ze=Ve.start*Be,ft=(Ve.start+Ve.count)*Be;ae!==null&&(Ze=Math.max(Ze,ae.start*Be),ft=Math.min(ft,(ae.start+ae.count)*Be)),ve!==null?(Ze=Math.max(Ze,0),ft=Math.min(ft,ve.count)):Ue!=null&&(Ze=Math.max(Ze,0),ft=Math.min(ft,Ue.count));let At=ft-Ze;if(At<0||At===1/0)return;he.setup(B,q,ye,X,ve);let pt,dt=_e;if(ve!==null&&(pt=C.get(ve),dt=Ge,dt.setIndex(pt)),B.isMesh)q.wireframe===!0?(Se.setLineWidth(q.wireframeLinewidth*_t()),dt.setMode(D.LINES)):dt.setMode(D.TRIANGLES);else if(B.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),Se.setLineWidth(Fe*_t()),B.isLineSegments?dt.setMode(D.LINES):B.isLineLoop?dt.setMode(D.LINE_LOOP):dt.setMode(D.LINE_STRIP)}else B.isPoints?dt.setMode(D.POINTS):B.isSprite&&dt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)gn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))dt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Fe=B._multiDrawStarts,xt=B._multiDrawCounts,tt=B._multiDrawCount,di=ve?C.get(ve).bytesPerElement:1,tr=xe.get(q).currentProgram.getUniforms();for(let ui=0;ui<tt;ui++)tr.setValue(D,"_gl_DrawID",ui),dt.render(Fe[ui]/di,xt[ui])}else if(B.isInstancedMesh)dt.renderInstances(Ze,At,B.count);else if(X.isInstancedBufferGeometry){let Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,xt=Math.min(X.instanceCount,Fe);dt.renderInstances(Ze,At,xt)}else dt.render(Ze,At)};function ht(T,N,X){T.transparent===!0&&T.side===Wt&&T.forceSinglePass===!1?(T.side=St,T.needsUpdate=!0,Wo(T,N,X),T.side=pi,T.needsUpdate=!0,Wo(T,N,X),T.side=Wt):Wo(T,N,X)}this.compile=function(T,N,X=null){X===null&&(X=T),f=De.get(X),f.init(N),M.push(f),X.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),T!==X&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let q=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ae=B.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){let ye=ae[pe];ht(ye,X,B),q.add(ye)}else ht(ae,X,B),q.add(ae)}),f=M.pop(),q},this.compileAsync=function(T,N,X=null){let q=this.compile(T,N,X);return new Promise(B=>{function ae(){if(q.forEach(function(pe){xe.get(pe).currentProgram.isReady()&&q.delete(pe)}),q.size===0){B(T);return}setTimeout(ae,10)}Ne.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let nt=null;function Yi(T){nt&&nt(T)}function Vi(){Un.stop()}function ul(){Un.start()}let Un=new Ya;Un.setAnimationLoop(Yi),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(T){nt=T,le.setAnimationLoop(T),T===null?Un.stop():Un.start()},le.addEventListener("sessionstart",Vi),le.addEventListener("sessionend",ul),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,N,U),f=De.get(T,M.length),f.init(N),M.push(f),Y.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ce.setFromProjectionMatrix(Y,Wi,N.reversedDepth),z=this.localClippingEnabled,te=fe.init(this.clippingPlanes,z),p=K.get(T,b.length),p.init(),b.push(p),le.enabled===!0&&le.isPresenting===!0){let ae=S.xr.getDepthSensingMesh();ae!==null&&ls(ae,N,-1/0,S.sortObjects)}ls(T,N,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(ee,Q),Pe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Pe&&we.addToRenderList(p,T),this.info.render.frame++,te===!0&&fe.beginShadows();let X=f.state.shadowsArray;Re.render(X,T,N),te===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,B=p.transmissive;if(f.setupLights(),N.isArrayCamera){let ae=N.cameras;if(B.length>0)for(let pe=0,ye=ae.length;pe<ye;pe++){let ve=ae[pe];pl(q,B,T,ve)}Pe&&we.render(T);for(let pe=0,ye=ae.length;pe<ye;pe++){let ve=ae[pe];hl(p,T,ve,ve.viewport)}}else B.length>0&&pl(q,B,T,N),Pe&&we.render(T),hl(p,T,N);U!==null&&L===0&&(ke.updateMultisampleRenderTarget(U),ke.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(S,T,N),he.resetDefaultState(),v=-1,_=null,M.pop(),M.length>0?(f=M[M.length-1],te===!0&&fe.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function ls(T,N,X,q){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ce.intersectsSprite(T)){q&&ge.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Y);let pe=k.update(T),ye=T.material;ye.visible&&p.push(T,pe,ye,X,ge.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ce.intersectsObject(T))){let pe=k.update(T),ye=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ge.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ge.copy(pe.boundingSphere.center)),ge.applyMatrix4(T.matrixWorld).applyMatrix4(Y)),Array.isArray(ye)){let ve=pe.groups;for(let Be=0,Ve=ve.length;Be<Ve;Be++){let Ue=ve[Be],Ze=ye[Ue.materialIndex];Ze&&Ze.visible&&p.push(T,pe,Ze,X,ge.z,Ue)}}else ye.visible&&p.push(T,pe,ye,X,ge.z,null)}}let ae=T.children;for(let pe=0,ye=ae.length;pe<ye;pe++)ls(ae[pe],N,X,q)}function hl(T,N,X,q){let B=T.opaque,ae=T.transmissive,pe=T.transparent;f.setupLightsView(X),te===!0&&fe.setGlobalState(S.clippingPlanes,X),q&&Se.viewport(R.copy(q)),B.length>0&&zo(B,N,X),ae.length>0&&zo(ae,N,X),pe.length>0&&zo(pe,N,X),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function pl(T,N,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new oi(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?zi:Bt,minFilter:Li,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let ae=f.state.transmissionRenderTarget[q.id],pe=q.viewport||R;ae.setSize(pe.z*S.transmissionResolutionScale,pe.w*S.transmissionResolutionScale);let ye=S.getRenderTarget(),ve=S.getActiveCubeFace(),Be=S.getActiveMipmapLevel();S.setRenderTarget(ae),S.getClearColor(F),O=S.getClearAlpha(),O<1&&S.setClearColor(16777215,.5),S.clear(),Pe&&we.render(X);let Ve=S.toneMapping;S.toneMapping=Si;let Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),te===!0&&fe.setGlobalState(S.clippingPlanes,q),zo(T,X,q),ke.updateMultisampleRenderTarget(ae),ke.updateRenderTargetMipmap(ae),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ft=0,At=N.length;ft<At;ft++){let pt=N[ft],dt=pt.object,Fe=pt.geometry,xt=pt.material,tt=pt.group;if(xt.side===Wt&&dt.layers.test(q.layers)){let di=xt.side;xt.side=St,xt.needsUpdate=!0,ml(dt,X,q,Fe,xt,tt),xt.side=di,xt.needsUpdate=!0,Ze=!0}}Ze===!0&&(ke.updateMultisampleRenderTarget(ae),ke.updateRenderTargetMipmap(ae))}S.setRenderTarget(ye,ve,Be),S.setClearColor(F,O),Ue!==void 0&&(q.viewport=Ue),S.toneMapping=Ve}function zo(T,N,X){let q=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ae=T.length;B<ae;B++){let pe=T[B],ye=pe.object,ve=pe.geometry,Be=pe.group,Ve=pe.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),ye.layers.test(X.layers)&&ml(ye,N,X,ve,Ve,Be)}}function ml(T,N,X,q,B,ae){T.onBeforeRender(S,N,X,q,B,ae),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(S,N,X,q,T,ae),B.transparent===!0&&B.side===Wt&&B.forceSinglePass===!1?(B.side=St,B.needsUpdate=!0,S.renderBufferDirect(X,N,q,B,T,ae),B.side=pi,B.needsUpdate=!0,S.renderBufferDirect(X,N,q,B,T,ae),B.side=Wt):S.renderBufferDirect(X,N,q,B,T,ae),T.onAfterRender(S,N,X,q,B,ae)}function Wo(T,N,X){N.isScene!==!0&&(N=oe);let q=xe.get(T),B=f.state.lights,ae=f.state.shadowsArray,pe=B.state.version,ye=Z.getParameters(T,B.state,ae,N,X),ve=Z.getProgramCacheKey(ye),Be=q.programs;q.environment=T.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(T.isMeshStandardMaterial?wt:Ot).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",$),Be=new Map,q.programs=Be);let Ve=Be.get(ve);if(Ve!==void 0){if(q.currentProgram===Ve&&q.lightsStateVersion===pe)return _l(T,ye),Ve}else ye.uniforms=Z.getUniforms(T),T.onBeforeCompile(ye,S),Ve=Z.acquireProgram(ye,ve),Be.set(ve,Ve),q.uniforms=ye.uniforms;let Ue=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=fe.uniform),_l(T,ye),q.needsLights=Bh(T),q.lightsStateVersion=pe,q.needsLights&&(Ue.ambientLightColor.value=B.state.ambient,Ue.lightProbe.value=B.state.probe,Ue.directionalLights.value=B.state.directional,Ue.directionalLightShadows.value=B.state.directionalShadow,Ue.spotLights.value=B.state.spot,Ue.spotLightShadows.value=B.state.spotShadow,Ue.rectAreaLights.value=B.state.rectArea,Ue.ltc_1.value=B.state.rectAreaLTC1,Ue.ltc_2.value=B.state.rectAreaLTC2,Ue.pointLights.value=B.state.point,Ue.pointLightShadows.value=B.state.pointShadow,Ue.hemisphereLights.value=B.state.hemi,Ue.directionalShadowMap.value=B.state.directionalShadowMap,Ue.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ue.spotShadowMap.value=B.state.spotShadowMap,Ue.spotLightMatrix.value=B.state.spotLightMatrix,Ue.spotLightMap.value=B.state.spotLightMap,Ue.pointShadowMap.value=B.state.pointShadowMap,Ue.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Ve,q.uniformsList=null,Ve}function gl(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=An.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function _l(T,N){let X=xe.get(T);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Nh(T,N,X,q,B){N.isScene!==!0&&(N=oe),ke.resetTextureUnits();let ae=N.fog,pe=q.isMeshStandardMaterial?N.environment:null,ye=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ui,ve=(q.isMeshStandardMaterial?wt:Ot).get(q.envMap||pe),Be=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ve=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!X.morphAttributes.position,Ze=!!X.morphAttributes.normal,ft=!!X.morphAttributes.color,At=Si;q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(At=S.toneMapping);let pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=pt!==void 0?pt.length:0,Fe=xe.get(q),xt=f.state.lights;if(te===!0&&(z===!0||T!==_)){let Jt=T===_&&q.id===v;fe.setState(q,T,Jt)}let tt=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==xt.state.version||Fe.outputColorSpace!==ye||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==ve||q.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==fe.numPlanes||Fe.numIntersection!==fe.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==Ve||Fe.morphTargets!==Ue||Fe.morphNormals!==Ze||Fe.morphColors!==ft||Fe.toneMapping!==At||Fe.morphTargetsCount!==dt)&&(tt=!0):(tt=!0,Fe.__version=q.version);let di=Fe.currentProgram;tt===!0&&(di=Wo(q,N,B));let tr=!1,ui=!1,Xr=!1,vt=di.getUniforms(),xi=Fe.uniforms;if(Se.useProgram(di.program)&&(tr=!0,ui=!0,Xr=!0),q.id!==v&&(v=q.id,ui=!0),tr||_!==T){Se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",T.projectionMatrix),vt.setValue(D,"viewMatrix",T.matrixWorldInverse);let ii=vt.map.cameraPosition;ii!==void 0&&ii.setValue(D,ie.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&vt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,ui=!0,Xr=!0)}if(B.isSkinnedMesh){vt.setOptional(D,B,"bindMatrix"),vt.setOptional(D,B,"bindMatrixInverse");let Jt=B.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),vt.setValue(D,"boneTexture",Jt.boneTexture,ke))}B.isBatchedMesh&&(vt.setOptional(D,B,"batchingTexture"),vt.setValue(D,"batchingTexture",B._matricesTexture,ke),vt.setOptional(D,B,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",B._indirectTexture,ke),vt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",B._colorsTexture,ke));let vi=X.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&se.update(B,X,di),(ui||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,vt.setValue(D,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(xi.envMap.value=ve,xi.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(xi.envMapIntensity.value=N.environmentIntensity),ui&&(vt.setValue(D,"toneMappingExposure",S.toneMappingExposure),Fe.needsLights&&Oh(xi,Xr),ae&&q.fog===!0&&ne.refreshFogUniforms(xi,ae),ne.refreshMaterialUniforms(xi,q,H,j,f.state.transmissionRenderTarget[T.id]),An.upload(D,gl(Fe),xi,ke)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(An.upload(D,gl(Fe),xi,ke),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&vt.setValue(D,"center",B.center),vt.setValue(D,"modelViewMatrix",B.modelViewMatrix),vt.setValue(D,"normalMatrix",B.normalMatrix),vt.setValue(D,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Jt=q.uniformsGroups;for(let ii=0,cs=Jt.length;ii<cs;ii++){let In=Jt[ii];Xe.update(In,di),Xe.bind(In,di)}}return di}function Oh(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Bh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,N,X){let q=xe.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),xe.get(T.texture).__webglTexture=N,xe.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let X=xe.get(T);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0};let Gh=D.createFramebuffer();this.setRenderTarget=function(T,N=0,X=0){U=T,A=N,L=X;let q=!0,B=null,ae=!1,pe=!1;if(T){let ve=xe.get(T);if(ve.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(ve.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(ve.__hasExternalTextures)ke.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ue=T.depthTexture;if(ve.__boundDepthTexture!==Ue){if(Ue!==null&&xe.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}let Be=T.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(pe=!0);let Ve=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?B=Ve[N][X]:B=Ve[N],ae=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?B=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?B=Ve[X]:B=Ve,R.copy(T.viewport),y.copy(T.scissor),P=T.scissorTest}else R.copy(me).multiplyScalar(H).floor(),y.copy(Ee).multiplyScalar(H).floor(),P=W;if(X!==0&&(B=Gh),Se.bindFramebuffer(D.FRAMEBUFFER,B)&&q&&Se.drawBuffers(T,B),Se.viewport(R),Se.scissor(y),Se.setScissorTest(P),ae){let ve=xe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,X)}else if(pe){let ve=N;for(let Be=0;Be<T.textures.length;Be++){let Ve=xe.get(T.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,X,ve)}}else if(T!==null&&X!==0){let ve=xe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,X)}v=-1},this.readRenderTargetPixels=function(T,N,X,q,B,ae,pe,ye=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){Se.bindFramebuffer(D.FRAMEBUFFER,ve);try{let Be=T.textures[ye],Ve=Be.format,Ue=Be.type;if(!Le.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-q&&X>=0&&X<=T.height-B&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ye),D.readPixels(N,X,q,B,Ce.convert(Ve),Ce.convert(Ue),ae))}finally{let Be=U!==null?xe.get(U).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,N,X,q,B,ae,pe,ye=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve)if(N>=0&&N<=T.width-q&&X>=0&&X<=T.height-B){Se.bindFramebuffer(D.FRAMEBUFFER,ve);let Be=T.textures[ye],Ve=Be.format,Ue=Be.type;if(!Le.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,ae.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ye),D.readPixels(N,X,q,B,Ce.convert(Ve),Ce.convert(Ue),0);let ft=U!==null?xe.get(U).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,ft);let At=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await hc(D,At,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ae),D.deleteBuffer(Ze),D.deleteSync(At),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,X=0){let q=Math.pow(2,-X),B=Math.floor(T.image.width*q),ae=Math.floor(T.image.height*q),pe=N!==null?N.x:0,ye=N!==null?N.y:0;ke.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,pe,ye,B,ae),Se.unbindTexture()};let Vh=D.createFramebuffer(),Hh=D.createFramebuffer();this.copyTextureToTexture=function(T,N,X=null,q=null,B=0,ae=null){ae===null&&(B!==0?(gn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let pe,ye,ve,Be,Ve,Ue,Ze,ft,At,pt=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(X!==null)pe=X.max.x-X.min.x,ye=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,Ve=X.min.y,Ue=X.isBox3?X.min.z:0;else{let vi=Math.pow(2,-B);pe=Math.floor(pt.width*vi),ye=Math.floor(pt.height*vi),T.isDataArrayTexture?ve=pt.depth:T.isData3DTexture?ve=Math.floor(pt.depth*vi):ve=1,Be=0,Ve=0,Ue=0}q!==null?(Ze=q.x,ft=q.y,At=q.z):(Ze=0,ft=0,At=0);let dt=Ce.convert(N.format),Fe=Ce.convert(N.type),xt;N.isData3DTexture?(ke.setTexture3D(N,0),xt=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ke.setTexture2DArray(N,0),xt=D.TEXTURE_2D_ARRAY):(ke.setTexture2D(N,0),xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let tt=D.getParameter(D.UNPACK_ROW_LENGTH),di=D.getParameter(D.UNPACK_IMAGE_HEIGHT),tr=D.getParameter(D.UNPACK_SKIP_PIXELS),ui=D.getParameter(D.UNPACK_SKIP_ROWS),Xr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ue);let vt=T.isDataArrayTexture||T.isData3DTexture,xi=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let vi=xe.get(T),Jt=xe.get(N),ii=xe.get(vi.__renderTarget),cs=xe.get(Jt.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,ii.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,cs.__webglFramebuffer);for(let In=0;In<ve;In++)vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(T).__webglTexture,B,Ue+In),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(N).__webglTexture,ae,At+In)),D.blitFramebuffer(Be,Ve,pe,ye,Ze,ft,pe,ye,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||xe.has(T)){let vi=xe.get(T),Jt=xe.get(N);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Vh),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hh);for(let ii=0;ii<ve;ii++)vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vi.__webglTexture,B,Ue+ii):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vi.__webglTexture,B),xi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,ae,At+ii):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,ae),B!==0?D.blitFramebuffer(Be,Ve,pe,ye,Ze,ft,pe,ye,D.COLOR_BUFFER_BIT,D.NEAREST):xi?D.copyTexSubImage3D(xt,ae,Ze,ft,At+ii,Be,Ve,pe,ye):D.copyTexSubImage2D(xt,ae,Ze,ft,Be,Ve,pe,ye);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xi?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(xt,ae,Ze,ft,At,pe,ye,ve,dt,Fe,pt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(xt,ae,Ze,ft,At,pe,ye,ve,dt,pt.data):D.texSubImage3D(xt,ae,Ze,ft,At,pe,ye,ve,dt,Fe,pt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ae,Ze,ft,pe,ye,dt,Fe,pt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ae,Ze,ft,pt.width,pt.height,dt,pt.data):D.texSubImage2D(D.TEXTURE_2D,ae,Ze,ft,pe,ye,dt,Fe,pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,tt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,di),D.pixelStorei(D.UNPACK_SKIP_PIXELS,tr),D.pixelStorei(D.UNPACK_SKIP_ROWS,ui),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xr),ae===0&&N.generateMipmaps&&D.generateMipmap(xt),Se.unbindTexture()},this.initRenderTarget=function(T){xe.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){A=0,L=0,U=null,Se.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var wn=[["Shell","hp","hp","IBM","UniCredit","AWS",16119284,15861785],["PETRONAS","star","PETRONAS","INEOS","adidas","CrowdStrike",1251104,1119515],["Chrome","mastercard","McLaren","OKX","Dell","Google",1118742,1052950],["ORACLE","Bull","ORACLE","Ford","Mobil 1","TAG HEUER",1588664,1326016],["aramco","HONDA","aramco","Cognizant","JCB","Valvoline",27489,26453],["BWT","ALPINE","BWT","BWT","E-TECH","MSC",1856223,16751307],["HAAS","GR","TOYOTA","HAAS","GR","TOYOTA",15987699,15015466],["VISA","Bull","VISA","Cash App","Ford","HUGO",16777215,1063901],["Atlassian","W","Atlassian","Gulf","KOMATSU","DURACELL",1193392,1190293],["Revolut","rings","rings","Audi","adidas","Revolut",1579034,1250326],["TWG AI","Cadillac","CADILLAC","IFS","TWG","Tommy Hilfiger",1184534,1118741]],Rn=i=>"#"+i.toString(16).padStart(6,"0"),yt="#0b0e16",Ke="#ffffff",Bi="#ef1122",Xm="#0059c5";function Ct(i,e,t,n,r,o){i.fillStyle=e,i.fillRect(t,n,r,o)}function ai(i,e,...t){i.fillStyle=e,i.beginPath();for(let n=0;n<t.length;n+=2)i.lineTo(t[n],t[n+1]);i.closePath(),i.fill()}function zt(i,e,t,n,r,o=0){i.beginPath(),i.arc(t,n,r,0,Math.PI*2),o?(i.strokeStyle=e,i.lineWidth=o,i.stroke()):(i.fillStyle=e,i.fill())}var il=new WeakSet;function it(i,e,t,n,r,o,a,s=!1,l=800){i.save(),i.translate(t,n),il.has(i)&&i.scale(-1,1),i.font=(s?"italic ":"")+l+' 100px Arial, "Liberation Sans", "DejaVu Sans", sans-serif',i.textAlign="center",i.textBaseline="alphabetic";let c=i.measureText(e),d=c.actualBoundingBoxAscent||72,u=c.actualBoundingBoxDescent||0;i.scale(r/c.width,o/(d+u)),i.fillStyle=a,i.fillText(e,0,(d-u)*.5),i.restore()}function xh(i,e,t,n,r,o,a=Ke){if(i.save(),i.translate(t,n),i.scale(r/100,o/100),e==="hp")zt(i,Ke,0,0,50),zt(i,"#0096db",0,0,48),it(i,"hp",-1,0,74,79,Ke,!0,700);else if(e==="Shell"){zt(i,Ke,0,-5,48),zt(i,Bi,0,-5,45),zt(i,"#ffd820",0,-6,39),ai(i,Bi,-47,1,-33,44,33,44,47,1,0,-4),ai(i,"#ffd820",-39,-4,-28,36,28,36,39,-4);for(let s=-3;s<=3;s++)i.save(),i.translate(0,37),i.rotate(s*.206),ai(i,Bi,0,-73,-2,-9,2,-9),i.restore()}else if(e==="star"){zt(i,a,0,0,46,5);for(let s=0;s<3;s++)ai(i,a,0,-48,-7,2,0,8,7,2),i.rotate(Math.PI*2/3)}else if(e==="rings")for(let s=-1.5;s<=1.5;s++)zt(i,a,23*s,0,14,3.4);else if(e==="Bull"){zt(i,"#ffca0c",0,0,39);for(let s of[1.06,1])i.save(),i.scale(s,s),ai(i,s===1?Bi:"#ffda28",-47,0,-36,-9,-25,-8,-11,-21,3,-19,30,-9,44,-20,35,1,17,4,8,15,-4,11,-18,29,-10,11,-30,7,-45,11,-37,6),i.restore()}else if(e==="mastercard")zt(i,"#ed001b",-17,-5,27),zt(i,"#ff9d00",17,-5,27),i.save(),i.beginPath(),i.arc(-17,-5,27,0,7),i.clip(),zt(i,"#ff5c00",17,-5,27),i.restore(),it(i,e,0,34,97,15,a,!1,500);else if(e==="Chrome"){let s=["#ea4235","#fbbc05","#31a853"];for(let l=0;l<3;l++)i.fillStyle=s[l],i.beginPath(),i.moveTo(-38,-9),i.arc(-38,0,11,-2.6,-.45),i.fill(),i.translate(-38,0),i.rotate(2*Math.PI/3),i.translate(38,0);zt(i,Ke,-38,0,6),zt(i,"#3685f8",-38,0,5),it(i,e,13,0,73,56,a,!1,600)}else e==="Ford"?(i.scale(1,.53),zt(i,Ke,0,0,49),zt(i,"#09288f",0,0,45),it(i,e,0,0,70,55,Ke,!0)):e==="GR"?(Ct(i,yt,-49,-41,98,82),ai(i,Bi,0,40,14,-40,49,-40,49,40),it(i,"GR",0,0,83,60,Ke,!0)):e==="Gulf"?(zt(i,Ke,0,0,46),zt(i,"#ff751e",0,0,43),Ct(i,Ke,-47,-15,94,30),it(i,"Gulf",0,0,74,26,"#102c61")):e==="Atlassian"?(ai(i,a,-50,30,-45,-21,-42,30),ai(i,a,-42,30,-46,-12,-42,-37,-35,30),it(i,"ATLASSIAN",9,0,81,67,a)):e==="IBM"?it(i,e,0,0,95,72,a):e==="BWT"?(i.lineWidth=1.4,it(i,e,0,0,94,72,Ke),it(i,e,0,0,92,66,"#044da0")):it(i,e,0,0,94,68,a,["VISA","HAAS","W","IFS","adidas"].includes(e),["ORACLE","ALPINE","CADILLAC","PETRONAS"].includes(e)?600:900);i.restore()}var qm={pod:[1024,256],cover:[1024,384],end:[384,384],front:[512,224],nose:[256,1024],wing:[512,128],cowl:[256,256]};function ts(i,e,t,n,r,o,a,s=0,l=!1){let c=e.id,d=wn[c],u=Rn(e.color),h=Rn(d[6]),g=Rn(e.trim),m=Rn(d[7]),[x,p]=qm[t],b=[2,6,7,9].includes(c)?yt:Ke;i.save(),i.translate(n,r),i.scale(o/x,a/p),i.beginPath(),i.rect(0,0,x,p),i.clip();let M=A=>Ct(i,A,0,0,x,p),S=(A,...L)=>xh(i,A,...L),w=(A,...L)=>ai(i,A,...L);if(t==="pod"){if(M(u),c===0)w("#b10418",0,198,620,148,1024,6,1024,256,0,256),w(Bi,0,198,640,146,1024,90,1024,233,0,240),S("Shell",278,111,109,133),it(i,"UniCredit",472,94,206,54,Ke),it(i,"IBM",110,116,107,42,Ke);else if(c===1)M(yt),w(u,0,0,860,0,415,38,0,71),w(g,0,70,340,42,935,0,724,37,0,92),S("PETRONAS",368,127,421,71),it(i,"adidas",93,142,94,26,Ke,!0);else if(c===2)M(yt),w(u,0,0,1e3,0,630,41,218,67,0,38),w(u,0,148,223,187,761,149,1024,0,1024,256,0,256),S("Chrome",342,117,345,88);else if(c===3)w("#101854",0,230,686,146,900,2,1024,0,1024,256,0,256),w(Ke,0,64,600,24,895,0,566,34,0,77),S("ORACLE",330,112,440,85),it(i,"Mobil 1",309,177,139,25,Ke);else if(c===4)S("aramco",342,93,423,93),it(i,"Cognizant",342,165,195,32,Ke);else if(c===5)w(g,0,0,725,0,587,132,412,191,0,240),S("BWT",306,101,353,159);else if(c===6)w(Bi,0,241,550,133,855,0,1024,0,1024,256,0,256),S("HAAS",313,94,382,114,Bi);else if(c===7)w(g,0,0,924,0,701,69,428,118,0,219),S("VISA",256,78,305,109),it(i,"Cash App",437,143,167,33,yt);else if(c===8)w("#0b1645",0,0,635,0,332,200,0,236),S("Atlassian",311,100,436,84),it(i,"KOMATSU",270,171,154,27,Ke);else if(c===9)w(yt,0,168,212,191,694,18,854,0,1024,0,1024,256,0,256),w(g,0,160,212,178,694,12,754,0,213,191,0,175),S("Revolut",295,93,323,110,yt);else{M(l?Ke:"#15161a");for(let A=0;A<9;A++)w("#707275",480+A*33,260,677+A*33,0,695+A*33,0,495+A*33,260);S("TWG AI",316,121,355,87,l?yt:Ke)}w(yt,0,232,535,186,889,84,1024,66,1024,256,0,256),w(g,0,224,548,179,916,69,995,65,535,190,0,239)}else if(t==="cover")if(M(h),c===0)w(u,0,259,320,173,740,63,1024,0,1024,384,0,384),w("#008051",0,234,363,146,660,75,391,148,0,245),S("hp",248,102,132,126),it(i,"SCUDERIA FERRARI",522,164,212,25,Ke,!0);else if(c===1){for(let A=0;A<5;A++)for(let L=0;L<10;L++)S("star",48+83*L+A%2*35,21+50*A,31,29,"#535969");S("star",252,123,155,152),w(g,0,316,546,195,955,133,1024,135,521,212,0,341)}else c===2?(w(u,0,223,489,131,832,17,1024,0,1024,384,0,384),S("mastercard",249,93,162,153)):c===3||c===7?(c===7?w(g,0,301,670,81,1024,0,1024,384,0,384):w("#0b1f74",0,205,612,127,1024,35,1024,384,0,384),S("Bull",279,123,377,214),it(i,"Red Bull",509,173,173,42,c===3?Ke:Bi,!0)):c===4?(S("HONDA",271,112,234,54),it(i,"ASTON MARTIN",265,169,218,24,Ke)):c===5?(S("ALPINE",277,107,305,72),w(g,0,271,237,257,1024,0,1024,157,0,340)):c===6?(w(Bi,0,306,1024,0,1024,384,0,384),S("GR",280,109,139,128),it(i,"TOYOTA",476,126,158,33,yt)):c===8?(w(Ke,0,175,438,182,1024,41,1024,260,33,260),S("W",257,106,175,139),it(i,"DURACELL",286,212,237,38,yt)):c===9?(w(g,441,0,812,0,464,384,113,384),S("rings",244,119,227,222)):(M(l?Ke:yt),S("Cadillac",274,113,249,85,l?yt:Ke),w("#898989",323,274,1024,0,1024,11,330,289));else if(t==="wing"){M(m),c===0?(S("hp",56,62,94,94),it(i,"FERRARI",240,62,245,53,Ke,!0)):c===9?S("rings",216,62,250,248,g):S(d[2],213,61,349,99),Ct(i,g,0,120,512,8),w(c===10?Ke:yt,417,0,512,0,512,128,386,128),s&&it(i,String(s),458,65,String(s).length===1?39:79,73,c===10?yt:Ke,!0,900);let A=i.createLinearGradient(0,0,0,128);for(let[L,U]of[[0,"#fbffff70"],[.11,"#d0e1ff2a"],[.35,"#ffffff02"],[.72,"#290f270d"],[.95,"#10091d66"],[1,"#10091d05"]])A.addColorStop(L,U);Ct(i,A,0,0,512,128)}else if(t==="end"||t==="front"){let A=t==="end";M(c===1||c===2||c===9||c===10?yt:c===7?Xm:c===5?g:u);let L=A?d[3]:d[4],U=c===6?Bi:Ke,v=["GR","Gulf","Ford"].includes(L)?142:268;A?(S(L,182,127,v,v===142?146:113,U),w(g,0,200,x,243,x,277,0,218),it(i,d[5],163,251,210,34,U)):(S(L,254,132,Math.min(v*1.26,322),85,U),w(g,0,197,512,184,512,205,0,211))}else if(t==="nose"){M(c===3?g:c===10?yt:u),c===10&&Ct(i,Ke,128,0,128,1024);for(let A=0;A<2;A++)Ct(i,c===0?Ke:g,54+A*141,0,6,1024);S(d[1],128,393,111,118,c===3?yt:b),it(i,d[4],128,555,127,49,c===3?yt:b),it(i,d[5],128,705,100,47,c===3?yt:b),S(d[0],128,846,85,82,c===3?yt:b)}else{M(h),c===9&&w(g,187,0,236,0,137,256,88,256),c===10&&Ct(i,Ke,128,0,128,256);let A=c===0||c===6||c===7?yt:Ke;c===0&&(Ct(i,"#059461",0,236,85,20),Ct(i,u,170,236,86,20)),it(i,String(s),128,142,s<10?59:117,89,c===0?u:c===10?"#f92639":A,!0),it(i,d[1]==="star"?"AMG":e.model,128,51,134,30,c===10?"#d7a849":A)}i.restore()}var vh=[194/1024,2/512,446/1024,118/512],nl=[2/1024,2/512,189/1024,36/512],Mh=[643/1024,72/512,861/1024,117/512];function Ym(i,e,t){let o=193,a=()=>((o=Math.imul(1664525,o)+1013904223|0)>>>0)/4294967296,s=i.createImageData(256,120),l=s.data;for(let h=0;h<256;h++){let g=a()*15+Math.sin(h*.39)*3+Math.sin(h*.12)*3;for(let m=0;m<120;m++){let x=4*(256*m+h),p=227+g+a()*14-(a()<.018?a()*32:0);l[x]=p,l[x+1]=p,l[x+2]=p+3,l[x+3]=255}}i.putImageData(s,192,392);let c=i.createLinearGradient(0,474,0,512);for(let[h,g]of[[0,"#949ccc"],[.37,"#e6dcda"],[.39,"#1a2338"],[.55,"#191d2e"],[.64,"#687289"],[1,"#323950"]])c.addColorStop(h,g);Ct(i,c,0,474,192,38),ai(i,"#3b475d",0,479,115,490,0,494),ai(i,"#84d9ea",0,497,119,491,0,504),ai(i,"#d4d8f1",6,512,119,492,31,512),ai(i,Rn(e.color),159,512,172,493,192,486,192,512);for(let h=0;h<8;h++){let g=112-108*.72**h;Ct(i,"#fffdd5",g,476+11*(1-.77**h),5*.79**h,2),Ct(i,"#151829",g,478+11*(1-.77**h),1,10*.77**h)}let d=Rn(e.trim);Ct(i,"#10131c",640,392,224,51);for(let h=0;h<224;h+=4)for(let g=0;g<50;g+=4)Ct(i,(h+g)%8?"#161b26":"#1c222c",640+h,392+g,4,3);Ct(i,d,640,393,224,3),Ct(i,"#ffffff89",641,396,222,1),Ct(i,"#05070c",640,438,224,5);let u=e.id===0?"SCUDERIA FERRARI":e.title.toUpperCase();it(i,u,735,417,145,20,Ke,!0),ai(i,d,819,398,860,398,860,435,809,435),it(i,String(t),838,417,t<10?11:21,21,yt,!0)}var Sh={pod:[0,0,448,112],podR:[448,0,448,112],cover:[0,112,448,168],coverR:[448,112,448,168],nose:[896,0,128,512],end:[0,280,192,192],front:[192,280,256,112],cowl:[448,280,192,192],shoulder:[640,280,224,112]},fn=Object.fromEntries(Object.entries(Sh).map(([i,[e,t,n,r]])=>[i,[(e+2)/1024,1-(t+r-2)/512,(e+n-2)/1024,1-(t+2)/512]]));function Eh(i,e,t){Ct(i,Ke,0,0,1024,512),Ym(i,e,t);for(let[n,r]of Object.entries(Sh)){let o=n.endsWith("R");if(n==="shoulder"){let[a,s,l,c]=r;Ct(i,Rn(wn[e.id][7]),...r);let d=wn[e.id][3];xh(i,d,a+l/2,s+c/2,["Gulf","Ford","GR"].includes(d)?95:186,86),Ct(i,Rn(e.trim),a,s+c-10,l,10)}else o&&il.add(i),ts(i,e,n.replace(/R$/,""),...r,t,o),il.delete(i)}}function is(i){return[768+320*(i%4),1794+42*Math.floor(i/4),320,40]}function ti(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var Pn,ns,jm=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src="./assets/"+i});function Dn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function Cn(i,e=!1){let t=null;return i&&(t=new Xn(i),t.colorSpace=Et,t.wrapS=t.wrapT=Nn,t.anisotropy=4),new ln({map:t,side:Wt,vertexColors:!0,transparent:e,depthWrite:!e,alphaTest:e?.02:0,forceSinglePass:!0})}function Km(i){let e=Dn(512,512),t=ti(3962);for(let u=0;u<2;u++)for(let h=0;h<2;h++)e.drawImage(i,h*256,u*256,256,256);let n=e.getImageData(0,0,512,512),r=n.data,o=Dn(512,512),a=o.createImageData(512,512),s=a.data,l=u=>Math.exp(-u*u),c=Float32Array.from({length:512},()=>t()-.5),d=Float32Array.from({length:512},()=>t()-.5);for(let u=0;u<512;u++){let h=u*Math.PI/256,g=d[u]*.033+.007*Math.sin(h*23);for(let m=0;m<512;m++){let x=(u*512+m)*4,p=m/256-1,f=Math.abs(p),b=c[m],M=l((f-.11)/.081)*.13+.14*l(f/.33),S=t()-.5,w=r[x]*.26+r[x+1]*.53+r[x+2]*.21,A=Math.abs(p+.49-.003*Math.sin(4*h))<.003||Math.abs(p-.48)<.003,L=(w*.77+30+S*13+b*4.1)*(1-M-.23*f**6)*(A?.83:1),U=f>.73&&t()<.033?t()*22:0;r[x]=L*.93-U,r[x+1]=L*.96-U,r[x+2]=L*1.08-U,r[x+3]=255;let v=p+g+S*.013,_=.66+.22*Math.sin(19*p+4*Math.sin(2*h))+.12*Math.sin(61*p-4*Math.cos(h*3)),R=(.83+d[u]*.85+S*.61+b*.21)*(.48+.52*_),y=l((v+.69)/.045)*118+l((v+.68)/.17)*61+l((v-.39)/.12)*30+l((v+.925)/.043)*80,P=l((v-.72)/.07)*107+l((v-.72)/.23)*54+l((v+.32)/.096)*28,F=L*.81+16*_+10;s[x]=.9*F+R*(.68*y+P),s[x+1]=1.04*F+R*(.9*y+.9*P),s[x+2]=1.26*F+R*(1.18*y+.72*P),s[x+3]=255}}return e.putImageData(n,0,0),o.putImageData(a,0,0),[e.canvas,o.canvas]}function Gi(i,e,t,n=91,r=512,o=128,a="Barlow",s){let l=Dn(r,o);l.fillStyle=e,l.fillRect(0,0,r,o);let c=l.createLinearGradient(0,0,0,o);if(c.addColorStop(0,"#aacdff38"),c.addColorStop(.25,"#fff0"),c.addColorStop(.88,"#01062124"),c.addColorStop(1,"#080d216b"),l.fillStyle=c,l.fillRect(0,0,r,o),s){l.fillStyle=s,l.fillRect(0,o-7,r,5);for(let d of[1,-1]){l.save(),l.translate(d===1?0:r,0),l.scale(d,1),l.transform(1,0,-.29,1,0,0);for(let u=0;u<3;u++)l.globalAlpha=.86-u*.24,l.fillRect(r*(.03+u*.037),0,r*.023,o);l.restore()}}return l.fillStyle=t,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+n+"px "+a+', "Liberation Sans", "DejaVu Sans", sans-serif',l.fillText(i,r/2,o*.51,r*(s?.74:.88)),l.canvas}function Zm(i){let e=hi[i.team],t=e.title.toUpperCase(),n="#"+e.color.toString(16).padStart(6,"0"),r=[2,6,7,9].includes(i.team)?"#10121c":"#ffffff",o=Dt.id==="yas"?"ETIHAD":Dt.id==="sepang"?"SEPANG":Dt.id==="monza"?"ITALIA":"SPIELBERG",a=Dn(2048,2048),s=(m,x,p)=>a.drawImage(m,x,p);s(Gi(o,"#101627","#fff6e7",83,512,128,"Barlow","#d2ad72"),0,0),s(Gi(Dt.country.toUpperCase(),"#08497e","#f8fcff",80,512,128,"Barlow","#57e2ff"),512,0),s(Gi(Dt.title.toUpperCase(),"#082532","#f4ffff",78,512,128,"Barlow","#13dfcb"),1024,0),s(Gi("APEX  20","#c30720","#fff",81,512,128,"Barlow","#ff7773"),1536,0),ts(a,e,"wing",0,128,512,128,i.number),s(Gi(i.number,n,r,122,256,128,"Speed"),512,128),s(Gi("DRS","#00e6b8","#052932",94,256,128),768,128);for(let m=0;m<4;m++)s(Gi(["50","100","150","PIT"][m],"#eeeef6","#171623",94,256),1024+m*256,128);a.fillStyle="#181c2b",a.fillRect(0,256,1024,512);let l=["#eeceab","#1396bb","#26547b","#f44e39","#bbb5d6","#f4af25","#303442","#434979","#976a60","#eeeee2"];for(let m=0;m<22;m++){let x=257+m*23;a.fillStyle="#475376",a.fillRect(0,x+19,1024,4);for(let p=0;p<86;p++){let f=p*12+Pn()*3;p%22<2||Pn()<.1||(a.fillStyle=l[Math.floor(Pn()*l.length)],a.fillRect(f,x+7,10,12),a.fillStyle=Pn()>.65?"#ac745b":"#d4af97",a.fillRect(f+2,x+3,6,6),a.fillStyle="#272637",a.fillRect(f+2,x+2,6,3))}}for(let m=0;m<4;m++){let x=m*264;a.fillStyle="#343d51",a.fillRect(x,256,22,512);for(let p=264;p<760;p+=12)a.fillStyle="#8492a3",a.fillRect(x,p,22,3),a.fillStyle="#ffc976",a.fillRect(x+3,p,4,3);a.fillStyle="#121727",a.fillRect(x,516,46,39),a.fillStyle="#6ff0d4",a.fillRect(x+13,520,18,5)}let c=a.createLinearGradient(0,256,0,768);for(let[m,x]of[[0,"#090e28d9"],[.34,"#1820377c"],[.56,"#1b1f385c"],[1,"#17162a3a"]])c.addColorStop(m,x);a.fillStyle=c,a.fillRect(0,256,1024,512);for(let m=0;m<2;m++){let x=1024+512*m;a.fillStyle="#182336",a.fillRect(x,256,512,512);for(let p=258;p<758;p+=25)for(let f=x+1;f<x+506;f+=20)a.fillStyle=Pn()<(m?.68:.3)?["#ffd599","#efab71","#fff1c4","#85bedf"][Pn()*4|0]:["#3a455e","#303149","#1a2c43","#62647b"][Pn()*4|0],a.fillRect(f,p,16,16)}for(let m=0;m<2;m++){let x=256+256*m,p=1536,f=a.createLinearGradient(0,x,0,x+256);for(let[b,M]of[[0,"#111629"],[.13,"#34364b"],[.2,"#f1c291"],[.24,"#fff6db"],[.27,"#7a7475"],[.54,"#485574"],[1,"#192137"]])f.addColorStop(b,M);a.fillStyle=f,a.fillRect(p,x,512,256);for(let b=0;b<8;b++){let M=p+b*64;a.fillStyle=["#111d3677","#b2daf326","#13152938","#fff58e19"][(b+2*m)%4],a.fillRect(M,x,64,256),a.fillStyle="#10172c",a.fillRect(M,x,5,256),a.fillStyle="#cce4ff4d",a.fillRect(M+5,x,2,256),a.fillStyle="#182038",a.fillRect(M+14,x+159,34,57)}a.fillStyle="#1c2539ba",a.fillRect(p,x+167,512,89),a.fillStyle="#e2e7ecb5",a.fillRect(p,x+165,512,4),a.fillStyle="#86f0ff",a.fillRect(p,x+238,512,4)}let d=a.createLinearGradient(0,768,0,1024);d.addColorStop(0,"#17223c"),d.addColorStop(.32,"#586684"),d.addColorStop(.56,"#242839"),d.addColorStop(.84,"#171a2c"),d.addColorStop(1,"#827f8a"),a.fillStyle=d,a.fillRect(0,768,1024,256);for(let m=0;m<5;m++){let x=m*205,p=[n,"#1447cb","#11ab9e","#ff7613","#b42539"][m];a.fillStyle="#b7bcc6",a.fillRect(x,768,11,256),a.fillStyle="#101521",a.fillRect(x+11,768,194,47),a.fillStyle=p,a.fillRect(x+11,773,194,36),a.fillStyle="#f8f9ff",a.font="bold 24px Arial",a.textAlign="left",a.fillText("0"+(m+1),x+22,801);for(let f=0;f<3;f++)a.fillStyle="#ffffff",a.fillRect(x+22+f*13,819+f*13,168-f*26,5),a.fillStyle="#ffffff36",a.fillRect(x+24+f*13,815+f*13,164-f*26,13);for(let f of[x+20,x+141]){a.fillStyle="#0e1422",a.fillRect(f,883,53,116),a.fillStyle=p,a.fillRect(f+4,887,45,11),a.fillStyle="#a2d5ef",a.fillRect(f+6,907,41,23);for(let b=0;b<4;b++)a.fillStyle="#464c64",a.fillRect(f+5,947+10*b,43,3);for(let b=0;b<5;b++)a.fillStyle="#142942",a.fillRect(f+9,911+b*4,8+b%3*7,2);a.fillStyle="#239780",a.fillRect(f+31,911,14,7),a.fillStyle="#fdc45f",a.fillRect(f+31,921,14,5)}a.fillStyle="#171a2a",a.fillRect(x+73,895,68,55),a.fillStyle="#f7eece",a.fillRect(x+76,895,62,3),a.fillStyle=p,a.fillRect(x+81,908,53,32),a.fillStyle="#1a2030",a.fillRect(x+73,971,67,10);for(let f=0;f<3;f++)a.fillStyle="#0a0c19",a.fillRect(x+85,944+15*f,43,14),a.fillStyle="#61697c",a.fillRect(x+86,946+15*f,39,1);a.fillStyle="#f1f5ff87",a.fillRect(x+13,1013,185,3),a.fillStyle=p,a.fillRect(x+19,1005,178,6)}let u=a.createLinearGradient(0,768,0,1024);for(let[m,x]of[[0,"#4828be"],[.18,"#8651ff"],[.51,"#e56bfb"],[.64,"#b941ec"],[1,"#5323b0"]])u.addColorStop(m,x);a.save(),a.beginPath(),a.rect(1024,768,1024,256),a.clip(),a.fillStyle=u,a.fillRect(1024,768,1024,256),a.strokeStyle="#ffeaffbf",a.lineWidth=4,a.beginPath();for(let m=0;m<26;m++){let x=1024+m*52;a.moveTo(x,768),a.lineTo(x-160,1024),a.moveTo(x-210,768),a.lineTo(x-50,1024)}a.stroke(),a.restore(),a.clearRect(0,1024,2048,1024),a.strokeStyle="#27344973",a.beginPath(),a.lineWidth=1.7;for(let m=-512;m<1024;m+=24)a.moveTo(m,1024),a.lineTo(m+512,1536),a.moveTo(m+512,1024),a.lineTo(m,1536);a.stroke();for(let m=0;m<=1024;m+=256)a.fillStyle="#3c3a4b",a.fillRect(m,1024,8,512);for(let m=1024;m<1536;m+=128)a.fillStyle="#272939",a.fillRect(0,m,1024,4);a.clearRect(1024,1024,1024,512);function h(m,x,p){let f=a.createRadialGradient(m,x,0,m,x,252);p.forEach(([b,M])=>f.addColorStop(b,M)),a.fillStyle=f,a.fillRect(m-255,x-255,510,510)}h(1280,1280,[[0,"#080512f7"],[.59,"#0c0714dd"],[.78,"#100a1a99"],[1,"#08061100"]]),h(1792,1280,[[0,"#fff9df"],[.1,"#ffde95be"],[.34,"#ffac3926"],[1,"#ffba7300"]]);for(let m of[!1,!0]){a.save(),m?(a.translate(896,1664),a.scale(.5,.5)):a.translate(256,1792);for(let[x,p]of[[249,"#15131a"],[225,m?"#edeff2":"#eb1723"],[217,"#171720"],[165,"#494753"],[160,"#090a10"],[141,"#262530"],[125,"#18171e"],[48,"#101319"],[29,"#d5a225"],[18,"#121112"]])a.fillStyle=p,a.beginPath(),a.arc(0,0,x,0,Math.PI*2),a.fill();a.font="italic 900 40px Arial",a.textAlign="center",a.fillStyle=m?"#eeeeee":"#fd443a";for(let x=0;x<2;x++){a.save(),a.rotate(-.36);for(let p of"P ZERO")a.fillText(p,0,-173),a.rotate(.15);a.restore(),a.rotate(Math.PI)}a.restore()}s(Gi(i.name,"#202534",e.light,99,256,132,"Speed"),512,1536),s(Gi(i.number,n,r,201,256,252,"Speed"),512,1668),s(Gi((e.id===0?"SCUDERIA ":"")+t+"   /   "+i.name,n,r,85,1024,128,"Barlow",e.light),1024,1536),Xo.forEach((m,x)=>ts(a,hi[m.team],"wing",...is(x),m.number)),s(Gi("PIT LANE   /   80","#151927","#fff",94,1024),1024,1664);let g=ti(288);for(let m=512;m<766;m++){let x=(.22+g()*.36)*Math.sin((m-512)*Math.PI/254)**.45;a.fillStyle="rgba(8,9,14,"+x+")",a.fillRect(m,1921+g()*21,1,85+g()*22)}return a.canvas}function Jm(){let i=Dn(256,128),e=i.createLinearGradient(0,0,0,128);for(let[n,r]of[[0,"#869bc1"],[.38,"#d5e3fc"],[.5,"#c4c2ce"],[.51,"#303444"],[1,"#191b21"]])e.addColorStop(n,r);i.fillStyle=e,i.fillRect(0,0,256,128);for(let n=0;n<256;n+=24)i.fillStyle="#ffffff",i.fillRect(n,25,16,10),i.fillStyle="#f7ebd1",i.fillRect(n+7,56,4,5);let t=new Xn(i.canvas);return t.colorSpace=Et,t.mapping=Fn,new Fo({metalness:.48,roughness:.26,vertexColors:!0,envMap:t,envMapIntensity:1.05,side:Wt})}async function Th(i,e=!1){ns||(ns=Promise.all(["clean.webp","carbon.webp","track.webp","sky.webp"].map(jm)).catch(f=>{throw ns=null,f}));let[t,n,r,o]=await ns;Pn=ti(286);let a=e?1536:1024,s=Zm(i),l=Dn(a,a);l.drawImage(s,0,0,a,a),s.width=s.height=1;let c=Cn(l.canvas),d=c.clone();d.transparent=!0,d.depthWrite=!1,d.alphaTest=.02,d.map=c.map;let u=Dn(512,512);u.drawImage(n,0,0,512,512);let[h,g]=Km(t),m=Dn(1024,512);Eh(m,hi[i.team],i.number);let x=e?Jm():Cn();x.map=new Xn(m.canvas),x.map.colorSpace=Et,x.map.anisotropy=4;let p=Cn();return p.map=x.map,{plain:Cn(),trim:p,skin:x,road:Cn(h),wet:Cn(g),carbon:Cn(u.canvas),track:Cn(r),decal:c,alpha:d,sky:o,paint:e?x:null}}function Pt(i,e,t,n){return[(i+2)/2048,1-(e+n-2)/2048,(i+t-2)/2048,1-(e+2)/2048]}var Qe={rubber:Pt(512,1921,256,126),ads:[0,1,2,3].map(i=>Pt(512*i,0,512,128)),wing:Pt(0,128,512,128),num:Pt(512,128,256,128),drs:Pt(768,128,256,128),dist:[0,1,2,3].map(i=>Pt(1024+256*i,128,256,128)),crowd:Pt(0,256,1024,512),glass:Pt(1024,256,512,512),hotel:Pt(1536,256,512,512),garage:Pt(0,768,1024,256),shell:Pt(1024,768,1024,256),fence:Pt(0,1024,1024,512),shadow:Pt(1024,1024,512,512),glow:Pt(1536,1024,512,512),wheel:Pt(0,1536,512,512),hardWheel:Pt(768,1536,256,256),shield:Pt(512,1536,256,384),team:Pt(1024,1536,1024,128),pit:Pt(1024,1664,1024,128)};function $m(i){let e=document.createElement("canvas");e.width=160,e.height=112;let t=e.getContext("2d"),n=t.createImageData(160,112);for(let r=0;r<112;r++)for(let o=0;o<160;o++){let a=r/111,s=(o-80)/(19+a*59),l=(r*160+o)*4,c=Math.exp(-2*s*s)*(1-a)**1.5*Math.min(1,a*16),d=.46+.36*i()+.12*Math.sin(o*.16-r*.021)+.1*Math.cos(o*.48-r*.32);n.data[l]=191,n.data[l+1]=219,n.data[l+2]=246,n.data[l+3]=c*d*121}t.putImageData(n,0,0),t.beginPath();for(let r=0;r<365;r++){let o=i()*.85,a=i()+i()-1,s=80+a*(26+o*68),l=3+o*112;t.moveTo(s,l),t.lineTo(s+a*7,l+1+i()*7)}return t.strokeStyle="#e8f5ff38",t.lineWidth=.83,t.stroke(),e}function Qm(){let i=document.createElement("canvas"),e=i.width=192,t=i.height=80,n=i.getContext("2d"),r=n.createImageData(e,t),o=ti(713);for(let a=0;a<t;a++)for(let s=0;s<e;s++){let l=a/(t-1),d=Math.abs((s+.5)/e-.5)*4.8-.88-.58*l*l,u=Math.exp(-1.7*(d/(.17+l*.7))**2),h=Math.exp(-2*(d/(.3+l*1.24))**2),g=.64+.43*o()+.13*Math.cos(8*d/(l+.16)+l*3),m=Math.sin(l*Math.PI)**1.42*g*(87*u+46*h),x=(a*e+s)*4;r.data[x]=198,r.data[x+1]=222,r.data[x+2]=246,r.data[x+3]=m}return n.putImageData(r,0,0),i}var rs=class{constructor(){let e=this.rand=ti(896);this.plume=$m(e),this.wake=Qm(),this.drops=Array.from({length:220},()=>({x:e(),y:e(),d:e()})),this.proj=new G}draw(e,t,n){let r=e.fx,o=r.canvas.width,a=r.canvas.height,s=e.renderer.quality,l=Je(t.p.v/300,0,1),c=s.effects,d=this.rand,u=this.proj,h=e.camera,g=Je(n,0,.06),m=a*.34;r.strokeStyle=t.night?"#d0e2ff65":"#e0f3ff87",r.lineWidth=Math.max(.8,Math.min(1.32,a/550)),r.beginPath();let x=Math.min(this.drops.length,Math.sqrt(o*a)*.24)*c;for(let b=0;b<x;b++){let M=this.drops[b],S=(.55+M.d)*(.5+l*2.84),w=M.x*o,A=M.y*a,L=(w-.5*o)*l*S-t.steer*l*o*.18,U=a*(.48+M.d*.77)+(A-m)*l*S,v=.012+M.d*.012;r.moveTo(w,A),r.lineTo(w+L*v,A+U*v),M.x+=L*g/o,M.y+=U*g/a,(M.y>1||M.x<0||M.x>1||M.y<-.04)&&(M.x=d(),M.y=d()*.32-.038,M.d=d())}if(r.stroke(),t.p.v<30)return;let p=a*.5*h.projectionMatrix.elements[5],f=Je((t.p.v-30)/152,0,1);for(let b of t.cars){if(b===t.p||b.v<38||!e.field[b.id].mark.visible)continue;let M=ni(b.s-t.p.s);if(M<3.6||M>46)continue;let S=e.field[b.id].mark;if(u.set(0,.085,1.84).applyQuaternion(S.quaternion).add(S.position).applyMatrix4(h.matrixWorldInverse),u.z>=-1.48)continue;let w=p/-u.z,A=o*.5+u.x*w,L=a*.5-u.y*w;if(A<-w*2.6||A>o+w*2.6||L<-w*1.3||L>a+w)continue;let U=t.time*12+b.id*3.7,v=Math.sin(U),_=w*(4.48+.16*v),R=w*(1.34+.14*Math.sin(U*1.61)),y=f*Je((b.v-36)/105,0,1)*(.46+.47*c);r.globalAlpha=y*Je((46-M)*.16,0,1),r.drawImage(this.wake,A-_*.5+w*v*.044,L-R*.5,_,R)}if(!t.spin&&!t.pit){let b=e.player,M=Math.sin(t.time*37);for(let S=-1;S<=1;S+=2){if(u.set(S*(e.onCar?.97:.92),e.onCar?.44:.085,e.onCar?-1.48:1.86).applyMatrix4(b.matrixWorld).applyMatrix4(h.matrixWorldInverse),u.z>=-.25)continue;let w=p/-u.z,A=o*.5+u.x*w,L=a*.5-u.y*w,U=w*(e.onCar?.9:1.68)*(1+S*M*.038);r.globalAlpha=f*(e.onCar?.48:.95),r.drawImage(this.plume,A-U*.5+S*U*.1,L-U*.08,U,U*(e.onCar?.74:1.12)),s.level>0&&(r.globalAlpha=f*(e.onCar?.1:.31),r.drawImage(this.plume,A-U*.39+S*U*.052,L-U*.02,U*.78,U*1.3))}}r.globalAlpha=1}};var Ie=16777215,e0=[0,0,1,1],t0=Array.from({length:256},(i,e)=>new be().setRGB(e/255,0,0,Et).r);function qe(i,e){return Math.min(255,(i>>16)*e|0)<<16|Math.min(255,(i>>8&255)*e|0)<<8|Math.min(255,(i&255)*e|0)}var at=(i,e,t,n)=>[i[0]+e,i[1]+t,i[2]+n],lt=class{constructor(e=e0){this.data=[],this.idx=[],this.uv=e}v(e,t,n=this.uv[0],r=this.uv[1]){let o=this.data.length/8;return this.data.push(...e,t>>16,t>>8&255,t&255,n,r),o}quad(e,t,n,r,o,a=this.uv){let s=Array.isArray(o),[l,c,d,u]=a,h=this.v(e,s?o[0]:o,l,c);this.v(t,s?o[1]:o,d,c),this.v(n,s?o[2]:o,d,u),this.v(r,s?o[3]:o,l,u),this.idx.push(h,h+1,h+2,h,h+2,h+3)}tri(e,t,n,r){let o=this.v(e,r);this.v(t,r),this.v(n,r),this.idx.push(o,o+1,o+2)}box(e,t,n,r,o,a,s){let l=r*.5,c=a*.5,d=o*.5,u=[e-l,t-d,n+c],h=[e+l,t-d,n+c],g=[e+l,t-d,n-c],m=[e-l,t-d,n-c],x=at(u,0,o,0),p=at(h,0,o,0),f=at(g,0,o,0),b=at(m,0,o,0);this.quad(u,h,p,x,qe(s,.88)),this.quad(g,m,b,f,qe(s,.76)),this.quad(h,g,f,p,qe(s,.68)),this.quad(m,u,x,b,qe(s,.93)),this.quad(x,p,f,b,qe(s,1.16)),this.quad(u,h,g,m,qe(s,.45))}rod(e,t,n,r,o=5,a=n){let s=new G(...t).sub(new G(...e)).normalize(),l=new G(Math.abs(s.y)>.96?1:0,Math.abs(s.y)>.96?0:1,0).cross(s).normalize(),c=s.clone().cross(l),d=this.data.length/8;for(let u=0;u<o;u++){let h=u/o*2*Math.PI,g=l.clone().multiplyScalar(Math.cos(h)).addScaledVector(c,Math.sin(h)),m=qe(r,.89+.28*g.y-.16*g.x),x=this.v(at(e,g.x*n,g.y*n,g.z*n),m);this.v(at(t,g.x*a,g.y*a,g.z*a),m);let p=u===o-1?d:x+2;this.idx.push(x,p,p+1,x,p+1,x+1)}}mesh(e){if(!this.data.length)return null;let t=this.data.length/8,n=new Float32Array(t*3),r=new Float32Array(t*3),o=new Float32Array(t*2);for(let s=0;s<t;s++){let l=s*8;for(let c=0;c<3;c++)n[s*3+c]=this.data[l+c],r[s*3+c]=t0[this.data[l+c+3]];o[s*2]=this.data[l+6],o[s*2+1]=this.data[l+7]}let a=new kt;return a.setAttribute("position",new bt(n,3)),a.setAttribute("color",new bt(r,3)),a.setAttribute("uv",new bt(o,2)),a.setIndex(this.idx),a.computeBoundingSphere(),a.userData.source=Float32Array.from(this.data),new gt(a,e)}};function Jn(i,e){let t=new Kt;for(let n in e){let r=i[n],o=e[n].mesh(r);o&&(o.renderOrder=r.transparent?2:0,t.add(o))}return t}function Ho(i,e,t){let n=i.geometry,r=new zn(n,e,t);return r.instanceMatrix.setUsage(hn),r.frustumCulled=!1,r}var i0=[.75,.11,.75,.11],Xi=790555,ko=2567483;function bh(i,e){let t=hi[e.team],n=t.color,r=t.trim,o=new lt(i0),a=[[-2.9,.17,.122],[-2.65,.29,.149],[-2.32,.401,.177],[-1.67,.529,.218],[-1.14,.61,.252],[-.86,.67,.281],[-.58,.666,.322]],s,[l,c,d,u]=fn.nose;for(let[b,M,S]of a){let w=o.data.length/8;for(let[A,L,U]of[[-1,-.19,3748674],[-.95,-.052,9800601],[-.82,-.012,14081520],[-.64,0,Ie],[.63,0,16645631],[.82,-.012,12960475],[.95,-.052,7892612],[1,-.19,3682373]])o.v([S*A,M+L,b],U,l+(d-l)*(.5+.5*A),u+(c-u)*(b+2.9)/2.32);if(s!=null)for(let A=0;A<7;A++)o.idx.push(s+A,w+A,w+A+1,s+A,w+A+1,s+A+1);s=w}for(let b of[-1,1]){let M=v=>b*v;for(let[v,_,R]of[[-2.11,.353,.46],[-1.28,.507,.455],[-1.14,.334,.295],[-1.93,.357,.354]]){let y=[M(.152),_,v],P=[M(.896),R,-1.78];o.rod(y,P,.024,ko,6),o.rod([y[0],_+.021,v],[P[0],R+.021,-1.78],.0045,8885161,3)}o.rod([M(.145),.503,-1.51],[M(.822),.254,-1.77],.026,Xi,6),o.rod([M(.229),.422,-1.33],[M(.729),.42,-1.77],.015,6448249,5);for(let v=0;v<4;v++){let _=-2.89+v*.127,R=.09+.051*v;o.quad([M(.11),R,_],[M(1.113),R+.065,_+.12],[M(1.11),R+.108,_+.259],[M(.116),R+.05,_+.121],v===3||v===0?n:ko)}o.box(M(1.093),.214,-2.45,.028,.25,.55,n),o.box(M(1.092),.334,-2.46,.037,.017,.54,r),o.quad([M(.238),.59,-1.21],[M(.357),.652,-.32],[M(.62),.531,.1],[M(.417),.509,-.55],[n,qe(n,.81),Xi,qe(n,.61)]),o.quad([M(.242),.615,-1.08],[M(.301),.663,-.63],[M(.42),.581,-.47],[M(.302),.574,-.8],n),o.quad([M(.277),.62,-.78],[M(.427),.574,-.55],[M(.84),.538,-.19],[M(.783),.568,-.58],[n,qe(n,.67),qe(n,.9),n]),o.quad([M(.427),.574,-.55],[M(.84),.538,-.19],[M(.762),.43,.31],[M(.303),.5,.21],qe(n,.61)),o.rod([M(.276),.64,-.835],[M(.565),.68,-.775],.015,Xi),o.rod([M(.388),.57,-.619],[M(.555),.696,-.795],.011,ko),o.box(M(.589),.735,-.799,.224,.109,.124,n),o.box(M(.588),.742,-.73,.222,.09,.023,Xi),o.quad([M(.462),.786,-.862],[M(.709),.786,-.862],[M(.689),.818,-.723],[M(.478),.818,-.723],[qe(n,.65),n,qe(n,1.2),n]),o.rod([M(.478),.818,-.723],[M(.689),.818,-.723],.004,r,4);let S=(v,_)=>[M(v),_,-.715+.04*(v-.49)],[w,A,L,U]=nl;o.quad(S(.49,.707),S(.687,.707),S(.687,.777),S(.49,.777),Ie,b<0?nl:[L,A,w,U]),o.rod([M(.307),.649,-.598],[M(.366),.687,-.066],.08,ko,8),o.rod([M(.309),.663,-.598],[M(.34),.697,-.041],.066,n,9),o.rod([M(.286),.717,-.63],[M(.336),.76,-.051],.007,r,5)}o.rod([0,.564,-1.04],[0,.849,-.907],.036,Xi,8,.025),o.rod([0,.63,-1.019],[0,.852,-.929],.009,8028308,5);let h=(b,M,S)=>[Math.sin(b)*(.371+S),.844+M-.037*(1-Math.cos(b))**2,-.487-Math.cos(b)*(.415+S)],g=[[-.046,-.002,592657],[-.027,.038,Xi],[.01,.046,5133410],[.033,.03,7304323],[.043,.013,3356740],[.038,-.026,2830140],[.026,-.05,1513506],[.002,-.046,1052953],[-.039,-.02,Xi]],[m,x,p,f]=Mh;for(let b=0;b<=40;b++){let M=(b-20)*.105;for(let S=0;S<g.length;S++){let[w,A,L]=g[S],U=o.v(h(M,w,A),L);if(b&&S){if(b>14&&b<=26&&S>=5&&S<=7)continue;let v=U-g.length;o.idx.push(v-1,U-1,U,v-1,U,v)}}}for(let b=1;b<=40;b++){let M=(b-20)*.105,S=M-.105;if(o.quad(h(S,.035,.029),h(M,.035,.029),h(M,.042,.019),h(S,.042,.019),r),b>14&&b<=26){let w=m+(p-m)*(b-15)/12,A=w+(p-m)/12;o.quad(h(S,.002,-.046),h(M,.002,-.046),h(M,.043,.013),h(S,.043,.013),Ie,[w,x,A,f])}}o.box(0,.54,-.404,.505,.132,.634,Xi),o.box(0,.702,-.678,.407,.181,.09,592657),o.box(0,.709,-.624,.244,.129,.034,2370101),o.box(0,.716,-.602,.233,.118,.017,Xi),o.quad([-.058,.665,-.592],[.058,.665,-.592],[.058,.766,-.592],[-.058,.766,-.592],Ie,fn.cowl),o.box(0,.787,-.621,.237,.014,.008,Xi);for(let b of[-1,1]){o.rod([b*.188,.627,-.59],[b*.188,.765,-.66],.04,ko,7);for(let M=0;M<3;M++)o.rod([b*.15,.738-.032*M,-.614],[b*.15,.738-.032*M,-.595],.012,[r,15216960,6465517][M],6)}return o.mesh(i.trim)}function n0(i,e){let t=i.p;for(let n of e)n.distance=52,n.car=null;for(let n of i.cars){if(n===t||n.finish||!!i.pit!=!!n.pit)continue;let r=ni(t.s-n.s),o=n.x-t.x;if(r<1.2||r>=52||Math.abs(o)>r*.71+3.4)continue;let a=e[o<0?0:1];r>=a.distance||(a.distance=r,a.car=n,a.offset=Math.abs(o))}}var os=class{slots=[{},{}];point=new G;draw(e,t){let n=e.fx,r=n.canvas.width,o=n.canvas.height,a=(u,h,g)=>this.point.set(u,h,g).applyMatrix4(e.player.matrixWorld).project(e.camera);n0(t,this.slots);for(let u=0;u<2;u++){let{car:h,distance:g,offset:m}=this.slots[u];if(!h)continue;let x=u===0?-1:1,p=a(.588*x,.74,-.711),f=(p.x+1)*r*.5,b=(1-p.y)*o*.5,M=a(.683*x,.776,-.708),S=Math.abs((M.x+1)*r-2*f),w=Math.abs((1-M.y)*o-2*b);if(f+S*.5<0||f-S*.5>r||w<4)continue;let A=f+x*S*Je(m/Math.max(g,5)-.19,-.24,.32),L=S*Je(5.9/(g+3),.13,.58),U=b+w*.02-L*.15;n.save(),n.beginPath(),n.rect(f-S*.5,b-w*.45,S,w*.91),n.clip(),n.translate(A,U),n.scale(L,L),n.fillStyle="#0b0e16",n.fillRect(-.48,.085,.18,.254),n.fillRect(.3,.085,.18,.254),n.fillRect(-.31,.119,.62,.17),n.fillRect(-.5,.315,1,.062),n.fillStyle=hi[h.team].light,n.fillRect(-.29,0,.58,.065),n.fillRect(-.068,.03,.136,.293),n.fillRect(-.5,.27,1,.052),n.fillStyle="#fff6db",n.fillRect(-.035,.074,.07,.09),n.restore()}let s=a(0,.788,-.616),l=(s.x+1)*r*.5,c=(1-s.y)*o*.5,d=Math.abs((a(.108,.788,-.616).x+1)*r*.5-l)/7.5;for(let u=0;u<e.shiftLights;u++)n.fillStyle=u<6?"#49ffbb":u<11?"#ff3053":"#9adcff",n.fillRect(l+(u-7.9)*d,c-d*.21,d*.73,d*.48)}};var r0=Float32Array.from({length:4096},(i,e)=>{let t=e/4095;return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}),as=class{constructor(e){this.canvas=e,this.vp=new je,this.frustum=new _i,this.mx=new je,this.meshes=new Map,this.maps=new Map,this.center=new G,this.drawList=[],this.scale=1,this.quality=new cc}async init(){let e;try{e=this.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}if(e)this.gpu=new Vo({canvas:this.canvas,context:e,alpha:!0,antialias:!0}),this.gpu.setClearColor(0,0);else{this.ctx=this.canvas.getContext("2d",{desynchronized:!0}),this.scale=.83,this.quality.level=1;let t=await(await fetch("./lib/raster.wasm")).arrayBuffer(),{instance:n}=await WebAssembly.instantiate(t,{env:{abort(){throw Error("Renderer error")}}});this.cpu=n.exports,this.heap=this.cpu.base()+128,this.base=this.alloc(96e4*8),this.tmp=this.alloc(18e3*80+256),this.mat=this.alloc(64),this.checkpoint=this.heap}this.resize(),document.body.classList.toggle("economy",this.quality.level<2)}clearScene(){this.meshes.clear(),this.maps.clear(),this.drawList.length=0,this.cpu&&(this.heap=this.checkpoint),this.gpu?.renderLists.dispose()}alloc(e){let t=this.heap;return this.heap+=Math.ceil(e/8)*8,this.heap>this.cpu.memory.buffer.byteLength&&this.cpu.memory.grow(Math.max(64,Math.ceil((this.heap-this.cpu.memory.buffer.byteLength)/65536))),t}resize(){let e=Math.min(devicePixelRatio,this.cpu?1.25:this.quality.density,Math.sqrt((this.cpu?65e4:192e4)/innerWidth/innerHeight))*this.scale;this.ratio=e;let t=Math.round(innerWidth*e),n=Math.round(innerHeight*e);this.gpu?this.gpu.setSize(t,n,!1):(this.canvas.width=t,this.canvas.height=n),this.image=null,this.slow=0,this.fast=0}adapt(e){this.quality.update(e)&&(this.cpu&&(this.scale=[.65,.83,.91,1][this.quality.level]),document.body.classList.toggle("economy",this.quality.level<2),this.resize())}upload(e){let t=e.geometry,n=e.material.map,r=t.id*1e4+e.material.id,o=this.meshes.get(r);if(o){if(t.userData.revision){if(t.userData.revision!==o.revision){o.count=t.userData.activeCount??o.count;let g=t.userData.source,m=Math.min(t.index.count,t.drawRange.count);new Float32Array(this.cpu.memory.buffer,o.v,o.count*8).set(g.subarray(0,o.count*8)),new Uint32Array(this.cpu.memory.buffer,o.i,m).set(t.index.array.subarray(0,m)),o.revision=t.userData.revision,o.n=Math.min(t.index.count,t.drawRange.count)}return o}let h=t.attributes.color;if(o.version!==h.version){let g=new Float32Array(this.cpu.memory.buffer,o.v,o.count*8),m=t.userData.glints;for(let x=0;x<(m?m.length/3:o.count);x++){let p=m?m[x*3]:x;for(let f=0;f<3;f++)g[p*8+3+f]=Math.round(r0[Je(h.array[p*3+f]*4095|0,0,4095)]*255)}o.version=h.version}return o}let a=null;if(n&&(a=this.maps.get(n.id),!a)){let h=n.image,g=document.createElement("canvas"),m=g.width=h.width,x=g.height=h.height;if(m&m-1||x&x-1)throw Error("WASM texture must be a power of two");let p=g.getContext("2d");p.drawImage(h,0,0);let f=this.alloc(m*x*4);new Uint8Array(this.cpu.memory.buffer,f,m*x*4).set(p.getImageData(0,0,m,x).data),a={addr:f,w:m,h:x},this.maps.set(n.id,a)}let s=t.userData.source,l=s.length/8,c=t.index.array,d=this.alloc(s.byteLength),u=this.alloc(c.length*4);return new Float32Array(this.cpu.memory.buffer,d,s.length).set(s),new Uint32Array(this.cpu.memory.buffer,u,c.length).set(c),o={v:d,count:t.userData.activeCount??l,i:u,revision:t.userData.revision,n:Math.min(c.length,t.drawRange.count),tex:a,map:n?.id,version:0},this.meshes.set(r,o),t.attributes.color.version?this.upload(e):o}render(e,t){if(this.gpu){this.gpu.render(e,t),this.calls=this.gpu.info.render.calls,this.tris=this.gpu.info.render.triangles;return}let n=this.cpu,r=this.canvas.width,o=this.canvas.height;e.updateMatrixWorld(),t.updateMatrixWorld(),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.vp),this.drawList.length=0,e.traverseVisible(a=>{!a.isMesh||a.frustumCulled&&!this.frustum.intersectsObject(a)||(a.userData.depth=this.center.copy(a.geometry.boundingSphere.center).applyMatrix4(a.matrixWorld).distanceToSquared(t.position),this.drawList.push(a))}),this.drawList.sort((a,s)=>a.renderOrder-s.renderOrder||a.userData.depth-s.userData.depth),n.start(r,o,e.fog.color.getHex(),e.fog.far,this.base),this.tris=0,this.calls=this.drawList.length;for(let a of this.drawList){let{v:s,count:l,i:c,n:d,tex:u}=this.upload(a);this.tris+=d/3,this.mx.multiplyMatrices(this.vp,a.matrixWorld),new Float32Array(n.memory.buffer,this.mat,16).set(this.mx.elements),n.draw(this.mat,s,l,c,d,this.tmp,u?.addr||0,u?.w||1,u?.h||1)}(!this.image||!this.image.data.byteLength)&&(this.image=new ImageData(new Uint8ClampedArray(n.memory.buffer,this.base,r*o*4),r,o)),this.ctx.putImageData(this.image,0,0)}};function ol(i){return{data:Float32Array.from(i.data),index:Uint16Array.from(i.idx)}}var rl=Float32Array.from({length:256},(i,e)=>new be(e<<16).r);function yh(i,e,t,n){let r=Math.max(1,...i.map(h=>h[e].data.length/8)),o=Math.max(3,...i.map(h=>h[e].index.length)),a=new kt,s=(h,g)=>new bt(h,g).setUsage(hn),l=s(new Float32Array(r*3),3),c=s(new Float32Array(r*3),3),d=s(new Float32Array(r*2),2);a.setAttribute("position",l),a.setAttribute("color",c),a.setAttribute("uv",d),a.setIndex(s(new Uint16Array(o),1)),n&&(a.userData.source=new Float32Array(r*8)),a.boundingSphere=new Xt(new G,105);let u=new gt(a,t);return u.renderOrder=t.transparent?2:0,{mesh:u,assign(h){let{data:g,index:m}=h[e],x=g.length/8;if(n)a.userData.source.set(g),a.userData.activeCount=x,a.userData.revision=(a.userData.revision||0)+1;else{for(let f=0;f<x;f++){let b=f*8;l.setXYZ(f,g[b],g[b+1],g[b+2]),c.setXYZ(f,rl[g[b+3]],rl[g[b+4]],rl[g[b+5]]),d.setXY(f,g[b+6],g[b+7])}l.needsUpdate=c.needsUpdate=d.needsUpdate=!0}a.index.array.set(m),a.index.needsUpdate=!0,a.setDrawRange(0,m.length);let p=h.p;a.boundingSphere.center.set(p.x,p.y,p.z)}}}function Ah(i,e,t,n){let r=Array.from({length:10},()=>{let a=yh(t,"foliage",e.plain,n),s=yh(t,"fences",e.alpha,n);return i.add(a.mesh,s.mesh),{opaque:a,alpha:s,page:null}}),o=0;return function(s,l,c){let d=Math.max(c.near+115,Math.abs(l)/3.6*3+170);for(let h of r){let g=h.page;if(g){let m=ni(g.s-s);(m<-160||m>d+96)&&(g.slot=null,h.page=null,h.opaque.mesh.visible=h.alpha.mesh.visible=!1)}}let u=0;for(let h of t){let g=ni(h.s-s);if(!(g<-160||g>d+96)){if(!h.slot&&g<=d){let m;for(let x=0;x<r.length;x++){let p=r[o];if(o=(o+1)%r.length,!p.page){m=p;break}}if(!m)continue;h.slot=m,m.page=h,m.opaque.assign(h),m.alpha.assign(h)}if(h.slot){let m=g>-75&&g<c.near+48;h.slot.opaque.mesh.visible=m&&h.foliage.index.length>0,h.slot.alpha.mesh.visible=m&&h.fences.index.length>0,m&&u++}}}return u}}var qi=Math.PI,$n=4473431,ll=12300986,ss=1645618,Rt,Ln,Qn=16774100,J=(i,e,t,n=0)=>[i.x-e*i.fz+n*i.fx,i.y+t-e*(i.bank||0),i.z+e*i.fx+n*i.fz],ut=(i,e,t,n,r,o,a,s)=>i.quad(J(e,n,o),J(e,r,o),J(t,r,o),J(t,n,o),a,s);function li(i,e,t,n,r,o,a,s,l=0){i.quad(J(e,t-n/2,r,l),J(e,t+n/2,r,l),J(e,t+n/2,r+o,l),J(e,t-n/2,r+o,l),a,s)}function si(i,e,t,n,r,o,a,s){n>0&&([e,t]=[t,e]),i.quad(J(e,n,r),J(t,n,r),J(t,n,r+o),J(e,n,r+o),a,s)}function o0(){let i=new Map,e=40;function t(n,r){let o=Math.floor(n.x/e)*1e3+Math.floor(n.z/e);i.has(o)||i.set(o,[]),i.get(o).push({x:n.x,z:n.z,r})}for(let n=0;n<mt;n+=2)t(Me(n),12.25),(n>pn-23||n<224)&&t(Me(n,15.5),6.3);return([n,r,o],a=0)=>{let s=a+13;for(let l=Math.floor((n-s)/e);l<=Math.floor((n+s)/e);l++)for(let c=Math.floor((o-s)/e);c<=Math.floor((o+s)/e);c++){let d=i.get(l*1e3+c);if(d){for(let u of d)if((u.x-n)**2+(u.z-o)**2<(u.r+a)**2)return!1}}return!0}}function al(i,e,t,n,r){let o=J(e,t,-1),a=J(e,t,n);i.rod(o,a,.21,5259317,4,.13);let s=r?[2113598,2773320,3498327]:[2706486,4420168,6656082],l=n*(r?.24:.35);if(r)for(let c=0;c<3;c++)i.rod(J(e,t,n*(.22+c*.21)),J(e,t,n*(.66+c*.22)),l*(1-.18*c),s[c],6,.065);else{i.rod(J(e,t,n*.36),J(e,t,n*.75),l*.39,s[0],6,l),i.rod(J(e,t,n*.75),a,l,s[1],6,l*.53),i.rod(a,J(e,t,n*1.1),l*.53,s[2],6,.02);for(let c of[-1,1]){let d=J(e,t+l*c*.64,n*.73);i.rod(J(e,t,n*.45),d,l*.39,s[0],5,l*.59),i.rod(d,J(e,t+l*c*.59,n*(.89+.08*c)),l*.59,s[1],5,l*.09)}}}function Rh(i,e,t,n){let r=J(e,t,-1),o=J(e,t+1,n);i.rod(r,o,.225,6897972,5,.145);for(let a=0;a<11;a++){let s=2.4+Rt()*1.85,l=a*qi*2/11,c=Math.sin(l),d=Math.cos(l),u=.55,h=at(o,c*s,Rt()*2.7-1.8,d*s),g=at(o,c*s*.51-u*d,1.2+Rt()*.45,d*s*.51+u*c),m=at(g,u*d*2,-.17,-u*c*2),x=at(g,u*d,.19,-u*c),p=[1523520,3498314,2110777,4285002,2242355][a%5];i.tri(o,g,x,p),i.tri(x,g,h,qe(p,.84)),i.tri(o,x,m,qe(p,1.2)),i.tri(m,x,h,p)}}function wh(i,e,t,n){let r=Math.sign(n);i.rod(J(t,n,0),J(t,n,16),.142,6710138,5,.084),i.rod(J(t,n,15),J(t,n-r*1.33,16),.092,$n,4),li(i,t,n-r,3.98,15.84,1.48,ss);for(let o=0;o<2;o++)li(i,t,n-r,3.76,16+o*.61,.49,[12506604,12506604,Qn,Qn],void 0,-.04);for(let o=-1;o<=1;o++)li(i,t,n-r+o*.94,.075,15.92,1.35,$n,void 0,-.06);return li(e,t,n-r,8.8,12.8,7.65,11787007,Qe.glow,-.17),J(t,n-r,16.55,-.17)}function Ch(i,e,t,n,r,o){for(let a=0;a<r;a++){let s=Me(t+a*20),l=Me(t+(a+1)*20),c=Math.sign(n),d=n+c*13,u=J(Me(t+a*20+10),n+6*c,0),h=0;for(let L of[s,l])for(let U of[n-4*c,d+3*c]){let v=J(L,U,0);h=Math.max(h,Math.hypot(u[0]-v[0],u[2]-v[2]))}if(!o(u,h+.35))continue;i.quad(J(s,n,-.8),J(l,n,-.8),J(l,n,3),J(s,n,3),6775419),e.quad(J(s,n,3),J(l,n,3),J(l,d,12),J(s,d,12),Ie,Qe.crowd),i.quad(J(s,d,0),J(l,d,0),J(l,d,14),J(s,d,14),$n),i.rod(J(s,n,2),J(s,d,12.3),.19,ll,4),i.rod(J(s,n,0),J(s,n,15.7),.13,15328219,5);let g=J(s,n-c*4,16),m=J(l,n-c*4,16),x=J(s,d+3*c,14),p=J(l,d+3*c,14),f=J(Me(t+(a+.5)*20),n+5*c,22+Rt()*2),b=(L,U,v,_)=>{let R=i.v(L,v);i.v(U,v),i.v(f,_),i.idx.push(R,R+1,R+2)};b(g,m,11058638,4147039),b(g,x,7502229,3290442),b(m,p,8753324,3949661),b(x,p,5068658,2304576);for(let L of[.25,.5,.75]){let U=g.map((_,R)=>_*(1-L)+m[R]*L),v=f.map((_,R)=>_*.92+U[R]*.08);i.quad(at(U,0,-.18,0),U,f,at(v,0,-.12,0),[4674670,9346743,4411497,2895943])}i.rod(g,m,.14,5530500,4);let M=J(s,n+c*.25,15.2),S=J(l,n+c*.25,15.2);i.quad(M,S,at(S,0,.21,0),at(M,0,.21,0),[4805997,4805997,16772045,16772045]),i.quad(at(M,0,.21,0),at(S,0,.21,0),at(S,0,.29,0),at(M,0,.29,0),Qn);let w=at(g,0,-.34,0),A=at(m,0,-.34,0);i.quad(w,A,m,g,[4412775,4412775,10021104,10021104]),i.quad(at(w,0,-.1,0),at(A,0,-.1,0),A,w,12845055),i.rod(J(s,n,12),g,.11,15721188,5),i.rod(J(s,n,12),f,.09,16446435,4),si(e,s,l,n,1,1.95,Ie,Qe.ads[a%3]),i.rod(J(s,n,3.1),J(l,n,3.1),.074,Qn,4)}}function sl(i,e,t,n,r,o,a){for(let u=0;u<6&&!a(J(t,n,0),o*.51);u++)n+=24*Math.sign(n);if(!a(J(t,n,0),o*.51))return;let[s,l,c]=J(t,n,-12),d=o/2;for(let u=0;u<3;u++){let h=d*(1-.16*u),g=r*(u===2?.17:.42),m=l+g,x=6;for(let p=0;p<x;p++){let f=p*2*qi/x,b=(p+1)*2*qi/x,M=[s+Math.cos(f)*h,l,c+Math.sin(f)*h],S=[s+Math.cos(b)*h,l,c+Math.sin(b)*h];e.quad(M,S,at(S,0,g,0),at(M,0,g,0),qe(Ie,.73+.17*Math.cos(f)),Qe.glass),i.quad(at(M,0,g,0),at(S,0,g,0),at(S,0,g+.52,0),at(M,0,g+.52,0),u===2?Qn:9863048)}i.box(s,m,c,h*1.39,.53,h*1.39,3289674),l=m+.52}i.rod([s,l,c],[s,l+r*.12,c],.19,$n,4),i.box(s,l+r*.12,c,.6,.7,.6,16733542)}function a0(i,e,t,n){let r=Me(t);for(let o of[-11.05,11.05])i.rod(J(r,o,0),J(r,o,8),.31,$n,5),i.rod(J(r,o,4.5),J(r,o*.64,7),.18,ll,4);li(i,r,0,21.8,5.95,2.54,ss),li(e,r,0,10.56,6.05,2.305,Ie,n,-.05);for(let o of[-8,8])li(e,r,o,5.1,6.61,1.35,Ie,Qe.ads[0],-.05);if(i.rod(J(r,-10.9,5.98),J(r,10.9,5.98),.077,Ln,4),t===6){li(i,r,0,4.6,4.45,1.49,1053217,void 0,-.09);for(let o=0;o<5;o++)for(let a=0;a<2;a++)li(i,r,(o-2)*.83,.49,4.62+a*.606,.475,5573401,void 0,-.11)}}function s0(i,e,t){let n=Me(t),r=Me(t+20);si(e,n,r,20.5,0,4.6,Ie,Qe.garage),si(e,n,r,21.24,4.6,7.5,Ie,Qe.hotel);for(let o=0;o<3;o++){let a=4.6+3.65*o;si(i,n,r,19.5,a,.5,[5921908,5921908,12569302,12569302]),si(i,n,r,19.48,a,.075,Qn),ut(i,n,r,19.5,34,a,6578805)}i.rod(J(n,20.1,0),J(n,20.1,12),.18,ll,4),si(e,n,r,19.4,12,2,Ie,t>mt-80&&t<mt-26?Qe.team:Qe.ads[0]),i.rod(J(n,19.39,14),J(r,19.39,14),.082,Ln,4)}function l0(i,e,t){let n;for(let r of[62,88,112,142,176,-96,-130,-165]){let o=Me(4395,r);if(t([o.x,0,o.z],74)){n=o;break}}if(n){for(let r=0;r<26;r++){let o=r/26*2*qi,a=(r+1)/26*2*qi,s=(d,u,h)=>[n.x+Math.cos(d)*(38+u),h,n.z+Math.sin(d)*(65+u)],l=s(o,0,0),c=s(a,0,0);e.quad(l,c,s(a,0,22),s(o,0,22),Ie,Qe.hotel);for(let d=0;d<5;d++)i.rod(s(o,1,4*d+4),s(a,1,4*d+4),.31,14334122,4);for(let d=0;d<4;d++){let u=(h,g)=>s(h,3+5*Math.sin(g*qi*.25),16+12*g*.25+3*Math.cos(3*h)+2*Math.cos(7*h));e.quad(u(o,d),u(a,d),u(a,d+1),u(o,d+1),Ie,Qe.shell)}}for(let r=0;r<12;r++){let o=Me(4284+r*2.2),a=Me(4284+(r+1)*2.2);ut(i,o,a,-23,32,10,3682378),(!r||r===11)&&li(e,o,0,62,10,7,Ie,Qe.shell),r%3===0&&i.rod(J(o,-20,9.88),J(o,26,9.88),.09,16095231,4)}}}function c0(i,e,t){let n=0,r=J(e,t,1,-7),o=J(e,t,1,9);for(let a of[-1,1]){let s=J(e,t+a*2.6,1.76,-7),l=J(e,t+a*2.5,1.7,5);i.quad(s,l,J(e,t+a*2.3,-.1,5),J(e,t+a*2.4,-.1,-7),16047308),i.tri(l,o,at(o,0,1.1,0),16242099),i.quad(J(e,t+a*2,1.7,-5),J(e,t+a*2,1.7,4),J(e,t+a*1.4,3.6,1),J(e,t+a*1.4,3.6,-3),3486283),i.rod(J(e,t+a*1.4,3.7,-4),J(e,t+a*1.4,3.7,2),.24,Ie)}i.rod(J(e,t,1),J(e,t,9),.078,Qn,4),i.tri(J(e,t,8),J(e,t,5),J(e,t,6,-3),16764567)}function f0(){let i=new Float32Array(mt),e=new Float32Array(mt);function t(o,a){let s=a<0?i:e;for(let l=-38;l<=38;l++){let c=tn(o+l),d=Math.exp(-l*l/275);s[c]=Math.max(d,s[c])}}function n(o,a){let s=a|0;return o[s]+(a-s)*(o[(s+1)%mt]-o[s])}function r(o,a){let s=tn(o),l=n(i,s),c=n(e,s);return Math.min(1,(l+c)*.78+Je(a/23,-.45,.45)*(c-l))}return{left:i,right:e,lamp:t,illumination:r}}function Ph(i,e,t,n){let r=t*n,o=ac[tn(t)|0];for(let a of[-1,-.56,0,.56,1])i.v(J(e,a*vs+o*(1-Math.abs(a)),0),Ie,.5+.5*a,r)}function Dh(i,e=13571109,t=null){Rt=ti(pa);let n=t!==null,r=t===!1,o=new lt,a={x:0,y:0,z:0,fx:0,fz:-1};r&&(Dt.id==="yas"||Dt.id==="sepang"?Rh(o,a,0,10):al(o,a,0,10,Dt.id==="spielberg"));let s=r?o.mesh(i.plain):null;Rt=ti(pa);let l=o0(),c=Dt.id==="yas",d=Dt.id==="sepang",u=Dt.id==="spielberg",h=!c&&!d;Ln=c?1154990:d?1281657:u?482981:1474886;let g=c?9796979:d?4752203:u?6328922:5338961,m=c?[1165,1265,1365,2443,2543,3445,3545,3645,3745]:d?[295,1100,2340,3790,4290,4390,4510,4610,4710,4810]:u?[265,1100,1200,1900,2e3,3500,3800]:[490,590,1690,1790,2300,3690,4900,5e3,5100],x=c?[6,421,1190,1515,2220,2700,3350,3840,4700]:[6,...Dt.zones.map(v=>v[0]-56),...xs.filter((v,_)=>_%4===0).map(v=>v-81)],p=xs.filter(v=>{for(let _=-56;_<=56;_+=8)if(Math.abs(Me(v+_).k)>.009)return!0;return!1}),f=new Kt,b=[],M=96,S=f0();for(let v=0;v<mt;v+=M){let Q=function(W,ce){W>=v&&W<_&&ce()},_=Math.min(v+M,mt);if(mt-v<5)break;mt-_<5&&(_=mt);let R=new lt,y=new lt,P=new lt,F=new lt,O=new lt,V=new lt,j=new lt,H=[],ee=[];Rt=ti(pa+v*13);for(let W=v;W<_;W+=4){let ce=Math.min(_,W+4),te=Me(W),z=Me(ce),Y=Math.round(mt/23)/mt;W===v&&Ph(R,te,W,Y);let ie=R.data.length/8-5;Ph(R,z,ce,Y);for(let ge=ie;ge<ie+4;ge++)R.idx.push(ge,ge+1,ge+6,ge,ge+6,ge+5);for(let ge of[-1,1]){let oe=ge,Pe=oe>0&&(W>pn-22||W<222),_t=Pe?Math.min(ma(tn(ce)),ma(W)):0,D=Math.abs(te.k)>.003,et=oe*vs,Ne=et+oe*.98,Le=oe*10.9,Se=oe*11.14;if(ut(y,te,z,et-.17*oe,et,.02,Ie),!Pe&&W%12===0&&ut(V,te,Me(W+.92),et-oe*.42,et-oe*.24,.022,16247988),D&&(ut(V,te,z,et,Ne,.017,W%8===0?14228267:16183275),si(V,te,z,Ne,.018,.035,6307923)),ut(y,te,z,et,Ne,0,D?W%8===0?14623285:16773094:Ln),!D&&W%12===0){let xe=Me(Math.min(_,W+12));Math.abs(xe.k)<.003&&ut(V,te,xe,Ne-oe*.19,Ne-oe*.09,.014,qe(Ln,1.55))}let st=D?qe(Ln,1.18):qe(Ln,.8);if(ut(y,te,z,Ne,Le,0,[st,qe(st,.37),qe(st,.37),st]),Pe&&(ut(O,te,z,Le,21,-.007,10525864,[0,W/11,1,ce/11]),_t<1&&ut(O,te,z,Ne,15,.013,10854574,[0,W/7,1,ce/7]),ut(y,te,z,12.6,12.73,.02,Ie),ut(y,te,z,16.02,16.13,.02,16768326)),(!Pe||_t>.99)&&(si(y,te,z,Le,-.42,1.51,[6317175,6317175,13288639,13288639]),ut(y,te,z,Le,Se,1.09,14999515),si(y,te,z,Le-oe*.026,.048,.182,Ln)),(!Pe||_t>.99)&&W%16===0&&W+16<=_&&(!Pe||ma(tn(W+16))>.99)){let xe=Me(W+16),ke=lc(W)?2:Math.floor(W/160)%4;Math.abs(te.k)<.015&&si(P,te,xe,Le-oe*.11,.27,.76,Ie,Qe.ads[ke]),!Pe&&Math.abs(te.k)<.009&&si(j,te,xe,Se,1.04,2.48,Ie,Qe.fence)}if(!Pe){let xe=ke=>oe*Je(.82/Math.max(.001,ke.k*oe),12.2,31);y.quad(J(te,Se,-.24),J(te,xe(te),-.26),J(z,xe(z),-.26),J(z,Se,-.24),D&&c?4951191:g)}Pe&&(si(y,te,z,20.6,-.4,1.1,5924472),ut(y,te,z,20.6,21,.73,12959684),W<222&&W>95&&si(y,te,z,20.6,.71,1.35,1533572))}}for(let W=v;W<_;W+=48){let ce=Me(W),te=W>mt-245||W<224,z=te||m.some(Y=>W>=Y-21&&W<Y+102);if((!te||W%96===0)&&(S.lamp(W,-13.28),ee.push(wh(y,F,ce,-13.28))),W%96===0){let Y=W+(te?25:23),ie=te?20.5:13.24;S.lamp(Y,ie),ee.push(wh(y,F,Me(Y),ie))}if(!te&&!z){c&&W>320&&W<4200&&W%96===0&&sl(y,P,ce,-115-Rt()*35,26+Rt()*34,16+Rt()*15,l);for(let Y=0;Y<4;Y++){let ie=Me(W+Y*12),ge=Y%2?1:-1,oe=ge*(19+Rt()*7),Pe=7+6*Rt();l(J(ie,oe,0),5.4)&&(h||!c||W<4130||W>4490)&&(r?H.push(new je().makeScale(.98,Pe/10,.98).setPosition(...J(ie,oe,0))):h?al(V,ie,oe,Pe,u):Rh(V,ie,oe,Pe));let _t=ge*(35+Rt()*5),D=J(ie,_t,-.25);l(D,7)&&(h||d?al(y,ie,_t,Pe*1.17,u):y.box(...D,11,1.85+Rt()*3,6,3556164))}}if(c)W>=3770&&W<4090&&l(J(ce,-27,0),10)&&c0(y,ce,-27),(W>500&&W<1100||W>1650&&W<2250||W>2730&&W<3400||W>3820&&W<4080)&&W%96===0&&sl(y,P,ce,72+Rt()*72,18+Rt()*42,14+Rt()*15,l);else if((u||d)&&W%96===0)for(let Y of[-1,1]){let ie=Y*(170+46*Rt()),ge=J(ce,ie,-ce.y-11);if(l(ge,103)){let oe=18+Rt()*(u?56:17),Pe=J(ce,ie+4,oe*.68);y.rod(ge,Pe,99,u?5399936:4153426,9,50),y.rod(Pe,J(ce,ie+9,oe),50,u?6782348:5533267,9,9)}}}for(let W of x)Q(W,()=>a0(y,P,W,Qe.ads[W===6?1:W%3]));for(let[W,ce]of sc)Q(W,()=>{let te=Me(W);ut(y,te,Me(W+.46),-8.55,8.55,.017,3792830);for(let z of[-1,1])li(P,te,10.51*z,1.63,1.11,1.18,Ie,Qe.drs),y.rod(J(te,z*10.51,0),J(te,z*10.51,1.2),.065,$n)});for(let W of p)for(let ce=0;ce<3;ce++){let te=W-50*(ce+1);Q(te,()=>{let z=Me(W+13).k<0?10.55:-10.55,Y=Me(te);li(P,Y,z,1.6,1.16,.92,Ie,Qe.dist[ce]),y.rod(J(Y,z,0),J(Y,z,1.1),.054,ss)})}for(let W=mt-194;W<mt+129;W+=20)Q(tn(W),()=>s0(y,P,W));for(let W of[mt-227,mt-127,mt-27,73,...m])Q(tn(W),()=>Ch(y,P,W,-21,5,l));Q(161,()=>Ch(y,P,173,-21,3,l)),Q(0,()=>{for(let W=0;W<2;W++)for(let ce=0;ce<34;ce++)ut(y,Me(.4*W),Me(.4*(W+1)),ce*.5-8.5,ce*.5-8,.023,(ce+W)%2?Ie:1645349);if(c)for(let W=0;W<7;W++)sl(y,P,Me(238+W*10),65+Rt()*77,27+Rt()*51,14+Rt()*12,l)}),Q(pn,()=>{li(P,Me(pn),9.7,1.8,1.5,.95,Ie,Qe.dist[3]),li(P,Me(pn+58),15.9,8.4,4.85,1.32,Ie,Qe.pit);for(let W of[11.15,20.05])y.rod(J(Me(pn+58),W,0),J(Me(pn+58),W,6),.13,ss,5)}),Q(Ti,()=>{let W=Me(Ti-4),ce=Me(Ti+4);ut(y,W,ce,14.6,19.2,.038,[3355460,4540509,2435384,2697529]);for(let te of[-1,1]){ut(y,W,ce,16.9+2.1*te,16.9+2.3*te,.041,e),ut(y,W,ce,16.9+1.97*te,16.9+2.04*te,.043,Ie);for(let z of[-1.67,1.77]){let Y=Ti+z;ut(y,Me(Y-.7),Me(Y+.7),16.9+1.63*te,16.9+2.26*te,.044,qe(e,.78));for(let ie of[-.44,.44])ut(y,Me(Y+ie),Me(Y+ie+.054),16.9+.61*te,16.9+1.41*te,.045,16766047);ut(y,Me(Y-.38),Me(Y+.38),16.9+1.38*te,16.9+1.42*te,.045,16766047)}for(let z=0;z<3;z++){let Y=Ti-3.82+z*.33;y.quad(J(Me(Y),16.9+te*.359,.046),J(Me(Y+.143),16.9+te*.36,.046),J(Me(Y+.325),16.9,.046),J(Me(Y+.182),16.9,.046),Ie)}}ut(y,Me(Ti+2.8),Me(Ti+2.94),14.87,18.96,.049,16766756),si(P,Me(Ti-7),Me(Ti+7),19.91,3.34,1.98,Ie,Qe.team)}),c&&Q(4350,()=>l0(y,P,l));for(let W=0;W<20;W++){let ce=mt-6-8*W,te=(W%2?1:-1)*2.65;Q(ce,()=>{for(let ie of[-1,1]){let ge=te+ie*.9;ut(F,Me(ce-2.36),Me(ce+2.2+.22*(W%4)),ge-.22,ge+.22,.018,Ie,Qe.rubber)}let z=Me(ce+2.95),Y=Me(ce+3.075);ut(y,z,Y,te-1.39,te+1.39,.026,Ie);for(let ie of[-1,1])ut(y,Me(ce-1.7),Y,te+1.28*ie,te+1.39*ie,.022,16381415);ut(y,Me(ce+1.64),Me(ce+1.75),te-1.29,te+1.29,.024,16240710)})}let me=Jn(i,{plain:y,road:R,decal:P,track:O,alpha:F}),Ee=n?new Kt:Jn(i,{plain:V,alpha:j});if(H.length){let W=new zn(s.geometry,i.plain,H.length);H.forEach((ce,te)=>W.setMatrixAt(te,ce)),W.computeBoundingSphere(),Ee.add(W)}f.add(me,Ee),b.push({base:me,near:Ee,lamps:ee,s:(v+_)/2,p:Me((v+_)/2),foliage:n?ol(V):null,fences:n?ol(j):null,slot:null})}let w=new lt;for(let v=-1260;v<1800;v+=180)for(let _=-1980;_<1440;_+=180)w.quad([v,-1,_],[v+180,-1,_],[v+180,-1,_+180],[v,-1,_+180],c&&_>=360&&v<140?2128010:g);let A=w.mesh(i.plain);A.renderOrder=.8,f.add(A);let L=n?Ah(f,i,b,t):null;f.updateMatrixWorld(!0),f.traverse(v=>{v.matrixAutoUpdate=!1,v.matrixWorldAutoUpdate=!1});let U;return{world:f,chunks:b,illumination:S.illumination,light(v,_){let R=Number(v)+2*Number(_);if(R===U)return;U=R;let y=new be,P=mt/Math.round(mt/23);for(let{base:F}of b){let O=F.children.find(H=>H.material===i.road||H.material===i.wet);if(!O)continue;let{color:V,uv:j}=O.geometry.attributes;for(let H=0;H<V.count;H++){let ee=j.getX(H)*2-1,Q=tn(Math.round(j.getY(H)*P)),me=S.left[Q]*(1-ee)*.5,Ee=S.right[Q]*(1+ee)*.5,W=c?Je(Math.min(Q-4278,4317-Q)/8,0,1):0,ce=ee*ee,te=Math.abs(ee)>.7,z=(me+Ee)*(te?.63:1.1),ie=(v?(_?.41:.51)+(_?.55:.44)*z:_?.76:.95)-.1*ce+.022*Math.cos(2*qi*Q*37/mt),ge=Ee*(_?.2:.12),oe=me*(_?.25:.12);y.setRGB(Je(ie+ge+(v?0:.049)+W*.28,0,1.24),Je(ie+.056+.04*me-W*.1,0,1.2),Je(ie+(v?.155:.035)+oe+W*.31,0,1.35),Et),V.setXYZ(H,y.r,y.g,y.b)}V.needsUpdate=!0}},show(v,_,R,y=0,P={near:200}){L&&(this.active=L(v,y,P));for(let F of b){let O=ni(F.s-v),V=(_.x-F.p.x)**2+(_.z-F.p.z)**2;F.base.visible=O>-82&&O<R+58||V<(R*.77)**2,F.near.visible=O>-75&&O<P.near+48}}}}function d0(i,e,t){let n=i.paint?7:5,r=new lt,o=1250593,a=qe(e,.83);function s(l,c){let d;for(let[u,h,g,m,x,p]of l){let f=r.data.length/8;for(let b=0;b<c;b++){let M=b*qi*2/c,S=Math.cos(M),w=Math.sin(M),A=qe(x,.87+.14*w+.17*Math.sin(3*M));p&&S>.14&&(A=qe(p,.9+.33*w));let L=r.v([-(h+g*S),u,m*w],A);if(d!==void 0){let U=(b+1)%c;g&&r.idx.push(d+b,L,f+U),r.idx.push(d+b,f+U,d+U)}}d=f}}s([[.31,-.035,.113,.154,o],[.424,.001,.133,.162,o],[.453,.004,.137,.165,t],[.474,.011,.138,.164,a],[.682,.066,.164,.21,e],[.749,.078,.159,.2,e],[.794,.095,.083,.132,o]],i.paint?8:6),s([[.758,.128,.103,.108,o],[.795,.135,.16,.147,o],[.847,.14,.179,.156,e],[.862,.14,.182,.162,t,725019],[.956,.128,.186,.164,e,2505047],[.97,.127,.174,.158,Ie,9356767],[.988,.123,.173,.158,o],[1.049,.127,.144,.135,e],[1.088,.122,.079,.084,e],[1.098,.123,0,0,t]],i.paint?12:10);for(let l of[-1,1]){let c=l>0?.31:.16,d=[-c,.238,l*.206],u=[.13,.09,l*.193];r.rod([0,.41,l*.106],d,.105,a,6,.087),r.rod(d,u,.087,qe(e,.54),6,.064),r.rod([-(c-.03),.272,l*.207],[-(c+.04),.218,l*.207],.095,o,6),r.box(.147,.065,l*.193,.252,.11,.14,o),r.box(.146,.017,l*.193,.246,.024,.141,5264482);let h=[-.085,.684,.193*l],g=[-.132,.499,.254*l],m=[-.42,.405,.074*l];r.rod(h,g,.098,a,n,.077),r.rod(g,m,.08,e,n,.055),r.rod([-.289,.447,.151*l],[-.326,.437,.133*l],.072,t,n),r.rod([-.363,.425,.11*l],m,.064,o,n),r.rod(m,[-.464,.417,.044*l],.065,o,n),r.rod([-.076,.72,.191*l],[-.106,.642,.229*l],.076,t,n),r.box(-.057,.927,.152*l,.077,.082,.031,o),r.box(-.055,.939,.169*l,.04,.032,.009,t)}return r.rod([-.33,.427,0],[-.508,.427,0],.062,$n,7),r.rod([-.508,.427,0],[-.606,.427,0],.047,11974845,7),r.rod([-.388,.425,0],[-.31,.286,0],.03,o,4),r.mesh(i.plain)}function Lh(i,e=15142934,t=16768050){let n=new Kt,r=[],o=d0(i,e,t),a=new lt,s=i.paint?Ho(o,i.plain,4):null;s&&n.add(s);for(let d of[-1,1])for(let u of[-1.772,1.67]){let h=s?new ot:o.clone();h.rotation.set(0,d<0?qi:0,0,"ZYX"),s||n.add(h),r.push({x:d,z:u,obj:h});let g=d*2;a.quad([g-.62,.004,u+.51],[g+.62,.004,u+.51],[g+.62,.004,u-.51],[g-.62,.004,u-.51],Ie,Qe.shadow)}let l=a.mesh(i.alpha);l.renderOrder=1,n.add(l);let c=Me(Ti,16.9);return n.position.set(c.x,c.y+.05,c.z),n.rotation.y=c.yaw,{team:n,update(d){if(n.visible=Math.abs(ni(d.p.s-Ti))<68&&!!d.box,!n.visible)return;let u=d.pit==="stop"?Je(Math.min(2.2-d.stop,d.stop)*4,0,1):0,h=d.pit==="stop"?Math.sin(qi*Je((2.2-d.stop-.39)/1.37,0,1)):0,g=2.46-.799*u+.405*h;l.scale.x=g*.5;let m=0;for(let{x,z:p,obj:f}of r)f.position.set(x*g,.029*u+.005*u*Math.sin(d.time*18),p),f.rotation.z=-x*.106*u,s&&(f.updateMatrix(),s.setMatrixAt(m++,f.matrix));s&&(s.instanceMatrix.needsUpdate=!0)}}}var fi=Math.PI,Zt=1644320,ci=3683907;function u0(i,e){let t=(n,r)=>Math.min(255,n+(r-n)*e)|0;return t(i>>16,239)<<16|t(i>>8&255,245)<<8|t(i&255,255)}function er(i,e,t,n,r=.7,o=!1,a=""){o&&!i.glints&&(i.glints=[]);let s=Array.from({length:n+1},(d,u)=>{let h=Math.sin(2*fi*u/n),g=Math.cos(2*fi*u/n),m=.61+.38*g-.22*h+.41*Math.pow(Math.max(0,g*.78-h*.625),12)+.32*Math.pow(Math.max(0,g*.82+h*.572),24),x=o?.29*Math.pow(Math.max(0,g*.825-h*.565),18)+.49*Math.pow(Math.max(0,g*.54+h*.842),26)+.11*Math.max(0,g):0;return{s:h,t:g,px:Math.sign(h)*Math.abs(h)**r,py:Math.sign(g)*Math.abs(g)**r,light:m,shine:x}});function l(d,u,h,g,m){let[x,p,f,b]=m?fn[m]:[0,0,0,0],M=u-d+1;for(let S=h;S<=g;S++){let[w,A,L,U,v=0,_=t]=e[S];for(let R=d;R<=u;R++){let{s:y,t:P,px:F,py:O,light:V,shine:j}=s[R],H=v+F*U,ee=(A+L)*.5+O*(L-A)*.5,Q,me=0,Ee=0;if(m){let ce=a==="nose"?.5+H/.59:a==="cover"?w/2.2:(w+.836)/2.436,te=a==="nose"?(w+2.89)/1.94:a==="cover"?(ee-.18)/.865:(ee-.136)/.487;me=x+(f-x)*Math.min(1,Math.max(0,ce)),Ee=p+(b-p)*Math.min(1,Math.max(0,te)),Q=65793*Math.min(255,Math.round(166+86*P-22*y))}else Q=qe(_,V),o&&(Q=u0(Q,j));let W=i.v([H,ee,w],Q,me,Ee);if(o&&i.glints.push(W,y,P),S>h&&R>d){let ce=W-M;i.idx.push(ce-1,W-1,W,ce-1,W,ce)}}}}let c=e.length-1;if(!o&&n<=7)l(0,Math.ceil(n*.35),0,c,""),l(Math.floor(n*.65),n,0,c,"");else if(!o||!a)l(0,n,0,c,"");else if(a==="cover")l(0,n/2,0,c,"coverR"),l(n/2,n,0,c,"cover");else if(a==="nose"){let d=e.findIndex(u=>u[0]>=-.62);l(0,n,0,d,"nose"),l(0,n,d,c,"")}else l(0,n,0,c,e[0][4]>0?"podR":"pod")}function h0(i,e){let t=i.geometry.attributes.color,n=t.array.slice();i.geometry.userData.glints=e,t.setUsage(hn);let r=1/0,o=-1;return(a,s=1)=>{let l=Math.round(s*9);if(Math.abs(r-a)<.024&&o===l)return;r=a,o=l;let c=.74+.26*s,d=.68*Math.cos(a+.48),u=Math.sqrt(1-d*d);for(let h=0;h<e.length;h+=3){let g=e[h],m=e[h+1],x=e[h+2],p=Math.max(0,m*d+x*u),f=p*p,b=f*f,M=b*b,S=M*M,w=(.42*S*S*b+.095*M)*(.5+.5*s),A=3*g;t.setXYZ(g,n[A]*c+(1-n[A])*w,n[A+1]*c+(.88-n[A+1])*w,n[A+2]*c+(.78-n[A+2])*w)}t.needsUpdate=!0}}function kr(i,e,t,n,r,o,a){i.quad([e-r,t-o,n],[e+r,t-o,n],[e+r,t+o,n],[e-r,t+o,n],a)}function p0(i,e,t,n,r,o,a,s,l){let c=t*(r?.924:.902),d=r?.33:.43,u=.382,h=u+.012,g=o?l?36:22:s?l?20:14:l?10:8,m=o?[[-.5,.3],[-.495,.338],[-.456,.368],[-.36,.38],[-.29,.381],[-.21,.382],[-.1,.383],[.12,.383],[.19,.382],[.27,.382],[.38,.38],[.46,.365],[.5,.33],[.5,.22],[.51,0]]:[[-.5,.35],[-.38,.38],[.38,.38],[.5,.34],[.5,0]],x=[.43,.66,1.07,1.2,1,.91,1.04,.95,.87,1.03,1.21,.72,.47,.45,.37],p=(P,F)=>{let O=Math.max(0,Math.cos(P-.72)),V=Math.max(0,Math.cos(P-.22)),j=.26+.48*O+.79*O**9+.64*V**36;return qe(3684932,j*x[F])},f=([P,F],O)=>[c+t*P*d,h+F*Math.cos(O),n+F*Math.sin(O)],b=P=>.55+.4*Math.cos(P)+.23*Math.sin(P)+.85*Math.pow(Math.max(0,Math.cos(P-.74)),7),M=m.length-(o?0:1),[S,w,A,L]=vh;for(let P=0;P<=g;P++){let F=P*2*fi/g;for(let O=0;O<M;O++){let V=o?i.v(f(m[O],F),p(F,O),S+(A-S)*(.5+m[O][0]),w+(L-w)*P/g):i.v(f(m[O],F),qe(2566455,b(F)*(O===0||O===M-1?.52:1)));!P||!O||((!o||O<M-1)&&i.idx.push(V-M-1,V-M,V),i.idx.push(V-M-1,V,V-1))}}let U=c-t*d*.505;if(!o){for(let P of[-1,1]){let F=i.v([c+t*P*d*.5,h,n],1512733);for(let O=0;O<g;O++){let V=i.v(f(m[P>0?M-1:0],O*2*fi/g),1512733);i.idx.push(F,V,O===0?F+g:V-1)}}return}let v=(P,F)=>i.v(P,F,.75,.11);function _(P,F,O,V,j=0){let H=i.data.length/8;for(let ee=0;ee<g;ee++){let Q=ee*2*fi/g,me=typeof V=="function"?V(Q):V,Ee=v([P,h+F*Math.cos(Q),n+F*Math.sin(Q)],me);v([P+j,h+O*Math.cos(Q),n+O*Math.sin(Q)],me);let W=ee===g-1?H:Ee+2;i.idx.push(Ee,Ee+1,W+1,Ee,W+1,W)}}i.stripes=[];for(let P of[-1,1])i.stripes.push(i.data.length/8),_(c+t*d*P*.475,.359,.37,qe(a,.82),-t*d*P*.025);i.stripeCount=g*2;let R=v([U,h,n],qe(2631477,.62));for(let P=0;P<g;P++){let F=P*2*fi/g,O=v([U,h+.328*Math.cos(F),n+.328*Math.sin(F)],qe(2631477,.52+.38*Math.max(0,Math.cos(F))));i.idx.push(R,O,P===0?R+g:O-1)}r&&_(U-t*.002,.234,.213,P=>qe(5592934,.81+.53*Math.cos(P)),-t*.001);let y=c+t*d*.515;e.quad([y,h-u,n+t*u],[y,h-u,n-t*u],[y,h+u,n-t*u],[y,h+u,n+t*u],Ie,Qe.wheel)}function zr(i,e,t=0,n="Soft",r=hi[0].drivers[0]){let o=hi[r.team],a=wn[r.team],s=t!==0&&e===16711680,l=s?255:o.trim,c=s?65280:a[6],d=s?65535:a[7],u=t===0,h=t<1,g=t===.5,m=new lt,x=new lt,p=new lt,f=u?new lt:m,b=[],M=[],S=[],w=qe(e,.62),A=qe(e,1.14),L=n==="Soft"?16064561:15658734;if(f.box(0,.134,.24,1.775,.084,3.83,3354941),m.box(0,.187,1.98,1.23,.12,.87,921110),h)for(let _=-3;_<=3;_++)m.box(_*.171,.16,2.29,.019,.205,.38,ci);else for(let _=-2;_<=2;_++)kr(m,_*.193,.16,2.48,.014,.099,ci);if(er(m,[[-2.88,.15,.16,.08],[-2.78,.142,.249,.135],[-2.5,.21,.32,.158],[-1.88,.302,.493,.194],[-1.19,.249,.595,.237],[-.62,.18,.637,.288],[.14,.13,.66,.36],[.94,.15,.53,.324],[1.86,.2,.35,.178],[2.1,.2,.21,.13]],e,u?24:g?16:7,.72,u,"nose"),er(m,[[.016,.38,.75,.165],[.21,.36,.956,.248],[.47,.32,.91,.285],[.85,.28,.765,.27],[1.4,.2,.57,.2],[1.89,.21,.445,.176],[2.1,.19,.37,.16]],c,u?24:g?16:7,.87,u,"cover"),m.quad([0,.43,.48],[0,.52,1.64],[0,.63,1.64],[0,.93,.42],A),m.box(0,.943,.235,.217,.12,.19,c),m.box(0,1.023,.235,.34,.034,.076,Zt),m.box(0,1.052,.233,.131,.029,.065,r===o.drivers[1]||r.number===o.drivers[1].number?16772406:ci),u){m.quad([-.158,.699,1.11],[.158,.699,1.11],[.153,.918,.519],[-.153,.918,.519],Ie,fn.cowl);for(let _=-1;_<2;_++){let R=_*.028;m.quad([R-.014,.7,1.11],[R+.014,.7,1.11],[R+.014,.54,1.55],[R-.014,.54,1.55],(o.id?[l,Ie,l]:[2143365,Ie,16722471])[_+1])}m.box(0,.964,.128,.148,.061,.04,Zt),er(m,[[-.828,.58,.61,.045],[-.566,.57,.668,.24],[-.28,.52,.65,.264],[.17,.57,.65,.21]],Zt,12),er(m,[[-.594,.71,.75,.043],[-.54,.62,.813,.112],[-.413,.6,.864,.155],[-.348,.615,.875,.167],[-.23,.624,.841,.129],[-.184,.645,.8,.032]],l,14,1),er(m,[[-.601,.709,.766,.068],[-.53,.705,.794,.141],[-.4,.696,.793,.16],[-.32,.69,.76,.16]],3420235,12),m.rod([0,.55,-.938],[0,.728,-.898],.022,Zt,7),m.rod([0,.695,-.899],[0,.855,-.75],.025,Zt,7);for(let _=0;_<14;_++){let R=_*fi/14,y=(_+1)*fi/14;m.rod([.313*Math.cos(R),.838,-.407-.35*Math.sin(R)],[.313*Math.cos(y),.838,-.407-.35*Math.sin(y)],.026,ci,7)}x.quad([-.136,.345,-2.434],[.136,.345,-2.434],[.136,.47,-2.02],[-.136,.47,-2.02],Ie,Qe.num)}for(let _ of[-1,1]){if(er(m,[[-.755,.34,.46,.215,_*.535,w],[-.62,.286,.574,.291,_*.53],[-.22,.23,.604,.322,_*.543],[.31,.18,.56,.31,_*.534],[.79,.174,.43,.284,_*.505],[1.34,.16,.32,.16,_*.431],[1.73,.153,.189,.095,_*.316]],e,u?20:g?12:6,.62,u,"pod"),h&&m.box(_*.89,.19,.169,.027,.082,2.4,w),h&&m.box(_*.534,.42,-.76,.406,.104,.024,Zt),h&&m.box(_*.45,.53,1.952,.043,.47,.1,Zt),u){let y=o.id===10&&_>0?Ie:l;m.quad([_*.78,.54,.287],[_*.81,.512,.287],[_*.649,.345,1.1],[_*.604,.391,1.1],y);let P=_*.48-.119,F=_*.48+.119;m.quad([P,.395,1.009],[F,.395,1.009],[F,.522,.491],[P,.522,.491],Ie,fn.shoulder),m.rod([_*.313,.833,-.409],[_*.257,.758,.152],.025,ci,6),m.rod([_*.257,.758,.15],[_*.18,.589,.267],.032,Zt),m.rod([_*.234,.56,-.969],[_*.77,.648,-.924],.014,Zt),m.box(_*.752,.665,-.932,.169,.075,.105,e),m.box(_*.752,.666,-.875,.145,.049,.006,9603756);for(let O=0;O<6;O++)m.rod([_*.39,.599-O*.009,.016+O*.074],[_*.689,.582-O*.013,.106+O*.073],.011,Zt,4);m.rod([_*.868,.203,-.63],[_*.88,.225,.687],.012,l,4),m.rod([_*.364,.578,.18],[_*.294,.45,1.02],.013,l,4),m.rod([_*.609,.999,2.48],[_*.609,.967,2.04],.011,l,4),m.rod([_*.85,.16,-1.27],[_*.97,.35,-1.3],.024,Zt)}for(let y of[-1.772,1.67]){let P=S.length;u&&(S.push([_*(y<0?.924:.902),.394,y]),b.push(new lt([.75,.11,.75,.11])),M.push(new lt)),p0(u?b[P]:m,u?M[P]:p,_,y,y<0,u,L,g,!!i.paint);for(let F of h?[.227,.45]:[.29])for(let O of[-.43,.43])m.rod([_*.145,F+.037,y+O],[_*.86,F,y],.024,ci,u?6:3);m.rod([_*.144,.55,y],[_*.87,.196,y],.023,ci,u?6:3)}u||(m.quad([_*.794,.493,.21],[_*.828,.448,.21],[_*.592,.311,1.21],[_*.556,.346,1.21],l),m.quad([_*.62,.572,.23],[_*.757,.56,.23],[_*.59,.341,1.2],[_*.502,.353,1.2],c));let R=y=>_<0?y:[y[2],y[1],y[0],y[3]];for(let y=0;y<(h?4:1);y++){let P=-2.872+y*.119,F=.086+y*.04;m.quad([_*.092,F,P],[_*1.092,F+.014,P+.137],[_*1.092,F+.057,P+.275],[_*.092,F+.034,P+.135],y===0||y===3?e:ci)}m.quad([_*1.089,.071,-2.8],[_*1.095,.073,-2.147],[_*1.088,.393,-2.203],[_*1.089,.267,-2.661],u?Ie:e,u?R(fn.front):void 0),h?m.box(_*.171,.553,2.128,.036,.65,.135,2368300):kr(m,_*.171,.554,2.2,.022,.319,2368300),m.quad([_*.598,.465,2.045],[_*.606,.62,2.472],[_*.603,1.004,2.485],[_*.596,.959,2.036],u?Ie:e,u?R(fn.end):void 0),h&&m.box(_*.585,.774,2.457,.034,.192,.024,16721964)}if(m.box(0,.713,2.234,1.205,.065,.425,ci),h&&m.box(0,.62,2.256,1.139,.049,.284,Zt),m.box(0,.448,2.24,.178,.172,.32,1512733),h&&m.box(0,.438,2.407,.119,.082,.025,460815),m.box(0,.268,2.437,.083,.097,.029,15667742),u){for(let _=-3;_<3;_++){let R=_*.171,y=(_+1)*.171;m.quad([R,.1,2.14],[y,.1,2.14],[y,.221,2.475],[R,.221,2.475],[592400,592400,3553092,2236715]),m.quad([R,.221,2.475],[y,.221,2.475],[y,.231,2.475],[R,.231,2.475],6842745)}for(let _ of[-1,1]){m.rod([_*.126,.394,2.35],[_*.584,.592,2.23],.018,6382449,5),m.rod([_*.122,.491,2.289],[_*.556,.35,2.277],.014,9737634,5);for(let R=0;R<4;R++)kr(m,_*.595,.71+R*.047,2.48,.0175,.0175,16745067)}m.box(0,.304,2.463,.115,.17,.059,1053466);for(let _=-1;_<=1;_++)for(let R=0;R<4;R++)kr(m,_*.029,.245+R*.037,2.502,.011,.013,13311530);m.box(0,.609,2.16,.048,.645,.084,3025206),m.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,14,.078),m.rod([0,.453,2.449],[0,.453,2.461],.068,591888,14);for(let _=0;_<12;_++){let R=_*fi/6,y=(_+1)*fi/6;m.tri([0,.453,2.461],[.069*Math.cos(R),.453+.069*Math.sin(R),2.461],[.069*Math.cos(y),.453+.069*Math.sin(y),2.461],855056)}m.box(0,.753,2.444,1.202,.013,.02,10066341);for(let _=0;_<18;_++){let R=_*fi/9,y=(_+1)*fi/9,P=(O,V)=>[V*Math.cos(O),.453+V*Math.sin(O),2.469],F=qe(14925981,.71+.33*Math.sin(R));m.quad(P(R,.065),P(y,.065),P(y,.085),P(R,.085),F)}}else m.box(0,.865,2.338,1.168,.218,.177,d),kr(m,0,.932,2.439,.55,.018,l);if(g){er(m,[[-.73,.58,.64,.18],[-.34,.56,.83,.19],[-.22,.56,.75,.15]],ci,10),m.rod([0,.59,-.88],[0,.85,-.77],.027,ci,6);for(let _=0;_<12;_++){let R=y=>[.316*Math.cos(y),.84,-.407-.36*Math.sin(y)];m.rod(R(_*fi/12),R((_+1)*fi/12),.029,ci,5)}for(let _ of[-1,1]){m.rod([_*.31,.84,-.408],[_*.25,.65,.17],.028,ci,5),m.rod([_*.24,.575,-.916],[_*.743,.633,-.887],.012,Zt,5),m.box(_*.737,.655,-.88,.16,.084,.124,e);for(let R=0;R<6;R++)m.rod([_*.43,.596-R*.007,.041+R*.072],[_*.68,.575-R*.017,.123+R*.076],.012,Zt,3);m.rod([_*.58,.97,2.455],[_*.58,.8,2.455],.023,Ie,5)}m.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,12,.078)}let U={plain:m};if(u){for(let _=6;_<m.data.length;_+=8)(m.data[_]===0||m.data[_]===1)&&(m.data[_]=.75,m.data[_+1]=.11);U.carbon=f,U.decal=x,U.alpha=p}let v=Jn(i,U);if(u){let _=v.children[0];if(i.skin&&(_.material=i.skin),i.paint){_.material=i.paint,_.geometry.computeVertexNormals();let R=_.geometry.attributes.normal;for(let y=0;y<m.glints.length;y+=3)R.setXYZ(m.glints[y],m.glints[y+1],m.glints[y+2],.12)}else v.userData.polish=h0(_,Float32Array.from(m.glints))}if(v.userData.rotors=[],u){let _=[];for(let j=0;j<4;j++){let H=S[j];for(let Ee of[b[j],M[j]]){let W=Ee.data;for(let ce=0;ce<W.length;ce+=8)for(let te=0;te<3;te++)W[ce+te]-=H[te]}let ee=Jn(i,{plain:b[j],alpha:M[j]});i.trim&&(ee.children[0].material=i.trim);let Q=ee.children[0].geometry,me=ee.children[1].geometry;_.push({tread:Q,cover:me,indices:b[j].stripes,count:b[j].stripeCount}),ee.position.set(...H),ee.userData.center=H,ee.rotation.order="YXZ",v.add(ee),v.userData.rotors.push(ee)}let R=new be;v.userData.compound=j=>{if(j===v.userData.tyre)return;v.userData.tyre=j;let H=j==="Hard",[ee,Q,me,Ee]=H?Qe.hardWheel:Qe.wheel;R.setHex(qe(H?15658734:16064561,.82));for(let{tread:W,cover:ce,indices:te,count:z}of _){let Y=W.attributes.color,ie=ce.attributes.uv;for(let oe of te)for(let Pe=oe;Pe<oe+z;Pe++)Y.setXYZ(Pe,R.r,R.g,R.b);Y.needsUpdate=!0,ie.setXY(0,ee,Q),ie.setXY(1,me,Q),ie.setXY(2,me,Ee),ie.setXY(3,ee,Ee),ie.needsUpdate=!0;let ge=ce.userData.source;if(ge){for(let oe=0;oe<4;oe++)ge[oe*8+6]=ie.getX(oe),ge[oe*8+7]=ie.getY(oe);ce.userData.revision=(ce.userData.revision||0)+1}}},v.userData.tyre="Soft",v.userData.compound(n);let y=new lt;for(let j=-1;j<=1;j++)for(let H=0;H<4;H++)kr(y,j*.029,.245+H*.037,2.509,.012,.014,16764056);for(let j of[-1,1])y.box(j*.595,.781,2.486,.032,.174,.015,16758165);let P=y.mesh(i.plain);v.add(P),v.userData.rear=P;let F=new lt,O=new lt;F.box(0,.105,-.036,1.165,.212,.075,w),F.box(0,.222,-.026,1.178,.022,.109,1644321);for(let j of[-.55,-.32,.32,.55])F.box(j,.209,.012,.016,.012,.012,12896983);O.quad([-.58,.004,.005],[.58,.004,.005],[.58,.213,.005],[-.58,.213,.005],[13814744,12762575,16250622,Ie],Qe.wing),F.box(0,.232,-.022,1.184,.009,.113,l);let V=Jn(i,{plain:F,decal:O});V.position.set(0,.768,2.413),v.add(V),v.userData.wing=V}return v}function Uh(i){let e=new lt;e.quad([-1.55,.043,3.37],[1.55,.043,3.37],[1.55,.043,-3.37],[-1.55,.043,-3.37],Ie,Qe.shadow);for(let n of[-1,1])for(let r of[-1.77,1.67]){let o=n*.904;e.quad([o-.47,.046,r+.61],[o+.47,.046,r+.61],[o+.47,.046,r-.61],[o-.47,.046,r-.61],Ie,Qe.shadow)}let t=e.mesh(i.alpha);return t.renderOrder=1,t}function Ih(i,e){let t=Xo.findIndex(g=>g.number===e.number),n=new lt,[r,o,a,s]=Pt(...is(t));n.quad([-.573,.76,2.445],[.573,.76,2.445],[.573,.97,2.445],[-.573,.97,2.445],Ie,[r,o,a,s]);let l=[];for(let g of[-1,1]){let m=(x,p)=>g<0?[x,o,p,s]:[p,o,x,s];n.quad([g*.864,.329,-.543],[g*.854,.272,.389],[g*.854,.479,.389],[g*.864,.541,-.543],15592444,m(r,r+(a-r)*.76)),n.quad([g*.27,.65,.226],[g*.282,.606,.413],[g*.282,.764,.413],[g*.27,.816,.226],Ie,m(r+(a-r)*.82,a));for(let x of[-1.772,1.67]){let p=g*(x<0?1.091:1.119),f=n.v([p,.394,x],Ie);l.push(f);for(let b=0;b<=14;b++){let M=b*Math.PI/7,S=n.v([p,.394+.347*Math.cos(M),x+.347*Math.sin(M)],Ie);b&&n.idx.push(f,S-1,S)}}}let c=n.mesh(i.decal),d=c.geometry,u=!1,h;return c.userData.update=g=>{if(u===g.drs&&h===g.tyre)return;let m=d.userData.source;if(u!==g.drs){u=g.drs;let x=d.attributes.position;for(let p=0;p<4;p++){let f=u?p<2?.883:.954:p<2?.76:.97,b=u?p<2?2.51:2.31:2.445;x.setY(p,f),x.setZ(p,b),m&&(m[p*8+1]=f,m[p*8+2]=b)}x.needsUpdate=!0}if(h!==g.tyre){h=g.tyre;let[x,p,f,b]=h==="Hard"?Qe.hardWheel:Qe.wheel,M=d.attributes.uv;for(let S of l)for(let w=-1;w<=14;w++){let A=w*Math.PI/7,L=S+1+w,U=(f+x)*.5+(w<0?0:.48*(f-x)*Math.sin(A)),v=(b+p)*.5+(w<0?0:.48*(b-p)*Math.cos(A));M.setXY(L,U,v),m&&(m[L*8+6]=U,m[L*8+7]=v)}M.needsUpdate=!0}m&&(d.userData.revision=(d.userData.revision||0)+1)},c.userData.update(e),c}function cl(i){let e=new lt;e.box(0,.28,0,1.52,.315,3.85,i),e.box(0,.57,.1,.541,.57,2.56,i),e.box(0,.843,2.02,1.3,.293,.23,i),e.box(0,.15,-2.27,2.12,.134,.443,i),e.box(0,.11,.07,1.78,.1,3.5,ci),e.box(0,.33,2.17,.128,.17,.16,16727097);for(let t of[-.91,.91]){e.box(t*.5,.59,1.98,.09,.58,.13,Zt);for(let n of[-1.65,1.69])e.rod([t-.207,.388,n],[t+.207,.388,n],.383,3157301,9),e.rod([0,.3,n],[t,.3,n],.065,Zt,3)}return e}function fl(i=!1,e=!1){let t=document.createElement("canvas");t.width=128,t.height=128;let n=t.getContext("2d"),r=ti(954),o=i?"255,23,7":"167,201,255";function a(s,l){let c=n.createRadialGradient(64,64,0,64,64,s);for(let[d,u]of[[0,1],[.07,.85],[.18,.43],[.4,.16],[.7,.054],[1,0]])c.addColorStop(d,"rgba("+o+","+u*l+")");n.fillStyle=c,n.fillRect(0,0,128,128)}if(a(64,e?.99:.91),e){n.globalCompositeOperation="destination-out";for(let s=0;s<128;s++)n.fillStyle="rgba(0,0,0,"+r()**2*.83+")",n.fillRect(0,s,128,1)}else n.translate(0,64),n.scale(1,.064),n.translate(0,-64),a(64,.98);return t}var m0=Math.PI,g0=m0/180,ct=new G,dl=new ot,_0=new ji;function Wr(i,e,t,n=0,r=0,o=0){i.position.set(t.x,t.y+.037+o,t.z),i.rotation.set(Math.atan(t.grade),t.yaw+n-r,-t.bank,"YXZ")}function x0(i){let e=i.plain.clone();return e.onBeforeCompile=n=>{let r=He.color_vertex.replace("vColor.xyz *= instanceColor.xyz;",`
    if(vColor.r > 2.0*vColor.g) vColor.xyz = vColor.rrr * instanceColor.xyz;
    else if(vColor.g > 2.0*vColor.r && vColor.b > 2.0*vColor.r) vColor.xyz = vColor.ggg * wingPaint;
    else if(vColor.g > 2.0*vColor.r) vColor.xyz = vColor.ggg * coverPaint;
    else if(vColor.b > 2.0*vColor.r) vColor.xyz = vColor.bbb * flashPaint;
  `);n.vertexShader=`attribute vec3 coverPaint;
attribute vec3 wingPaint;
attribute vec3 flashPaint;
`+n.vertexShader.replace("#include <color_vertex>",r)},[zr(i,16711680,.5).children[0],zr(i,16711680,1).children[0],cl(16711680).mesh(e)].map(n=>{let r=Ho(n,e,19);for(let o of["coverPaint","flashPaint","wingPaint"])r.geometry.setAttribute(o,new yn(new Float32Array(57),3).setUsage(hn));return r})}var Fh=class{constructor(){this.renderer=new as(document.getElementById("view")),this.onboard=!1,this.onCar=!1,this.mirrors=new os,this.shiftLights=0,this.scene=new Lo,this.camera=new Ut(52,1,.25,500),this.sky=document.getElementById("sky").getContext("2d",{alpha:!1}),this.fx=document.getElementById("fx").getContext("2d"),this.startCount=0,this.headlight=fl(),this.tail=fl(!0),this.reflection=fl(!0,!0),this.loc={},this.ahead={},this.behind={},this.bot={},this.shake=0,this.open=0,this.particles=Array.from({length:96},()=>({x:0,y:0,vx:0,vy:0,life:0})),this.cursor=0,this.lens=new _i,this.combined=new je,this.ball=new Xt(new G,3.45)}async init(e){if(this.initialized||(await this.renderer.init(),this.initialized=!0),this.m){let o=new Set(Object.values(this.m).filter(s=>s?.isMaterial));this.scene.traverse(s=>{s.material&&o.add(s.material),s.isInstancedMesh&&s.dispose(),s.geometry?.dispose()});let a=new Set;for(let s of o)s.map&&a.add(s.map),s.envMap&&a.add(s.envMap),s.dispose();for(let s of a)s.dispose();this.scene.clear(),this.renderer.clearScene(),this.skyTexture=null,this.track=this.field=this.instances=this.mechanic=this.player=this.m=null}this.accelerated=!!this.renderer.gpu;let t=this.m=await Th(e.p,this.accelerated);this.track=Dh(t,e.p.color,!this.accelerated),this.scene.add(this.track.world),this.mechanic=Lh(t,e.p.color,hi[e.p.team].trim),this.scene.add(this.mechanic.team),this.player=zr(t,e.p.color,0,"Soft",e.p),this.cockpit=bh(t,e.p),this.cockpit.visible=!1,this.player.add(this.cockpit),this.scene.add(this.player),this.onCar=!1,this.accelerated&&(this.sun=new Oo(16774361,2.05),this.sun.position.set(4,9,-2),this.fill=new No(13952511,5326949,1.08),this.scene.add(this.sun,this.fill),this.instances=x0(t),this.scene.add(...this.instances));let n=Uh(t),r=new Map;this.shadows=this.accelerated?Ho(n,t.alpha,e.cars.length):null,this.shadows&&(this.shadows.renderOrder=1,this.scene.add(this.shadows)),this.field=e.cars.map(o=>{let a=this.shadows?new ot:n.clone(),s={mark:a,color:new be(o.color),level:2,cover:new be(wn[o.team][6]),flash:new be(hi[o.team].trim),wing:new be(wn[o.team][7])};if(this.shadows||this.scene.add(a),o!==e.p){let l=Ih(t,o);s.mount=new Kt,s.mount.add(l),this.scene.add(s.mount),s.plate=l,this.accelerated||(r.has(o.color)||r.set(o.color,[zr(t,o.color,.5,"Soft",o),zr(t,o.color,1,"Soft",o),cl(o.color).mesh(t.plain)]),s.models=r.get(o.color).map(c=>c.clone()),this.scene.add(...s.models))}return s}),this.accelerated&&this.scene.traverse(o=>{o.geometry&&delete o.geometry.userData.source}),this.resize(),this.reset(e)}reset(e){for(let t of this.particles)t.life=0;for(let t of this.field)t.level=2;this.cursor=0,this.open=0,this.camX=e.p.x,this.boost=0,this.far=this.accelerated?e.rain?335:540:e.rain?265:376,this.scene.fog=new Do(e.night?e.rain?4740203:3357281:e.rain?10199469:Dt.id==="yas"?15052704:12506079,.16*this.far,this.far),this.camera.far=this.far+24,this.camera.updateProjectionMatrix(),(this.skyTexture==null||this.previousWet!==e.rain||this.previousNight!==e.night)&&(this.skyTexture=v0(this.m.sky,e.rain,e.night)),this.previousNight=e.night,this.sun&&(this.sun.color.setHex(e.night?14806271:16773068),this.sun.intensity=e.night?1.45:2.2),document.body.classList.toggle("night",e.night),this.previousWet=e.rain,e.rain&&!this.rainFX&&(this.rainFX=new rs),this.track.light(e.night,e.rain),this.track.world.traverse(t=>{(t.material===this.m.wet||t.material===this.m.road)&&(t.material=e.rain?this.m.wet:this.m.road)}),document.body.classList.toggle("rain",e.rain)}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.resize();for(let n of[this.sky,this.fx])n.canvas.width=e,n.canvas.height=t}draw(e,t,n=1){let r=this.renderer.quality,o=e.p,a=mn(o.prevS,o.s,n),s=mn(o.prevX,o.x,n),l=this.camera,c=Me(a,s,this.loc),d=l.aspect,u=o.v/350,h=e.pit==="stop";this.camX=mn(this.camX,Je(o.x,-8.3,e.pit?18:8.3),1-Math.exp(-9*t)),this.boost=mn(this.boost,e.drs?1:0,1-Math.exp(-t*4.7));let g=7.15+.57*u+Math.max(0,1.07-d)*3.9,m=Me(a+Je(o.v*.022,2.5,8),0,this.ahead),x=c.yaw+Math.atan2(Math.sin(m.yaw-c.yaw),Math.cos(m.yaw-c.yaw))*.39,p=Je(2.82-(d-1.4)*.34,2.57,3.1)+.24*u,f=e.flash*Je(o.v/160,.24,1),b=Je(this.camX-o.x,-1.5,1.5);l.position.set(c.x+Math.sin(x)*g-c.fz*b,c.y+p-g*c.grade+f*(Math.random()-.5),c.z+Math.cos(x)*g+c.fx*b);let M=0;if(!e.pit&&Math.abs(o.x)>6.5){let y=Me(o.s-g,0,this.behind),P=(l.position.z-y.z)*y.fx-(l.position.x-y.x)*y.fz,F=Je(P,-9.74,9.74)-P;l.position.x-=y.fz*F,l.position.z+=y.fx*F,M=Math.atan2(F,g)}let S=.207+(d<1?.018:0);l.rotation.set(-S+Math.atan(c.grade),x+M-.026*e.steer+f*(Math.random()-.5)*.021,Je(c.k*o.v/530,-.011,.011)+e.steer*.009,"YXZ");let w=Je(54+(1.68-d)*4,52,63)+3.6*u+this.boost*2;this.track.show(a,c,this.far,o.v,r),this.mechanic.update(e);let A=this.player;A.userData.compound(e.tyre);let L=Je(o.vx/(Math.max(60,o.v)/3.6)*.55,-.15,.15)+e.slip*.047;e.pit&&(L=0),Wr(A,o,c,e.spinYaw,L,h?.12*Math.min(1,e.stop*4,(2.2-e.stop)*4):0);let U=e.night?this.track.illumination(a,s):1;this.accelerated?(this.m.paint.envMapIntensity=.78+U*.53,this.m.trim.color.setScalar(.62+U*.47)):(!this.onboard||h||e.spin)&&A.userData.polish(c.yaw+e.spinYaw,U),A.rotation.z=-c.bank+Je(-c.k*o.v/210,-.035,.035)+e.steer*.026,this.open=mn(this.open,e.drs?1:0,1-Math.exp(-t*10)),A.userData.wing.rotation.x=-1.43*this.open,A.userData.rear.visible=!!(o.braking||(e.rain||e.pit)&&e.time%1<.43);let v=h?Math.sin(Math.PI*Je((2.2-e.stop-.39)/1.37,0,1)):0,_=Je(o.v/210,0,1)*(.011*Math.sin(a*1.65)+.006*Math.sin(a*2.17));A.position.y+=_;for(let y of A.userData.rotors){let[P,F,O]=y.userData.center;y.position.set(P+Math.sign(P)*v*.405,F-_,O),y.children[1].rotation.x=-a/.382,y.rotation.y=O<0?-e.steer*(.3-.17*u):0}let R=this.onboard&&!e.spin&&!h;if(this.onCar!==R){for(let y of this.particles)y.life=0;this.onCar=R;for(let y of A.children){let P=y.userData.center?.[2]<0;y!==A.userData.rear&&(y.visible=y===this.cockpit?R:!R||P)}}if(R){A.userData.rear.visible=!1,x=A.rotation.y;let y=Je((1.28-d)/.86,0,1);w=61+y*30+u*3+this.boost*1.6,S=.197-.073*y,l.position.set(0,1.386+.08*y,.295+.17*y).applyQuaternion(A.quaternion).add(A.position),l.rotation.set(A.rotation.x-S,x,A.rotation.z,"YXZ")}Math.abs(w-l.fov)>.02&&(l.fov=w,l.updateProjectionMatrix()),ct.copy(l.position).sub(A.position).applyQuaternion(_0.copy(A.quaternion).invert());for(let y of A.userData.rotors){let{x:P,z:F}=y.position,O=y.rotation.y,V=(ct.x-P)*Math.cos(O)-(ct.z-F)*Math.sin(O);y.children[1].visible=Math.sign(P)*V>(F<0?.17:.22)}if(l.updateMatrixWorld(),this.combined.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),this.lens.setFromProjectionMatrix(this.combined),this.accelerated)for(let y of this.instances)y.count=0;for(let y of e.cars){let P=this.field[y.id];if(y===o){Wr(P.mark,y,c,e.spinYaw,L);continue}let F=mn(y.prevS,y.s,n),O=ni(F-a),V=O>=-8&&O<this.far-12,j=this.bot;V&&(Me(F,mn(y.prevX,y.x,n),j),this.ball.center.set(j.x,j.y+.4,j.z),V=this.lens.intersectsSphere(this.ball)),P.level=fc(P.level,this.accelerated?O:O+Math.max(0,O-16)*.48,r.level);let H=P.level;if(!this.accelerated)for(let Q=0;Q<3;Q++)P.models[Q].visible=V&&H===Q;if(P.mark.visible=V&&O<r.near*.55,P.mount.visible=V&&H===0,!V)continue;let ee=Je(y.vx/Math.max(20,y.v/3.6),-.1,.1);if(this.accelerated){let Q=this.instances[H];Wr(dl,y,j,0,ee),dl.updateMatrix();let me=Q.geometry.attributes,Ee=Q.count++;Q.setMatrixAt(Ee,dl.matrix),Q.setColorAt(Ee,P.color),me.coverPaint.setXYZ(Ee,P.cover.r,P.cover.g,P.cover.b),me.flashPaint.setXYZ(Ee,P.flash.r,P.flash.g,P.flash.b),me.wingPaint.setXYZ(Ee,P.wing.r,P.wing.g,P.wing.b)}else Wr(P.models[H],y,j,0,ee);P.mount.visible&&(Wr(P.mount,y,j,0,ee),P.plate.userData.update(y)),P.mark.visible&&Wr(P.mark,y,j,0,ee)}if(this.shadows){let y=this.shadows;y.count=0;for(let P of this.field)P.mark.visible&&(P.mark.updateMatrix(),y.setMatrixAt(y.count++,P.mark.matrix));y.instanceMatrix.needsUpdate=!0}if(this.accelerated){for(let y of this.instances)if(y.visible=!!y.count,y.count){let P=y.geometry.attributes;y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0,P.coverPaint.needsUpdate=P.flashPaint.needsUpdate=P.wingPaint.needsUpdate=!0}}this.paintSky(x,S-Math.atan(c.grade),l.fov),this.renderer.render(this.scene,l),this.effects(e,t,A)}paintSky(e,t,n){let r=this.sky,o=r.canvas.width,a=r.canvas.height,s=this.skyTexture,l=a/(2*Math.tan(n*g0/2)),c=a*.5-Math.tan(t)*l,d=Math.ceil(l*5.14),u=d*.5,h=-(.515-(e+1.434)/6.2832)*d+o*.5,g=c-u*.5;for(let m=-1;m<=1;m++){let x=Math.floor(h+m*d);if(x<o&&x+d>=0){let p=Math.max(0,x),f=Math.min(o,Math.ceil(x+d)),b=Math.ceil(a*.62);r.drawImage(s,(p-x)*s.width/d,-g*s.height/u,(f-p+.4)*s.width/d,b*s.height/u,p,0,f-p+.4,b)}}}effects(e,t,n){let r=this.fx,o=r.canvas.width,a=r.canvas.height,s=this.renderer.quality.effects;if(r.clearRect(0,0,o,a),this.onCar&&this.mirrors.draw(this,e),e.rain&&this.rainFX.draw(this,e,t),r.globalCompositeOperation="lighter",this.startCount){let l=Me(5.87,0,this.bot);for(let c=0;c<this.startCount;c++){let d=(c-2)*.83;ct.set(l.x-l.fz*d,l.y+5.16-d*l.bank,l.z+l.fx*d).project(this.camera);let u=(ct.x+1)*o*.5,h=(1-ct.y)*a*.5,g=a*this.camera.projectionMatrix.elements[5]/(this.onCar?168:182);r.drawImage(this.tail,u-2.5*g,h-3*g,g*5,g*6),r.fillStyle="#ff3931",r.fillRect(u-.218*g,h-.5*g,g*.436,g)}}if(e.night)for(let l of this.track.chunks){if(!l.base.visible)continue;let c=ni(l.s-e.p.s);if(!(c<-56||c>268))for(let d of l.lamps){if(ct.fromArray(d).project(this.camera),ct.z>=1||ct.z<0||Math.abs(ct.x)>1.09||Math.abs(ct.y)>1.18)continue;let u=(ct.x+1)*o/2,h=(1-ct.y)*a/2,g=a*Je(8.6*(1-ct.z)/.5+8.6/this.far,.014,.128);r.globalAlpha=e.rain?.99:.8,r.drawImage(this.headlight,u-g*1.7,h-g,g*3.4,g*2)}}for(let l of e.cars){let c=l===e.p;if(c?!n.userData.rear.visible:!l.braking&&!(e.rain&&(e.time+l.id*.19)%1<.42))continue;let d=c?0:ni(l.s-e.p.s);if(c&&e.spin||!c&&(d<4.6||d>54||!this.field[l.id].mark.visible))continue;if(c)ct.set(0,.3,2.51).applyMatrix4(n.matrixWorld);else{let x=Me(l.s-2.46,l.x,this.bot);ct.set(x.x,x.y+.34,x.z)}if(ct.project(this.camera),ct.z>=1||ct.z<0||Math.abs(ct.x)>1.06)continue;let u=(ct.x+1)*o/2,h=(1-ct.y)*a/2,g=a*((1-ct.z)*2+1/this.camera.far)*this.camera.projectionMatrix.elements[5]*.5,m=g*(e.rain?.52:.36);if(r.globalAlpha=e.rain?.98:.8,r.drawImage(this.tail,u-m,h-m,m*2,m*2),c||(r.fillStyle="#ff402b",r.fillRect(u-.039*g,h-.056*g,.078*g,.112*g)),e.rain||c&&e.night){r.globalAlpha=e.rain?.95:.24;let x=h+g*(e.rain?.35:.27);r.drawImage(this.reflection,u-m*.63,x-m*.55,m*1.26,m*(e.rain?2.1:.77))}if(c&&s>.55)for(let x=-1;x<=1;x+=2)ct.set(.599*x,.783,2.487).applyMatrix4(n.matrixWorld).project(this.camera),r.globalAlpha=.63,r.drawImage(this.tail,(ct.x+1)*o/2-m*.41,(1-ct.y)*a/2-m*.6,m*.82,m*1.2)}if(r.globalAlpha=1,!this.onCar&&(e.sparks||e.flash>.2))for(let l=0;l<Math.min(11,t*285)*s;l++){let c=Math.random()<.5?-1:1;ct.set(c*(.24+Math.random()*.52),.132,2.46).applyMatrix4(n.matrixWorld).project(this.camera);let d=this.particles[this.cursor++%this.particles.length];d.x=(ct.x+1)*o/2,d.y=(1-ct.y)*a/2,d.vx=c*(.12+Math.random()*.57)*a,d.vy=(Math.random()-.72)*a,d.life=.14+Math.random()*.19}r.lineWidth=Math.max(1.05,a*.0025);for(let l=this.particles.length-1;l>=0;l--){let c=this.particles[l];c.life<=0||(r.globalAlpha=Math.min(1,c.life*14),c.life>.15&&s>.55&&r.drawImage(this.tail,c.x-a*.015,c.y-a*.015,a*.03,a*.03),r.strokeStyle=c.life>.21?"#fff4a7":c.life>.12?"#ffb129":"#fc4b0e",r.beginPath(),r.moveTo(c.x,c.y),c.x+=c.vx*t,c.y+=c.vy*t,c.vy+=3.6*a*t,c.life-=t,r.lineTo(c.x+.018*c.vx,c.y+.018*c.vy),r.stroke())}if(r.globalAlpha=1,r.globalCompositeOperation="source-over",e.flash>0){let l=r.createRadialGradient(o*.5,a*.5,a*.22,o*.5,a*.5,o*.56);l.addColorStop(0,"rgba(255,25,8,0)"),l.addColorStop(1,"rgba(255,25,8,"+e.flash+")"),r.fillStyle=l,r.fillRect(0,0,o,a)}}};function v0(i,e,t){let n=document.createElement("canvas");n.width=2048,n.height=1024;let r=n.getContext("2d");r.scale(2/3,2/3),r.filter=e?"saturate(.17) brightness(.77) contrast(1.17)":"saturate(1.3) contrast(1.1)",r.drawImage(i,0,0,3072,1536),r.filter="none";let o=r.createLinearGradient(0,405,0,790);if((t?e?["#080d1aef","#111c39ed","#29314ee8","#697688ff"]:["#060922f8","#131f4cf4","#423c77f7","#ad648afb"]:e?["#1e25486b","#263b565e","#8290a8bb","#a3a8bb"]:Dt.id==="yas"?["#1b175496","#62337075","#f755307e","#ffbb83ed"]:["#1b4d83b0","#468fd7a7","#8cb1dca1","#c5dcebe8"]).forEach((d,u)=>o.addColorStop([0,.47,.84,1][u],d)),r.fillStyle=o,r.fillRect(0,0,3072,1536),t&&!e){let d=ti(1123);for(let h=0;h<930;h++)r.globalAlpha=.15+.6*d(),r.fillStyle="#eef4ff",r.fillRect(d()*3072,390+d()*310,1.15,1.15);r.globalAlpha=1;let u=r.createRadialGradient(1745,638,2,1745,638,92);u.addColorStop(0,"#fff8e6"),u.addColorStop(.13,"#f4f2fa"),u.addColorStop(.145,"#dfeaff77"),u.addColorStop(1,"#afcfff00"),r.fillStyle=u,r.fillRect(1644,530,210,210)}if(!e&&!t){let d=r.createRadialGradient(1612,701,0,1612,701,203);d.addColorStop(0,"#fffbee"),d.addColorStop(.055,"#fffcea"),d.addColorStop(.067,"#ffec98"),d.addColorStop(.22,"#ff9f247e"),d.addColorStop(1,"#fe800000"),r.fillStyle=d,r.fillRect(1350,480,530,456)}let s=ti(594),l=Dt.id==="yas",c=Dt.id==="spielberg";for(let d=0;d<3;d++){let u=c?117:l?19:Dt.id==="monza"?36:71,h=t?["#4343699f","#262e59cc","#131834da"]:e?["#727f954d","#62778a68","#515d7280"]:l?["#986e7e44","#82627d70","#68567669"]:["#6377a044","#516b8b63","#38547080"];r.fillStyle=h[d],r.beginPath(),r.moveTo(0,1024);for(let g=0;g<=768;g++){let m=g*2*Math.PI/768,x=783+d*9-u*(.47+.19*Math.sin(7*m+d)+.23*Math.cos(13*m-d)+.08*Math.sin(24*m)+.04*Math.cos(83*m)-.07*s());if(r.lineTo(g*4,x),l&&g%3===0){let p=s()**2*40+d*3;r.fillRect(g*4,x-p,6+s()*12,p+5),p>28&&(r.fillRect(g*4+4,x-p-7,1,7),r.fillStyle="#ffddb99a",r.fillRect(g*4+4,x-p-8,1,1),r.fillStyle=h[d])}}r.lineTo(3072,1024),r.closePath(),r.fill()}if(t&&l){let d=ti(569);for(let u=0;u<210;u++){let h=d()*3072,g=768-d()**3*94,m=8+d()*25;r.fillStyle=d()<.6?"#19203e":"#212951",r.fillRect(h,g,m,165),r.fillStyle=d()<.72?"#72defb":"#ff76b4",r.fillRect(h,g,m,1.6);for(let x=g+4;x<786;x+=5)for(let p=h+2;p<h+m-2;p+=4)d()<.58||(r.fillStyle=d()<.57?"#f9d290":"#a4cefe",r.fillRect(p,x,1.85,1.9))}}return n}export{Fh as View};
