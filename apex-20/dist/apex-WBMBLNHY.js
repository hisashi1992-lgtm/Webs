import{$ as Qi,$a as Wr,$b as Ui,A as Ka,Aa as On,Ab as so,B as Za,Ba as Kt,Bb as lo,Bc as zl,C as Ja,Ca as ko,Cb as co,Cc as kl,D as il,Da as Ti,Db as fo,E as Bi,Ea as Dt,Eb as uo,F as rl,Fa as Wo,Fb as Pl,G as nl,Ga as Xo,Gb as Dl,H as ol,Ha as Gi,Hb as Jo,I as al,Ia as Or,Ib as Ll,J as sl,Ja as oi,Jb as pi,K as ll,Ka as Nt,Kb as Et,L as cl,La as Li,Lb as bi,M as fl,Ma as Br,Mb as _r,N as Un,Na as Gr,Nb as Ke,O as In,Oa as Hi,Ob as xr,P as ul,Pa as qo,Pb as Qa,Q as dl,Qa as Yo,Qb as Ul,R as hl,Ra as jo,Rb as Il,S as pl,Sa as Ko,Sb as Fl,T as ml,Ta as Lt,Tb as $o,U as gl,Ua as Vi,Ub as Nl,V as _l,Va as zi,Vb as Ol,W as xl,Wa as Hr,Wb as Bl,X as vl,Xa as Vr,Xb as Gl,Y as Fo,Ya as Zo,Yb as es,Z as No,Za as zr,Zb as jr,_ as Oo,_a as kr,_b as ts,aa as Bo,ab as Xr,ac as Qo,b as Ir,ba as Go,bb as qr,bc as qe,c as Do,ca as Ho,cb as Yr,da as Vo,db as Bn,e as Lo,ea as zo,eb as Gn,ec as ea,f as Ln,fa as Sl,fb as Hn,fc as Vt,g as Pi,ga as Ml,gb as Vn,h as dt,ha as hi,hb as zn,i as $s,ia as El,ib as kn,ic as Tt,j as Uo,ja as Tl,jb as Wn,jc as is,k as Fr,ka as bl,kb as Xn,kc as Hl,l as jt,la as yl,lb as qn,lc as tr,m as Nr,ma as Al,mb as Yn,mc as Ii,n as N,na as Rl,nb as jn,o as He,oa as wl,ob as Kn,oc as ta,p as Qs,pa as $a,pb as Zn,q as ja,qa as Mi,qb as Jn,qc as ho,r as el,ra as Di,rb as $n,rc as ki,s as Io,sa as mr,sb as Qn,sc as Rt,t as tl,ta as Fn,tb as eo,u as Si,ua as er,ub as to,uc as ir,v as ni,va as gr,vb as io,w as ht,wa as Ei,wb as ro,wc as Ce,x as Ht,xa as Nn,xb as no,xc as Vl,y as di,ya as At,yb as oo,z as Oi,za as Cl,zb as ao,zc as ia}from"./apex-NTVI2WIA.js";var Qt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let n=r[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let n=r.slice(0);for(let o=0,a=n.length;o<a;o++)n[o].call(this,e);e.target=null}}};var Ue=class i{constructor(e,t,r,n,o,a,s,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,n,o,a,s,l,c)}set(e,t,r,n,o,a,s,l,c){let f=this.elements;return f[0]=e,f[1]=n,f[2]=s,f[3]=t,f[4]=o,f[5]=l,f[6]=r,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,n=t.elements,o=this.elements,a=r[0],s=r[3],l=r[6],c=r[1],f=r[4],m=r[7],h=r[2],p=r[5],x=r[8],M=n[0],d=n[3],u=n[6],y=n[1],R=n[4],T=n[7],D=n[2],S=n[5],A=n[8];return o[0]=a*M+s*y+l*D,o[3]=a*d+s*R+l*S,o[6]=a*u+s*T+l*A,o[1]=c*M+f*y+m*D,o[4]=c*d+f*R+m*S,o[7]=c*u+f*T+m*A,o[2]=h*M+p*y+x*D,o[5]=h*d+p*R+x*S,o[8]=h*u+p*T+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*s*c-r*o*f+r*s*l+n*o*c-n*a*l}invert(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],f=e[8],m=f*a-s*c,h=s*l-f*o,p=c*o-a*l,x=t*m+r*h+n*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=m*M,e[1]=(n*c-f*r)*M,e[2]=(s*r-n*a)*M,e[3]=h*M,e[4]=(f*t-n*l)*M,e[5]=(n*o-s*t)*M,e[6]=p*M,e[7]=(r*l-c*t)*M,e[8]=(a*t-r*o)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,n,o,a,s){let l=Math.cos(o),c=Math.sin(o);return this.set(r*l,r*c,-r*(l*a+c*s)+a+e,-n*c,n*l,-n*(-c*a+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(rs.makeScale(e,t)),this}rotate(e){return this.premultiply(rs.makeRotation(-e)),this}translate(e,t){return this.premultiply(rs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let n=0;n<9;n++)if(t[n]!==r[n])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rs=new Ue;function ra(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xl(){let i=Kr("canvas");return i.style.display="block",i}var Wl={};function rr(i){i in Wl||(Wl[i]=!0,console.warn(i))}function ql(i,e,t){return new Promise(function(r,n){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:r()}}setTimeout(o,t)})}var Yl=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){let i={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(n,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ke&&(n.r=yi(n.r),n.g=yi(n.g),n.b=yi(n.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===pi?_r:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,a){return n.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,o){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(n,o)},toWorkingColorSpace:function(n,o){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(n,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[bi]:{primaries:e,whitePoint:r,transfer:_r,toXYZ:Yl,fromXYZ:jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:r,transfer:Ke,toXYZ:Yl,fromXYZ:jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var Xe=ph();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zr,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Zr===void 0&&(Zr=Kr("canvas")),Zr.width=e.width,Zr.height=e.height;let n=Zr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=Zr}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),o=n.data;for(let a=0;a<o.length;a++)o[a]=yi(o[a]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(yi(t[r]/255)*255):t[r]=yi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var mh=0,nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?o.push(ns(n[a].image)):o.push(ns(n[a]))}else o=ns(n);r.url=o}return t||(e.images[this.uuid]=r),r}};function ns(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gh=0,os=new N,pt=class i extends Qt{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,r=Ei,n=Ei,o=Kt,a=Ti,s=Lt,l=Dt,c=i.DEFAULT_ANISOTROPY,f=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Pi(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(os).x}get height(){return this.source.getSize(os).y}get depth(){return this.source.getSize(os).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$a)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pt.DEFAULT_IMAGE=null;pt.DEFAULT_MAPPING=$a;pt.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(e=0,t=0,r=0,n=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,n){return this.x=e,this.y=t,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*n+a[12]*o,this.y=a[1]*t+a[5]*r+a[9]*n+a[13]*o,this.z=a[2]*t+a[6]*r+a[10]*n+a[14]*o,this.w=a[3]*t+a[7]*r+a[11]*n+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,n,o,l=e.elements,c=l[0],f=l[4],m=l[8],h=l[1],p=l[5],x=l[9],M=l[2],d=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(m-M)<.01&&Math.abs(x-d)<.01){if(Math.abs(f+h)<.1&&Math.abs(m+M)<.1&&Math.abs(x+d)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,T=(p+1)/2,D=(u+1)/2,S=(f+h)/4,A=(m+M)/4,P=(x+d)/4;return R>T&&R>D?R<.01?(r=0,n=.707106781,o=.707106781):(r=Math.sqrt(R),n=S/r,o=A/r):T>D?T<.01?(r=.707106781,n=0,o=.707106781):(n=Math.sqrt(T),r=S/n,o=P/n):D<.01?(r=.707106781,n=.707106781,o=0):(o=Math.sqrt(D),r=A/o,n=P/o),this.set(r,n,o,t),this}let y=Math.sqrt((d-x)*(d-x)+(m-M)*(m-M)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(d-x)/y,this.y=(m-M)/y,this.z=(h-f)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(dt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var oa=class extends Qt{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let n={width:e,height:t,depth:r.depth},o=new pt(n);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=r,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ei=class extends oa{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}};var Jr=class extends pt{constructor(e=null,t=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=At,this.minFilter=At,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends pt{constructor(e=null,t=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=At,this.minFilter=At,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let o=r.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(o,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),sa.copy(r.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let n=e.children;for(let o=0,a=n.length;o<a;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),la.subVectors(this.max,po),$r.subVectors(e.a,po),Qr.subVectors(e.b,po),en.subVectors(e.c,po),or.subVectors(Qr,$r),ar.subVectors(en,Qr),Sr.subVectors($r,en);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Sr.z,Sr.y,or.z,0,-or.x,ar.z,0,-ar.x,Sr.z,0,-Sr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Sr.y,Sr.x,0];return!as(t,$r,Qr,en,la)||(t=[1,0,0,0,1,0,0,0,1],!as(t,$r,Qr,en,la))?!1:(ca.crossVectors(or,ar),t=[ca.x,ca.y,ca.z],as(t,$r,Qr,en,la))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new N,new N,new N,new N,new N,new N,new N,new N],Ai=new N,sa=new mi,$r=new N,Qr=new N,en=new N,or=new N,ar=new N,Sr=new N,po=new N,la=new N,ca=new N,Mr=new N;function as(i,e,t,r,n){for(let o=0,a=i.length-3;o<=a;o+=3){Mr.fromArray(i,o);let s=n.x*Math.abs(Mr.x)+n.y*Math.abs(Mr.y)+n.z*Math.abs(Mr.z),l=e.dot(Mr),c=t.dot(Mr),f=r.dot(Mr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>s)return!1}return!0}var _h=new mi,mo=new N,ss=new N,zt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):_h.setFromPoints(e).getCenter(r);let n=0;for(let o=0,a=e.length;o<a;o++)n=Math.max(n,r.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(mo,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(ss)),this.expandByPoint(mo.copy(e.center).sub(ss))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Xi=new N,ls=new N,fa=new N,sr=new N,cs=new N,ua=new N,fs=new N,da=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){ls.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(ls);let o=e.distanceTo(t)*.5,a=-this.direction.dot(fa),s=sr.dot(this.direction),l=-sr.dot(fa),c=sr.lengthSq(),f=Math.abs(1-a*a),m,h,p,x;if(f>0)if(m=a*l-s,h=a*s-l,x=o*f,m>=0)if(h>=-x)if(h<=x){let M=1/f;m*=M,h*=M,p=m*(m+a*h+2*s)+h*(a*m+h+2*l)+c}else h=o,m=Math.max(0,-(a*h+s)),p=-m*m+h*(h+2*l)+c;else h=-o,m=Math.max(0,-(a*h+s)),p=-m*m+h*(h+2*l)+c;else h<=-x?(m=Math.max(0,-(-a*o+s)),h=m>0?-o:Math.min(Math.max(-o,-l),o),p=-m*m+h*(h+2*l)+c):h<=x?(m=0,h=Math.min(Math.max(-o,-l),o),p=h*(h+2*l)+c):(m=Math.max(0,-(a*o+s)),h=m>0?o:Math.min(Math.max(-o,-l),o),p=-m*m+h*(h+2*l)+c);else h=a>0?-o:o,m=Math.max(0,-(a*h+s)),p=-m*m+h*(h+2*l)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,m),n&&n.copy(ls).addScaledVector(fa,h),p}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let r=Xi.dot(this.direction),n=Xi.dot(Xi)-r*r,o=e.radius*e.radius;if(n>o)return null;let a=Math.sqrt(o-n),s=r-a,l=r+a;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,o,a,s,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,h=this.origin;return c>=0?(r=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(r=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),f>=0?(o=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(o=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),r>a||o>n||((o>r||isNaN(r))&&(r=o),(a<n||isNaN(n))&&(n=a),m>=0?(s=(e.min.z-h.z)*m,l=(e.max.z-h.z)*m):(s=(e.max.z-h.z)*m,l=(e.min.z-h.z)*m),r>l||s>n)||((s>r||r!==r)&&(r=s),(l<n||n!==n)&&(n=l),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,r,n,o){cs.subVectors(t,e),ua.subVectors(r,e),fs.crossVectors(cs,ua);let a=this.direction.dot(fs),s;if(a>0){if(n)return null;s=1}else if(a<0)s=-1,a=-a;else return null;sr.subVectors(this.origin,e);let l=s*this.direction.dot(ua.crossVectors(sr,ua));if(l<0)return null;let c=s*this.direction.dot(cs.cross(sr));if(c<0||l+c>a)return null;let f=-s*sr.dot(fs);return f<0?null:this.at(f/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var Kl=new qe,Zl=new Nr,kt=class i{constructor(e=0,t=0,r=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,n=this._order){return this._x=e,this._y=t,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let n=e.elements,o=n[0],a=n[4],s=n[8],l=n[1],c=n[5],f=n[9],m=n[2],h=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-dt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kt.DEFAULT_ORDER="XYZ";var tn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var xh=0,Jl=new N,rn=new Nr,qi=new qe,ha=new N,go=new N,vh=new N,Sh=new Nr,$l=new N(1,0,0),Ql=new N(0,1,0),ec=new N(0,0,1),tc={type:"added"},Mh={type:"removed"},nn={type:"childadded",child:null},us={type:"childremoved",child:null},rt=class i extends Qt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new kt,r=new Nr,n=new N(1,1,1);function o(){r.setFromEuler(t,!1)}function a(){t.setFromQuaternion(r,void 0,!1)}t._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ue}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.multiply(rn),this}rotateOnWorldAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.premultiply(rn),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(Ql,e)}rotateZ(e){return this.rotateOnAxis(ec,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(Ql,e)}translateZ(e){return this.translateOnAxis(ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ha.copy(e):ha.set(e,t,r);let n=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(go,ha,this.up):qi.lookAt(ha,go,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),rn.setFromRotationMatrix(qi),this.quaternion.premultiply(rn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tc),nn.child=e,this.dispatchEvent(nn),nn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mh),us.child=e,this.dispatchEvent(us),us.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tc),nn.child=e,this.dispatchEvent(nn),nn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];o(e.shapes,m)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));n.material=s}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];n.animations.push(o(e.animations,l))}}if(t){let s=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),m=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),f.length>0&&(r.images=f),m.length>0&&(r.shapes=m),h.length>0&&(r.skeletons=h),p.length>0&&(r.animations=p),x.length>0&&(r.nodes=x)}return r.object=n,r;function a(s){let l=[];for(let c in s){let f=s[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let n=e.children[r];this.add(n.clone())}return this}};rt.DEFAULT_UP=new N(0,1,0);rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new N,Yi=new N,ds=new N,ji=new N,on=new N,an=new N,ic=new N,hs=new N,ps=new N,ms=new N,gs=new Qe,_s=new Qe,xs=new Qe,lr=class i{constructor(e=new N,t=new N,r=new N){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,n){n.subVectors(r,t),Ri.subVectors(e,t),n.cross(Ri);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,r,n,o){Ri.subVectors(n,t),Yi.subVectors(r,t),ds.subVectors(e,t);let a=Ri.dot(Ri),s=Ri.dot(Yi),l=Ri.dot(ds),c=Yi.dot(Yi),f=Yi.dot(ds),m=a*c-s*s;if(m===0)return o.set(0,0,0),null;let h=1/m,p=(c*l-s*f)*h,x=(a*f-s*l)*h;return o.set(1-p-x,x,p)}static containsPoint(e,t,r,n){return this.getBarycoord(e,t,r,n,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,r,n,o,a,s,l){return this.getBarycoord(e,t,r,n,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(s,ji.z),l)}static getInterpolatedAttribute(e,t,r,n,o,a){return gs.setScalar(0),_s.setScalar(0),xs.setScalar(0),gs.fromBufferAttribute(e,t),_s.fromBufferAttribute(e,r),xs.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(gs,o.x),a.addScaledVector(_s,o.y),a.addScaledVector(xs,o.z),a}static isFrontFacing(e,t,r,n){return Ri.subVectors(r,t),Yi.subVectors(e,t),Ri.cross(Yi).dot(n)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,n){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,r,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ri.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,n,o){return i.getInterpolation(e,this.a,this.b,this.c,t,r,n,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,n=this.b,o=this.c,a,s;on.subVectors(n,r),an.subVectors(o,r),hs.subVectors(e,r);let l=on.dot(hs),c=an.dot(hs);if(l<=0&&c<=0)return t.copy(r);ps.subVectors(e,n);let f=on.dot(ps),m=an.dot(ps);if(f>=0&&m<=f)return t.copy(n);let h=l*m-f*c;if(h<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(r).addScaledVector(on,a);ms.subVectors(e,o);let p=on.dot(ms),x=an.dot(ms);if(x>=0&&p<=x)return t.copy(o);let M=p*c-l*x;if(M<=0&&c>=0&&x<=0)return s=c/(c-x),t.copy(r).addScaledVector(an,s);let d=f*x-p*m;if(d<=0&&m-f>=0&&p-x>=0)return ic.subVectors(o,n),s=(m-f)/(m-f+(p-x)),t.copy(n).addScaledVector(ic,s);let u=1/(d+M+h);return a=M*u,s=h*u,t.copy(r).addScaledVector(on,a).addScaledVector(an,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},pa={h:0,s:0,l:0};function vs(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ye=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=r,Xe.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=Xe.workingColorSpace){if(e=$s(e,1),t=dt(t,0,1),r=dt(r,0,1),t===0)this.r=this.g=this.b=r;else{let o=r<=.5?r*(1+t):r+t-r*t,a=2*r-o;this.r=vs(a,o,e+1/3),this.g=vs(a,o,e),this.b=vs(a,o,e-1/3)}return Xe.colorSpaceToWorking(this,n),this}setStyle(e,t=Et){function r(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let r=rc[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Xe.workingToColorSpace(Wt.copy(this),e),Math.round(dt(Wt.r*255,0,255))*65536+Math.round(dt(Wt.g*255,0,255))*256+Math.round(dt(Wt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Wt.copy(this),t);let r=Wt.r,n=Wt.g,o=Wt.b,a=Math.max(r,n,o),s=Math.min(r,n,o),l,c,f=(s+a)/2;if(s===a)l=0,c=0;else{let m=a-s;switch(c=f<=.5?m/(a+s):m/(2-a-s),a){case r:l=(n-o)/m+(n<o?6:0);break;case n:l=(o-r)/m+2;break;case o:l=(r-n)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Et){Xe.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,r=Wt.g,n=Wt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,t,r){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(pa);let r=Uo(cr.h,pa.h,t),n=Uo(cr.s,pa.s,t),o=Uo(cr.l,pa.l,t);return this.setHSL(r,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*r+o[6]*n,this.g=o[1]*t+o[4]*r+o[7]*n,this.b=o[2]*t+o[5]*r+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new ye;ye.NAMES=rc;var Eh=0,gi=class extends Qt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Oi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Un,this.blendDst=In,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(r.blending=this.blending),this.side!==ni&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Un&&(r.blendSrc=this.blendSrc),this.blendDst!==In&&(r.blendDst=this.blendDst),this.blendEquation!==Bi&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qa&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(o){let a=[];for(let s in o){let l=o[s];delete l.metadata,a.push(l)}return a}if(t){let o=n(e.textures),a=n(e.images);o.length>0&&(r.textures=o),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=new Array(n);for(let o=0;o!==n;++o)r[o]=t[o].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ki=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bt=new N,ma=new He,Th=0,mt=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Th++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=es,this.updateRanges=[],this.gpuType=Nt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Fr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=jt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,o){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),r=jt(r,this.array),n=jt(n,this.array),o=jt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==es&&(e.usage=this.usage),e}};var sn=class extends mt{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var ln=class extends mt{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var _i=class extends mt{constructor(e,t,r){super(new Float32Array(e),t,r)}};var bh=0,xi=new qe,Ss=new rt,cn=new N,ai=new mi,_o=new mi,Ut=new N,Ot=class i extends Qt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ra(e)?ln:sn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let o=new Ue().getNormalMatrix(e);r.applyNormalMatrix(o),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,r){return xi.makeTranslation(e,t,r),this.applyMatrix4(xi),this}scale(e,t,r){return xi.makeScale(e,t,r),this.applyMatrix4(xi),this}lookAt(e){return Ss.lookAt(e),Ss.updateMatrix(),this.applyMatrix4(Ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cn).negate(),this.translate(cn.x,cn.y,cn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let n=0,o=e.length;n<o;n++){let a=e[n];r.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _i(r,3))}else{let r=Math.min(e.length,t.count);for(let n=0;n<r;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,n=t.length;r<n;r++){let o=t[r];ai.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let r=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];_o.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(ai.min,_o.min),ai.expandByPoint(Ut),Ut.addVectors(ai.max,_o.max),ai.expandByPoint(Ut)):(ai.expandByPoint(_o.min),ai.expandByPoint(_o.max))}ai.getCenter(r);let n=0;for(let o=0,a=e.count;o<a;o++)Ut.fromBufferAttribute(e,o),n=Math.max(n,r.distanceToSquared(Ut));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],l=this.morphTargetsRelative;for(let c=0,f=s.count;c<f;c++)Ut.fromBufferAttribute(s,c),l&&(cn.fromBufferAttribute(e,c),Ut.add(cn)),n=Math.max(n,r.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,n=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*r.count),4));let a=this.getAttribute("tangent"),s=[],l=[];for(let P=0;P<r.count;P++)s[P]=new N,l[P]=new N;let c=new N,f=new N,m=new N,h=new He,p=new He,x=new He,M=new N,d=new N;function u(P,E,g){c.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,g),h.fromBufferAttribute(o,P),p.fromBufferAttribute(o,E),x.fromBufferAttribute(o,g),f.sub(c),m.sub(c),p.sub(h),x.sub(h);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(M.copy(f).multiplyScalar(x.y).addScaledVector(m,-p.y).multiplyScalar(C),d.copy(m).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),s[P].add(M),s[E].add(M),s[g].add(M),l[P].add(d),l[E].add(d),l[g].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,E=y.length;P<E;++P){let g=y[P],C=g.start,B=g.count;for(let G=C,k=C+B;G<k;G+=3)u(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let R=new N,T=new N,D=new N,S=new N;function A(P){D.fromBufferAttribute(n,P),S.copy(D);let E=s[P];R.copy(E),R.sub(D.multiplyScalar(D.dot(E))).normalize(),T.crossVectors(S,E);let C=T.dot(l[P])<0?-1:1;a.setXYZW(P,R.x,R.y,R.z,C)}for(let P=0,E=y.length;P<E;++P){let g=y[P],C=g.start,B=g.count;for(let G=C,k=C+B;G<k;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let h=0,p=r.count;h<p;h++)r.setXYZ(h,0,0,0);let n=new N,o=new N,a=new N,s=new N,l=new N,c=new N,f=new N,m=new N;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),M=e.getX(h+1),d=e.getX(h+2);n.fromBufferAttribute(t,x),o.fromBufferAttribute(t,M),a.fromBufferAttribute(t,d),f.subVectors(a,o),m.subVectors(n,o),f.cross(m),s.fromBufferAttribute(r,x),l.fromBufferAttribute(r,M),c.fromBufferAttribute(r,d),s.add(f),l.add(f),c.add(f),r.setXYZ(x,s.x,s.y,s.z),r.setXYZ(M,l.x,l.y,l.z),r.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)n.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,o),m.subVectors(n,o),f.cross(m),r.setXYZ(h+0,f.x,f.y,f.z),r.setXYZ(h+1,f.x,f.y,f.z),r.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(s,l){let c=s.array,f=s.itemSize,m=s.normalized,h=new c.constructor(l.length*f),p=0,x=0;for(let M=0,d=l.length;M<d;M++){s.isInterleavedBufferAttribute?p=l[M]*s.data.stride+s.offset:p=l[M]*f;for(let u=0;u<f;u++)h[x++]=c[p++]}return new mt(h,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,r=this.index.array,n=this.attributes;for(let s in n){let l=n[s],c=e(l,r);t.setAttribute(s,c)}let o=this.morphAttributes;for(let s in o){let l=[],c=o[s];for(let f=0,m=c.length;f<m;f++){let h=c[f],p=e(h,r);l.push(p)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,l=a.length;s<l;s++){let c=a[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let l in r){let c=r[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,h=c.length;m<h;m++){let p=c[m];f.push(p.toJSON(e.data))}f.length>0&&(n[l]=f,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let n=e.attributes;for(let c in n){let f=n[c];this.setAttribute(c,f.clone(t))}let o=e.morphAttributes;for(let c in o){let f=[],m=o[c];for(let h=0,p=m.length;h<p;h++)f.push(m[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nc=new qe,Er=new da,ga=new zt,oc=new N,_a=new N,xa=new N,va=new N,Ms=new N,Sa=new N,ac=new N,Ma=new N,ct=class extends rt{constructor(e=new Ot,t=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){let s=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,o=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(o&&s){Sa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let f=s[l],m=o[l];f!==0&&(Ms.fromBufferAttribute(m,e),a?Sa.addScaledVector(Ms,f):Sa.addScaledVector(Ms.sub(t),f))}t.add(Sa)}return t}raycast(e,t){let r=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ga.copy(r.boundingSphere),ga.applyMatrix4(o),Er.copy(e.ray).recast(e.near),!(ga.containsPoint(Er.origin)===!1&&(Er.intersectSphere(ga,oc)===null||Er.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(nc.copy(o).invert(),Er.copy(e.ray).applyMatrix4(nc),!(r.boundingBox!==null&&Er.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,r){let n,o=this.geometry,a=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,m=o.attributes.normal,h=o.groups,p=o.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let d=h[x],u=a[d.materialIndex],y=Math.max(d.start,p.start),R=Math.min(s.count,Math.min(d.start+d.count,p.start+p.count));for(let T=y,D=R;T<D;T+=3){let S=s.getX(T),A=s.getX(T+1),P=s.getX(T+2);n=Ea(this,u,e,r,c,f,m,S,A,P),n&&(n.faceIndex=Math.floor(T/3),n.face.materialIndex=d.materialIndex,t.push(n))}}else{let x=Math.max(0,p.start),M=Math.min(s.count,p.start+p.count);for(let d=x,u=M;d<u;d+=3){let y=s.getX(d),R=s.getX(d+1),T=s.getX(d+2);n=Ea(this,a,e,r,c,f,m,y,R,T),n&&(n.faceIndex=Math.floor(d/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){let d=h[x],u=a[d.materialIndex],y=Math.max(d.start,p.start),R=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let T=y,D=R;T<D;T+=3){let S=T,A=T+1,P=T+2;n=Ea(this,u,e,r,c,f,m,S,A,P),n&&(n.faceIndex=Math.floor(T/3),n.face.materialIndex=d.materialIndex,t.push(n))}}else{let x=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let d=x,u=M;d<u;d+=3){let y=d,R=d+1,T=d+2;n=Ea(this,a,e,r,c,f,m,y,R,T),n&&(n.faceIndex=Math.floor(d/3),t.push(n))}}}};function yh(i,e,t,r,n,o,a,s){let l;if(e.side===ht?l=r.intersectTriangle(a,o,n,!0,s):l=r.intersectTriangle(n,o,a,e.side===ni,s),l===null)return null;Ma.copy(s),Ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ma);return c<t.near||c>t.far?null:{distance:c,point:Ma.clone(),object:i}}function Ea(i,e,t,r,n,o,a,s,l,c){i.getVertexPosition(s,_a),i.getVertexPosition(l,xa),i.getVertexPosition(c,va);let f=yh(i,e,t,r,_a,xa,va,ac);if(f){let m=new N;lr.getBarycoord(ac,_a,xa,va,m),n&&(f.uv=lr.getInterpolatedAttribute(n,s,l,c,m,new He)),o&&(f.uv1=lr.getInterpolatedAttribute(o,s,l,c,m,new He)),a&&(f.normal=lr.getInterpolatedAttribute(a,s,l,c,m,new N),f.normal.dot(r.direction)>0&&f.normal.multiplyScalar(-1));let h={a:s,b:l,c,normal:new N,materialIndex:0};lr.getNormal(_a,xa,va,h.normal),f.face=h,f.barycoord=m}return f}var fr=class i extends Ot{constructor(e=1,t=1,r=1,n=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:n,heightSegments:o,depthSegments:a};let s=this;n=Math.floor(n),o=Math.floor(o),a=Math.floor(a);let l=[],c=[],f=[],m=[],h=0,p=0;x("z","y","x",-1,-1,r,t,e,a,o,0),x("z","y","x",1,-1,r,t,-e,a,o,1),x("x","z","y",1,1,e,r,t,n,a,2),x("x","z","y",1,-1,e,r,-t,n,a,3),x("x","y","z",1,-1,e,t,r,n,o,4),x("x","y","z",-1,-1,e,t,-r,n,o,5),this.setIndex(l),this.setAttribute("position",new _i(c,3)),this.setAttribute("normal",new _i(f,3)),this.setAttribute("uv",new _i(m,2));function x(M,d,u,y,R,T,D,S,A,P,E){let g=T/A,C=D/P,B=T/2,G=D/2,k=S/2,W=A+1,X=P+1,$=0,V=0,ce=new N;for(let I=0;I<X;I++){let ee=I*C-G;for(let re=0;re<W;re++){let pe=re*g-B;ce[M]=pe*y,ce[d]=ee*R,ce[u]=k,c.push(ce.x,ce.y,ce.z),ce[M]=0,ce[d]=0,ce[u]=S>0?1:-1,f.push(ce.x,ce.y,ce.z),m.push(re/A),m.push(1-I/P),$+=1}}for(let I=0;I<P;I++)for(let ee=0;ee<A;ee++){let re=h+ee+W*I,pe=h+ee+W*(I+1),Oe=h+(ee+1)+W*(I+1),Ae=h+(ee+1)+W*I;l.push(re,pe,Ae),l.push(pe,Oe,Ae),V+=6}s.addGroup(p,V,E),p+=V,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let r in i[t]){let n=i[t][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=n.clone():Array.isArray(n)?e[t][r]=n.slice():e[t][r]=n}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let r=Zi(i[t]);for(let n in r)e[n]=r[n]}return e}function sc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ta(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var lc={clone:Zi,merge:Xt};var cc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var fc=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Zt=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cc,this.fragmentShader=fc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=sc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}};var fn=class extends rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var ur=new N,uc=new He,dc=new He,yt=class extends fn{constructor(e=50,t=1,r=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ln*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ln*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,uc,dc),t.subVectors(dc,uc)}setViewOffset(e,t,r,n,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,r=2*t,n=this.aspect*r,o=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*n/l,t-=a.offsetY*r/c,n*=a.width/l,r*=a.height/c}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var un=-90,dn=1,ba=class extends rt{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new yt(un,dn,e,t);n.layers=this.layers,this.add(n);let o=new yt(un,dn,e,t);o.layers=this.layers,this.add(o);let a=new yt(un,dn,e,t);a.layers=this.layers,this.add(a);let s=new yt(un,dn,e,t);s.layers=this.layers,this.add(s);let l=new yt(un,dn,e,t);l.layers=this.layers,this.add(l);let c=new yt(un,dn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,n,o,a,s,l]=t;for(let c of t)this.remove(c);if(e===Ui)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qo)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,s,l,c,f]=this.children,m=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,n),e.render(t,o),e.setRenderTarget(r,1,n),e.render(t,a),e.setRenderTarget(r,2,n),e.render(t,s),e.setRenderTarget(r,3,n),e.render(t,l),e.setRenderTarget(r,4,n),e.render(t,c),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,n),e.render(t,f),e.setRenderTarget(m,h,p),e.xr.enabled=x,r.texture.needsPMREMUpdate=!0}};var hn=class extends pt{constructor(e=[],t=Mi,r,n,o,a,s,l,c,f){super(e,t,r,n,o,a,s,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ya=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},n=[r,r,r,r,r,r];this.texture=new hn(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new fr(5,5,5),o=new Zt({name:"CubemapFromEquirect",uniforms:Zi(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ht,blending:di});o.uniforms.tEquirect.value=t;let a=new ct(n,o),s=t.minFilter;return t.minFilter===Ti&&(t.minFilter=Kt),new ba(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,n=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,n);e.setRenderTarget(o)}};var qt=class extends rt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ah={type:"move"},pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let n=null,o=null,a=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let d=t.getJointPose(M,r),u=this._getHandJoint(c,M);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],h=f.position.distanceTo(m.position),p=.02,x=.005;c.inputState.pinching&&h>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,r),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(n=t.getPose(e.targetRaySpace,r),n===null&&o!==null&&(n=o),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Ah)))}return s!==null&&(s.visible=n!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new qt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}};var xo=class i{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=r}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}};var vo=class extends rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kt,this.environmentIntensity=1,this.environmentRotation=new kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Aa=class extends pt{constructor(e=null,t=1,r=1,n,o,a,s,l,c=At,f=At,m,h){super(null,a,s,l,c,f,n,o,m,h),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var So=class extends mt{constructor(e,t,r,n=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var mn=new qe,hc=new qe,Ra=[],pc=new mi,Rh=new qe,Mo=new ct,Eo=new zt,Tr=class extends ct{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new So(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<r;n++)this.setMatrixAt(n,Rh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,mn),pc.copy(e.boundingBox).applyMatrix4(mn),this.boundingBox.union(pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,mn),Eo.copy(e.boundingSphere).applyMatrix4(mn),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=r.length+1,a=e*o+1;for(let s=0;s<r.length;s++)r[s]=n[a+s]}raycast(e,t){let r=this.matrixWorld,n=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(r),e.ray.intersectsSphere(Eo)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,mn),hc.multiplyMatrices(r,mn),Mo.matrixWorld=hc,Mo.raycast(e,Ra);for(let a=0,s=Ra.length;a<s;a++){let l=Ra[a];l.instanceId=o,l.object=this,t.push(l)}Ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new So(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,n=r.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(n*this.count),n,this.count,Hr,Nt));let o=this.morphTexture.source.data.data,a=0;for(let c=0;c<r.length;c++)a+=r[c];let s=this.geometry.morphTargetsRelative?1:1-a,l=n*e;o[l]=s,o.set(r,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Es=new N,wh=new N,Ch=new Ue,wi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=Es.subVectors(r,t).cross(wh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Es),n=this.normal.dot(r);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/n;return o<0||o>1?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Ch.getNormalMatrix(e),n=this.coplanarPoint(Es).applyMatrix4(e),o=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var br=new zt,Ph=new He(.5,.5),wa=new N,si=class{constructor(e=new wi,t=new wi,r=new wi,n=new wi,o=new wi,a=new wi){this.planes=[e,t,r,n,o,a]}set(e,t,r,n,o,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(n),s[4].copy(o),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ui,r=!1){let n=this.planes,o=e.elements,a=o[0],s=o[1],l=o[2],c=o[3],f=o[4],m=o[5],h=o[6],p=o[7],x=o[8],M=o[9],d=o[10],u=o[11],y=o[12],R=o[13],T=o[14],D=o[15];if(n[0].setComponents(c-a,p-f,u-x,D-y).normalize(),n[1].setComponents(c+a,p+f,u+x,D+y).normalize(),n[2].setComponents(c+s,p+m,u+M,D+R).normalize(),n[3].setComponents(c-s,p-m,u-M,D-R).normalize(),r)n[4].setComponents(l,h,d,T).normalize(),n[5].setComponents(c-l,p-h,u-d,D-T).normalize();else if(n[4].setComponents(c-l,p-h,u-d,D-T).normalize(),t===Ui)n[5].setComponents(c+l,p+h,u+d,D+T).normalize();else if(t===Qo)n[5].setComponents(l,h,d,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=Ph.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,r=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let n=t[r];if(wa.x=n.normal.x>0?e.max.x:e.min.x,wa.y=n.normal.y>0?e.max.y:e.min.y,wa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gn=class extends pt{constructor(e,t,r,n,o,a,s,l,c){super(e,t,r,n,o,a,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends pt{constructor(e,t,r=oi,n,o,a,s=At,l=At,c,f=Vi,m=1){if(f!==Vi&&f!==zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:m};super(h,n,o,a,s,l,f,r,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var xn=class extends pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var vn=class i extends Ot{constructor(e=1,t=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:n};let o=e/2,a=t/2,s=Math.floor(r),l=Math.floor(n),c=s+1,f=l+1,m=e/s,h=t/l,p=[],x=[],M=[],d=[];for(let u=0;u<f;u++){let y=u*h-a;for(let R=0;R<c;R++){let T=R*m-o;x.push(T,-y,0),M.push(0,0,1),d.push(R/s),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<s;y++){let R=y+c*u,T=y+c*(u+1),D=y+1+c*(u+1),S=y+1+c*u;p.push(R,T,S),p.push(T,D,S)}this.setIndex(p),this.setAttribute("position",new _i(x,3)),this.setAttribute("normal",new _i(M,3)),this.setAttribute("uv",new _i(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var To=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ca=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Pa=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Sn=class extends rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var bo=class extends Sn{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};var Ts=new qe,mc=new N,gc=new N,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Dt,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;mc.setFromMatrixPosition(e.matrixWorld),t.position.copy(mc),gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gc),t.updateMatrixWorld(),Ts.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ts,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ts)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mn=class extends fn{constructor(e=-1,t=1,r=1,n=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=n,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,n,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=r-e,a=r+e,s=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,s-=f*this.view.offsetY,l=s-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var La=class extends Da{constructor(){super(new Mn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var yo=class extends Sn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.shadow=new La}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ua=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};function bs(i,e,t,r){let n=Dh(r);switch(t){case jo:return i*e;case Hr:return i*e/n.components*n.byteLength;case Vr:return i*e/n.components*n.byteLength;case Zo:return i*e*2/n.components*n.byteLength;case zr:return i*e*2/n.components*n.byteLength;case Ko:return i*e*3/n.components*n.byteLength;case Lt:return i*e*4/n.components*n.byteLength;case kr:return i*e*4/n.components*n.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gn:case Vn:return Math.max(i,16)*Math.max(e,8)/4;case Bn:case Hn:return Math.max(i,8)*Math.max(e,8)/2;case zn:case kn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qn:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yn:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jn:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kn:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zn:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jn:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $n:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qn:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oo:case ao:case so:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lo:case co:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fo:case uo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dh(i){switch(i){case Dt:case Wo:return{byteLength:1,components:1};case Gi:case Xo:case Li:return{byteLength:2,components:1};case Br:case Gr:return{byteLength:2,components:4};case oi:case Or:case Nt:return{byteLength:4,components:1};case qo:case Yo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ia(){let i=null,e=!1,t=null,r=null;function n(o,a){t(o,a),r=i.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(n),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function _c(i){let e=new WeakMap;function t(s,l){let c=s.array,f=s.usage,m=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),s.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:m}}function r(s,l,c){let f=l.array,m=l.updateRanges;if(i.bindBuffer(c,s),m.length===0)i.bufferSubData(c,0,f);else{m.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<m.length;p++){let x=m[h],M=m[p];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,m[h]=M)}m.length=h+1;for(let p=0,x=m.length;p<x;p++){let M=m[p];i.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(i.deleteBuffer(l.buffer),e.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let f=e.get(s);(!f||f.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,s,l),c.version=s.version}}return{get:n,remove:o,update:a}}var xc=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var vc=`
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
`;var Sc=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Mc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Ec=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Tc=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var bc=`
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
`;var yc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Ac=`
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
`;var Rc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var wc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Cc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Pc=`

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

`;var Dc=`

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

`;var Lc=`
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
`;var Uc=`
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
`;var Ic=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Fc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var Nc=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Oc=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var Bc=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var Gc=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var Hc=`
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
`;var Vc=`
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
`;var zc=`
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
`;var kc=`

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
`;var Wc=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Xc=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var qc=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Yc=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var jc=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var Kc=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Zc=`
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
`;var Jc=`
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
`;var $c=`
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
`;var Qc=`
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
`;var ef=`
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
`;var tf=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var rf=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var nf=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var of=`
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
`;var af=`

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
`;var sf=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var lf=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var cf=`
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
`;var ff=`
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
`;var uf=`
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
`;var df=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var hf=`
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
`;var pf=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var mf=`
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
`;var gf=`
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
`;var _f=`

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
`;var xf=`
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
`;var vf=`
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
`;var Sf=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Mf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Ef=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Tf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var bf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var yf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Af=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var Rf=`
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
`;var wf=`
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
`;var Cf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Pf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Df=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Lf=`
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
`;var Uf=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var If=`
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
`;var Ff=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Nf=`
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

`;var Of=`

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
`;var Bf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Gf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var Hf=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var Vf=`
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
`;var zf=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var kf=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Wf=`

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
`;var Xf=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var qf=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Yf=`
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
`;var jf=`
#ifdef PREMULTIPLIED_ALPHA

	// Get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Kf=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Zf=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Jf=`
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
`;var $f=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Qf=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var eu=`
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
`;var tu=`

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
`;var iu=`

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


`;var ru=`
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
`;var nu=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var ou=`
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
`;var au=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var su=`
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
`;var lu=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var cu=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var fu=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var uu=`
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
`;var du=`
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
`;var hu=`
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
`;var pu=`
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
`;var mu=`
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
`;var gu=`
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
`;var _u=`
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
`;var xu=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,vu=`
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
`;var Su=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Mu=`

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
`;var Eu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Tu=`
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
`;var bu=`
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
`,yu=`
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
`;var Au=`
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
`,Ru=`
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
`;var wu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Cu=`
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
`;var Pu=`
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
`,Du=`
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
`;var Lu=`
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
`,Uu=`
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
`;var Iu=`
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
`,Fu=`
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
`;var Nu=`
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
`,Ou=`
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
`;var Bu=`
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
`,Gu=`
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
`;var Hu=`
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
`,Vu=`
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
`;var zu=`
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
`,ku=`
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
`;var Wu=`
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
`,Xu=`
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
`;var qu=`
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
`,Yu=`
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
`;var ju=`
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
`,Ku=`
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
`;var Zu=`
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
`,Ju=`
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
`;var Ge={alphahash_fragment:xc,alphahash_pars_fragment:vc,alphamap_fragment:Sc,alphamap_pars_fragment:Mc,alphatest_fragment:Ec,alphatest_pars_fragment:Tc,aomap_fragment:bc,aomap_pars_fragment:yc,batching_pars_vertex:Ac,batching_vertex:Rc,begin_vertex:wc,beginnormal_vertex:Cc,bsdfs:Pc,iridescence_fragment:Dc,bumpmap_pars_fragment:Lc,clipping_planes_fragment:Uc,clipping_planes_pars_fragment:Ic,clipping_planes_pars_vertex:Fc,clipping_planes_vertex:Nc,color_fragment:Oc,color_pars_fragment:Bc,color_pars_vertex:Gc,color_vertex:Hc,common:Vc,cube_uv_reflection_fragment:zc,defaultnormal_vertex:kc,displacementmap_pars_vertex:Wc,displacementmap_vertex:Xc,emissivemap_fragment:qc,emissivemap_pars_fragment:Yc,colorspace_fragment:jc,colorspace_pars_fragment:Kc,envmap_fragment:Zc,envmap_common_pars_fragment:Jc,envmap_pars_fragment:$c,envmap_pars_vertex:Qc,envmap_physical_pars_fragment:uf,envmap_vertex:ef,fog_vertex:tf,fog_pars_vertex:rf,fog_fragment:nf,fog_pars_fragment:of,gradientmap_pars_fragment:af,lightmap_pars_fragment:sf,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:ff,lights_toon_fragment:df,lights_toon_pars_fragment:hf,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:_f,lights_fragment_begin:xf,lights_fragment_maps:vf,lights_fragment_end:Sf,logdepthbuf_fragment:Mf,logdepthbuf_pars_fragment:Ef,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:bf,map_fragment:yf,map_pars_fragment:Af,map_particle_fragment:Rf,map_particle_pars_fragment:wf,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Df,morphcolor_vertex:Lf,morphnormal_vertex:Uf,morphtarget_pars_vertex:If,morphtarget_vertex:Ff,normal_fragment_begin:Nf,normal_fragment_maps:Of,normal_pars_fragment:Bf,normal_pars_vertex:Gf,normal_vertex:Hf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:zf,clearcoat_normal_fragment_maps:kf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Xf,opaque_fragment:qf,packing:Yf,premultiplied_alpha_fragment:jf,project_vertex:Kf,dithering_fragment:Zf,dithering_pars_fragment:Jf,roughnessmap_fragment:$f,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:eu,shadowmap_pars_vertex:tu,shadowmap_vertex:iu,shadowmask_pars_fragment:ru,skinbase_vertex:nu,skinning_pars_vertex:ou,skinning_vertex:au,skinnormal_vertex:su,specularmap_fragment:lu,specularmap_pars_fragment:cu,tonemapping_fragment:fu,tonemapping_pars_fragment:uu,transmission_fragment:du,transmission_pars_fragment:hu,uv_pars_fragment:pu,uv_pars_vertex:mu,uv_vertex:gu,worldpos_vertex:_u,background_vert:xu,background_frag:vu,backgroundCube_vert:Su,backgroundCube_frag:Mu,cube_vert:Eu,cube_frag:Tu,depth_vert:bu,depth_frag:yu,distanceRGBA_vert:Au,distanceRGBA_frag:Ru,equirect_vert:wu,equirect_frag:Cu,linedashed_vert:Pu,linedashed_frag:Du,meshbasic_vert:Lu,meshbasic_frag:Uu,meshlambert_vert:Iu,meshlambert_frag:Fu,meshmatcap_vert:Nu,meshmatcap_frag:Ou,meshnormal_vert:Bu,meshnormal_frag:Gu,meshphong_vert:Hu,meshphong_frag:Vu,meshphysical_vert:zu,meshphysical_frag:ku,meshtoon_vert:Wu,meshtoon_frag:Xu,points_vert:qu,points_frag:Yu,shadow_vert:ju,shadow_frag:Ku,sprite_vert:Zu,sprite_frag:Ju};var fe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}};var vi={basic:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Xt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Xt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Xt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Xt([fe.points,fe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Xt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Xt([fe.common,fe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Xt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Xt([fe.sprite,fe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Xt([fe.common,fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Xt([fe.lights,fe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};vi.physical={uniforms:Xt([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Fa={r:0,b:0,g:0},yr=new kt,Kh=new qe;function $u(i,e,t,r,n,o,a){let s=new ye(0),l=o===!0?0:1,c,f,m=null,h=0,p=null;function x(R){let T=R.isScene===!0?R.background:null;return T&&T.isTexture&&(T=(R.backgroundBlurriness>0?t:e).get(T)),T}function M(R){let T=!1,D=x(R);D===null?u(s,l):D&&D.isColor&&(u(D,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?r.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(R,T){let D=x(T);D&&(D.isCubeTexture||D.mapping===er)?(f===void 0&&(f=new ct(new fr(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Zi(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),yr.copy(T.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),f.material.uniforms.envMap.value=D,f.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Kh.makeRotationFromEuler(yr)),f.material.toneMapped=Xe.getTransfer(D.colorSpace)!==Ke,(m!==D||h!==D.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,m=D,h=D.version,p=i.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ct(new vn(2,2),new Zt({name:"BackgroundMaterial",uniforms:Zi(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(D.colorSpace)!==Ke,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(m!==D||h!==D.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,m=D,h=D.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function u(R,T){R.getRGB(Fa,Ta(i)),r.buffers.color.setClear(Fa.r,Fa.g,Fa.b,T,a)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(R,T=1){s.set(R),l=T,u(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,u(s,l)},render:M,addToRenderList:d,dispose:y}}function Qu(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},n=h(null),o=n,a=!1;function s(g,C,B,G,k){let W=!1,X=m(G,B,C);o!==X&&(o=X,c(o.object)),W=p(g,G,B,k),W&&x(g,G,B,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(g,C,B,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function f(g){return i.deleteVertexArray(g)}function m(g,C,B){let G=B.wireframe===!0,k=r[g.id];k===void 0&&(k={},r[g.id]=k);let W=k[C.id];W===void 0&&(W={},k[C.id]=W);let X=W[G];return X===void 0&&(X=h(l()),W[G]=X),X}function h(g){let C=[],B=[],G=[];for(let k=0;k<t;k++)C[k]=0,B[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:G,object:g,attributes:{},index:null}}function p(g,C,B,G){let k=o.attributes,W=C.attributes,X=0,$=B.getAttributes();for(let V in $)if($[V].location>=0){let I=k[V],ee=W[V];if(ee===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(ee=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(ee=g.instanceColor)),I===void 0||I.attribute!==ee||ee&&I.data!==ee.data)return!0;X++}return o.attributesNum!==X||o.index!==G}function x(g,C,B,G){let k={},W=C.attributes,X=0,$=B.getAttributes();for(let V in $)if($[V].location>=0){let I=W[V];I===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(I=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(I=g.instanceColor));let ee={};ee.attribute=I,I&&I.data&&(ee.data=I.data),k[V]=ee,X++}o.attributes=k,o.attributesNum=X,o.index=G}function M(){let g=o.newAttributes;for(let C=0,B=g.length;C<B;C++)g[C]=0}function d(g){u(g,0)}function u(g,C){let B=o.newAttributes,G=o.enabledAttributes,k=o.attributeDivisors;B[g]=1,G[g]===0&&(i.enableVertexAttribArray(g),G[g]=1),k[g]!==C&&(i.vertexAttribDivisor(g,C),k[g]=C)}function y(){let g=o.newAttributes,C=o.enabledAttributes;for(let B=0,G=C.length;B<G;B++)C[B]!==g[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function R(g,C,B,G,k,W,X){X===!0?i.vertexAttribIPointer(g,C,B,k,W):i.vertexAttribPointer(g,C,B,G,k,W)}function T(g,C,B,G){M();let k=G.attributes,W=B.getAttributes(),X=C.defaultAttributeValues;for(let $ in W){let V=W[$];if(V.location>=0){let ce=k[$];if(ce===void 0&&($==="instanceMatrix"&&g.instanceMatrix&&(ce=g.instanceMatrix),$==="instanceColor"&&g.instanceColor&&(ce=g.instanceColor)),ce!==void 0){let I=ce.normalized,ee=ce.itemSize,re=e.get(ce);if(re===void 0)continue;let pe=re.buffer,Oe=re.type,Ae=re.bytesPerElement,q=Oe===i.INT||Oe===i.UNSIGNED_INT||ce.gpuType===Or;if(ce.isInterleavedBufferAttribute){let j=ce.data,se=j.stride,Pe=ce.offset;if(j.isInstancedInterleavedBuffer){for(let ge=0;ge<V.locationSize;ge++)u(V.location+ge,j.meshPerAttribute);g.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<V.locationSize;ge++)d(V.location+ge);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ge=0;ge<V.locationSize;ge++)R(V.location+ge,ee/V.locationSize,Oe,I,se*Ae,(Pe+ee/V.locationSize*ge)*Ae,q)}else{if(ce.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)u(V.location+j,ce.meshPerAttribute);g.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let j=0;j<V.locationSize;j++)d(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let j=0;j<V.locationSize;j++)R(V.location+j,ee/V.locationSize,Oe,I,ee*Ae,ee/V.locationSize*j*Ae,q)}}else if(X!==void 0){let I=X[$];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(V.location,I);break;case 3:i.vertexAttrib3fv(V.location,I);break;case 4:i.vertexAttrib4fv(V.location,I);break;default:i.vertexAttrib1fv(V.location,I)}}}}y()}function D(){P();for(let g in r){let C=r[g];for(let B in C){let G=C[B];for(let k in G)f(G[k].object),delete G[k];delete C[B]}delete r[g]}}function S(g){if(r[g.id]===void 0)return;let C=r[g.id];for(let B in C){let G=C[B];for(let k in G)f(G[k].object),delete G[k];delete C[B]}delete r[g.id]}function A(g){for(let C in r){let B=r[C];if(B[g.id]===void 0)continue;let G=B[g.id];for(let k in G)f(G[k].object),delete G[k];delete B[g.id]}}function P(){E(),a=!0,o!==n&&(o=n,c(o.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:P,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:M,enableAttribute:d,disableUnusedAttributes:y}}function ed(i,e,t){let r;function n(c){r=c}function o(c,f){i.drawArrays(r,c,f),t.update(f,r,1)}function a(c,f,m){m!==0&&(i.drawArraysInstanced(r,c,f,m),t.update(f,r,m))}function s(c,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,f,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x];t.update(p,r,1)}function l(c,f,m,h){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],f[x],h[x]);else{p.multiDrawArraysInstancedWEBGL(r,c,0,f,0,h,0,m);let x=0;for(let M=0;M<m;M++)x+=f[M]*h[M];t.update(x,r,1)}}this.setMode=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function td(i,e,t,r){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Lt&&r.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(A){let P=A===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Dt&&r.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Nt&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:D,maxSamples:S}}function id(i){let e=this,t=null,r=0,n=!1,o=!1,a=new wi,s=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let p=m.length!==0||h||r!==0||n;return n=h,r=m.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,h){t=f(m,h,0)},this.setState=function(m,h,p){let x=m.clippingPlanes,M=m.clipIntersection,d=m.clipShadows,u=i.get(m);if(!n||x===null||x.length===0||o&&!d)o?f(null):c();else{let y=o?0:r,R=y*4,T=u.clippingState||null;l.value=T,T=f(x,h,R,p);for(let D=0;D!==R;++D)T[D]=t[D];u.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function f(m,h,p,x){let M=m!==null?m.length:0,d=null;if(M!==0){if(d=l.value,x!==!0||d===null){let u=p+M*4,y=h.matrixWorldInverse;s.getNormalMatrix(y),(d===null||d.length<u)&&(d=new Float32Array(u));for(let R=0,T=p;R!==M;++R,T+=4)a.copy(m[R]).applyMatrix4(y,s),a.normal.toArray(d,T),d[T+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}function rd(i){let e=new WeakMap;function t(a,s){return s===mr?a.mapping=Mi:s===Fn&&(a.mapping=Di),a}function r(a){if(a&&a.isTexture){let s=a.mapping;if(s===mr||s===Fn)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ya(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",n),t(c.texture,a.mapping)}else return null}}return a}function n(a){let s=a.target;s.removeEventListener("dispose",n);let l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function o(){e=new WeakMap}return{get:r,dispose:o}}var Tn=4,nd=[.125,.215,.35,.446,.526,.582],Rr=20,As=new Mn,od=new ye,Rs=null,ws=0,Cs=0,Ps=!1,Ar=(1+Math.sqrt(5))/2,En=1/Ar,ad=[new N(-Ar,En,0),new N(Ar,En,0),new N(-En,0,Ar),new N(En,0,Ar),new N(0,Ar,-En),new N(0,Ar,En),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Zh=new N,Ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,n=100,o={}){let{size:a=256,position:s=Zh}=o;Rs=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),Cs=this._renderer.getActiveMipmapLevel(),Ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,n,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rs,ws,Cs),this._renderer.xr.enabled=Ps,e.scissorTest=!1,Na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rs=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),Cs=this._renderer.getActiveMipmapLevel(),Ps=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Li,format:Lt,colorSpace:bi,depthBuffer:!1},n=sd(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(e,t,r);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jh(o)),this._blurMaterial=$h(o,e,t)}return n}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,As)}_sceneToCubeUV(e,t,r,n,o){let l=new yt(90,1,t,r),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,h=m.autoClear,p=m.toneMapping;m.getClearColor(od),m.toneMapping=hi,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(n),m.clearDepth(),m.setRenderTarget(null));let M=new Ki({name:"PMREM.Background",side:ht,depthWrite:!1,depthTest:!1}),d=new ct(new fr,M),u=!1,y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,u=!0):(M.color.copy(od),u=!0);for(let R=0;R<6;R++){let T=R%3;T===0?(l.up.set(0,c[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[R],o.y,o.z)):T===1?(l.up.set(0,0,c[R]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[R],o.z)):(l.up.set(0,c[R],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[R]));let D=this._cubeSize;Na(n,T*D,R>2?D:0,D,D),m.setRenderTarget(n),u&&m.render(d,l),m.render(e,l)}d.geometry.dispose(),d.material.dispose(),m.toneMapping=p,m.autoClear=h,e.background=y}_textureToCubeUV(e,t){let r=this._renderer,n=e.mapping===Mi||e.mapping===Di;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());let o=n?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;let l=this._cubeSize;Na(t,0,0,3*l,2*l),r.setRenderTarget(t),r.render(a,As)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let o=1;o<n;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=ad[(n-o-1)%ad.length];this._blur(e,o-1,o,a,s)}t.autoClear=r}_blur(e,t,r,n,o){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,n,"latitudinal",o),this._halfBlur(a,e,r,r,n,"longitudinal",o)}_halfBlur(e,t,r,n,o,a,s){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,m=new ct(this._lodPlanes[n],c),h=c.uniforms,p=this._sizeLods[r]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Rr-1),M=o/x,d=isFinite(o)?1+Math.floor(f*M):Rr;d>Rr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Rr}`);let u=[],y=0;for(let A=0;A<Rr;++A){let P=A/M,E=Math.exp(-P*P/2);u.push(E),A===0?y+=E:A<d&&(y+=2*E)}for(let A=0;A<u.length;A++)u[A]=u[A]/y;h.envMap.value=e.texture,h.samples.value=d,h.weights.value=u,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);let{_lodMax:R}=this;h.dTheta.value=x,h.mipInt.value=R-r;let T=this._sizeLods[n],D=3*T*(n>R-Tn?n-R+Tn:0),S=4*(this._cubeSize-T);Na(t,D,S,3*T,2*T),l.setRenderTarget(t),l.render(m,As)}};function Jh(i){let e=[],t=[],r=[],n=i,o=i-Tn+1+nd.length;for(let a=0;a<o;a++){let s=Math.pow(2,n);t.push(s);let l=1/s;a>i-Tn?l=nd[a-i+Tn-1]:a===0&&(l=0),r.push(l);let c=1/(s-2),f=-c,m=1+c,h=[f,f,m,f,m,m,f,f,m,m,f,m],p=6,x=6,M=3,d=2,u=1,y=new Float32Array(M*x*p),R=new Float32Array(d*x*p),T=new Float32Array(u*x*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,P=S>2?0:-1,E=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(E,M*x*S),R.set(h,d*x*S);let g=[S,S,S,S,S,S];T.set(g,u*x*S)}let D=new Ot;D.setAttribute("position",new mt(y,M)),D.setAttribute("uv",new mt(R,d)),D.setAttribute("faceIndex",new mt(T,u)),e.push(D),n>Tn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function sd(i,e,t){let r=new ei(i,e,t);return r.texture.mapping=er,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Na(i,e,t,r,n){i.viewport.set(e,t,r,n),i.scissor.set(e,t,r,n)}function $h(i,e,t){let r=new Float32Array(Rr),n=new N(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ds(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ld(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ds(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function cd(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ds(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ds(){return`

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
	`}function fd(i){let e=new WeakMap,t=null;function r(s){if(s&&s.isTexture){let l=s.mapping,c=l===mr||l===Fn,f=l===Mi||l===Di;if(c||f){let m=e.get(s),h=m!==void 0?m.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==h)return t===null&&(t=new Ao(i)),m=c?t.fromEquirectangular(s,m):t.fromCubemap(s,m),m.texture.pmremVersion=s.pmremVersion,e.set(s,m),m.texture;if(m!==void 0)return m.texture;{let p=s.image;return c&&p&&p.height>0||f&&p&&n(p)?(t===null&&(t=new Ao(i)),m=c?t.fromEquirectangular(s):t.fromCubemap(s),m.texture.pmremVersion=s.pmremVersion,e.set(s,m),s.addEventListener("dispose",o),m.texture):null}}}return s}function n(s){let l=0,c=6;for(let f=0;f<c;f++)s[f]!==void 0&&l++;return l===c}function o(s){let l=s.target;l.removeEventListener("dispose",o);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:a}}function ud(i){let e={};function t(r){if(e[r]!==void 0)return e[r];let n;switch(r){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(r)}return e[r]=n,n}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let n=t(r);return n===null&&rr("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function dd(i,e,t,r){let n={},o=new WeakMap;function a(m){let h=m.target;h.index!==null&&e.remove(h.index);for(let x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete n[h.id];let p=o.get(h);p&&(e.remove(p),o.delete(h)),r.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function s(m,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h}function l(m){let h=m.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(m){let h=[],p=m.index,x=m.attributes.position,M=0;if(p!==null){let y=p.array;M=p.version;for(let R=0,T=y.length;R<T;R+=3){let D=y[R+0],S=y[R+1],A=y[R+2];h.push(D,S,S,A,A,D)}}else if(x!==void 0){let y=x.array;M=x.version;for(let R=0,T=y.length/3-1;R<T;R+=3){let D=R+0,S=R+1,A=R+2;h.push(D,S,S,A,A,D)}}else return;let d=new(ra(h)?ln:sn)(h,1);d.version=M;let u=o.get(m);u&&e.remove(u),o.set(m,d)}function f(m){let h=o.get(m);if(h){let p=m.index;p!==null&&h.version<p.version&&c(m)}else c(m);return o.get(m)}return{get:s,update:l,getWireframeAttribute:f}}function hd(i,e,t){let r;function n(h){r=h}let o,a;function s(h){o=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(r,p,o,h*a),t.update(p,r,1)}function c(h,p,x){x!==0&&(i.drawElementsInstanced(r,p,o,h*a,x),t.update(p,r,x))}function f(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,o,h,0,x);let d=0;for(let u=0;u<x;u++)d+=p[u];t.update(d,r,1)}function m(h,p,x,M){if(x===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h.length;u++)c(h[u]/a,p[u],M[u]);else{d.multiDrawElementsInstancedWEBGL(r,p,0,o,h,0,M,0,x);let u=0;for(let y=0;y<x;y++)u+=p[y]*M[y];t.update(u,r,1)}}this.setMode=n,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function pd(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,a,s){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=s*(o/3);break;case i.LINES:t.lines+=s*(o/2);break;case i.LINE_STRIP:t.lines+=s*(o-1);break;case i.LINE_LOOP:t.lines+=s*o;break;case i.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:r}}function md(i,e,t){let r=new WeakMap,n=new Qe;function o(a,s,l){let c=a.morphTargetInfluences,f=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,m=f!==void 0?f.length:0,h=r.get(s);if(h===void 0||h.count!==m){let E=function(){A.dispose(),r.delete(s),s.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let p=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,M=s.morphAttributes.color!==void 0,d=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],y=s.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),M===!0&&(R=3);let T=s.attributes.position.count*R,D=1;T>e.maxTextureSize&&(D=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*D*4*m),A=new Jr(S,T,D,m);A.type=Nt,A.needsUpdate=!0;let P=R*4;for(let g=0;g<m;g++){let C=d[g],B=u[g],G=y[g],k=T*D*4*g;for(let W=0;W<C.count;W++){let X=W*P;p===!0&&(n.fromBufferAttribute(C,W),S[k+X+0]=n.x,S[k+X+1]=n.y,S[k+X+2]=n.z,S[k+X+3]=0),x===!0&&(n.fromBufferAttribute(B,W),S[k+X+4]=n.x,S[k+X+5]=n.y,S[k+X+6]=n.z,S[k+X+7]=0),M===!0&&(n.fromBufferAttribute(G,W),S[k+X+8]=n.x,S[k+X+9]=n.y,S[k+X+10]=n.z,S[k+X+11]=G.itemSize===4?n.w:1)}}h={count:m,texture:A,size:new He(T,D)},r.set(s,h),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let x=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function gd(i,e,t,r){let n=new WeakMap;function o(l){let c=r.render.frame,f=l.geometry,m=e.get(l,f);if(n.get(m)!==c&&(e.update(m),n.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),n.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;n.get(h)!==c&&(h.update(),n.set(h,c))}return m}function a(){n=new WeakMap}function s(l){let c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}var bd=new pt,_d=new _n(1,1),yd=new Jr,Ad=new aa,Rd=new hn,xd=[],vd=[],Sd=new Float32Array(16),Md=new Float32Array(9),Ed=new Float32Array(4);function bn(i,e,t){let r=i[0];if(r<=0||r>0)return i;let n=e*t,o=xd[n];if(o===void 0&&(o=new Float32Array(n),xd[n]=o),e!==0){r.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,i[a].toArray(o,s)}return o}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Oa(i,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function Qh(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function rp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,r))return;Ed.set(r),i.uniformMatrix2fv(this.addr,!1,Ed),Ct(t,r)}}function np(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,r))return;Md.set(r),i.uniformMatrix3fv(this.addr,!1,Md),Ct(t,r)}}function op(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(wt(t,r))return;Sd.set(r),i.uniformMatrix4fv(this.addr,!1,Sd),Ct(t,r)}}function ap(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function fp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function pp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let o;this.type===i.SAMPLER_2D_SHADOW?(_d.compareFunction=$o,o=_d):o=bd,t.setTexture2D(e||o,n)}function mp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture3D(e||Ad,n)}function gp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTextureCube(e||Rd,n)}function _p(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture2DArray(e||yd,n)}function xp(i){switch(i){case 5126:return Qh;case 35664:return ep;case 35665:return tp;case 35666:return ip;case 35674:return rp;case 35675:return np;case 35676:return op;case 5124:case 35670:return ap;case 35667:case 35671:return sp;case 35668:case 35672:return lp;case 35669:case 35673:return cp;case 5125:return fp;case 36294:return up;case 36295:return dp;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return pp;case 35679:case 36299:case 36307:return mp;case 35680:case 36300:case 36308:case 36293:return gp;case 36289:case 36303:case 36311:case 36292:return _p}}function vp(i,e){i.uniform1fv(this.addr,e)}function Sp(i,e){let t=bn(e,this.size,2);i.uniform2fv(this.addr,t)}function Mp(i,e){let t=bn(e,this.size,3);i.uniform3fv(this.addr,t)}function Ep(i,e){let t=bn(e,this.size,4);i.uniform4fv(this.addr,t)}function Tp(i,e){let t=bn(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bp(i,e){let t=bn(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yp(i,e){let t=bn(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ap(i,e){i.uniform1iv(this.addr,e)}function Rp(i,e){i.uniform2iv(this.addr,e)}function wp(i,e){i.uniform3iv(this.addr,e)}function Cp(i,e){i.uniform4iv(this.addr,e)}function Pp(i,e){i.uniform1uiv(this.addr,e)}function Dp(i,e){i.uniform2uiv(this.addr,e)}function Lp(i,e){i.uniform3uiv(this.addr,e)}function Up(i,e){i.uniform4uiv(this.addr,e)}function Ip(i,e,t){let r=this.cache,n=e.length,o=Oa(t,n);wt(r,o)||(i.uniform1iv(this.addr,o),Ct(r,o));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||bd,o[a])}function Fp(i,e,t){let r=this.cache,n=e.length,o=Oa(t,n);wt(r,o)||(i.uniform1iv(this.addr,o),Ct(r,o));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Ad,o[a])}function Np(i,e,t){let r=this.cache,n=e.length,o=Oa(t,n);wt(r,o)||(i.uniform1iv(this.addr,o),Ct(r,o));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Rd,o[a])}function Op(i,e,t){let r=this.cache,n=e.length,o=Oa(t,n);wt(r,o)||(i.uniform1iv(this.addr,o),Ct(r,o));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||yd,o[a])}function Bp(i){switch(i){case 5126:return vp;case 35664:return Sp;case 35665:return Mp;case 35666:return Ep;case 35674:return Tp;case 35675:return bp;case 35676:return yp;case 5124:case 35670:return Ap;case 35667:case 35671:return Rp;case 35668:case 35672:return wp;case 35669:case 35673:return Cp;case 5125:return Pp;case 36294:return Dp;case 36295:return Lp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Ip;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Op}}var Us=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=xp(t.type)}},Is=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bp(t.type)}},Fs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let n=this.seq;for(let o=0,a=n.length;o!==a;++o){let s=n[o];s.setValue(e,t[s.id],r)}}},Ls=/(\w+)(\])?(\[|\.)?/g;function Td(i,e){i.seq.push(e),i.map[e.id]=e}function Gp(i,e,t){let r=i.name,n=r.length;for(Ls.lastIndex=0;;){let o=Ls.exec(r),a=Ls.lastIndex,s=o[1],l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===n){Td(t,c===void 0?new Us(s,i,e):new Is(s,i,e));break}else{let m=t.map[s];m===void 0&&(m=new Fs(s),Td(t,m)),t=m}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let o=e.getActiveUniform(t,n),a=e.getUniformLocation(t,o.name);Gp(o,a,this)}}setValue(e,t,r,n){let o=this.map[t];o!==void 0&&o.setValue(e,r,n)}setOptional(e,t,r){let n=t[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,t,r,n){for(let o=0,a=t.length;o!==a;++o){let s=t[o],l=r[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,n)}}static seqWithValue(e,t){let r=[];for(let n=0,o=e.length;n!==o;++n){let a=e[n];a.id in t&&r.push(a)}return r}};function Ns(i,e,t){let r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}var Hp=37297,Vp=0;function zp(i,e){let t=i.split(`
`),r=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=n;a<o;a++){let s=a+1;r.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var wd=new Ue;function kp(i){Xe._getMatrix(wd,Xe.workingColorSpace,i);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case _r:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cd(i,e,t){let r=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(r&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+zp(i.getShaderSource(e),s)}else return o}function Wp(i,e){let t=kp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xp(i,e){let t;switch(e){case El:t="Linear";break;case Tl:t="Reinhard";break;case bl:t="Cineon";break;case yl:t="ACESFilmic";break;case Rl:t="AgX";break;case wl:t="Neutral";break;case Al:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ba=new N;function qp(){Xe.getLuminanceCoefficients(Ba);let i=Ba.x.toFixed(4),e=Ba.y.toFixed(4),t=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function jp(i){let e=[];for(let t in i){let r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Kp(i,e){let t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let o=i.getActiveAttrib(e,n),a=o.name,s=1;o.type===i.FLOAT_MAT2&&(s=2),o.type===i.FLOAT_MAT3&&(s=3),o.type===i.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:s}}return t}function Ro(i){return i!==""}function Pd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Os(i){return i.replace(Zp,$p)}var Jp=new Map;function $p(i,e){let t=Ge[e];if(t===void 0){let r=Jp.get(e);if(r!==void 0)t=Ge[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Os(t)}var Qp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(i){return i.replace(Qp,em)}function em(i,e,t,r){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function Ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function tm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function im(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mi:case Di:e="ENVMAP_TYPE_CUBE";break;case er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:e="ENVMAP_MODE_REFRACTION";break}return e}function nm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zo:e="ENVMAP_BLENDING_MULTIPLY";break;case Sl:e="ENVMAP_BLENDING_MIX";break;case Ml:e="ENVMAP_BLENDING_ADD";break}return e}function om(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Id(i,e,t,r){let n=i.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,l=tm(t),c=im(t),f=rm(t),m=nm(t),h=om(t),p=Yp(t),x=jp(o),M=n.createProgram(),d,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ro).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ro).join(`
`),u.length>0&&(u+=`
`)):(d=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),u=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==hi?Xp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Wp("linearToOutputTexel",t.outputColorSpace),qp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),a=Os(a),a=Pd(a,t),a=Dd(a,t),s=Os(s),s=Pd(s,t),s=Dd(s,t),a=Ld(a),s=Ld(s),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",t.glslVersion===ts?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ts?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let R=y+d+a,T=y+u+s,D=Ns(n,n.VERTEX_SHADER,R),S=Ns(n,n.FRAGMENT_SHADER,T);n.attachShader(M,D),n.attachShader(M,S),t.index0AttributeName!==void 0?n.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(M,0,"position"),n.linkProgram(M);function A(C){if(i.debug.checkShaderErrors){let B=n.getProgramInfoLog(M)||"",G=n.getShaderInfoLog(D)||"",k=n.getShaderInfoLog(S)||"",W=B.trim(),X=G.trim(),$=k.trim(),V=!0,ce=!0;if(n.getProgramParameter(M,n.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,M,D,S);else{let I=Cd(n,D,"vertex"),ee=Cd(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(M,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+I+`
`+ee)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||$==="")&&(ce=!1);ce&&(C.diagnostics={runnable:V,programLog:W,vertexShader:{log:X,prefix:d},fragmentShader:{log:$,prefix:u}})}n.deleteShader(D),n.deleteShader(S),P=new dr(n,M),E=Kp(n,M)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=n.getProgramParameter(M,Hp)),g},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vp++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=S,this}var am=0,Ga=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,n=this._getShaderStage(t),o=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new Bs(e),t.set(e,r)),r}},Bs=class{constructor(e){this.id=am++,this.code=e,this.usedTimes=0}};function Fd(i,e,t,r,n,o,a){let s=new tn,l=new Ga,c=new Set,f=[],m=n.logarithmicDepthBuffer,h=n.vertexTextures,p=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return c.add(E),E===0?"uv":`uv${E}`}function d(E,g,C,B,G){let k=B.fog,W=G.geometry,X=E.isMeshStandardMaterial?B.environment:null,$=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),V=$&&$.mapping===er?$.image.height:null,ce=x[E.type];E.precision!==null&&(p=n.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let I=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=I!==void 0?I.length:0,re=0;W.morphAttributes.position!==void 0&&(re=1),W.morphAttributes.normal!==void 0&&(re=2),W.morphAttributes.color!==void 0&&(re=3);let pe,Oe,Ae,q;if(ce){let $e=vi[ce];pe=$e.vertexShader,Oe=$e.fragmentShader}else pe=E.vertexShader,Oe=E.fragmentShader,l.update(E),Ae=l.getVertexShaderID(E),q=l.getFragmentShaderID(E);let j=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Pe=G.isInstancedMesh===!0,ge=G.isBatchedMesh===!0,ze=!!E.map,gt=!!E.matcap,w=!!$,et=!!E.aoMap,Fe=!!E.lightMap,De=!!E.bumpMap,Se=!!E.normalMap,lt=!!E.displacementMap,Me=!!E.emissiveMap,We=!!E.metalnessMap,Pt=!!E.roughnessMap,vt=E.anisotropy>0,b=E.clearcoat>0,_=E.dispersion>0,O=E.iridescence>0,K=E.sheen>0,Q=E.transmission>0,Y=vt&&!!E.anisotropyMap,Re=b&&!!E.clearcoatMap,ae=b&&!!E.clearcoatNormalMap,Ee=b&&!!E.clearcoatRoughnessMap,Te=O&&!!E.iridescenceMap,ne=O&&!!E.iridescenceThicknessMap,he=K&&!!E.sheenColorMap,Ne=K&&!!E.sheenRoughnessMap,be=!!E.specularMap,ue=!!E.specularColorMap,ke=!!E.specularIntensityMap,L=Q&&!!E.transmissionMap,oe=Q&&!!E.thicknessMap,le=!!E.gradientMap,_e=!!E.alphaMap,te=E.alphaTest>0,Z=!!E.alphaHash,ve=!!E.extensions,Ve=hi;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let nt={shaderID:ce,shaderType:E.type,shaderName:E.name,vertexShader:pe,fragmentShader:Oe,defines:E.defines,customVertexShaderID:Ae,customFragmentShaderID:q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ge,batchingColor:ge&&G._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&G.instanceColor!==null,instancingMorph:Pe&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bi,alphaToCoverage:!!E.alphaToCoverage,map:ze,matcap:gt,envMap:w,envMapMode:w&&$.mapping,envMapCubeUVHeight:V,aoMap:et,lightMap:Fe,bumpMap:De,normalMap:Se,displacementMap:h&&lt,emissiveMap:Me,normalMapObjectSpace:Se&&E.normalMapType===Ll,normalMapTangentSpace:Se&&E.normalMapType===Jo,metalnessMap:We,roughnessMap:Pt,anisotropy:vt,anisotropyMap:Y,clearcoat:b,clearcoatMap:Re,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ee,dispersion:_,iridescence:O,iridescenceMap:Te,iridescenceThicknessMap:ne,sheen:K,sheenColorMap:he,sheenRoughnessMap:Ne,specularMap:be,specularColorMap:ue,specularIntensityMap:ke,transmission:Q,transmissionMap:L,thicknessMap:oe,gradientMap:le,opaque:E.transparent===!1&&E.blending===Oi&&E.alphaToCoverage===!1,alphaMap:_e,alphaTest:te,alphaHash:Z,combine:E.combine,mapUv:ze&&M(E.map.channel),aoMapUv:et&&M(E.aoMap.channel),lightMapUv:Fe&&M(E.lightMap.channel),bumpMapUv:De&&M(E.bumpMap.channel),normalMapUv:Se&&M(E.normalMap.channel),displacementMapUv:lt&&M(E.displacementMap.channel),emissiveMapUv:Me&&M(E.emissiveMap.channel),metalnessMapUv:We&&M(E.metalnessMap.channel),roughnessMapUv:Pt&&M(E.roughnessMap.channel),anisotropyMapUv:Y&&M(E.anisotropyMap.channel),clearcoatMapUv:Re&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:ae&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:he&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&M(E.sheenRoughnessMap.channel),specularMapUv:be&&M(E.specularMap.channel),specularColorMapUv:ue&&M(E.specularColorMap.channel),specularIntensityMapUv:ke&&M(E.specularIntensityMap.channel),transmissionMapUv:L&&M(E.transmissionMap.channel),thicknessMapUv:oe&&M(E.thicknessMap.channel),alphaMapUv:_e&&M(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Se||vt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(ze||_e),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:se,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ze&&E.map.isVideoTexture===!0&&Xe.getTransfer(E.map.colorSpace)===Ke,decodeVideoTextureEmissive:Me&&E.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(E.emissiveMap.colorSpace)===Ke,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ht,flipSided:E.side===ht,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ve&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&E.extensions.multiDraw===!0||ge)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function u(E){let g=[];if(E.shaderID?g.push(E.shaderID):(g.push(E.customVertexShaderID),g.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)g.push(C),g.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(y(g,E),R(g,E),g.push(i.outputColorSpace)),g.push(E.customProgramCacheKey),g.join()}function y(E,g){E.push(g.precision),E.push(g.outputColorSpace),E.push(g.envMapMode),E.push(g.envMapCubeUVHeight),E.push(g.mapUv),E.push(g.alphaMapUv),E.push(g.lightMapUv),E.push(g.aoMapUv),E.push(g.bumpMapUv),E.push(g.normalMapUv),E.push(g.displacementMapUv),E.push(g.emissiveMapUv),E.push(g.metalnessMapUv),E.push(g.roughnessMapUv),E.push(g.anisotropyMapUv),E.push(g.clearcoatMapUv),E.push(g.clearcoatNormalMapUv),E.push(g.clearcoatRoughnessMapUv),E.push(g.iridescenceMapUv),E.push(g.iridescenceThicknessMapUv),E.push(g.sheenColorMapUv),E.push(g.sheenRoughnessMapUv),E.push(g.specularMapUv),E.push(g.specularColorMapUv),E.push(g.specularIntensityMapUv),E.push(g.transmissionMapUv),E.push(g.thicknessMapUv),E.push(g.combine),E.push(g.fogExp2),E.push(g.sizeAttenuation),E.push(g.morphTargetsCount),E.push(g.morphAttributeCount),E.push(g.numDirLights),E.push(g.numPointLights),E.push(g.numSpotLights),E.push(g.numSpotLightMaps),E.push(g.numHemiLights),E.push(g.numRectAreaLights),E.push(g.numDirLightShadows),E.push(g.numPointLightShadows),E.push(g.numSpotLightShadows),E.push(g.numSpotLightShadowsWithMaps),E.push(g.numLightProbes),E.push(g.shadowMapType),E.push(g.toneMapping),E.push(g.numClippingPlanes),E.push(g.numClipIntersection),E.push(g.depthPacking)}function R(E,g){s.disableAll(),g.supportsVertexTextures&&s.enable(0),g.instancing&&s.enable(1),g.instancingColor&&s.enable(2),g.instancingMorph&&s.enable(3),g.matcap&&s.enable(4),g.envMap&&s.enable(5),g.normalMapObjectSpace&&s.enable(6),g.normalMapTangentSpace&&s.enable(7),g.clearcoat&&s.enable(8),g.iridescence&&s.enable(9),g.alphaTest&&s.enable(10),g.vertexColors&&s.enable(11),g.vertexAlphas&&s.enable(12),g.vertexUv1s&&s.enable(13),g.vertexUv2s&&s.enable(14),g.vertexUv3s&&s.enable(15),g.vertexTangents&&s.enable(16),g.anisotropy&&s.enable(17),g.alphaHash&&s.enable(18),g.batching&&s.enable(19),g.dispersion&&s.enable(20),g.batchingColor&&s.enable(21),g.gradientMap&&s.enable(22),E.push(s.mask),s.disableAll(),g.fog&&s.enable(0),g.useFog&&s.enable(1),g.flatShading&&s.enable(2),g.logarithmicDepthBuffer&&s.enable(3),g.reversedDepthBuffer&&s.enable(4),g.skinning&&s.enable(5),g.morphTargets&&s.enable(6),g.morphNormals&&s.enable(7),g.morphColors&&s.enable(8),g.premultipliedAlpha&&s.enable(9),g.shadowMapEnabled&&s.enable(10),g.doubleSided&&s.enable(11),g.flipSided&&s.enable(12),g.useDepthPacking&&s.enable(13),g.dithering&&s.enable(14),g.transmission&&s.enable(15),g.sheen&&s.enable(16),g.opaque&&s.enable(17),g.pointsUvs&&s.enable(18),g.decodeVideoTexture&&s.enable(19),g.decodeVideoTextureEmissive&&s.enable(20),g.alphaToCoverage&&s.enable(21),E.push(s.mask)}function T(E){let g=x[E.type],C;if(g){let B=vi[g];C=lc.clone(B.uniforms)}else C=E.uniforms;return C}function D(E,g){let C;for(let B=0,G=f.length;B<G;B++){let k=f[B];if(k.cacheKey===g){C=k,++C.usedTimes;break}}return C===void 0&&(C=new Id(i,g,E,o),f.push(C)),C}function S(E){if(--E.usedTimes===0){let g=f.indexOf(E);f[g]=f[f.length-1],f.pop(),E.destroy()}}function A(E){l.remove(E)}function P(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:T,acquireProgram:D,releaseProgram:S,releaseShaderCache:A,programs:f,dispose:P}}function Nd(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let s=i.get(a);return s===void 0&&(s={},i.set(a,s)),s}function r(a){i.delete(a)}function n(a,s,l){i.get(a)[s]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:r,update:n,dispose:o}}function sm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Od(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bd(){let i=[],e=0,t=[],r=[],n=[];function o(){e=0,t.length=0,r.length=0,n.length=0}function a(m,h,p,x,M,d){let u=i[e];return u===void 0?(u={id:m.id,object:m,geometry:h,material:p,groupOrder:x,renderOrder:m.renderOrder,z:M,group:d},i[e]=u):(u.id=m.id,u.object=m,u.geometry=h,u.material=p,u.groupOrder=x,u.renderOrder=m.renderOrder,u.z=M,u.group=d),e++,u}function s(m,h,p,x,M,d){let u=a(m,h,p,x,M,d);p.transmission>0?r.push(u):p.transparent===!0?n.push(u):t.push(u)}function l(m,h,p,x,M,d){let u=a(m,h,p,x,M,d);p.transmission>0?r.unshift(u):p.transparent===!0?n.unshift(u):t.unshift(u)}function c(m,h){t.length>1&&t.sort(m||sm),r.length>1&&r.sort(h||Od),n.length>1&&n.sort(h||Od)}function f(){for(let m=e,h=i.length;m<h;m++){let p=i[m];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:r,transparent:n,init:o,push:s,unshift:l,finish:f,sort:c}}function Gd(){let i=new WeakMap;function e(r,n){let o=i.get(r),a;return o===void 0?(a=new Bd,i.set(r,[a])):n>=o.length?(a=new Bd,o.push(a)):a=o[n],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ye};break;case"SpotLight":t={position:new N,direction:new N,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function cm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fm=0;function um(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hd(i){let e=new lm,t=cm(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new N);let n=new N,o=new qe,a=new qe;function s(c){let f=0,m=0,h=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let p=0,x=0,M=0,d=0,u=0,y=0,R=0,T=0,D=0,S=0,A=0;c.sort(um);for(let E=0,g=c.length;E<g;E++){let C=c[E],B=C.color,G=C.intensity,k=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=B.r*G,m+=B.g*G,h+=B.b*G;else if(C.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(C.sh.coefficients[X],G);A++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,r.directionalShadow[p]=V,r.directionalShadowMap[p]=W,r.directionalShadowMatrix[p]=C.shadow.matrix,y++}r.directional[p]=X,p++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(B).multiplyScalar(G),X.distance=k,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,r.spot[M]=X;let $=C.shadow;if(C.map&&(r.spotLightMap[D]=C.map,D++,$.updateMatrices(C),C.castShadow&&S++),r.spotLightMatrix[M]=$.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,r.spotShadow[M]=V,r.spotShadowMap[M]=W,T++}M++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(B).multiplyScalar(G),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),r.rectArea[d]=X,d++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,r.pointShadow[x]=V,r.pointShadowMap[x]=W,r.pointShadowMatrix[x]=C.shadow.matrix,R++}r.point[x]=X,x++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(G),X.groundColor.copy(C.groundColor).multiplyScalar(G),r.hemi[u]=X,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=fe.LTC_FLOAT_1,r.rectAreaLTC2=fe.LTC_FLOAT_2):(r.rectAreaLTC1=fe.LTC_HALF_1,r.rectAreaLTC2=fe.LTC_HALF_2)),r.ambient[0]=f,r.ambient[1]=m,r.ambient[2]=h;let P=r.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==M||P.rectAreaLength!==d||P.hemiLength!==u||P.numDirectionalShadows!==y||P.numPointShadows!==R||P.numSpotShadows!==T||P.numSpotMaps!==D||P.numLightProbes!==A)&&(r.directional.length=p,r.spot.length=M,r.rectArea.length=d,r.point.length=x,r.hemi.length=u,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=T+D-S,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=S,r.numLightProbes=A,P.directionalLength=p,P.pointLength=x,P.spotLength=M,P.rectAreaLength=d,P.hemiLength=u,P.numDirectionalShadows=y,P.numPointShadows=R,P.numSpotShadows=T,P.numSpotMaps=D,P.numLightProbes=A,r.version=fm++)}function l(c,f){let m=0,h=0,p=0,x=0,M=0,d=f.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let R=c[u];if(R.isDirectionalLight){let T=r.directional[m];T.direction.setFromMatrixPosition(R.matrixWorld),n.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(d),m++}else if(R.isSpotLight){let T=r.spot[p];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(R.matrixWorld),n.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(d),p++}else if(R.isRectAreaLight){let T=r.rectArea[x];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),a.identity(),o.copy(R.matrixWorld),o.premultiply(d),a.extractRotation(o),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(R.isPointLight){let T=r.point[h];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(d),h++}else if(R.isHemisphereLight){let T=r.hemi[M];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(d),M++}}}return{setup:s,setupView:l,state:r}}function Vd(i){let e=new Hd(i),t=[],r=[];function n(f){c.camera=f,t.length=0,r.length=0}function o(f){t.push(f)}function a(f){r.push(f)}function s(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function zd(i){let e=new WeakMap;function t(n,o=0){let a=e.get(n),s;return a===void 0?(s=new Vd(i),e.set(n,[s])):o>=a.length?(s=new Vd(i),a.push(s)):s=a[o],s}function r(){e=new WeakMap}return{get:t,dispose:r}}var kd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Wd=`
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
`;function Xd(i,e,t){let r=new si,n=new He,o=new He,a=new Qe,s=new Ca({depthPacking:Dl}),l=new Pa,c={},f=t.maxTextureSize,m={[ni]:ht,[ht]:ni,[Ht]:Ht},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:kd,fragmentShader:Wd}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ct(x,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let u=this.type;this.render=function(S,A,P){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let E=i.getRenderTarget(),g=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(di),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let G=u!==Si&&this.type===Si,k=u===Si&&this.type!==Si;for(let W=0,X=S.length;W<X;W++){let $=S[W],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let ce=V.getFrameExtents();if(n.multiply(ce),o.copy(V.mapSize),(n.x>f||n.y>f)&&(n.x>f&&(o.x=Math.floor(f/ce.x),n.x=o.x*ce.x,V.mapSize.x=o.x),n.y>f&&(o.y=Math.floor(f/ce.y),n.y=o.y*ce.y,V.mapSize.y=o.y)),V.map===null||G===!0||k===!0){let ee=this.type!==Si?{minFilter:At,magFilter:At}:{};V.map!==null&&V.map.dispose(),V.map=new ei(n.x,n.y,ee),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let I=V.getViewportCount();for(let ee=0;ee<I;ee++){let re=V.getViewport(ee);a.set(o.x*re.x,o.y*re.y,o.x*re.z,o.y*re.w),B.viewport(a),V.updateMatrices($,ee),r=V.getFrustum(),T(A,P,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Si&&y(V,P),V.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(E,g,C)};function y(S,A){let P=e.update(M);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ei(n.x,n.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,P,h,M,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,P,p,M,null)}function R(S,A,P,E){let g=null,C=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)g=C;else if(g=P.isPointLight===!0?l:s,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=g.uuid,G=A.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let W=k[G];W===void 0&&(W=g.clone(),k[G]=W,A.addEventListener("dispose",D)),g=W}if(g.visible=A.visible,g.wireframe=A.wireframe,E===Si?g.side=A.shadowSide!==null?A.shadowSide:A.side:g.side=A.shadowSide!==null?A.shadowSide:m[A.side],g.alphaMap=A.alphaMap,g.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,g.map=A.map,g.clipShadows=A.clipShadows,g.clippingPlanes=A.clippingPlanes,g.clipIntersection=A.clipIntersection,g.displacementMap=A.displacementMap,g.displacementScale=A.displacementScale,g.displacementBias=A.displacementBias,g.wireframeLinewidth=A.wireframeLinewidth,g.linewidth=A.linewidth,P.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let B=i.properties.get(g);B.light=P}return g}function T(S,A,P,E,g){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&g===Si)&&(!S.frustumCulled||r.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let G=e.update(S),k=S.material;if(Array.isArray(k)){let W=G.groups;for(let X=0,$=W.length;X<$;X++){let V=W[X],ce=k[V.materialIndex];if(ce&&ce.visible){let I=R(S,ce,E,g);S.onBeforeShadow(i,S,A,P,G,I,V),i.renderBufferDirect(P,null,G,I,S,V),S.onAfterShadow(i,S,A,P,G,I,V)}}}else if(k.visible){let W=R(S,k,E,g);S.onBeforeShadow(i,S,A,P,G,W,null),i.renderBufferDirect(P,null,G,W,S,null),S.onAfterShadow(i,S,A,P,G,W,null)}}let B=S.children;for(let G=0,k=B.length;G<k;G++)T(B[G],A,P,E,g)}function D(S){S.target.removeEventListener("dispose",D);for(let P in c){let E=c[P],g=S.target.uuid;g in E&&(E[g].dispose(),delete E[g])}}}var hm={[Fo]:No,[Oo]:Ho,[Bo]:Vo,[Qi]:Go,[No]:Fo,[Ho]:Oo,[Vo]:Bo,[Go]:Qi};function qd(i,e){function t(){let L=!1,oe=new Qe,le=null,_e=new Qe(0,0,0,0);return{setMask:function(te){le!==te&&!L&&(i.colorMask(te,te,te,te),le=te)},setLocked:function(te){L=te},setClear:function(te,Z,ve,Ve,nt){nt===!0&&(te*=Ve,Z*=Ve,ve*=Ve),oe.set(te,Z,ve,Ve),_e.equals(oe)===!1&&(i.clearColor(te,Z,ve,Ve),_e.copy(oe))},reset:function(){L=!1,le=null,_e.set(-1,0,0,0)}}}function r(){let L=!1,oe=!1,le=null,_e=null,te=null;return{setReversed:function(Z){if(oe!==Z){let ve=e.get("EXT_clip_control");Z?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),oe=Z;let Ve=te;te=null,this.setClear(Ve)}},getReversed:function(){return oe},setTest:function(Z){Z?j(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Z){le!==Z&&!L&&(i.depthMask(Z),le=Z)},setFunc:function(Z){if(oe&&(Z=hm[Z]),_e!==Z){switch(Z){case Fo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Z}},setLocked:function(Z){L=Z},setClear:function(Z){te!==Z&&(oe&&(Z=1-Z),i.clearDepth(Z),te=Z)},reset:function(){L=!1,le=null,_e=null,te=null,oe=!1}}}function n(){let L=!1,oe=null,le=null,_e=null,te=null,Z=null,ve=null,Ve=null,nt=null;return{setTest:function($e){L||($e?j(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function($e){oe!==$e&&!L&&(i.stencilMask($e),oe=$e)},setFunc:function($e,Ni,Ci){(le!==$e||_e!==Ni||te!==Ci)&&(i.stencilFunc($e,Ni,Ci),le=$e,_e=Ni,te=Ci)},setOp:function($e,Ni,Ci){(Z!==$e||ve!==Ni||Ve!==Ci)&&(i.stencilOp($e,Ni,Ci),Z=$e,ve=Ni,Ve=Ci)},setLocked:function($e){L=$e},setClear:function($e){nt!==$e&&(i.clearStencil($e),nt=$e)},reset:function(){L=!1,oe=null,le=null,_e=null,te=null,Z=null,ve=null,Ve=null,nt=null}}}let o=new t,a=new r,s=new n,l=new WeakMap,c=new WeakMap,f={},m={},h=new WeakMap,p=[],x=null,M=!1,d=null,u=null,y=null,R=null,T=null,D=null,S=null,A=new ye(0,0,0),P=0,E=!1,g=null,C=null,B=null,G=null,k=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=$>=2);let ce=null,I={},ee=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),pe=new Qe().fromArray(ee),Oe=new Qe().fromArray(re);function Ae(L,oe,le,_e){let te=new Uint8Array(4),Z=i.createTexture();i.bindTexture(L,Z),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<le;ve++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(oe+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return Z}let q={};q[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),j(i.DEPTH_TEST),a.setFunc(Qi),De(!1),Se(ja),j(i.CULL_FACE),et(di);function j(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function se(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function Pe(L,oe){return m[L]!==oe?(i.bindFramebuffer(L,oe),m[L]=oe,L===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=oe),L===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function ge(L,oe){let le=p,_e=!1;if(L){le=h.get(oe),le===void 0&&(le=[],h.set(oe,le));let te=L.textures;if(le.length!==te.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,ve=te.length;Z<ve;Z++)le[Z]=i.COLOR_ATTACHMENT0+Z;le.length=te.length,_e=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,_e=!0);_e&&i.drawBuffers(le)}function ze(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let gt={[Bi]:i.FUNC_ADD,[rl]:i.FUNC_SUBTRACT,[nl]:i.FUNC_REVERSE_SUBTRACT};gt[ol]=i.MIN,gt[al]=i.MAX;let w={[sl]:i.ZERO,[ll]:i.ONE,[cl]:i.SRC_COLOR,[Un]:i.SRC_ALPHA,[ml]:i.SRC_ALPHA_SATURATE,[hl]:i.DST_COLOR,[ul]:i.DST_ALPHA,[fl]:i.ONE_MINUS_SRC_COLOR,[In]:i.ONE_MINUS_SRC_ALPHA,[pl]:i.ONE_MINUS_DST_COLOR,[dl]:i.ONE_MINUS_DST_ALPHA,[gl]:i.CONSTANT_COLOR,[_l]:i.ONE_MINUS_CONSTANT_COLOR,[xl]:i.CONSTANT_ALPHA,[vl]:i.ONE_MINUS_CONSTANT_ALPHA};function et(L,oe,le,_e,te,Z,ve,Ve,nt,$e){if(L===di){M===!0&&(se(i.BLEND),M=!1);return}if(M===!1&&(j(i.BLEND),M=!0),L!==il){if(L!==d||$e!==E){if((u!==Bi||T!==Bi)&&(i.blendEquation(i.FUNC_ADD),u=Bi,T=Bi),$e)switch(L){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.ONE,i.ONE);break;case Za:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ja:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Za:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ja:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,R=null,D=null,S=null,A.set(0,0,0),P=0,d=L,E=$e}return}te=te||oe,Z=Z||le,ve=ve||_e,(oe!==u||te!==T)&&(i.blendEquationSeparate(gt[oe],gt[te]),u=oe,T=te),(le!==y||_e!==R||Z!==D||ve!==S)&&(i.blendFuncSeparate(w[le],w[_e],w[Z],w[ve]),y=le,R=_e,D=Z,S=ve),(Ve.equals(A)===!1||nt!==P)&&(i.blendColor(Ve.r,Ve.g,Ve.b,nt),A.copy(Ve),P=nt),d=L,E=!1}function Fe(L,oe){L.side===Ht?se(i.CULL_FACE):j(i.CULL_FACE);let le=L.side===ht;oe&&(le=!le),De(le),L.blending===Oi&&L.transparent===!1?et(di):et(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),o.setMask(L.colorWrite);let _e=L.stencilWrite;s.setTest(_e),_e&&(s.setMask(L.stencilWriteMask),s.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),s.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Me(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(L){g!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),g=L)}function Se(L){L!==Qs?(j(i.CULL_FACE),L!==C&&(L===ja?i.cullFace(i.BACK):L===el?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),C=L}function lt(L){L!==B&&(X&&i.lineWidth(L),B=L)}function Me(L,oe,le){L?(j(i.POLYGON_OFFSET_FILL),(G!==oe||k!==le)&&(i.polygonOffset(oe,le),G=oe,k=le)):se(i.POLYGON_OFFSET_FILL)}function We(L){L?j(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Pt(L){L===void 0&&(L=i.TEXTURE0+W-1),ce!==L&&(i.activeTexture(L),ce=L)}function vt(L,oe,le){le===void 0&&(ce===null?le=i.TEXTURE0+W-1:le=ce);let _e=I[le];_e===void 0&&(_e={type:void 0,texture:void 0},I[le]=_e),(_e.type!==L||_e.texture!==oe)&&(ce!==le&&(i.activeTexture(le),ce=le),i.bindTexture(L,oe||q[L]),_e.type=L,_e.texture=oe)}function b(){let L=I[ce];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(L){pe.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),pe.copy(L))}function Ne(L){Oe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Oe.copy(L))}function be(L,oe){let le=c.get(oe);le===void 0&&(le=new WeakMap,c.set(oe,le));let _e=le.get(L);_e===void 0&&(_e=i.getUniformBlockIndex(oe,L.name),le.set(L,_e))}function ue(L,oe){let _e=c.get(oe).get(L);l.get(oe)!==_e&&(i.uniformBlockBinding(oe,_e,L.__bindingPointIndex),l.set(oe,_e))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ce=null,I={},m={},h=new WeakMap,p=[],x=null,M=!1,d=null,u=null,y=null,R=null,T=null,D=null,S=null,A=new ye(0,0,0),P=0,E=!1,g=null,C=null,B=null,G=null,k=null,pe.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:j,disable:se,bindFramebuffer:Pe,drawBuffers:ge,useProgram:ze,setBlending:et,setMaterial:Fe,setFlipSided:De,setCullFace:Se,setLineWidth:lt,setPolygonOffset:Me,setScissorTest:We,activeTexture:Pt,bindTexture:vt,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:Te,texImage3D:ne,updateUBOMapping:be,uniformBlockBinding:ue,texStorage2D:ae,texStorage3D:Ee,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Re,scissor:he,viewport:Ne,reset:ke}}function Yd(i,e,t,r,n,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,f=new WeakMap,m,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,_){return p?new OffscreenCanvas(b,_):Kr("canvas")}function M(b,_,O){let K=1,Q=vt(b);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Y=Math.floor(K*Q.width),Re=Math.floor(K*Q.height);m===void 0&&(m=x(Y,Re));let ae=_?x(Y,Re):m;return ae.width=Y,ae.height=Re,ae.getContext("2d").drawImage(b,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Re+")."),ae}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function d(b){return b.generateMipmaps}function u(b){i.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(b,_,O,K,Q=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=_;if(_===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),_===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),_===i.RGBA){let Re=Q?_r:Xe.getTransfer(K);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Re===Ke?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function T(b,_){let O;return b?_===null||_===oi||_===Hi?O=i.DEPTH24_STENCIL8:_===Nt?O=i.DEPTH32F_STENCIL8:_===Gi&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===oi||_===Hi?O=i.DEPTH_COMPONENT24:_===Nt?O=i.DEPTH_COMPONENT32F:_===Gi&&(O=i.DEPTH_COMPONENT16),O}function D(b,_){return d(b)===!0||b.isFramebufferTexture&&b.minFilter!==At&&b.minFilter!==Kt?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function S(b){let _=b.target;_.removeEventListener("dispose",S),P(_),_.isVideoTexture&&f.delete(_)}function A(b){let _=b.target;_.removeEventListener("dispose",A),g(_)}function P(b){let _=r.get(b);if(_.__webglInit===void 0)return;let O=b.source,K=h.get(O);if(K){let Q=K[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(b),Object.keys(K).length===0&&h.delete(O)}r.remove(b)}function E(b){let _=r.get(b);i.deleteTexture(_.__webglTexture);let O=b.source,K=h.get(O);delete K[_.__cacheKey],a.memory.textures--}function g(b){let _=r.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),r.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let Q=0;Q<_.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=b.textures;for(let K=0,Q=O.length;K<Q;K++){let Y=r.get(O[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),r.remove(O[K])}r.remove(b)}let C=0;function B(){C=0}function G(){let b=C;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),C+=1,b}function k(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function W(b,_){let O=r.get(b);if(b.isVideoTexture&&We(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){let K=b.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,b,_);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function X(b,_){let O=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){q(O,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function $(b,_){let O=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){q(O,b,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function V(b,_){let O=r.get(b);if(b.version>0&&O.__version!==b.version){j(O,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let ce={[gr]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Nn]:i.MIRRORED_REPEAT},I={[At]:i.NEAREST,[Cl]:i.NEAREST_MIPMAP_NEAREST,[On]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},ee={[Ul]:i.NEVER,[Gl]:i.ALWAYS,[Il]:i.LESS,[$o]:i.LEQUAL,[Fl]:i.EQUAL,[Bl]:i.GEQUAL,[Nl]:i.GREATER,[Ol]:i.NOTEQUAL};function re(b,_){if(_.type===Nt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Kt||_.magFilter===ko||_.magFilter===On||_.magFilter===Ti||_.minFilter===Kt||_.minFilter===ko||_.minFilter===On||_.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ce[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ce[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ce[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,I[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,I[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===At||_.minFilter!==On&&_.minFilter!==Ti||_.type===Nt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||r.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),r.get(_).__currentAnisotropy=_.anisotropy}}}function pe(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",S));let K=_.source,Q=h.get(K);Q===void 0&&(Q={},h.set(K,Q));let Y=k(_);if(Y!==b.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[Y].usedTimes++;let Re=Q[b.__cacheKey];Re!==void 0&&(Q[b.__cacheKey].usedTimes--,Re.usedTimes===0&&E(_)),b.__cacheKey=Y,b.__webglTexture=Q[Y].texture}return O}function Oe(b,_,O){return Math.floor(Math.floor(b/O)/_)}function Ae(b,_,O,K){let Y=b.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,K,_.data);else{Y.sort((ne,he)=>ne.start-he.start);let Re=0;for(let ne=1;ne<Y.length;ne++){let he=Y[Re],Ne=Y[ne],be=he.start+he.count,ue=Oe(Ne.start,_.width,4),ke=Oe(he.start,_.width,4);Ne.start<=be+1&&ue===ke&&Oe(Ne.start+Ne.count-1,_.width,4)===ue?he.count=Math.max(he.count,Ne.start+Ne.count-he.start):(++Re,Y[Re]=Ne)}Y.length=Re+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ne=0,he=Y.length;ne<he;ne++){let Ne=Y[ne],be=Math.floor(Ne.start/4),ue=Math.ceil(Ne.count/4),ke=be%_.width,L=Math.floor(be/_.width),oe=ue,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,ke,L,oe,le,O,K,_.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function q(b,_,O){let K=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=i.TEXTURE_3D);let Q=pe(b,_),Y=_.source;t.bindTexture(K,b.__webglTexture,i.TEXTURE0+O);let Re=r.get(Y);if(Y.version!==Re.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);let ae=Xe.getPrimaries(Xe.workingColorSpace),Ee=_.colorSpace===pi?null:Xe.getPrimaries(_.colorSpace),Te=_.colorSpace===pi||ae===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ne=M(_.image,!1,n.maxTextureSize);ne=Pt(_,ne);let he=o.convert(_.format,_.colorSpace),Ne=o.convert(_.type),be=R(_.internalFormat,he,Ne,_.colorSpace,_.isVideoTexture);re(K,_);let ue,ke=_.mipmaps,L=_.isVideoTexture!==!0,oe=Re.__version===void 0||Q===!0,le=Y.dataReady,_e=D(_,ne);if(_.isDepthTexture)be=T(_.format===zi,_.type),oe&&(L?t.texStorage2D(i.TEXTURE_2D,1,be,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,be,ne.width,ne.height,0,he,Ne,null));else if(_.isDataTexture)if(ke.length>0){L&&oe&&t.texStorage2D(i.TEXTURE_2D,_e,be,ke[0].width,ke[0].height);for(let te=0,Z=ke.length;te<Z;te++)ue=ke[te],L?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,he,Ne,ue.data):t.texImage2D(i.TEXTURE_2D,te,be,ue.width,ue.height,0,he,Ne,ue.data);_.generateMipmaps=!1}else L?(oe&&t.texStorage2D(i.TEXTURE_2D,_e,be,ne.width,ne.height),le&&Ae(_,ne,he,Ne)):t.texImage2D(i.TEXTURE_2D,0,be,ne.width,ne.height,0,he,Ne,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,be,ke[0].width,ke[0].height,ne.depth);for(let te=0,Z=ke.length;te<Z;te++)if(ue=ke[te],_.format!==Lt)if(he!==null)if(L){if(le)if(_.layerUpdates.size>0){let ve=bs(ue.width,ue.height,_.format,_.type);for(let Ve of _.layerUpdates){let nt=ue.data.subarray(Ve*ve/ue.data.BYTES_PER_ELEMENT,(Ve+1)*ve/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ve,ue.width,ue.height,1,he,nt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ne.depth,he,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,be,ue.width,ue.height,ne.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ue.width,ue.height,ne.depth,he,Ne,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,be,ue.width,ue.height,ne.depth,0,he,Ne,ue.data)}else{L&&oe&&t.texStorage2D(i.TEXTURE_2D,_e,be,ke[0].width,ke[0].height);for(let te=0,Z=ke.length;te<Z;te++)ue=ke[te],_.format!==Lt?he!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,he,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,te,be,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ue.width,ue.height,he,Ne,ue.data):t.texImage2D(i.TEXTURE_2D,te,be,ue.width,ue.height,0,he,Ne,ue.data)}else if(_.isDataArrayTexture)if(L){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,be,ne.width,ne.height,ne.depth),le)if(_.layerUpdates.size>0){let te=bs(ne.width,ne.height,_.format,_.type);for(let Z of _.layerUpdates){let ve=ne.data.subarray(Z*te/ne.data.BYTES_PER_ELEMENT,(Z+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,he,Ne,ve)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,he,Ne,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ne.width,ne.height,ne.depth,0,he,Ne,ne.data);else if(_.isData3DTexture)L?(oe&&t.texStorage3D(i.TEXTURE_3D,_e,be,ne.width,ne.height,ne.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,he,Ne,ne.data)):t.texImage3D(i.TEXTURE_3D,0,be,ne.width,ne.height,ne.depth,0,he,Ne,ne.data);else if(_.isFramebufferTexture){if(oe)if(L)t.texStorage2D(i.TEXTURE_2D,_e,be,ne.width,ne.height);else{let te=ne.width,Z=ne.height;for(let ve=0;ve<_e;ve++)t.texImage2D(i.TEXTURE_2D,ve,be,te,Z,0,he,Ne,null),te>>=1,Z>>=1}}else if(ke.length>0){if(L&&oe){let te=vt(ke[0]);t.texStorage2D(i.TEXTURE_2D,_e,be,te.width,te.height)}for(let te=0,Z=ke.length;te<Z;te++)ue=ke[te],L?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,he,Ne,ue):t.texImage2D(i.TEXTURE_2D,te,be,he,Ne,ue);_.generateMipmaps=!1}else if(L){if(oe){let te=vt(ne);t.texStorage2D(i.TEXTURE_2D,_e,be,te.width,te.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ne,ne)}else t.texImage2D(i.TEXTURE_2D,0,be,he,Ne,ne);d(_)&&u(K),Re.__version=Y.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function j(b,_,O){if(_.image.length!==6)return;let K=pe(b,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let Y=r.get(Q);if(Q.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+O);let Re=Xe.getPrimaries(Xe.workingColorSpace),ae=_.colorSpace===pi?null:Xe.getPrimaries(_.colorSpace),Ee=_.colorSpace===pi||Re===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Te=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,he=[];for(let Z=0;Z<6;Z++)!Te&&!ne?he[Z]=M(_.image[Z],!0,n.maxCubemapSize):he[Z]=ne?_.image[Z].image:_.image[Z],he[Z]=Pt(_,he[Z]);let Ne=he[0],be=o.convert(_.format,_.colorSpace),ue=o.convert(_.type),ke=R(_.internalFormat,be,ue,_.colorSpace),L=_.isVideoTexture!==!0,oe=Y.__version===void 0||K===!0,le=Q.dataReady,_e=D(_,Ne);re(i.TEXTURE_CUBE_MAP,_);let te;if(Te){L&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,ke,Ne.width,Ne.height);for(let Z=0;Z<6;Z++){te=he[Z].mipmaps;for(let ve=0;ve<te.length;ve++){let Ve=te[ve];_.format!==Lt?be!==null?L?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve,0,0,Ve.width,Ve.height,be,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve,ke,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve,0,0,Ve.width,Ve.height,be,ue,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve,ke,Ve.width,Ve.height,0,be,ue,Ve.data)}}}else{if(te=_.mipmaps,L&&oe){te.length>0&&_e++;let Z=vt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,ke,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,he[Z].width,he[Z].height,be,ue,he[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ke,he[Z].width,he[Z].height,0,be,ue,he[Z].data);for(let ve=0;ve<te.length;ve++){let nt=te[ve].image[Z].image;L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve+1,0,0,nt.width,nt.height,be,ue,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve+1,ke,nt.width,nt.height,0,be,ue,nt.data)}}else{L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be,ue,he[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ke,be,ue,he[Z]);for(let ve=0;ve<te.length;ve++){let Ve=te[ve];L?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve+1,0,0,be,ue,Ve.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ve+1,ke,be,ue,Ve.image[Z])}}}d(_)&&u(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function se(b,_,O,K,Q,Y){let Re=o.convert(O.format,O.colorSpace),ae=o.convert(O.type),Ee=R(O.internalFormat,Re,ae,O.colorSpace),Te=r.get(_),ne=r.get(O);if(ne.__renderTarget=_,!Te.__hasExternalTextures){let he=Math.max(1,_.width>>Y),Ne=Math.max(1,_.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,Ee,he,Ne,_.depth,0,Re,ae,null):t.texImage2D(Q,Y,Ee,he,Ne,0,Re,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Me(_)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,ne.__webglTexture,0,lt(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,ne.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(b,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let K=_.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=T(_.stencilBuffer,Q),Re=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=lt(_);Me(_)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Y,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,b)}else{let K=_.textures;for(let Q=0;Q<K.length;Q++){let Y=K[Q],Re=o.convert(Y.format,Y.colorSpace),ae=o.convert(Y.type),Ee=R(Y.internalFormat,Re,ae,Y.colorSpace),Te=lt(_);O&&Me(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Ee,_.width,_.height):Me(_)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,Ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=r.get(_.depthTexture);K.__renderTarget=_,(!K.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);let Q=K.__webglTexture,Y=lt(_);if(_.depthTexture.format===Vi)Me(_)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===zi)Me(_)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ze(b){let _=r.get(b),O=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let K=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=K}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let K=b.texture.mipmaps;K&&K.length>0?ge(_.__webglFramebuffer[0],b):ge(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=i.createRenderbuffer(),Pe(_.__webglDepthbuffer[K],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{let K=b.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Pe(_.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(b,_,O){let K=r.get(b);_!==void 0&&se(K.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ze(b)}function w(b){let _=b.texture,O=r.get(b),K=r.get(_);b.addEventListener("dispose",A);let Q=b.textures,Y=b.isWebGLCubeRenderTarget===!0,Re=Q.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=_.version,a.memory.textures++),Y){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let Ee=0;Ee<_.mipmaps.length;Ee++)O.__webglFramebuffer[ae][Ee]=i.createFramebuffer()}else O.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<_.mipmaps.length;ae++)O.__webglFramebuffer[ae]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ae=0,Ee=Q.length;ae<Ee;ae++){let Te=r.get(Q[ae]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Me(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let Ee=Q[ae];O.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);let Te=o.convert(Ee.format,Ee.colorSpace),ne=o.convert(Ee.type),he=R(Ee.internalFormat,Te,ne,Ee.colorSpace,b.isXRRenderTarget===!0),Ne=lt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,he,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),re(i.TEXTURE_CUBE_MAP,_);for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ee=0;Ee<_.mipmaps.length;Ee++)se(O.__webglFramebuffer[ae][Ee],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee);else se(O.__webglFramebuffer[ae],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);d(_)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ae=0,Ee=Q.length;ae<Ee;ae++){let Te=Q[ae],ne=r.get(Te),he=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(he=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ne.__webglTexture),re(he,Te),se(O.__webglFramebuffer,b,Te,i.COLOR_ATTACHMENT0+ae,he,0),d(Te)&&u(he)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ae=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),re(ae,_),_.mipmaps&&_.mipmaps.length>0)for(let Ee=0;Ee<_.mipmaps.length;Ee++)se(O.__webglFramebuffer[Ee],b,_,i.COLOR_ATTACHMENT0,ae,Ee);else se(O.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,ae,0);d(_)&&u(ae),t.unbindTexture()}b.depthBuffer&&ze(b)}function et(b){let _=b.textures;for(let O=0,K=_.length;O<K;O++){let Q=_[O];if(d(Q)){let Y=y(b),Re=r.get(Q).__webglTexture;t.bindTexture(Y,Re),u(Y),t.unbindTexture()}}}let Fe=[],De=[];function Se(b){if(b.samples>0){if(Me(b)===!1){let _=b.textures,O=b.width,K=b.height,Q=i.COLOR_BUFFER_BIT,Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=r.get(b),ae=_.length>1;if(ae)for(let Te=0;Te<_.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Ee=b.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<_.length;Te++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let ne=r.get(_[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,Q,i.NEAREST),l===!0&&(Fe.length=0,De.length=0,Fe.push(i.COLOR_ATTACHMENT0+Te),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Fe.push(Y),De.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Te=0;Te<_.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let ne=r.get(_[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function lt(b){return Math.min(n.maxSamples,b.samples)}function Me(b){let _=r.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function We(b){let _=a.render.frame;f.get(b)!==_&&(f.set(b,_),b.update())}function Pt(b,_){let O=b.colorSpace,K=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==bi&&O!==pi&&(Xe.getTransfer(O)===Ke?(K!==Lt||Q!==Dt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function vt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=gt,this.setupRenderTarget=w,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Me}function jd(i,e){function t(r,n=pi){let o,a=Xe.getTransfer(n);if(r===Dt)return i.UNSIGNED_BYTE;if(r===Br)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Gr)return i.UNSIGNED_SHORT_5_5_5_1;if(r===qo)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===Yo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===Wo)return i.BYTE;if(r===Xo)return i.SHORT;if(r===Gi)return i.UNSIGNED_SHORT;if(r===Or)return i.INT;if(r===oi)return i.UNSIGNED_INT;if(r===Nt)return i.FLOAT;if(r===Li)return i.HALF_FLOAT;if(r===jo)return i.ALPHA;if(r===Ko)return i.RGB;if(r===Lt)return i.RGBA;if(r===Vi)return i.DEPTH_COMPONENT;if(r===zi)return i.DEPTH_STENCIL;if(r===Hr)return i.RED;if(r===Vr)return i.RED_INTEGER;if(r===Zo)return i.RG;if(r===zr)return i.RG_INTEGER;if(r===kr)return i.RGBA_INTEGER;if(r===Wr||r===Xr||r===qr||r===Yr)if(a===Ke)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Wr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Wr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Yr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bn||r===Gn||r===Hn||r===Vn)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Bn)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Gn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Hn)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vn)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===zn||r===kn||r===Wn)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zn||r===kn)return a===Ke?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Wn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xn||r===qn||r===Yn||r===jn||r===Kn||r===Zn||r===Jn||r===$n||r===Qn||r===eo||r===to||r===io||r===ro||r===no)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Xn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===jn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Zn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Jn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===$n)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qn)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===eo)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===to)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===io)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ro)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===no)return a===Ke?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===oo||r===ao||r===so)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===oo)return a===Ke?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ao)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===so)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lo||r===co||r===fo||r===uo)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===lo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===co)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===fo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===uo)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hi?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}var pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mm=`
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

}`,Ha=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new xn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Zt({vertexShader:pm,fragmentShader:mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new vn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Va=class extends Qt{constructor(e,t){super();let r=this,n=null,o=1,a=null,s="local-floor",l=1,c=null,f=null,m=null,h=null,p=null,x=null,M=typeof XRWebGLBinding<"u",d=new Ha,u={},y=t.getContextAttributes(),R=null,T=null,D=[],S=[],A=new He,P=null,E=new yt;E.viewport=new Qe;let g=new yt;g.viewport=new Qe;let C=[E,g],B=new Ua,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=D[q];return j===void 0&&(j=new pn,D[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=D[q];return j===void 0&&(j=new pn,D[q]=j),j.getGripSpace()},this.getHand=function(q){let j=D[q];return j===void 0&&(j=new pn,D[q]=j),j.getHandSpace()};function W(q){let j=S.indexOf(q.inputSource);if(j===-1)return;let se=D[j];se!==void 0&&(se.update(q.inputSource,q.frame,c||a),se.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",$);for(let q=0;q<D.length;q++){let j=S[q];j!==null&&(S[q]=null,D[q].disconnect(j))}G=null,k=null,d.reset();for(let q in u)delete u[q];e.setRenderTarget(R),p=null,h=null,m=null,n=null,T=null,Ae.stop(),r.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(n,t)),m},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(R=e.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",X),n.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Pe=null,ge=null;y.depth&&(ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?zi:Vi,Pe=y.stencil?Hi:oi);let ze={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:o};m=this.getBinding(),h=m.createProjectionLayer(ze),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new ei(h.textureWidth,h.textureHeight,{format:Lt,type:Dt,depthTexture:new _n(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new ei(p.framebufferWidth,p.framebufferHeight,{format:Lt,type:Dt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(s),Ae.setContext(n),Ae.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function $(q){for(let j=0;j<q.removed.length;j++){let se=q.removed[j],Pe=S.indexOf(se);Pe>=0&&(S[Pe]=null,D[Pe].disconnect(se))}for(let j=0;j<q.added.length;j++){let se=q.added[j],Pe=S.indexOf(se);if(Pe===-1){for(let ze=0;ze<D.length;ze++)if(ze>=S.length){S.push(se),Pe=ze;break}else if(S[ze]===null){S[ze]=se,Pe=ze;break}if(Pe===-1)break}let ge=D[Pe];ge&&ge.connect(se)}}let V=new N,ce=new N;function I(q,j,se){V.setFromMatrixPosition(j.matrixWorld),ce.setFromMatrixPosition(se.matrixWorld);let Pe=V.distanceTo(ce),ge=j.projectionMatrix.elements,ze=se.projectionMatrix.elements,gt=ge[14]/(ge[10]-1),w=ge[14]/(ge[10]+1),et=(ge[9]+1)/ge[5],Fe=(ge[9]-1)/ge[5],De=(ge[8]-1)/ge[0],Se=(ze[8]+1)/ze[0],lt=gt*De,Me=gt*Se,We=Pe/(-De+Se),Pt=We*-De;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Pt),q.translateZ(We),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ge[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let vt=gt+We,b=w+We,_=lt-Pt,O=Me+(Pe-Pt),K=et*w/b*vt,Q=Fe*w/b*vt;q.projectionMatrix.makePerspective(_,O,K,Q,vt,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ee(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let j=q.near,se=q.far;d.texture!==null&&(d.depthNear>0&&(j=d.depthNear),d.depthFar>0&&(se=d.depthFar)),B.near=g.near=E.near=j,B.far=g.far=E.far=se,(G!==B.near||k!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,k=B.far),B.layers.mask=q.layers.mask|6,E.layers.mask=B.layers.mask&3,g.layers.mask=B.layers.mask&5;let Pe=q.parent,ge=B.cameras;ee(B,Pe);for(let ze=0;ze<ge.length;ze++)ee(ge[ze],Pe);ge.length===2?I(B,E,g):B.projectionMatrix.copy(E.projectionMatrix),re(q,B,Pe)};function re(q,j,se){se===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(se.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ln*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(B)},this.getCameraTexture=function(q){return u[q]};let pe=null;function Oe(q,j){if(f=j.getViewerPose(c||a),x=j,f!==null){let se=f.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Pe=!1;se.length!==B.cameras.length&&(B.cameras.length=0,Pe=!0);for(let w=0;w<se.length;w++){let et=se[w],Fe=null;if(p!==null)Fe=p.getViewport(et);else{let Se=m.getViewSubImage(h,et);Fe=Se.viewport,w===0&&(e.setRenderTargetTextures(T,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(T))}let De=C[w];De===void 0&&(De=new yt,De.layers.enable(w),De.viewport=new Qe,C[w]=De),De.matrix.fromArray(et.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(et.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),w===0&&(B.matrix.copy(De.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pe===!0&&B.cameras.push(De)}let ge=n.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&M){m=r.getBinding();let w=m.getDepthInformation(se[0]);w&&w.isValid&&w.texture&&d.init(w,n.renderState)}if(ge&&ge.includes("camera-access")&&M){e.state.unbindTexture(),m=r.getBinding();for(let w=0;w<se.length;w++){let et=se[w].camera;if(et){let Fe=u[et];Fe||(Fe=new xn,u[et]=Fe);let De=m.getCameraImage(et);Fe.sourceTexture=De}}}}for(let se=0;se<D.length;se++){let Pe=S[se],ge=D[se];Pe!==null&&ge!==void 0&&ge.update(Pe,j,c||a)}pe&&pe(q,j),j.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:j}),x=null}let Ae=new Ia;Ae.setAnimationLoop(Oe),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}};var wr=new kt,gm=new qe;function Kd(i,e){function t(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function r(d,u){u.color.getRGB(d.fogColor.value,Ta(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function n(d,u,y,R,T){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(d,u):u.isMeshToonMaterial?(o(d,u),m(d,u)):u.isMeshPhongMaterial?(o(d,u),f(d,u)):u.isMeshStandardMaterial?(o(d,u),h(d,u),u.isMeshPhysicalMaterial&&p(d,u,T)):u.isMeshMatcapMaterial?(o(d,u),x(d,u)):u.isMeshDepthMaterial?o(d,u):u.isMeshDistanceMaterial?(o(d,u),M(d,u)):u.isMeshNormalMaterial?o(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&s(d,u)):u.isPointsMaterial?l(d,u,y,R):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,t(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===ht&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,t(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===ht&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,t(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,t(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let y=e.get(u),R=y.envMap,T=y.envMapRotation;R&&(d.envMap.value=R,wr.copy(T),wr.x*=-1,wr.y*=-1,wr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),d.envMapRotation.value.setFromMatrix4(gm.makeRotationFromEuler(wr)),d.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform))}function s(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,y,R){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*y,d.scale.value=R*.5,u.map&&(d.map.value=u.map,t(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,t(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,t(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function f(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function m(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function h(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function p(d,u,y){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ht&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,u){u.matcap&&(d.matcap.value=u.matcap)}function M(d,u){let y=e.get(u).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function Zd(i,e,t,r){let n={},o={},a=[],s=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,R){let T=R.program;r.uniformBlockBinding(y,T)}function c(y,R){let T=n[y.id];T===void 0&&(x(y),T=f(y),n[y.id]=T,y.addEventListener("dispose",d));let D=R.program;r.updateUBOMapping(y,D);let S=e.render.frame;o[y.id]!==S&&(h(y),o[y.id]=S)}function f(y){let R=m();y.__bindingPointIndex=R;let T=i.createBuffer(),D=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,D,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,T),T}function m(){for(let y=0;y<s;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let R=n[y.id],T=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,A=T.length;S<A;S++){let P=Array.isArray(T[S])?T[S]:[T[S]];for(let E=0,g=P.length;E<g;E++){let C=P[E];if(p(C,S,E,D)===!0){let B=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],k=0;for(let W=0;W<G.length;W++){let X=G[W],$=M(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,B+k,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,k),k+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,R,T,D){let S=y.value,A=R+"_"+T;if(D[A]===void 0)return typeof S=="number"||typeof S=="boolean"?D[A]=S:D[A]=S.clone(),!0;{let P=D[A];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return D[A]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function x(y){let R=y.uniforms,T=0,D=16;for(let A=0,P=R.length;A<P;A++){let E=Array.isArray(R[A])?R[A]:[R[A]];for(let g=0,C=E.length;g<C;g++){let B=E[g],G=Array.isArray(B.value)?B.value:[B.value];for(let k=0,W=G.length;k<W;k++){let X=G[k],$=M(X),V=T%D,ce=V%$.boundary,I=V+ce;T+=ce,I!==0&&D-I<$.storage&&(T+=D-I),B.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=T,T+=$.storage}}}let S=T%D;return S>0&&(T+=D-S),y.__size=T,y.__cache={},this}function M(y){let R={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(R.boundary=4,R.storage=4):y.isVector2?(R.boundary=8,R.storage=8):y.isVector3||y.isColor?(R.boundary=16,R.storage=12):y.isVector4?(R.boundary=16,R.storage=16):y.isMatrix3?(R.boundary=48,R.storage=48):y.isMatrix4?(R.boundary=64,R.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),R}function d(y){let R=y.target;R.removeEventListener("dispose",d);let T=a.indexOf(R.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(n[R.id]),delete n[R.id],delete o[R.id]}function u(){for(let y in n)i.deleteBuffer(n[y]);a=[],n={},o={}}return{bind:l,update:c,dispose:u}}var wo=class{constructor(e={}){let{canvas:t=Xl(),context:r=null,depth:n=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),M=new Int32Array(4),d=null,u=null,y=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1;this._outputColorSpace=Et;let S=0,A=0,P=null,E=-1,g=null,C=new Qe,B=new Qe,G=null,k=new ye(0),W=0,X=t.width,$=t.height,V=1,ce=null,I=null,ee=new Qe(0,0,X,$),re=new Qe(0,0,X,$),pe=!1,Oe=new si,Ae=!1,q=!1,j=new qe,se=new N,Pe=new Qe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function gt(){return P===null?V:1}let w=r;function et(v,U){return t.getContext(v,U)}try{let v={alpha:!0,depth:n,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",te,!1),w===null){let U="webgl2";if(w=et(U,v),w===null)throw et(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Fe,De,Se,lt,Me,We,Pt,vt,b,_,O,K,Q,Y,Re,ae,Ee,Te,ne,he,Ne,be,ue,ke;function L(){Fe=new ud(w),Fe.init(),be=new jd(w,Fe),De=new td(w,Fe,e,be),Se=new qd(w,Fe),De.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),lt=new pd(w),Me=new Nd,We=new Yd(w,Fe,Se,Me,De,be,lt),Pt=new rd(T),vt=new fd(T),b=new _c(w),ue=new Qu(w,b),_=new dd(w,b,lt,ue),O=new gd(w,_,b,lt),ne=new md(w,De,We),ae=new id(Me),K=new Fd(T,Pt,vt,Fe,De,ue,ae),Q=new Kd(T,Me),Y=new Gd,Re=new zd(Fe),Te=new $u(T,Pt,vt,Se,O,p,l),Ee=new Xd(T,O,De),ke=new Zd(w,lt,De,Se),he=new ed(w,Fe,lt),Ne=new hd(w,Fe,lt),lt.programs=K.programs,T.capabilities=De,T.extensions=Fe,T.properties=Me,T.renderLists=Y,T.shadowMap=Ee,T.state=Se,T.info=lt}L();let oe=new Va(T,w);this.xr=oe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let v=Fe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Fe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(v){v!==void 0&&(V=v,this.setSize(X,$,!1))},this.getSize=function(v){return v.set(X,$)},this.setSize=function(v,U,H=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=v,$=U,t.width=Math.floor(v*V),t.height=Math.floor(U*V),H===!0&&(t.style.width=v+"px",t.style.height=U+"px"),this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(X*V,$*V).floor()},this.setDrawingBufferSize=function(v,U,H){X=v,$=U,V=H,t.width=Math.floor(v*H),t.height=Math.floor(U*H),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(ee)},this.setViewport=function(v,U,H,z){v.isVector4?ee.set(v.x,v.y,v.z,v.w):ee.set(v,U,H,z),Se.viewport(C.copy(ee).multiplyScalar(V).round())},this.getScissor=function(v){return v.copy(re)},this.setScissor=function(v,U,H,z){v.isVector4?re.set(v.x,v.y,v.z,v.w):re.set(v,U,H,z),Se.scissor(B.copy(re).multiplyScalar(V).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(v){Se.setScissorTest(pe=v)},this.setOpaqueSort=function(v){ce=v},this.setTransparentSort=function(v){I=v},this.getClearColor=function(v){return v.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,H=!0){let z=0;if(v){let F=!1;if(P!==null){let ie=P.texture.format;F=ie===kr||ie===zr||ie===Vr}if(F){let ie=P.texture.type,de=ie===Dt||ie===oi||ie===Gi||ie===Hi||ie===Br||ie===Gr,xe=Te.getClearColor(),me=Te.getClearAlpha(),Ie=xe.r,Be=xe.g,we=xe.b;de?(x[0]=Ie,x[1]=Be,x[2]=we,x[3]=me,w.clearBufferuiv(w.COLOR,0,x)):(M[0]=Ie,M[1]=Be,M[2]=we,M[3]=me,w.clearBufferiv(w.COLOR,0,M))}else z|=w.COLOR_BUFFER_BIT}U&&(z|=w.DEPTH_BUFFER_BIT),H&&(z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Te.dispose(),Y.dispose(),Re.dispose(),Me.dispose(),Pt.dispose(),vt.dispose(),O.dispose(),ue.dispose(),ke.dispose(),K.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ci),oe.removeEventListener("sessionend",qs),hr.stop()};function le(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let v=lt.autoReset,U=Ee.enabled,H=Ee.autoUpdate,z=Ee.needsUpdate,F=Ee.type;L(),lt.autoReset=v,Ee.enabled=U,Ee.autoUpdate=H,Ee.needsUpdate=z,Ee.type=F}function te(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Z(v){let U=v.target;U.removeEventListener("dispose",Z),ve(U)}function ve(v){Ve(v),Me.remove(v)}function Ve(v){let U=Me.get(v).programs;U!==void 0&&(U.forEach(function(H){K.releaseProgram(H)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,U,H,z,F,ie){U===null&&(U=ge);let de=F.isMesh&&F.matrixWorld.determinant()<0,xe=lh(v,U,H,z,F);Se.setMaterial(z,de);let me=H.index,Ie=1;if(z.wireframe===!0){if(me=_.getWireframeAttribute(H),me===void 0)return;Ie=2}let Be=H.drawRange,we=H.attributes.position,je=Be.start*Ie,tt=(Be.start+Be.count)*Ie;ie!==null&&(je=Math.max(je,ie.start*Ie),tt=Math.min(tt,(ie.start+ie.count)*Ie)),me!==null?(je=Math.max(je,0),tt=Math.min(tt,me.count)):we!=null&&(je=Math.max(je,0),tt=Math.min(tt,we.count));let _t=tt-je;if(_t<0||_t===1/0)return;ue.setup(F,z,xe,H,me);let st,it=he;if(me!==null&&(st=b.get(me),it=Ne,it.setIndex(st)),F.isMesh)z.wireframe===!0?(Se.setLineWidth(z.wireframeLinewidth*gt()),it.setMode(w.LINES)):it.setMode(w.TRIANGLES);else if(F.isLine){let Le=z.linewidth;Le===void 0&&(Le=1),Se.setLineWidth(Le*gt()),F.isLineSegments?it.setMode(w.LINES):F.isLineLoop?it.setMode(w.LINE_LOOP):it.setMode(w.LINE_STRIP)}else F.isPoints?it.setMode(w.POINTS):F.isSprite&&it.setMode(w.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))it.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Le=F._multiDrawStarts,ft=F._multiDrawCounts,Ze=F._multiDrawCount,ii=me?b.get(me).bytesPerElement:1,Ur=Me.get(z).currentProgram.getUniforms();for(let ri=0;ri<Ze;ri++)Ur.setValue(w,"_gl_DrawID",ri),it.render(Le[ri]/ii,ft[ri])}else if(F.isInstancedMesh)it.renderInstances(je,_t,F.count);else if(H.isInstancedBufferGeometry){let Le=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ft=Math.min(H.instanceCount,Le);it.renderInstances(je,_t,ft)}else it.render(je,_t)};function nt(v,U,H){v.transparent===!0&&v.side===Ht&&v.forceSinglePass===!1?(v.side=ht,v.needsUpdate=!0,Po(v,U,H),v.side=ni,v.needsUpdate=!0,Po(v,U,H),v.side=Ht):Po(v,U,H)}this.compile=function(v,U,H=null){H===null&&(H=v),u=Re.get(H),u.init(U),R.push(u),H.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),v!==H&&v.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let z=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ie=F.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){let xe=ie[de];nt(xe,H,F),z.add(xe)}else nt(ie,H,F),z.add(ie)}),u=R.pop(),z},this.compileAsync=function(v,U,H=null){let z=this.compile(v,U,H);return new Promise(F=>{function ie(){if(z.forEach(function(de){Me.get(de).currentProgram.isReady()&&z.delete(de)}),z.size===0){F(v);return}setTimeout(ie,10)}Fe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let $e=null;function Ni(v){$e&&$e(v)}function Ci(){hr.stop()}function qs(){hr.start()}let hr=new Ia;hr.setAnimationLoop(Ni),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(v){$e=v,oe.setAnimationLoop(v),v===null?hr.stop():hr.start()},oe.addEventListener("sessionstart",Ci),oe.addEventListener("sessionend",qs),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(U),U=oe.getCamera()),v.isScene===!0&&v.onBeforeRender(T,v,U,P),u=Re.get(v,R.length),u.init(U),R.push(u),j.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Oe.setFromProjectionMatrix(j,Ui,U.reversedDepth),q=this.localClippingEnabled,Ae=ae.init(this.clippingPlanes,q),d=Y.get(v,y.length),d.init(),y.push(d),oe.enabled===!0&&oe.isPresenting===!0){let ie=T.xr.getDepthSensingMesh();ie!==null&&qa(ie,U,-1/0,T.sortObjects)}qa(v,U,0,T.sortObjects),d.finish(),T.sortObjects===!0&&d.sort(ce,I),ze=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ze&&Te.addToRenderList(d,v),this.info.render.frame++,Ae===!0&&ae.beginShadows();let H=u.state.shadowsArray;Ee.render(H,v,U),Ae===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=d.opaque,F=d.transmissive;if(u.setupLights(),U.isArrayCamera){let ie=U.cameras;if(F.length>0)for(let de=0,xe=ie.length;de<xe;de++){let me=ie[de];js(z,F,v,me)}ze&&Te.render(v);for(let de=0,xe=ie.length;de<xe;de++){let me=ie[de];Ys(d,v,me,me.viewport)}}else F.length>0&&js(z,F,v,U),ze&&Te.render(v),Ys(d,v,U);P!==null&&A===0&&(We.updateMultisampleRenderTarget(P),We.updateRenderTargetMipmap(P)),v.isScene===!0&&v.onAfterRender(T,v,U),ue.resetDefaultState(),E=-1,g=null,R.pop(),R.length>0?(u=R[R.length-1],Ae===!0&&ae.setGlobalState(T.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?d=y[y.length-1]:d=null};function qa(v,U,H,z){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(U);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Oe.intersectsSprite(v)){z&&Pe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(j);let de=O.update(v),xe=v.material;xe.visible&&d.push(v,de,xe,H,Pe.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Oe.intersectsObject(v))){let de=O.update(v),xe=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pe.copy(v.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Pe.copy(de.boundingSphere.center)),Pe.applyMatrix4(v.matrixWorld).applyMatrix4(j)),Array.isArray(xe)){let me=de.groups;for(let Ie=0,Be=me.length;Ie<Be;Ie++){let we=me[Ie],je=xe[we.materialIndex];je&&je.visible&&d.push(v,de,je,H,Pe.z,we)}}else xe.visible&&d.push(v,de,xe,H,Pe.z,null)}}let ie=v.children;for(let de=0,xe=ie.length;de<xe;de++)qa(ie[de],U,H,z)}function Ys(v,U,H,z){let F=v.opaque,ie=v.transmissive,de=v.transparent;u.setupLightsView(H),Ae===!0&&ae.setGlobalState(T.clippingPlanes,H),z&&Se.viewport(C.copy(z)),F.length>0&&Co(F,U,H),ie.length>0&&Co(ie,U,H),de.length>0&&Co(de,U,H),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function js(v,U,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[z.id]===void 0&&(u.state.transmissionRenderTarget[z.id]=new ei(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Li:Dt,minFilter:Ti,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let ie=u.state.transmissionRenderTarget[z.id],de=z.viewport||C;ie.setSize(de.z*T.transmissionResolutionScale,de.w*T.transmissionResolutionScale);let xe=T.getRenderTarget(),me=T.getActiveCubeFace(),Ie=T.getActiveMipmapLevel();T.setRenderTarget(ie),T.getClearColor(k),W=T.getClearAlpha(),W<1&&T.setClearColor(16777215,.5),T.clear(),ze&&Te.render(H);let Be=T.toneMapping;T.toneMapping=hi;let we=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),u.setupLightsView(z),Ae===!0&&ae.setGlobalState(T.clippingPlanes,z),Co(v,H,z),We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let tt=0,_t=U.length;tt<_t;tt++){let st=U[tt],it=st.object,Le=st.geometry,ft=st.material,Ze=st.group;if(ft.side===Ht&&it.layers.test(z.layers)){let ii=ft.side;ft.side=ht,ft.needsUpdate=!0,Ks(it,H,z,Le,ft,Ze),ft.side=ii,ft.needsUpdate=!0,je=!0}}je===!0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie))}T.setRenderTarget(xe,me,Ie),T.setClearColor(k,W),we!==void 0&&(z.viewport=we),T.toneMapping=Be}function Co(v,U,H){let z=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ie=v.length;F<ie;F++){let de=v[F],xe=de.object,me=de.geometry,Ie=de.group,Be=de.material;Be.allowOverride===!0&&z!==null&&(Be=z),xe.layers.test(H.layers)&&Ks(xe,U,H,me,Be,Ie)}}function Ks(v,U,H,z,F,ie){v.onBeforeRender(T,U,H,z,F,ie),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(T,U,H,z,v,ie),F.transparent===!0&&F.side===Ht&&F.forceSinglePass===!1?(F.side=ht,F.needsUpdate=!0,T.renderBufferDirect(H,U,z,F,v,ie),F.side=ni,F.needsUpdate=!0,T.renderBufferDirect(H,U,z,F,v,ie),F.side=Ht):T.renderBufferDirect(H,U,z,F,v,ie),v.onAfterRender(T,U,H,z,F,ie)}function Po(v,U,H){U.isScene!==!0&&(U=ge);let z=Me.get(v),F=u.state.lights,ie=u.state.shadowsArray,de=F.state.version,xe=K.getParameters(v,F.state,ie,U,H),me=K.getProgramCacheKey(xe),Ie=z.programs;z.environment=v.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(v.isMeshStandardMaterial?vt:Pt).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Ie===void 0&&(v.addEventListener("dispose",Z),Ie=new Map,z.programs=Ie);let Be=Ie.get(me);if(Be!==void 0){if(z.currentProgram===Be&&z.lightsStateVersion===de)return Js(v,xe),Be}else xe.uniforms=K.getUniforms(v),v.onBeforeCompile(xe,T),Be=K.acquireProgram(xe,me),Ie.set(me,Be),z.uniforms=xe.uniforms;let we=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(we.clippingPlanes=ae.uniform),Js(v,xe),z.needsLights=fh(v),z.lightsStateVersion=de,z.needsLights&&(we.ambientLightColor.value=F.state.ambient,we.lightProbe.value=F.state.probe,we.directionalLights.value=F.state.directional,we.directionalLightShadows.value=F.state.directionalShadow,we.spotLights.value=F.state.spot,we.spotLightShadows.value=F.state.spotShadow,we.rectAreaLights.value=F.state.rectArea,we.ltc_1.value=F.state.rectAreaLTC1,we.ltc_2.value=F.state.rectAreaLTC2,we.pointLights.value=F.state.point,we.pointLightShadows.value=F.state.pointShadow,we.hemisphereLights.value=F.state.hemi,we.directionalShadowMap.value=F.state.directionalShadowMap,we.directionalShadowMatrix.value=F.state.directionalShadowMatrix,we.spotShadowMap.value=F.state.spotShadowMap,we.spotLightMatrix.value=F.state.spotLightMatrix,we.spotLightMap.value=F.state.spotLightMap,we.pointShadowMap.value=F.state.pointShadowMap,we.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Be,z.uniformsList=null,Be}function Zs(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=dr.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function Js(v,U){let H=Me.get(v);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function lh(v,U,H,z,F){U.isScene!==!0&&(U=ge),We.resetTextureUnits();let ie=U.fog,de=z.isMeshStandardMaterial?U.environment:null,xe=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bi,me=(z.isMeshStandardMaterial?vt:Pt).get(z.envMap||de),Ie=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),we=!!H.morphAttributes.position,je=!!H.morphAttributes.normal,tt=!!H.morphAttributes.color,_t=hi;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(_t=T.toneMapping);let st=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=st!==void 0?st.length:0,Le=Me.get(z),ft=u.state.lights;if(Ae===!0&&(q===!0||v!==g)){let Yt=v===g&&z.id===E;ae.setState(z,v,Yt)}let Ze=!1;z.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==ft.state.version||Le.outputColorSpace!==xe||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==me||z.fog===!0&&Le.fog!==ie||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==Ie||Le.vertexTangents!==Be||Le.morphTargets!==we||Le.morphNormals!==je||Le.morphColors!==tt||Le.toneMapping!==_t||Le.morphTargetsCount!==it)&&(Ze=!0):(Ze=!0,Le.__version=z.version);let ii=Le.currentProgram;Ze===!0&&(ii=Po(z,U,F));let Ur=!1,ri=!1,Dn=!1,ut=ii.getUniforms(),fi=Le.uniforms;if(Se.useProgram(ii.program)&&(Ur=!0,ri=!0,Dn=!0),z.id!==E&&(E=z.id,ri=!0),Ur||g!==v){Se.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ut.setValue(w,"projectionMatrix",v.projectionMatrix),ut.setValue(w,"viewMatrix",v.matrixWorldInverse);let $t=ut.map.cameraPosition;$t!==void 0&&$t.setValue(w,se.setFromMatrixPosition(v.matrixWorld)),De.logarithmicDepthBuffer&&ut.setValue(w,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ut.setValue(w,"isOrthographic",v.isOrthographicCamera===!0),g!==v&&(g=v,ri=!0,Dn=!0)}if(F.isSkinnedMesh){ut.setOptional(w,F,"bindMatrix"),ut.setOptional(w,F,"bindMatrixInverse");let Yt=F.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),ut.setValue(w,"boneTexture",Yt.boneTexture,We))}F.isBatchedMesh&&(ut.setOptional(w,F,"batchingTexture"),ut.setValue(w,"batchingTexture",F._matricesTexture,We),ut.setOptional(w,F,"batchingIdTexture"),ut.setValue(w,"batchingIdTexture",F._indirectTexture,We),ut.setOptional(w,F,"batchingColorTexture"),F._colorsTexture!==null&&ut.setValue(w,"batchingColorTexture",F._colorsTexture,We));let ui=H.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&ne.update(F,H,ii),(ri||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,ut.setValue(w,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(fi.envMap.value=me,fi.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(fi.envMapIntensity.value=U.environmentIntensity),ri&&(ut.setValue(w,"toneMappingExposure",T.toneMappingExposure),Le.needsLights&&ch(fi,Dn),ie&&z.fog===!0&&Q.refreshFogUniforms(fi,ie),Q.refreshMaterialUniforms(fi,z,V,$,u.state.transmissionRenderTarget[v.id]),dr.upload(w,Zs(Le),fi,We)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(dr.upload(w,Zs(Le),fi,We),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ut.setValue(w,"center",F.center),ut.setValue(w,"modelViewMatrix",F.modelViewMatrix),ut.setValue(w,"normalMatrix",F.normalMatrix),ut.setValue(w,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Yt=z.uniformsGroups;for(let $t=0,Ya=Yt.length;$t<Ya;$t++){let pr=Yt[$t];ke.update(pr,ii),ke.bind(pr,ii)}}return ii}function ch(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function fh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(v,U,H){let z=Me.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Me.get(v.texture).__webglTexture=U,Me.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let H=Me.get(v);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let uh=w.createFramebuffer();this.setRenderTarget=function(v,U=0,H=0){P=v,S=U,A=H;let z=!0,F=null,ie=!1,de=!1;if(v){let me=Me.get(v);if(me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(w.FRAMEBUFFER,null),z=!1;else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(v);else if(me.__hasExternalTextures)We.rebindTextures(v,Me.get(v.texture).__webglTexture,Me.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let we=v.depthTexture;if(me.__boundDepthTexture!==we){if(we!==null&&Me.has(we)&&(v.width!==we.image.width||v.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(v)}}let Ie=v.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(de=!0);let Be=Me.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?F=Be[U][H]:F=Be[U],ie=!0):v.samples>0&&We.useMultisampledRTT(v)===!1?F=Me.get(v).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[H]:F=Be,C.copy(v.viewport),B.copy(v.scissor),G=v.scissorTest}else C.copy(ee).multiplyScalar(V).floor(),B.copy(re).multiplyScalar(V).floor(),G=pe;if(H!==0&&(F=uh),Se.bindFramebuffer(w.FRAMEBUFFER,F)&&z&&Se.drawBuffers(v,F),Se.viewport(C),Se.scissor(B),Se.setScissorTest(G),ie){let me=Me.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,H)}else if(de){let me=U;for(let Ie=0;Ie<v.textures.length;Ie++){let Be=Me.get(v.textures[Ie]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ie,Be.__webglTexture,H,me)}}else if(v!==null&&H!==0){let me=Me.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,me.__webglTexture,H)}E=-1},this.readRenderTargetPixels=function(v,U,H,z,F,ie,de,xe=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Me.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){Se.bindFramebuffer(w.FRAMEBUFFER,me);try{let Ie=v.textures[xe],Be=Ie.format,we=Ie.type;if(!De.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=v.width-z&&H>=0&&H<=v.height-F&&(v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+xe),w.readPixels(U,H,z,F,be.convert(Be),be.convert(we),ie))}finally{let Ie=P!==null?Me.get(P).__webglFramebuffer:null;Se.bindFramebuffer(w.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(v,U,H,z,F,ie,de,xe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Me.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me)if(U>=0&&U<=v.width-z&&H>=0&&H<=v.height-F){Se.bindFramebuffer(w.FRAMEBUFFER,me);let Ie=v.textures[xe],Be=Ie.format,we=Ie.type;if(!De.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,je),w.bufferData(w.PIXEL_PACK_BUFFER,ie.byteLength,w.STREAM_READ),v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+xe),w.readPixels(U,H,z,F,be.convert(Be),be.convert(we),0);let tt=P!==null?Me.get(P).__webglFramebuffer:null;Se.bindFramebuffer(w.FRAMEBUFFER,tt);let _t=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await ql(w,_t,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,je),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ie),w.deleteBuffer(je),w.deleteSync(_t),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,H=0){let z=Math.pow(2,-H),F=Math.floor(v.image.width*z),ie=Math.floor(v.image.height*z),de=U!==null?U.x:0,xe=U!==null?U.y:0;We.setTexture2D(v,0),w.copyTexSubImage2D(w.TEXTURE_2D,H,0,0,de,xe,F,ie),Se.unbindTexture()};let dh=w.createFramebuffer(),hh=w.createFramebuffer();this.copyTextureToTexture=function(v,U,H=null,z=null,F=0,ie=null){ie===null&&(F!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let de,xe,me,Ie,Be,we,je,tt,_t,st=v.isCompressedTexture?v.mipmaps[ie]:v.image;if(H!==null)de=H.max.x-H.min.x,xe=H.max.y-H.min.y,me=H.isBox3?H.max.z-H.min.z:1,Ie=H.min.x,Be=H.min.y,we=H.isBox3?H.min.z:0;else{let ui=Math.pow(2,-F);de=Math.floor(st.width*ui),xe=Math.floor(st.height*ui),v.isDataArrayTexture?me=st.depth:v.isData3DTexture?me=Math.floor(st.depth*ui):me=1,Ie=0,Be=0,we=0}z!==null?(je=z.x,tt=z.y,_t=z.z):(je=0,tt=0,_t=0);let it=be.convert(U.format),Le=be.convert(U.type),ft;U.isData3DTexture?(We.setTexture3D(U,0),ft=w.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),ft=w.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),ft=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,U.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,U.unpackAlignment);let Ze=w.getParameter(w.UNPACK_ROW_LENGTH),ii=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ur=w.getParameter(w.UNPACK_SKIP_PIXELS),ri=w.getParameter(w.UNPACK_SKIP_ROWS),Dn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,st.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,st.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ie),w.pixelStorei(w.UNPACK_SKIP_ROWS,Be),w.pixelStorei(w.UNPACK_SKIP_IMAGES,we);let ut=v.isDataArrayTexture||v.isData3DTexture,fi=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let ui=Me.get(v),Yt=Me.get(U),$t=Me.get(ui.__renderTarget),Ya=Me.get(Yt.__renderTarget);Se.bindFramebuffer(w.READ_FRAMEBUFFER,$t.__webglFramebuffer),Se.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ya.__webglFramebuffer);for(let pr=0;pr<me;pr++)ut&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Me.get(v).__webglTexture,F,we+pr),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Me.get(U).__webglTexture,ie,_t+pr)),w.blitFramebuffer(Ie,Be,de,xe,je,tt,de,xe,w.DEPTH_BUFFER_BIT,w.NEAREST);Se.bindFramebuffer(w.READ_FRAMEBUFFER,null),Se.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||Me.has(v)){let ui=Me.get(v),Yt=Me.get(U);Se.bindFramebuffer(w.READ_FRAMEBUFFER,dh),Se.bindFramebuffer(w.DRAW_FRAMEBUFFER,hh);for(let $t=0;$t<me;$t++)ut?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ui.__webglTexture,F,we+$t):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ui.__webglTexture,F),fi?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Yt.__webglTexture,ie,_t+$t):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Yt.__webglTexture,ie),F!==0?w.blitFramebuffer(Ie,Be,de,xe,je,tt,de,xe,w.COLOR_BUFFER_BIT,w.NEAREST):fi?w.copyTexSubImage3D(ft,ie,je,tt,_t+$t,Ie,Be,de,xe):w.copyTexSubImage2D(ft,ie,je,tt,Ie,Be,de,xe);Se.bindFramebuffer(w.READ_FRAMEBUFFER,null),Se.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else fi?v.isDataTexture||v.isData3DTexture?w.texSubImage3D(ft,ie,je,tt,_t,de,xe,me,it,Le,st.data):U.isCompressedArrayTexture?w.compressedTexSubImage3D(ft,ie,je,tt,_t,de,xe,me,it,st.data):w.texSubImage3D(ft,ie,je,tt,_t,de,xe,me,it,Le,st):v.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ie,je,tt,de,xe,it,Le,st.data):v.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ie,je,tt,st.width,st.height,it,st.data):w.texSubImage2D(w.TEXTURE_2D,ie,je,tt,de,xe,it,Le,st);w.pixelStorei(w.UNPACK_ROW_LENGTH,Ze),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ii),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ur),w.pixelStorei(w.UNPACK_SKIP_ROWS,ri),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Dn),ie===0&&U.generateMipmaps&&w.generateMipmap(ft),Se.unbindTexture()},this.initRenderTarget=function(v){Me.get(v).__webglFramebuffer===void 0&&We.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?We.setTextureCube(v,0):v.isData3DTexture?We.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?We.setTexture2DArray(v,0):We.setTexture2D(v,0),Se.unbindTexture()},this.resetState=function(){S=0,A=0,P=null,Se.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var _m=Float32Array.from({length:4096},(i,e)=>{let t=e/4095;return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}),za=class{constructor(e){this.canvas=e,this.vp=new qe,this.frustum=new si,this.mx=new qe,this.meshes=new Map,this.maps=new Map,this.drawList=[],this.scale=1,this.quality=new zl}async init(){let e;try{e=this.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}if(e)this.gpu=new wo({canvas:this.canvas,context:e,alpha:!0,antialias:!0}),this.gpu.setClearColor(0,0);else{this.ctx=this.canvas.getContext("2d",{desynchronized:!0}),this.scale=.83,this.quality.level=1;let t=await(await fetch("./lib/raster.wasm")).arrayBuffer(),{instance:r}=await WebAssembly.instantiate(t,{env:{abort(){throw Error("Renderer error")}}});this.cpu=r.exports,this.heap=this.cpu.base()+128,this.base=this.alloc(96e4*8),this.tmp=this.alloc(18e3*80+256),this.mat=this.alloc(64),this.checkpoint=this.heap}this.resize(),document.body.classList.toggle("economy",this.quality.level<2)}clearScene(){this.meshes.clear(),this.maps.clear(),this.drawList.length=0,this.cpu&&(this.heap=this.checkpoint),this.gpu?.renderLists.dispose()}alloc(e){let t=this.heap;return this.heap+=Math.ceil(e/8)*8,this.heap>this.cpu.memory.buffer.byteLength&&this.cpu.memory.grow(Math.max(64,Math.ceil((this.heap-this.cpu.memory.buffer.byteLength)/65536))),t}resize(){let e=Math.min(devicePixelRatio,this.cpu?1.25:this.quality.density,Math.sqrt((this.cpu?65e4:192e4)/innerWidth/innerHeight))*this.scale;this.ratio=e;let t=Math.round(innerWidth*e),r=Math.round(innerHeight*e);this.gpu?this.gpu.setSize(t,r,!1):(this.canvas.width=t,this.canvas.height=r),this.image=null,this.slow=0,this.fast=0}adapt(e){this.quality.update(e)&&(this.cpu&&(this.scale=[.65,.83,.91,1][this.quality.level]),document.body.classList.toggle("economy",this.quality.level<2),this.resize())}upload(e){let t=e.geometry,r=e.material.map,n=t.id*1e4+e.material.id,o=this.meshes.get(n);if(o){if(t.userData.revision)return t.userData.revision!==o.revision&&(new Float32Array(this.cpu.memory.buffer,o.v,t.userData.source.length).set(t.userData.source),new Uint32Array(this.cpu.memory.buffer,o.i,t.index.count).set(t.index.array),o.revision=t.userData.revision,o.n=Math.min(t.index.count,t.drawRange.count)),o;let h=t.attributes.color;if(o.version!==h.version){let p=new Float32Array(this.cpu.memory.buffer,o.v,o.count*8),x=t.userData.glints;for(let M=0;M<(x?x.length/3:o.count);M++){let d=x?x[M*3]:M;for(let u=0;u<3;u++)p[d*8+3+u]=Math.round(_m[Rt(h.array[d*3+u]*4095|0,0,4095)]*255)}o.version=h.version}return o}let a=null;if(r&&(a=this.maps.get(r.id),!a)){let h=r.image,p=document.createElement("canvas"),x=p.width=h.width,M=p.height=h.height;if(x&x-1||M&M-1)throw Error("WASM texture must be a power of two");let d=p.getContext("2d");d.drawImage(h,0,0);let u=this.alloc(x*M*4);new Uint8Array(this.cpu.memory.buffer,u,x*M*4).set(d.getImageData(0,0,x,M).data),a={addr:u,w:x,h:M},this.maps.set(r.id,a)}let s=t.userData.source,l=s.length/8,c=t.index.array,f=this.alloc(s.byteLength),m=this.alloc(c.length*4);return new Float32Array(this.cpu.memory.buffer,f,s.length).set(s),new Uint32Array(this.cpu.memory.buffer,m,c.length).set(c),o={v:f,count:l,i:m,revision:t.userData.revision,n:Math.min(c.length,t.drawRange.count),tex:a,map:r?.id,version:0},this.meshes.set(n,o),t.attributes.color.version?this.upload(e):o}render(e,t){if(this.gpu){this.gpu.render(e,t),this.calls=this.gpu.info.render.calls,this.tris=this.gpu.info.render.triangles;return}let r=this.cpu,n=this.canvas.width,o=this.canvas.height;e.updateMatrixWorld(),t.updateMatrixWorld(),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.vp),this.drawList.length=0,e.traverseVisible(a=>{a.isMesh&&(!a.frustumCulled||this.frustum.intersectsObject(a))&&this.drawList.push(a)}),this.drawList.sort((a,s)=>a.renderOrder-s.renderOrder||a.geometry.boundingSphere.center.distanceToSquared(t.position)-s.geometry.boundingSphere.center.distanceToSquared(t.position)),r.start(n,o,e.fog.color.getHex(),e.fog.far,this.base),this.tris=0,this.calls=this.drawList.length;for(let a of this.drawList){let{v:s,count:l,i:c,n:f,tex:m}=this.upload(a);this.tris+=f/3,this.mx.multiplyMatrices(this.vp,a.matrixWorld),new Float32Array(r.memory.buffer,this.mat,16).set(this.mx.elements),r.draw(this.mat,s,l,c,f,this.tmp,m?.addr||0,m?.w||1,m?.h||1)}(!this.image||!this.image.data.byteLength)&&(this.image=new ImageData(new Uint8ClampedArray(r.memory.buffer,this.base,n*o*4),n,o)),this.ctx.putImageData(this.image,0,0)}};function $i(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var St,ka,xm=i=>new Promise((e,t)=>{let r=new Image;r.onload=()=>e(r),r.onerror=t,r.src="./assets/"+i});function Ji(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function yn(i,e=!1){let t=null;return i&&(t=new gn(i),t.colorSpace=Et,t.wrapS=t.wrapT=gr,t.anisotropy=4),new Ki({map:t,side:Ht,vertexColors:!0,transparent:e,depthWrite:!e,alphaTest:e?.02:0,forceSinglePass:!0})}function vm(i){let e=Ji(1024,1024);for(let r=0;r<2;r++)for(let n=0;n<2;n++)e.drawImage(i,n*512,r*512,512,512);let t=e.createLinearGradient(0,0,1024,0);for(let[r,n]of[[0,.4],[.12,.1],[.33,.16],[.42,.3],[.45,.17],[.54,.19],[.59,.32],[.72,.13],[.9,.08],[1,.4]])t.addColorStop(r,"rgba(22,18,36,"+n+")");e.fillStyle=t,e.fillRect(0,0,1024,1024);for(let r=0;r<360;r++)e.fillStyle="rgba(26,22,28,"+St()*.075+")",e.fillRect(St()*1024,0,St()*9+1,1024);for(let r=0;r<3500;r++)e.fillStyle=St()>.5?"#19162140":"#f4cebd24",e.fillRect(St()*1024,St()*1024,St()*2,St()*10);return e.fillStyle="#0b10203a",e.fillRect(0,0,1024,1024),e.canvas}function Jt(i,e,t,r=91,n=512,o=128,a="Arial"){let s=Ji(n,o);return s.fillStyle=e,s.fillRect(0,0,n,o),s.fillStyle=t,s.textBaseline="middle",s.textAlign="center",s.font="900 italic "+r+"px "+a,s.fillText(i,n/2,o*.535,n*.89),s.canvas}function Sm(i){let e=Ir[i.team],t=e.title.toUpperCase(),r="#"+e.color.toString(16).padStart(6,"0"),n=[2,6,7,9].includes(i.team)?"#10121c":"#ffffff",o=Tt.id==="yas"?"ETIHAD":Tt.id==="sepang"?"SEPANG":Tt.id==="monza"?"ITALIA":"SPIELBERG",a=Ji(2048,2048),s=(p,x,M)=>a.drawImage(p,x,M);s(Jt(o,"#181523","#fff4da",87),0,0),s(Jt(Tt.country.toUpperCase(),"#146693","#ffffff",77),512,0),s(Jt(Tt.title.toUpperCase(),"#0f5266","#6bffff",76),1024,0),s(Jt("APEX  20","#da071f","#fff",82),1536,0);let l=Jt(t,r,n,84,402,128,"Speed");s(l,0,128),s(Jt(i.number,"#171921","#fff",79,110,128,"Speed"),402,128),s(Jt(i.number,r,n,122,256,128,"Speed"),512,128),s(Jt("DRS","#00e6b8","#052932",94,256,128),768,128);for(let p=0;p<4;p++)s(Jt(["50","100","150","PIT"][p],"#eeeef6","#171623",94,256),1024+p*256,128);a.fillStyle="#181c2b",a.fillRect(0,256,1024,512);let c=["#eeceab","#1396bb","#26547b","#f44e39","#bbb5d6","#f4af25","#303442","#434979","#976a60","#eeeee2"];for(let p=0;p<22;p++){let x=257+p*23;a.fillStyle="#475376",a.fillRect(0,x+19,1024,4);for(let M=0;M<86;M++){let d=M*12+St()*3;M%22<2||St()<.1||(a.fillStyle=c[Math.floor(St()*c.length)],a.fillRect(d,x+7,10,12),a.fillStyle=St()>.65?"#ac745b":"#d4af97",a.fillRect(d+2,x+3,6,6),a.fillStyle="#272637",a.fillRect(d+2,x+2,6,3))}}for(let p=0;p<2;p++){let x=1024+512*p;a.fillStyle="#182336",a.fillRect(x,256,512,512);for(let M=258;M<758;M+=25)for(let d=x+1;d<x+506;d+=20)a.fillStyle=St()<(p?.68:.3)?["#ffd599","#efab71","#fff1c4","#85bedf"][St()*4|0]:["#3a455e","#303149","#1a2c43","#62647b"][St()*4|0],a.fillRect(d,M,16,16)}let f=a.createLinearGradient(0,768,0,1024);f.addColorStop(0,"#0c1228"),f.addColorStop(.68,"#322b42"),f.addColorStop(1,"#52617a"),a.fillStyle=f,a.fillRect(0,768,1024,256);for(let p=0;p<8;p++){let x=p*128;a.fillStyle="#dddddf",a.fillRect(x,768,5,256),a.fillStyle="#faebcd",a.fillRect(x+12,788,105,6),a.fillStyle=[r,"#1447cb","#11ab9e","#ff7613"][p%4],a.fillRect(x+8,808,116,15),a.fillStyle="#080a10",a.fillRect(x+23,911,88,90),a.fillStyle="#857e87",a.fillRect(x+30,920,74,14)}let m=a.createLinearGradient(0,768,0,1024);m.addColorStop(0,"#6b2fd5"),m.addColorStop(.52,"#f344d2"),m.addColorStop(1,"#71277b"),a.save(),a.beginPath(),a.rect(1024,768,1024,256),a.clip(),a.fillStyle=m,a.fillRect(1024,768,1024,256),a.strokeStyle="#ffbbff",a.lineWidth=4,a.beginPath();for(let p=0;p<26;p++){let x=1024+p*52;a.moveTo(x,768),a.lineTo(x-160,1024),a.moveTo(x-210,768),a.lineTo(x-50,1024)}a.stroke(),a.restore(),a.clearRect(0,1024,2048,1024),a.strokeStyle="#273449a0",a.beginPath(),a.lineWidth=1.5;for(let p=-512;p<1024;p+=24)a.moveTo(p,1024),a.lineTo(p+512,1536),a.moveTo(p+512,1024),a.lineTo(p,1536);a.stroke();for(let p=0;p<=1024;p+=256)a.fillStyle="#3c3a4b",a.fillRect(p,1024,8,512);for(let p=1024;p<1536;p+=128)a.fillStyle="#272939",a.fillRect(0,p,1024,4);a.clearRect(1024,1024,1024,512);function h(p,x,M){let d=a.createRadialGradient(p,x,0,p,x,252);M.forEach(([u,y])=>d.addColorStop(u,y)),a.fillStyle=d,a.fillRect(p-255,x-255,510,510)}h(1280,1280,[[0,"#080512f7"],[.59,"#0c0714dd"],[.78,"#100a1a99"],[1,"#08061100"]]),h(1792,1280,[[0,"#fff9df"],[.1,"#ffde95be"],[.34,"#ffac3926"],[1,"#ffba7300"]]);for(let p of[!1,!0]){a.save(),p?(a.translate(896,1664),a.scale(.5,.5)):a.translate(256,1792);for(let[x,M]of[[249,"#15131a"],[225,p?"#edeff2":"#eb1723"],[217,"#171720"],[165,"#494753"],[160,"#090a10"],[141,"#262530"],[125,"#18171e"],[48,"#101319"],[29,"#d5a225"],[18,"#121112"]])a.fillStyle=M,a.beginPath(),a.arc(0,0,x,0,Math.PI*2),a.fill();a.font="italic 900 40px Arial",a.textAlign="center",a.fillStyle=p?"#eeeeee":"#fd443a";for(let x=0;x<2;x++){a.save(),a.rotate(-.36);for(let M of"P ZERO")a.fillText(M,0,-173),a.rotate(.15);a.restore(),a.rotate(Math.PI)}a.restore()}return s(Jt(i.name,"#202534",e.light,99,256,132,"Speed"),512,1536),s(Jt(i.number,r,n,201,256,252,"Speed"),512,1668),s(Jt((e.id===0?"SCUDERIA ":"")+t+"   /   "+i.name,r,n,91,1024),1024,1536),Do.forEach((p,x)=>{let M=Ir[p.team],d="#"+M.color.toString(16).padStart(6,"0"),u=[2,6,7,9].includes(p.team)?"#10131a":"#ffffff",y=768+x%4*320,R=1794+Math.floor(x/4)*50;s(Jt(M.title.toUpperCase(),d,u,36,255,48,"Speed"),y,R),s(Jt(p.number,"#0c101d","#ffffff",38,65,48,"Speed"),y+255,R)}),s(Jt("PIT LANE   /   80","#151927","#fff",94,1024),1024,1664),a.canvas}function Mm(){let i=Ji(256,128),e=i.createLinearGradient(0,0,0,128);for(let[r,n]of[[0,"#869bc1"],[.38,"#d5e3fc"],[.5,"#c4c2ce"],[.51,"#303444"],[1,"#191b21"]])e.addColorStop(r,n);i.fillStyle=e,i.fillRect(0,0,256,128);for(let r=0;r<256;r+=24)i.fillStyle="#ffffff",i.fillRect(r,25,16,10),i.fillStyle="#f7ebd1",i.fillRect(r+7,56,4,5);let t=new gn(i.canvas);return t.colorSpace=Et,t.mapping=mr,new To({metalness:.48,roughness:.26,vertexColors:!0,envMap:t,envMapIntensity:1.05,side:Ht})}async function Jd(i,e=!1){ka||(ka=Promise.all(["clean.webp","carbon.webp","track.webp","sky.webp"].map(xm)).catch(u=>{throw ka=null,u}));let[t,r,n,o]=await ka;St=$i(286);let a=e?1536:1024,s=Sm(i),l=Ji(a,a);l.drawImage(s,0,0,a,a),s.width=s.height=1;let c=yn(l.canvas),f=c.clone();f.transparent=!0,f.depthWrite=!1,f.alphaTest=.02,f.map=c.map;let m=Ji(512,512);m.drawImage(r,0,0,512,512);let h=vm(t),p=Ji(1024,1024);p.drawImage(h,0,0);let x=p.createLinearGradient(0,0,1024,0);for(let[u,y]of[[0,"#42557c55"],[.21,"#acbfdc46"],[.41,"#9bb4cc51"],[.54,"#a2a3b535"],[.6,"#a7b8d156"],[.91,"#91b3d846"],[1,"#2b446a30"]])x.addColorStop(u,y);p.fillStyle=x,p.fillRect(0,0,1024,1024);for(let u=0;u<4600;u++){let y=St()*1024,R=St()*1024;p.fillStyle=St()<.3?"#d3e0ff1e":"#27365b13",p.fillRect(y,R,4+St()*29,.8+St()*3)}let M=Ji(512,512),d=Ji(512,512);return M.drawImage(h,0,0,512,512),d.drawImage(p.canvas,0,0,512,512),{plain:yn(),road:yn(M.canvas),wet:yn(d.canvas),carbon:yn(m.canvas),track:yn(n),decal:c,alpha:f,sky:o,paint:e?Mm():null}}function It(i,e,t,r){return[(i+2)/2048,1-(e+r-2)/2048,(i+t-2)/2048,1-(e+2)/2048]}var Je={ads:[0,1,2,3].map(i=>It(512*i,0,512,128)),wing:It(0,128,512,128),num:It(512,128,256,128),drs:It(768,128,256,128),dist:[0,1,2,3].map(i=>It(1024+256*i,128,256,128)),crowd:It(0,256,1024,512),glass:It(1024,256,512,512),hotel:It(1536,256,512,512),garage:It(0,768,1024,256),shell:It(1024,768,1024,256),fence:It(0,1024,1024,512),shadow:It(1024,1024,512,512),glow:It(1536,1024,512,512),wheel:It(0,1536,512,512),hardWheel:It(768,1536,256,256),shield:It(512,1536,256,384),team:It(1024,1536,1024,128),pit:It(1024,1664,1024,128)};function Hs(i){return{data:Float32Array.from(i.data),index:Uint16Array.from(i.idx)}}var Gs=Float32Array.from({length:256},(i,e)=>new ye(e<<16).r);function $d(i,e,t,r){let n=Math.max(1,...i.map(h=>h[e].data.length/8)),o=Math.max(3,...i.map(h=>h[e].index.length)),a=new Ot,s=(h,p)=>new mt(h,p).setUsage(jr),l=s(new Float32Array(n*3),3),c=s(new Float32Array(n*3),3),f=s(new Float32Array(n*2),2);a.setAttribute("position",l),a.setAttribute("color",c),a.setAttribute("uv",f),a.setIndex(s(new Uint16Array(o),1)),r&&(a.userData.source=new Float32Array(n*8)),a.boundingSphere=new zt(new N,105);let m=new ct(a,t);return m.renderOrder=t.transparent?2:0,{mesh:m,assign(h){let{data:p,index:x}=h[e],M=p.length/8;if(r)a.userData.source.set(p),a.userData.revision=(a.userData.revision||0)+1;else{for(let u=0;u<M;u++){let y=u*8;l.setXYZ(u,p[y],p[y+1],p[y+2]),c.setXYZ(u,Gs[p[y+3]],Gs[p[y+4]],Gs[p[y+5]]),f.setXY(u,p[y+6],p[y+7])}l.needsUpdate=c.needsUpdate=f.needsUpdate=!0}a.index.array.set(x),a.index.needsUpdate=!0,a.setDrawRange(0,x.length);let d=h.p;a.boundingSphere.center.set(d.x,d.y,d.z)}}}function Qd(i,e,t,r){let n=Array.from({length:10},()=>{let a=$d(t,"foliage",e.plain,r),s=$d(t,"fences",e.alpha,r);return i.add(a.mesh,s.mesh),{opaque:a,alpha:s,page:null}}),o=0;return function(s,l,c){let f=Math.max(c.near+115,Math.abs(l)/3.6*3+170);for(let h of n){let p=h.page;if(p){let x=ki(p.s-s);(x<-160||x>f+96)&&(p.slot=null,h.page=null,h.opaque.mesh.visible=h.alpha.mesh.visible=!1)}}let m=0;for(let h of t){let p=ki(h.s-s);if(!(p<-160||p>f+96)){if(!h.slot&&p<=f){let x;for(let M=0;M<n.length;M++){let d=n[o];if(o=(o+1)%n.length,!d.page){x=d;break}}if(!x)continue;h.slot=x,x.page=h,x.opaque.assign(h),x.alpha.assign(h)}if(h.slot){let x=p>-75&&p<c.near+48;h.slot.opaque.mesh.visible=x&&h.foliage.index.length>0,h.slot.alpha.mesh.visible=x&&h.fences.index.length>0,x&&m++}}}return m}}var Ye=16777215,Em=[0,0,1,1],Tm=Array.from({length:256},(i,e)=>new ye().setRGB(e/255,0,0,Et).r);function ot(i,e){return Math.min(255,(i>>16)*e|0)<<16|Math.min(255,(i>>8&255)*e|0)<<8|Math.min(255,(i&255)*e|0)}var Ft=(i,e,t,r)=>[i[0]+e,i[1]+t,i[2]+r],at=class{constructor(){this.data=[],this.idx=[]}v(e,t,r=0,n=0){let o=this.data.length/8;return this.data.push(...e,t>>16,t>>8&255,t&255,r,n),o}quad(e,t,r,n,o,a=Em){let s=Array.isArray(o),[l,c,f,m]=a,h=this.v(e,s?o[0]:o,l,c);this.v(t,s?o[1]:o,f,c),this.v(r,s?o[2]:o,f,m),this.v(n,s?o[3]:o,l,m),this.idx.push(h,h+1,h+2,h,h+2,h+3)}tri(e,t,r,n){let o=this.v(e,n);this.v(t,n),this.v(r,n),this.idx.push(o,o+1,o+2)}box(e,t,r,n,o,a,s){let l=n*.5,c=a*.5,f=o*.5,m=[e-l,t-f,r+c],h=[e+l,t-f,r+c],p=[e+l,t-f,r-c],x=[e-l,t-f,r-c],M=Ft(m,0,o,0),d=Ft(h,0,o,0),u=Ft(p,0,o,0),y=Ft(x,0,o,0);this.quad(m,h,d,M,ot(s,.88)),this.quad(p,x,y,u,ot(s,.76)),this.quad(h,p,u,d,ot(s,.68)),this.quad(x,m,M,y,ot(s,.93)),this.quad(M,d,u,y,ot(s,1.16)),this.quad(m,h,p,x,ot(s,.45))}rod(e,t,r,n,o=5,a=r){let s=new N(...t).sub(new N(...e)).normalize(),l=new N(Math.abs(s.y)>.96?1:0,Math.abs(s.y)>.96?0:1,0).cross(s).normalize(),c=s.clone().cross(l),f,m;for(let h=0;h<=o;h++){let p=h/o*6.2831853,x=l.clone().multiplyScalar(Math.cos(p)).addScaledVector(c,Math.sin(p)),M=Ft(e,x.x*r,x.y*r,x.z*r),d=Ft(t,x.x*a,x.y*a,x.z*a);h&&this.quad(f,M,d,m,ot(n,.89+.28*x.y-.16*x.x)),f=M,m=d}}mesh(e){if(!this.data.length)return null;let t=this.data.length/8,r=new Float32Array(t*3),n=new Float32Array(t*3),o=new Float32Array(t*2);for(let s=0;s<t;s++){let l=s*8;for(let c=0;c<3;c++)r[s*3+c]=this.data[l+c],n[s*3+c]=Tm[this.data[l+c+3]];o[s*2]=this.data[l+6],o[s*2+1]=this.data[l+7]}let a=new Ot;return a.setAttribute("position",new mt(r,3)),a.setAttribute("color",new mt(n,3)),a.setAttribute("uv",new mt(o,2)),a.setIndex(this.idx),a.computeBoundingSphere(),a.userData.source=Float32Array.from(this.data),new ct(a,e)}};function Pr(i,e){let t=new qt;for(let r in e){let n=i[r],o=e[r].mesh(n);o&&(o.renderOrder=n.transparent?2:0,t.add(o))}return t}function eh(i,e,t){let r=i.geometry,n=new Tr(r,e,t);return n.instanceMatrix.setUsage(jr),n.frustumCulled=!1,n}var An=Math.PI,wn=4473431,Wa=12300986,Xa=1645618,xt,Dr,Rn=16774100,J=(i,e,t,r=0)=>[i.x-e*i.fz+r*i.fx,i.y+t-e*(i.bank||0),i.z+e*i.fx+r*i.fz],Mt=(i,e,t,r,n,o,a,s)=>i.quad(J(e,r,o),J(e,n,o),J(t,n,o),J(t,r,o),a,s);function li(i,e,t,r,n,o,a,s,l=0){i.quad(J(e,t-r/2,n,l),J(e,t+r/2,n,l),J(e,t+r/2,n+o,l),J(e,t-r/2,n+o,l),a,s)}function ti(i,e,t,r,n,o,a,s){r>0&&([e,t]=[t,e]),i.quad(J(e,r,n),J(t,r,n),J(t,r,n+o),J(e,r,n+o),a,s)}function bm(){let i=new Map,e=40;function t(r,n){let o=Math.floor(r.x/e)*1e3+Math.floor(r.z/e);i.has(o)||i.set(o,[]),i.get(o).push({x:r.x,z:r.z,r:n})}for(let r=0;r<Vt;r+=2)t(Ce(r),12.25),(r>tr-23||r<224)&&t(Ce(r,15.5),6.3);return([r,n,o],a=0)=>{let s=a+13;for(let l=Math.floor((r-s)/e);l<=Math.floor((r+s)/e);l++)for(let c=Math.floor((o-s)/e);c<=Math.floor((o+s)/e);c++){let f=i.get(l*1e3+c);if(f){for(let m of f)if((m.x-r)**2+(m.z-o)**2<(m.r+a)**2)return!1}}return!0}}function Vs(i,e,t,r,n){let o=J(e,t,-1),a=J(e,t,r);i.rod(o,a,.21,5259317,4,.13);let s=n?[2113598,2773320,3498327]:[2706486,4420168,6656082],l=r*(n?.24:.35);if(n)for(let c=0;c<3;c++)i.rod(J(e,t,r*(.22+c*.21)),J(e,t,r*(.66+c*.22)),l*(1-.18*c),s[c],6,.065);else{i.rod(J(e,t,r*.36),J(e,t,r*.75),l*.39,s[0],6,l),i.rod(J(e,t,r*.75),a,l,s[1],6,l*.53),i.rod(a,J(e,t,r*1.1),l*.53,s[2],6,.02);for(let c of[-1,1]){let f=J(e,t+l*c*.64,r*.73);i.rod(J(e,t,r*.45),f,l*.39,s[0],5,l*.59),i.rod(f,J(e,t+l*c*.59,r*(.89+.08*c)),l*.59,s[1],5,l*.09)}}}function th(i,e,t,r){let n=J(e,t,-1),o=J(e,t+1,r);i.rod(n,o,.225,6897972,5,.145);for(let a=0;a<11;a++){let s=2.4+xt()*1.85,l=a*An*2/11,c=Math.sin(l),f=Math.cos(l),m=.55,h=Ft(o,c*s,xt()*2.7-1.8,f*s),p=Ft(o,c*s*.51-m*f,1.2+xt()*.45,f*s*.51+m*c),x=Ft(p,m*f*2,-.17,-m*c*2),M=Ft(p,m*f,.19,-m*c),d=[1523520,3498314,2110777,4285002,2242355][a%5];i.tri(o,p,M,d),i.tri(M,p,h,ot(d,.84)),i.tri(o,M,x,ot(d,1.2)),i.tri(x,M,h,d)}}function zs(i,e,t,r){let n=Math.sign(r);i.rod(J(t,r,0),J(t,r,16),.142,6710138,5,.084),i.rod(J(t,r,15),J(t,r-n*1.33,16),.092,wn,4),li(i,t,r-1*n,3.9,15.84,1.48,Xa);for(let o=0;o<2;o++)li(i,t,r-n,3.76,16+o*.61,.49,Rn,void 0,-.04);li(e,t,r-n,9.9,12.4,8.6,Ye,Je.glow,-.17)}function ih(i,e,t,r,n,o){for(let a=0;a<n;a++){let s=Ce(t+a*20),l=Ce(t+(a+1)*20),c=Math.sign(r),f=r+c*13,m=J(Ce(t+a*20+10),r+6*c,0),h=0;for(let y of[s,l])for(let R of[r-4*c,f+3*c]){let T=J(y,R,0);h=Math.max(h,Math.hypot(m[0]-T[0],m[2]-T[2]))}if(!o(m,h+.35))continue;i.quad(J(s,r,-.8),J(l,r,-.8),J(l,r,3),J(s,r,3),6775419),e.quad(J(s,r,3),J(l,r,3),J(l,f,12),J(s,f,12),Ye,Je.crowd),i.quad(J(s,f,0),J(l,f,0),J(l,f,14),J(s,f,14),wn),i.rod(J(s,r,2),J(s,f,12.3),.19,Wa,4),i.rod(J(s,r,0),J(s,r,15.7),.13,15328219,5);let p=J(s,r-c*4,16),x=J(l,r-c*4,16),M=J(s,f+3*c,14),d=J(l,f+3*c,14),u=J(Ce(t+(a+.5)*20),r+5*c,22+xt()*2);i.tri(p,x,u,16768955),i.tri(p,M,u,15710111),i.tri(x,d,u,16770249),i.tri(M,d,u,11831441),i.rod(p,x,.18,Rn,5),i.rod(J(s,r,12),p,.11,15721188,5),i.rod(J(s,r,12),u,.09,16446435,5),ti(e,s,l,r,1,1.95,Ye,Je.ads[a%3]),i.rod(J(s,r,3.1),J(l,r,3.1),.074,Rn,4)}}function ks(i,e,t,r,n,o,a){for(let m=0;m<6&&!a(J(t,r,0),o*.51);m++)r+=24*Math.sign(r);if(!a(J(t,r,0),o*.51))return;let[s,l,c]=J(t,r,-12),f=o/2;for(let m=0;m<3;m++){let h=f*(1-.16*m),p=n*(m===2?.17:.42),x=l+p,M=6;for(let d=0;d<M;d++){let u=d*2*An/M,y=(d+1)*2*An/M,R=[s+Math.cos(u)*h,l,c+Math.sin(u)*h],T=[s+Math.cos(y)*h,l,c+Math.sin(y)*h];e.quad(R,T,Ft(T,0,p,0),Ft(R,0,p,0),ot(Ye,.73+.17*Math.cos(u)),Je.glass),i.quad(Ft(R,0,p,0),Ft(T,0,p,0),Ft(T,0,p+.52,0),Ft(R,0,p+.52,0),m===2?Rn:9863048)}i.box(s,x,c,h*1.39,.53,h*1.39,3289674),l=x+.52}i.rod([s,l,c],[s,l+n*.12,c],.19,wn,4),i.box(s,l+n*.12,c,.6,.7,.6,16733542)}function ym(i,e,t,r){let n=Ce(t);for(let o of[-11.05,11.05])i.rod(J(n,o,0),J(n,o,8),.31,wn,5),i.rod(J(n,o,4.5),J(n,o*.64,7),.18,Wa,4);li(i,n,0,21.8,5.95,2.54,Xa),li(e,n,0,10.56,6.05,2.305,Ye,r,-.05);for(let o of[-8,8])li(e,n,o,5.1,6.61,1.35,Ye,Je.ads[0],-.05);if(i.rod(J(n,-10.9,5.98),J(n,10.9,5.98),.077,Dr,4),t===6){li(i,n,0,4.6,4.45,1.49,1446942,void 0,-.09);for(let o=0;o<5;o++)for(let a=0;a<2;a++)li(i,n,(o-2)*.83,.49,4.62+a*.606,.475,5573401,void 0,-.11)}}function Am(i,e,t){let r=Ce(t),n=Ce(t+20);ti(e,r,n,20.5,0,4.6,Ye,Je.garage),ti(e,r,n,21.24,4.6,7.5,Ye,Je.hotel);for(let o=0;o<3;o++){let a=4.6+3.65*o;ti(i,r,n,19.5,a,.5,Wa),ti(i,r,n,19.48,a,.075,Rn),Mt(i,r,n,19.5,34,a,6578805)}i.rod(J(r,20.1,0),J(r,20.1,12),.18,Wa,4),ti(e,r,n,19.4,12,2,Ye,t>Vt-80&&t<Vt-26?Je.team:Je.ads[0]),i.rod(J(r,19.39,14),J(n,19.39,14),.082,Dr,4)}function Rm(i,e,t){let r;for(let n of[62,88,112,142,176,-96,-130,-165]){let o=Ce(4395,n);if(t([o.x,0,o.z],74)){r=o;break}}if(r){for(let n=0;n<26;n++){let o=n/26*2*An,a=(n+1)/26*2*An,s=(f,m,h)=>[r.x+Math.cos(f)*(38+m),h,r.z+Math.sin(f)*(65+m)],l=s(o,0,0),c=s(a,0,0);e.quad(l,c,s(a,0,22),s(o,0,22),Ye,Je.hotel);for(let f=0;f<5;f++)i.rod(s(o,1,4*f+4),s(a,1,4*f+4),.31,14334122,4);for(let f=0;f<4;f++){let m=(h,p)=>s(h,3+5*Math.sin(p*An*.25),16+12*p*.25+3*Math.cos(3*h)+2*Math.cos(7*h));e.quad(m(o,f),m(a,f),m(a,f+1),m(o,f+1),Ye,Je.shell)}}for(let n=0;n<12;n++){let o=Ce(4284+n*2.2),a=Ce(4284+(n+1)*2.2);Mt(i,o,a,-23,32,10,3682378),(!n||n===11)&&li(e,o,0,62,10,7,Ye,Je.shell),n%3===0&&i.rod(J(o,-20,9.88),J(o,26,9.88),.09,16095231,4)}}}function wm(i,e,t){let r=0,n=J(e,t,1,-7),o=J(e,t,1,9);for(let a of[-1,1]){let s=J(e,t+a*2.6,1.76,-7),l=J(e,t+a*2.5,1.7,5);i.quad(s,l,J(e,t+a*2.3,-.1,5),J(e,t+a*2.4,-.1,-7),16047308),i.tri(l,o,Ft(o,0,1.1,0),16242099),i.quad(J(e,t+a*2,1.7,-5),J(e,t+a*2,1.7,4),J(e,t+a*1.4,3.6,1),J(e,t+a*1.4,3.6,-3),3486283),i.rod(J(e,t+a*1.4,3.7,-4),J(e,t+a*1.4,3.7,2),.24,Ye)}i.rod(J(e,t,1),J(e,t,9),.078,Rn,4),i.tri(J(e,t,8),J(e,t,5),J(e,t,6,-3),16764567)}function rh(i,e=13571109,t=null){xt=$i(ea);let r=t!==null,n=t===!1,o=new at,a={x:0,y:0,z:0,fx:0,fz:-1};n&&(Tt.id==="yas"||Tt.id==="sepang"?th(o,a,0,10):Vs(o,a,0,10,Tt.id==="spielberg"));let s=n?o.mesh(i.plain):null;xt=$i(ea);let l=bm(),c=Tt.id==="yas",f=Tt.id==="sepang",m=Tt.id==="spielberg",h=!c&&!f;Dr=c?1154990:f?1281657:m?482981:1474886;let p=c?9796979:f?4752203:m?6328922:5338961,x=c?[1165,1265,1365,2443,2543,3445,3545,3645,3745]:f?[295,1100,2340,3790,4290,4390,4510,4610,4710,4810]:m?[265,1100,1200,1900,2e3,3500,3800]:[490,590,1690,1790,2300,3690,4900,5e3,5100],M=c?[6,421,1190,1515,2220,2700,3350,3840,4700]:[6,...Tt.zones.map(A=>A[0]-56),...is.filter((A,P)=>P%4===0).map(A=>A-81)],d=is.filter(A=>{for(let P=-56;P<=56;P+=8)if(Math.abs(Ce(A+P).k)>.009)return!0;return!1}),u=new qt,y=[],R=96;for(let A=0;A<Vt;A+=R){let $=function(I,ee){I>=A&&I<P&&ee()},P=Math.min(A+R,Vt);if(Vt-A<5)break;Vt-P<5&&(P=Vt);let E=new at,g=new at,C=new at,B=new at,G=new at,k=new at,W=new at,X=[];xt=$i(ea+A*13);for(let I=A;I<P;I+=4){let ee=Math.min(P,I+4),re=Ce(I),pe=Ce(ee),Oe=.89+.105*Math.cos(I*Math.PI/24),Ae=ot(16777215,Oe);Mt(E,re,pe,-ta,ta,0,Ae,[0,I/17.2,1,ee/17.2]);for(let q of[-1,1]){let j=q,se=j>0&&(I>tr-22||I<222),Pe=se?Math.min(ia(ho(ee)),ia(I)):0,ge=Math.abs(re.k)>.003,ze=j*ta,gt=ze+j*.98,w=j*10.9,et=j*11.14;if(Mt(g,re,pe,ze-.17*j,ze,.02,Ye),!se&&I%12===0&&Mt(k,re,Ce(I+.92),ze-j*.42,ze-j*.24,.022,16247988),ge&&(Mt(k,re,pe,ze,gt,.017,I%8===0?14228267:16183275),ti(k,re,pe,gt,.018,.035,6307923)),Mt(g,re,pe,ze,gt,0,ge?I%8===0?14623285:16773094:Dr),Mt(g,re,pe,gt,w,0,ge?ot(Dr,1.24):ot(Dr,.8)),se&&(Mt(G,re,pe,w,21,-.007,10525864,[0,I/11,1,ee/11]),Pe<1&&Mt(G,re,pe,gt,15,.013,10854574,[0,I/7,1,ee/7]),Mt(g,re,pe,12.6,12.73,.02,Ye),Mt(g,re,pe,16.02,16.13,.02,16768326)),(!se||Pe>.99)&&(ti(g,re,pe,w,-.42,1.51,13288639),Mt(g,re,pe,w,et,1.09,14999515),ti(g,re,pe,w-j*.026,.048,.182,Dr)),(!se||Pe>.99)&&I%16===0&&I+16<=P&&(!se||ia(ho(I+16))>.99)){let Fe=Ce(I+16),De=Vl(I)?2:Math.floor(I/160)%4;Math.abs(re.k)<.015&&ti(C,re,Fe,w-j*.11,.27,.76,Ye,Je.ads[De]),!se&&Math.abs(re.k)<.009&&ti(W,re,Fe,et,1.04,2.48,Ye,Je.fence)}if(!se){let Fe=De=>j*Rt(.82/Math.max(.001,De.k*j),12.2,31);g.quad(J(re,et,-.24),J(re,Fe(re),-.26),J(pe,Fe(pe),-.26),J(pe,et,-.24),ge&&c?4951191:p)}se&&(ti(g,re,pe,20.6,-.4,1.1,5924472),Mt(g,re,pe,20.6,21,.73,12959684),I<222&&I>95&&ti(g,re,pe,20.6,.71,1.35,1533572))}}for(let I=A;I<P;I+=48){let ee=Ce(I),re=I>Vt-245||I<224,pe=re||x.some(Oe=>I>=Oe-21&&I<Oe+102);if((!re||I%96===0)&&zs(g,B,ee,-13.28),re&&I%96===0&&zs(g,B,Ce(I+25),20.5),!re&&I%96===0&&zs(g,B,Ce(I+23),13.24),!re&&!pe){c&&I>320&&I<4200&&I%96===0&&ks(g,C,ee,-115-xt()*35,26+xt()*34,16+xt()*15,l);for(let Oe=0;Oe<4;Oe++){let Ae=Ce(I+Oe*12),q=Oe%2?1:-1,j=q*(19+xt()*7),se=7+6*xt();l(J(Ae,j,0),5.4)&&(h||!c||I<4130||I>4490)&&(n?X.push(new qe().makeScale(.98,se/10,.98).setPosition(...J(Ae,j,0))):h?Vs(k,Ae,j,se,m):th(k,Ae,j,se));let Pe=q*(35+xt()*5),ge=J(Ae,Pe,-.25);l(ge,7)&&(h||f?Vs(g,Ae,Pe,se*1.17,m):g.box(...ge,11,1.85+xt()*3,6,3556164))}}if(c)I>=3770&&I<4090&&l(J(ee,-27,0),10)&&wm(g,ee,-27),(I>500&&I<1100||I>1650&&I<2250||I>2730&&I<3400||I>3820&&I<4080)&&I%96===0&&ks(g,C,ee,72+xt()*72,18+xt()*42,14+xt()*15,l);else if((m||f)&&I%96===0)for(let Oe of[-1,1]){let Ae=Oe*(170+46*xt()),q=J(ee,Ae,-ee.y-11);if(l(q,103)){let j=18+xt()*(m?56:17),se=J(ee,Ae+4,j*.68);g.rod(q,se,99,m?5399936:4153426,9,50),g.rod(se,J(ee,Ae+9,j),50,m?6782348:5533267,9,9)}}}for(let I of M)$(I,()=>ym(g,C,I,Je.ads[I===6?1:I%3]));for(let[I,ee]of Hl)$(I,()=>{let re=Ce(I);Mt(g,re,Ce(I+.46),-8.55,8.55,.017,3792830);for(let pe of[-1,1])li(C,re,10.51*pe,1.63,1.11,1.18,Ye,Je.drs),g.rod(J(re,pe*10.51,0),J(re,pe*10.51,1.2),.065,wn)});for(let I of d)for(let ee=0;ee<3;ee++){let re=I-50*(ee+1);$(re,()=>{let pe=Ce(I+13).k<0?10.55:-10.55,Oe=Ce(re);li(C,Oe,pe,1.6,1.16,.92,Ye,Je.dist[ee]),g.rod(J(Oe,pe,0),J(Oe,pe,1.1),.054,Xa)})}for(let I=Vt-194;I<Vt+129;I+=20)$(ho(I),()=>Am(g,C,I));for(let I of[Vt-227,Vt-127,Vt-27,73,...x])$(ho(I),()=>ih(g,C,I,-21,5,l));$(161,()=>ih(g,C,173,-21,3,l)),$(0,()=>{for(let I=0;I<2;I++)for(let ee=0;ee<34;ee++)Mt(g,Ce(.4*I),Ce(.4*(I+1)),ee*.5-8.5,ee*.5-8,.023,(ee+I)%2?Ye:1645349);if(c)for(let I=0;I<7;I++)ks(g,C,Ce(238+I*10),65+xt()*77,27+xt()*51,14+xt()*12,l)}),$(tr,()=>{li(C,Ce(tr),9.7,1.8,1.5,.95,Ye,Je.dist[3]),li(C,Ce(tr+58),15.9,8.4,4.85,1.32,Ye,Je.pit);for(let I of[11.15,20.05])g.rod(J(Ce(tr+58),I,0),J(Ce(tr+58),I,6),.13,Xa,5)}),$(Ii,()=>{Mt(g,Ce(Ii-4),Ce(Ii+4),15.4,18.94,.045,ot(e,.8)),Mt(g,Ce(Ii+2.8),Ce(Ii+2.94),15.33,18.98,.049,16766756),ti(C,Ce(Ii-7),Ce(Ii+7),19.91,3.34,1.98,Ye,Je.team)}),c&&$(4350,()=>Rm(g,C,l));for(let I=0;I<20;I++){let ee=Vt-6-8*I,re=(I%2?1:-1)*2.65;$(ee,()=>{let pe=Ce(ee+2.95),Oe=Ce(ee+3.075);Mt(g,pe,Oe,re-1.39,re+1.39,.026,Ye);for(let Ae of[-1,1])Mt(g,Ce(ee-1.7),Oe,re+1.28*Ae,re+1.39*Ae,.022,16381415);Mt(g,Ce(ee+1.64),Ce(ee+1.75),re-1.29,re+1.29,.024,16240710)})}let V=Pr(i,{plain:g,road:E,decal:C,track:G,alpha:B}),ce=r?new qt:Pr(i,{plain:k,alpha:W});if(X.length){let I=new Tr(s.geometry,i.plain,X.length);X.forEach((ee,re)=>I.setMatrixAt(re,ee)),I.computeBoundingSphere(),ce.add(I)}u.add(V,ce),y.push({base:V,near:ce,s:(A+P)/2,p:Ce((A+P)/2),foliage:r?Hs(k):null,fences:r?Hs(W):null,slot:null})}let T=new at;for(let A=-1260;A<1800;A+=180)for(let P=-1980;P<1440;P+=180)T.quad([A,-1,P],[A+180,-1,P],[A+180,-1,P+180],[A,-1,P+180],c&&P>=360&&A<140?2128010:p);let D=T.mesh(i.plain);D.renderOrder=.8,u.add(D);let S=r?Qd(u,i,y,t):null;return u.updateMatrixWorld(!0),u.traverse(A=>{A.matrixAutoUpdate=!1,A.matrixWorldAutoUpdate=!1}),{world:u,chunks:y,show(A,P,E,g=0,C={near:200}){S&&(this.active=S(A,g,C));for(let B of y){let G=ki(B.s-A),k=(P.x-B.p.x)**2+(P.z-B.p.z)**2;B.base.visible=G>-82&&G<E+58||k<(E*.77)**2,B.near.visible=G>-75&&G<C.near+48}}}}function nh(i,e=15142934){let t=new qt,r=[];for(let o of[-1,1])for(let a of[-1.77,1.67]){let s=new at;s.box(0,.566,0,.36,.54,.396,15142934),s.box(0,.985,0,.318,.334,.339,ot(e,1.21)),s.box(-.137*o,.993,0,.068,.128,.354,2168615);for(let c of[-1,1])s.rod([0,.56,.14*c],[-.33*o,.26,.14*c],.11,ot(e,.77)),s.rod([-.33*o,.26,.14*c],[.1*o,.09,.14*c],.099,ot(e,.77)),s.rod([0,.75,.22*c],[-.37*o,.47,.17*c],.088,e),s.box(-.417*o,.452,.163*c,.18,.105,.127,1250078);s.rod([-.36*o,.425,0],[-.6*o,.425,0],.085,wn);let l=s.mesh(i.plain);t.add(l),r.push({x:o,z:a,obj:l})}let n=Ce(Ii,16.9);return t.position.set(n.x,n.y+.05,n.z),t.rotation.y=n.yaw,{team:t,update(o){t.visible=Math.abs(ki(o.p.s-Ii))<68&&!!o.box;for(let{x:a,z:s,obj:l}of r){let c=o.pit==="stop"?Math.min(1,(2.2-o.stop)*4,o.stop*4):0;l.position.set(a*(2.45-.77*c),.035*c*Math.sin(o.time*18),s)}}}}var Fi=Math.PI,Bt=1644320,ci=3683907;function Cm(i,e){let t=(r,n)=>Math.min(255,r+(n-r)*e)|0;return t(i>>16,239)<<16|t(i>>8&255,245)<<8|t(i&255,255)}function Lr(i,e,t,r,n=.7,o=!1){let a,s;for(let[l,c,f,m,h=0,p=t]of e){let x=[],M=[];for(let d=0;d<=r;d++){let u=d/r*Fi*2,y=Math.sin(u),R=Math.cos(u),T=Math.sign(y)*Math.abs(y)**n,D=Math.sign(R)*Math.abs(R)**n;x.push([h+T*m,(c+f)*.5+D*(f-c)*.5,l]);let S=.61+.38*R-.22*y+.41*Math.pow(Math.max(0,R*.78-y*.625),12)+.32*Math.pow(Math.max(0,R*.82+y*.572),24),A=ot(p,S);if(o){let P=.29*Math.pow(Math.max(0,R*.825-y*.565),18)+.49*Math.pow(Math.max(0,R*.54+y*.842),26)+.11*Math.max(0,R);A=Cm(A,P)}if(M.push(A),a&&d){if(o){let P=i.data.length/8;i.glints||(i.glints=[]);for(let E=0;E<4;E++){let g=u-(E<2?Fi*2/r:0);i.glints.push(P+E,Math.sin(g),Math.cos(g))}}i.quad(a[d-1],x[d-1],x[d],a[d],[s[d-1],M[d-1],M[d],s[d]])}}a=x,s=M}}function Pm(i,e){let t=i.geometry.attributes.color,r=t.array.slice();i.geometry.userData.glints=e,t.setUsage(jr);let n=1/0;return o=>{if(Math.abs(n-o)<.021)return;n=o;let a=.68*Math.cos(o+.48),s=Math.sqrt(1-a*a);for(let l=0;l<e.length;l+=3){let c=e[l],f=e[l+1],m=e[l+2],h=Math.max(0,f*a+m*s),p=.42*h**36+.095*h**7,x=3*c;t.setXYZ(c,r[x]+(1-r[x])*p,r[x+1]+(.88-r[x+1])*p,r[x+2]+(.78-r[x+2])*p)}t.needsUpdate=!0}}function Dm(i,e,t,r,n,o,a,s,l){let c=t*(n?.924:.902),f=n?.33:.43,m=.382,h=m+.012,p=o?l?36:22:s?l?20:14:l?10:8,x=o?[[-.5,.3],[-.495,.338],[-.456,.368],[-.36,.38],[-.13,.383],[.18,.382],[.38,.38],[.46,.365],[.5,.33],[.5,.22],[.51,0]]:[[-.5,.35],[-.38,.38],[.38,.38],[.5,.34],[.5,0]];for(let M=0;M<=p;M++){let d=M*2*Fi/p,u=d-Fi*2/p,y=([T,D],S)=>[c+t*T*f,h+D*Math.cos(S),r+D*Math.sin(S)],R=T=>o?.9+.05*Math.sin(T*7):.55+.4*Math.cos(T)+.23*Math.sin(T)+.85*Math.pow(Math.max(0,Math.cos(T-.74)),7);if(M){for(let T=1;T<x.length-(o?0:1);T++){let D=ot(3157301,R(u)*(T===3?1.1:1)),S=ot(3157301,R(d)*(T===3?1.1:1));i.quad(y(x[T-1],u),y(x[T],u),y(x[T],d),y(x[T-1],d),[D,D,S,S])}if(o||(i.tri([c+t*f*.5,h,r],y([.5,.34],d),y([.5,.34],u),1512733),i.tri([c-t*f*.5,h,r],y([-.5,.35],d),y([-.5,.35],u),1512733)),o){for(let T of[-1,1]){let D=T*.475;i.stripes||(i.stripes=[]),i.stripes.push(i.data.length/8),i.quad(y([D,.359],u),y([D-T*.025,.37],u),y([D-T*.025,.37],d),y([D,.359],d),ot(a,.82))}i.tri([c-t*f*.49,h,r],y([-.495,.338],d),y([-.495,.338],u),Bt)}}}if(o){let M=c+t*f*.515;e.quad([M,h-m,r+t*m],[M,h-m,r-t*m],[M,h+m,r-t*m],[M,h+m,r+t*m],Ye,Je.wheel)}}function Cn(i,e,t=0,r="Soft",n=Ir[0].drivers[0]){let o=Ir[n.team],a=o.trim,s=t===0,l=t<=1,c=t===.5,f=new at,m=new at,h=new at,p=s?new at:f,x=[],M=[],d=[],u=ot(e,.62),y=ot(e,1.14),R=r==="Soft"?16064561:15658734;p.box(0,.134,.24,1.775,.084,3.83,3354941),f.box(0,.187,1.98,1.23,.12,.87,921110);for(let S=-3;S<=3;S++)f.box(S*.171,.16,2.29,.019,.205,.38,ci);if(Lr(f,[[-2.88,.15,.16,.08],[-2.78,.142,.249,.135],[-2.5,.21,.32,.158],[-1.88,.302,.493,.194],[-1.19,.249,.595,.237],[-.62,.18,.637,.288],[.14,.13,.66,.36],[.94,.15,.53,.324],[1.86,.2,.35,.178],[2.1,.2,.21,.13]],e,s?24:c?16:7,.72,s),Lr(f,[[.016,.38,.75,.165],[.21,.36,.956,.248],[.47,.32,.91,.285],[.85,.28,.765,.27],[1.4,.2,.57,.2],[1.89,.21,.445,.176],[2.1,.19,.37,.16]],e,s?24:c?16:7,.87,s),f.quad([0,.43,.48],[0,.52,1.64],[0,.63,1.64],[0,.93,.42],y),f.box(0,.943,.235,.217,.12,.19,e),f.box(0,1.023,.235,.34,.034,.076,Bt),f.box(0,1.052,.233,.131,.029,.065,n===o.drivers[1]||n.number===o.drivers[1].number?16772406:ci),s){m.quad([-.16,.716,1.037],[.16,.716,1.037],[.16,.878,.585],[-.16,.878,.585],Ye,Je.num);for(let S=-1;S<2;S++){let A=S*.028;f.quad([A-.014,.71,1.038],[A+.014,.71,1.038],[A+.014,.54,1.55],[A-.014,.54,1.55],(o.id?[a,Ye,a]:[2143365,Ye,16722471])[S+1])}f.box(0,.964,.128,.148,.061,.04,Bt),Lr(f,[[-.828,.58,.61,.045],[-.566,.57,.668,.24],[-.28,.52,.65,.264],[.17,.57,.65,.21]],Bt,12),Lr(f,[[-.594,.71,.75,.043],[-.54,.62,.813,.112],[-.413,.6,.864,.155],[-.348,.615,.875,.167],[-.23,.624,.841,.129],[-.184,.645,.8,.032]],a,14,1),Lr(f,[[-.601,.709,.766,.068],[-.53,.705,.794,.141],[-.4,.696,.793,.16],[-.32,.69,.76,.16]],3420235,12),f.rod([0,.55,-.938],[0,.728,-.898],.022,Bt,7),f.rod([0,.695,-.899],[0,.855,-.75],.025,Bt,7);for(let S=0;S<14;S++){let A=S*Fi/14,P=(S+1)*Fi/14;f.rod([.313*Math.cos(A),.838,-.407-.35*Math.sin(A)],[.313*Math.cos(P),.838,-.407-.35*Math.sin(P)],.026,ci,7)}m.quad([-.136,.345,-2.434],[.136,.345,-2.434],[.136,.47,-2.02],[-.136,.47,-2.02],Ye,Je.num)}for(let S of[-1,1]){if(Lr(f,[[-.755,.34,.46,.215,S*.535,u],[-.62,.286,.574,.291,S*.53],[-.22,.23,.604,.322,S*.543],[.31,.18,.56,.31,S*.534],[.79,.174,.43,.284,S*.505],[1.34,.16,.32,.16,S*.431],[1.73,.153,.189,.095,S*.316]],e,s?20:c?12:6,.62,s),f.box(S*.89,.19,.169,.027,.082,2.4,u),f.box(S*.534,.42,-.76,.406,.104,.024,Bt),f.box(S*.45,.53,1.952,.043,.47,.1,Bt),s){f.quad([S*.78,.559,.287],[S*.811,.516,.287],[S*.677,.365,1.136],[S*.601,.416,1.136],a),f.quad([S*.788,.555,.29],[S*.84,.453,.29],[S*.681,.306,1.137],[S*.675,.394,1.137],u),f.rod([S*.313,.833,-.409],[S*.257,.758,.152],.025,ci,6),f.rod([S*.257,.758,.15],[S*.18,.589,.267],.032,Bt),f.rod([S*.234,.56,-.969],[S*.77,.648,-.924],.014,Bt),f.box(S*.752,.665,-.932,.169,.075,.105,e),f.box(S*.752,.666,-.875,.145,.049,.006,9603756);for(let A=0;A<6;A++)f.rod([S*.39,.599-A*.009,.016+A*.074],[S*.689,.582-A*.013,.106+A*.073],.011,Bt,4);m.quad([S*.859,.275,-.41*S],[S*.859,.275,.41*S],[S*.856,.482,.41*S],[S*.856,.482,-.41*S],Ye,Je.wing),m.quad([S*.23,.463,.58+S*.146],[S*.23,.463,.58-S*.146],[S*.21,.727,.58-S*.146],[S*.21,.727,.58+S*.146],Ye,Je.shield),f.rod([S*.868,.203,-.63],[S*.88,.225,.687],.012,a,4),f.rod([S*.364,.578,.18],[S*.294,.45,1.02],.013,a,4),f.rod([S*.609,.999,2.48],[S*.609,.967,2.04],.011,a,4),f.rod([S*.85,.16,-1.27],[S*.97,.35,-1.3],.024,Bt)}for(let A of[-1.772,1.67]){let P=d.length;s&&(d.push([S*(A<0?.924:.902),.394,A]),x.push(new at),M.push(new at)),Dm(s?x[P]:f,s?M[P]:h,S,A,A<0,s,R,c,!!i.paint);for(let E of l?[.227,.45]:[.29])for(let g of[-.43,.43])f.rod([S*.145,E+.037,A+g],[S*.86,E,A],.024,ci,s?6:3);f.rod([S*.144,.55,A],[S*.87,.196,A],.023,ci,s?6:3)}for(let A=0;A<(l?4:1);A++){let P=-2.872+A*.119,E=.086+A*.04;f.quad([S*.092,E,P],[S*1.092,E+.014,P+.137],[S*1.092,E+.057,P+.275],[S*.092,E+.034,P+.135],A===0||A===3?e:ci)}f.quad([S*1.089,.071,-2.8],[S*1.095,.073,-2.147],[S*1.088,.393,-2.203],[S*1.089,.267,-2.661],e),f.box(S*.171,.553,2.128,.036,.65,.135,2368300),f.quad([S*.598,.465,2.045],[S*.606,.62,2.472],[S*.603,1.004,2.485],[S*.596,.959,2.036],e),f.box(S*.585,.774,2.457,.034,.192,.024,16721964)}if(f.box(0,.713,2.234,1.205,.065,.425,ci),f.box(0,.62,2.256,1.139,.049,.284,Bt),f.box(0,.448,2.24,.178,.172,.32,1512733),f.box(0,.438,2.407,.119,.082,.025,460815),f.box(0,.268,2.437,.083,.097,.029,15667742),s){for(let S=-2;S<=2;S++)f.box(S*.016,.268,2.455,.007,.091,.006,16740449);f.box(0,.609,2.16,.048,.645,.084,3025206),f.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,14,.078),f.rod([0,.453,2.449],[0,.453,2.461],.068,591888,14);for(let S=0;S<12;S++){let A=S*Fi/6,P=(S+1)*Fi/6;f.tri([0,.453,2.461],[.069*Math.cos(A),.453+.069*Math.sin(A),2.461],[.069*Math.cos(P),.453+.069*Math.sin(P),2.461],855056)}f.box(0,.753,2.444,1.202,.013,.02,10066341)}else f.box(0,.865,2.338,1.168,.218,.177,e),f.box(0,.932,2.436,1.099,.035,.016,15263471);if(c){Lr(f,[[-.73,.58,.64,.18],[-.34,.56,.83,.19],[-.22,.56,.75,.15]],ci,10),f.rod([0,.59,-.88],[0,.85,-.77],.027,ci,6);for(let S=0;S<12;S++){let A=P=>[.316*Math.cos(P),.84,-.407-.36*Math.sin(P)];f.rod(A(S*Fi/12),A((S+1)*Fi/12),.029,ci,5)}for(let S of[-1,1]){f.rod([S*.31,.84,-.408],[S*.25,.65,.17],.028,ci,5),f.rod([S*.24,.575,-.916],[S*.743,.633,-.887],.012,Bt,5),f.box(S*.737,.655,-.88,.16,.084,.124,e);for(let A=0;A<6;A++)f.rod([S*.43,.596-A*.007,.041+A*.072],[S*.68,.575-A*.017,.123+A*.076],.012,Bt,3);f.rod([S*.58,.97,2.455],[S*.58,.8,2.455],.023,Ye,5)}f.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,12,.078)}let T={plain:f};s&&(T.carbon=p,T.decal=m,T.alpha=h);let D=Pr(i,T);if(s){let S=D.children[0];if(i.paint){S.material=i.paint,S.geometry.computeVertexNormals();let A=S.geometry.attributes.normal;for(let P=0;P<f.glints.length;P+=3)A.setXYZ(f.glints[P],f.glints[P+1],f.glints[P+2],.12)}else D.userData.polish=Pm(S,Float32Array.from(f.glints))}if(D.userData.rotors=[],s){let S=[];for(let G=0;G<4;G++){let k=d[G];for(let V of[x[G],M[G]]){let ce=V.data;for(let I=0;I<ce.length;I+=8)for(let ee=0;ee<3;ee++)ce[I+ee]-=k[ee]}let W=Pr(i,{plain:x[G],alpha:M[G]}),X=W.children[0].geometry,$=W.children[1].geometry;S.push({tread:X,cover:$,indices:x[G].stripes}),W.position.set(...k),W.userData.center=k,W.rotation.order="YXZ",D.add(W),D.userData.rotors.push(W)}let A=new ye;D.userData.compound=G=>{if(G===D.userData.tyre)return;D.userData.tyre=G;let k=G==="Hard",[W,X,$,V]=k?Je.hardWheel:Je.wheel;A.setHex(ot(k?15658734:16064561,.82));for(let{tread:ce,cover:I,indices:ee}of S){let re=ce.attributes.color,pe=I.attributes.uv;for(let Ae of ee)for(let q=Ae;q<Ae+4;q++)re.setXYZ(q,A.r,A.g,A.b);re.needsUpdate=!0,pe.setXY(0,W,X),pe.setXY(1,$,X),pe.setXY(2,$,V),pe.setXY(3,W,V),pe.needsUpdate=!0;let Oe=I.userData.source;if(Oe){for(let Ae=0;Ae<4;Ae++)Oe[Ae*8+6]=pe.getX(Ae),Oe[Ae*8+7]=pe.getY(Ae);I.userData.revision=(I.userData.revision||0)+1}}},D.userData.tyre="Soft",D.userData.compound(r);let P=new at;P.box(0,.307,2.475,.085,.147,.014,16741958),P.box(0,.307,2.486,.048,.128,.012,16765570);let E=P.mesh(i.plain);D.add(E),D.userData.rear=E;let g=new at,C=new at;g.box(0,.105,-.036,1.165,.212,.075,u),g.box(0,.222,-.026,1.178,.022,.109,1644321),C.quad([-.58,.004,.005],[.58,.004,.005],[.58,.213,.005],[-.58,.213,.005],Ye,Je.wing),g.box(0,.232,-.022,1.184,.009,.113,a);let B=Pr(i,{plain:g,decal:C});B.position.set(0,.768,2.413),D.add(B),D.userData.wing=B}return D}function oh(i){let e=new at;e.quad([-1.55,.043,3.37],[1.55,.043,3.37],[1.55,.043,-3.37],[-1.55,.043,-3.37],Ye,Je.shadow);for(let r of[-1,1])for(let n of[-1.77,1.67]){let o=r*.904;e.quad([o-.47,.046,n+.61],[o+.47,.046,n+.61],[o+.47,.046,n-.61],[o-.47,.046,n-.61],Ye,Je.shadow)}let t=e.mesh(i.alpha);return t.renderOrder=1,t}function ah(i,e){let t=Do.findIndex(a=>a.number===e),r=768+t%4*320,n=Math.floor(t/4)*50,o=new at;return o.quad([-.573,-.105,.107],[.573,-.105,.107],[.573,.105,.107],[-.573,.105,.107],Ye,[(r+2)/2048,(208-n)/2048,(r+318)/2048,(252-n)/2048]),o.mesh(i.decal)}function Ws(i){let e=new at;e.box(0,.28,0,1.52,.315,3.85,i),e.box(0,.57,.1,.541,.57,2.56,i),e.box(0,.843,2.02,1.3,.293,.23,i),e.box(0,.15,-2.27,2.12,.134,.443,i),e.box(0,.11,.07,1.78,.1,3.5,ci),e.box(0,.33,2.17,.128,.17,.16,16727097);for(let t of[-.91,.91]){e.box(t*.5,.59,1.98,.09,.58,.13,Bt);for(let r of[-1.65,1.69])e.rod([t-.207,.388,r],[t+.207,.388,r],.383,3157301,9),e.rod([0,.3,r],[t,.3,r],.065,Bt,3)}return e}var Lm=Math.PI,Um=Lm/180,Gt=new N,Xs=new rt;function Pn(i,e,t,r=0,n=0,o=0){i.position.set(t.x,t.y+.037+o,t.z),i.rotation.set(Math.atan(t.grade),t.yaw+r-n,-t.bank,"YXZ")}function Im(i){let e=i.plain.clone();return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <color_vertex>",Ge.color_vertex.replace("vColor.xyz *= instanceColor.xyz;","if (vColor.r > vColor.g * 2.0) vColor.xyz = vColor.rrr * instanceColor.xyz;"))},[Cn(i,16711680,.5).children[0],Cn(i,16711680,1).children[0],Ws(16711680).mesh(e)].map(t=>eh(t,e,19))}var sh=class{constructor(){this.renderer=new za(document.getElementById("view")),this.scene=new vo,this.camera=new yt(52,1,.25,500),this.sky=document.getElementById("sky").getContext("2d",{alpha:!1}),this.fx=document.getElementById("fx").getContext("2d"),this.mist=document.createElement("canvas"),this.mist.width=this.mist.height=64;let e=this.mist.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,31);t.addColorStop(0,"#e8f6ff48"),t.addColorStop(.5,"#dceeff1a"),t.addColorStop(1,"#d5eaff00"),e.fillStyle=t,e.fillRect(0,0,64,64),this.loc={},this.ahead={},this.behind={},this.bot={},this.shake=0,this.open=0,this.particles=Array.from({length:96},()=>({x:0,y:0,vx:0,vy:0,life:0})),this.cursor=0,this.lens=new si,this.combined=new qe,this.ball=new zt(new N,3.45)}async init(e){if(this.initialized||(await this.renderer.init(),this.initialized=!0),this.m){let o=new Set(Object.values(this.m).filter(s=>s?.isMaterial));this.scene.traverse(s=>{s.material&&o.add(s.material),s.isInstancedMesh&&s.dispose(),s.geometry?.dispose()});let a=new Set;for(let s of o)s.map&&a.add(s.map),s.envMap&&a.add(s.envMap),s.dispose();for(let s of a)s.dispose();this.scene.clear(),this.renderer.clearScene(),this.skyTexture=null,this.track=this.field=this.instances=this.mechanic=this.player=this.m=null}this.accelerated=!!this.renderer.gpu;let t=this.m=await Jd(e.p,this.accelerated);this.track=rh(t,e.p.color,!this.accelerated),this.scene.add(this.track.world),this.mechanic=nh(t,e.p.color),this.scene.add(this.mechanic.team),this.player=Cn(t,e.p.color,0,"Soft",e.p),this.scene.add(this.player),this.accelerated&&(this.sun=new yo(16774361,2.05),this.sun.position.set(4,9,-2),this.fill=new bo(13952511,5326949,1.08),this.scene.add(this.sun,this.fill),this.instances=Im(t),this.scene.add(...this.instances));let r=oh(t),n=new Map;this.field=e.cars.map(o=>{let a=r.clone(),s={mark:a,color:new ye(o.color),level:2};if(this.scene.add(a),o!==e.p){let l=ah(t,o.number);s.mount=new qt,s.mount.add(l),this.scene.add(s.mount),l.position.set(0,.865,2.338),s.plate=l,this.accelerated||(n.has(o.color)||n.set(o.color,[Cn(t,o.color,.5),Cn(t,o.color,1),Ws(o.color).mesh(t.plain)]),s.models=n.get(o.color).map(c=>c.clone()),this.scene.add(...s.models))}return s}),this.accelerated&&this.scene.traverse(o=>{o.geometry&&delete o.geometry.userData.source}),this.resize(),this.reset(e)}reset(e){for(let t of this.particles)t.life=0;for(let t of this.field)t.level=2;this.cursor=0,this.open=0,this.camX=e.p.x,this.boost=0,this.far=this.accelerated?e.rain?335:540:e.rain?265:376,this.scene.fog=new xo(e.night?e.rain?4740203:3357281:e.rain?10199469:Tt.id==="yas"?15052704:12506079,.16*this.far,this.far),this.camera.far=this.far+24,this.camera.updateProjectionMatrix(),(this.skyTexture==null||this.previousWet!==e.rain||this.previousNight!==e.night)&&(this.skyTexture=Fm(this.m.sky,e.rain,e.night)),this.previousNight=e.night,this.sun&&(this.sun.color.setHex(e.night?14806271:16773068),this.sun.intensity=e.night?1.45:2.2),document.body.classList.toggle("night",e.night),this.previousWet=e.rain,this.track.world.traverse(t=>{(t.material===this.m.wet||t.material===this.m.road)&&(t.material=e.rain?this.m.wet:this.m.road)}),document.body.classList.toggle("rain",e.rain)}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.resize();for(let r of[this.sky,this.fx])r.canvas.width=e,r.canvas.height=t}draw(e,t,r=1){let n=this.renderer.quality,o=e.p,a=ir(o.prevS,o.s,r),s=ir(o.prevX,o.x,r),l=this.camera,c=Ce(a,s,this.loc),f=l.aspect,m=o.v/350,h=e.pit==="stop";this.camX=ir(this.camX,Rt(o.x,-8.3,e.pit?18:8.3),1-Math.exp(-9*t)),this.boost=ir(this.boost,e.drs?1:0,1-Math.exp(-t*4.7));let p=7.15+.57*m+Math.max(0,1.07-f)*3.9,x=Ce(a+Rt(o.v*.022,2.5,8),0,this.ahead),M=c.yaw+Math.atan2(Math.sin(x.yaw-c.yaw),Math.cos(x.yaw-c.yaw))*.39,d=Rt(2.82-(f-1.4)*.34,2.57,3.1)+.24*m,u=e.flash*Rt(o.v/160,.24,1),y=Rt(this.camX-o.x,-1.5,1.5);l.position.set(c.x+Math.sin(M)*p-c.fz*y,c.y+d-p*c.grade+u*(Math.random()-.5),c.z+Math.cos(M)*p+c.fx*y);let R=0;if(!e.pit&&Math.abs(o.x)>6.5){let g=Ce(o.s-p,0,this.behind),C=(l.position.z-g.z)*g.fx-(l.position.x-g.x)*g.fz,B=Rt(C,-9.74,9.74)-C;l.position.x-=g.fz*B,l.position.z+=g.fx*B,R=Math.atan2(B,p)}let T=.207+(f<1?.018:0);l.rotation.set(-T+Math.atan(c.grade),M+R-.026*e.steer+u*(Math.random()-.5)*.021,Rt(c.k*o.v/530,-.011,.011)+e.steer*.009,"YXZ");let D=Rt(54+(1.68-f)*4,52,63)+3.6*m+this.boost*2;Math.abs(D-l.fov)>.02&&(l.fov=D,l.updateProjectionMatrix()),this.track.show(a,c,this.far,o.v,n),this.mechanic.update(e);let S=this.player;S.userData.compound(e.tyre);let A=Rt(o.vx/(Math.max(60,o.v)/3.6)*.55,-.15,.15)+e.slip*.047;e.pit&&(A=0),Pn(S,o,c,e.spinYaw,A,h?.12*Math.min(1,e.stop*4,(2.2-e.stop)*4):0),S.userData.polish?.(c.yaw+e.spinYaw),S.rotation.z=-c.bank+Rt(-c.k*o.v/210,-.035,.035)+e.steer*.026,this.open=ir(this.open,e.drs?1:0,1-Math.exp(-t*10)),S.userData.wing.rotation.x=-1.43*this.open,S.userData.rear.visible=!!(o.braking||(e.rain||e.pit)&&e.time%1<.43);let P=h?Math.sin(Math.PI*Rt((2.2-e.stop-.39)/1.37,0,1)):0,E=Rt(o.v/210,0,1)*(.011*Math.sin(a*1.65)+.006*Math.sin(a*2.17));S.position.y+=E;for(let g of S.userData.rotors){let[C,B,G]=g.userData.center;g.position.set(C+Math.sign(C)*P*.405,B-E,G),g.rotation.x=-a/.382,g.rotation.y=G<0?-e.steer*(.3-.17*m):0}if(l.updateMatrixWorld(),this.combined.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),this.lens.setFromProjectionMatrix(this.combined),this.accelerated)for(let g of this.instances)g.count=0;for(let g of e.cars){let C=this.field[g.id];if(g===o){Pn(C.mark,g,c,e.spinYaw,A);continue}let B=ir(g.prevS,g.s,r),G=ki(B-a),k=G>=-8&&G<this.far-12,W=this.bot;k&&(Ce(B,ir(g.prevX,g.x,r),W),this.ball.center.set(W.x,W.y+.4,W.z),k=this.lens.intersectsSphere(this.ball)),C.level=kl(C.level,this.accelerated?G:G+Math.max(0,G-16)*.48,n.level);let X=C.level;if(!this.accelerated)for(let V=0;V<3;V++)C.models[V].visible=k&&X===V;if(C.mark.visible=k&&G<n.near*.55,C.mount.visible=k&&X===0,!k)continue;let $=Rt(g.vx/Math.max(20,g.v/3.6),-.1,.1);if(this.accelerated){let V=this.instances[X];Pn(Xs,g,W,0,$),Xs.updateMatrix(),V.setMatrixAt(V.count,Xs.matrix),V.setColorAt(V.count++,C.color)}else Pn(C.models[X],g,W,0,$);C.mount.visible&&(Pn(C.mount,g,W,0,$),C.plate.rotation.x=g.drs?-1.17:0,C.plate.position.z=g.drs?2.445:2.338),C.mark.visible&&Pn(C.mark,g,W,0,$)}if(this.accelerated)for(let g of this.instances)g.visible=!!g.count,g.count&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0);this.paintSky(M,T-Math.atan(c.grade),l.fov),this.renderer.render(this.scene,l),this.effects(e,t,S)}paintSky(e,t,r){let n=this.sky,o=n.canvas.width,a=n.canvas.height,s=this.skyTexture,l=a/(2*Math.tan(r*Um/2)),c=a*.5-Math.tan(t)*l,f=Math.ceil(l*5.14),m=f*.5,h=-(.515-(e+1.434)/6.2832)*f+o*.5,p=c-m*.5;for(let x=-1;x<=1;x++){let M=Math.floor(h+x*f);if(M<o&&M+f>=0){let d=Math.max(0,M),u=Math.min(o,Math.ceil(M+f)),y=Math.ceil(a*.62);n.drawImage(s,(d-M)*s.width/f,-p*s.height/m,(u-d+.4)*s.width/f,y*s.height/m,d,0,u-d+.4,y)}}}effects(e,t,r){let n=this.fx,o=n.canvas.width,a=n.canvas.height,s=this.renderer.quality.effects;if(n.clearRect(0,0,o,a),e.rain){n.strokeStyle="rgba(206,232,255,.45)",n.lineWidth=1.15,n.beginPath();for(let l=0;l<Math.min(235,o*.18)*s;l++){let c=Math.random()*o,f=Math.random()*a;n.moveTo(c,f),n.lineTo(c+(c-o*.53)*(.02+e.p.v*18e-5),f+5+Math.random()*16)}n.stroke()}if(e.rain&&e.p.v>60)for(let l of e.cars){if(l===e.p)continue;let c=ki(l.s-e.p.s);if(c<3||c>45)continue;let f=Ce(l.s-1.83,l.x,this.bot);Gt.set(f.x,f.y+.25,f.z).project(this.camera);let m=(Gt.x+1)*o*.5,h=(1-Gt.y)*a*.5,p=a/(c+6);for(let x=0;x<9*s;x++){let M=x%2?1:-1,d=(e.time*2.4+x*.138)%1,u=p*(.62+d*.9);n.drawImage(this.mist,m+M*p*(.72+d*.6)-u*.5,h+p*d*.26-u*.38,u,u*.7)}}if(e.night){n.globalCompositeOperation="lighter";let l=96,c=Math.floor(e.p.s/l)*l;for(let f=0;f<4;f++){let m=c+f*l;for(let h=-1;h<=1;h+=2){let p=Ce(m+(h>0?23:0),h*12.1,this.bot);if(Gt.set(p.x,p.y+16.4,p.z).project(this.camera),Gt.z>1||Gt.z<0||Math.abs(Gt.x)>1.12)continue;let x=(Gt.x+1)*o/2,M=(1-Gt.y)*a/2,d=a*Rt(10/(1+Math.abs(m-e.p.s)),.028,.14);n.globalAlpha=.65,n.drawImage(this.mist,x-d,M-d,2*d,2*d),e.rain&&(Gt.set(p.x-h*5,p.y+.025,p.z).project(this.camera),Gt.z<1&&Gt.z>0&&n.drawImage(this.mist,(Gt.x+1)*o*.5-d*.3,(1-Gt.y)*a*.5-d*.38,d*.6,d*2))}}n.globalAlpha=1,n.globalCompositeOperation="source-over"}if(e.sparks||e.flash>.2)for(let l=0;l<5*s;l++){let c=Math.random()<.5?-1:1;Gt.set(c*(.24+Math.random()*.52),.132,2.46).applyMatrix4(r.matrixWorld).project(this.camera);let f=this.particles[this.cursor++%this.particles.length];f.x=(Gt.x+1)*o/2,f.y=(1-Gt.y)*a/2,f.vx=c*(.12+Math.random()*.57)*a,f.vy=(Math.random()-.72)*a,f.life=.14+Math.random()*.19}n.lineWidth=Math.max(1.1,a*.0024),n.globalCompositeOperation="lighter";for(let l=this.particles.length-1;l>=0;l--){let c=this.particles[l];c.life<=0||(n.strokeStyle=c.life>.21?"#fff4a7":c.life>.12?"#ffb129":"#fc4b0e",n.beginPath(),n.moveTo(c.x,c.y),c.x+=c.vx*t,c.y+=c.vy*t,c.vy+=3.6*a*t,c.life-=t,n.lineTo(c.x+.018*c.vx,c.y+.018*c.vy),n.stroke())}if(n.globalCompositeOperation="source-over",e.flash>0){let l=n.createRadialGradient(o*.5,a*.5,a*.22,o*.5,a*.5,o*.56);l.addColorStop(0,"rgba(255,25,8,0)"),l.addColorStop(1,"rgba(255,25,8,"+e.flash+")"),n.fillStyle=l,n.fillRect(0,0,o,a)}}};function Fm(i,e,t){let r=document.createElement("canvas");r.width=2048,r.height=1024;let n=r.getContext("2d");n.scale(2/3,2/3),n.filter=e?"saturate(.17) brightness(.77) contrast(1.17)":"saturate(1.3) contrast(1.1)",n.drawImage(i,0,0,3072,1536),n.filter="none";let o=n.createLinearGradient(0,405,0,790);if((t?e?["#080d1aef","#111c39ed","#29314ee8","#697688ff"]:["#060922f8","#131f4cf4","#423c77f7","#ad648afb"]:e?["#1e25486b","#263b565e","#8290a8bb","#a3a8bb"]:Tt.id==="yas"?["#1b175496","#62337075","#f755307e","#ffbb83ed"]:["#1b4d83b0","#468fd7a7","#8cb1dca1","#c5dcebe8"]).forEach((f,m)=>o.addColorStop([0,.47,.84,1][m],f)),n.fillStyle=o,n.fillRect(0,0,3072,1536),t&&!e){let f=$i(1123);for(let h=0;h<930;h++)n.globalAlpha=.15+.6*f(),n.fillStyle="#eef4ff",n.fillRect(f()*3072,390+f()*310,1.15,1.15);n.globalAlpha=1;let m=n.createRadialGradient(1745,638,2,1745,638,92);m.addColorStop(0,"#fff8e6"),m.addColorStop(.13,"#f4f2fa"),m.addColorStop(.145,"#dfeaff77"),m.addColorStop(1,"#afcfff00"),n.fillStyle=m,n.fillRect(1644,530,210,210)}if(!e&&!t){let f=n.createRadialGradient(1612,701,0,1612,701,203);f.addColorStop(0,"#fffbee"),f.addColorStop(.055,"#fffcea"),f.addColorStop(.067,"#ffec98"),f.addColorStop(.22,"#ff9f247e"),f.addColorStop(1,"#fe800000"),n.fillStyle=f,n.fillRect(1350,480,530,456)}let s=$i(594),l=Tt.id==="yas",c=Tt.id==="spielberg";for(let f=0;f<3;f++){let m=c?117:l?19:Tt.id==="monza"?36:71,h=t?["#4343699f","#262e59cc","#131834da"]:e?["#727f954d","#62778a68","#515d7280"]:l?["#986e7e44","#82627d70","#68567669"]:["#6377a044","#516b8b63","#38547080"];n.fillStyle=h[f],n.beginPath(),n.moveTo(0,1024);for(let p=0;p<=768;p++){let x=p*2*Math.PI/768,M=783+f*9-m*(.47+.19*Math.sin(7*x+f)+.23*Math.cos(13*x-f)+.08*Math.sin(24*x)+.04*Math.cos(83*x)-.07*s());if(n.lineTo(p*4,M),l&&p%3===0){let d=s()**2*40+f*3;n.fillRect(p*4,M-d,6+s()*12,d+5),d>28&&(n.fillRect(p*4+4,M-d-7,1,7),n.fillStyle="#ffddb99a",n.fillRect(p*4+4,M-d-8,1,1),n.fillStyle=h[f])}}n.lineTo(3072,1024),n.closePath(),n.fill()}if(t&&l){let f=$i(569);for(let m=0;m<210;m++){let h=f()*3072,p=768-f()**3*94,x=8+f()*25;n.fillStyle=f()<.6?"#19203e":"#212951",n.fillRect(h,p,x,165),n.fillStyle=f()<.72?"#72defb":"#ff76b4",n.fillRect(h,p,x,1.6);for(let M=p+4;M<786;M+=5)for(let d=h+2;d<h+x-2;d+=4)f()<.58||(n.fillStyle=f()<.57?"#f9d290":"#a4cefe",n.fillRect(d,M,1.85,1.9))}}return r}export{sh as View};
