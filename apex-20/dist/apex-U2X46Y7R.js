import{$ as fr,$a as fn,$b as Wi,A as fs,Aa as Jn,Ab as Eo,B as ds,Ba as Qt,Bb as To,Bc as cc,C as us,Ca as ia,Cb as bo,Cc as fc,D as El,Da as Li,Db as yo,E as Ki,Ea as Bt,Eb as Ao,F as Tl,Fa as ra,Fb as Zl,G as bl,Ga as na,Gb as Jl,H as yl,Ha as Zi,Hb as fa,I as Al,Ia as rn,Ib as $l,J as Rl,Ja as pi,Jb as Ei,K as wl,Ka as Ht,Kb as Et,L as Cl,La as zi,Lb as Ui,M as Pl,Ma as nn,Mb as Nr,N as Yn,Na as on,Nb as $e,O as jn,Oa as Ji,Ob as Or,P as Dl,Pa as oa,Pb as ps,Q as Ll,Qa as aa,Qb as Ql,R as Ul,Ra as sa,Rb as ec,S as Il,Sa as la,Sb as tc,T as Fl,Ta as Gt,Tb as da,U as Nl,Ua as $i,Ub as ic,V as Ol,Va as Qi,Vb as rc,W as Bl,Wa as an,Wb as nc,X as Gl,Xa as sn,Xb as oc,Y as jo,Ya as ca,Yb as ms,Z as Ko,Za as ln,Zb as ur,_ as Zo,_a as cn,_b as gs,aa as Jo,ab as dn,ac as ua,b as ui,ba as $o,bb as un,bc as je,c as Wo,ca as Qo,cb as hn,cc as ac,da as ea,db as $n,e as Xo,ea as ta,eb as Qn,ec as ha,f as qn,fa as Vl,fb as eo,fc as mt,g as Hi,ga as Hl,gb as to,h as Mt,ha as Si,hb as io,i as xl,ia as kl,ib as ro,ic as Dt,j as qo,ja as zl,jb as no,jc as _s,k as tn,ka as Wl,kb as oo,kc as sc,l as $t,la as Xl,lb as ao,lc as hr,m as Yi,ma as ql,mb as so,mc as Ti,n as O,na as Yl,nb as lo,o as ze,oa as jl,ob as co,oc as xs,p as vl,pa as hs,pb as fo,q as cs,qa as Pi,qb as uo,qc as er,r as Ml,ra as ki,rb as ho,rc as ii,s as Yo,sa as Ir,sb as po,sc as Je,t as Sl,ta as Kn,tb as mo,u as Ci,ua as dr,ub as go,uc as pr,v as hi,va as Fr,vb as _o,w as St,wa as Di,wb as xo,wc as ve,x as Wt,xa as Zn,xb as vo,xc as lc,y as Mi,ya as It,yb as Mo,z as ji,za as Kl,zb as So,zc as pa}from"./apex-KXPPXNAG.js";var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let n=r[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let n=r.slice(0);for(let o=0,a=n.length;o<a;o++)n[o].call(this,e);e.target=null}}};var Oe=class i{constructor(e,t,r,n,o,a,s,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,n,o,a,s,l,c)}set(e,t,r,n,o,a,s,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=s,u[3]=t,u[4]=o,u[5]=l,u[6]=r,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,n=t.elements,o=this.elements,a=r[0],s=r[3],l=r[6],c=r[1],u=r[4],d=r[7],h=r[2],_=r[5],g=r[8],x=n[0],m=n[3],f=n[6],T=n[1],S=n[4],M=n[7],w=n[2],A=n[5],L=n[8];return o[0]=a*x+s*T+l*w,o[3]=a*m+s*S+l*A,o[6]=a*f+s*M+l*L,o[1]=c*x+u*T+d*w,o[4]=c*m+u*S+d*A,o[7]=c*f+u*M+d*L,o[2]=h*x+_*T+g*w,o[5]=h*m+_*S+g*A,o[8]=h*f+_*M+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*s*c-r*o*u+r*s*l+n*o*c-n*a*l}invert(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],u=e[8],d=u*a-s*c,h=s*l-u*o,_=c*o-a*l,g=t*d+r*h+n*_;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(n*c-u*r)*x,e[2]=(s*r-n*a)*x,e[3]=h*x,e[4]=(u*t-n*l)*x,e[5]=(n*o-s*t)*x,e[6]=_*x,e[7]=(r*l-c*t)*x,e[8]=(a*t-r*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,n,o,a,s){let l=Math.cos(o),c=Math.sin(o);return this.set(r*l,r*c,-r*(l*a+c*s)+a+e,-n*c,n*l,-n*(-c*a+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(vs.makeScale(e,t)),this}rotate(e){return this.premultiply(vs.makeRotation(-e)),this}translate(e,t){return this.premultiply(vs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let n=0;n<9;n++)if(t[n]!==r[n])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vs=new Oe;function ma(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=pn("canvas");return i.style.display="block",i}var dc={};function mr(i){i in dc||(dc[i]=!0,console.warn(i))}function hc(i,e,t){return new Promise(function(r,n){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:r()}}setTimeout(o,t)})}var pc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kh(){let i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(n,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===$e&&(n.r=Ii(n.r),n.g=Ii(n.g),n.b=Ii(n.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(n.r=Br(n.r),n.g=Br(n.g),n.b=Br(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ei?Nr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,a){return n.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,o){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(n,o)},toWorkingColorSpace:function(n,o){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(n,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[Ui]:{primaries:e,whitePoint:r,transfer:Nr,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:r,transfer:$e,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var qe=kh();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mn,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{mn===void 0&&(mn=pn("canvas")),mn.width=e.width,mn.height=e.height;let n=mn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=mn}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pn("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),o=n.data;for(let a=0;a<o.length;a++)o[a]=Ii(o[a]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Ii(t[r]/255)*255):t[r]=Ii(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var zh=0,gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?o.push(Ms(n[a].image)):o.push(Ms(n[a]))}else o=Ms(n);r.url=o}return t||(e.images[this.uuid]=r),r}};function Ms(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wh=0,Ss=new O,Tt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,r=Di,n=Di,o=Qt,a=Li,s=Gt,l=Bt,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Hi(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ss).x}get height(){return this.source.getSize(Ss).y}get depth(){return this.source.getSize(Ss).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hs)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Zn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Zn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=hs;Tt.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,r=0,n=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,n){return this.x=e,this.y=t,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*n+a[12]*o,this.y=a[1]*t+a[5]*r+a[9]*n+a[13]*o,this.z=a[2]*t+a[6]*r+a[10]*n+a[14]*o,this.w=a[3]*t+a[7]*r+a[11]*n+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,n,o,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],_=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+_+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(_+1)/2,w=(f+1)/2,A=(u+h)/4,L=(d+x)/4,P=(g+m)/4;return S>M&&S>w?S<.01?(r=0,n=.707106781,o=.707106781):(r=Math.sqrt(S),n=A/r,o=L/r):M>w?M<.01?(r=.707106781,n=0,o=.707106781):(n=Math.sqrt(M),r=A/n,o=P/n):w<.01?(r=.707106781,n=.707106781,o=0):(o=Math.sqrt(w),r=L/o,n=P/o),this.set(r,n,o,t),this}let T=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-x)/T,this.z=(h-u)/T,this.w=Math.acos((c+_+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Mt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var _a=class extends ri{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let n={width:e,height:t,depth:r.depth},o=new Tt(n);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=r,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ni=class extends _a{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}};var gn=class extends Tt{constructor(e=null,t=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Tt{constructor(e=null,t=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=It,this.minFilter=It,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let o=r.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Fi):Fi.fromBufferAttribute(o,a),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),va.copy(r.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let n=e.children;for(let o=0,a=n.length;o<a;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),Ma.subVectors(this.max,Ro),_n.subVectors(e.a,Ro),xn.subVectors(e.b,Ro),vn.subVectors(e.c,Ro),_r.subVectors(xn,_n),xr.subVectors(vn,xn),Gr.subVectors(_n,vn);let t=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-Gr.z,Gr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,Gr.z,0,-Gr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-Gr.y,Gr.x,0];return!Es(t,_n,xn,vn,Ma)||(t=[1,0,0,0,1,0,0,0,1],!Es(t,_n,xn,vn,Ma))?!1:(Sa.crossVectors(_r,xr),t=[Sa.x,Sa.y,Sa.z],Es(t,_n,xn,vn,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new O,new O,new O,new O,new O,new O,new O,new O],Fi=new O,va=new bi,_n=new O,xn=new O,vn=new O,_r=new O,xr=new O,Gr=new O,Ro=new O,Ma=new O,Sa=new O,Vr=new O;function Es(i,e,t,r,n){for(let o=0,a=i.length-3;o<=a;o+=3){Vr.fromArray(i,o);let s=n.x*Math.abs(Vr.x)+n.y*Math.abs(Vr.y)+n.z*Math.abs(Vr.z),l=e.dot(Vr),c=t.dot(Vr),u=r.dot(Vr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var Xh=new bi,wo=new O,Ts=new O,Xt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Xh.setFromPoints(e).getCenter(r);let n=0;for(let o=0,a=e.length;o<a;o++)n=Math.max(n,r.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(wo,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ts.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Ts)),this.expandByPoint(wo.copy(e.center).sub(Ts))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var ir=new O,bs=new O,Ea=new O,vr=new O,ys=new O,Ta=new O,As=new O,ba=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){bs.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(bs);let o=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),s=vr.dot(this.direction),l=-vr.dot(Ea),c=vr.lengthSq(),u=Math.abs(1-a*a),d,h,_,g;if(u>0)if(d=a*l-s,h=a*s-l,g=o*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,_=d*(d+a*h+2*s)+h*(a*d+h+2*l)+c}else h=o,d=Math.max(0,-(a*h+s)),_=-d*d+h*(h+2*l)+c;else h=-o,d=Math.max(0,-(a*h+s)),_=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*o+s)),h=d>0?-o:Math.min(Math.max(-o,-l),o),_=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-o,-l),o),_=h*(h+2*l)+c):(d=Math.max(0,-(a*o+s)),h=d>0?o:Math.min(Math.max(-o,-l),o),_=-d*d+h*(h+2*l)+c);else h=a>0?-o:o,d=Math.max(0,-(a*h+s)),_=-d*d+h*(h+2*l)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(bs).addScaledVector(Ea,h),_}intersectSphere(e,t){ir.subVectors(e.center,this.origin);let r=ir.dot(this.direction),n=ir.dot(ir)-r*r,o=e.radius*e.radius;if(n>o)return null;let a=Math.sqrt(o-n),s=r-a,l=r+a;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,o,a,s,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(r=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(r=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),u>=0?(o=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(o=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),r>a||o>n||((o>r||isNaN(r))&&(r=o),(a<n||isNaN(n))&&(n=a),d>=0?(s=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(s=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),r>l||s>n)||((s>r||r!==r)&&(r=s),(l<n||n!==n)&&(n=l),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,r,n,o){ys.subVectors(t,e),Ta.subVectors(r,e),As.crossVectors(ys,Ta);let a=this.direction.dot(As),s;if(a>0){if(n)return null;s=1}else if(a<0)s=-1,a=-a;else return null;vr.subVectors(this.origin,e);let l=s*this.direction.dot(Ta.crossVectors(vr,Ta));if(l<0)return null;let c=s*this.direction.dot(ys.cross(vr));if(c<0||l+c>a)return null;let u=-s*vr.dot(As);return u<0?null:this.at(u/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var gc=new je,_c=new Yi,qt=class i{constructor(e=0,t=0,r=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,n=this._order){return this._x=e,this._y=t,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let n=e.elements,o=n[0],a=n[4],s=n[8],l=n[1],c=n[5],u=n[9],d=n[2],h=n[6],_=n[10];switch(t){case"XYZ":this._y=Math.asin(Mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,_));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var Mn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var qh=0,xc=new O,Sn=new Yi,rr=new je,ya=new O,Co=new O,Yh=new O,jh=new Yi,vc=new O(1,0,0),Mc=new O(0,1,0),Sc=new O(0,0,1),Ec={type:"added"},Kh={type:"removed"},En={type:"childadded",child:null},Rs={type:"childremoved",child:null},ct=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new qt,r=new Yi,n=new O(1,1,1);function o(){r.setFromEuler(t,!1)}function a(){t.setFromQuaternion(r,void 0,!1)}t._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new je},normalMatrix:{value:new Oe}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.premultiply(Sn),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ya.copy(e):ya.set(e,t,r);let n=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Co,ya,this.up):rr.lookAt(ya,Co,this.up),this.quaternion.setFromRotationMatrix(rr),n&&(rr.extractRotation(n.matrixWorld),Sn.setFromRotationMatrix(rr),this.quaternion.premultiply(Sn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),En.child=e,this.dispatchEvent(En),En.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kh),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),En.child=e,this.dispatchEvent(En),En.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,Yh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));n.material=s}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];n.animations.push(o(e.animations,l))}}if(t){let s=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),_=a(e.animations),g=a(e.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),h.length>0&&(r.skeletons=h),_.length>0&&(r.animations=_),g.length>0&&(r.nodes=g)}return r.object=n,r;function a(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let n=e.children[r];this.add(n.clone())}return this}};ct.DEFAULT_UP=new O(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new O,nr=new O,ws=new O,or=new O,Tn=new O,bn=new O,Tc=new O,Cs=new O,Ps=new O,Ds=new O,Ls=new nt,Us=new nt,Is=new nt,Mr=class i{constructor(e=new O,t=new O,r=new O){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,n){n.subVectors(r,t),Ni.subVectors(e,t),n.cross(Ni);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,r,n,o){Ni.subVectors(n,t),nr.subVectors(r,t),ws.subVectors(e,t);let a=Ni.dot(Ni),s=Ni.dot(nr),l=Ni.dot(ws),c=nr.dot(nr),u=nr.dot(ws),d=a*c-s*s;if(d===0)return o.set(0,0,0),null;let h=1/d,_=(c*l-s*u)*h,g=(a*u-s*l)*h;return o.set(1-_-g,g,_)}static containsPoint(e,t,r,n){return this.getBarycoord(e,t,r,n,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,r,n,o,a,s,l){return this.getBarycoord(e,t,r,n,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,or.x),l.addScaledVector(a,or.y),l.addScaledVector(s,or.z),l)}static getInterpolatedAttribute(e,t,r,n,o,a){return Ls.setScalar(0),Us.setScalar(0),Is.setScalar(0),Ls.fromBufferAttribute(e,t),Us.fromBufferAttribute(e,r),Is.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Ls,o.x),a.addScaledVector(Us,o.y),a.addScaledVector(Is,o.z),a}static isFrontFacing(e,t,r,n){return Ni.subVectors(r,t),nr.subVectors(e,t),Ni.cross(nr).dot(n)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,n){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,r,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Ni.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,n,o){return i.getInterpolation(e,this.a,this.b,this.c,t,r,n,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,n=this.b,o=this.c,a,s;Tn.subVectors(n,r),bn.subVectors(o,r),Cs.subVectors(e,r);let l=Tn.dot(Cs),c=bn.dot(Cs);if(l<=0&&c<=0)return t.copy(r);Ps.subVectors(e,n);let u=Tn.dot(Ps),d=bn.dot(Ps);if(u>=0&&d<=u)return t.copy(n);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(r).addScaledVector(Tn,a);Ds.subVectors(e,o);let _=Tn.dot(Ds),g=bn.dot(Ds);if(g>=0&&_<=g)return t.copy(o);let x=_*c-l*g;if(x<=0&&c>=0&&g<=0)return s=c/(c-g),t.copy(r).addScaledVector(bn,s);let m=u*g-_*d;if(m<=0&&d-u>=0&&_-g>=0)return Tc.subVectors(o,n),s=(d-u)/(d-u+(_-g)),t.copy(n).addScaledVector(Tc,s);let f=1/(m+x+h);return a=x*f,s=h*f,t.copy(r).addScaledVector(Tn,a).addScaledVector(bn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Fs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=qe.workingColorSpace){return this.r=e,this.g=t,this.b=r,qe.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=qe.workingColorSpace){if(e=xl(e,1),t=Mt(t,0,1),r=Mt(r,0,1),t===0)this.r=this.g=this.b=r;else{let o=r<=.5?r*(1+t):r+t-r*t,a=2*r-o;this.r=Fs(a,o,e+1/3),this.g=Fs(a,o,e),this.b=Fs(a,o,e-1/3)}return qe.colorSpaceToWorking(this,n),this}setStyle(e,t=Et){function r(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let r=bc[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return qe.workingToColorSpace(Yt.copy(this),e),Math.round(Mt(Yt.r*255,0,255))*65536+Math.round(Mt(Yt.g*255,0,255))*256+Math.round(Mt(Yt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Yt.copy(this),t);let r=Yt.r,n=Yt.g,o=Yt.b,a=Math.max(r,n,o),s=Math.min(r,n,o),l,c,u=(s+a)/2;if(s===a)l=0,c=0;else{let d=a-s;switch(c=u<=.5?d/(a+s):d/(2-a-s),a){case r:l=(n-o)/d+(n<o?6:0);break;case n:l=(o-r)/d+2;break;case o:l=(r-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Et){qe.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,r=Yt.g,n=Yt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,t,r){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Aa);let r=qo(Sr.h,Aa.h,t),n=qo(Sr.s,Aa.s,t),o=qo(Sr.l,Aa.l,t);return this.setHSL(r,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*r+o[6]*n,this.g=o[1]*t+o[4]*r+o[7]*n,this.b=o[2]*t+o[5]*r+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Te;Te.NAMES=bc;var Zh=0,yi=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=ji,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yn,this.blendDst=jn,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ps,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(r.blending=this.blending),this.side!==hi&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Yn&&(r.blendSrc=this.blendSrc),this.blendDst!==jn&&(r.blendDst=this.blendDst),this.blendEquation!==Ki&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ps&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(o){let a=[];for(let s in o){let l=o[s];delete l.metadata,a.push(l)}return a}if(t){let o=n(e.textures),a=n(e.images);o.length>0&&(r.textures=o),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=new Array(n);for(let o=0;o!==n;++o)r[o]=t[o].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ar=class extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new O,Ra=new ze,Jh=0,bt=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=ms,this.updateRanges=[],this.gpuType=Ht,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=tn(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=$t(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,o){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),n=$t(n,this.array),o=$t(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ms&&(e.usage=this.usage),e}};var yn=class extends bt{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var An=class extends bt{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Ai=class extends bt{constructor(e,t,r){super(new Float32Array(e),t,r)}};var $h=0,Ri=new je,Ns=new ct,Rn=new O,mi=new bi,Po=new bi,Vt=new O,kt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ma(e)?An:yn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let o=new Oe().getNormalMatrix(e);r.applyNormalMatrix(o),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,r){return Ri.makeTranslation(e,t,r),this.applyMatrix4(Ri),this}scale(e,t,r){return Ri.makeScale(e,t,r),this.applyMatrix4(Ri),this}lookAt(e){return Ns.lookAt(e),Ns.updateMatrix(),this.applyMatrix4(Ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rn).negate(),this.translate(Rn.x,Rn.y,Rn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let n=0,o=e.length;n<o;n++){let a=e[n];r.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ai(r,3))}else{let r=Math.min(e.length,t.count);for(let n=0;n<r;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,n=t.length;r<n;r++){let o=t[r];mi.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let r=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];Po.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(mi.min,Po.min),mi.expandByPoint(Vt),Vt.addVectors(mi.max,Po.max),mi.expandByPoint(Vt)):(mi.expandByPoint(Po.min),mi.expandByPoint(Po.max))}mi.getCenter(r);let n=0;for(let o=0,a=e.count;o<a;o++)Vt.fromBufferAttribute(e,o),n=Math.max(n,r.distanceToSquared(Vt));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)Vt.fromBufferAttribute(s,c),l&&(Rn.fromBufferAttribute(e,c),Vt.add(Rn)),n=Math.max(n,r.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,n=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*r.count),4));let a=this.getAttribute("tangent"),s=[],l=[];for(let P=0;P<r.count;P++)s[P]=new O,l[P]=new O;let c=new O,u=new O,d=new O,h=new ze,_=new ze,g=new ze,x=new O,m=new O;function f(P,v,p){c.fromBufferAttribute(r,P),u.fromBufferAttribute(r,v),d.fromBufferAttribute(r,p),h.fromBufferAttribute(o,P),_.fromBufferAttribute(o,v),g.fromBufferAttribute(o,p),u.sub(c),d.sub(c),_.sub(h),g.sub(h);let R=1/(_.x*g.y-g.x*_.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(R),m.copy(d).multiplyScalar(_.x).addScaledVector(u,-g.x).multiplyScalar(R),s[P].add(x),s[v].add(x),s[p].add(x),l[P].add(m),l[v].add(m),l[p].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,v=T.length;P<v;++P){let p=T[P],R=p.start,y=p.count;for(let U=R,B=R+y;U<B;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new O,M=new O,w=new O,A=new O;function L(P){w.fromBufferAttribute(n,P),A.copy(w);let v=s[P];S.copy(v),S.sub(w.multiplyScalar(w.dot(v))).normalize(),M.crossVectors(A,v);let R=M.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,R)}for(let P=0,v=T.length;P<v;++P){let p=T[P],R=p.start,y=p.count;for(let U=R,B=R+y;U<B;U+=3)L(e.getX(U+0)),L(e.getX(U+1)),L(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let h=0,_=r.count;h<_;h++)r.setXYZ(h,0,0,0);let n=new O,o=new O,a=new O,s=new O,l=new O,c=new O,u=new O,d=new O;if(e)for(let h=0,_=e.count;h<_;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);n.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,o),d.subVectors(n,o),u.cross(d),s.fromBufferAttribute(r,g),l.fromBufferAttribute(r,x),c.fromBufferAttribute(r,m),s.add(u),l.add(u),c.add(u),r.setXYZ(g,s.x,s.y,s.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,_=t.count;h<_;h+=3)n.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,o),d.subVectors(n,o),u.cross(d),r.setXYZ(h+0,u.x,u.y,u.z),r.setXYZ(h+1,u.x,u.y,u.z),r.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,d=s.normalized,h=new c.constructor(l.length*u),_=0,g=0;for(let x=0,m=l.length;x<m;x++){s.isInterleavedBufferAttribute?_=l[x]*s.data.stride+s.offset:_=l[x]*u;for(let f=0;f<u;f++)h[g++]=c[_++]}return new bt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,r=this.index.array,n=this.attributes;for(let s in n){let l=n[s],c=e(l,r);t.setAttribute(s,c)}let o=this.morphAttributes;for(let s in o){let l=[],c=o[s];for(let u=0,d=c.length;u<d;u++){let h=c[u],_=e(h,r);l.push(_)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,l=a.length;s<l;s++){let c=a[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let l in r){let c=r[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let _=c[d];u.push(_.toJSON(e.data))}u.length>0&&(n[l]=u,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let o=e.morphAttributes;for(let c in o){let u=[],d=o[c];for(let h=0,_=d.length;h<_;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new je,Hr=new ba,wa=new Xt,Ac=new O,Ca=new O,Pa=new O,Da=new O,Os=new O,La=new O,Rc=new O,Ua=new O,gt=class extends ct{constructor(e=new kt,t=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){let s=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,o=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(o&&s){La.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let u=s[l],d=o[l];u!==0&&(Os.fromBufferAttribute(d,e),a?La.addScaledVector(Os,u):La.addScaledVector(Os.sub(t),u))}t.add(La)}return t}raycast(e,t){let r=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),wa.copy(r.boundingSphere),wa.applyMatrix4(o),Hr.copy(e.ray).recast(e.near),!(wa.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(wa,Ac)===null||Hr.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(yc.copy(o).invert(),Hr.copy(e.ray).applyMatrix4(yc),!(r.boundingBox!==null&&Hr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,r){let n,o=this.geometry,a=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,h=o.groups,_=o.drawRange;if(s!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],T=Math.max(m.start,_.start),S=Math.min(s.count,Math.min(m.start+m.count,_.start+_.count));for(let M=T,w=S;M<w;M+=3){let A=s.getX(M),L=s.getX(M+1),P=s.getX(M+2);n=Ia(this,f,e,r,c,u,d,A,L,P),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,_.start),x=Math.min(s.count,_.start+_.count);for(let m=g,f=x;m<f;m+=3){let T=s.getX(m),S=s.getX(m+1),M=s.getX(m+2);n=Ia(this,a,e,r,c,u,d,T,S,M),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=a[m.materialIndex],T=Math.max(m.start,_.start),S=Math.min(l.count,Math.min(m.start+m.count,_.start+_.count));for(let M=T,w=S;M<w;M+=3){let A=M,L=M+1,P=M+2;n=Ia(this,f,e,r,c,u,d,A,L,P),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let g=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let m=g,f=x;m<f;m+=3){let T=m,S=m+1,M=m+2;n=Ia(this,a,e,r,c,u,d,T,S,M),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function Qh(i,e,t,r,n,o,a,s){let l;if(e.side===St?l=r.intersectTriangle(a,o,n,!0,s):l=r.intersectTriangle(n,o,a,e.side===hi,s),l===null)return null;Ua.copy(s),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Ia(i,e,t,r,n,o,a,s,l,c){i.getVertexPosition(s,Ca),i.getVertexPosition(l,Pa),i.getVertexPosition(c,Da);let u=Qh(i,e,t,r,Ca,Pa,Da,Rc);if(u){let d=new O;Mr.getBarycoord(Rc,Ca,Pa,Da,d),n&&(u.uv=Mr.getInterpolatedAttribute(n,s,l,c,d,new ze)),o&&(u.uv1=Mr.getInterpolatedAttribute(o,s,l,c,d,new ze)),a&&(u.normal=Mr.getInterpolatedAttribute(a,s,l,c,d,new O),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let h={a:s,b:l,c,normal:new O,materialIndex:0};Mr.getNormal(Ca,Pa,Da,h.normal),u.face=h,u.barycoord=d}return u}var Er=class i extends kt{constructor(e=1,t=1,r=1,n=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:n,heightSegments:o,depthSegments:a};let s=this;n=Math.floor(n),o=Math.floor(o),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,_=0;g("z","y","x",-1,-1,r,t,e,a,o,0),g("z","y","x",1,-1,r,t,-e,a,o,1),g("x","z","y",1,1,e,r,t,n,a,2),g("x","z","y",1,-1,e,r,-t,n,a,3),g("x","y","z",1,-1,e,t,r,n,o,4),g("x","y","z",-1,-1,e,t,-r,n,o,5),this.setIndex(l),this.setAttribute("position",new Ai(c,3)),this.setAttribute("normal",new Ai(u,3)),this.setAttribute("uv",new Ai(d,2));function g(x,m,f,T,S,M,w,A,L,P,v){let p=M/L,R=w/P,y=M/2,U=w/2,B=A/2,k=L+1,W=P+1,K=0,V=0,ee=new O;for(let te=0;te<W;te++){let _e=te*R-U;for(let Ae=0;Ae<k;Ae++){let z=Ae*p-y;ee[x]=z*T,ee[m]=_e*S,ee[f]=B,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[m]=0,ee[f]=A>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(Ae/L),d.push(1-te/P),K+=1}}for(let te=0;te<P;te++)for(let _e=0;_e<L;_e++){let Ae=h+_e+k*te,z=h+_e+k*(te+1),le=h+(_e+1)+k*(te+1),Q=h+(_e+1)+k*te;l.push(Ae,z,Q),l.push(z,le,Q),V+=6}s.addGroup(_,V,v),_+=V,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(i){let e={};for(let t in i){e[t]={};for(let r in i[t]){let n=i[t][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=n.clone():Array.isArray(n)?e[t][r]=n.slice():e[t][r]=n}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let r=sr(i[t]);for(let n in r)e[n]=r[n]}return e}function wc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fa(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Cc={clone:sr,merge:jt};var Pc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Dc=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var ei=class extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pc,this.fragmentShader=Dc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=wc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}};var wn=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var Tr=new O,Lc=new ze,Uc=new ze,Ut=class extends wn{constructor(e=50,t=1,r=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qn*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Uc),t.subVectors(Uc,Lc)}setViewOffset(e,t,r,n,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,r=2*t,n=this.aspect*r,o=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*n/l,t-=a.offsetY*r/c,n*=a.width/l,r*=a.height/c}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cn=-90,Pn=1,Na=class extends ct{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ut(Cn,Pn,e,t);n.layers=this.layers,this.add(n);let o=new Ut(Cn,Pn,e,t);o.layers=this.layers,this.add(o);let a=new Ut(Cn,Pn,e,t);a.layers=this.layers,this.add(a);let s=new Ut(Cn,Pn,e,t);s.layers=this.layers,this.add(s);let l=new Ut(Cn,Pn,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Cn,Pn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,n,o,a,s,l]=t;for(let c of t)this.remove(c);if(e===Wi)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ua)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,s,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,n),e.render(t,o),e.setRenderTarget(r,1,n),e.render(t,a),e.setRenderTarget(r,2,n),e.render(t,s),e.setRenderTarget(r,3,n),e.render(t,l),e.setRenderTarget(r,4,n),e.render(t,c),r.texture.generateMipmaps=x,e.setRenderTarget(r,5,n),e.render(t,u),e.setRenderTarget(d,h,_),e.xr.enabled=g,r.texture.needsPMREMUpdate=!0}};var Dn=class extends Tt{constructor(e=[],t=Pi,r,n,o,a,s,l,c,u){super(e,t,r,n,o,a,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Oa=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},n=[r,r,r,r,r,r];this.texture=new Dn(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Er(5,5,5),o=new ei({name:"CubemapFromEquirect",uniforms:sr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:St,blending:Mi});o.uniforms.tEquirect.value=t;let a=new gt(n,o),s=t.minFilter;return t.minFilter===Li&&(t.minFilter=Qt),new Na(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,n=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,n);e.setRenderTarget(o)}};var Kt=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ep={type:"move"},Ln=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let n=null,o=null,a=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,r),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),_=.02,g=.005;c.inputState.pinching&&h>_+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=_-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,r),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(n=t.getPose(e.targetRaySpace,r),n===null&&o!==null&&(n=o),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return s!==null&&(s.visible=n!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Kt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}};var Do=class i{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=r}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}};var Lo=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ba=class extends Tt{constructor(e=null,t=1,r=1,n,o,a,s,l,c=It,u=It,d,h){super(null,a,s,l,c,u,n,o,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends bt{constructor(e,t,r,n=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Un=new je,Ic=new je,Ga=[],Fc=new bi,tp=new je,Uo=new gt,Io=new Xt,kr=class extends gt{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<r;n++)this.setMatrixAt(n,tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Un),Fc.copy(e.boundingBox).applyMatrix4(Un),this.boundingBox.union(Fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Un),Io.copy(e.boundingSphere).applyMatrix4(Un),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=r.length+1,a=e*o+1;for(let s=0;s<r.length;s++)r[s]=n[a+s]}raycast(e,t){let r=this.matrixWorld,n=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(r),e.ray.intersectsSphere(Io)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,Un),Ic.multiplyMatrices(r,Un),Uo.matrixWorld=Ic,Uo.raycast(e,Ga);for(let a=0,s=Ga.length;a<s;a++){let l=Ga[a];l.instanceId=o,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,n=r.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(n*this.count),n,this.count,an,Ht));let o=this.morphTexture.source.data.data,a=0;for(let c=0;c<r.length;c++)a+=r[c];let s=this.geometry.morphTargetsRelative?1:1-a,l=n*e;o[l]=s,o.set(r,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Bs=new O,ip=new O,rp=new Oe,Oi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=Bs.subVectors(r,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Bs),n=this.normal.dot(r);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/n;return o<0||o>1?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||rp.getNormalMatrix(e),n=this.coplanarPoint(Bs).applyMatrix4(e),o=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var zr=new Xt,np=new ze(.5,.5),Va=new O,gi=class{constructor(e=new Oi,t=new Oi,r=new Oi,n=new Oi,o=new Oi,a=new Oi){this.planes=[e,t,r,n,o,a]}set(e,t,r,n,o,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(n),s[4].copy(o),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Wi,r=!1){let n=this.planes,o=e.elements,a=o[0],s=o[1],l=o[2],c=o[3],u=o[4],d=o[5],h=o[6],_=o[7],g=o[8],x=o[9],m=o[10],f=o[11],T=o[12],S=o[13],M=o[14],w=o[15];if(n[0].setComponents(c-a,_-u,f-g,w-T).normalize(),n[1].setComponents(c+a,_+u,f+g,w+T).normalize(),n[2].setComponents(c+s,_+d,f+x,w+S).normalize(),n[3].setComponents(c-s,_-d,f-x,w-S).normalize(),r)n[4].setComponents(l,h,m,M).normalize(),n[5].setComponents(c-l,_-h,f-m,w-M).normalize();else if(n[4].setComponents(c-l,_-h,f-m,w-M).normalize(),t===Wi)n[5].setComponents(c+l,_+h,f+m,w+M).normalize();else if(t===ua)n[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=np.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,r=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let n=t[r];if(Va.x=n.normal.x>0?e.max.x:e.min.x,Va.y=n.normal.y>0?e.max.y:e.min.y,Va.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wr=class extends Tt{constructor(e,t,r,n,o,a,s,l,c){super(e,t,r,n,o,a,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var In=class extends Tt{constructor(e,t,r=pi,n,o,a,s=It,l=It,c,u=$i,d=1){if(u!==$i&&u!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,n,o,a,s,l,u,r,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Fn=class extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nn=class i extends kt{constructor(e=1,t=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:n};let o=e/2,a=t/2,s=Math.floor(r),l=Math.floor(n),c=s+1,u=l+1,d=e/s,h=t/l,_=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let T=f*h-a;for(let S=0;S<c;S++){let M=S*d-o;g.push(M,-T,0),x.push(0,0,1),m.push(S/s),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<s;T++){let S=T+c*f,M=T+c*(f+1),w=T+1+c*(f+1),A=T+1+c*f;_.push(S,M,A),_.push(M,w,A)}this.setIndex(_),this.setAttribute("position",new Ai(g,3)),this.setAttribute("normal",new Ai(x,3)),this.setAttribute("uv",new Ai(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fo=class extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ha=class extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var ka=class extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var On=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var No=class extends On{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};var Gs=new je,Nc=new O,Oc=new O,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Bt,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gi,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nc),Oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oc),t.updateMatrixWorld(),Gs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gs,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Gs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bn=class extends wn{constructor(e=-1,t=1,r=1,n=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=n,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,n,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=r-e,a=r+e,s=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Wa=class extends za{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Oo=class extends On{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new Wa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};function Vs(i,e,t,r){let n=op(r);switch(t){case sa:return i*e;case an:return i*e/n.components*n.byteLength;case sn:return i*e/n.components*n.byteLength;case ca:return i*e*2/n.components*n.byteLength;case ln:return i*e*2/n.components*n.byteLength;case la:return i*e*3/n.components*n.byteLength;case Gt:return i*e*4/n.components*n.byteLength;case cn:return i*e*4/n.components*n.byteLength;case fn:case dn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case un:case hn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qn:case to:return Math.max(i,16)*Math.max(e,8)/4;case $n:case eo:return Math.max(i,8)*Math.max(e,8)/2;case io:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mo:case So:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case To:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function op(i){switch(i){case Bt:case ra:return{byteLength:1,components:1};case Zi:case na:case zi:return{byteLength:2,components:1};case nn:case on:return{byteLength:2,components:4};case pi:case rn:case Ht:return{byteLength:4,components:1};case oa:case aa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qa(){let i=null,e=!1,t=null,r=null;function n(o,a){t(o,a),r=i.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(n),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Bc(i){let e=new WeakMap;function t(s,l){let c=s.array,u=s.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),s.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=i.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function r(s,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,s),d.length===0)i.bufferSubData(c,0,u);else{d.sort((_,g)=>_.start-g.start);let h=0;for(let _=1;_<d.length;_++){let g=d[h],x=d[_];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let _=0,g=d.length;_<g;_++){let x=d[_];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(i.deleteBuffer(l.buffer),e.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,s,l),c.version=s.version}}return{get:n,remove:o,update:a}}var Gc=`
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
`;var rf=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var nf=`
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
`;var rd=`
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

`;var nd=`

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
`;var ru=`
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
`,nu=`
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
`;var He={alphahash_fragment:Gc,alphahash_pars_fragment:Vc,alphamap_fragment:Hc,alphamap_pars_fragment:kc,alphatest_fragment:zc,alphatest_pars_fragment:Wc,aomap_fragment:Xc,aomap_pars_fragment:qc,batching_pars_vertex:Yc,batching_vertex:jc,begin_vertex:Kc,beginnormal_vertex:Zc,bsdfs:Jc,iridescence_fragment:$c,bumpmap_pars_fragment:Qc,clipping_planes_fragment:ef,clipping_planes_pars_fragment:tf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:nf,color_fragment:of,color_pars_fragment:af,color_pars_vertex:sf,color_vertex:lf,common:cf,cube_uv_reflection_fragment:ff,defaultnormal_vertex:df,displacementmap_pars_vertex:uf,displacementmap_vertex:hf,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:_f,envmap_fragment:xf,envmap_common_pars_fragment:vf,envmap_pars_fragment:Mf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Lf,envmap_vertex:Ef,fog_vertex:Tf,fog_pars_vertex:bf,fog_fragment:yf,fog_pars_fragment:Af,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:wf,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Pf,lights_pars_begin:Df,lights_toon_fragment:Uf,lights_toon_pars_fragment:If,lights_phong_fragment:Ff,lights_phong_pars_fragment:Nf,lights_physical_fragment:Of,lights_physical_pars_fragment:Bf,lights_fragment_begin:Gf,lights_fragment_maps:Vf,lights_fragment_end:Hf,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:jf,map_particle_pars_fragment:Kf,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:$f,morphcolor_vertex:Qf,morphnormal_vertex:ed,morphtarget_pars_vertex:td,morphtarget_vertex:id,normal_fragment_begin:rd,normal_fragment_maps:nd,normal_pars_fragment:od,normal_pars_vertex:ad,normal_vertex:sd,normalmap_pars_fragment:ld,clearcoat_normal_fragment_begin:cd,clearcoat_normal_fragment_maps:fd,clearcoat_pars_fragment:dd,iridescence_pars_fragment:ud,opaque_fragment:hd,packing:pd,premultiplied_alpha_fragment:md,project_vertex:gd,dithering_fragment:_d,dithering_pars_fragment:xd,roughnessmap_fragment:vd,roughnessmap_pars_fragment:Md,shadowmap_pars_fragment:Sd,shadowmap_pars_vertex:Ed,shadowmap_vertex:Td,shadowmask_pars_fragment:bd,skinbase_vertex:yd,skinning_pars_vertex:Ad,skinning_vertex:Rd,skinnormal_vertex:wd,specularmap_fragment:Cd,specularmap_pars_fragment:Pd,tonemapping_fragment:Dd,tonemapping_pars_fragment:Ld,transmission_fragment:Ud,transmission_pars_fragment:Id,uv_pars_fragment:Fd,uv_pars_vertex:Nd,uv_vertex:Od,worldpos_vertex:Bd,background_vert:Gd,background_frag:Vd,backgroundCube_vert:Hd,backgroundCube_frag:kd,cube_vert:zd,cube_frag:Wd,depth_vert:Xd,depth_frag:qd,distanceRGBA_vert:Yd,distanceRGBA_frag:jd,equirect_vert:Kd,equirect_frag:Zd,linedashed_vert:Jd,linedashed_frag:$d,meshbasic_vert:Qd,meshbasic_frag:eu,meshlambert_vert:tu,meshlambert_frag:iu,meshmatcap_vert:ru,meshmatcap_frag:nu,meshnormal_vert:ou,meshnormal_frag:au,meshphong_vert:su,meshphong_frag:lu,meshphysical_vert:cu,meshphysical_frag:fu,meshtoon_vert:du,meshtoon_frag:uu,points_vert:hu,points_frag:pu,shadow_vert:mu,shadow_frag:gu,sprite_vert:_u,sprite_frag:xu};var he={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}};var wi={basic:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:jt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:jt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Te(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:jt([he.points,he.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:jt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:jt([he.common,he.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:jt([he.sprite,he.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:jt([he.common,he.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:jt([he.lights,he.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};wi.physical={uniforms:jt([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ya={r:0,b:0,g:0},Xr=new qt,Tp=new je;function vu(i,e,t,r,n,o,a){let s=new Te(0),l=o===!0?0:1,c,u,d=null,h=0,_=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,w=g(S);w===null?f(s,l):w&&w.isColor&&(f(w,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?r.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){let w=g(M);w&&(w.isCubeTexture||w.mapping===dr)?(u===void 0&&(u=new gt(new Er(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:sr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Xr.copy(M.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Xr)),u.material.toneMapped=qe.getTransfer(w.colorSpace)!==$e,(d!==w||h!==w.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,d=w,h=w.version,_=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new gt(new Nn(2,2),new ei({name:"BackgroundMaterial",uniforms:sr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=qe.getTransfer(w.colorSpace)!==$e,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||h!==w.version||_!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,h=w.version,_=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,M){S.getRGB(Ya,Fa(i)),r.buffers.color.setClear(Ya.r,Ya.g,Ya.b,M,a)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,M=1){s.set(S),l=M,f(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(s,l)},render:x,addToRenderList:m,dispose:T}}function Mu(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},n=h(null),o=n,a=!1;function s(p,R,y,U,B){let k=!1,W=d(U,y,R);o!==W&&(o=W,c(o.object)),k=_(p,U,y,B),k&&g(p,U,y,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(p,R,y,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(p){return i.bindVertexArray(p)}function u(p){return i.deleteVertexArray(p)}function d(p,R,y){let U=y.wireframe===!0,B=r[p.id];B===void 0&&(B={},r[p.id]=B);let k=B[R.id];k===void 0&&(k={},B[R.id]=k);let W=k[U];return W===void 0&&(W=h(l()),k[U]=W),W}function h(p){let R=[],y=[],U=[];for(let B=0;B<t;B++)R[B]=0,y[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:y,attributeDivisors:U,object:p,attributes:{},index:null}}function _(p,R,y,U){let B=o.attributes,k=R.attributes,W=0,K=y.getAttributes();for(let V in K)if(K[V].location>=0){let te=B[V],_e=k[V];if(_e===void 0&&(V==="instanceMatrix"&&p.instanceMatrix&&(_e=p.instanceMatrix),V==="instanceColor"&&p.instanceColor&&(_e=p.instanceColor)),te===void 0||te.attribute!==_e||_e&&te.data!==_e.data)return!0;W++}return o.attributesNum!==W||o.index!==U}function g(p,R,y,U){let B={},k=R.attributes,W=0,K=y.getAttributes();for(let V in K)if(K[V].location>=0){let te=k[V];te===void 0&&(V==="instanceMatrix"&&p.instanceMatrix&&(te=p.instanceMatrix),V==="instanceColor"&&p.instanceColor&&(te=p.instanceColor));let _e={};_e.attribute=te,te&&te.data&&(_e.data=te.data),B[V]=_e,W++}o.attributes=B,o.attributesNum=W,o.index=U}function x(){let p=o.newAttributes;for(let R=0,y=p.length;R<y;R++)p[R]=0}function m(p){f(p,0)}function f(p,R){let y=o.newAttributes,U=o.enabledAttributes,B=o.attributeDivisors;y[p]=1,U[p]===0&&(i.enableVertexAttribArray(p),U[p]=1),B[p]!==R&&(i.vertexAttribDivisor(p,R),B[p]=R)}function T(){let p=o.newAttributes,R=o.enabledAttributes;for(let y=0,U=R.length;y<U;y++)R[y]!==p[y]&&(i.disableVertexAttribArray(y),R[y]=0)}function S(p,R,y,U,B,k,W){W===!0?i.vertexAttribIPointer(p,R,y,B,k):i.vertexAttribPointer(p,R,y,U,B,k)}function M(p,R,y,U){x();let B=U.attributes,k=y.getAttributes(),W=R.defaultAttributeValues;for(let K in k){let V=k[K];if(V.location>=0){let ee=B[K];if(ee===void 0&&(K==="instanceMatrix"&&p.instanceMatrix&&(ee=p.instanceMatrix),K==="instanceColor"&&p.instanceColor&&(ee=p.instanceColor)),ee!==void 0){let te=ee.normalized,_e=ee.itemSize,Ae=e.get(ee);if(Ae===void 0)continue;let z=Ae.buffer,le=Ae.type,Q=Ae.bytesPerElement,H=le===i.INT||le===i.UNSIGNED_INT||ee.gpuType===rn;if(ee.isInterleavedBufferAttribute){let X=ee.data,re=X.stride,ue=ee.offset;if(X.isInstancedInterleavedBuffer){for(let ce=0;ce<V.locationSize;ce++)f(V.location+ce,X.meshPerAttribute);p.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ce=0;ce<V.locationSize;ce++)m(V.location+ce);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ce=0;ce<V.locationSize;ce++)S(V.location+ce,_e/V.locationSize,le,te,re*Q,(ue+_e/V.locationSize*ce)*Q,H)}else{if(ee.isInstancedBufferAttribute){for(let X=0;X<V.locationSize;X++)f(V.location+X,ee.meshPerAttribute);p.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let X=0;X<V.locationSize;X++)m(V.location+X);i.bindBuffer(i.ARRAY_BUFFER,z);for(let X=0;X<V.locationSize;X++)S(V.location+X,_e/V.locationSize,le,te,_e*Q,_e/V.locationSize*X*Q,H)}}else if(W!==void 0){let te=W[K];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(V.location,te);break;case 3:i.vertexAttrib3fv(V.location,te);break;case 4:i.vertexAttrib4fv(V.location,te);break;default:i.vertexAttrib1fv(V.location,te)}}}}T()}function w(){P();for(let p in r){let R=r[p];for(let y in R){let U=R[y];for(let B in U)u(U[B].object),delete U[B];delete R[y]}delete r[p]}}function A(p){if(r[p.id]===void 0)return;let R=r[p.id];for(let y in R){let U=R[y];for(let B in U)u(U[B].object),delete U[B];delete R[y]}delete r[p.id]}function L(p){for(let R in r){let y=r[R];if(y[p.id]===void 0)continue;let U=y[p.id];for(let B in U)u(U[B].object),delete U[B];delete y[p.id]}}function P(){v(),a=!0,o!==n&&(o=n,c(o.object))}function v(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:P,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Su(i,e,t){let r;function n(c){r=c}function o(c,u){i.drawArrays(r,c,u),t.update(u,r,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(r,c,u,d),t.update(u,r,d))}function s(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,u,0,d);let _=0;for(let g=0;g<d;g++)_+=u[g];t.update(_,r,1)}function l(c,u,d,h){if(d===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{_.multiDrawArraysInstancedWEBGL(r,c,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,r,1)}}this.setMode=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Eu(i,e,t,r){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(L){return!(L!==Gt&&r.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(L){let P=L===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Bt&&r.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ht&&!P)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:_,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:w,maxSamples:A}}function Tu(i){let e=this,t=null,r=0,n=!1,o=!1,a=new Oi,s=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let _=d.length!==0||h||r!==0||n;return n=h,r=d.length,_},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,_){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!n||g===null||g.length===0||o&&!m)o?u(null):c();else{let T=o?0:r,S=T*4,M=f.clippingState||null;l.value=M,M=u(g,h,S,_);for(let w=0;w!==S;++w)M[w]=t[w];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function u(d,h,_,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=_+x*4,T=h.matrixWorldInverse;s.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,M=_;S!==x;++S,M+=4)a.copy(d[S]).applyMatrix4(T,s),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function bu(i){let e=new WeakMap;function t(a,s){return s===Ir?a.mapping=Pi:s===Kn&&(a.mapping=ki),a}function r(a){if(a&&a.isTexture){let s=a.mapping;if(s===Ir||s===Kn)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Oa(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){let s=a.target;s.removeEventListener("dispose",n);let l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function o(){e=new WeakMap}return{get:r,dispose:o}}var Vn=4,yu=[.125,.215,.35,.446,.526,.582],Yr=20,ks=new Bn,Au=new Te,zs=null,Ws=0,Xs=0,qs=!1,qr=(1+Math.sqrt(5))/2,Gn=1/qr,Ru=[new O(-qr,Gn,0),new O(qr,Gn,0),new O(-Gn,0,qr),new O(Gn,0,qr),new O(0,qr,-Gn),new O(0,qr,Gn),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],bp=new O,Bo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,n=100,o={}){let{size:a=256,position:s=bp}=o;zs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Xs=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,n,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zs,Ws,Xs),this._renderer.xr.enabled=qs,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zs=this._renderer.getRenderTarget(),Ws=this._renderer.getActiveCubeFace(),Xs=this._renderer.getActiveMipmapLevel(),qs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:zi,format:Gt,colorSpace:Ui,depthBuffer:!1},n=wu(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,r);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yp(o)),this._blurMaterial=Ap(o,e,t)}return n}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,ks)}_sceneToCubeUV(e,t,r,n,o){let l=new Ut(90,1,t,r),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,_=d.toneMapping;d.getClearColor(Au),d.toneMapping=Si,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null));let x=new ar({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),m=new gt(new Er,x),f=!1,T=e.background;T?T.isColor&&(x.color.copy(T),e.background=null,f=!0):(x.color.copy(Au),f=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(l.up.set(0,c[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+u[S],o.y,o.z)):M===1?(l.up.set(0,0,c[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+u[S],o.z)):(l.up.set(0,c[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+u[S]));let w=this._cubeSize;ja(n,M*w,S>2?w:0,w,w),d.setRenderTarget(n),f&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=_,d.autoClear=h,e.background=T}_textureToCubeUV(e,t){let r=this._renderer,n=e.mapping===Pi||e.mapping===ki;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let o=n?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;let l=this._cubeSize;ja(t,0,0,3*l,2*l),r.setRenderTarget(t),r.render(a,ks)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let o=1;o<n;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Ru[(n-o-1)%Ru.length];this._blur(e,o-1,o,a,s)}t.autoClear=r}_blur(e,t,r,n,o){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,n,"latitudinal",o),this._halfBlur(a,e,r,r,n,"longitudinal",o)}_halfBlur(e,t,r,n,o,a,s){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new gt(this._lodPlanes[n],c),h=c.uniforms,_=this._sizeLods[r]-1,g=isFinite(o)?Math.PI/(2*_):2*Math.PI/(2*Yr-1),x=o/g,m=isFinite(o)?1+Math.floor(u*x):Yr;m>Yr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yr}`);let f=[],T=0;for(let L=0;L<Yr;++L){let P=L/x,v=Math.exp(-P*P/2);f.push(v),L===0?T+=v:L<m&&(T+=2*v)}for(let L=0;L<f.length;L++)f[L]=f[L]/T;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:S}=this;h.dTheta.value=g,h.mipInt.value=S-r;let M=this._sizeLods[n],w=3*M*(n>S-Vn?n-S+Vn:0),A=4*(this._cubeSize-M);ja(t,w,A,3*M,2*M),l.setRenderTarget(t),l.render(d,ks)}};function yp(i){let e=[],t=[],r=[],n=i,o=i-Vn+1+yu.length;for(let a=0;a<o;a++){let s=Math.pow(2,n);t.push(s);let l=1/s;a>i-Vn?l=yu[a-i+Vn-1]:a===0&&(l=0),r.push(l);let c=1/(s-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],_=6,g=6,x=3,m=2,f=1,T=new Float32Array(x*g*_),S=new Float32Array(m*g*_),M=new Float32Array(f*g*_);for(let A=0;A<_;A++){let L=A%3*2/3-1,P=A>2?0:-1,v=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];T.set(v,x*g*A),S.set(h,m*g*A);let p=[A,A,A,A,A,A];M.set(p,f*g*A)}let w=new kt;w.setAttribute("position",new bt(T,x)),w.setAttribute("uv",new bt(S,m)),w.setAttribute("faceIndex",new bt(M,f)),e.push(w),n>Vn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function wu(i,e,t){let r=new ni(i,e,t);return r.texture.mapping=dr,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ja(i,e,t,r,n){i.viewport.set(e,t,r,n),i.scissor.set(e,t,r,n)}function Ap(i,e,t){let r=new Float32Array(Yr),n=new O(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Cu(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ys(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Pu(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ys(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ys(){return`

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
	`}function Du(i){let e=new WeakMap,t=null;function r(s){if(s&&s.isTexture){let l=s.mapping,c=l===Ir||l===Kn,u=l===Pi||l===ki;if(c||u){let d=e.get(s),h=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==h)return t===null&&(t=new Bo(i)),d=c?t.fromEquirectangular(s,d):t.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),d.texture;if(d!==void 0)return d.texture;{let _=s.image;return c&&_&&_.height>0||u&&_&&n(_)?(t===null&&(t=new Bo(i)),d=c?t.fromEquirectangular(s):t.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),s.addEventListener("dispose",o),d.texture):null}}}return s}function n(s){let l=0,c=6;for(let u=0;u<c;u++)s[u]!==void 0&&l++;return l===c}function o(s){let l=s.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:a}}function Lu(i){let e={};function t(r){if(e[r]!==void 0)return e[r];let n;switch(r){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(r)}return e[r]=n,n}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let n=t(r);return n===null&&mr("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function Uu(i,e,t,r){let n={},o=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete n[h.id];let _=o.get(h);_&&(e.remove(_),o.delete(h)),r.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function s(d,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let _ in h)e.update(h[_],i.ARRAY_BUFFER)}function c(d){let h=[],_=d.index,g=d.attributes.position,x=0;if(_!==null){let T=_.array;x=_.version;for(let S=0,M=T.length;S<M;S+=3){let w=T[S+0],A=T[S+1],L=T[S+2];h.push(w,A,A,L,L,w)}}else if(g!==void 0){let T=g.array;x=g.version;for(let S=0,M=T.length/3-1;S<M;S+=3){let w=S+0,A=S+1,L=S+2;h.push(w,A,A,L,L,w)}}else return;let m=new(ma(h)?An:yn)(h,1);m.version=x;let f=o.get(d);f&&e.remove(f),o.set(d,m)}function u(d){let h=o.get(d);if(h){let _=d.index;_!==null&&h.version<_.version&&c(d)}else c(d);return o.get(d)}return{get:s,update:l,getWireframeAttribute:u}}function Iu(i,e,t){let r;function n(h){r=h}let o,a;function s(h){o=h.type,a=h.bytesPerElement}function l(h,_){i.drawElements(r,_,o,h*a),t.update(_,r,1)}function c(h,_,g){g!==0&&(i.drawElementsInstanced(r,_,o,h*a,g),t.update(_,r,g))}function u(h,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,o,h,0,g);let m=0;for(let f=0;f<g;f++)m+=_[f];t.update(m,r,1)}function d(h,_,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,_[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(r,_,0,o,h,0,x,0,g);let f=0;for(let T=0;T<g;T++)f+=_[T]*x[T];t.update(f,r,1)}}this.setMode=n,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Fu(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,a,s){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=s*(o/3);break;case i.LINES:t.lines+=s*(o/2);break;case i.LINE_STRIP:t.lines+=s*(o-1);break;case i.LINE_LOOP:t.lines+=s*o;break;case i.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:r}}function Nu(i,e,t){let r=new WeakMap,n=new nt;function o(a,s,l){let c=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u!==void 0?u.length:0,h=r.get(s);if(h===void 0||h.count!==d){let v=function(){L.dispose(),r.delete(s),s.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let _=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],T=s.morphAttributes.color||[],S=0;_===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=s.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*w*4*d),L=new gn(A,M,w,d);L.type=Ht,L.needsUpdate=!0;let P=S*4;for(let p=0;p<d;p++){let R=m[p],y=f[p],U=T[p],B=M*w*4*p;for(let k=0;k<R.count;k++){let W=k*P;_===!0&&(n.fromBufferAttribute(R,k),A[B+W+0]=n.x,A[B+W+1]=n.y,A[B+W+2]=n.z,A[B+W+3]=0),g===!0&&(n.fromBufferAttribute(y,k),A[B+W+4]=n.x,A[B+W+5]=n.y,A[B+W+6]=n.z,A[B+W+7]=0),x===!0&&(n.fromBufferAttribute(U,k),A[B+W+8]=n.x,A[B+W+9]=n.y,A[B+W+10]=n.z,A[B+W+11]=U.itemSize===4?n.w:1)}}h={count:d,texture:L,size:new ze(M,w)},r.set(s,h),s.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let g=s.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function Ou(i,e,t,r){let n=new WeakMap;function o(l){let c=r.render.frame,u=l.geometry,d=e.get(l,u);if(n.get(d)!==c&&(e.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),n.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return d}function a(){n=new WeakMap}function s(l){let c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}var Xu=new Tt,Bu=new In(1,1),qu=new gn,Yu=new xa,ju=new Dn,Gu=[],Vu=[],Hu=new Float32Array(16),ku=new Float32Array(9),zu=new Float32Array(4);function Hn(i,e,t){let r=i[0];if(r<=0||r>0)return i;let n=e*t,o=Gu[n];if(o===void 0&&(o=new Float32Array(n),Gu[n]=o),e!==0){r.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,i[a].toArray(o,s)}return o}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Ka(i,e){let t=Vu[e];t===void 0&&(t=new Int32Array(e),Vu[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function Rp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Dp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,r))return;zu.set(r),i.uniformMatrix2fv(this.addr,!1,zu),Nt(t,r)}}function Lp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,r))return;ku.set(r),i.uniformMatrix3fv(this.addr,!1,ku),Nt(t,r)}}function Up(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,r))return;Hu.set(r),i.uniformMatrix4fv(this.addr,!1,Hu),Nt(t,r)}}function Ip(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Bp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function kp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let o;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=da,o=Bu):o=Xu,t.setTexture2D(e||o,n)}function zp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture3D(e||Yu,n)}function Wp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTextureCube(e||ju,n)}function Xp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture2DArray(e||qu,n)}function qp(i){switch(i){case 5126:return Rp;case 35664:return wp;case 35665:return Cp;case 35666:return Pp;case 35674:return Dp;case 35675:return Lp;case 35676:return Up;case 5124:case 35670:return Ip;case 35667:case 35671:return Fp;case 35668:case 35672:return Np;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return Gp;case 36295:return Vp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}function Yp(i,e){i.uniform1fv(this.addr,e)}function jp(i,e){let t=Hn(e,this.size,2);i.uniform2fv(this.addr,t)}function Kp(i,e){let t=Hn(e,this.size,3);i.uniform3fv(this.addr,t)}function Zp(i,e){let t=Hn(e,this.size,4);i.uniform4fv(this.addr,t)}function Jp(i,e){let t=Hn(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $p(i,e){let t=Hn(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qp(i,e){let t=Hn(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function em(i,e){i.uniform1iv(this.addr,e)}function tm(i,e){i.uniform2iv(this.addr,e)}function im(i,e){i.uniform3iv(this.addr,e)}function rm(i,e){i.uniform4iv(this.addr,e)}function nm(i,e){i.uniform1uiv(this.addr,e)}function om(i,e){i.uniform2uiv(this.addr,e)}function am(i,e){i.uniform3uiv(this.addr,e)}function sm(i,e){i.uniform4uiv(this.addr,e)}function lm(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Ft(r,o)||(i.uniform1iv(this.addr,o),Nt(r,o));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Xu,o[a])}function cm(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Ft(r,o)||(i.uniform1iv(this.addr,o),Nt(r,o));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Yu,o[a])}function fm(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Ft(r,o)||(i.uniform1iv(this.addr,o),Nt(r,o));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||ju,o[a])}function dm(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Ft(r,o)||(i.uniform1iv(this.addr,o),Nt(r,o));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||qu,o[a])}function um(i){switch(i){case 5126:return Yp;case 35664:return jp;case 35665:return Kp;case 35666:return Zp;case 35674:return Jp;case 35675:return $p;case 35676:return Qp;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return im;case 35669:case 35673:return rm;case 5125:return nm;case 36294:return om;case 36295:return am;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}var Ks=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=qp(t.type)}},Zs=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=um(t.type)}},Js=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let n=this.seq;for(let o=0,a=n.length;o!==a;++o){let s=n[o];s.setValue(e,t[s.id],r)}}},js=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function hm(i,e,t){let r=i.name,n=r.length;for(js.lastIndex=0;;){let o=js.exec(r),a=js.lastIndex,s=o[1],l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===n){Wu(t,c===void 0?new Ks(s,i,e):new Zs(s,i,e));break}else{let d=t.map[s];d===void 0&&(d=new Js(s),Wu(t,d)),t=d}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let o=e.getActiveUniform(t,n),a=e.getUniformLocation(t,o.name);hm(o,a,this)}}setValue(e,t,r,n){let o=this.map[t];o!==void 0&&o.setValue(e,r,n)}setOptional(e,t,r){let n=t[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,t,r,n){for(let o=0,a=t.length;o!==a;++o){let s=t[o],l=r[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,n)}}static seqWithValue(e,t){let r=[];for(let n=0,o=e.length;n!==o;++n){let a=e[n];a.id in t&&r.push(a)}return r}};function $s(i,e,t){let r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}var pm=37297,mm=0;function gm(i,e){let t=i.split(`
`),r=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=n;a<o;a++){let s=a+1;r.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var Ku=new Oe;function _m(i){qe._getMatrix(Ku,qe.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zu(i,e,t){let r=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(r&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+gm(i.getShaderSource(e),s)}else return o}function xm(i,e){let t=_m(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vm(i,e){let t;switch(e){case kl:t="Linear";break;case zl:t="Reinhard";break;case Wl:t="Cineon";break;case Xl:t="ACESFilmic";break;case Yl:t="AgX";break;case jl:t="Neutral";break;case ql:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new O;function Mm(){qe.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function Em(i){let e=[];for(let t in i){let r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Tm(i,e){let t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let o=i.getActiveAttrib(e,n),a=o.name,s=1;o.type===i.FLOAT_MAT2&&(s=2),o.type===i.FLOAT_MAT3&&(s=3),o.type===i.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:s}}return t}function Go(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qs(i){return i.replace(bm,Am)}var ym=new Map;function Am(i,e){let t=He[e];if(t===void 0){let r=ym.get(e);if(r!==void 0)t=He[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Qs(t)}var Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(Rm,wm)}function wm(i,e,t,r){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Cm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Pm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case ki:e="ENVMAP_TYPE_CUBE";break;case dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ki:e="ENVMAP_MODE_REFRACTION";break}return e}function Lm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ta:e="ENVMAP_BLENDING_MULTIPLY";break;case Vl:e="ENVMAP_BLENDING_MIX";break;case Hl:e="ENVMAP_BLENDING_ADD";break}return e}function Um(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function th(i,e,t,r){let n=i.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,l=Cm(t),c=Pm(t),u=Dm(t),d=Lm(t),h=Um(t),_=Sm(t),g=Em(o),x=n.createProgram(),m,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),f.length>0&&(f+=`
`)):(m=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),f=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?He.tonemapping_pars_fragment:"",t.toneMapping!==Si?vm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),Mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),a=Qs(a),a=Ju(a,t),a=$u(a,t),s=Qs(s),s=Ju(s,t),s=$u(s,t),a=Qu(a),s=Qu(s),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===gs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=T+m+a,M=T+f+s,w=$s(n,n.VERTEX_SHADER,S),A=$s(n,n.FRAGMENT_SHADER,M);n.attachShader(x,w),n.attachShader(x,A),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function L(R){if(i.debug.checkShaderErrors){let y=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(w)||"",B=n.getShaderInfoLog(A)||"",k=y.trim(),W=U.trim(),K=B.trim(),V=!0,ee=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,x,w,A);else{let te=Zu(n,w,"vertex"),_e=Zu(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+te+`
`+_e)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(W===""||K==="")&&(ee=!1);ee&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:W,prefix:m},fragmentShader:{log:K,prefix:f}})}n.deleteShader(w),n.deleteShader(A),P=new yr(n,x),v=Tm(n,x)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=n.getProgramParameter(x,pm)),p},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var Im=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,n=this._getShaderStage(t),o=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new el(e),t.set(e,r)),r}},el=class{constructor(e){this.id=Im++,this.code=e,this.usedTimes=0}};function ih(i,e,t,r,n,o,a){let s=new Mn,l=new Ja,c=new Set,u=[],d=n.logarithmicDepthBuffer,h=n.vertexTextures,_=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,p,R,y,U){let B=y.fog,k=U.geometry,W=v.isMeshStandardMaterial?y.environment:null,K=(v.isMeshStandardMaterial?t:e).get(v.envMap||W),V=K&&K.mapping===dr?K.image.height:null,ee=g[v.type];v.precision!==null&&(_=n.getMaxPrecision(v.precision),_!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",_,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_e=te!==void 0?te.length:0,Ae=0;k.morphAttributes.position!==void 0&&(Ae=1),k.morphAttributes.normal!==void 0&&(Ae=2),k.morphAttributes.color!==void 0&&(Ae=3);let z,le,Q,H;if(ee){let rt=wi[ee];z=rt.vertexShader,le=rt.fragmentShader}else z=v.vertexShader,le=v.fragmentShader,l.update(v),Q=l.getVertexShaderID(v),H=l.getFragmentShaderID(v);let X=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ue=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,Ue=!!v.map,_t=!!v.matcap,D=!!K,Qe=!!v.aoMap,Ne=!!v.lightMap,De=!!v.bumpMap,Se=!!v.normalMap,at=!!v.displacementMap,xe=!!v.emissiveMap,ke=!!v.metalnessMap,Ot=!!v.roughnessMap,wt=v.anisotropy>0,C=v.clearcoat>0,E=v.dispersion>0,G=v.iridescence>0,Z=v.sheen>0,ie=v.transmission>0,j=wt&&!!v.anisotropyMap,Pe=C&&!!v.clearcoatMap,fe=C&&!!v.clearcoatNormalMap,Re=C&&!!v.clearcoatRoughnessMap,we=G&&!!v.iridescenceMap,ae=G&&!!v.iridescenceThicknessMap,ge=Z&&!!v.sheenColorMap,Ge=Z&&!!v.sheenRoughnessMap,Ce=!!v.specularMap,pe=!!v.specularColorMap,Xe=!!v.specularIntensityMap,I=ie&&!!v.transmissionMap,se=ie&&!!v.thicknessMap,de=!!v.gradientMap,Ee=!!v.alphaMap,ne=v.alphaTest>0,$=!!v.alphaHash,ye=!!v.extensions,We=Si;v.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(We=i.toneMapping);let ht={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:z,fragmentShader:le,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:_,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:ue,instancingColor:ue&&U.instanceColor!==null,instancingMorph:ue&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ui,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:_t,envMap:D,envMapMode:D&&K.mapping,envMapCubeUVHeight:V,aoMap:Qe,lightMap:Ne,bumpMap:De,normalMap:Se,displacementMap:h&&at,emissiveMap:xe,normalMapObjectSpace:Se&&v.normalMapType===$l,normalMapTangentSpace:Se&&v.normalMapType===fa,metalnessMap:ke,roughnessMap:Ot,anisotropy:wt,anisotropyMap:j,clearcoat:C,clearcoatMap:Pe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Re,dispersion:E,iridescence:G,iridescenceMap:we,iridescenceThicknessMap:ae,sheen:Z,sheenColorMap:ge,sheenRoughnessMap:Ge,specularMap:Ce,specularColorMap:pe,specularIntensityMap:Xe,transmission:ie,transmissionMap:I,thicknessMap:se,gradientMap:de,opaque:v.transparent===!1&&v.blending===ji&&v.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ne,alphaHash:$,combine:v.combine,mapUv:Ue&&x(v.map.channel),aoMapUv:Qe&&x(v.aoMap.channel),lightMapUv:Ne&&x(v.lightMap.channel),bumpMapUv:De&&x(v.bumpMap.channel),normalMapUv:Se&&x(v.normalMap.channel),displacementMapUv:at&&x(v.displacementMap.channel),emissiveMapUv:xe&&x(v.emissiveMap.channel),metalnessMapUv:ke&&x(v.metalnessMap.channel),roughnessMapUv:Ot&&x(v.roughnessMap.channel),anisotropyMapUv:j&&x(v.anisotropyMap.channel),clearcoatMapUv:Pe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(v.sheenRoughnessMap.channel),specularMapUv:Ce&&x(v.specularMap.channel),specularColorMapUv:pe&&x(v.specularColorMap.channel),specularIntensityMapUv:Xe&&x(v.specularIntensityMap.channel),transmissionMapUv:I&&x(v.transmissionMap.channel),thicknessMapUv:se&&x(v.thicknessMap.channel),alphaMapUv:Ee&&x(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Se||wt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Ue||Ee),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ae,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&qe.getTransfer(v.map.colorSpace)===$e,decodeVideoTextureEmissive:xe&&v.emissiveMap.isVideoTexture===!0&&qe.getTransfer(v.emissiveMap.colorSpace)===$e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wt,flipSided:v.side===St,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ye&&v.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&v.extensions.multiDraw===!0||ce)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function f(v){let p=[];if(v.shaderID?p.push(v.shaderID):(p.push(v.customVertexShaderID),p.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)p.push(R),p.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(T(p,v),S(p,v),p.push(i.outputColorSpace)),p.push(v.customProgramCacheKey),p.join()}function T(v,p){v.push(p.precision),v.push(p.outputColorSpace),v.push(p.envMapMode),v.push(p.envMapCubeUVHeight),v.push(p.mapUv),v.push(p.alphaMapUv),v.push(p.lightMapUv),v.push(p.aoMapUv),v.push(p.bumpMapUv),v.push(p.normalMapUv),v.push(p.displacementMapUv),v.push(p.emissiveMapUv),v.push(p.metalnessMapUv),v.push(p.roughnessMapUv),v.push(p.anisotropyMapUv),v.push(p.clearcoatMapUv),v.push(p.clearcoatNormalMapUv),v.push(p.clearcoatRoughnessMapUv),v.push(p.iridescenceMapUv),v.push(p.iridescenceThicknessMapUv),v.push(p.sheenColorMapUv),v.push(p.sheenRoughnessMapUv),v.push(p.specularMapUv),v.push(p.specularColorMapUv),v.push(p.specularIntensityMapUv),v.push(p.transmissionMapUv),v.push(p.thicknessMapUv),v.push(p.combine),v.push(p.fogExp2),v.push(p.sizeAttenuation),v.push(p.morphTargetsCount),v.push(p.morphAttributeCount),v.push(p.numDirLights),v.push(p.numPointLights),v.push(p.numSpotLights),v.push(p.numSpotLightMaps),v.push(p.numHemiLights),v.push(p.numRectAreaLights),v.push(p.numDirLightShadows),v.push(p.numPointLightShadows),v.push(p.numSpotLightShadows),v.push(p.numSpotLightShadowsWithMaps),v.push(p.numLightProbes),v.push(p.shadowMapType),v.push(p.toneMapping),v.push(p.numClippingPlanes),v.push(p.numClipIntersection),v.push(p.depthPacking)}function S(v,p){s.disableAll(),p.supportsVertexTextures&&s.enable(0),p.instancing&&s.enable(1),p.instancingColor&&s.enable(2),p.instancingMorph&&s.enable(3),p.matcap&&s.enable(4),p.envMap&&s.enable(5),p.normalMapObjectSpace&&s.enable(6),p.normalMapTangentSpace&&s.enable(7),p.clearcoat&&s.enable(8),p.iridescence&&s.enable(9),p.alphaTest&&s.enable(10),p.vertexColors&&s.enable(11),p.vertexAlphas&&s.enable(12),p.vertexUv1s&&s.enable(13),p.vertexUv2s&&s.enable(14),p.vertexUv3s&&s.enable(15),p.vertexTangents&&s.enable(16),p.anisotropy&&s.enable(17),p.alphaHash&&s.enable(18),p.batching&&s.enable(19),p.dispersion&&s.enable(20),p.batchingColor&&s.enable(21),p.gradientMap&&s.enable(22),v.push(s.mask),s.disableAll(),p.fog&&s.enable(0),p.useFog&&s.enable(1),p.flatShading&&s.enable(2),p.logarithmicDepthBuffer&&s.enable(3),p.reversedDepthBuffer&&s.enable(4),p.skinning&&s.enable(5),p.morphTargets&&s.enable(6),p.morphNormals&&s.enable(7),p.morphColors&&s.enable(8),p.premultipliedAlpha&&s.enable(9),p.shadowMapEnabled&&s.enable(10),p.doubleSided&&s.enable(11),p.flipSided&&s.enable(12),p.useDepthPacking&&s.enable(13),p.dithering&&s.enable(14),p.transmission&&s.enable(15),p.sheen&&s.enable(16),p.opaque&&s.enable(17),p.pointsUvs&&s.enable(18),p.decodeVideoTexture&&s.enable(19),p.decodeVideoTextureEmissive&&s.enable(20),p.alphaToCoverage&&s.enable(21),v.push(s.mask)}function M(v){let p=g[v.type],R;if(p){let y=wi[p];R=Cc.clone(y.uniforms)}else R=v.uniforms;return R}function w(v,p){let R;for(let y=0,U=u.length;y<U;y++){let B=u[y];if(B.cacheKey===p){R=B,++R.usedTimes;break}}return R===void 0&&(R=new th(i,p,v,o),u.push(R)),R}function A(v){if(--v.usedTimes===0){let p=u.indexOf(v);u[p]=u[u.length-1],u.pop(),v.destroy()}}function L(v){l.remove(v)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:L,programs:u,dispose:P}}function rh(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let s=i.get(a);return s===void 0&&(s={},i.set(a,s)),s}function r(a){i.delete(a)}function n(a,s,l){i.get(a)[s]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:r,update:n,dispose:o}}function Fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function oh(){let i=[],e=0,t=[],r=[],n=[];function o(){e=0,t.length=0,r.length=0,n.length=0}function a(d,h,_,g,x,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:_,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=_,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function s(d,h,_,g,x,m){let f=a(d,h,_,g,x,m);_.transmission>0?r.push(f):_.transparent===!0?n.push(f):t.push(f)}function l(d,h,_,g,x,m){let f=a(d,h,_,g,x,m);_.transmission>0?r.unshift(f):_.transparent===!0?n.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||Fm),r.length>1&&r.sort(h||nh),n.length>1&&n.sort(h||nh)}function u(){for(let d=e,h=i.length;d<h;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:n,init:o,push:s,unshift:l,finish:u,sort:c}}function ah(){let i=new WeakMap;function e(r,n){let o=i.get(r),a;return o===void 0?(a=new oh,i.set(r,[a])):n>=o.length?(a=new oh,o.push(a)):a=o[n],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Te};break;case"SpotLight":t={position:new O,direction:new O,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Om(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bm=0;function Gm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sh(i){let e=new Nm,t=Om(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new O);let n=new O,o=new je,a=new je;function s(c){let u=0,d=0,h=0;for(let v=0;v<9;v++)r.probe[v].set(0,0,0);let _=0,g=0,x=0,m=0,f=0,T=0,S=0,M=0,w=0,A=0,L=0;c.sort(Gm);for(let v=0,p=c.length;v<p;v++){let R=c[v],y=R.color,U=R.intensity,B=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=y.r*U,d+=y.g*U,h+=y.b*U;else if(R.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(R.sh.coefficients[W],U);L++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,r.directionalShadow[_]=V,r.directionalShadowMap[_]=k,r.directionalShadowMatrix[_]=R.shadow.matrix,T++}r.directional[_]=W,_++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(y).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,r.spot[x]=W;let K=R.shadow;if(R.map&&(r.spotLightMap[w]=R.map,w++,K.updateMatrices(R),R.castShadow&&A++),r.spotLightMatrix[x]=K.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,r.spotShadow[x]=V,r.spotShadowMap[x]=k,M++}x++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(y).multiplyScalar(U),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),r.rectArea[m]=W,m++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let K=R.shadow,V=t.get(R);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,r.pointShadow[g]=V,r.pointShadowMap[g]=k,r.pointShadowMatrix[g]=R.shadow.matrix,S++}r.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(U),W.groundColor.copy(R.groundColor).multiplyScalar(U),r.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=he.LTC_FLOAT_1,r.rectAreaLTC2=he.LTC_FLOAT_2):(r.rectAreaLTC1=he.LTC_HALF_1,r.rectAreaLTC2=he.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=h;let P=r.hash;(P.directionalLength!==_||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==M||P.numSpotMaps!==w||P.numLightProbes!==L)&&(r.directional.length=_,r.spot.length=x,r.rectArea.length=m,r.point.length=g,r.hemi.length=f,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=M,r.spotShadowMap.length=M,r.directionalShadowMatrix.length=T,r.pointShadowMatrix.length=S,r.spotLightMatrix.length=M+w-A,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=L,P.directionalLength=_,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=M,P.numSpotMaps=w,P.numLightProbes=L,r.version=Bm++)}function l(c,u){let d=0,h=0,_=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){let S=c[f];if(S.isDirectionalLight){let M=r.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(S.isSpotLight){let M=r.spot[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),_++}else if(S.isRectAreaLight){let M=r.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),o.copy(S.matrixWorld),o.premultiply(m),a.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=r.point[h];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){let M=r.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:s,setupView:l,state:r}}function lh(i){let e=new sh(i),t=[],r=[];function n(u){c.camera=u,t.length=0,r.length=0}function o(u){t.push(u)}function a(u){r.push(u)}function s(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function ch(i){let e=new WeakMap;function t(n,o=0){let a=e.get(n),s;return a===void 0?(s=new lh(i),e.set(n,[s])):o>=a.length?(s=new lh(i),a.push(s)):s=a[o],s}function r(){e=new WeakMap}return{get:t,dispose:r}}var fh=`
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
`;function uh(i,e,t){let r=new gi,n=new ze,o=new ze,a=new nt,s=new Ha({depthPacking:Jl}),l=new ka,c={},u=t.maxTextureSize,d={[hi]:St,[St]:hi,[Wt]:Wt},h=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:fh,fragmentShader:dh}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let f=this.type;this.render=function(A,L,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),p=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),y=i.state;y.setBlending(Mi),y.buffers.depth.getReversed()===!0?y.buffers.color.setClear(0,0,0,0):y.buffers.color.setClear(1,1,1,1),y.buffers.depth.setTest(!0),y.setScissorTest(!1);let U=f!==Ci&&this.type===Ci,B=f===Ci&&this.type!==Ci;for(let k=0,W=A.length;k<W;k++){let K=A[k],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let ee=V.getFrameExtents();if(n.multiply(ee),o.copy(V.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(o.x=Math.floor(u/ee.x),n.x=o.x*ee.x,V.mapSize.x=o.x),n.y>u&&(o.y=Math.floor(u/ee.y),n.y=o.y*ee.y,V.mapSize.y=o.y)),V.map===null||U===!0||B===!0){let _e=this.type!==Ci?{minFilter:It,magFilter:It}:{};V.map!==null&&V.map.dispose(),V.map=new ni(n.x,n.y,_e),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let te=V.getViewportCount();for(let _e=0;_e<te;_e++){let Ae=V.getViewport(_e);a.set(o.x*Ae.x,o.y*Ae.y,o.x*Ae.z,o.y*Ae.w),y.viewport(a),V.updateMatrices(K,_e),r=V.getFrustum(),M(L,P,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===Ci&&T(V,P),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(v,p,R)};function T(A,L){let P=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,_.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ni(n.x,n.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(L,null,P,h,x,null),_.uniforms.shadow_pass.value=A.mapPass.texture,_.uniforms.resolution.value=A.mapSize,_.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(L,null,P,_,x,null)}function S(A,L,P,v){let p=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)p=R;else if(p=P.isPointLight===!0?l:s,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let y=p.uuid,U=L.uuid,B=c[y];B===void 0&&(B={},c[y]=B);let k=B[U];k===void 0&&(k=p.clone(),B[U]=k,L.addEventListener("dispose",w)),p=k}if(p.visible=L.visible,p.wireframe=L.wireframe,v===Ci?p.side=L.shadowSide!==null?L.shadowSide:L.side:p.side=L.shadowSide!==null?L.shadowSide:d[L.side],p.alphaMap=L.alphaMap,p.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,p.map=L.map,p.clipShadows=L.clipShadows,p.clippingPlanes=L.clippingPlanes,p.clipIntersection=L.clipIntersection,p.displacementMap=L.displacementMap,p.displacementScale=L.displacementScale,p.displacementBias=L.displacementBias,p.wireframeLinewidth=L.wireframeLinewidth,p.linewidth=L.linewidth,P.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let y=i.properties.get(p);y.light=P}return p}function M(A,L,P,v,p){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&p===Ci)&&(!A.frustumCulled||r.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let U=e.update(A),B=A.material;if(Array.isArray(B)){let k=U.groups;for(let W=0,K=k.length;W<K;W++){let V=k[W],ee=B[V.materialIndex];if(ee&&ee.visible){let te=S(A,ee,v,p);A.onBeforeShadow(i,A,L,P,U,te,V),i.renderBufferDirect(P,null,U,te,A,V),A.onAfterShadow(i,A,L,P,U,te,V)}}}else if(B.visible){let k=S(A,B,v,p);A.onBeforeShadow(i,A,L,P,U,k,null),i.renderBufferDirect(P,null,U,k,A,null),A.onAfterShadow(i,A,L,P,U,k,null)}}let y=A.children;for(let U=0,B=y.length;U<B;U++)M(y[U],L,P,v,p)}function w(A){A.target.removeEventListener("dispose",w);for(let P in c){let v=c[P],p=A.target.uuid;p in v&&(v[p].dispose(),delete v[p])}}}var Hm={[jo]:Ko,[Zo]:Qo,[Jo]:ea,[fr]:$o,[Ko]:jo,[Qo]:Zo,[ea]:Jo,[$o]:fr};function hh(i,e){function t(){let I=!1,se=new nt,de=null,Ee=new nt(0,0,0,0);return{setMask:function(ne){de!==ne&&!I&&(i.colorMask(ne,ne,ne,ne),de=ne)},setLocked:function(ne){I=ne},setClear:function(ne,$,ye,We,ht){ht===!0&&(ne*=We,$*=We,ye*=We),se.set(ne,$,ye,We),Ee.equals(se)===!1&&(i.clearColor(ne,$,ye,We),Ee.copy(se))},reset:function(){I=!1,de=null,Ee.set(-1,0,0,0)}}}function r(){let I=!1,se=!1,de=null,Ee=null,ne=null;return{setReversed:function($){if(se!==$){let ye=e.get("EXT_clip_control");$?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),se=$;let We=ne;ne=null,this.setClear(We)}},getReversed:function(){return se},setTest:function($){$?X(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function($){de!==$&&!I&&(i.depthMask($),de=$)},setFunc:function($){if(se&&($=Hm[$]),Ee!==$){switch($){case jo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=$}},setLocked:function($){I=$},setClear:function($){ne!==$&&(se&&($=1-$),i.clearDepth($),ne=$)},reset:function(){I=!1,de=null,Ee=null,ne=null,se=!1}}}function n(){let I=!1,se=null,de=null,Ee=null,ne=null,$=null,ye=null,We=null,ht=null;return{setTest:function(rt){I||(rt?X(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(rt){se!==rt&&!I&&(i.stencilMask(rt),se=rt)},setFunc:function(rt,qi,Vi){(de!==rt||Ee!==qi||ne!==Vi)&&(i.stencilFunc(rt,qi,Vi),de=rt,Ee=qi,ne=Vi)},setOp:function(rt,qi,Vi){($!==rt||ye!==qi||We!==Vi)&&(i.stencilOp(rt,qi,Vi),$=rt,ye=qi,We=Vi)},setLocked:function(rt){I=rt},setClear:function(rt){ht!==rt&&(i.clearStencil(rt),ht=rt)},reset:function(){I=!1,se=null,de=null,Ee=null,ne=null,$=null,ye=null,We=null,ht=null}}}let o=new t,a=new r,s=new n,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,_=[],g=null,x=!1,m=null,f=null,T=null,S=null,M=null,w=null,A=null,L=new Te(0,0,0),P=0,v=!1,p=null,R=null,y=null,U=null,B=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=K>=2);let ee=null,te={},_e=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),z=new nt().fromArray(_e),le=new nt().fromArray(Ae);function Q(I,se,de,Ee){let ne=new Uint8Array(4),$=i.createTexture();i.bindTexture(I,$),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<de;ye++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(se+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return $}let H={};H[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),X(i.DEPTH_TEST),a.setFunc(fr),De(!1),Se(cs),X(i.CULL_FACE),Qe(Mi);function X(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function re(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function ue(I,se){return d[I]!==se?(i.bindFramebuffer(I,se),d[I]=se,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=se),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=se),!0):!1}function ce(I,se){let de=_,Ee=!1;if(I){de=h.get(se),de===void 0&&(de=[],h.set(se,de));let ne=I.textures;if(de.length!==ne.length||de[0]!==i.COLOR_ATTACHMENT0){for(let $=0,ye=ne.length;$<ye;$++)de[$]=i.COLOR_ATTACHMENT0+$;de.length=ne.length,Ee=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(de)}function Ue(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let _t={[Ki]:i.FUNC_ADD,[Tl]:i.FUNC_SUBTRACT,[bl]:i.FUNC_REVERSE_SUBTRACT};_t[yl]=i.MIN,_t[Al]=i.MAX;let D={[Rl]:i.ZERO,[wl]:i.ONE,[Cl]:i.SRC_COLOR,[Yn]:i.SRC_ALPHA,[Fl]:i.SRC_ALPHA_SATURATE,[Ul]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[Pl]:i.ONE_MINUS_SRC_COLOR,[jn]:i.ONE_MINUS_SRC_ALPHA,[Il]:i.ONE_MINUS_DST_COLOR,[Ll]:i.ONE_MINUS_DST_ALPHA,[Nl]:i.CONSTANT_COLOR,[Ol]:i.ONE_MINUS_CONSTANT_COLOR,[Bl]:i.CONSTANT_ALPHA,[Gl]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(I,se,de,Ee,ne,$,ye,We,ht,rt){if(I===Mi){x===!0&&(re(i.BLEND),x=!1);return}if(x===!1&&(X(i.BLEND),x=!0),I!==El){if(I!==m||rt!==v){if((f!==Ki||M!==Ki)&&(i.blendEquation(i.FUNC_ADD),f=Ki,M=Ki),rt)switch(I){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFunc(i.ONE,i.ONE);break;case ds:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case us:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ds:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case us:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,S=null,w=null,A=null,L.set(0,0,0),P=0,m=I,v=rt}return}ne=ne||se,$=$||de,ye=ye||Ee,(se!==f||ne!==M)&&(i.blendEquationSeparate(_t[se],_t[ne]),f=se,M=ne),(de!==T||Ee!==S||$!==w||ye!==A)&&(i.blendFuncSeparate(D[de],D[Ee],D[$],D[ye]),T=de,S=Ee,w=$,A=ye),(We.equals(L)===!1||ht!==P)&&(i.blendColor(We.r,We.g,We.b,ht),L.copy(We),P=ht),m=I,v=!1}function Ne(I,se){I.side===Wt?re(i.CULL_FACE):X(i.CULL_FACE);let de=I.side===St;se&&(de=!de),De(de),I.blending===ji&&I.transparent===!1?Qe(Mi):Qe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),o.setMask(I.colorWrite);let Ee=I.stencilWrite;s.setTest(Ee),Ee&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(I){p!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),p=I)}function Se(I){I!==vl?(X(i.CULL_FACE),I!==R&&(I===cs?i.cullFace(i.BACK):I===Ml?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),R=I}function at(I){I!==y&&(W&&i.lineWidth(I),y=I)}function xe(I,se,de){I?(X(i.POLYGON_OFFSET_FILL),(U!==se||B!==de)&&(i.polygonOffset(se,de),U=se,B=de)):re(i.POLYGON_OFFSET_FILL)}function ke(I){I?X(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Ot(I){I===void 0&&(I=i.TEXTURE0+k-1),ee!==I&&(i.activeTexture(I),ee=I)}function wt(I,se,de){de===void 0&&(ee===null?de=i.TEXTURE0+k-1:de=ee);let Ee=te[de];Ee===void 0&&(Ee={type:void 0,texture:void 0},te[de]=Ee),(Ee.type!==I||Ee.texture!==se)&&(ee!==de&&(i.activeTexture(de),ee=de),i.bindTexture(I,se||H[I]),Ee.type=I,Ee.texture=se)}function C(){let I=te[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(I){z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),z.copy(I))}function Ge(I){le.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function Ce(I,se){let de=c.get(se);de===void 0&&(de=new WeakMap,c.set(se,de));let Ee=de.get(I);Ee===void 0&&(Ee=i.getUniformBlockIndex(se,I.name),de.set(I,Ee))}function pe(I,se){let Ee=c.get(se).get(I);l.get(se)!==Ee&&(i.uniformBlockBinding(se,Ee,I.__bindingPointIndex),l.set(se,Ee))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,te={},d={},h=new WeakMap,_=[],g=null,x=!1,m=null,f=null,T=null,S=null,M=null,w=null,A=null,L=new Te(0,0,0),P=0,v=!1,p=null,R=null,y=null,U=null,B=null,z.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:X,disable:re,bindFramebuffer:ue,drawBuffers:ce,useProgram:Ue,setBlending:Qe,setMaterial:Ne,setFlipSided:De,setCullFace:Se,setLineWidth:at,setPolygonOffset:xe,setScissorTest:ke,activeTexture:Ot,bindTexture:wt,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:we,texImage3D:ae,updateUBOMapping:Ce,uniformBlockBinding:pe,texStorage2D:fe,texStorage3D:Re,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Pe,scissor:ge,viewport:Ge,reset:Xe}}function ph(i,e,t,r,n,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap,d,h=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return _?new OffscreenCanvas(C,E):pn("canvas")}function x(C,E,G){let Z=1,ie=wt(C);if((ie.width>G||ie.height>G)&&(Z=G/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(Z*ie.width),Pe=Math.floor(Z*ie.height);d===void 0&&(d=g(j,Pe));let fe=E?g(j,Pe):d;return fe.width=j,fe.height=Pe,fe.getContext("2d").drawImage(C,0,0,j,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Pe+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,E,G,Z,ie=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=E;if(E===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),E===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Pe=ie?Nr:qe.getTransfer(Z);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Pe===$e?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(C,E){let G;return C?E===null||E===pi||E===Ji?G=i.DEPTH24_STENCIL8:E===Ht?G=i.DEPTH32F_STENCIL8:E===Zi&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pi||E===Ji?G=i.DEPTH_COMPONENT24:E===Ht?G=i.DEPTH_COMPONENT32F:E===Zi&&(G=i.DEPTH_COMPONENT16),G}function w(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==It&&C.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){let E=C.target;E.removeEventListener("dispose",A),P(E),E.isVideoTexture&&u.delete(E)}function L(C){let E=C.target;E.removeEventListener("dispose",L),p(E)}function P(C){let E=r.get(C);if(E.__webglInit===void 0)return;let G=C.source,Z=h.get(G);if(Z){let ie=Z[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&v(C),Object.keys(Z).length===0&&h.delete(G)}r.remove(C)}function v(C){let E=r.get(C);i.deleteTexture(E.__webglTexture);let G=C.source,Z=h.get(G);delete Z[E.__cacheKey],a.memory.textures--}function p(C){let E=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let ie=0;ie<E.__webglFramebuffer[Z].length;ie++)i.deleteFramebuffer(E.__webglFramebuffer[Z][ie]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=C.textures;for(let Z=0,ie=G.length;Z<ie;Z++){let j=r.get(G[Z]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),r.remove(G[Z])}r.remove(C)}let R=0;function y(){R=0}function U(){let C=R;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),R+=1,C}function B(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function k(C,E){let G=r.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function W(C,E){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){H(G,C,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function K(C,E){let G=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){H(G,C,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function V(C,E){let G=r.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let ee={[Fr]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Zn]:i.MIRRORED_REPEAT},te={[It]:i.NEAREST,[Kl]:i.NEAREST_MIPMAP_NEAREST,[Jn]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},_e={[Ql]:i.NEVER,[oc]:i.ALWAYS,[ec]:i.LESS,[da]:i.LEQUAL,[tc]:i.EQUAL,[nc]:i.GEQUAL,[ic]:i.GREATER,[rc]:i.NOTEQUAL};function Ae(C,E){if(E.type===Ht&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Qt||E.magFilter===ia||E.magFilter===Jn||E.magFilter===Li||E.minFilter===Qt||E.minFilter===ia||E.minFilter===Jn||E.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,te[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,te[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_e[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===It||E.minFilter!==Jn&&E.minFilter!==Li||E.type===Ht&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function z(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A));let Z=E.source,ie=h.get(Z);ie===void 0&&(ie={},h.set(Z,ie));let j=B(E);if(j!==C.__cacheKey){ie[j]===void 0&&(ie[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[j].usedTimes++;let Pe=ie[C.__cacheKey];Pe!==void 0&&(ie[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&v(E)),C.__cacheKey=j,C.__webglTexture=ie[j].texture}return G}function le(C,E,G){return Math.floor(Math.floor(C/G)/E)}function Q(C,E,G,Z){let j=C.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,Z,E.data);else{j.sort((ae,ge)=>ae.start-ge.start);let Pe=0;for(let ae=1;ae<j.length;ae++){let ge=j[Pe],Ge=j[ae],Ce=ge.start+ge.count,pe=le(Ge.start,E.width,4),Xe=le(ge.start,E.width,4);Ge.start<=Ce+1&&pe===Xe&&le(Ge.start+Ge.count-1,E.width,4)===pe?ge.count=Math.max(ge.count,Ge.start+Ge.count-ge.start):(++Pe,j[Pe]=Ge)}j.length=Pe+1;let fe=i.getParameter(i.UNPACK_ROW_LENGTH),Re=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ae=0,ge=j.length;ae<ge;ae++){let Ge=j[ae],Ce=Math.floor(Ge.start/4),pe=Math.ceil(Ge.count/4),Xe=Ce%E.width,I=Math.floor(Ce/E.width),se=pe,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),t.texSubImage2D(i.TEXTURE_2D,0,Xe,I,se,de,G,Z,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function H(C,E,G){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let ie=z(C,E),j=E.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+G);let Pe=r.get(j);if(j.version!==Pe.__version||ie===!0){t.activeTexture(i.TEXTURE0+G);let fe=qe.getPrimaries(qe.workingColorSpace),Re=E.colorSpace===Ei?null:qe.getPrimaries(E.colorSpace),we=E.colorSpace===Ei||fe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ae=x(E.image,!1,n.maxTextureSize);ae=Ot(E,ae);let ge=o.convert(E.format,E.colorSpace),Ge=o.convert(E.type),Ce=S(E.internalFormat,ge,Ge,E.colorSpace,E.isVideoTexture);Ae(Z,E);let pe,Xe=E.mipmaps,I=E.isVideoTexture!==!0,se=Pe.__version===void 0||ie===!0,de=j.dataReady,Ee=w(E,ae);if(E.isDepthTexture)Ce=M(E.format===Qi,E.type),se&&(I?t.texStorage2D(i.TEXTURE_2D,1,Ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ge,Ge,null));else if(E.isDataTexture)if(Xe.length>0){I&&se&&t.texStorage2D(i.TEXTURE_2D,Ee,Ce,Xe[0].width,Xe[0].height);for(let ne=0,$=Xe.length;ne<$;ne++)pe=Xe[ne],I?de&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,pe.width,pe.height,ge,Ge,pe.data):t.texImage2D(i.TEXTURE_2D,ne,Ce,pe.width,pe.height,0,ge,Ge,pe.data);E.generateMipmaps=!1}else I?(se&&t.texStorage2D(i.TEXTURE_2D,Ee,Ce,ae.width,ae.height),de&&Q(E,ae,ge,Ge)):t.texImage2D(i.TEXTURE_2D,0,Ce,ae.width,ae.height,0,ge,Ge,ae.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){I&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ce,Xe[0].width,Xe[0].height,ae.depth);for(let ne=0,$=Xe.length;ne<$;ne++)if(pe=Xe[ne],E.format!==Gt)if(ge!==null)if(I){if(de)if(E.layerUpdates.size>0){let ye=Vs(pe.width,pe.height,E.format,E.type);for(let We of E.layerUpdates){let ht=pe.data.subarray(We*ye/pe.data.BYTES_PER_ELEMENT,(We+1)*ye/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,We,pe.width,pe.height,1,ge,ht)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,pe.width,pe.height,ae.depth,ge,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ce,pe.width,pe.height,ae.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,pe.width,pe.height,ae.depth,ge,Ge,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ce,pe.width,pe.height,ae.depth,0,ge,Ge,pe.data)}else{I&&se&&t.texStorage2D(i.TEXTURE_2D,Ee,Ce,Xe[0].width,Xe[0].height);for(let ne=0,$=Xe.length;ne<$;ne++)pe=Xe[ne],E.format!==Gt?ge!==null?I?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,pe.width,pe.height,ge,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?de&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,pe.width,pe.height,ge,Ge,pe.data):t.texImage2D(i.TEXTURE_2D,ne,Ce,pe.width,pe.height,0,ge,Ge,pe.data)}else if(E.isDataArrayTexture)if(I){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Ce,ae.width,ae.height,ae.depth),de)if(E.layerUpdates.size>0){let ne=Vs(ae.width,ae.height,E.format,E.type);for(let $ of E.layerUpdates){let ye=ae.data.subarray($*ne/ae.data.BYTES_PER_ELEMENT,($+1)*ne/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ae.width,ae.height,1,ge,Ge,ye)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ge,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ae.width,ae.height,ae.depth,0,ge,Ge,ae.data);else if(E.isData3DTexture)I?(se&&t.texStorage3D(i.TEXTURE_3D,Ee,Ce,ae.width,ae.height,ae.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ge,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ae.width,ae.height,ae.depth,0,ge,Ge,ae.data);else if(E.isFramebufferTexture){if(se)if(I)t.texStorage2D(i.TEXTURE_2D,Ee,Ce,ae.width,ae.height);else{let ne=ae.width,$=ae.height;for(let ye=0;ye<Ee;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ce,ne,$,0,ge,Ge,null),ne>>=1,$>>=1}}else if(Xe.length>0){if(I&&se){let ne=wt(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Ce,ne.width,ne.height)}for(let ne=0,$=Xe.length;ne<$;ne++)pe=Xe[ne],I?de&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ge,Ge,pe):t.texImage2D(i.TEXTURE_2D,ne,Ce,ge,Ge,pe);E.generateMipmaps=!1}else if(I){if(se){let ne=wt(ae);t.texStorage2D(i.TEXTURE_2D,Ee,Ce,ne.width,ne.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ge,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ge,Ge,ae);m(E)&&f(Z),Pe.__version=j.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function X(C,E,G){if(E.image.length!==6)return;let Z=z(C,E),ie=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let j=r.get(ie);if(ie.version!==j.__version||Z===!0){t.activeTexture(i.TEXTURE0+G);let Pe=qe.getPrimaries(qe.workingColorSpace),fe=E.colorSpace===Ei?null:qe.getPrimaries(E.colorSpace),Re=E.colorSpace===Ei||Pe===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let we=E.isCompressedTexture||E.image[0].isCompressedTexture,ae=E.image[0]&&E.image[0].isDataTexture,ge=[];for(let $=0;$<6;$++)!we&&!ae?ge[$]=x(E.image[$],!0,n.maxCubemapSize):ge[$]=ae?E.image[$].image:E.image[$],ge[$]=Ot(E,ge[$]);let Ge=ge[0],Ce=o.convert(E.format,E.colorSpace),pe=o.convert(E.type),Xe=S(E.internalFormat,Ce,pe,E.colorSpace),I=E.isVideoTexture!==!0,se=j.__version===void 0||Z===!0,de=ie.dataReady,Ee=w(E,Ge);Ae(i.TEXTURE_CUBE_MAP,E);let ne;if(we){I&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Xe,Ge.width,Ge.height);for(let $=0;$<6;$++){ne=ge[$].mipmaps;for(let ye=0;ye<ne.length;ye++){let We=ne[ye];E.format!==Gt?Ce!==null?I?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,We.width,We.height,Ce,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Xe,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,We.width,We.height,Ce,pe,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Xe,We.width,We.height,0,Ce,pe,We.data)}}}else{if(ne=E.mipmaps,I&&se){ne.length>0&&Ee++;let $=wt(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Xe,$.width,$.height)}for(let $=0;$<6;$++)if(ae){I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ge[$].width,ge[$].height,Ce,pe,ge[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,ge[$].width,ge[$].height,0,Ce,pe,ge[$].data);for(let ye=0;ye<ne.length;ye++){let ht=ne[ye].image[$].image;I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,ht.width,ht.height,Ce,pe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Xe,ht.width,ht.height,0,Ce,pe,ht.data)}}else{I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce,pe,ge[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,Ce,pe,ge[$]);for(let ye=0;ye<ne.length;ye++){let We=ne[ye];I?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,Ce,pe,We.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Xe,Ce,pe,We.image[$])}}}m(E)&&f(i.TEXTURE_CUBE_MAP),j.__version=ie.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function re(C,E,G,Z,ie,j){let Pe=o.convert(G.format,G.colorSpace),fe=o.convert(G.type),Re=S(G.internalFormat,Pe,fe,G.colorSpace),we=r.get(E),ae=r.get(G);if(ae.__renderTarget=E,!we.__hasExternalTextures){let ge=Math.max(1,E.width>>j),Ge=Math.max(1,E.height>>j);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Re,ge,Ge,E.depth,0,Pe,fe,null):t.texImage2D(ie,j,Re,ge,Ge,0,Pe,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ie,ae.__webglTexture,0,at(E)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ie,ae.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let Z=E.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,j=M(E.stencilBuffer,ie),Pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=at(E);xe(E)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,j,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,j,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,j,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,C)}else{let Z=E.textures;for(let ie=0;ie<Z.length;ie++){let j=Z[ie],Pe=o.convert(j.format,j.colorSpace),fe=o.convert(j.type),Re=S(j.internalFormat,Pe,fe,j.colorSpace),we=at(E);G&&xe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Re,E.width,E.height):xe(E)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=r.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let ie=Z.__webglTexture,j=at(E);if(E.depthTexture.format===$i)xe(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(E.depthTexture.format===Qi)xe(E)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ue(C){let E=r.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=Z}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?ce(E.__webglFramebuffer[0],C):ce(E.__webglFramebuffer,C)}else if(G){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),ue(E.__webglDepthbuffer[Z],C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,j)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ue(E.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(C,E,G){let Z=r.get(C);E!==void 0&&re(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ue(C)}function D(C){let E=C.texture,G=r.get(C),Z=r.get(E);C.addEventListener("dispose",L);let ie=C.textures,j=C.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let Re=0;Re<E.mipmaps.length;Re++)G.__webglFramebuffer[fe][Re]=i.createFramebuffer()}else G.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)G.__webglFramebuffer[fe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let fe=0,Re=ie.length;fe<Re;fe++){let we=r.get(ie[fe]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){let Re=ie[fe];G.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);let we=o.convert(Re.format,Re.colorSpace),ae=o.convert(Re.type),ge=S(Re.internalFormat,we,ae,Re.colorSpace,C.isXRRenderTarget===!0),Ge=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,ge,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,E);for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)re(G.__webglFramebuffer[fe][Re],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Re);else re(G.__webglFramebuffer[fe],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(E)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let fe=0,Re=ie.length;fe<Re;fe++){let we=ie[fe],ae=r.get(we),ge=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ae.__webglTexture),Ae(ge,we),re(G.__webglFramebuffer,C,we,i.COLOR_ATTACHMENT0+fe,ge,0),m(we)&&f(ge)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),Ae(fe,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)re(G.__webglFramebuffer[Re],C,E,i.COLOR_ATTACHMENT0,fe,Re);else re(G.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,fe,0);m(E)&&f(fe),t.unbindTexture()}C.depthBuffer&&Ue(C)}function Qe(C){let E=C.textures;for(let G=0,Z=E.length;G<Z;G++){let ie=E[G];if(m(ie)){let j=T(C),Pe=r.get(ie).__webglTexture;t.bindTexture(j,Pe),f(j),t.unbindTexture()}}}let Ne=[],De=[];function Se(C){if(C.samples>0){if(xe(C)===!1){let E=C.textures,G=C.width,Z=C.height,ie=i.COLOR_BUFFER_BIT,j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=r.get(C),fe=E.length>1;if(fe)for(let we=0;we<E.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Re=C.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<E.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let ae=r.get(E[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,G,Z,0,0,G,Z,ie,i.NEAREST),l===!0&&(Ne.length=0,De.length=0,Ne.push(i.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(j),De.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let we=0;we<E.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let ae=r.get(E[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(C){return Math.min(n.maxSamples,C.samples)}function xe(C){let E=r.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ke(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Ot(C,E){let G=C.colorSpace,Z=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ui&&G!==Ei&&(qe.getTransfer(G)===$e?(Z!==Gt||ie!==Bt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=y,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=_t,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=re,this.useMultisampledRTT=xe}function mh(i,e){function t(r,n=Ei){let o,a=qe.getTransfer(n);if(r===Bt)return i.UNSIGNED_BYTE;if(r===nn)return i.UNSIGNED_SHORT_4_4_4_4;if(r===on)return i.UNSIGNED_SHORT_5_5_5_1;if(r===oa)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===aa)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===ra)return i.BYTE;if(r===na)return i.SHORT;if(r===Zi)return i.UNSIGNED_SHORT;if(r===rn)return i.INT;if(r===pi)return i.UNSIGNED_INT;if(r===Ht)return i.FLOAT;if(r===zi)return i.HALF_FLOAT;if(r===sa)return i.ALPHA;if(r===la)return i.RGB;if(r===Gt)return i.RGBA;if(r===$i)return i.DEPTH_COMPONENT;if(r===Qi)return i.DEPTH_STENCIL;if(r===an)return i.RED;if(r===sn)return i.RED_INTEGER;if(r===ca)return i.RG;if(r===ln)return i.RG_INTEGER;if(r===cn)return i.RGBA_INTEGER;if(r===fn||r===dn||r===un||r===hn)if(a===$e)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===fn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===dn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===un)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===fn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===dn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===un)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hn)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===$n||r===Qn||r===eo||r===to)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===$n)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===eo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===to)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===io||r===ro||r===no)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===io||r===ro)return a===$e?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===no)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===oo||r===ao||r===so||r===lo||r===co||r===fo||r===uo||r===ho||r===po||r===mo||r===go||r===_o||r===xo||r===vo)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===oo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ao)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===so)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===co)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===uo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ho)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===po)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===mo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===go)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_o)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vo)return a===$e?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Mo||r===So||r===Eo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Mo)return a===$e?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===So)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Eo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===To||r===bo||r===yo||r===Ao)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===To)return o.COMPRESSED_RED_RGTC1_EXT;if(r===bo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ao)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ji?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}var km=`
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

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Fn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new ei({vertexShader:km,fragmentShader:zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Nn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Qa=class extends ri{constructor(e,t){super();let r=this,n=null,o=1,a=null,s="local-floor",l=1,c=null,u=null,d=null,h=null,_=null,g=null,x=typeof XRWebGLBinding<"u",m=new $a,f={},T=t.getContextAttributes(),S=null,M=null,w=[],A=[],L=new ze,P=null,v=new Ut;v.viewport=new nt;let p=new Ut;p.viewport=new nt;let R=[v,p],y=new Xa,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let X=w[H];return X===void 0&&(X=new Ln,w[H]=X),X.getTargetRaySpace()},this.getControllerGrip=function(H){let X=w[H];return X===void 0&&(X=new Ln,w[H]=X),X.getGripSpace()},this.getHand=function(H){let X=w[H];return X===void 0&&(X=new Ln,w[H]=X),X.getHandSpace()};function k(H){let X=A.indexOf(H.inputSource);if(X===-1)return;let re=w[X];re!==void 0&&(re.update(H.inputSource,H.frame,c||a),re.dispatchEvent({type:H.type,data:H.inputSource}))}function W(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",K);for(let H=0;H<w.length;H++){let X=A[H];X!==null&&(A[H]=null,w[H].disconnect(X))}U=null,B=null,m.reset();for(let H in f)delete f[H];e.setRenderTarget(S),_=null,h=null,d=null,n=null,M=null,Q.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){o=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){s=H,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",W),n.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ue=null,ce=null;T.depth&&(ce=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=T.stencil?Qi:$i,ue=T.stencil?Ji:pi);let Ue={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:o};d=this.getBinding(),h=d.createProjectionLayer(Ue),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new ni(h.textureWidth,h.textureHeight,{format:Gt,type:Bt,depthTexture:new In(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let re={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(n,t,re),n.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),M=new ni(_.framebufferWidth,_.framebufferHeight,{format:Gt,type:Bt,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(s),Q.setContext(n),Q.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(H){for(let X=0;X<H.removed.length;X++){let re=H.removed[X],ue=A.indexOf(re);ue>=0&&(A[ue]=null,w[ue].disconnect(re))}for(let X=0;X<H.added.length;X++){let re=H.added[X],ue=A.indexOf(re);if(ue===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=A.length){A.push(re),ue=Ue;break}else if(A[Ue]===null){A[Ue]=re,ue=Ue;break}if(ue===-1)break}let ce=w[ue];ce&&ce.connect(re)}}let V=new O,ee=new O;function te(H,X,re){V.setFromMatrixPosition(X.matrixWorld),ee.setFromMatrixPosition(re.matrixWorld);let ue=V.distanceTo(ee),ce=X.projectionMatrix.elements,Ue=re.projectionMatrix.elements,_t=ce[14]/(ce[10]-1),D=ce[14]/(ce[10]+1),Qe=(ce[9]+1)/ce[5],Ne=(ce[9]-1)/ce[5],De=(ce[8]-1)/ce[0],Se=(Ue[8]+1)/Ue[0],at=_t*De,xe=_t*Se,ke=ue/(-De+Se),Ot=ke*-De;if(X.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ot),H.translateZ(ke),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ce[10]===-1)H.projectionMatrix.copy(X.projectionMatrix),H.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let wt=_t+ke,C=D+ke,E=at-Ot,G=xe+(ue-Ot),Z=Qe*D/C*wt,ie=Ne*D/C*wt;H.projectionMatrix.makePerspective(E,G,Z,ie,wt,C),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function _e(H,X){X===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(X.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let X=H.near,re=H.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(re=m.depthFar)),y.near=p.near=v.near=X,y.far=p.far=v.far=re,(U!==y.near||B!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),U=y.near,B=y.far),y.layers.mask=H.layers.mask|6,v.layers.mask=y.layers.mask&3,p.layers.mask=y.layers.mask&5;let ue=H.parent,ce=y.cameras;_e(y,ue);for(let Ue=0;Ue<ce.length;Ue++)_e(ce[Ue],ue);ce.length===2?te(y,v,p):y.projectionMatrix.copy(v.projectionMatrix),Ae(H,y,ue)};function Ae(H,X,re){re===null?H.matrix.copy(X.matrixWorld):(H.matrix.copy(re.matrixWorld),H.matrix.invert(),H.matrix.multiply(X.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(X.projectionMatrix),H.projectionMatrixInverse.copy(X.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=qn*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(y)},this.getCameraTexture=function(H){return f[H]};let z=null;function le(H,X){if(u=X.getViewerPose(c||a),g=X,u!==null){let re=u.views;_!==null&&(e.setRenderTargetFramebuffer(M,_.framebuffer),e.setRenderTarget(M));let ue=!1;re.length!==y.cameras.length&&(y.cameras.length=0,ue=!0);for(let D=0;D<re.length;D++){let Qe=re[D],Ne=null;if(_!==null)Ne=_.getViewport(Qe);else{let Se=d.getViewSubImage(h,Qe);Ne=Se.viewport,D===0&&(e.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(M))}let De=R[D];De===void 0&&(De=new Ut,De.layers.enable(D),De.viewport=new nt,R[D]=De),De.matrix.fromArray(Qe.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Qe.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),D===0&&(y.matrix.copy(De.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ue===!0&&y.cameras.push(De)}let ce=n.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=r.getBinding();let D=d.getDepthInformation(re[0]);D&&D.isValid&&D.texture&&m.init(D,n.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=r.getBinding();for(let D=0;D<re.length;D++){let Qe=re[D].camera;if(Qe){let Ne=f[Qe];Ne||(Ne=new Fn,f[Qe]=Ne);let De=d.getCameraImage(Qe);Ne.sourceTexture=De}}}}for(let re=0;re<w.length;re++){let ue=A[re],ce=w[re];ue!==null&&ce!==void 0&&ce.update(ue,X,c||a)}z&&z(H,X),X.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:X}),g=null}let Q=new qa;Q.setAnimationLoop(le),this.setAnimationLoop=function(H){z=H},this.dispose=function(){}}};var jr=new qt,Wm=new je;function gh(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Fa(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,T,S,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),u(m,f)):f.isMeshStandardMaterial?(o(m,f),h(m,f),f.isMeshPhysicalMaterial&&_(m,f,M)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),x(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&s(m,f)):f.isPointsMaterial?l(m,f,T,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===St&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===St&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=e.get(f),S=T.envMap,M=T.envMapRotation;S&&(m.envMap.value=S,jr.copy(M),jr.x*=-1,jr.y*=-1,jr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),m.envMapRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(jr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function s(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function _(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===St&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let T=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function _h(i,e,t,r){let n={},o={},a=[],s=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let M=S.program;r.uniformBlockBinding(T,M)}function c(T,S){let M=n[T.id];M===void 0&&(g(T),M=u(T),n[T.id]=M,T.addEventListener("dispose",m));let w=S.program;r.updateUBOMapping(T,w);let A=e.render.frame;o[T.id]!==A&&(h(T),o[T.id]=A)}function u(T){let S=d();T.__bindingPointIndex=S;let M=i.createBuffer(),w=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let T=0;T<s;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(T){let S=n[T.id],M=T.uniforms,w=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,L=M.length;A<L;A++){let P=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,p=P.length;v<p;v++){let R=P[v];if(_(R,A,v,w)===!0){let y=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],B=0;for(let k=0;k<U.length;k++){let W=U[k],K=x(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,y+B,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,y,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(T,S,M,w){let A=T.value,L=S+"_"+M;if(w[L]===void 0)return typeof A=="number"||typeof A=="boolean"?w[L]=A:w[L]=A.clone(),!0;{let P=w[L];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return w[L]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(T){let S=T.uniforms,M=0,w=16;for(let L=0,P=S.length;L<P;L++){let v=Array.isArray(S[L])?S[L]:[S[L]];for(let p=0,R=v.length;p<R;p++){let y=v[p],U=Array.isArray(y.value)?y.value:[y.value];for(let B=0,k=U.length;B<k;B++){let W=U[B],K=x(W),V=M%w,ee=V%K.boundary,te=V+ee;M+=ee,te!==0&&w-te<K.storage&&(M+=w-te),y.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),y.__offset=M,M+=K.storage}}}let A=M%w;return A>0&&(M+=w-A),T.__size=M,T.__cache={},this}function x(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(n[S.id]),delete n[S.id],delete o[S.id]}function f(){for(let T in n)i.deleteBuffer(n[T]);a=[],n={},o={}}return{bind:l,update:c,dispose:f}}var Vo=class{constructor(e={}){let{canvas:t=uc(),context:r=null,depth:n=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=Et;let A=0,L=0,P=null,v=-1,p=null,R=new nt,y=new nt,U=null,B=new Te(0),k=0,W=t.width,K=t.height,V=1,ee=null,te=null,_e=new nt(0,0,W,K),Ae=new nt(0,0,W,K),z=!1,le=new gi,Q=!1,H=!1,X=new je,re=new O,ue=new nt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function _t(){return P===null?V:1}let D=r;function Qe(b,F){return t.getContext(b,F)}try{let b={alpha:!0,depth:n,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ne,!1),D===null){let F="webgl2";if(D=Qe(F,b),D===null)throw Qe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ne,De,Se,at,xe,ke,Ot,wt,C,E,G,Z,ie,j,Pe,fe,Re,we,ae,ge,Ge,Ce,pe,Xe;function I(){Ne=new Lu(D),Ne.init(),Ce=new mh(D,Ne),De=new Eu(D,Ne,e,Ce),Se=new hh(D,Ne),De.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),at=new Fu(D),xe=new rh,ke=new ph(D,Ne,Se,xe,De,Ce,at),Ot=new bu(M),wt=new Du(M),C=new Bc(D),pe=new Mu(D,C),E=new Uu(D,C,at,pe),G=new Ou(D,E,C,at),ae=new Nu(D,De,ke),fe=new Tu(xe),Z=new ih(M,Ot,wt,Ne,De,pe,fe),ie=new gh(M,xe),j=new ah,Pe=new ch(Ne),we=new vu(M,Ot,wt,Se,G,_,l),Re=new uh(M,G,De),Xe=new _h(D,at,De,Se),ge=new Su(D,Ne,at),Ge=new Iu(D,Ne,at),at.programs=Z.programs,M.capabilities=De,M.extensions=Ne,M.properties=xe,M.renderLists=j,M.shadowMap=Re,M.state=Se,M.info=at}I();let se=new Qa(M,D);this.xr=se,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(W,K,!1))},this.getSize=function(b){return b.set(W,K)},this.setSize=function(b,F,q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,K=F,t.width=Math.floor(b*V),t.height=Math.floor(F*V),q===!0&&(t.style.width=b+"px",t.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(W*V,K*V).floor()},this.setDrawingBufferSize=function(b,F,q){W=b,K=F,V=q,t.width=Math.floor(b*q),t.height=Math.floor(F*q),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(_e)},this.setViewport=function(b,F,q,Y){b.isVector4?_e.set(b.x,b.y,b.z,b.w):_e.set(b,F,q,Y),Se.viewport(R.copy(_e).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Ae)},this.setScissor=function(b,F,q,Y){b.isVector4?Ae.set(b.x,b.y,b.z,b.w):Ae.set(b,F,q,Y),Se.scissor(y.copy(Ae).multiplyScalar(V).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(b){Se.setScissorTest(z=b)},this.setOpaqueSort=function(b){ee=b},this.setTransparentSort=function(b){te=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,q=!0){let Y=0;if(b){let N=!1;if(P!==null){let oe=P.texture.format;N=oe===cn||oe===ln||oe===sn}if(N){let oe=P.texture.type,me=oe===Bt||oe===pi||oe===Zi||oe===Ji||oe===nn||oe===on,be=we.getClearColor(),Me=we.getClearAlpha(),Be=be.r,Ve=be.g,Le=be.b;me?(g[0]=Be,g[1]=Ve,g[2]=Le,g[3]=Me,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Be,x[1]=Ve,x[2]=Le,x[3]=Me,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}F&&(Y|=D.DEPTH_BUFFER_BIT),q&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),we.dispose(),j.dispose(),Pe.dispose(),xe.dispose(),Ot.dispose(),wt.dispose(),G.dispose(),pe.dispose(),Xe.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",Vi),se.removeEventListener("sessionend",ul),Lr.stop()};function de(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let b=at.autoReset,F=Re.enabled,q=Re.autoUpdate,Y=Re.needsUpdate,N=Re.type;I(),at.autoReset=b,Re.enabled=F,Re.autoUpdate=q,Re.needsUpdate=Y,Re.type=N}function ne(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $(b){let F=b.target;F.removeEventListener("dispose",$),ye(F)}function ye(b){We(b),xe.remove(b)}function We(b){let F=xe.get(b).programs;F!==void 0&&(F.forEach(function(q){Z.releaseProgram(q)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,q,Y,N,oe){F===null&&(F=ce);let me=N.isMesh&&N.matrixWorld.determinant()<0,be=Nh(b,F,q,Y,N);Se.setMaterial(Y,me);let Me=q.index,Be=1;if(Y.wireframe===!0){if(Me=E.getWireframeAttribute(q),Me===void 0)return;Be=2}let Ve=q.drawRange,Le=q.attributes.position,Ze=Ve.start*Be,lt=(Ve.start+Ve.count)*Be;oe!==null&&(Ze=Math.max(Ze,oe.start*Be),lt=Math.min(lt,(oe.start+oe.count)*Be)),Me!==null?(Ze=Math.max(Ze,0),lt=Math.min(lt,Me.count)):Le!=null&&(Ze=Math.max(Ze,0),lt=Math.min(lt,Le.count));let At=lt-Ze;if(At<0||At===1/0)return;pe.setup(N,Y,be,q,Me);let pt,dt=ge;if(Me!==null&&(pt=C.get(Me),dt=Ge,dt.setIndex(pt)),N.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*_t()),dt.setMode(D.LINES)):dt.setMode(D.TRIANGLES);else if(N.isLine){let Fe=Y.linewidth;Fe===void 0&&(Fe=1),Se.setLineWidth(Fe*_t()),N.isLineSegments?dt.setMode(D.LINES):N.isLineLoop?dt.setMode(D.LINE_LOOP):dt.setMode(D.LINE_STRIP)}else N.isPoints?dt.setMode(D.POINTS):N.isSprite&&dt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))dt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Fe=N._multiDrawStarts,xt=N._multiDrawCounts,et=N._multiDrawCount,fi=Me?C.get(Me).bytesPerElement:1,en=xe.get(Y).currentProgram.getUniforms();for(let di=0;di<et;di++)en.setValue(D,"_gl_DrawID",di),dt.render(Fe[di]/fi,xt[di])}else if(N.isInstancedMesh)dt.renderInstances(Ze,At,N.count);else if(q.isInstancedBufferGeometry){let Fe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xt=Math.min(q.instanceCount,Fe);dt.renderInstances(Ze,At,xt)}else dt.render(Ze,At)};function ht(b,F,q){b.transparent===!0&&b.side===Wt&&b.forceSinglePass===!1?(b.side=St,b.needsUpdate=!0,zo(b,F,q),b.side=hi,b.needsUpdate=!0,zo(b,F,q),b.side=Wt):zo(b,F,q)}this.compile=function(b,F,q=null){q===null&&(q=b),f=Pe.get(q),f.init(F),S.push(f),q.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),b!==q&&b.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let Y=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let oe=N.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){let be=oe[me];ht(be,q,N),Y.add(be)}else ht(oe,q,N),Y.add(oe)}),f=S.pop(),Y},this.compileAsync=function(b,F,q=null){let Y=this.compile(b,F,q);return new Promise(N=>{function oe(){if(Y.forEach(function(me){xe.get(me).currentProgram.isReady()&&Y.delete(me)}),Y.size===0){N(b);return}setTimeout(oe,10)}Ne.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let rt=null;function qi(b){rt&&rt(b)}function Vi(){Lr.stop()}function ul(){Lr.start()}let Lr=new qa;Lr.setAnimationLoop(qi),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(b){rt=b,se.setAnimationLoop(b),b===null?Lr.stop():Lr.start()},se.addEventListener("sessionstart",Vi),se.addEventListener("sessionend",ul),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,P),f=Pe.get(b,S.length),f.init(F),S.push(f),X.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),le.setFromProjectionMatrix(X,Wi,F.reversedDepth),H=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,H),m=j.get(b,T.length),m.init(),T.push(m),se.enabled===!0&&se.isPresenting===!0){let oe=M.xr.getDepthSensingMesh();oe!==null&&ss(oe,F,-1/0,M.sortObjects)}ss(b,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ee,te),Ue=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ue&&we.addToRenderList(m,b),this.info.render.frame++,Q===!0&&fe.beginShadows();let q=f.state.shadowsArray;Re.render(q,b,F),Q===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,N=m.transmissive;if(f.setupLights(),F.isArrayCamera){let oe=F.cameras;if(N.length>0)for(let me=0,be=oe.length;me<be;me++){let Me=oe[me];pl(Y,N,b,Me)}Ue&&we.render(b);for(let me=0,be=oe.length;me<be;me++){let Me=oe[me];hl(m,b,Me,Me.viewport)}}else N.length>0&&pl(Y,N,b,F),Ue&&we.render(b),hl(m,b,F);P!==null&&L===0&&(ke.updateMultisampleRenderTarget(P),ke.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(M,b,F),pe.resetDefaultState(),v=-1,p=null,S.pop(),S.length>0?(f=S[S.length-1],Q===!0&&fe.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ss(b,F,q,Y){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||le.intersectsSprite(b)){Y&&ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(X);let me=G.update(b),be=b.material;be.visible&&m.push(b,me,be,q,ue.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||le.intersectsObject(b))){let me=G.update(b),be=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ue.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ue.copy(me.boundingSphere.center)),ue.applyMatrix4(b.matrixWorld).applyMatrix4(X)),Array.isArray(be)){let Me=me.groups;for(let Be=0,Ve=Me.length;Be<Ve;Be++){let Le=Me[Be],Ze=be[Le.materialIndex];Ze&&Ze.visible&&m.push(b,me,Ze,q,ue.z,Le)}}else be.visible&&m.push(b,me,be,q,ue.z,null)}}let oe=b.children;for(let me=0,be=oe.length;me<be;me++)ss(oe[me],F,q,Y)}function hl(b,F,q,Y){let N=b.opaque,oe=b.transmissive,me=b.transparent;f.setupLightsView(q),Q===!0&&fe.setGlobalState(M.clippingPlanes,q),Y&&Se.viewport(R.copy(Y)),N.length>0&&ko(N,F,q),oe.length>0&&ko(oe,F,q),me.length>0&&ko(me,F,q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function pl(b,F,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new ni(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?zi:Bt,minFilter:Li,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let oe=f.state.transmissionRenderTarget[Y.id],me=Y.viewport||R;oe.setSize(me.z*M.transmissionResolutionScale,me.w*M.transmissionResolutionScale);let be=M.getRenderTarget(),Me=M.getActiveCubeFace(),Be=M.getActiveMipmapLevel();M.setRenderTarget(oe),M.getClearColor(B),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),Ue&&we.render(q);let Ve=M.toneMapping;M.toneMapping=Si;let Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),Q===!0&&fe.setGlobalState(M.clippingPlanes,Y),ko(b,q,Y),ke.updateMultisampleRenderTarget(oe),ke.updateRenderTargetMipmap(oe),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let lt=0,At=F.length;lt<At;lt++){let pt=F[lt],dt=pt.object,Fe=pt.geometry,xt=pt.material,et=pt.group;if(xt.side===Wt&&dt.layers.test(Y.layers)){let fi=xt.side;xt.side=St,xt.needsUpdate=!0,ml(dt,q,Y,Fe,xt,et),xt.side=fi,xt.needsUpdate=!0,Ze=!0}}Ze===!0&&(ke.updateMultisampleRenderTarget(oe),ke.updateRenderTargetMipmap(oe))}M.setRenderTarget(be,Me,Be),M.setClearColor(B,k),Le!==void 0&&(Y.viewport=Le),M.toneMapping=Ve}function ko(b,F,q){let Y=F.isScene===!0?F.overrideMaterial:null;for(let N=0,oe=b.length;N<oe;N++){let me=b[N],be=me.object,Me=me.geometry,Be=me.group,Ve=me.material;Ve.allowOverride===!0&&Y!==null&&(Ve=Y),be.layers.test(q.layers)&&ml(be,F,q,Me,Ve,Be)}}function ml(b,F,q,Y,N,oe){b.onBeforeRender(M,F,q,Y,N,oe),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(M,F,q,Y,b,oe),N.transparent===!0&&N.side===Wt&&N.forceSinglePass===!1?(N.side=St,N.needsUpdate=!0,M.renderBufferDirect(q,F,Y,N,b,oe),N.side=hi,N.needsUpdate=!0,M.renderBufferDirect(q,F,Y,N,b,oe),N.side=Wt):M.renderBufferDirect(q,F,Y,N,b,oe),b.onAfterRender(M,F,q,Y,N,oe)}function zo(b,F,q){F.isScene!==!0&&(F=ce);let Y=xe.get(b),N=f.state.lights,oe=f.state.shadowsArray,me=N.state.version,be=Z.getParameters(b,N.state,oe,F,q),Me=Z.getProgramCacheKey(be),Be=Y.programs;Y.environment=b.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(b.isMeshStandardMaterial?wt:Ot).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Be===void 0&&(b.addEventListener("dispose",$),Be=new Map,Y.programs=Be);let Ve=Be.get(Me);if(Ve!==void 0){if(Y.currentProgram===Ve&&Y.lightsStateVersion===me)return _l(b,be),Ve}else be.uniforms=Z.getUniforms(b),b.onBeforeCompile(be,M),Ve=Z.acquireProgram(be,Me),Be.set(Me,Ve),Y.uniforms=be.uniforms;let Le=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Le.clippingPlanes=fe.uniform),_l(b,be),Y.needsLights=Bh(b),Y.lightsStateVersion=me,Y.needsLights&&(Le.ambientLightColor.value=N.state.ambient,Le.lightProbe.value=N.state.probe,Le.directionalLights.value=N.state.directional,Le.directionalLightShadows.value=N.state.directionalShadow,Le.spotLights.value=N.state.spot,Le.spotLightShadows.value=N.state.spotShadow,Le.rectAreaLights.value=N.state.rectArea,Le.ltc_1.value=N.state.rectAreaLTC1,Le.ltc_2.value=N.state.rectAreaLTC2,Le.pointLights.value=N.state.point,Le.pointLightShadows.value=N.state.pointShadow,Le.hemisphereLights.value=N.state.hemi,Le.directionalShadowMap.value=N.state.directionalShadowMap,Le.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Le.spotShadowMap.value=N.state.spotShadowMap,Le.spotLightMatrix.value=N.state.spotLightMatrix,Le.spotLightMap.value=N.state.spotLightMap,Le.pointShadowMap.value=N.state.pointShadowMap,Le.pointShadowMatrix.value=N.state.pointShadowMatrix),Y.currentProgram=Ve,Y.uniformsList=null,Ve}function gl(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=yr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function _l(b,F){let q=xe.get(b);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Nh(b,F,q,Y,N){F.isScene!==!0&&(F=ce),ke.resetTextureUnits();let oe=F.fog,me=Y.isMeshStandardMaterial?F.environment:null,be=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ui,Me=(Y.isMeshStandardMaterial?wt:Ot).get(Y.envMap||me),Be=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ve=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,lt=!!q.morphAttributes.color,At=Si;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(At=M.toneMapping);let pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dt=pt!==void 0?pt.length:0,Fe=xe.get(Y),xt=f.state.lights;if(Q===!0&&(H===!0||b!==p)){let Jt=b===p&&Y.id===v;fe.setState(Y,b,Jt)}let et=!1;Y.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==xt.state.version||Fe.outputColorSpace!==be||N.isBatchedMesh&&Fe.batching===!1||!N.isBatchedMesh&&Fe.batching===!0||N.isBatchedMesh&&Fe.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Fe.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Fe.instancing===!1||!N.isInstancedMesh&&Fe.instancing===!0||N.isSkinnedMesh&&Fe.skinning===!1||!N.isSkinnedMesh&&Fe.skinning===!0||N.isInstancedMesh&&Fe.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Fe.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Fe.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Fe.instancingMorph===!1&&N.morphTexture!==null||Fe.envMap!==Me||Y.fog===!0&&Fe.fog!==oe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==fe.numPlanes||Fe.numIntersection!==fe.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==Ve||Fe.morphTargets!==Le||Fe.morphNormals!==Ze||Fe.morphColors!==lt||Fe.toneMapping!==At||Fe.morphTargetsCount!==dt)&&(et=!0):(et=!0,Fe.__version=Y.version);let fi=Fe.currentProgram;et===!0&&(fi=zo(Y,F,N));let en=!1,di=!1,Xn=!1,vt=fi.getUniforms(),xi=Fe.uniforms;if(Se.useProgram(fi.program)&&(en=!0,di=!0,Xn=!0),Y.id!==v&&(v=Y.id,di=!0),en||p!==b){Se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",b.projectionMatrix),vt.setValue(D,"viewMatrix",b.matrixWorldInverse);let ti=vt.map.cameraPosition;ti!==void 0&&ti.setValue(D,re.setFromMatrixPosition(b.matrixWorld)),De.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),p!==b&&(p=b,di=!0,Xn=!0)}if(N.isSkinnedMesh){vt.setOptional(D,N,"bindMatrix"),vt.setOptional(D,N,"bindMatrixInverse");let Jt=N.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),vt.setValue(D,"boneTexture",Jt.boneTexture,ke))}N.isBatchedMesh&&(vt.setOptional(D,N,"batchingTexture"),vt.setValue(D,"batchingTexture",N._matricesTexture,ke),vt.setOptional(D,N,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",N._indirectTexture,ke),vt.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",N._colorsTexture,ke));let vi=q.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&ae.update(N,q,fi),(di||Fe.receiveShadow!==N.receiveShadow)&&(Fe.receiveShadow=N.receiveShadow,vt.setValue(D,"receiveShadow",N.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xi.envMap.value=Me,xi.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(xi.envMapIntensity.value=F.environmentIntensity),di&&(vt.setValue(D,"toneMappingExposure",M.toneMappingExposure),Fe.needsLights&&Oh(xi,Xn),oe&&Y.fog===!0&&ie.refreshFogUniforms(xi,oe),ie.refreshMaterialUniforms(xi,Y,V,K,f.state.transmissionRenderTarget[b.id]),yr.upload(D,gl(Fe),xi,ke)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(yr.upload(D,gl(Fe),xi,ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(D,"center",N.center),vt.setValue(D,"modelViewMatrix",N.modelViewMatrix),vt.setValue(D,"normalMatrix",N.normalMatrix),vt.setValue(D,"modelMatrix",N.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Jt=Y.uniformsGroups;for(let ti=0,ls=Jt.length;ti<ls;ti++){let Ur=Jt[ti];Xe.update(Ur,fi),Xe.bind(Ur,fi)}}return fi}function Oh(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Bh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,F,q){let Y=xe.get(b);Y.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),xe.get(b.texture).__webglTexture=F,xe.get(b.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let q=xe.get(b);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let Gh=D.createFramebuffer();this.setRenderTarget=function(b,F=0,q=0){P=b,A=F,L=q;let Y=!0,N=null,oe=!1,me=!1;if(b){let Me=xe.get(b);if(Me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Me.__webglFramebuffer===void 0)ke.setupRenderTarget(b);else if(Me.__hasExternalTextures)ke.rebindTextures(b,xe.get(b.texture).__webglTexture,xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Le=b.depthTexture;if(Me.__boundDepthTexture!==Le){if(Le!==null&&xe.has(Le)&&(b.width!==Le.image.width||b.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(b)}}let Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(me=!0);let Ve=xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?N=Ve[F][q]:N=Ve[F],oe=!0):b.samples>0&&ke.useMultisampledRTT(b)===!1?N=xe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?N=Ve[q]:N=Ve,R.copy(b.viewport),y.copy(b.scissor),U=b.scissorTest}else R.copy(_e).multiplyScalar(V).floor(),y.copy(Ae).multiplyScalar(V).floor(),U=z;if(q!==0&&(N=Gh),Se.bindFramebuffer(D.FRAMEBUFFER,N)&&Y&&Se.drawBuffers(b,N),Se.viewport(R),Se.scissor(y),Se.setScissorTest(U),oe){let Me=xe.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,q)}else if(me){let Me=F;for(let Be=0;Be<b.textures.length;Be++){let Ve=xe.get(b.textures[Be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Be,Ve.__webglTexture,q,Me)}}else if(b!==null&&q!==0){let Me=xe.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,q)}v=-1},this.readRenderTargetPixels=function(b,F,q,Y,N,oe,me,be=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){Se.bindFramebuffer(D.FRAMEBUFFER,Me);try{let Be=b.textures[be],Ve=Be.format,Le=Be.type;if(!De.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-Y&&q>=0&&q<=b.height-N&&(b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+be),D.readPixels(F,q,Y,N,Ce.convert(Ve),Ce.convert(Le),oe))}finally{let Be=P!==null?xe.get(P).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(b,F,q,Y,N,oe,me,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me)if(F>=0&&F<=b.width-Y&&q>=0&&q<=b.height-N){Se.bindFramebuffer(D.FRAMEBUFFER,Me);let Be=b.textures[be],Ve=Be.format,Le=Be.type;if(!De.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,oe.byteLength,D.STREAM_READ),b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+be),D.readPixels(F,q,Y,N,Ce.convert(Ve),Ce.convert(Le),0);let lt=P!==null?xe.get(P).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,lt);let At=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await hc(D,At,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,oe),D.deleteBuffer(Ze),D.deleteSync(At),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,q=0){let Y=Math.pow(2,-q),N=Math.floor(b.image.width*Y),oe=Math.floor(b.image.height*Y),me=F!==null?F.x:0,be=F!==null?F.y:0;ke.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,me,be,N,oe),Se.unbindTexture()};let Vh=D.createFramebuffer(),Hh=D.createFramebuffer();this.copyTextureToTexture=function(b,F,q=null,Y=null,N=0,oe=null){oe===null&&(N!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=N,N=0):oe=0);let me,be,Me,Be,Ve,Le,Ze,lt,At,pt=b.isCompressedTexture?b.mipmaps[oe]:b.image;if(q!==null)me=q.max.x-q.min.x,be=q.max.y-q.min.y,Me=q.isBox3?q.max.z-q.min.z:1,Be=q.min.x,Ve=q.min.y,Le=q.isBox3?q.min.z:0;else{let vi=Math.pow(2,-N);me=Math.floor(pt.width*vi),be=Math.floor(pt.height*vi),b.isDataArrayTexture?Me=pt.depth:b.isData3DTexture?Me=Math.floor(pt.depth*vi):Me=1,Be=0,Ve=0,Le=0}Y!==null?(Ze=Y.x,lt=Y.y,At=Y.z):(Ze=0,lt=0,At=0);let dt=Ce.convert(F.format),Fe=Ce.convert(F.type),xt;F.isData3DTexture?(ke.setTexture3D(F,0),xt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ke.setTexture2DArray(F,0),xt=D.TEXTURE_2D_ARRAY):(ke.setTexture2D(F,0),xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let et=D.getParameter(D.UNPACK_ROW_LENGTH),fi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),en=D.getParameter(D.UNPACK_SKIP_PIXELS),di=D.getParameter(D.UNPACK_SKIP_ROWS),Xn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Le);let vt=b.isDataArrayTexture||b.isData3DTexture,xi=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let vi=xe.get(b),Jt=xe.get(F),ti=xe.get(vi.__renderTarget),ls=xe.get(Jt.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,ti.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,ls.__webglFramebuffer);for(let Ur=0;Ur<Me;Ur++)vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(b).__webglTexture,N,Le+Ur),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(F).__webglTexture,oe,At+Ur)),D.blitFramebuffer(Be,Ve,me,be,Ze,lt,me,be,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||b.isRenderTargetTexture||xe.has(b)){let vi=xe.get(b),Jt=xe.get(F);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Vh),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hh);for(let ti=0;ti<Me;ti++)vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vi.__webglTexture,N,Le+ti):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vi.__webglTexture,N),xi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,oe,At+ti):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,oe),N!==0?D.blitFramebuffer(Be,Ve,me,be,Ze,lt,me,be,D.COLOR_BUFFER_BIT,D.NEAREST):xi?D.copyTexSubImage3D(xt,oe,Ze,lt,At+ti,Be,Ve,me,be):D.copyTexSubImage2D(xt,oe,Ze,lt,Be,Ve,me,be);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xi?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(xt,oe,Ze,lt,At,me,be,Me,dt,Fe,pt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(xt,oe,Ze,lt,At,me,be,Me,dt,pt.data):D.texSubImage3D(xt,oe,Ze,lt,At,me,be,Me,dt,Fe,pt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,oe,Ze,lt,me,be,dt,Fe,pt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,oe,Ze,lt,pt.width,pt.height,dt,pt.data):D.texSubImage2D(D.TEXTURE_2D,oe,Ze,lt,me,be,dt,Fe,pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,et),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,en),D.pixelStorei(D.UNPACK_SKIP_ROWS,di),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xn),oe===0&&F.generateMipmaps&&D.generateMipmap(xt),Se.unbindTexture()},this.initRenderTarget=function(b){xe.get(b).__webglFramebuffer===void 0&&ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ke.setTextureCube(b,0):b.isData3DTexture?ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ke.setTexture2DArray(b,0):ke.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){A=0,L=0,P=null,Se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Rr=[["Shell","hp","hp","IBM","UniCredit","AWS",16119284,15861785],["PETRONAS","star","PETRONAS","INEOS","adidas","CrowdStrike",1251104,1119515],["Chrome","mastercard","McLaren","OKX","Dell","Google",1118742,1052950],["ORACLE","Bull","ORACLE","Ford","Mobil 1","TAG HEUER",1588664,1326016],["aramco","HONDA","aramco","Cognizant","JCB","Valvoline",27489,26453],["BWT","ALPINE","BWT","BWT","E-TECH","MSC",1856223,16751307],["HAAS","GR","TOYOTA","HAAS","GR","TOYOTA",15987699,15015466],["VISA","Bull","VISA","Cash App","Ford","HUGO",16777215,1063901],["Atlassian","W","Atlassian","Gulf","KOMATSU","DURACELL",1193392,1190293],["Revolut","rings","rings","Audi","adidas","Revolut",1579034,1250326],["TWG AI","Cadillac","CADILLAC","IFS","TWG","Tommy Hilfiger",1184534,1118741]],Ar=i=>"#"+i.toString(16).padStart(6,"0"),yt="#0b0e16",Ke="#ffffff",Bi="#ef1122",Xm="#0059c5";function Ct(i,e,t,r,n,o){i.fillStyle=e,i.fillRect(t,r,n,o)}function oi(i,e,...t){i.fillStyle=e,i.beginPath();for(let r=0;r<t.length;r+=2)i.lineTo(t[r],t[r+1]);i.closePath(),i.fill()}function zt(i,e,t,r,n,o=0){i.beginPath(),i.arc(t,r,n,0,Math.PI*2),o?(i.strokeStyle=e,i.lineWidth=o,i.stroke()):(i.fillStyle=e,i.fill())}var tl=new WeakSet;function tt(i,e,t,r,n,o,a,s=!1,l=800){i.save(),i.translate(t,r),tl.has(i)&&i.scale(-1,1),i.font=(s?"italic ":"")+l+' 100px Arial, "Liberation Sans", "DejaVu Sans", sans-serif',i.textAlign="center",i.textBaseline="alphabetic";let c=i.measureText(e),u=c.actualBoundingBoxAscent||72,d=c.actualBoundingBoxDescent||0;i.scale(n/c.width,o/(u+d)),i.fillStyle=a,i.fillText(e,0,(u-d)*.5),i.restore()}function xh(i,e,t,r,n,o,a=Ke){if(i.save(),i.translate(t,r),i.scale(n/100,o/100),e==="hp")zt(i,Ke,0,0,50),zt(i,"#0096db",0,0,48),tt(i,"hp",-1,0,74,79,Ke,!0,700);else if(e==="Shell"){zt(i,Ke,0,-5,48),zt(i,Bi,0,-5,45),zt(i,"#ffd820",0,-6,39),oi(i,Bi,-47,1,-33,44,33,44,47,1,0,-4),oi(i,"#ffd820",-39,-4,-28,36,28,36,39,-4);for(let s=-3;s<=3;s++)i.save(),i.translate(0,37),i.rotate(s*.206),oi(i,Bi,0,-73,-2,-9,2,-9),i.restore()}else if(e==="star"){zt(i,a,0,0,46,5);for(let s=0;s<3;s++)oi(i,a,0,-48,-7,2,0,8,7,2),i.rotate(Math.PI*2/3)}else if(e==="rings")for(let s=-1.5;s<=1.5;s++)zt(i,a,23*s,0,14,3.4);else if(e==="Bull"){zt(i,"#ffca0c",0,0,39);for(let s of[1.06,1])i.save(),i.scale(s,s),oi(i,s===1?Bi:"#ffda28",-47,0,-36,-9,-25,-8,-11,-21,3,-19,30,-9,44,-20,35,1,17,4,8,15,-4,11,-18,29,-10,11,-30,7,-45,11,-37,6),i.restore()}else if(e==="mastercard")zt(i,"#ed001b",-17,-5,27),zt(i,"#ff9d00",17,-5,27),i.save(),i.beginPath(),i.arc(-17,-5,27,0,7),i.clip(),zt(i,"#ff5c00",17,-5,27),i.restore(),tt(i,e,0,34,97,15,a,!1,500);else if(e==="Chrome"){let s=["#ea4235","#fbbc05","#31a853"];for(let l=0;l<3;l++)i.fillStyle=s[l],i.beginPath(),i.moveTo(-38,-9),i.arc(-38,0,11,-2.6,-.45),i.fill(),i.translate(-38,0),i.rotate(2*Math.PI/3),i.translate(38,0);zt(i,Ke,-38,0,6),zt(i,"#3685f8",-38,0,5),tt(i,e,13,0,73,56,a,!1,600)}else e==="Ford"?(i.scale(1,.53),zt(i,Ke,0,0,49),zt(i,"#09288f",0,0,45),tt(i,e,0,0,70,55,Ke,!0)):e==="GR"?(Ct(i,yt,-49,-41,98,82),oi(i,Bi,0,40,14,-40,49,-40,49,40),tt(i,"GR",0,0,83,60,Ke,!0)):e==="Gulf"?(zt(i,Ke,0,0,46),zt(i,"#ff751e",0,0,43),Ct(i,Ke,-47,-15,94,30),tt(i,"Gulf",0,0,74,26,"#102c61")):e==="Atlassian"?(oi(i,a,-50,30,-45,-21,-42,30),oi(i,a,-42,30,-46,-12,-42,-37,-35,30),tt(i,"ATLASSIAN",9,0,81,67,a)):e==="IBM"?tt(i,e,0,0,95,72,a):e==="BWT"?(i.lineWidth=1.4,tt(i,e,0,0,94,72,Ke),tt(i,e,0,0,92,66,"#044da0")):tt(i,e,0,0,94,68,a,["VISA","HAAS","W","IFS","adidas"].includes(e),["ORACLE","ALPINE","CADILLAC","PETRONAS"].includes(e)?600:900);i.restore()}var qm={pod:[1024,256],cover:[1024,384],end:[384,384],front:[512,224],nose:[256,1024],wing:[512,128],cowl:[256,256]};function es(i,e,t,r,n,o,a,s=0,l=!1){let c=e.id,u=Rr[c],d=Ar(e.color),h=Ar(u[6]),_=Ar(e.trim),g=Ar(u[7]),[x,m]=qm[t],T=[2,6,7,9].includes(c)?yt:Ke;i.save(),i.translate(r,n),i.scale(o/x,a/m),i.beginPath(),i.rect(0,0,x,m),i.clip();let S=A=>Ct(i,A,0,0,x,m),M=(A,...L)=>xh(i,A,...L),w=(A,...L)=>oi(i,A,...L);if(t==="pod"){if(S(d),c===0)w("#b10418",0,198,620,148,1024,6,1024,256,0,256),w(Bi,0,198,640,146,1024,90,1024,233,0,240),M("Shell",278,111,109,133),tt(i,"UniCredit",472,94,206,54,Ke),tt(i,"IBM",110,116,107,42,Ke);else if(c===1)S(yt),w(d,0,0,860,0,415,38,0,71),w(_,0,70,340,42,935,0,724,37,0,92),M("PETRONAS",368,127,421,71),tt(i,"adidas",93,142,94,26,Ke,!0);else if(c===2)S(yt),w(d,0,0,1e3,0,630,41,218,67,0,38),w(d,0,148,223,187,761,149,1024,0,1024,256,0,256),M("Chrome",342,117,345,88);else if(c===3)w("#101854",0,230,686,146,900,2,1024,0,1024,256,0,256),w(Ke,0,64,600,24,895,0,566,34,0,77),M("ORACLE",330,112,440,85),tt(i,"Mobil 1",309,177,139,25,Ke);else if(c===4)M("aramco",342,93,423,93),tt(i,"Cognizant",342,165,195,32,Ke);else if(c===5)w(_,0,0,725,0,587,132,412,191,0,240),M("BWT",306,101,353,159);else if(c===6)w(Bi,0,241,550,133,855,0,1024,0,1024,256,0,256),M("HAAS",313,94,382,114,Bi);else if(c===7)w(_,0,0,924,0,701,69,428,118,0,219),M("VISA",256,78,305,109),tt(i,"Cash App",437,143,167,33,yt);else if(c===8)w("#0b1645",0,0,635,0,332,200,0,236),M("Atlassian",311,100,436,84),tt(i,"KOMATSU",270,171,154,27,Ke);else if(c===9)w(yt,0,168,212,191,694,18,854,0,1024,0,1024,256,0,256),w(_,0,160,212,178,694,12,754,0,213,191,0,175),M("Revolut",295,93,323,110,yt);else{S(l?Ke:"#15161a");for(let A=0;A<9;A++)w("#707275",480+A*33,260,677+A*33,0,695+A*33,0,495+A*33,260);M("TWG AI",316,121,355,87,l?yt:Ke)}w(yt,0,232,535,186,889,84,1024,66,1024,256,0,256),w(_,0,224,548,179,916,69,995,65,535,190,0,239)}else if(t==="cover")if(S(h),c===0)w(d,0,259,320,173,740,63,1024,0,1024,384,0,384),w("#008051",0,234,363,146,660,75,391,148,0,245),M("hp",248,102,132,126),tt(i,"SCUDERIA FERRARI",522,164,212,25,Ke,!0);else if(c===1){for(let A=0;A<5;A++)for(let L=0;L<10;L++)M("star",48+83*L+A%2*35,21+50*A,31,29,"#535969");M("star",252,123,155,152),w(_,0,316,546,195,955,133,1024,135,521,212,0,341)}else c===2?(w(d,0,223,489,131,832,17,1024,0,1024,384,0,384),M("mastercard",249,93,162,153)):c===3||c===7?(c===7?w(_,0,301,670,81,1024,0,1024,384,0,384):w("#0b1f74",0,205,612,127,1024,35,1024,384,0,384),M("Bull",279,123,377,214),tt(i,"Red Bull",509,173,173,42,c===3?Ke:Bi,!0)):c===4?(M("HONDA",271,112,234,54),tt(i,"ASTON MARTIN",265,169,218,24,Ke)):c===5?(M("ALPINE",277,107,305,72),w(_,0,271,237,257,1024,0,1024,157,0,340)):c===6?(w(Bi,0,306,1024,0,1024,384,0,384),M("GR",280,109,139,128),tt(i,"TOYOTA",476,126,158,33,yt)):c===8?(w(Ke,0,175,438,182,1024,41,1024,260,33,260),M("W",257,106,175,139),tt(i,"DURACELL",286,212,237,38,yt)):c===9?(w(_,441,0,812,0,464,384,113,384),M("rings",244,119,227,222)):(S(l?Ke:yt),M("Cadillac",274,113,249,85,l?yt:Ke),w("#898989",323,274,1024,0,1024,11,330,289));else if(t==="wing"){S(g),c===0?(M("hp",56,62,94,94),tt(i,"FERRARI",240,62,245,53,Ke,!0)):c===9?M("rings",216,62,250,248,_):M(u[2],213,61,349,99),Ct(i,_,0,120,512,8),w(c===10?Ke:yt,417,0,512,0,512,128,386,128),s&&tt(i,String(s),458,65,String(s).length===1?39:79,73,c===10?yt:Ke,!0,900);let A=i.createLinearGradient(0,0,0,128);for(let[L,P]of[[0,"#fbffff70"],[.11,"#d0e1ff2a"],[.35,"#ffffff02"],[.72,"#290f270d"],[.95,"#10091d66"],[1,"#10091d05"]])A.addColorStop(L,P);Ct(i,A,0,0,512,128)}else if(t==="end"||t==="front"){let A=t==="end";S(c===1||c===2||c===9||c===10?yt:c===7?Xm:c===5?_:d);let L=A?u[3]:u[4],P=c===6?Bi:Ke,v=["GR","Gulf","Ford"].includes(L)?142:268;A?(M(L,182,127,v,v===142?146:113,P),w(_,0,200,x,243,x,277,0,218),tt(i,u[5],163,251,210,34,P)):(M(L,254,132,Math.min(v*1.26,322),85,P),w(_,0,197,512,184,512,205,0,211))}else if(t==="nose"){S(c===3?_:c===10?yt:d),c===10&&Ct(i,Ke,128,0,128,1024);for(let A=0;A<2;A++)Ct(i,c===0?Ke:_,54+A*141,0,6,1024);M(u[1],128,393,111,118,c===3?yt:T),tt(i,u[4],128,555,127,49,c===3?yt:T),tt(i,u[5],128,705,100,47,c===3?yt:T),M(u[0],128,846,85,82,c===3?yt:T)}else{S(h),c===9&&w(_,187,0,236,0,137,256,88,256),c===10&&Ct(i,Ke,128,0,128,256);let A=c===0||c===6||c===7?yt:Ke;c===0&&(Ct(i,"#059461",0,236,85,20),Ct(i,d,170,236,86,20)),tt(i,String(s),128,142,s<10?59:117,89,c===0?d:c===10?"#f92639":A,!0),tt(i,u[1]==="star"?"AMG":e.model,128,51,134,30,c===10?"#d7a849":A)}i.restore()}var vh=[194/1024,2/512,446/1024,118/512],il=[2/1024,2/512,189/1024,36/512],Mh=[643/1024,72/512,861/1024,117/512];function Ym(i,e,t){let o=193,a=()=>((o=Math.imul(1664525,o)+1013904223|0)>>>0)/4294967296,s=i.createImageData(256,120),l=s.data;for(let h=0;h<256;h++){let _=a()*15+Math.sin(h*.39)*3+Math.sin(h*.12)*3;for(let g=0;g<120;g++){let x=4*(256*g+h),m=227+_+a()*14-(a()<.018?a()*32:0);l[x]=m,l[x+1]=m,l[x+2]=m+3,l[x+3]=255}}i.putImageData(s,192,392);let c=i.createLinearGradient(0,474,0,512);for(let[h,_]of[[0,"#949ccc"],[.37,"#e6dcda"],[.39,"#1a2338"],[.55,"#191d2e"],[.64,"#687289"],[1,"#323950"]])c.addColorStop(h,_);Ct(i,c,0,474,192,38),oi(i,"#3b475d",0,479,115,490,0,494),oi(i,"#84d9ea",0,497,119,491,0,504),oi(i,"#d4d8f1",6,512,119,492,31,512),oi(i,Ar(e.color),159,512,172,493,192,486,192,512);for(let h=0;h<8;h++){let _=112-108*.72**h;Ct(i,"#fffdd5",_,476+11*(1-.77**h),5*.79**h,2),Ct(i,"#151829",_,478+11*(1-.77**h),1,10*.77**h)}let u=Ar(e.trim);Ct(i,"#10131c",640,392,224,51);for(let h=0;h<224;h+=4)for(let _=0;_<50;_+=4)Ct(i,(h+_)%8?"#161b26":"#1c222c",640+h,392+_,4,3);Ct(i,u,640,393,224,3),Ct(i,"#ffffff89",641,396,222,1),Ct(i,"#05070c",640,438,224,5);let d=e.id===0?"SCUDERIA FERRARI":e.title.toUpperCase();tt(i,d,735,417,145,20,Ke,!0),oi(i,u,819,398,860,398,860,435,809,435),tt(i,String(t),838,417,t<10?11:21,21,yt,!0)}var Sh={pod:[0,0,448,112],podR:[448,0,448,112],cover:[0,112,448,168],coverR:[448,112,448,168],nose:[896,0,128,512],end:[0,280,192,192],front:[192,280,256,112],cowl:[448,280,192,192],shoulder:[640,280,224,112]},lr=Object.fromEntries(Object.entries(Sh).map(([i,[e,t,r,n]])=>[i,[(e+2)/1024,1-(t+n-2)/512,(e+r-2)/1024,1-(t+2)/512]]));function Eh(i,e,t){Ct(i,Ke,0,0,1024,512),Ym(i,e,t);for(let[r,n]of Object.entries(Sh)){let o=r.endsWith("R");if(r==="shoulder"){let[a,s,l,c]=n;Ct(i,Ar(Rr[e.id][7]),...n);let u=Rr[e.id][3];xh(i,u,a+l/2,s+c/2,["Gulf","Ford","GR"].includes(u)?95:186,86),Ct(i,Ar(e.trim),a,s+c-10,l,10)}else o&&tl.add(i),es(i,e,r.replace(/R$/,""),...n,t,o),tl.delete(i)}}function ts(i){return[768+320*(i%4),1794+42*Math.floor(i/4),320,40]}function ai(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var Cr,is,jm=i=>new Promise((e,t)=>{let r=new Image;r.onload=()=>e(r),r.onerror=t,r.src="./assets/"+i});function Pr(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function wr(i,e=!1){let t=null;return i&&(t=new Wr(i),t.colorSpace=Et,t.wrapS=t.wrapT=Fr,t.anisotropy=4),new ar({map:t,side:Wt,vertexColors:!0,transparent:e,depthWrite:!e,alphaTest:e?.02:0,forceSinglePass:!0})}function Km(i){let e=Pr(512,512),t=ai(3962);for(let d=0;d<2;d++)for(let h=0;h<2;h++)e.drawImage(i,h*256,d*256,256,256);let r=e.getImageData(0,0,512,512),n=r.data,o=Pr(512,512),a=o.createImageData(512,512),s=a.data,l=d=>Math.exp(-d*d),c=Float32Array.from({length:512},()=>t()-.5),u=Float32Array.from({length:512},()=>t()-.5);for(let d=0;d<512;d++){let h=d*Math.PI/256,_=u[d]*.033+.007*Math.sin(h*23);for(let g=0;g<512;g++){let x=(d*512+g)*4,m=g/256-1,f=Math.abs(m),T=c[g],S=l((f-.11)/.081)*.13+.14*l(f/.33),M=t()-.5,w=n[x]*.26+n[x+1]*.53+n[x+2]*.21,A=Math.abs(m+.49-.003*Math.sin(4*h))<.003||Math.abs(m-.48)<.003,L=(w*.77+30+M*13+T*4.1)*(1-S-.23*f**6)*(A?.83:1),P=f>.73&&t()<.033?t()*22:0;n[x]=L*.93-P,n[x+1]=L*.96-P,n[x+2]=L*1.08-P,n[x+3]=255;let v=m+_+M*.013,p=.66+.22*Math.sin(19*m+4*Math.sin(2*h))+.12*Math.sin(61*m-4*Math.cos(h*3)),R=(.83+u[d]*.85+M*.61+T*.21)*(.48+.52*p),y=l((v+.69)/.045)*118+l((v+.68)/.17)*61+l((v-.39)/.12)*30+l((v+.925)/.043)*80,U=l((v-.72)/.07)*107+l((v-.72)/.23)*54+l((v+.32)/.096)*28,B=L*.81+16*p+10;s[x]=.9*B+R*(.68*y+U),s[x+1]=1.04*B+R*(.9*y+.9*U),s[x+2]=1.26*B+R*(1.18*y+.72*U),s[x+3]=255}}return e.putImageData(r,0,0),o.putImageData(a,0,0),[e.canvas,o.canvas]}function Gi(i,e,t,r=91,n=512,o=128,a="Barlow",s){let l=Pr(n,o);l.fillStyle=e,l.fillRect(0,0,n,o);let c=l.createLinearGradient(0,0,0,o);if(c.addColorStop(0,"#aacdff38"),c.addColorStop(.25,"#fff0"),c.addColorStop(.88,"#01062124"),c.addColorStop(1,"#080d216b"),l.fillStyle=c,l.fillRect(0,0,n,o),s){l.fillStyle=s,l.fillRect(0,o-7,n,5);for(let u of[1,-1]){l.save(),l.translate(u===1?0:n,0),l.scale(u,1),l.transform(1,0,-.29,1,0,0);for(let d=0;d<3;d++)l.globalAlpha=.86-d*.24,l.fillRect(n*(.03+d*.037),0,n*.023,o);l.restore()}}return l.fillStyle=t,l.textBaseline="middle",l.textAlign="center",l.font="italic 900 "+r+"px "+a+', "Liberation Sans", "DejaVu Sans", sans-serif',l.fillText(i,n/2,o*.51,n*(s?.74:.88)),l.canvas}function Zm(i){let e=ui[i.team],t=e.title.toUpperCase(),r="#"+e.color.toString(16).padStart(6,"0"),n=[2,6,7,9].includes(i.team)?"#10121c":"#ffffff",o=Dt.id==="yas"?"ETIHAD":Dt.id==="sepang"?"SEPANG":Dt.id==="monza"?"ITALIA":"SPIELBERG",a=Pr(2048,2048),s=(g,x,m)=>a.drawImage(g,x,m);s(Gi(o,"#101627","#fff6e7",83,512,128,"Barlow","#d2ad72"),0,0),s(Gi(Dt.country.toUpperCase(),"#08497e","#f8fcff",80,512,128,"Barlow","#57e2ff"),512,0),s(Gi(Dt.title.toUpperCase(),"#082532","#f4ffff",78,512,128,"Barlow","#13dfcb"),1024,0),s(Gi("APEX  20","#c30720","#fff",81,512,128,"Barlow","#ff7773"),1536,0),es(a,e,"wing",0,128,512,128,i.number),s(Gi(i.number,r,n,122,256,128,"Speed"),512,128),s(Gi("DRS","#00e6b8","#052932",94,256,128),768,128);for(let g=0;g<4;g++)s(Gi(["50","100","150","PIT"][g],"#eeeef6","#171623",94,256),1024+g*256,128);a.fillStyle="#181c2b",a.fillRect(0,256,1024,512);let l=["#eeceab","#1396bb","#26547b","#f44e39","#bbb5d6","#f4af25","#303442","#434979","#976a60","#eeeee2"];for(let g=0;g<22;g++){let x=257+g*23;a.fillStyle="#475376",a.fillRect(0,x+19,1024,4);for(let m=0;m<86;m++){let f=m*12+Cr()*3;m%22<2||Cr()<.1||(a.fillStyle=l[Math.floor(Cr()*l.length)],a.fillRect(f,x+7,10,12),a.fillStyle=Cr()>.65?"#ac745b":"#d4af97",a.fillRect(f+2,x+3,6,6),a.fillStyle="#272637",a.fillRect(f+2,x+2,6,3))}}for(let g=0;g<4;g++){let x=g*264;a.fillStyle="#343d51",a.fillRect(x,256,22,512);for(let m=264;m<760;m+=12)a.fillStyle="#8492a3",a.fillRect(x,m,22,3),a.fillStyle="#ffc976",a.fillRect(x+3,m,4,3);a.fillStyle="#121727",a.fillRect(x,516,46,39),a.fillStyle="#6ff0d4",a.fillRect(x+13,520,18,5)}let c=a.createLinearGradient(0,256,0,768);for(let[g,x]of[[0,"#090e28d9"],[.34,"#1820377c"],[.56,"#1b1f385c"],[1,"#17162a3a"]])c.addColorStop(g,x);a.fillStyle=c,a.fillRect(0,256,1024,512);for(let g=0;g<2;g++){let x=1024+512*g;a.fillStyle="#182336",a.fillRect(x,256,512,512);for(let m=258;m<758;m+=25)for(let f=x+1;f<x+506;f+=20)a.fillStyle=Cr()<(g?.68:.3)?["#ffd599","#efab71","#fff1c4","#85bedf"][Cr()*4|0]:["#3a455e","#303149","#1a2c43","#62647b"][Cr()*4|0],a.fillRect(f,m,16,16)}for(let g=0;g<2;g++){let x=256+256*g,m=1536,f=a.createLinearGradient(0,x,0,x+256);for(let[T,S]of[[0,"#111629"],[.13,"#34364b"],[.2,"#f1c291"],[.24,"#fff6db"],[.27,"#7a7475"],[.54,"#485574"],[1,"#192137"]])f.addColorStop(T,S);a.fillStyle=f,a.fillRect(m,x,512,256);for(let T=0;T<8;T++){let S=m+T*64;a.fillStyle=["#111d3677","#b2daf326","#13152938","#fff58e19"][(T+2*g)%4],a.fillRect(S,x,64,256),a.fillStyle="#10172c",a.fillRect(S,x,5,256),a.fillStyle="#cce4ff4d",a.fillRect(S+5,x,2,256),a.fillStyle="#182038",a.fillRect(S+14,x+159,34,57)}a.fillStyle="#1c2539ba",a.fillRect(m,x+167,512,89),a.fillStyle="#e2e7ecb5",a.fillRect(m,x+165,512,4),a.fillStyle="#86f0ff",a.fillRect(m,x+238,512,4)}let u=a.createLinearGradient(0,768,0,1024);u.addColorStop(0,"#17223c"),u.addColorStop(.32,"#586684"),u.addColorStop(.56,"#242839"),u.addColorStop(.84,"#171a2c"),u.addColorStop(1,"#827f8a"),a.fillStyle=u,a.fillRect(0,768,1024,256);for(let g=0;g<5;g++){let x=g*205,m=[r,"#1447cb","#11ab9e","#ff7613","#b42539"][g];a.fillStyle="#b7bcc6",a.fillRect(x,768,11,256),a.fillStyle="#101521",a.fillRect(x+11,768,194,47),a.fillStyle=m,a.fillRect(x+11,773,194,36),a.fillStyle="#f8f9ff",a.font="bold 24px Arial",a.textAlign="left",a.fillText("0"+(g+1),x+22,801);for(let f=0;f<3;f++)a.fillStyle="#ffffff",a.fillRect(x+22+f*13,819+f*13,168-f*26,5),a.fillStyle="#ffffff36",a.fillRect(x+24+f*13,815+f*13,164-f*26,13);for(let f of[x+20,x+141]){a.fillStyle="#0e1422",a.fillRect(f,883,53,116),a.fillStyle=m,a.fillRect(f+4,887,45,11),a.fillStyle="#a2d5ef",a.fillRect(f+6,907,41,23);for(let T=0;T<4;T++)a.fillStyle="#464c64",a.fillRect(f+5,947+10*T,43,3);for(let T=0;T<5;T++)a.fillStyle="#142942",a.fillRect(f+9,911+T*4,8+T%3*7,2);a.fillStyle="#239780",a.fillRect(f+31,911,14,7),a.fillStyle="#fdc45f",a.fillRect(f+31,921,14,5)}a.fillStyle="#171a2a",a.fillRect(x+73,895,68,55),a.fillStyle="#f7eece",a.fillRect(x+76,895,62,3),a.fillStyle=m,a.fillRect(x+81,908,53,32),a.fillStyle="#1a2030",a.fillRect(x+73,971,67,10);for(let f=0;f<3;f++)a.fillStyle="#0a0c19",a.fillRect(x+85,944+15*f,43,14),a.fillStyle="#61697c",a.fillRect(x+86,946+15*f,39,1);a.fillStyle="#f1f5ff87",a.fillRect(x+13,1013,185,3),a.fillStyle=m,a.fillRect(x+19,1005,178,6)}let d=a.createLinearGradient(0,768,0,1024);for(let[g,x]of[[0,"#4828be"],[.18,"#8651ff"],[.51,"#e56bfb"],[.64,"#b941ec"],[1,"#5323b0"]])d.addColorStop(g,x);a.save(),a.beginPath(),a.rect(1024,768,1024,256),a.clip(),a.fillStyle=d,a.fillRect(1024,768,1024,256),a.strokeStyle="#ffeaffbf",a.lineWidth=4,a.beginPath();for(let g=0;g<26;g++){let x=1024+g*52;a.moveTo(x,768),a.lineTo(x-160,1024),a.moveTo(x-210,768),a.lineTo(x-50,1024)}a.stroke(),a.restore(),a.clearRect(0,1024,2048,1024),a.strokeStyle="#27344973",a.beginPath(),a.lineWidth=1.7;for(let g=-512;g<1024;g+=24)a.moveTo(g,1024),a.lineTo(g+512,1536),a.moveTo(g+512,1024),a.lineTo(g,1536);a.stroke();for(let g=0;g<=1024;g+=256)a.fillStyle="#3c3a4b",a.fillRect(g,1024,8,512);for(let g=1024;g<1536;g+=128)a.fillStyle="#272939",a.fillRect(0,g,1024,4);a.clearRect(1024,1024,1024,512);function h(g,x,m){let f=a.createRadialGradient(g,x,0,g,x,252);m.forEach(([T,S])=>f.addColorStop(T,S)),a.fillStyle=f,a.fillRect(g-255,x-255,510,510)}h(1280,1280,[[0,"#080512f7"],[.59,"#0c0714dd"],[.78,"#100a1a99"],[1,"#08061100"]]),h(1792,1280,[[0,"#fff9df"],[.1,"#ffde95be"],[.34,"#ffac3926"],[1,"#ffba7300"]]);for(let g of[!1,!0]){a.save(),g?(a.translate(896,1664),a.scale(.5,.5)):a.translate(256,1792);for(let[x,m]of[[249,"#15131a"],[225,g?"#edeff2":"#eb1723"],[217,"#171720"],[165,"#494753"],[160,"#090a10"],[141,"#262530"],[125,"#18171e"],[48,"#101319"],[29,"#d5a225"],[18,"#121112"]])a.fillStyle=m,a.beginPath(),a.arc(0,0,x,0,Math.PI*2),a.fill();a.font="italic 900 40px Arial",a.textAlign="center",a.fillStyle=g?"#eeeeee":"#fd443a";for(let x=0;x<2;x++){a.save(),a.rotate(-.36);for(let m of"P ZERO")a.fillText(m,0,-173),a.rotate(.15);a.restore(),a.rotate(Math.PI)}a.restore()}s(Gi(i.name,"#202534",e.light,99,256,132,"Speed"),512,1536),s(Gi(i.number,r,n,201,256,252,"Speed"),512,1668),s(Gi((e.id===0?"SCUDERIA ":"")+t+"   /   "+i.name,r,n,85,1024,128,"Barlow",e.light),1024,1536),Wo.forEach((g,x)=>es(a,ui[g.team],"wing",...ts(x),g.number)),s(Gi("PIT LANE   /   80","#151927","#fff",94,1024),1024,1664);let _=ai(288);for(let g=512;g<766;g++){let x=(.22+_()*.36)*Math.sin((g-512)*Math.PI/254)**.45;a.fillStyle="rgba(8,9,14,"+x+")",a.fillRect(g,1921+_()*21,1,85+_()*22)}return a.canvas}function Jm(){let i=Pr(256,128),e=i.createLinearGradient(0,0,0,128);for(let[r,n]of[[0,"#869bc1"],[.38,"#d5e3fc"],[.5,"#c4c2ce"],[.51,"#303444"],[1,"#191b21"]])e.addColorStop(r,n);i.fillStyle=e,i.fillRect(0,0,256,128);for(let r=0;r<256;r+=24)i.fillStyle="#ffffff",i.fillRect(r,25,16,10),i.fillStyle="#f7ebd1",i.fillRect(r+7,56,4,5);let t=new Wr(i.canvas);return t.colorSpace=Et,t.mapping=Ir,new Fo({metalness:.48,roughness:.26,vertexColors:!0,envMap:t,envMapIntensity:1.05,side:Wt})}async function Th(i,e=!1){is||(is=Promise.all(["clean.webp","carbon.webp","track.webp","sky.webp"].map(jm)).catch(f=>{throw is=null,f}));let[t,r,n,o]=await is;Cr=ai(286);let a=e?1536:1024,s=Zm(i),l=Pr(a,a);l.drawImage(s,0,0,a,a),s.width=s.height=1;let c=wr(l.canvas),u=c.clone();u.transparent=!0,u.depthWrite=!1,u.alphaTest=.02,u.map=c.map;let d=Pr(512,512);d.drawImage(r,0,0,512,512);let[h,_]=Km(t),g=Pr(1024,512);Eh(g,ui[i.team],i.number);let x=e?Jm():wr();x.map=new Wr(g.canvas),x.map.colorSpace=Et,x.map.anisotropy=4;let m=wr();return m.map=x.map,{plain:wr(),trim:m,skin:x,road:wr(h),wet:wr(_),carbon:wr(d.canvas),track:wr(n),decal:c,alpha:u,sky:o,paint:e?x:null}}function Pt(i,e,t,r){return[(i+2)/2048,1-(e+r-2)/2048,(i+t-2)/2048,1-(e+2)/2048]}var it={rubber:Pt(512,1921,256,126),ads:[0,1,2,3].map(i=>Pt(512*i,0,512,128)),wing:Pt(0,128,512,128),num:Pt(512,128,256,128),drs:Pt(768,128,256,128),dist:[0,1,2,3].map(i=>Pt(1024+256*i,128,256,128)),crowd:Pt(0,256,1024,512),glass:Pt(1024,256,512,512),hotel:Pt(1536,256,512,512),garage:Pt(0,768,1024,256),shell:Pt(1024,768,1024,256),fence:Pt(0,1024,1024,512),shadow:Pt(1024,1024,512,512),glow:Pt(1536,1024,512,512),wheel:Pt(0,1536,512,512),hardWheel:Pt(768,1536,256,256),shield:Pt(512,1536,256,384),team:Pt(1024,1536,1024,128),pit:Pt(1024,1664,1024,128)};function $m(i){let e=document.createElement("canvas");e.width=160,e.height=112;let t=e.getContext("2d"),r=t.createImageData(160,112);for(let n=0;n<112;n++)for(let o=0;o<160;o++){let a=n/111,s=(o-80)/(19+a*59),l=(n*160+o)*4,c=Math.exp(-2*s*s)*(1-a)**1.5*Math.min(1,a*16),u=.46+.36*i()+.12*Math.sin(o*.16-n*.021)+.1*Math.cos(o*.48-n*.32);r.data[l]=191,r.data[l+1]=219,r.data[l+2]=246,r.data[l+3]=c*u*121}t.putImageData(r,0,0),t.beginPath();for(let n=0;n<365;n++){let o=i()*.85,a=i()+i()-1,s=80+a*(26+o*68),l=3+o*112;t.moveTo(s,l),t.lineTo(s+a*7,l+1+i()*7)}return t.strokeStyle="#e8f5ff38",t.lineWidth=.83,t.stroke(),e}var rs=class{constructor(){let e=this.rand=ai(896);this.plume=$m(e),this.drops=Array.from({length:220},()=>({x:e(),y:e(),d:e()})),this.proj=new O,this.anchor={}}draw(e,t,r){let n=e.fx,o=n.canvas.width,a=n.canvas.height,s=e.renderer.quality,l=Je(t.p.v/300,0,1),c=s.effects,u=this.rand,d=this.proj,h=e.camera,_=Je(r,0,.06),g=a*.34;n.strokeStyle=t.night?"#d0e2ff65":"#e0f3ff87",n.lineWidth=Math.max(.8,Math.min(1.32,a/550)),n.beginPath();let x=Math.min(this.drops.length,Math.sqrt(o*a)*.24)*c;for(let T=0;T<x;T++){let S=this.drops[T],M=(.55+S.d)*(.5+l*2.84),w=S.x*o,A=S.y*a,L=(w-.5*o)*l*M-t.steer*l*o*.18,P=a*(.48+S.d*.77)+(A-g)*l*M,v=.012+S.d*.012;n.moveTo(w,A),n.lineTo(w+L*v,A+P*v),S.x+=L*_/o,S.y+=P*_/a,(S.y>1||S.x<0||S.x>1||S.y<-.04)&&(S.x=u(),S.y=u()*.32-.038,S.d=u())}if(n.stroke(),t.p.v<30)return;let m=a*.5*h.projectionMatrix.elements[5],f=Je((t.p.v-30)/152,0,1);for(let T of t.cars){if(T===t.p||T.v<38||!e.field[T.id].mark.visible)continue;let S=ii(T.s-t.p.s);if(S<3.6||S>46)continue;let M=ve(T.s-1.85,T.x,this.anchor);if(d.set(M.x,M.y+.13,M.z).applyMatrix4(h.matrixWorldInverse),d.z>=-1.48)continue;let w=m/-d.z,A=o*.5+d.x*w,L=a*.5-d.y*w;if(!(A<-w*2||A>o+w*2)){n.globalAlpha=f*Je((T.v-36)/105,0,1)*.82;for(let P=0;P<Math.ceil(6*c);P++){let v=P%2?1:-1,p=(t.time*2.7+P*.19+T.id*.21)%1,R=w*(1.05+1.58*p);n.drawImage(e.mist,A+v*w*(.81+p*.46)-R*.5,L+w*p*.32-R*.54,R,R*.76)}}}if(!t.spin&&!t.pit){let T=e.player,S=Math.sin(t.time*37);for(let M=-1;M<=1;M+=2){if(d.set(M*(e.onCar?.97:.92),e.onCar?.44:.085,e.onCar?-1.48:1.86).applyMatrix4(T.matrixWorld).applyMatrix4(h.matrixWorldInverse),d.z>=-.25)continue;let w=m/-d.z,A=o*.5+d.x*w,L=a*.5-d.y*w,P=w*(e.onCar?.9:1.68)*(1+M*S*.038);n.globalAlpha=f*(e.onCar?.48:.95),n.drawImage(this.plume,A-P*.5+M*P*.1,L-P*.08,P,P*(e.onCar?.74:1.12)),s.level>0&&(n.globalAlpha=f*(e.onCar?.1:.31),n.drawImage(this.plume,A-P*.39+M*P*.052,L-P*.02,P*.78,P*1.3))}}n.globalAlpha=1}};var Ie=16777215,Qm=[0,0,1,1],e0=Array.from({length:256},(i,e)=>new Te().setRGB(e/255,0,0,Et).r);function Ye(i,e){return Math.min(255,(i>>16)*e|0)<<16|Math.min(255,(i>>8&255)*e|0)<<8|Math.min(255,(i&255)*e|0)}var ot=(i,e,t,r)=>[i[0]+e,i[1]+t,i[2]+r],ft=class{constructor(e=Qm){this.data=[],this.idx=[],this.uv=e}v(e,t,r=this.uv[0],n=this.uv[1]){let o=this.data.length/8;return this.data.push(...e,t>>16,t>>8&255,t&255,r,n),o}quad(e,t,r,n,o,a=this.uv){let s=Array.isArray(o),[l,c,u,d]=a,h=this.v(e,s?o[0]:o,l,c);this.v(t,s?o[1]:o,u,c),this.v(r,s?o[2]:o,u,d),this.v(n,s?o[3]:o,l,d),this.idx.push(h,h+1,h+2,h,h+2,h+3)}tri(e,t,r,n){let o=this.v(e,n);this.v(t,n),this.v(r,n),this.idx.push(o,o+1,o+2)}box(e,t,r,n,o,a,s){let l=n*.5,c=a*.5,u=o*.5,d=[e-l,t-u,r+c],h=[e+l,t-u,r+c],_=[e+l,t-u,r-c],g=[e-l,t-u,r-c],x=ot(d,0,o,0),m=ot(h,0,o,0),f=ot(_,0,o,0),T=ot(g,0,o,0);this.quad(d,h,m,x,Ye(s,.88)),this.quad(_,g,T,f,Ye(s,.76)),this.quad(h,_,f,m,Ye(s,.68)),this.quad(g,d,x,T,Ye(s,.93)),this.quad(x,m,f,T,Ye(s,1.16)),this.quad(d,h,_,g,Ye(s,.45))}rod(e,t,r,n,o=5,a=r){let s=new O(...t).sub(new O(...e)).normalize(),l=new O(Math.abs(s.y)>.96?1:0,Math.abs(s.y)>.96?0:1,0).cross(s).normalize(),c=s.clone().cross(l),u=this.data.length/8;for(let d=0;d<o;d++){let h=d/o*2*Math.PI,_=l.clone().multiplyScalar(Math.cos(h)).addScaledVector(c,Math.sin(h)),g=Ye(n,.89+.28*_.y-.16*_.x),x=this.v(ot(e,_.x*r,_.y*r,_.z*r),g);this.v(ot(t,_.x*a,_.y*a,_.z*a),g);let m=d===o-1?u:x+2;this.idx.push(x,m,m+1,x,m+1,x+1)}}mesh(e){if(!this.data.length)return null;let t=this.data.length/8,r=new Float32Array(t*3),n=new Float32Array(t*3),o=new Float32Array(t*2);for(let s=0;s<t;s++){let l=s*8;for(let c=0;c<3;c++)r[s*3+c]=this.data[l+c],n[s*3+c]=e0[this.data[l+c+3]];o[s*2]=this.data[l+6],o[s*2+1]=this.data[l+7]}let a=new kt;return a.setAttribute("position",new bt(r,3)),a.setAttribute("color",new bt(n,3)),a.setAttribute("uv",new bt(o,2)),a.setIndex(this.idx),a.computeBoundingSphere(),a.userData.source=Float32Array.from(this.data),new gt(a,e)}};function Zr(i,e){let t=new Kt;for(let r in e){let n=i[r],o=e[r].mesh(n);o&&(o.renderOrder=n.transparent?2:0,t.add(o))}return t}function rl(i,e,t){let r=i.geometry,n=new kr(r,e,t);return n.instanceMatrix.setUsage(ur),n.frustumCulled=!1,n}var t0=[.75,.11,.75,.11],Xi=790555,Ho=2567483;function bh(i,e){let t=ui[e.team],r=t.color,n=t.trim,o=new ft(t0),a=[[-2.9,.17,.122],[-2.65,.29,.149],[-2.32,.401,.177],[-1.67,.529,.218],[-1.14,.61,.252],[-.86,.67,.281],[-.58,.666,.322]],s,[l,c,u,d]=lr.nose;for(let[T,S,M]of a){let w=o.data.length/8;for(let[A,L,P]of[[-1,-.19,3748674],[-.95,-.052,9800601],[-.82,-.012,14081520],[-.64,0,Ie],[.63,0,16645631],[.82,-.012,12960475],[.95,-.052,7892612],[1,-.19,3682373]])o.v([M*A,S+L,T],P,l+(u-l)*(.5+.5*A),d+(c-d)*(T+2.9)/2.32);if(s!=null)for(let A=0;A<7;A++)o.idx.push(s+A,w+A,w+A+1,s+A,w+A+1,s+A+1);s=w}for(let T of[-1,1]){let S=v=>T*v;for(let[v,p,R]of[[-2.11,.353,.46],[-1.28,.507,.455],[-1.14,.334,.295],[-1.93,.357,.354]]){let y=[S(.152),p,v],U=[S(.896),R,-1.78];o.rod(y,U,.024,Ho,6),o.rod([y[0],p+.021,v],[U[0],R+.021,-1.78],.0045,8885161,3)}o.rod([S(.145),.503,-1.51],[S(.822),.254,-1.77],.026,Xi,6),o.rod([S(.229),.422,-1.33],[S(.729),.42,-1.77],.015,6448249,5);for(let v=0;v<4;v++){let p=-2.89+v*.127,R=.09+.051*v;o.quad([S(.11),R,p],[S(1.113),R+.065,p+.12],[S(1.11),R+.108,p+.259],[S(.116),R+.05,p+.121],v===3||v===0?r:Ho)}o.box(S(1.093),.214,-2.45,.028,.25,.55,r),o.box(S(1.092),.334,-2.46,.037,.017,.54,n),o.quad([S(.238),.59,-1.21],[S(.357),.652,-.32],[S(.62),.531,.1],[S(.417),.509,-.55],[r,Ye(r,.81),Xi,Ye(r,.61)]),o.quad([S(.242),.615,-1.08],[S(.301),.663,-.63],[S(.42),.581,-.47],[S(.302),.574,-.8],r),o.quad([S(.277),.62,-.78],[S(.427),.574,-.55],[S(.84),.538,-.19],[S(.783),.568,-.58],[r,Ye(r,.67),Ye(r,.9),r]),o.quad([S(.427),.574,-.55],[S(.84),.538,-.19],[S(.762),.43,.31],[S(.303),.5,.21],Ye(r,.61)),o.rod([S(.276),.64,-.835],[S(.565),.68,-.775],.015,Xi),o.rod([S(.388),.57,-.619],[S(.555),.696,-.795],.011,Ho),o.box(S(.589),.735,-.799,.224,.109,.124,r),o.box(S(.588),.742,-.73,.222,.09,.023,Xi),o.quad([S(.462),.786,-.862],[S(.709),.786,-.862],[S(.689),.818,-.723],[S(.478),.818,-.723],[Ye(r,.65),r,Ye(r,1.2),r]),o.rod([S(.478),.818,-.723],[S(.689),.818,-.723],.004,n,4);let M=(v,p)=>[S(v),p,-.715+.04*(v-.49)],[w,A,L,P]=il;o.quad(M(.49,.707),M(.687,.707),M(.687,.777),M(.49,.777),Ie,T<0?il:[L,A,w,P]),o.rod([S(.307),.649,-.598],[S(.366),.687,-.066],.08,Ho,8),o.rod([S(.309),.663,-.598],[S(.34),.697,-.041],.066,r,9),o.rod([S(.286),.717,-.63],[S(.336),.76,-.051],.007,n,5)}o.rod([0,.564,-1.04],[0,.849,-.907],.036,Xi,8,.025),o.rod([0,.63,-1.019],[0,.852,-.929],.009,8028308,5);let h=(T,S,M)=>[Math.sin(T)*(.371+M),.844+S-.037*(1-Math.cos(T))**2,-.487-Math.cos(T)*(.415+M)],_=[[-.046,-.002,592657],[-.027,.038,Xi],[.01,.046,5133410],[.033,.03,7304323],[.043,.013,3356740],[.038,-.026,2830140],[.026,-.05,1513506],[.002,-.046,1052953],[-.039,-.02,Xi]],[g,x,m,f]=Mh;for(let T=0;T<=40;T++){let S=(T-20)*.105;for(let M=0;M<_.length;M++){let[w,A,L]=_[M],P=o.v(h(S,w,A),L);if(T&&M){if(T>14&&T<=26&&M>=5&&M<=7)continue;let v=P-_.length;o.idx.push(v-1,P-1,P,v-1,P,v)}}}for(let T=1;T<=40;T++){let S=(T-20)*.105,M=S-.105;if(o.quad(h(M,.035,.029),h(S,.035,.029),h(S,.042,.019),h(M,.042,.019),n),T>14&&T<=26){let w=g+(m-g)*(T-15)/12,A=w+(m-g)/12;o.quad(h(M,.002,-.046),h(S,.002,-.046),h(S,.043,.013),h(M,.043,.013),Ie,[w,x,A,f])}}o.box(0,.54,-.404,.505,.132,.634,Xi),o.box(0,.702,-.678,.407,.181,.09,592657),o.box(0,.709,-.624,.244,.129,.034,2370101),o.box(0,.716,-.602,.233,.118,.017,Xi),o.quad([-.058,.665,-.592],[.058,.665,-.592],[.058,.766,-.592],[-.058,.766,-.592],Ie,lr.cowl),o.box(0,.787,-.621,.237,.014,.008,Xi);for(let T of[-1,1]){o.rod([T*.188,.627,-.59],[T*.188,.765,-.66],.04,Ho,7);for(let S=0;S<3;S++)o.rod([T*.15,.738-.032*S,-.614],[T*.15,.738-.032*S,-.595],.012,[n,15216960,6465517][S],6)}return o.mesh(i.trim)}function i0(i,e){let t=i.p;for(let r of e)r.distance=52,r.car=null;for(let r of i.cars){if(r===t||r.finish||!!i.pit!=!!r.pit)continue;let n=ii(t.s-r.s),o=r.x-t.x;if(n<1.2||n>=52||Math.abs(o)>n*.71+3.4)continue;let a=e[o<0?0:1];n>=a.distance||(a.distance=n,a.car=r,a.offset=Math.abs(o))}}var ns=class{slots=[{},{}];point=new O;draw(e,t){let r=e.fx,n=r.canvas.width,o=r.canvas.height,a=(d,h,_)=>this.point.set(d,h,_).applyMatrix4(e.player.matrixWorld).project(e.camera);i0(t,this.slots);for(let d=0;d<2;d++){let{car:h,distance:_,offset:g}=this.slots[d];if(!h)continue;let x=d===0?-1:1,m=a(.588*x,.74,-.711),f=(m.x+1)*n*.5,T=(1-m.y)*o*.5,S=a(.683*x,.776,-.708),M=Math.abs((S.x+1)*n-2*f),w=Math.abs((1-S.y)*o-2*T);if(f+M*.5<0||f-M*.5>n||w<4)continue;let A=f+x*M*Je(g/Math.max(_,5)-.19,-.24,.32),L=M*Je(5.9/(_+3),.13,.58),P=T+w*.02-L*.15;r.save(),r.beginPath(),r.rect(f-M*.5,T-w*.45,M,w*.91),r.clip(),r.translate(A,P),r.scale(L,L),r.fillStyle="#0b0e16",r.fillRect(-.48,.085,.18,.254),r.fillRect(.3,.085,.18,.254),r.fillRect(-.31,.119,.62,.17),r.fillRect(-.5,.315,1,.062),r.fillStyle=ui[h.team].light,r.fillRect(-.29,0,.58,.065),r.fillRect(-.068,.03,.136,.293),r.fillRect(-.5,.27,1,.052),r.fillStyle="#fff6db",r.fillRect(-.035,.074,.07,.09),r.restore()}let s=a(0,.788,-.616),l=(s.x+1)*n*.5,c=(1-s.y)*o*.5,u=Math.abs((a(.108,.788,-.616).x+1)*n*.5-l)/7.5;for(let d=0;d<e.shiftLights;d++)r.fillStyle=d<6?"#49ffbb":d<11?"#ff3053":"#9adcff",r.fillRect(l+(d-7.9)*u,c-u*.21,u*.73,u*.48)}};var r0=Float32Array.from({length:4096},(i,e)=>{let t=e/4095;return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}),os=class{constructor(e){this.canvas=e,this.vp=new je,this.frustum=new gi,this.mx=new je,this.meshes=new Map,this.maps=new Map,this.center=new O,this.drawList=[],this.scale=1,this.quality=new cc}async init(){let e;try{e=this.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}if(e)this.gpu=new Vo({canvas:this.canvas,context:e,alpha:!0,antialias:!0}),this.gpu.setClearColor(0,0);else{this.ctx=this.canvas.getContext("2d",{desynchronized:!0}),this.scale=.83,this.quality.level=1;let t=await(await fetch("./lib/raster.wasm")).arrayBuffer(),{instance:r}=await WebAssembly.instantiate(t,{env:{abort(){throw Error("Renderer error")}}});this.cpu=r.exports,this.heap=this.cpu.base()+128,this.base=this.alloc(96e4*8),this.tmp=this.alloc(18e3*80+256),this.mat=this.alloc(64),this.checkpoint=this.heap}this.resize(),document.body.classList.toggle("economy",this.quality.level<2)}clearScene(){this.meshes.clear(),this.maps.clear(),this.drawList.length=0,this.cpu&&(this.heap=this.checkpoint),this.gpu?.renderLists.dispose()}alloc(e){let t=this.heap;return this.heap+=Math.ceil(e/8)*8,this.heap>this.cpu.memory.buffer.byteLength&&this.cpu.memory.grow(Math.max(64,Math.ceil((this.heap-this.cpu.memory.buffer.byteLength)/65536))),t}resize(){let e=Math.min(devicePixelRatio,this.cpu?1.25:this.quality.density,Math.sqrt((this.cpu?65e4:192e4)/innerWidth/innerHeight))*this.scale;this.ratio=e;let t=Math.round(innerWidth*e),r=Math.round(innerHeight*e);this.gpu?this.gpu.setSize(t,r,!1):(this.canvas.width=t,this.canvas.height=r),this.image=null,this.slow=0,this.fast=0}adapt(e){this.quality.update(e)&&(this.cpu&&(this.scale=[.65,.83,.91,1][this.quality.level]),document.body.classList.toggle("economy",this.quality.level<2),this.resize())}upload(e){let t=e.geometry,r=e.material.map,n=t.id*1e4+e.material.id,o=this.meshes.get(n);if(o){if(t.userData.revision){if(t.userData.revision!==o.revision){o.count=t.userData.activeCount??o.count;let _=t.userData.source,g=Math.min(t.index.count,t.drawRange.count);new Float32Array(this.cpu.memory.buffer,o.v,o.count*8).set(_.subarray(0,o.count*8)),new Uint32Array(this.cpu.memory.buffer,o.i,g).set(t.index.array.subarray(0,g)),o.revision=t.userData.revision,o.n=Math.min(t.index.count,t.drawRange.count)}return o}let h=t.attributes.color;if(o.version!==h.version){let _=new Float32Array(this.cpu.memory.buffer,o.v,o.count*8),g=t.userData.glints;for(let x=0;x<(g?g.length/3:o.count);x++){let m=g?g[x*3]:x;for(let f=0;f<3;f++)_[m*8+3+f]=Math.round(r0[Je(h.array[m*3+f]*4095|0,0,4095)]*255)}o.version=h.version}return o}let a=null;if(r&&(a=this.maps.get(r.id),!a)){let h=r.image,_=document.createElement("canvas"),g=_.width=h.width,x=_.height=h.height;if(g&g-1||x&x-1)throw Error("WASM texture must be a power of two");let m=_.getContext("2d");m.drawImage(h,0,0);let f=this.alloc(g*x*4);new Uint8Array(this.cpu.memory.buffer,f,g*x*4).set(m.getImageData(0,0,g,x).data),a={addr:f,w:g,h:x},this.maps.set(r.id,a)}let s=t.userData.source,l=s.length/8,c=t.index.array,u=this.alloc(s.byteLength),d=this.alloc(c.length*4);return new Float32Array(this.cpu.memory.buffer,u,s.length).set(s),new Uint32Array(this.cpu.memory.buffer,d,c.length).set(c),o={v:u,count:t.userData.activeCount??l,i:d,revision:t.userData.revision,n:Math.min(c.length,t.drawRange.count),tex:a,map:r?.id,version:0},this.meshes.set(n,o),t.attributes.color.version?this.upload(e):o}render(e,t){if(this.gpu){this.gpu.render(e,t),this.calls=this.gpu.info.render.calls,this.tris=this.gpu.info.render.triangles;return}let r=this.cpu,n=this.canvas.width,o=this.canvas.height;e.updateMatrixWorld(),t.updateMatrixWorld(),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.vp),this.drawList.length=0,e.traverseVisible(a=>{!a.isMesh||a.frustumCulled&&!this.frustum.intersectsObject(a)||(a.userData.depth=this.center.copy(a.geometry.boundingSphere.center).applyMatrix4(a.matrixWorld).distanceToSquared(t.position),this.drawList.push(a))}),this.drawList.sort((a,s)=>a.renderOrder-s.renderOrder||a.userData.depth-s.userData.depth),r.start(n,o,e.fog.color.getHex(),e.fog.far,this.base),this.tris=0,this.calls=this.drawList.length;for(let a of this.drawList){let{v:s,count:l,i:c,n:u,tex:d}=this.upload(a);this.tris+=u/3,this.mx.multiplyMatrices(this.vp,a.matrixWorld),new Float32Array(r.memory.buffer,this.mat,16).set(this.mx.elements),r.draw(this.mat,s,l,c,u,this.tmp,d?.addr||0,d?.w||1,d?.h||1)}(!this.image||!this.image.data.byteLength)&&(this.image=new ImageData(new Uint8ClampedArray(r.memory.buffer,this.base,n*o*4),n,o)),this.ctx.putImageData(this.image,0,0)}};function ol(i){return{data:Float32Array.from(i.data),index:Uint16Array.from(i.idx)}}var nl=Float32Array.from({length:256},(i,e)=>new Te(e<<16).r);function yh(i,e,t,r){let n=Math.max(1,...i.map(h=>h[e].data.length/8)),o=Math.max(3,...i.map(h=>h[e].index.length)),a=new kt,s=(h,_)=>new bt(h,_).setUsage(ur),l=s(new Float32Array(n*3),3),c=s(new Float32Array(n*3),3),u=s(new Float32Array(n*2),2);a.setAttribute("position",l),a.setAttribute("color",c),a.setAttribute("uv",u),a.setIndex(s(new Uint16Array(o),1)),r&&(a.userData.source=new Float32Array(n*8)),a.boundingSphere=new Xt(new O,105);let d=new gt(a,t);return d.renderOrder=t.transparent?2:0,{mesh:d,assign(h){let{data:_,index:g}=h[e],x=_.length/8;if(r)a.userData.source.set(_),a.userData.activeCount=x,a.userData.revision=(a.userData.revision||0)+1;else{for(let f=0;f<x;f++){let T=f*8;l.setXYZ(f,_[T],_[T+1],_[T+2]),c.setXYZ(f,nl[_[T+3]],nl[_[T+4]],nl[_[T+5]]),u.setXY(f,_[T+6],_[T+7])}l.needsUpdate=c.needsUpdate=u.needsUpdate=!0}a.index.array.set(g),a.index.needsUpdate=!0,a.setDrawRange(0,g.length);let m=h.p;a.boundingSphere.center.set(m.x,m.y,m.z)}}}function Ah(i,e,t,r){let n=Array.from({length:10},()=>{let a=yh(t,"foliage",e.plain,r),s=yh(t,"fences",e.alpha,r);return i.add(a.mesh,s.mesh),{opaque:a,alpha:s,page:null}}),o=0;return function(s,l,c){let u=Math.max(c.near+115,Math.abs(l)/3.6*3+170);for(let h of n){let _=h.page;if(_){let g=ii(_.s-s);(g<-160||g>u+96)&&(_.slot=null,h.page=null,h.opaque.mesh.visible=h.alpha.mesh.visible=!1)}}let d=0;for(let h of t){let _=ii(h.s-s);if(!(_<-160||_>u+96)){if(!h.slot&&_<=u){let g;for(let x=0;x<n.length;x++){let m=n[o];if(o=(o+1)%n.length,!m.page){g=m;break}}if(!g)continue;h.slot=g,g.page=h,g.opaque.assign(h),g.alpha.assign(h)}if(h.slot){let g=_>-75&&_<c.near+48;h.slot.opaque.mesh.visible=g&&h.foliage.index.length>0,h.slot.alpha.mesh.visible=g&&h.fences.index.length>0,g&&d++}}}return d}}var cr=Math.PI,Jr=4473431,ll=12300986,as=1645618,Rt,Dr,$r=16774100,J=(i,e,t,r=0)=>[i.x-e*i.fz+r*i.fx,i.y+t-e*(i.bank||0),i.z+e*i.fx+r*i.fz],ut=(i,e,t,r,n,o,a,s)=>i.quad(J(e,r,o),J(e,n,o),J(t,n,o),J(t,r,o),a,s);function li(i,e,t,r,n,o,a,s,l=0){i.quad(J(e,t-r/2,n,l),J(e,t+r/2,n,l),J(e,t+r/2,n+o,l),J(e,t-r/2,n+o,l),a,s)}function si(i,e,t,r,n,o,a,s){r>0&&([e,t]=[t,e]),i.quad(J(e,r,n),J(t,r,n),J(t,r,n+o),J(e,r,n+o),a,s)}function n0(){let i=new Map,e=40;function t(r,n){let o=Math.floor(r.x/e)*1e3+Math.floor(r.z/e);i.has(o)||i.set(o,[]),i.get(o).push({x:r.x,z:r.z,r:n})}for(let r=0;r<mt;r+=2)t(ve(r),12.25),(r>hr-23||r<224)&&t(ve(r,15.5),6.3);return([r,n,o],a=0)=>{let s=a+13;for(let l=Math.floor((r-s)/e);l<=Math.floor((r+s)/e);l++)for(let c=Math.floor((o-s)/e);c<=Math.floor((o+s)/e);c++){let u=i.get(l*1e3+c);if(u){for(let d of u)if((d.x-r)**2+(d.z-o)**2<(d.r+a)**2)return!1}}return!0}}function al(i,e,t,r,n){let o=J(e,t,-1),a=J(e,t,r);i.rod(o,a,.21,5259317,4,.13);let s=n?[2113598,2773320,3498327]:[2706486,4420168,6656082],l=r*(n?.24:.35);if(n)for(let c=0;c<3;c++)i.rod(J(e,t,r*(.22+c*.21)),J(e,t,r*(.66+c*.22)),l*(1-.18*c),s[c],6,.065);else{i.rod(J(e,t,r*.36),J(e,t,r*.75),l*.39,s[0],6,l),i.rod(J(e,t,r*.75),a,l,s[1],6,l*.53),i.rod(a,J(e,t,r*1.1),l*.53,s[2],6,.02);for(let c of[-1,1]){let u=J(e,t+l*c*.64,r*.73);i.rod(J(e,t,r*.45),u,l*.39,s[0],5,l*.59),i.rod(u,J(e,t+l*c*.59,r*(.89+.08*c)),l*.59,s[1],5,l*.09)}}}function Rh(i,e,t,r){let n=J(e,t,-1),o=J(e,t+1,r);i.rod(n,o,.225,6897972,5,.145);for(let a=0;a<11;a++){let s=2.4+Rt()*1.85,l=a*cr*2/11,c=Math.sin(l),u=Math.cos(l),d=.55,h=ot(o,c*s,Rt()*2.7-1.8,u*s),_=ot(o,c*s*.51-d*u,1.2+Rt()*.45,u*s*.51+d*c),g=ot(_,d*u*2,-.17,-d*c*2),x=ot(_,d*u,.19,-d*c),m=[1523520,3498314,2110777,4285002,2242355][a%5];i.tri(o,_,x,m),i.tri(x,_,h,Ye(m,.84)),i.tri(o,x,g,Ye(m,1.2)),i.tri(g,x,h,m)}}function wh(i,e,t,r){let n=Math.sign(r);i.rod(J(t,r,0),J(t,r,16),.142,6710138,5,.084),i.rod(J(t,r,15),J(t,r-n*1.33,16),.092,Jr,4),li(i,t,r-n,3.98,15.84,1.48,as);for(let o=0;o<2;o++)li(i,t,r-n,3.76,16+o*.61,.49,[12506604,12506604,$r,$r],void 0,-.04);for(let o=-1;o<=1;o++)li(i,t,r-n+o*.94,.075,15.92,1.35,Jr,void 0,-.06);return li(e,t,r-n,8.8,12.8,7.65,11787007,it.glow,-.17),J(t,r-n,16.55,-.17)}function Ch(i,e,t,r,n,o){for(let a=0;a<n;a++){let s=ve(t+a*20),l=ve(t+(a+1)*20),c=Math.sign(r),u=r+c*13,d=J(ve(t+a*20+10),r+6*c,0),h=0;for(let L of[s,l])for(let P of[r-4*c,u+3*c]){let v=J(L,P,0);h=Math.max(h,Math.hypot(d[0]-v[0],d[2]-v[2]))}if(!o(d,h+.35))continue;i.quad(J(s,r,-.8),J(l,r,-.8),J(l,r,3),J(s,r,3),6775419),e.quad(J(s,r,3),J(l,r,3),J(l,u,12),J(s,u,12),Ie,it.crowd),i.quad(J(s,u,0),J(l,u,0),J(l,u,14),J(s,u,14),Jr),i.rod(J(s,r,2),J(s,u,12.3),.19,ll,4),i.rod(J(s,r,0),J(s,r,15.7),.13,15328219,5);let _=J(s,r-c*4,16),g=J(l,r-c*4,16),x=J(s,u+3*c,14),m=J(l,u+3*c,14),f=J(ve(t+(a+.5)*20),r+5*c,22+Rt()*2),T=(L,P,v,p)=>{let R=i.v(L,v);i.v(P,v),i.v(f,p),i.idx.push(R,R+1,R+2)};T(_,g,11058638,4147039),T(_,x,7502229,3290442),T(g,m,8753324,3949661),T(x,m,5068658,2304576);for(let L of[.25,.5,.75]){let P=_.map((p,R)=>p*(1-L)+g[R]*L),v=f.map((p,R)=>p*.92+P[R]*.08);i.quad(ot(P,0,-.18,0),P,f,ot(v,0,-.12,0),[4674670,9346743,4411497,2895943])}i.rod(_,g,.14,5530500,4);let S=J(s,r+c*.25,15.2),M=J(l,r+c*.25,15.2);i.quad(S,M,ot(M,0,.21,0),ot(S,0,.21,0),[4805997,4805997,16772045,16772045]),i.quad(ot(S,0,.21,0),ot(M,0,.21,0),ot(M,0,.29,0),ot(S,0,.29,0),$r);let w=ot(_,0,-.34,0),A=ot(g,0,-.34,0);i.quad(w,A,g,_,[4412775,4412775,10021104,10021104]),i.quad(ot(w,0,-.1,0),ot(A,0,-.1,0),A,w,12845055),i.rod(J(s,r,12),_,.11,15721188,5),i.rod(J(s,r,12),f,.09,16446435,4),si(e,s,l,r,1,1.95,Ie,it.ads[a%3]),i.rod(J(s,r,3.1),J(l,r,3.1),.074,$r,4)}}function sl(i,e,t,r,n,o,a){for(let d=0;d<6&&!a(J(t,r,0),o*.51);d++)r+=24*Math.sign(r);if(!a(J(t,r,0),o*.51))return;let[s,l,c]=J(t,r,-12),u=o/2;for(let d=0;d<3;d++){let h=u*(1-.16*d),_=n*(d===2?.17:.42),g=l+_,x=6;for(let m=0;m<x;m++){let f=m*2*cr/x,T=(m+1)*2*cr/x,S=[s+Math.cos(f)*h,l,c+Math.sin(f)*h],M=[s+Math.cos(T)*h,l,c+Math.sin(T)*h];e.quad(S,M,ot(M,0,_,0),ot(S,0,_,0),Ye(Ie,.73+.17*Math.cos(f)),it.glass),i.quad(ot(S,0,_,0),ot(M,0,_,0),ot(M,0,_+.52,0),ot(S,0,_+.52,0),d===2?$r:9863048)}i.box(s,g,c,h*1.39,.53,h*1.39,3289674),l=g+.52}i.rod([s,l,c],[s,l+n*.12,c],.19,Jr,4),i.box(s,l+n*.12,c,.6,.7,.6,16733542)}function o0(i,e,t,r){let n=ve(t);for(let o of[-11.05,11.05])i.rod(J(n,o,0),J(n,o,8),.31,Jr,5),i.rod(J(n,o,4.5),J(n,o*.64,7),.18,ll,4);li(i,n,0,21.8,5.95,2.54,as),li(e,n,0,10.56,6.05,2.305,Ie,r,-.05);for(let o of[-8,8])li(e,n,o,5.1,6.61,1.35,Ie,it.ads[0],-.05);if(i.rod(J(n,-10.9,5.98),J(n,10.9,5.98),.077,Dr,4),t===6){li(i,n,0,4.6,4.45,1.49,1053217,void 0,-.09);for(let o=0;o<5;o++)for(let a=0;a<2;a++)li(i,n,(o-2)*.83,.49,4.62+a*.606,.475,5573401,void 0,-.11)}}function a0(i,e,t){let r=ve(t),n=ve(t+20);si(e,r,n,20.5,0,4.6,Ie,it.garage),si(e,r,n,21.24,4.6,7.5,Ie,it.hotel);for(let o=0;o<3;o++){let a=4.6+3.65*o;si(i,r,n,19.5,a,.5,[5921908,5921908,12569302,12569302]),si(i,r,n,19.48,a,.075,$r),ut(i,r,n,19.5,34,a,6578805)}i.rod(J(r,20.1,0),J(r,20.1,12),.18,ll,4),si(e,r,n,19.4,12,2,Ie,t>mt-80&&t<mt-26?it.team:it.ads[0]),i.rod(J(r,19.39,14),J(n,19.39,14),.082,Dr,4)}function s0(i,e,t){let r;for(let n of[62,88,112,142,176,-96,-130,-165]){let o=ve(4395,n);if(t([o.x,0,o.z],74)){r=o;break}}if(r){for(let n=0;n<26;n++){let o=n/26*2*cr,a=(n+1)/26*2*cr,s=(u,d,h)=>[r.x+Math.cos(u)*(38+d),h,r.z+Math.sin(u)*(65+d)],l=s(o,0,0),c=s(a,0,0);e.quad(l,c,s(a,0,22),s(o,0,22),Ie,it.hotel);for(let u=0;u<5;u++)i.rod(s(o,1,4*u+4),s(a,1,4*u+4),.31,14334122,4);for(let u=0;u<4;u++){let d=(h,_)=>s(h,3+5*Math.sin(_*cr*.25),16+12*_*.25+3*Math.cos(3*h)+2*Math.cos(7*h));e.quad(d(o,u),d(a,u),d(a,u+1),d(o,u+1),Ie,it.shell)}}for(let n=0;n<12;n++){let o=ve(4284+n*2.2),a=ve(4284+(n+1)*2.2);ut(i,o,a,-23,32,10,3682378),(!n||n===11)&&li(e,o,0,62,10,7,Ie,it.shell),n%3===0&&i.rod(J(o,-20,9.88),J(o,26,9.88),.09,16095231,4)}}}function l0(i,e,t){let r=0,n=J(e,t,1,-7),o=J(e,t,1,9);for(let a of[-1,1]){let s=J(e,t+a*2.6,1.76,-7),l=J(e,t+a*2.5,1.7,5);i.quad(s,l,J(e,t+a*2.3,-.1,5),J(e,t+a*2.4,-.1,-7),16047308),i.tri(l,o,ot(o,0,1.1,0),16242099),i.quad(J(e,t+a*2,1.7,-5),J(e,t+a*2,1.7,4),J(e,t+a*1.4,3.6,1),J(e,t+a*1.4,3.6,-3),3486283),i.rod(J(e,t+a*1.4,3.7,-4),J(e,t+a*1.4,3.7,2),.24,Ie)}i.rod(J(e,t,1),J(e,t,9),.078,$r,4),i.tri(J(e,t,8),J(e,t,5),J(e,t,6,-3),16764567)}function c0(){let i=new Float32Array(mt),e=new Float32Array(mt);function t(o,a){let s=a<0?i:e;for(let l=-38;l<=38;l++){let c=er(o+l),u=Math.exp(-l*l/275);s[c]=Math.max(u,s[c])}}function r(o,a){let s=a|0;return o[s]+(a-s)*(o[(s+1)%mt]-o[s])}function n(o,a){let s=er(o),l=r(i,s),c=r(e,s);return Math.min(1,(l+c)*.78+Je(a/23,-.45,.45)*(c-l))}return{left:i,right:e,lamp:t,illumination:n}}function Ph(i,e,t,r){let n=t*r,o=ac[er(t)|0];for(let a of[-1,-.56,0,.56,1])i.v(J(e,a*xs+o*(1-Math.abs(a)),0),Ie,.5+.5*a,n)}function Dh(i,e=13571109,t=null){Rt=ai(ha);let r=t!==null,n=t===!1,o=new ft,a={x:0,y:0,z:0,fx:0,fz:-1};n&&(Dt.id==="yas"||Dt.id==="sepang"?Rh(o,a,0,10):al(o,a,0,10,Dt.id==="spielberg"));let s=n?o.mesh(i.plain):null;Rt=ai(ha);let l=n0(),c=Dt.id==="yas",u=Dt.id==="sepang",d=Dt.id==="spielberg",h=!c&&!u;Dr=c?1154990:u?1281657:d?482981:1474886;let _=c?9796979:u?4752203:d?6328922:5338961,g=c?[1165,1265,1365,2443,2543,3445,3545,3645,3745]:u?[295,1100,2340,3790,4290,4390,4510,4610,4710,4810]:d?[265,1100,1200,1900,2e3,3500,3800]:[490,590,1690,1790,2300,3690,4900,5e3,5100],x=c?[6,421,1190,1515,2220,2700,3350,3840,4700]:[6,...Dt.zones.map(v=>v[0]-56),..._s.filter((v,p)=>p%4===0).map(v=>v-81)],m=_s.filter(v=>{for(let p=-56;p<=56;p+=8)if(Math.abs(ve(v+p).k)>.009)return!0;return!1}),f=new Kt,T=[],S=96,M=c0();for(let v=0;v<mt;v+=S){let te=function(z,le){z>=v&&z<p&&le()},p=Math.min(v+S,mt);if(mt-v<5)break;mt-p<5&&(p=mt);let R=new ft,y=new ft,U=new ft,B=new ft,k=new ft,W=new ft,K=new ft,V=[],ee=[];Rt=ai(ha+v*13);for(let z=v;z<p;z+=4){let le=Math.min(p,z+4),Q=ve(z),H=ve(le),X=Math.round(mt/23)/mt;z===v&&Ph(R,Q,z,X);let re=R.data.length/8-5;Ph(R,H,le,X);for(let ue=re;ue<re+4;ue++)R.idx.push(ue,ue+1,ue+6,ue,ue+6,ue+5);for(let ue of[-1,1]){let ce=ue,Ue=ce>0&&(z>hr-22||z<222),_t=Ue?Math.min(pa(er(le)),pa(z)):0,D=Math.abs(Q.k)>.003,Qe=ce*xs,Ne=Qe+ce*.98,De=ce*10.9,Se=ce*11.14;if(ut(y,Q,H,Qe-.17*ce,Qe,.02,Ie),!Ue&&z%12===0&&ut(W,Q,ve(z+.92),Qe-ce*.42,Qe-ce*.24,.022,16247988),D&&(ut(W,Q,H,Qe,Ne,.017,z%8===0?14228267:16183275),si(W,Q,H,Ne,.018,.035,6307923)),ut(y,Q,H,Qe,Ne,0,D?z%8===0?14623285:16773094:Dr),!D&&z%12===0){let xe=ve(Math.min(p,z+12));Math.abs(xe.k)<.003&&ut(W,Q,xe,Ne-ce*.19,Ne-ce*.09,.014,Ye(Dr,1.55))}let at=D?Ye(Dr,1.18):Ye(Dr,.8);if(ut(y,Q,H,Ne,De,0,[at,Ye(at,.37),Ye(at,.37),at]),Ue&&(ut(k,Q,H,De,21,-.007,10525864,[0,z/11,1,le/11]),_t<1&&ut(k,Q,H,Ne,15,.013,10854574,[0,z/7,1,le/7]),ut(y,Q,H,12.6,12.73,.02,Ie),ut(y,Q,H,16.02,16.13,.02,16768326)),(!Ue||_t>.99)&&(si(y,Q,H,De,-.42,1.51,[6317175,6317175,13288639,13288639]),ut(y,Q,H,De,Se,1.09,14999515),si(y,Q,H,De-ce*.026,.048,.182,Dr)),(!Ue||_t>.99)&&z%16===0&&z+16<=p&&(!Ue||pa(er(z+16))>.99)){let xe=ve(z+16),ke=lc(z)?2:Math.floor(z/160)%4;Math.abs(Q.k)<.015&&si(U,Q,xe,De-ce*.11,.27,.76,Ie,it.ads[ke]),!Ue&&Math.abs(Q.k)<.009&&si(K,Q,xe,Se,1.04,2.48,Ie,it.fence)}if(!Ue){let xe=ke=>ce*Je(.82/Math.max(.001,ke.k*ce),12.2,31);y.quad(J(Q,Se,-.24),J(Q,xe(Q),-.26),J(H,xe(H),-.26),J(H,Se,-.24),D&&c?4951191:_)}Ue&&(si(y,Q,H,20.6,-.4,1.1,5924472),ut(y,Q,H,20.6,21,.73,12959684),z<222&&z>95&&si(y,Q,H,20.6,.71,1.35,1533572))}}for(let z=v;z<p;z+=48){let le=ve(z),Q=z>mt-245||z<224,H=Q||g.some(X=>z>=X-21&&z<X+102);if((!Q||z%96===0)&&(M.lamp(z,-13.28),ee.push(wh(y,B,le,-13.28))),z%96===0){let X=z+(Q?25:23),re=Q?20.5:13.24;M.lamp(X,re),ee.push(wh(y,B,ve(X),re))}if(!Q&&!H){c&&z>320&&z<4200&&z%96===0&&sl(y,U,le,-115-Rt()*35,26+Rt()*34,16+Rt()*15,l);for(let X=0;X<4;X++){let re=ve(z+X*12),ue=X%2?1:-1,ce=ue*(19+Rt()*7),Ue=7+6*Rt();l(J(re,ce,0),5.4)&&(h||!c||z<4130||z>4490)&&(n?V.push(new je().makeScale(.98,Ue/10,.98).setPosition(...J(re,ce,0))):h?al(W,re,ce,Ue,d):Rh(W,re,ce,Ue));let _t=ue*(35+Rt()*5),D=J(re,_t,-.25);l(D,7)&&(h||u?al(y,re,_t,Ue*1.17,d):y.box(...D,11,1.85+Rt()*3,6,3556164))}}if(c)z>=3770&&z<4090&&l(J(le,-27,0),10)&&l0(y,le,-27),(z>500&&z<1100||z>1650&&z<2250||z>2730&&z<3400||z>3820&&z<4080)&&z%96===0&&sl(y,U,le,72+Rt()*72,18+Rt()*42,14+Rt()*15,l);else if((d||u)&&z%96===0)for(let X of[-1,1]){let re=X*(170+46*Rt()),ue=J(le,re,-le.y-11);if(l(ue,103)){let ce=18+Rt()*(d?56:17),Ue=J(le,re+4,ce*.68);y.rod(ue,Ue,99,d?5399936:4153426,9,50),y.rod(Ue,J(le,re+9,ce),50,d?6782348:5533267,9,9)}}}for(let z of x)te(z,()=>o0(y,U,z,it.ads[z===6?1:z%3]));for(let[z,le]of sc)te(z,()=>{let Q=ve(z);ut(y,Q,ve(z+.46),-8.55,8.55,.017,3792830);for(let H of[-1,1])li(U,Q,10.51*H,1.63,1.11,1.18,Ie,it.drs),y.rod(J(Q,H*10.51,0),J(Q,H*10.51,1.2),.065,Jr)});for(let z of m)for(let le=0;le<3;le++){let Q=z-50*(le+1);te(Q,()=>{let H=ve(z+13).k<0?10.55:-10.55,X=ve(Q);li(U,X,H,1.6,1.16,.92,Ie,it.dist[le]),y.rod(J(X,H,0),J(X,H,1.1),.054,as)})}for(let z=mt-194;z<mt+129;z+=20)te(er(z),()=>a0(y,U,z));for(let z of[mt-227,mt-127,mt-27,73,...g])te(er(z),()=>Ch(y,U,z,-21,5,l));te(161,()=>Ch(y,U,173,-21,3,l)),te(0,()=>{for(let z=0;z<2;z++)for(let le=0;le<34;le++)ut(y,ve(.4*z),ve(.4*(z+1)),le*.5-8.5,le*.5-8,.023,(le+z)%2?Ie:1645349);if(c)for(let z=0;z<7;z++)sl(y,U,ve(238+z*10),65+Rt()*77,27+Rt()*51,14+Rt()*12,l)}),te(hr,()=>{li(U,ve(hr),9.7,1.8,1.5,.95,Ie,it.dist[3]),li(U,ve(hr+58),15.9,8.4,4.85,1.32,Ie,it.pit);for(let z of[11.15,20.05])y.rod(J(ve(hr+58),z,0),J(ve(hr+58),z,6),.13,as,5)}),te(Ti,()=>{let z=ve(Ti-4),le=ve(Ti+4);ut(y,z,le,14.6,19.2,.038,[3355460,4540509,2435384,2697529]);for(let Q of[-1,1]){ut(y,z,le,16.9+2.1*Q,16.9+2.3*Q,.041,e),ut(y,z,le,16.9+1.97*Q,16.9+2.04*Q,.043,Ie);for(let H of[-1.67,1.77]){let X=Ti+H;ut(y,ve(X-.7),ve(X+.7),16.9+1.63*Q,16.9+2.26*Q,.044,Ye(e,.78));for(let re of[-.44,.44])ut(y,ve(X+re),ve(X+re+.054),16.9+.61*Q,16.9+1.41*Q,.045,16766047);ut(y,ve(X-.38),ve(X+.38),16.9+1.38*Q,16.9+1.42*Q,.045,16766047)}for(let H=0;H<3;H++){let X=Ti-3.82+H*.33;y.quad(J(ve(X),16.9+Q*.359,.046),J(ve(X+.143),16.9+Q*.36,.046),J(ve(X+.325),16.9,.046),J(ve(X+.182),16.9,.046),Ie)}}ut(y,ve(Ti+2.8),ve(Ti+2.94),14.87,18.96,.049,16766756),si(U,ve(Ti-7),ve(Ti+7),19.91,3.34,1.98,Ie,it.team)}),c&&te(4350,()=>s0(y,U,l));for(let z=0;z<20;z++){let le=mt-6-8*z,Q=(z%2?1:-1)*2.65;te(le,()=>{for(let re of[-1,1]){let ue=Q+re*.9;ut(B,ve(le-2.36),ve(le+2.2+.22*(z%4)),ue-.22,ue+.22,.018,Ie,it.rubber)}let H=ve(le+2.95),X=ve(le+3.075);ut(y,H,X,Q-1.39,Q+1.39,.026,Ie);for(let re of[-1,1])ut(y,ve(le-1.7),X,Q+1.28*re,Q+1.39*re,.022,16381415);ut(y,ve(le+1.64),ve(le+1.75),Q-1.29,Q+1.29,.024,16240710)})}let _e=Zr(i,{plain:y,road:R,decal:U,track:k,alpha:B}),Ae=r?new Kt:Zr(i,{plain:W,alpha:K});if(V.length){let z=new kr(s.geometry,i.plain,V.length);V.forEach((le,Q)=>z.setMatrixAt(Q,le)),z.computeBoundingSphere(),Ae.add(z)}f.add(_e,Ae),T.push({base:_e,near:Ae,lamps:ee,s:(v+p)/2,p:ve((v+p)/2),foliage:r?ol(W):null,fences:r?ol(K):null,slot:null})}let w=new ft;for(let v=-1260;v<1800;v+=180)for(let p=-1980;p<1440;p+=180)w.quad([v,-1,p],[v+180,-1,p],[v+180,-1,p+180],[v,-1,p+180],c&&p>=360&&v<140?2128010:_);let A=w.mesh(i.plain);A.renderOrder=.8,f.add(A);let L=r?Ah(f,i,T,t):null;f.updateMatrixWorld(!0),f.traverse(v=>{v.matrixAutoUpdate=!1,v.matrixWorldAutoUpdate=!1});let P;return{world:f,chunks:T,illumination:M.illumination,light(v,p){let R=Number(v)+2*Number(p);if(R===P)return;P=R;let y=new Te,U=mt/Math.round(mt/23);for(let{base:B}of T){let k=B.children.find(V=>V.material===i.road||V.material===i.wet);if(!k)continue;let{color:W,uv:K}=k.geometry.attributes;for(let V=0;V<W.count;V++){let ee=K.getX(V)*2-1,te=er(Math.round(K.getY(V)*U)),_e=M.left[te]*(1-ee)*.5,Ae=M.right[te]*(1+ee)*.5,z=c?Je(Math.min(te-4278,4317-te)/8,0,1):0,le=ee*ee,Q=Math.abs(ee)>.7,H=(_e+Ae)*(Q?.63:1.1),re=(v?(p?.41:.51)+(p?.55:.44)*H:p?.76:.95)-.1*le+.022*Math.cos(2*cr*te*37/mt),ue=Ae*(p?.2:.12),ce=_e*(p?.25:.12);y.setRGB(Je(re+ue+(v?0:.049)+z*.28,0,1.24),Je(re+.056+.04*_e-z*.1,0,1.2),Je(re+(v?.155:.035)+ce+z*.31,0,1.35),Et),W.setXYZ(V,y.r,y.g,y.b)}W.needsUpdate=!0}},show(v,p,R,y=0,U={near:200}){L&&(this.active=L(v,y,U));for(let B of T){let k=ii(B.s-v),W=(p.x-B.p.x)**2+(p.z-B.p.z)**2;B.base.visible=k>-82&&k<R+58||W<(R*.77)**2,B.near.visible=k>-75&&k<U.near+48}}}}function f0(i,e,t,r){let n=new ft,o=1250593,a=Ye(t,.83);function s(l,c=9){let u;for(let[d,h,_,g,x,m]of l){let f=n.data.length/8;for(let T=0;T<=c;T++){let S=T*cr*2/c,M=Math.cos(S),w=Math.sin(S),A=Ye(x,.87+.14*w+.17*Math.sin(3*S));m&&M>.14&&(A=Ye(m,.9+.33*w));let L=n.v([-e*(h+_*M),d,g*w],A);T&&u!==void 0&&n.idx.push(u+T-1,L-1,L,u+T-1,L,u+T)}u=f}}s([[.31,-.035,.113,.154,o],[.424,.001,.133,.162,o],[.453,.004,.137,.165,r],[.474,.011,.138,.164,a],[.682,.066,.164,.21,t],[.749,.078,.159,.2,t],[.794,.095,.083,.132,o]],8),s([[.758,.128,.103,.108,o],[.795,.135,.16,.147,o],[.847,.14,.179,.156,t],[.862,.14,.182,.162,r,725019],[.956,.128,.186,.164,t,2505047],[.97,.127,.174,.158,Ie,9356767],[.988,.123,.173,.158,o],[1.049,.127,.144,.135,t],[1.088,.122,.079,.084,t],[1.098,.123,0,0,r]],12);for(let l of[-1,1]){let c=l*e>0?.31:.16,u=[-c*e,.238,l*.206],d=[e*.13,.09,l*.193];n.rod([0,.41,l*.106],u,.105,a,6,.087),n.rod(u,d,.087,Ye(t,.54),6,.064),n.rod([-(c-.03)*e,.272,l*.207],[-(c+.04)*e,.218,l*.207],.095,o,6),n.box(.147*e,.065,l*.193,.252,.11,.14,o),n.box(.146*e,.017,l*.193,.246,.024,.141,5264482);let h=[-.085*e,.684,.193*l],_=[-.132*e,.499,.254*l],g=[-.42*e,.405,.074*l];n.rod(h,_,.098,a,7,.077),n.rod(_,g,.08,t,7,.055),n.rod([-.289*e,.447,.151*l],[-.326*e,.437,.133*l],.072,r,6),n.rod([-.363*e,.425,.11*l],g,.064,o,6),n.rod(g,[-.464*e,.417,.044*l],.065,o,6),n.rod([-.076*e,.72,.191*l],[-.106*e,.642,.229*l],.076,r,7),n.box(-.057*e,.927,.152*l,.077,.082,.031,o),n.box(-.055*e,.939,.169*l,.04,.032,.009,r)}return n.rod([-.33*e,.427,0],[-.508*e,.427,0],.062,Jr,7),n.rod([-.508*e,.427,0],[-.606*e,.427,0],.047,11974845,7),n.rod([-.388*e,.425,0],[-.31*e,.286,0],.03,o,4),n.mesh(i.plain)}function Lh(i,e=15142934,t=16768050){let r=new Kt,n=[];for(let a of[-1,1]){let s=f0(i,a,e,t);for(let l of[-1.772,1.67]){let c=l<0?s:s.clone();r.add(c),n.push({x:a,z:l,obj:c})}}let o=ve(Ti,16.9);return r.position.set(o.x,o.y+.05,o.z),r.rotation.y=o.yaw,{team:r,update(a){if(r.visible=Math.abs(ii(a.p.s-Ti))<68&&!!a.box,!r.visible)return;let s=a.pit==="stop"?Je(Math.min(2.2-a.stop,a.stop)*4,0,1):0,l=a.pit==="stop"?Math.sin(cr*Je((2.2-a.stop-.39)/1.37,0,1)):0;for(let{x:c,z:u,obj:d}of n)d.position.set(c*(2.46-.752*s+.407*l),.042*s+.011*s*Math.sin(a.time*18),u),d.rotation.z=c*(s*.086-.051*l)}}}var _i=Math.PI,Zt=1644320,ci=3683907;function d0(i,e){let t=(r,n)=>Math.min(255,r+(n-r)*e)|0;return t(i>>16,239)<<16|t(i>>8&255,245)<<8|t(i&255,255)}function Qr(i,e,t,r,n=.7,o=!1,a=""){o&&!i.glints&&(i.glints=[]);let s=Array.from({length:r+1},(u,d)=>{let h=Math.sin(2*_i*d/r),_=Math.cos(2*_i*d/r),g=.61+.38*_-.22*h+.41*Math.pow(Math.max(0,_*.78-h*.625),12)+.32*Math.pow(Math.max(0,_*.82+h*.572),24),x=o?.29*Math.pow(Math.max(0,_*.825-h*.565),18)+.49*Math.pow(Math.max(0,_*.54+h*.842),26)+.11*Math.max(0,_):0;return{s:h,t:_,px:Math.sign(h)*Math.abs(h)**n,py:Math.sign(_)*Math.abs(_)**n,light:g,shine:x}});function l(u,d,h,_,g){let[x,m,f,T]=g?lr[g]:[0,0,0,0],S=d-u+1;for(let M=h;M<=_;M++){let[w,A,L,P,v=0,p=t]=e[M];for(let R=u;R<=d;R++){let{s:y,t:U,px:B,py:k,light:W,shine:K}=s[R],V=v+B*P,ee=(A+L)*.5+k*(L-A)*.5,te,_e=0,Ae=0;if(g){let le=a==="nose"?.5+V/.59:a==="cover"?w/2.2:(w+.836)/2.436,Q=a==="nose"?(w+2.89)/1.94:a==="cover"?(ee-.18)/.865:(ee-.136)/.487;_e=x+(f-x)*Math.min(1,Math.max(0,le)),Ae=m+(T-m)*Math.min(1,Math.max(0,Q)),te=65793*Math.min(255,Math.round(166+86*U-22*y))}else te=Ye(p,W),o&&(te=d0(te,K));let z=i.v([V,ee,w],te,_e,Ae);if(o&&i.glints.push(z,y,U),M>h&&R>u){let le=z-S;i.idx.push(le-1,z-1,z,le-1,z,le)}}}}let c=e.length-1;if(!o&&r<=7)l(0,Math.ceil(r*.35),0,c,""),l(Math.floor(r*.65),r,0,c,"");else if(!o||!a)l(0,r,0,c,"");else if(a==="cover")l(0,r/2,0,c,"coverR"),l(r/2,r,0,c,"cover");else if(a==="nose"){let u=e.findIndex(d=>d[0]>=-.62);l(0,r,0,u,"nose"),l(0,r,u,c,"")}else l(0,r,0,c,e[0][4]>0?"podR":"pod")}function u0(i,e){let t=i.geometry.attributes.color,r=t.array.slice();i.geometry.userData.glints=e,t.setUsage(ur);let n=1/0,o=-1;return(a,s=1)=>{let l=Math.round(s*9);if(Math.abs(n-a)<.024&&o===l)return;n=a,o=l;let c=.74+.26*s,u=.68*Math.cos(a+.48),d=Math.sqrt(1-u*u);for(let h=0;h<e.length;h+=3){let _=e[h],g=e[h+1],x=e[h+2],m=Math.max(0,g*u+x*d),f=m*m,T=f*f,S=T*T,M=S*S,w=(.42*M*M*T+.095*S)*(.5+.5*s),A=3*_;t.setXYZ(_,r[A]*c+(1-r[A])*w,r[A+1]*c+(.88-r[A+1])*w,r[A+2]*c+(.78-r[A+2])*w)}t.needsUpdate=!0}}function kn(i,e,t,r,n,o,a){i.quad([e-n,t-o,r],[e+n,t-o,r],[e+n,t+o,r],[e-n,t+o,r],a)}function h0(i,e,t,r,n,o,a,s,l){let c=t*(n?.924:.902),u=n?.33:.43,d=.382,h=d+.012,_=o?l?36:22:s?l?20:14:l?10:8,g=o?[[-.5,.3],[-.495,.338],[-.456,.368],[-.36,.38],[-.29,.381],[-.21,.382],[-.1,.383],[.12,.383],[.19,.382],[.27,.382],[.38,.38],[.46,.365],[.5,.33],[.5,.22],[.51,0]]:[[-.5,.35],[-.38,.38],[.38,.38],[.5,.34],[.5,0]],x=[.43,.66,1.07,1.2,1,.91,1.04,.95,.87,1.03,1.21,.72,.47,.45,.37],m=(P,v)=>{let p=Math.max(0,Math.cos(P-.72)),R=Math.max(0,Math.cos(P-.22)),y=.26+.48*p+.79*p**9+.64*R**36;return Ye(3684932,y*x[v])},f=([P,v],p)=>[c+t*P*u,h+v*Math.cos(p),r+v*Math.sin(p)],T=P=>.55+.4*Math.cos(P)+.23*Math.sin(P)+.85*Math.pow(Math.max(0,Math.cos(P-.74)),7),S=g.length-(o?0:1),[M,w,A,L]=vh;for(let P=0;P<=_;P++){let v=P*2*_i/_;for(let p=0;p<S;p++){let R=o?i.v(f(g[p],v),m(v,p),M+(A-M)*(.5+g[p][0]),w+(L-w)*P/_):i.v(f(g[p],v),Ye(2566455,T(v)*(p===0||p===S-1?.52:1)));!P||!p||i.idx.push(R-S-1,R-S,R,R-S-1,R,R-1)}}for(let P=1;P<=_;P++){let v=P*2*_i/_,p=v-_i*2/_;if(o||(i.tri([c+t*u*.5,h,r],f([.5,.34],v),f([.5,.34],p),1512733),i.tri([c-t*u*.5,h,r],f([-.5,.35],v),f([-.5,.35],p),1512733)),o){for(let U of[-1,1]){let B=U*.475;i.stripes||(i.stripes=[]),i.stripes.push(i.data.length/8),i.quad(f([B,.359],p),f([B-U*.025,.37],p),f([B-U*.025,.37],v),f([B,.359],v),Ye(a,.82),[.75,.11,.75,.11])}let R=c-t*u*.505,y=U=>[R,h+.328*Math.cos(U),r+.328*Math.sin(U)];if(i.tri([R,h,r],y(v),y(p),Ye(2631477,.52+.38*Math.max(0,Math.cos(v)))),n){let U=k=>[R-t*.002,h+.234*Math.cos(k),r+.234*Math.sin(k)],B=k=>[R-t*.003,h+.213*Math.cos(k),r+.213*Math.sin(k)];i.quad(U(p),B(p),B(v),U(v),Ye(5592934,.81+.53*Math.cos(v)),[.75,.11,.75,.11])}}}if(o){let P=c+t*u*.515;e.quad([P,h-d,r+t*d],[P,h-d,r-t*d],[P,h+d,r-t*d],[P,h+d,r+t*d],Ie,it.wheel)}}function zn(i,e,t=0,r="Soft",n=ui[0].drivers[0]){let o=ui[n.team],a=Rr[n.team],s=t!==0&&e===16711680,l=s?255:o.trim,c=s?65280:a[6],u=s?65535:a[7],d=t===0,h=t<1,_=t===.5,g=new ft,x=new ft,m=new ft,f=d?new ft:g,T=[],S=[],M=[],w=Ye(e,.62),A=Ye(e,1.14),L=r==="Soft"?16064561:15658734;if(f.box(0,.134,.24,1.775,.084,3.83,3354941),g.box(0,.187,1.98,1.23,.12,.87,921110),h)for(let p=-3;p<=3;p++)g.box(p*.171,.16,2.29,.019,.205,.38,ci);else for(let p=-2;p<=2;p++)kn(g,p*.193,.16,2.48,.014,.099,ci);if(Qr(g,[[-2.88,.15,.16,.08],[-2.78,.142,.249,.135],[-2.5,.21,.32,.158],[-1.88,.302,.493,.194],[-1.19,.249,.595,.237],[-.62,.18,.637,.288],[.14,.13,.66,.36],[.94,.15,.53,.324],[1.86,.2,.35,.178],[2.1,.2,.21,.13]],e,d?24:_?16:7,.72,d,"nose"),Qr(g,[[.016,.38,.75,.165],[.21,.36,.956,.248],[.47,.32,.91,.285],[.85,.28,.765,.27],[1.4,.2,.57,.2],[1.89,.21,.445,.176],[2.1,.19,.37,.16]],c,d?24:_?16:7,.87,d,"cover"),g.quad([0,.43,.48],[0,.52,1.64],[0,.63,1.64],[0,.93,.42],A),g.box(0,.943,.235,.217,.12,.19,c),g.box(0,1.023,.235,.34,.034,.076,Zt),g.box(0,1.052,.233,.131,.029,.065,n===o.drivers[1]||n.number===o.drivers[1].number?16772406:ci),d){g.quad([-.158,.699,1.11],[.158,.699,1.11],[.153,.918,.519],[-.153,.918,.519],Ie,lr.cowl);for(let p=-1;p<2;p++){let R=p*.028;g.quad([R-.014,.7,1.11],[R+.014,.7,1.11],[R+.014,.54,1.55],[R-.014,.54,1.55],(o.id?[l,Ie,l]:[2143365,Ie,16722471])[p+1])}g.box(0,.964,.128,.148,.061,.04,Zt),Qr(g,[[-.828,.58,.61,.045],[-.566,.57,.668,.24],[-.28,.52,.65,.264],[.17,.57,.65,.21]],Zt,12),Qr(g,[[-.594,.71,.75,.043],[-.54,.62,.813,.112],[-.413,.6,.864,.155],[-.348,.615,.875,.167],[-.23,.624,.841,.129],[-.184,.645,.8,.032]],l,14,1),Qr(g,[[-.601,.709,.766,.068],[-.53,.705,.794,.141],[-.4,.696,.793,.16],[-.32,.69,.76,.16]],3420235,12),g.rod([0,.55,-.938],[0,.728,-.898],.022,Zt,7),g.rod([0,.695,-.899],[0,.855,-.75],.025,Zt,7);for(let p=0;p<14;p++){let R=p*_i/14,y=(p+1)*_i/14;g.rod([.313*Math.cos(R),.838,-.407-.35*Math.sin(R)],[.313*Math.cos(y),.838,-.407-.35*Math.sin(y)],.026,ci,7)}x.quad([-.136,.345,-2.434],[.136,.345,-2.434],[.136,.47,-2.02],[-.136,.47,-2.02],Ie,it.num)}for(let p of[-1,1]){if(Qr(g,[[-.755,.34,.46,.215,p*.535,w],[-.62,.286,.574,.291,p*.53],[-.22,.23,.604,.322,p*.543],[.31,.18,.56,.31,p*.534],[.79,.174,.43,.284,p*.505],[1.34,.16,.32,.16,p*.431],[1.73,.153,.189,.095,p*.316]],e,d?20:_?12:6,.62,d,"pod"),h&&g.box(p*.89,.19,.169,.027,.082,2.4,w),h&&g.box(p*.534,.42,-.76,.406,.104,.024,Zt),h&&g.box(p*.45,.53,1.952,.043,.47,.1,Zt),d){let y=o.id===10&&p>0?Ie:l;g.quad([p*.78,.54,.287],[p*.81,.512,.287],[p*.649,.345,1.1],[p*.604,.391,1.1],y);let U=p*.48-.119,B=p*.48+.119;g.quad([U,.395,1.009],[B,.395,1.009],[B,.522,.491],[U,.522,.491],Ie,lr.shoulder),g.rod([p*.313,.833,-.409],[p*.257,.758,.152],.025,ci,6),g.rod([p*.257,.758,.15],[p*.18,.589,.267],.032,Zt),g.rod([p*.234,.56,-.969],[p*.77,.648,-.924],.014,Zt),g.box(p*.752,.665,-.932,.169,.075,.105,e),g.box(p*.752,.666,-.875,.145,.049,.006,9603756);for(let k=0;k<6;k++)g.rod([p*.39,.599-k*.009,.016+k*.074],[p*.689,.582-k*.013,.106+k*.073],.011,Zt,4);g.rod([p*.868,.203,-.63],[p*.88,.225,.687],.012,l,4),g.rod([p*.364,.578,.18],[p*.294,.45,1.02],.013,l,4),g.rod([p*.609,.999,2.48],[p*.609,.967,2.04],.011,l,4),g.rod([p*.85,.16,-1.27],[p*.97,.35,-1.3],.024,Zt)}for(let y of[-1.772,1.67]){let U=M.length;d&&(M.push([p*(y<0?.924:.902),.394,y]),T.push(new ft([.75,.11,.75,.11])),S.push(new ft)),h0(d?T[U]:g,d?S[U]:m,p,y,y<0,d,L,_,!!i.paint);for(let B of h?[.227,.45]:[.29])for(let k of[-.43,.43])g.rod([p*.145,B+.037,y+k],[p*.86,B,y],.024,ci,d?6:3);g.rod([p*.144,.55,y],[p*.87,.196,y],.023,ci,d?6:3)}d||(g.quad([p*.794,.493,.21],[p*.828,.448,.21],[p*.592,.311,1.21],[p*.556,.346,1.21],l),g.quad([p*.62,.572,.23],[p*.757,.56,.23],[p*.59,.341,1.2],[p*.502,.353,1.2],c));let R=y=>p<0?y:[y[2],y[1],y[0],y[3]];for(let y=0;y<(h?4:1);y++){let U=-2.872+y*.119,B=.086+y*.04;g.quad([p*.092,B,U],[p*1.092,B+.014,U+.137],[p*1.092,B+.057,U+.275],[p*.092,B+.034,U+.135],y===0||y===3?e:ci)}g.quad([p*1.089,.071,-2.8],[p*1.095,.073,-2.147],[p*1.088,.393,-2.203],[p*1.089,.267,-2.661],d?Ie:e,d?R(lr.front):void 0),h?g.box(p*.171,.553,2.128,.036,.65,.135,2368300):kn(g,p*.171,.554,2.2,.022,.319,2368300),g.quad([p*.598,.465,2.045],[p*.606,.62,2.472],[p*.603,1.004,2.485],[p*.596,.959,2.036],d?Ie:e,d?R(lr.end):void 0),h&&g.box(p*.585,.774,2.457,.034,.192,.024,16721964)}if(g.box(0,.713,2.234,1.205,.065,.425,ci),h&&g.box(0,.62,2.256,1.139,.049,.284,Zt),g.box(0,.448,2.24,.178,.172,.32,1512733),h&&g.box(0,.438,2.407,.119,.082,.025,460815),g.box(0,.268,2.437,.083,.097,.029,15667742),d){for(let p=-3;p<3;p++){let R=p*.171,y=(p+1)*.171;g.quad([R,.1,2.14],[y,.1,2.14],[y,.221,2.475],[R,.221,2.475],[592400,592400,3553092,2236715]),g.quad([R,.221,2.475],[y,.221,2.475],[y,.231,2.475],[R,.231,2.475],6842745)}for(let p of[-1,1]){g.rod([p*.126,.394,2.35],[p*.584,.592,2.23],.018,6382449,5),g.rod([p*.122,.491,2.289],[p*.556,.35,2.277],.014,9737634,5);for(let R=0;R<4;R++)kn(g,p*.595,.71+R*.047,2.48,.0175,.0175,16745067)}g.box(0,.304,2.463,.115,.17,.059,1053466);for(let p=-1;p<=1;p++)for(let R=0;R<4;R++)kn(g,p*.029,.245+R*.037,2.502,.011,.013,13311530);g.box(0,.609,2.16,.048,.645,.084,3025206),g.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,14,.078),g.rod([0,.453,2.449],[0,.453,2.461],.068,591888,14);for(let p=0;p<12;p++){let R=p*_i/6,y=(p+1)*_i/6;g.tri([0,.453,2.461],[.069*Math.cos(R),.453+.069*Math.sin(R),2.461],[.069*Math.cos(y),.453+.069*Math.sin(y),2.461],855056)}g.box(0,.753,2.444,1.202,.013,.02,10066341);for(let p=0;p<18;p++){let R=p*_i/9,y=(p+1)*_i/9,U=(k,W)=>[W*Math.cos(k),.453+W*Math.sin(k),2.469],B=Ye(14925981,.71+.33*Math.sin(R));g.quad(U(R,.065),U(y,.065),U(y,.085),U(R,.085),B)}}else g.box(0,.865,2.338,1.168,.218,.177,u),kn(g,0,.932,2.439,.55,.018,l);if(_){Qr(g,[[-.73,.58,.64,.18],[-.34,.56,.83,.19],[-.22,.56,.75,.15]],ci,10),g.rod([0,.59,-.88],[0,.85,-.77],.027,ci,6);for(let p=0;p<12;p++){let R=y=>[.316*Math.cos(y),.84,-.407-.36*Math.sin(y)];g.rod(R(p*_i/12),R((p+1)*_i/12),.029,ci,5)}for(let p of[-1,1]){g.rod([p*.31,.84,-.408],[p*.25,.65,.17],.028,ci,5),g.rod([p*.24,.575,-.916],[p*.743,.633,-.887],.012,Zt,5),g.box(p*.737,.655,-.88,.16,.084,.124,e);for(let R=0;R<6;R++)g.rod([p*.43,.596-R*.007,.041+R*.072],[p*.68,.575-R*.017,.123+R*.076],.012,Zt,3);g.rod([p*.58,.97,2.455],[p*.58,.8,2.455],.023,Ie,5)}g.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,12,.078)}let P={plain:g};if(d){for(let p=6;p<g.data.length;p+=8)(g.data[p]===0||g.data[p]===1)&&(g.data[p]=.75,g.data[p+1]=.11);P.carbon=f,P.decal=x,P.alpha=m}let v=Zr(i,P);if(d){let p=v.children[0];if(i.skin&&(p.material=i.skin),i.paint){p.material=i.paint,p.geometry.computeVertexNormals();let R=p.geometry.attributes.normal;for(let y=0;y<g.glints.length;y+=3)R.setXYZ(g.glints[y],g.glints[y+1],g.glints[y+2],.12)}else v.userData.polish=u0(p,Float32Array.from(g.glints))}if(v.userData.rotors=[],d){let p=[];for(let K=0;K<4;K++){let V=M[K];for(let Ae of[T[K],S[K]]){let z=Ae.data;for(let le=0;le<z.length;le+=8)for(let Q=0;Q<3;Q++)z[le+Q]-=V[Q]}let ee=Zr(i,{plain:T[K],alpha:S[K]});i.trim&&(ee.children[0].material=i.trim);let te=ee.children[0].geometry,_e=ee.children[1].geometry;p.push({tread:te,cover:_e,indices:T[K].stripes}),ee.position.set(...V),ee.userData.center=V,ee.rotation.order="YXZ",v.add(ee),v.userData.rotors.push(ee)}let R=new Te;v.userData.compound=K=>{if(K===v.userData.tyre)return;v.userData.tyre=K;let V=K==="Hard",[ee,te,_e,Ae]=V?it.hardWheel:it.wheel;R.setHex(Ye(V?15658734:16064561,.82));for(let{tread:z,cover:le,indices:Q}of p){let H=z.attributes.color,X=le.attributes.uv;for(let ue of Q)for(let ce=ue;ce<ue+4;ce++)H.setXYZ(ce,R.r,R.g,R.b);H.needsUpdate=!0,X.setXY(0,ee,te),X.setXY(1,_e,te),X.setXY(2,_e,Ae),X.setXY(3,ee,Ae),X.needsUpdate=!0;let re=le.userData.source;if(re){for(let ue=0;ue<4;ue++)re[ue*8+6]=X.getX(ue),re[ue*8+7]=X.getY(ue);le.userData.revision=(le.userData.revision||0)+1}}},v.userData.tyre="Soft",v.userData.compound(r);let y=new ft;for(let K=-1;K<=1;K++)for(let V=0;V<4;V++)kn(y,K*.029,.245+V*.037,2.509,.012,.014,16764056);for(let K of[-1,1])y.box(K*.595,.781,2.486,.032,.174,.015,16758165);let U=y.mesh(i.plain);v.add(U),v.userData.rear=U;let B=new ft,k=new ft;B.box(0,.105,-.036,1.165,.212,.075,w),B.box(0,.222,-.026,1.178,.022,.109,1644321);for(let K of[-.55,-.32,.32,.55])B.box(K,.209,.012,.016,.012,.012,12896983);k.quad([-.58,.004,.005],[.58,.004,.005],[.58,.213,.005],[-.58,.213,.005],[13814744,12762575,16250622,Ie],it.wing),B.box(0,.232,-.022,1.184,.009,.113,l);let W=Zr(i,{plain:B,decal:k});W.position.set(0,.768,2.413),v.add(W),v.userData.wing=W}return v}function Uh(i){let e=new ft;e.quad([-1.55,.043,3.37],[1.55,.043,3.37],[1.55,.043,-3.37],[-1.55,.043,-3.37],Ie,it.shadow);for(let r of[-1,1])for(let n of[-1.77,1.67]){let o=r*.904;e.quad([o-.47,.046,n+.61],[o+.47,.046,n+.61],[o+.47,.046,n-.61],[o-.47,.046,n-.61],Ie,it.shadow)}let t=e.mesh(i.alpha);return t.renderOrder=1,t}function Ih(i,e){let t=Wo.findIndex(_=>_.number===e.number),r=new ft,[n,o,a,s]=Pt(...ts(t));r.quad([-.573,.76,2.445],[.573,.76,2.445],[.573,.97,2.445],[-.573,.97,2.445],Ie,[n,o,a,s]);let l=[];for(let _ of[-1,1]){let g=(x,m)=>_<0?[x,o,m,s]:[m,o,x,s];r.quad([_*.864,.329,-.543],[_*.854,.272,.389],[_*.854,.479,.389],[_*.864,.541,-.543],15592444,g(n,n+(a-n)*.76)),r.quad([_*.27,.65,.226],[_*.282,.606,.413],[_*.282,.764,.413],[_*.27,.816,.226],Ie,g(n+(a-n)*.82,a));for(let x of[-1.772,1.67]){let m=_*(x<0?1.091:1.119),f=r.v([m,.394,x],Ie);l.push(f);for(let T=0;T<=14;T++){let S=T*Math.PI/7,M=r.v([m,.394+.347*Math.cos(S),x+.347*Math.sin(S)],Ie);T&&r.idx.push(f,M-1,M)}}}let c=r.mesh(i.decal),u=c.geometry,d=!1,h;return c.userData.update=_=>{if(d===_.drs&&h===_.tyre)return;let g=u.userData.source;if(d!==_.drs){d=_.drs;let x=u.attributes.position;for(let m=0;m<4;m++){let f=d?m<2?.883:.954:m<2?.76:.97,T=d?m<2?2.51:2.31:2.445;x.setY(m,f),x.setZ(m,T),g&&(g[m*8+1]=f,g[m*8+2]=T)}x.needsUpdate=!0}if(h!==_.tyre){h=_.tyre;let[x,m,f,T]=h==="Hard"?it.hardWheel:it.wheel,S=u.attributes.uv;for(let M of l)for(let w=-1;w<=14;w++){let A=w*Math.PI/7,L=M+1+w,P=(f+x)*.5+(w<0?0:.48*(f-x)*Math.sin(A)),v=(T+m)*.5+(w<0?0:.48*(T-m)*Math.cos(A));S.setXY(L,P,v),g&&(g[L*8+6]=P,g[L*8+7]=v)}S.needsUpdate=!0}g&&(u.userData.revision=(u.userData.revision||0)+1)},c.userData.update(e),c}function cl(i){let e=new ft;e.box(0,.28,0,1.52,.315,3.85,i),e.box(0,.57,.1,.541,.57,2.56,i),e.box(0,.843,2.02,1.3,.293,.23,i),e.box(0,.15,-2.27,2.12,.134,.443,i),e.box(0,.11,.07,1.78,.1,3.5,ci),e.box(0,.33,2.17,.128,.17,.16,16727097);for(let t of[-.91,.91]){e.box(t*.5,.59,1.98,.09,.58,.13,Zt);for(let r of[-1.65,1.69])e.rod([t-.207,.388,r],[t+.207,.388,r],.383,3157301,9),e.rod([0,.3,r],[t,.3,r],.065,Zt,3)}return e}function fl(i=!1,e=!1){let t=document.createElement("canvas");t.width=128,t.height=128;let r=t.getContext("2d"),n=ai(954),o=i?"255,23,7":"167,201,255";function a(s,l){let c=r.createRadialGradient(64,64,0,64,64,s);for(let[u,d]of[[0,1],[.07,.85],[.18,.43],[.4,.16],[.7,.054],[1,0]])c.addColorStop(u,"rgba("+o+","+d*l+")");r.fillStyle=c,r.fillRect(0,0,128,128)}if(a(64,e?.99:.91),e){r.globalCompositeOperation="destination-out";for(let s=0;s<128;s++)r.fillStyle="rgba(0,0,0,"+n()**2*.83+")",r.fillRect(0,s,128,1)}else r.translate(0,64),r.scale(1,.064),r.translate(0,-64),a(64,.98);return t}var p0=Math.PI,m0=p0/180,st=new O,dl=new ct,g0=new Yi;function Wn(i,e,t,r=0,n=0,o=0){i.position.set(t.x,t.y+.037+o,t.z),i.rotation.set(Math.atan(t.grade),t.yaw+r-n,-t.bank,"YXZ")}function _0(i){let e=i.plain.clone();return e.onBeforeCompile=r=>{let n=He.color_vertex.replace("vColor.xyz *= instanceColor.xyz;",`
    if(vColor.r > 2.0*vColor.g) vColor.xyz = vColor.rrr * instanceColor.xyz;
    else if(vColor.g > 2.0*vColor.r && vColor.b > 2.0*vColor.r) vColor.xyz = vColor.ggg * wingPaint;
    else if(vColor.g > 2.0*vColor.r) vColor.xyz = vColor.ggg * coverPaint;
    else if(vColor.b > 2.0*vColor.r) vColor.xyz = vColor.bbb * flashPaint;
  `);r.vertexShader=`attribute vec3 coverPaint;
attribute vec3 wingPaint;
attribute vec3 flashPaint;
`+r.vertexShader.replace("#include <color_vertex>",n)},[zn(i,16711680,.5).children[0],zn(i,16711680,1).children[0],cl(16711680).mesh(e)].map(r=>{let n=rl(r,e,19);for(let o of["coverPaint","flashPaint","wingPaint"])n.geometry.setAttribute(o,new br(new Float32Array(57),3).setUsage(ur));return n})}var Fh=class{constructor(){this.renderer=new os(document.getElementById("view")),this.onboard=!1,this.onCar=!1,this.mirrors=new ns,this.shiftLights=0,this.scene=new Lo,this.camera=new Ut(52,1,.25,500),this.sky=document.getElementById("sky").getContext("2d",{alpha:!1}),this.fx=document.getElementById("fx").getContext("2d"),this.mist=document.createElement("canvas"),this.mist.width=this.mist.height=64;let e=this.mist.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,31);t.addColorStop(0,"#e8f6ff48"),t.addColorStop(.5,"#dceeff1a"),t.addColorStop(1,"#d5eaff00"),e.fillStyle=t,e.fillRect(0,0,64,64),this.startCount=0,this.headlight=fl(),this.tail=fl(!0),this.reflection=fl(!0,!0),this.loc={},this.ahead={},this.behind={},this.bot={},this.shake=0,this.open=0,this.particles=Array.from({length:96},()=>({x:0,y:0,vx:0,vy:0,life:0})),this.cursor=0,this.lens=new gi,this.combined=new je,this.ball=new Xt(new O,3.45)}async init(e){if(this.initialized||(await this.renderer.init(),this.initialized=!0),this.m){let o=new Set(Object.values(this.m).filter(s=>s?.isMaterial));this.scene.traverse(s=>{s.material&&o.add(s.material),s.isInstancedMesh&&s.dispose(),s.geometry?.dispose()});let a=new Set;for(let s of o)s.map&&a.add(s.map),s.envMap&&a.add(s.envMap),s.dispose();for(let s of a)s.dispose();this.scene.clear(),this.renderer.clearScene(),this.skyTexture=null,this.track=this.field=this.instances=this.mechanic=this.player=this.m=null}this.accelerated=!!this.renderer.gpu;let t=this.m=await Th(e.p,this.accelerated);this.track=Dh(t,e.p.color,!this.accelerated),this.scene.add(this.track.world),this.mechanic=Lh(t,e.p.color,ui[e.p.team].trim),this.scene.add(this.mechanic.team),this.player=zn(t,e.p.color,0,"Soft",e.p),this.cockpit=bh(t,e.p),this.cockpit.visible=!1,this.player.add(this.cockpit),this.scene.add(this.player),this.onCar=!1,this.accelerated&&(this.sun=new Oo(16774361,2.05),this.sun.position.set(4,9,-2),this.fill=new No(13952511,5326949,1.08),this.scene.add(this.sun,this.fill),this.instances=_0(t),this.scene.add(...this.instances));let r=Uh(t),n=new Map;this.shadows=this.accelerated?rl(r,t.alpha,e.cars.length):null,this.shadows&&(this.shadows.renderOrder=1,this.scene.add(this.shadows)),this.field=e.cars.map(o=>{let a=this.shadows?new ct:r.clone(),s={mark:a,color:new Te(o.color),level:2,cover:new Te(Rr[o.team][6]),flash:new Te(ui[o.team].trim),wing:new Te(Rr[o.team][7])};if(this.shadows||this.scene.add(a),o!==e.p){let l=Ih(t,o);s.mount=new Kt,s.mount.add(l),this.scene.add(s.mount),s.plate=l,this.accelerated||(n.has(o.color)||n.set(o.color,[zn(t,o.color,.5,"Soft",o),zn(t,o.color,1,"Soft",o),cl(o.color).mesh(t.plain)]),s.models=n.get(o.color).map(c=>c.clone()),this.scene.add(...s.models))}return s}),this.accelerated&&this.scene.traverse(o=>{o.geometry&&delete o.geometry.userData.source}),this.resize(),this.reset(e)}reset(e){for(let t of this.particles)t.life=0;for(let t of this.field)t.level=2;this.cursor=0,this.open=0,this.camX=e.p.x,this.boost=0,this.far=this.accelerated?e.rain?335:540:e.rain?265:376,this.scene.fog=new Do(e.night?e.rain?4740203:3357281:e.rain?10199469:Dt.id==="yas"?15052704:12506079,.16*this.far,this.far),this.camera.far=this.far+24,this.camera.updateProjectionMatrix(),(this.skyTexture==null||this.previousWet!==e.rain||this.previousNight!==e.night)&&(this.skyTexture=x0(this.m.sky,e.rain,e.night)),this.previousNight=e.night,this.sun&&(this.sun.color.setHex(e.night?14806271:16773068),this.sun.intensity=e.night?1.45:2.2),document.body.classList.toggle("night",e.night),this.previousWet=e.rain,e.rain&&!this.rainFX&&(this.rainFX=new rs),this.track.light(e.night,e.rain),this.track.world.traverse(t=>{(t.material===this.m.wet||t.material===this.m.road)&&(t.material=e.rain?this.m.wet:this.m.road)}),document.body.classList.toggle("rain",e.rain)}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.resize();for(let r of[this.sky,this.fx])r.canvas.width=e,r.canvas.height=t}draw(e,t,r=1){let n=this.renderer.quality,o=e.p,a=pr(o.prevS,o.s,r),s=pr(o.prevX,o.x,r),l=this.camera,c=ve(a,s,this.loc),u=l.aspect,d=o.v/350,h=e.pit==="stop";this.camX=pr(this.camX,Je(o.x,-8.3,e.pit?18:8.3),1-Math.exp(-9*t)),this.boost=pr(this.boost,e.drs?1:0,1-Math.exp(-t*4.7));let _=7.15+.57*d+Math.max(0,1.07-u)*3.9,g=ve(a+Je(o.v*.022,2.5,8),0,this.ahead),x=c.yaw+Math.atan2(Math.sin(g.yaw-c.yaw),Math.cos(g.yaw-c.yaw))*.39,m=Je(2.82-(u-1.4)*.34,2.57,3.1)+.24*d,f=e.flash*Je(o.v/160,.24,1),T=Je(this.camX-o.x,-1.5,1.5);l.position.set(c.x+Math.sin(x)*_-c.fz*T,c.y+m-_*c.grade+f*(Math.random()-.5),c.z+Math.cos(x)*_+c.fx*T);let S=0;if(!e.pit&&Math.abs(o.x)>6.5){let y=ve(o.s-_,0,this.behind),U=(l.position.z-y.z)*y.fx-(l.position.x-y.x)*y.fz,B=Je(U,-9.74,9.74)-U;l.position.x-=y.fz*B,l.position.z+=y.fx*B,S=Math.atan2(B,_)}let M=.207+(u<1?.018:0);l.rotation.set(-M+Math.atan(c.grade),x+S-.026*e.steer+f*(Math.random()-.5)*.021,Je(c.k*o.v/530,-.011,.011)+e.steer*.009,"YXZ");let w=Je(54+(1.68-u)*4,52,63)+3.6*d+this.boost*2;this.track.show(a,c,this.far,o.v,n),this.mechanic.update(e);let A=this.player;A.userData.compound(e.tyre);let L=Je(o.vx/(Math.max(60,o.v)/3.6)*.55,-.15,.15)+e.slip*.047;e.pit&&(L=0),Wn(A,o,c,e.spinYaw,L,h?.12*Math.min(1,e.stop*4,(2.2-e.stop)*4):0);let P=e.night?this.track.illumination(a,s):1;this.accelerated?(this.m.paint.envMapIntensity=.78+P*.53,this.m.trim.color.setScalar(.62+P*.47)):(!this.onboard||h||e.spin)&&A.userData.polish(c.yaw+e.spinYaw,P),A.rotation.z=-c.bank+Je(-c.k*o.v/210,-.035,.035)+e.steer*.026,this.open=pr(this.open,e.drs?1:0,1-Math.exp(-t*10)),A.userData.wing.rotation.x=-1.43*this.open,A.userData.rear.visible=!!(o.braking||(e.rain||e.pit)&&e.time%1<.43);let v=h?Math.sin(Math.PI*Je((2.2-e.stop-.39)/1.37,0,1)):0,p=Je(o.v/210,0,1)*(.011*Math.sin(a*1.65)+.006*Math.sin(a*2.17));A.position.y+=p;for(let y of A.userData.rotors){let[U,B,k]=y.userData.center;y.position.set(U+Math.sign(U)*v*.405,B-p,k),y.children[1].rotation.x=-a/.382,y.rotation.y=k<0?-e.steer*(.3-.17*d):0}let R=this.onboard&&!e.spin&&!h;if(this.onCar!==R){for(let y of this.particles)y.life=0;this.onCar=R;for(let y of A.children){let U=y.userData.center?.[2]<0;y!==A.userData.rear&&(y.visible=y===this.cockpit?R:!R||U)}}if(R){A.userData.rear.visible=!1,x=A.rotation.y;let y=Je((1.28-u)/.86,0,1);w=61+y*30+d*3+this.boost*1.6,M=.197-.073*y,l.position.set(0,1.386+.08*y,.295+.17*y).applyQuaternion(A.quaternion).add(A.position),l.rotation.set(A.rotation.x-M,x,A.rotation.z,"YXZ")}Math.abs(w-l.fov)>.02&&(l.fov=w,l.updateProjectionMatrix()),st.copy(l.position).sub(A.position).applyQuaternion(g0.copy(A.quaternion).invert());for(let y of A.userData.rotors){let{x:U,z:B}=y.position,k=y.rotation.y,W=(st.x-U)*Math.cos(k)-(st.z-B)*Math.sin(k);y.children[1].visible=Math.sign(U)*W>(B<0?.17:.22)}if(l.updateMatrixWorld(),this.combined.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),this.lens.setFromProjectionMatrix(this.combined),this.accelerated)for(let y of this.instances)y.count=0;for(let y of e.cars){let U=this.field[y.id];if(y===o){Wn(U.mark,y,c,e.spinYaw,L);continue}let B=pr(y.prevS,y.s,r),k=ii(B-a),W=k>=-8&&k<this.far-12,K=this.bot;W&&(ve(B,pr(y.prevX,y.x,r),K),this.ball.center.set(K.x,K.y+.4,K.z),W=this.lens.intersectsSphere(this.ball)),U.level=fc(U.level,this.accelerated?k:k+Math.max(0,k-16)*.48,n.level);let V=U.level;if(!this.accelerated)for(let te=0;te<3;te++)U.models[te].visible=W&&V===te;if(U.mark.visible=W&&k<n.near*.55,U.mount.visible=W&&V===0,!W)continue;let ee=Je(y.vx/Math.max(20,y.v/3.6),-.1,.1);if(this.accelerated){let te=this.instances[V];Wn(dl,y,K,0,ee),dl.updateMatrix();let _e=te.geometry.attributes,Ae=te.count++;te.setMatrixAt(Ae,dl.matrix),te.setColorAt(Ae,U.color),_e.coverPaint.setXYZ(Ae,U.cover.r,U.cover.g,U.cover.b),_e.flashPaint.setXYZ(Ae,U.flash.r,U.flash.g,U.flash.b),_e.wingPaint.setXYZ(Ae,U.wing.r,U.wing.g,U.wing.b)}else Wn(U.models[V],y,K,0,ee);U.mount.visible&&(Wn(U.mount,y,K,0,ee),U.plate.userData.update(y)),U.mark.visible&&Wn(U.mark,y,K,0,ee)}if(this.shadows){let y=this.shadows;y.count=0;for(let U of this.field)U.mark.visible&&(U.mark.updateMatrix(),y.setMatrixAt(y.count++,U.mark.matrix));y.instanceMatrix.needsUpdate=!0}if(this.accelerated){for(let y of this.instances)if(y.visible=!!y.count,y.count){let U=y.geometry.attributes;y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0,U.coverPaint.needsUpdate=U.flashPaint.needsUpdate=U.wingPaint.needsUpdate=!0}}this.paintSky(x,M-Math.atan(c.grade),l.fov),this.renderer.render(this.scene,l),this.effects(e,t,A)}paintSky(e,t,r){let n=this.sky,o=n.canvas.width,a=n.canvas.height,s=this.skyTexture,l=a/(2*Math.tan(r*m0/2)),c=a*.5-Math.tan(t)*l,u=Math.ceil(l*5.14),d=u*.5,h=-(.515-(e+1.434)/6.2832)*u+o*.5,_=c-d*.5;for(let g=-1;g<=1;g++){let x=Math.floor(h+g*u);if(x<o&&x+u>=0){let m=Math.max(0,x),f=Math.min(o,Math.ceil(x+u)),T=Math.ceil(a*.62);n.drawImage(s,(m-x)*s.width/u,-_*s.height/d,(f-m+.4)*s.width/u,T*s.height/d,m,0,f-m+.4,T)}}}effects(e,t,r){let n=this.fx,o=n.canvas.width,a=n.canvas.height,s=this.renderer.quality.effects;if(n.clearRect(0,0,o,a),this.onCar&&this.mirrors.draw(this,e),e.rain&&this.rainFX.draw(this,e,t),n.globalCompositeOperation="lighter",this.startCount){let l=ve(5.87,0,this.bot);for(let c=0;c<this.startCount;c++){let u=(c-2)*.83;st.set(l.x-l.fz*u,l.y+5.16-u*l.bank,l.z+l.fx*u).project(this.camera);let d=(st.x+1)*o*.5,h=(1-st.y)*a*.5,_=a*this.camera.projectionMatrix.elements[5]/(this.onCar?168:182);n.drawImage(this.tail,d-2.5*_,h-3*_,_*5,_*6),n.fillStyle="#ff3931",n.fillRect(d-.218*_,h-.5*_,_*.436,_)}}if(e.night)for(let l of this.track.chunks){if(!l.base.visible)continue;let c=ii(l.s-e.p.s);if(!(c<-56||c>268))for(let u of l.lamps){if(st.fromArray(u).project(this.camera),st.z>=1||st.z<0||Math.abs(st.x)>1.09||Math.abs(st.y)>1.18)continue;let d=(st.x+1)*o/2,h=(1-st.y)*a/2,_=a*Je(8.6*(1-st.z)/.5+8.6/this.far,.014,.128);n.globalAlpha=e.rain?.99:.8,n.drawImage(this.headlight,d-_*1.7,h-_,_*3.4,_*2)}}for(let l of e.cars){let c=l===e.p;if(c?!r.userData.rear.visible:!l.braking&&!(e.rain&&(e.time+l.id*.19)%1<.42))continue;let u=c?0:ii(l.s-e.p.s);if(c&&e.spin||!c&&(u<4.6||u>54||!this.field[l.id].mark.visible))continue;if(c)st.set(0,.3,2.51).applyMatrix4(r.matrixWorld);else{let x=ve(l.s-2.46,l.x,this.bot);st.set(x.x,x.y+.34,x.z)}if(st.project(this.camera),st.z>=1||st.z<0||Math.abs(st.x)>1.06)continue;let d=(st.x+1)*o/2,h=(1-st.y)*a/2,_=a*((1-st.z)*2+1/this.camera.far)*this.camera.projectionMatrix.elements[5]*.5,g=_*(e.rain?.52:.36);if(n.globalAlpha=e.rain?.98:.8,n.drawImage(this.tail,d-g,h-g,g*2,g*2),c||(n.fillStyle="#ff402b",n.fillRect(d-.039*_,h-.056*_,.078*_,.112*_)),e.rain||c&&e.night){n.globalAlpha=e.rain?.95:.24;let x=h+_*(e.rain?.35:.27);n.drawImage(this.reflection,d-g*.63,x-g*.55,g*1.26,g*(e.rain?2.1:.77))}if(c&&s>.55)for(let x=-1;x<=1;x+=2)st.set(.599*x,.783,2.487).applyMatrix4(r.matrixWorld).project(this.camera),n.globalAlpha=.63,n.drawImage(this.tail,(st.x+1)*o/2-g*.41,(1-st.y)*a/2-g*.6,g*.82,g*1.2)}if(n.globalAlpha=1,!this.onCar&&(e.sparks||e.flash>.2))for(let l=0;l<Math.min(11,t*285)*s;l++){let c=Math.random()<.5?-1:1;st.set(c*(.24+Math.random()*.52),.132,2.46).applyMatrix4(r.matrixWorld).project(this.camera);let u=this.particles[this.cursor++%this.particles.length];u.x=(st.x+1)*o/2,u.y=(1-st.y)*a/2,u.vx=c*(.12+Math.random()*.57)*a,u.vy=(Math.random()-.72)*a,u.life=.14+Math.random()*.19}n.lineWidth=Math.max(1.05,a*.0025);for(let l=this.particles.length-1;l>=0;l--){let c=this.particles[l];c.life<=0||(n.globalAlpha=Math.min(1,c.life*14),c.life>.15&&s>.55&&n.drawImage(this.tail,c.x-a*.015,c.y-a*.015,a*.03,a*.03),n.strokeStyle=c.life>.21?"#fff4a7":c.life>.12?"#ffb129":"#fc4b0e",n.beginPath(),n.moveTo(c.x,c.y),c.x+=c.vx*t,c.y+=c.vy*t,c.vy+=3.6*a*t,c.life-=t,n.lineTo(c.x+.018*c.vx,c.y+.018*c.vy),n.stroke())}if(n.globalAlpha=1,n.globalCompositeOperation="source-over",e.flash>0){let l=n.createRadialGradient(o*.5,a*.5,a*.22,o*.5,a*.5,o*.56);l.addColorStop(0,"rgba(255,25,8,0)"),l.addColorStop(1,"rgba(255,25,8,"+e.flash+")"),n.fillStyle=l,n.fillRect(0,0,o,a)}}};function x0(i,e,t){let r=document.createElement("canvas");r.width=2048,r.height=1024;let n=r.getContext("2d");n.scale(2/3,2/3),n.filter=e?"saturate(.17) brightness(.77) contrast(1.17)":"saturate(1.3) contrast(1.1)",n.drawImage(i,0,0,3072,1536),n.filter="none";let o=n.createLinearGradient(0,405,0,790);if((t?e?["#080d1aef","#111c39ed","#29314ee8","#697688ff"]:["#060922f8","#131f4cf4","#423c77f7","#ad648afb"]:e?["#1e25486b","#263b565e","#8290a8bb","#a3a8bb"]:Dt.id==="yas"?["#1b175496","#62337075","#f755307e","#ffbb83ed"]:["#1b4d83b0","#468fd7a7","#8cb1dca1","#c5dcebe8"]).forEach((u,d)=>o.addColorStop([0,.47,.84,1][d],u)),n.fillStyle=o,n.fillRect(0,0,3072,1536),t&&!e){let u=ai(1123);for(let h=0;h<930;h++)n.globalAlpha=.15+.6*u(),n.fillStyle="#eef4ff",n.fillRect(u()*3072,390+u()*310,1.15,1.15);n.globalAlpha=1;let d=n.createRadialGradient(1745,638,2,1745,638,92);d.addColorStop(0,"#fff8e6"),d.addColorStop(.13,"#f4f2fa"),d.addColorStop(.145,"#dfeaff77"),d.addColorStop(1,"#afcfff00"),n.fillStyle=d,n.fillRect(1644,530,210,210)}if(!e&&!t){let u=n.createRadialGradient(1612,701,0,1612,701,203);u.addColorStop(0,"#fffbee"),u.addColorStop(.055,"#fffcea"),u.addColorStop(.067,"#ffec98"),u.addColorStop(.22,"#ff9f247e"),u.addColorStop(1,"#fe800000"),n.fillStyle=u,n.fillRect(1350,480,530,456)}let s=ai(594),l=Dt.id==="yas",c=Dt.id==="spielberg";for(let u=0;u<3;u++){let d=c?117:l?19:Dt.id==="monza"?36:71,h=t?["#4343699f","#262e59cc","#131834da"]:e?["#727f954d","#62778a68","#515d7280"]:l?["#986e7e44","#82627d70","#68567669"]:["#6377a044","#516b8b63","#38547080"];n.fillStyle=h[u],n.beginPath(),n.moveTo(0,1024);for(let _=0;_<=768;_++){let g=_*2*Math.PI/768,x=783+u*9-d*(.47+.19*Math.sin(7*g+u)+.23*Math.cos(13*g-u)+.08*Math.sin(24*g)+.04*Math.cos(83*g)-.07*s());if(n.lineTo(_*4,x),l&&_%3===0){let m=s()**2*40+u*3;n.fillRect(_*4,x-m,6+s()*12,m+5),m>28&&(n.fillRect(_*4+4,x-m-7,1,7),n.fillStyle="#ffddb99a",n.fillRect(_*4+4,x-m-8,1,1),n.fillStyle=h[u])}}n.lineTo(3072,1024),n.closePath(),n.fill()}if(t&&l){let u=ai(569);for(let d=0;d<210;d++){let h=u()*3072,_=768-u()**3*94,g=8+u()*25;n.fillStyle=u()<.6?"#19203e":"#212951",n.fillRect(h,_,g,165),n.fillStyle=u()<.72?"#72defb":"#ff76b4",n.fillRect(h,_,g,1.6);for(let x=_+4;x<786;x+=5)for(let m=h+2;m<h+g-2;m+=4)u()<.58||(n.fillStyle=u()<.57?"#f9d290":"#a4cefe",n.fillRect(m,x,1.85,1.9))}}return r}export{Fh as View};
