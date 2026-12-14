import{$ as or,$a as rn,$b as Vi,A as as,Aa as Kn,Ab as So,B as ss,Ba as $t,Bb as Mo,Bc as nc,C as ls,Ca as Qo,Cb as Eo,Cc as oc,D as _l,Da as wi,Db as To,E as qi,Ea as Ot,Eb as bo,F as xl,Fa as ea,Fb as Xl,G as vl,Ga as ta,Gb as ql,H as Sl,Ha as Yi,Hb as sa,I as Ml,Ia as Kr,Ib as Yl,J as El,Ja as li,Jb as _i,K as Tl,Ka as Ht,Kb as xt,L as bl,La as Hi,Lb as Ci,M as yl,Ma as Zr,Mb as Cr,N as Xn,Na as Jr,Nb as Ze,O as qn,Oa as ji,Ob as Pr,P as Al,Pa as ia,Pb as fs,Q as Rl,Qa as ra,Qb as jl,R as wl,Ra as na,Rb as Kl,S as Cl,Sa as oa,Sb as Zl,T as Pl,Ta as Bt,Tb as la,U as Dl,Ua as Ki,Ub as Jl,V as Ll,Va as Zi,Vb as $l,W as Ul,Wa as $r,Wb as Ql,X as Il,Xa as Qr,Xb as ec,Y as Xo,Ya as aa,Yb as us,Z as qo,Za as en,Zb as sr,_ as Yo,_a as tn,_b as ds,aa as jo,ab as nn,ac as ca,b as Wi,ba as Ko,bb as on,bc as Ye,c as Vo,ca as Zo,cb as an,cc as tc,da as Jo,db as Zn,e as zo,ea as $o,eb as Jn,ec as fa,f as Wn,fa as Fl,fb as $n,fc as Ct,g as Bi,ga as Nl,gb as Qn,h as gt,ha as gi,hb as eo,i as hl,ia as Ol,ib as to,ic as Pt,j as ko,ja as Bl,jb as io,jc as hs,k as Yr,ka as Gl,kb as ro,kc as ic,l as Jt,la as Hl,lb as no,lc as lr,m as jr,ma as Vl,mb as oo,mc as zi,n as O,na as zl,nb as ao,o as He,oa as kl,ob as so,oc as ua,p as pl,pa as cs,pb as lo,q as os,qa as Ai,qb as co,qc as sn,r as ml,ra as Gi,rb as fo,rc as Pi,s as Wo,sa as Rr,sb as uo,sc as Et,t as gl,ta as Yn,tb as ho,u as yi,ua as ar,ub as po,uc as cr,v as si,va as wr,vb as mo,w as _t,wa as Ri,wb as go,wc as Pe,x as Wt,xa as jn,xb as _o,xc as rc,y as mi,ya as Ut,yb as xo,z as Xi,za as Wl,zb as vo,zc as da}from"./apex-KXPPXNAG.js";var fr=[["Shell","hp","hp","IBM","UniCredit","AWS",16119284,15861785],["PETRONAS","star","PETRONAS","INEOS","adidas","CrowdStrike",1251104,1119515],["Chrome","mastercard","McLaren","OKX","Dell","Google",1118742,1052950],["ORACLE","Bull","ORACLE","Ford","Mobil 1","TAG HEUER",1588664,1326016],["aramco","HONDA","aramco","Cognizant","JCB","Valvoline",27489,26453],["BWT","ALPINE","BWT","BWT","E-TECH","MSC",1856223,16751307],["HAAS","GR","TOYOTA","HAAS","GR","TOYOTA",15987699,15015466],["VISA","Bull","VISA","Cash App","Ford","HUGO",16777215,1063901],["Atlassian","W","Atlassian","Gulf","KOMATSU","DURACELL",1193392,1190293],["Revolut","rings","rings","Audi","adidas","Revolut",1579034,1250326],["TWG AI","Cadillac","CADILLAC","IFS","TWG","Tommy Hilfiger",1184534,1118741]],ln=i=>"#"+i.toString(16).padStart(6,"0"),Tt="#0b0e16",Ke="#ffffff",Di="#ef1122",Ih="#0059c5";function xi(i,e,t,r,n,o){i.fillStyle=e,i.fillRect(t,r,n,o)}function Ji(i,e,...t){i.fillStyle=e,i.beginPath();for(let r=0;r<t.length;r+=2)i.lineTo(t[r],t[r+1]);i.closePath(),i.fill()}function Vt(i,e,t,r,n,o=0){i.beginPath(),i.arc(t,r,n,0,Math.PI*2),o?(i.strokeStyle=e,i.lineWidth=o,i.stroke()):(i.fillStyle=e,i.fill())}var ps=new WeakSet;function tt(i,e,t,r,n,o,a,s=!1,c=800){i.save(),i.translate(t,r),ps.has(i)&&i.scale(-1,1),i.font=(s?"italic ":"")+c+' 100px Arial, "Liberation Sans", "DejaVu Sans", sans-serif',i.textAlign="center",i.textBaseline="alphabetic";let l=i.measureText(e),u=l.actualBoundingBoxAscent||72,d=l.actualBoundingBoxDescent||0;i.scale(n/l.width,o/(u+d)),i.fillStyle=a,i.fillText(e,0,(u-d)*.5),i.restore()}function ac(i,e,t,r,n,o,a=Ke){if(i.save(),i.translate(t,r),i.scale(n/100,o/100),e==="hp")Vt(i,Ke,0,0,50),Vt(i,"#0096db",0,0,48),tt(i,"hp",-1,0,74,79,Ke,!0,700);else if(e==="Shell"){Vt(i,Ke,0,-5,48),Vt(i,Di,0,-5,45),Vt(i,"#ffd820",0,-6,39),Ji(i,Di,-47,1,-33,44,33,44,47,1,0,-4),Ji(i,"#ffd820",-39,-4,-28,36,28,36,39,-4);for(let s=-3;s<=3;s++)i.save(),i.translate(0,37),i.rotate(s*.206),Ji(i,Di,0,-73,-2,-9,2,-9),i.restore()}else if(e==="star"){Vt(i,a,0,0,46,5);for(let s=0;s<3;s++)Ji(i,a,0,-48,-7,2,0,8,7,2),i.rotate(Math.PI*2/3)}else if(e==="rings")for(let s=-1.5;s<=1.5;s++)Vt(i,a,23*s,0,14,3.4);else if(e==="Bull"){Vt(i,"#ffca0c",0,0,39);for(let s of[1.06,1])i.save(),i.scale(s,s),Ji(i,s===1?Di:"#ffda28",-47,0,-36,-9,-25,-8,-11,-21,3,-19,30,-9,44,-20,35,1,17,4,8,15,-4,11,-18,29,-10,11,-30,7,-45,11,-37,6),i.restore()}else if(e==="mastercard")Vt(i,"#ed001b",-17,-5,27),Vt(i,"#ff9d00",17,-5,27),i.save(),i.beginPath(),i.arc(-17,-5,27,0,7),i.clip(),Vt(i,"#ff5c00",17,-5,27),i.restore(),tt(i,e,0,34,97,15,a,!1,500);else if(e==="Chrome"){let s=["#ea4235","#fbbc05","#31a853"];for(let c=0;c<3;c++)i.fillStyle=s[c],i.beginPath(),i.moveTo(-38,-9),i.arc(-38,0,11,-2.6,-.45),i.fill(),i.translate(-38,0),i.rotate(2*Math.PI/3),i.translate(38,0);Vt(i,Ke,-38,0,6),Vt(i,"#3685f8",-38,0,5),tt(i,e,13,0,73,56,a,!1,600)}else e==="Ford"?(i.scale(1,.53),Vt(i,Ke,0,0,49),Vt(i,"#09288f",0,0,45),tt(i,e,0,0,70,55,Ke,!0)):e==="GR"?(xi(i,Tt,-49,-41,98,82),Ji(i,Di,0,40,14,-40,49,-40,49,40),tt(i,"GR",0,0,83,60,Ke,!0)):e==="Gulf"?(Vt(i,Ke,0,0,46),Vt(i,"#ff751e",0,0,43),xi(i,Ke,-47,-15,94,30),tt(i,"Gulf",0,0,74,26,"#102c61")):e==="Atlassian"?(Ji(i,a,-50,30,-45,-21,-42,30),Ji(i,a,-42,30,-46,-12,-42,-37,-35,30),tt(i,"ATLASSIAN",9,0,81,67,a)):e==="IBM"?tt(i,e,0,0,95,72,a):e==="BWT"?(i.lineWidth=1.4,tt(i,e,0,0,94,72,Ke),tt(i,e,0,0,92,66,"#044da0")):tt(i,e,0,0,94,68,a,["VISA","HAAS","W","IFS","adidas"].includes(e),["ORACLE","ALPINE","CADILLAC","PETRONAS"].includes(e)?600:900);i.restore()}var Fh={pod:[1024,256],cover:[1024,384],end:[384,384],front:[512,224],nose:[256,1024],wing:[512,128],cowl:[256,256]};function ha(i,e,t,r,n,o,a,s=0,c=!1){let l=e.id,u=fr[l],d=ln(e.color),g=ln(u[6]),_=ln(e.trim),h=ln(u[7]),[x,m]=Fh[t],A=[2,6,7,9].includes(l)?Tt:Ke;i.save(),i.translate(r,n),i.scale(o/x,a/m),i.beginPath(),i.rect(0,0,x,m),i.clip();let y=R=>xi(i,R,0,0,x,m),E=(R,...L)=>ac(i,R,...L),C=(R,...L)=>Ji(i,R,...L);if(t==="pod"){if(y(d),l===0)C("#b10418",0,198,620,148,1024,6,1024,256,0,256),C(Di,0,198,640,146,1024,90,1024,233,0,240),E("Shell",278,111,109,133),tt(i,"UniCredit",472,94,206,54,Ke),tt(i,"IBM",110,116,107,42,Ke);else if(l===1)y(Tt),C(d,0,0,860,0,415,38,0,71),C(_,0,70,340,42,935,0,724,37,0,92),E("PETRONAS",368,127,421,71),tt(i,"adidas",93,142,94,26,Ke,!0);else if(l===2)y(Tt),C(d,0,0,1e3,0,630,41,218,67,0,38),C(d,0,148,223,187,761,149,1024,0,1024,256,0,256),E("Chrome",342,117,345,88);else if(l===3)C("#101854",0,230,686,146,900,2,1024,0,1024,256,0,256),C(Ke,0,64,600,24,895,0,566,34,0,77),E("ORACLE",330,112,440,85),tt(i,"Mobil 1",309,177,139,25,Ke);else if(l===4)E("aramco",342,93,423,93),tt(i,"Cognizant",342,165,195,32,Ke);else if(l===5)C(_,0,0,725,0,587,132,412,191,0,240),E("BWT",306,101,353,159);else if(l===6)C(Di,0,241,550,133,855,0,1024,0,1024,256,0,256),E("HAAS",313,94,382,114,Di);else if(l===7)C(_,0,0,924,0,701,69,428,118,0,219),E("VISA",256,78,305,109),tt(i,"Cash App",437,143,167,33,Tt);else if(l===8)C("#0b1645",0,0,635,0,332,200,0,236),E("Atlassian",311,100,436,84),tt(i,"KOMATSU",270,171,154,27,Ke);else if(l===9)C(Tt,0,168,212,191,694,18,854,0,1024,0,1024,256,0,256),C(_,0,160,212,178,694,12,754,0,213,191,0,175),E("Revolut",295,93,323,110,Tt);else{y(c?Ke:"#15161a");for(let R=0;R<9;R++)C("#707275",480+R*33,260,677+R*33,0,695+R*33,0,495+R*33,260);E("TWG AI",316,121,355,87,c?Tt:Ke)}C(Tt,0,232,535,186,889,84,1024,66,1024,256,0,256),C(_,0,224,548,179,916,69,995,65,535,190,0,239)}else if(t==="cover")if(y(g),l===0)C(d,0,259,320,173,740,63,1024,0,1024,384,0,384),C("#008051",0,234,363,146,660,75,391,148,0,245),E("hp",248,102,132,126),tt(i,"SCUDERIA FERRARI",522,164,212,25,Ke,!0);else if(l===1){for(let R=0;R<5;R++)for(let L=0;L<10;L++)E("star",48+83*L+R%2*35,21+50*R,31,29,"#535969");E("star",252,123,155,152),C(_,0,316,546,195,955,133,1024,135,521,212,0,341)}else l===2?(C(d,0,223,489,131,832,17,1024,0,1024,384,0,384),E("mastercard",249,93,162,153)):l===3||l===7?(l===7?C(_,0,301,670,81,1024,0,1024,384,0,384):C("#0b1f74",0,205,612,127,1024,35,1024,384,0,384),E("Bull",279,123,377,214),tt(i,"Red Bull",509,173,173,42,l===3?Ke:Di,!0)):l===4?(E("HONDA",271,112,234,54),tt(i,"ASTON MARTIN",265,169,218,24,Ke)):l===5?(E("ALPINE",277,107,305,72),C(_,0,271,237,257,1024,0,1024,157,0,340)):l===6?(C(Di,0,306,1024,0,1024,384,0,384),E("GR",280,109,139,128),tt(i,"TOYOTA",476,126,158,33,Tt)):l===8?(C(Ke,0,175,438,182,1024,41,1024,260,33,260),E("W",257,106,175,139),tt(i,"DURACELL",286,212,237,38,Tt)):l===9?(C(_,441,0,812,0,464,384,113,384),E("rings",244,119,227,222)):(y(c?Ke:Tt),E("Cadillac",274,113,249,85,c?Tt:Ke),C("#898989",323,274,1024,0,1024,11,330,289));else if(t==="wing")y(h),l===0?(E("hp",56,62,94,94),tt(i,"FERRARI",240,62,245,53,Ke,!0)):l===9?E("rings",216,62,250,248,_):E(u[2],213,61,349,99),xi(i,_,0,120,512,8),C(l===10?Ke:Tt,417,0,512,0,512,128,386,128),s&&tt(i,String(s),458,65,String(s).length===1?39:79,73,l===10?Tt:Ke,!0,900);else if(t==="end"||t==="front"){let R=t==="end";y(l===1||l===2||l===9||l===10?Tt:l===7?Ih:l===5?_:d);let L=R?u[3]:u[4],D=l===6?Di:Ke,S=["GR","Gulf","Ford"].includes(L)?142:268;R?(E(L,182,127,S,S===142?146:113,D),C(_,0,200,x,243,x,277,0,218),tt(i,u[5],163,251,210,34,D)):(E(L,254,132,Math.min(S*1.26,322),85,D),C(_,0,197,512,184,512,205,0,211))}else if(t==="nose"){y(l===3?_:l===10?Tt:d),l===10&&xi(i,Ke,128,0,128,1024);for(let R=0;R<2;R++)xi(i,l===0?Ke:_,54+R*141,0,6,1024);E(u[1],128,393,111,118,l===3?Tt:A),tt(i,u[4],128,555,127,49,l===3?Tt:A),tt(i,u[5],128,705,100,47,l===3?Tt:A),E(u[0],128,846,85,82,l===3?Tt:A)}else{y(g),l===9&&C(_,187,0,236,0,137,256,88,256),l===10&&xi(i,Ke,128,0,128,256);let R=l===0||l===6||l===7?Tt:Ke;l===0&&(xi(i,"#059461",0,236,85,20),xi(i,d,170,236,86,20)),tt(i,String(s),128,142,s<10?59:117,89,l===0?d:l===10?"#f92639":R,!0),tt(i,u[1]==="star"?"AMG":e.model,128,51,134,30,l===10?"#d7a849":R)}i.restore()}var sc={pod:[0,0,448,112],podR:[448,0,448,112],cover:[0,112,448,168],coverR:[448,112,448,168],nose:[896,0,128,512],end:[0,280,192,192],front:[192,280,256,112],cowl:[448,280,192,192],shoulder:[640,280,224,112]},cn=Object.fromEntries(Object.entries(sc).map(([i,[e,t,r,n]])=>[i,[(e+2)/1024,1-(t+n-2)/512,(e+r-2)/1024,1-(t+2)/512]]));function lc(i,e,t){xi(i,Ke,0,0,1024,512);for(let[r,n]of Object.entries(sc)){let o=r.endsWith("R");if(r==="shoulder"){let[a,s,c,l]=n;xi(i,ln(fr[e.id][7]),...n);let u=fr[e.id][3];ac(i,u,a+c/2,s+l/2,["Gulf","Ford","GR"].includes(u)?95:186,86),xi(i,ln(e.trim),a,s+l-10,c,10)}else o&&ps.add(i),ha(i,e,r.replace(/R$/,""),...n,t,o),ps.delete(i)}}function pa(i){return[768+320*(i%4),1794+42*Math.floor(i/4),320,40]}var ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let n=r[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let n=r.slice(0);for(let o=0,a=n.length;o<a;o++)n[o].call(this,e);e.target=null}}};var Ie=class i{constructor(e,t,r,n,o,a,s,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,n,o,a,s,c,l)}set(e,t,r,n,o,a,s,c,l){let u=this.elements;return u[0]=e,u[1]=n,u[2]=s,u[3]=t,u[4]=o,u[5]=c,u[6]=r,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,n=t.elements,o=this.elements,a=r[0],s=r[3],c=r[6],l=r[1],u=r[4],d=r[7],g=r[2],_=r[5],h=r[8],x=n[0],m=n[3],f=n[6],A=n[1],y=n[4],E=n[7],C=n[2],R=n[5],L=n[8];return o[0]=a*x+s*A+c*C,o[3]=a*m+s*y+c*R,o[6]=a*f+s*E+c*L,o[1]=l*x+u*A+d*C,o[4]=l*m+u*y+d*R,o[7]=l*f+u*E+d*L,o[2]=g*x+_*A+h*C,o[5]=g*m+_*y+h*R,o[8]=g*f+_*E+h*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*s*l-r*o*u+r*s*c+n*o*l-n*a*c}invert(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],u=e[8],d=u*a-s*l,g=s*c-u*o,_=l*o-a*c,h=t*d+r*g+n*_;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/h;return e[0]=d*x,e[1]=(n*l-u*r)*x,e[2]=(s*r-n*a)*x,e[3]=g*x,e[4]=(u*t-n*c)*x,e[5]=(n*o-s*t)*x,e[6]=_*x,e[7]=(r*c-l*t)*x,e[8]=(a*t-r*o)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,n,o,a,s){let c=Math.cos(o),l=Math.sin(o);return this.set(r*c,r*l,-r*(c*a+l*s)+a+e,-n*l,n*c,-n*(-l*a+c*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(ms.makeScale(e,t)),this}rotate(e){return this.premultiply(ms.makeRotation(-e)),this}translate(e,t){return this.premultiply(ms.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let n=0;n<9;n++)if(t[n]!==r[n])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ms=new Ie;function ma(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fc(){let i=fn("canvas");return i.style.display="block",i}var cc={};function ur(i){i in cc||(cc[i]=!0,console.warn(i))}function uc(i,e,t){return new Promise(function(r,n){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:r()}}setTimeout(o,t)})}var dc=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nh(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(n,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ze&&(n.r=Li(n.r),n.g=Li(n.g),n.b=Li(n.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(n.r=Dr(n.r),n.g=Dr(n.g),n.b=Dr(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?Cr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,a){return n.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,o){return ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(n,o)},toWorkingColorSpace:function(n,o){return ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(n,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[Ci]:{primaries:e,whitePoint:r,transfer:Cr,toXYZ:dc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:r,transfer:Ze,toXYZ:dc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var qe=Nh();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var un,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{un===void 0&&(un=fn("canvas")),un.width=e.width,un.height=e.height;let n=un.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=un}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fn("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),o=n.data;for(let a=0;a<o.length;a++)o[a]=Li(o[a]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Li(t[r]/255)*255):t[r]=Li(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Oh=0,dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?o.push(gs(n[a].image)):o.push(gs(n[a]))}else o=gs(n);r.url=o}return t||(e.images[this.uuid]=r),r}};function gs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bh=0,_s=new O,vt=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,r=Ri,n=Ri,o=$t,a=wi,s=Bt,c=Ot,l=i.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Bi(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_s).x}get height(){return this.source.getSize(_s).y}get depth(){return this.source.getSize(_s).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cs)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case jn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case jn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=cs;vt.DEFAULT_ANISOTROPY=1;var it=class i{constructor(e=0,t=0,r=0,n=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,n){return this.x=e,this.y=t,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*n+a[12]*o,this.y=a[1]*t+a[5]*r+a[9]*n+a[13]*o,this.z=a[2]*t+a[6]*r+a[10]*n+a[14]*o,this.w=a[3]*t+a[7]*r+a[11]*n+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,n,o,c=e.elements,l=c[0],u=c[4],d=c[8],g=c[1],_=c[5],h=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-g)<.01&&Math.abs(d-x)<.01&&Math.abs(h-m)<.01){if(Math.abs(u+g)<.1&&Math.abs(d+x)<.1&&Math.abs(h+m)<.1&&Math.abs(l+_+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,E=(_+1)/2,C=(f+1)/2,R=(u+g)/4,L=(d+x)/4,D=(h+m)/4;return y>E&&y>C?y<.01?(r=0,n=.707106781,o=.707106781):(r=Math.sqrt(y),n=R/r,o=L/r):E>C?E<.01?(r=.707106781,n=0,o=.707106781):(n=Math.sqrt(E),r=R/n,o=D/n):C<.01?(r=.707106781,n=.707106781,o=0):(o=Math.sqrt(C),r=L/o,n=D/o),this.set(r,n,o,t),this}let A=Math.sqrt((m-h)*(m-h)+(d-x)*(d-x)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(m-h)/A,this.y=(d-x)/A,this.z=(g-u)/A,this.w=Math.acos((l+_+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var _a=class extends ti{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let n={width:e,height:t,depth:r.depth},o=new vt(n);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=r,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ii=class extends _a{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}};var dn=class extends vt{constructor(e=null,t=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends vt{constructor(e=null,t=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let o=r.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(o,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),va.copy(r.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let n=e.children;for(let o=0,a=n.length;o<a;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),Sa.subVectors(this.max,yo),hn.subVectors(e.a,yo),pn.subVectors(e.b,yo),mn.subVectors(e.c,yo),hr.subVectors(pn,hn),pr.subVectors(mn,pn),Lr.subVectors(hn,mn);let t=[0,-hr.z,hr.y,0,-pr.z,pr.y,0,-Lr.z,Lr.y,hr.z,0,-hr.x,pr.z,0,-pr.x,Lr.z,0,-Lr.x,-hr.y,hr.x,0,-pr.y,pr.x,0,-Lr.y,Lr.x,0];return!xs(t,hn,pn,mn,Sa)||(t=[1,0,0,0,1,0,0,0,1],!xs(t,hn,pn,mn,Sa))?!1:(Ma.crossVectors(hr,pr),t=[Ma.x,Ma.y,Ma.z],xs(t,hn,pn,mn,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new O,new O,new O,new O,new O,new O,new O,new O],Ui=new O,va=new vi,hn=new O,pn=new O,mn=new O,hr=new O,pr=new O,Lr=new O,yo=new O,Sa=new O,Ma=new O,Ur=new O;function xs(i,e,t,r,n){for(let o=0,a=i.length-3;o<=a;o+=3){Ur.fromArray(i,o);let s=n.x*Math.abs(Ur.x)+n.y*Math.abs(Ur.y)+n.z*Math.abs(Ur.z),c=e.dot(Ur),l=t.dot(Ur),u=r.dot(Ur);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>s)return!1}return!0}var Gh=new vi,Ao=new O,vs=new O,Xt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Gh.setFromPoints(e).getCenter(r);let n=0;for(let o=0,a=e.length;o<a;o++)n=Math.max(n,r.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(Ao,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(vs)),this.expandByPoint(Ao.copy(e.center).sub(vs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var Qi=new O,Ss=new O,Ea=new O,mr=new O,Ms=new O,Ta=new O,Es=new O,ba=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){Ss.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),mr.copy(this.origin).sub(Ss);let o=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),s=mr.dot(this.direction),c=-mr.dot(Ea),l=mr.lengthSq(),u=Math.abs(1-a*a),d,g,_,h;if(u>0)if(d=a*c-s,g=a*s-c,h=o*u,d>=0)if(g>=-h)if(g<=h){let x=1/u;d*=x,g*=x,_=d*(d+a*g+2*s)+g*(a*d+g+2*c)+l}else g=o,d=Math.max(0,-(a*g+s)),_=-d*d+g*(g+2*c)+l;else g=-o,d=Math.max(0,-(a*g+s)),_=-d*d+g*(g+2*c)+l;else g<=-h?(d=Math.max(0,-(-a*o+s)),g=d>0?-o:Math.min(Math.max(-o,-c),o),_=-d*d+g*(g+2*c)+l):g<=h?(d=0,g=Math.min(Math.max(-o,-c),o),_=g*(g+2*c)+l):(d=Math.max(0,-(a*o+s)),g=d>0?o:Math.min(Math.max(-o,-c),o),_=-d*d+g*(g+2*c)+l);else g=a>0?-o:o,d=Math.max(0,-(a*g+s)),_=-d*d+g*(g+2*c)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ss).addScaledVector(Ea,g),_}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);let r=Qi.dot(this.direction),n=Qi.dot(Qi)-r*r,o=e.radius*e.radius;if(n>o)return null;let a=Math.sqrt(o-n),s=r-a,c=r+a;return c<0?null:s<0?this.at(c,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,o,a,s,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,g=this.origin;return l>=0?(r=(e.min.x-g.x)*l,n=(e.max.x-g.x)*l):(r=(e.max.x-g.x)*l,n=(e.min.x-g.x)*l),u>=0?(o=(e.min.y-g.y)*u,a=(e.max.y-g.y)*u):(o=(e.max.y-g.y)*u,a=(e.min.y-g.y)*u),r>a||o>n||((o>r||isNaN(r))&&(r=o),(a<n||isNaN(n))&&(n=a),d>=0?(s=(e.min.z-g.z)*d,c=(e.max.z-g.z)*d):(s=(e.max.z-g.z)*d,c=(e.min.z-g.z)*d),r>c||s>n)||((s>r||r!==r)&&(r=s),(c<n||n!==n)&&(n=c),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,r,n,o){Ms.subVectors(t,e),Ta.subVectors(r,e),Es.crossVectors(Ms,Ta);let a=this.direction.dot(Es),s;if(a>0){if(n)return null;s=1}else if(a<0)s=-1,a=-a;else return null;mr.subVectors(this.origin,e);let c=s*this.direction.dot(Ta.crossVectors(mr,Ta));if(c<0)return null;let l=s*this.direction.dot(Ms.cross(mr));if(l<0||c+l>a)return null;let u=-s*mr.dot(Es);return u<0?null:this.at(u/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var pc=new Ye,mc=new jr,qt=class i{constructor(e=0,t=0,r=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,n=this._order){return this._x=e,this._y=t,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let n=e.elements,o=n[0],a=n[4],s=n[8],c=n[1],l=n[5],u=n[9],d=n[2],g=n[6],_=n[10];switch(t){case"XYZ":this._y=Math.asin(gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,_),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(gt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,_));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pc,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mc.setFromEuler(this),this.setFromQuaternion(mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var gn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Hh=0,gc=new O,_n=new jr,er=new Ye,ya=new O,Ro=new O,Vh=new O,zh=new jr,_c=new O(1,0,0),xc=new O(0,1,0),vc=new O(0,0,1),Sc={type:"added"},kh={type:"removed"},xn={type:"childadded",child:null},Ts={type:"childremoved",child:null},st=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new qt,r=new jr,n=new O(1,1,1);function o(){r.setFromEuler(t,!1)}function a(){t.setFromQuaternion(r,void 0,!1)}t._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ie}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.multiply(_n),this}rotateOnWorldAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.premultiply(_n),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(xc,e)}rotateZ(e){return this.rotateOnAxis(vc,e)}translateOnAxis(e,t){return gc.copy(e).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(xc,e)}translateZ(e){return this.translateOnAxis(vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ya.copy(e):ya.set(e,t,r);let n=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Ro,ya,this.up):er.lookAt(ya,Ro,this.up),this.quaternion.setFromRotationMatrix(er),n&&(er.extractRotation(n.matrixWorld),_n.setFromRotationMatrix(er),this.quaternion.premultiply(_n.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),xn.child=e,this.dispatchEvent(xn),xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),xn.child=e,this.dispatchEvent(xn),xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,Vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,zh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,l=this.material.length;c<l;c++)s.push(o(e.materials,this.material[c]));n.material=s}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];n.animations.push(o(e.animations,c))}}if(t){let s=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),g=a(e.skeletons),_=a(e.animations),h=a(e.nodes);s.length>0&&(r.geometries=s),c.length>0&&(r.materials=c),l.length>0&&(r.textures=l),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),g.length>0&&(r.skeletons=g),_.length>0&&(r.animations=_),h.length>0&&(r.nodes=h)}return r.object=n,r;function a(s){let c=[];for(let l in s){let u=s[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let n=e.children[r];this.add(n.clone())}return this}};st.DEFAULT_UP=new O(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new O,tr=new O,bs=new O,ir=new O,vn=new O,Sn=new O,Mc=new O,ys=new O,As=new O,Rs=new O,ws=new it,Cs=new it,Ps=new it,gr=class i{constructor(e=new O,t=new O,r=new O){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,n){n.subVectors(r,t),Ii.subVectors(e,t),n.cross(Ii);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,r,n,o){Ii.subVectors(n,t),tr.subVectors(r,t),bs.subVectors(e,t);let a=Ii.dot(Ii),s=Ii.dot(tr),c=Ii.dot(bs),l=tr.dot(tr),u=tr.dot(bs),d=a*l-s*s;if(d===0)return o.set(0,0,0),null;let g=1/d,_=(l*c-s*u)*g,h=(a*u-s*c)*g;return o.set(1-_-h,h,_)}static containsPoint(e,t,r,n){return this.getBarycoord(e,t,r,n,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,r,n,o,a,s,c){return this.getBarycoord(e,t,r,n,ir)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ir.x),c.addScaledVector(a,ir.y),c.addScaledVector(s,ir.z),c)}static getInterpolatedAttribute(e,t,r,n,o,a){return ws.setScalar(0),Cs.setScalar(0),Ps.setScalar(0),ws.fromBufferAttribute(e,t),Cs.fromBufferAttribute(e,r),Ps.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ws,o.x),a.addScaledVector(Cs,o.y),a.addScaledVector(Ps,o.z),a}static isFrontFacing(e,t,r,n){return Ii.subVectors(r,t),tr.subVectors(e,t),Ii.cross(tr).dot(n)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,n){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,r,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),Ii.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,n,o){return i.getInterpolation(e,this.a,this.b,this.c,t,r,n,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,n=this.b,o=this.c,a,s;vn.subVectors(n,r),Sn.subVectors(o,r),ys.subVectors(e,r);let c=vn.dot(ys),l=Sn.dot(ys);if(c<=0&&l<=0)return t.copy(r);As.subVectors(e,n);let u=vn.dot(As),d=Sn.dot(As);if(u>=0&&d<=u)return t.copy(n);let g=c*d-u*l;if(g<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(r).addScaledVector(vn,a);Rs.subVectors(e,o);let _=vn.dot(Rs),h=Sn.dot(Rs);if(h>=0&&_<=h)return t.copy(o);let x=_*l-c*h;if(x<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(r).addScaledVector(Sn,s);let m=u*h-_*d;if(m<=0&&d-u>=0&&_-h>=0)return Mc.subVectors(o,n),s=(d-u)/(d-u+(_-h)),t.copy(n).addScaledVector(Mc,s);let f=1/(m+x+g);return a=x*f,s=g*f,t.copy(r).addScaledVector(vn,a).addScaledVector(Sn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Ds(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=qe.workingColorSpace){return this.r=e,this.g=t,this.b=r,qe.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=qe.workingColorSpace){if(e=hl(e,1),t=gt(t,0,1),r=gt(r,0,1),t===0)this.r=this.g=this.b=r;else{let o=r<=.5?r*(1+t):r+t-r*t,a=2*r-o;this.r=Ds(a,o,e+1/3),this.g=Ds(a,o,e),this.b=Ds(a,o,e-1/3)}return qe.colorSpaceToWorking(this,n),this}setStyle(e,t=xt){function r(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let r=Ec[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return qe.workingToColorSpace(Yt.copy(this),e),Math.round(gt(Yt.r*255,0,255))*65536+Math.round(gt(Yt.g*255,0,255))*256+Math.round(gt(Yt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Yt.copy(this),t);let r=Yt.r,n=Yt.g,o=Yt.b,a=Math.max(r,n,o),s=Math.min(r,n,o),c,l,u=(s+a)/2;if(s===a)c=0,l=0;else{let d=a-s;switch(l=u<=.5?d/(a+s):d/(2-a-s),a){case r:c=(n-o)/d+(n<o?6:0);break;case n:c=(o-r)/d+2;break;case o:c=(r-n)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=xt){qe.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,r=Yt.g,n=Yt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,t,r){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(Aa);let r=ko(_r.h,Aa.h,t),n=ko(_r.s,Aa.s,t),o=ko(_r.l,Aa.l,t);return this.setHSL(r,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*r+o[6]*n,this.g=o[1]*t+o[4]*r+o[7]*n,this.b=o[2]*t+o[5]*r+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Ee;Ee.NAMES=Ec;var Wh=0,Si=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Xi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xn,this.blendDst=qn,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(r.blending=this.blending),this.side!==si&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Xn&&(r.blendSrc=this.blendSrc),this.blendDst!==qn&&(r.blendDst=this.blendDst),this.blendEquation!==qi&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fs&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(o){let a=[];for(let s in o){let c=o[s];delete c.metadata,a.push(c)}return a}if(t){let o=n(e.textures),a=n(e.images);o.length>0&&(r.textures=o),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=new Array(n);for(let o=0;o!==n;++o)r[o]=t[o].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rr=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new O,Ra=new He,Xh=0,St=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=us,this.updateRanges=[],this.gpuType=Ht,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Yr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Jt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),r=Jt(r,this.array),n=Jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,o){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),r=Jt(r,this.array),n=Jt(n,this.array),o=Jt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==us&&(e.usage=this.usage),e}};var Mn=class extends St{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var En=class extends St{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Mi=class extends St{constructor(e,t,r){super(new Float32Array(e),t,r)}};var qh=0,Ei=new Ye,Ls=new st,Tn=new O,ci=new vi,wo=new vi,Gt=new O,zt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ma(e)?En:Mn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let o=new Ie().getNormalMatrix(e);r.applyNormalMatrix(o),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,r){return Ei.makeTranslation(e,t,r),this.applyMatrix4(Ei),this}scale(e,t,r){return Ei.makeScale(e,t,r),this.applyMatrix4(Ei),this}lookAt(e){return Ls.lookAt(e),Ls.updateMatrix(),this.applyMatrix4(Ls.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let n=0,o=e.length;n<o;n++){let a=e[n];r.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mi(r,3))}else{let r=Math.min(e.length,t.count);for(let n=0;n<r;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,n=t.length;r<n;r++){let o=t[r];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let r=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];wo.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(ci.min,wo.min),ci.expandByPoint(Gt),Gt.addVectors(ci.max,wo.max),ci.expandByPoint(Gt)):(ci.expandByPoint(wo.min),ci.expandByPoint(wo.max))}ci.getCenter(r);let n=0;for(let o=0,a=e.count;o<a;o++)Gt.fromBufferAttribute(e,o),n=Math.max(n,r.distanceToSquared(Gt));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],c=this.morphTargetsRelative;for(let l=0,u=s.count;l<u;l++)Gt.fromBufferAttribute(s,l),c&&(Tn.fromBufferAttribute(e,l),Gt.add(Tn)),n=Math.max(n,r.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,n=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*r.count),4));let a=this.getAttribute("tangent"),s=[],c=[];for(let D=0;D<r.count;D++)s[D]=new O,c[D]=new O;let l=new O,u=new O,d=new O,g=new He,_=new He,h=new He,x=new O,m=new O;function f(D,S,p){l.fromBufferAttribute(r,D),u.fromBufferAttribute(r,S),d.fromBufferAttribute(r,p),g.fromBufferAttribute(o,D),_.fromBufferAttribute(o,S),h.fromBufferAttribute(o,p),u.sub(l),d.sub(l),_.sub(g),h.sub(g);let T=1/(_.x*h.y-h.x*_.y);isFinite(T)&&(x.copy(u).multiplyScalar(h.y).addScaledVector(d,-_.y).multiplyScalar(T),m.copy(d).multiplyScalar(_.x).addScaledVector(u,-h.x).multiplyScalar(T),s[D].add(x),s[S].add(x),s[p].add(x),c[D].add(m),c[S].add(m),c[p].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,S=A.length;D<S;++D){let p=A[D],T=p.start,P=p.count;for(let N=T,V=T+P;N<V;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let y=new O,E=new O,C=new O,R=new O;function L(D){C.fromBufferAttribute(n,D),R.copy(C);let S=s[D];y.copy(S),y.sub(C.multiplyScalar(C.dot(S))).normalize(),E.crossVectors(R,S);let T=E.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,T)}for(let D=0,S=A.length;D<S;++D){let p=A[D],T=p.start,P=p.count;for(let N=T,V=T+P;N<V;N+=3)L(e.getX(N+0)),L(e.getX(N+1)),L(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,_=r.count;g<_;g++)r.setXYZ(g,0,0,0);let n=new O,o=new O,a=new O,s=new O,c=new O,l=new O,u=new O,d=new O;if(e)for(let g=0,_=e.count;g<_;g+=3){let h=e.getX(g+0),x=e.getX(g+1),m=e.getX(g+2);n.fromBufferAttribute(t,h),o.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,o),d.subVectors(n,o),u.cross(d),s.fromBufferAttribute(r,h),c.fromBufferAttribute(r,x),l.fromBufferAttribute(r,m),s.add(u),c.add(u),l.add(u),r.setXYZ(h,s.x,s.y,s.z),r.setXYZ(x,c.x,c.y,c.z),r.setXYZ(m,l.x,l.y,l.z)}else for(let g=0,_=t.count;g<_;g+=3)n.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),a.fromBufferAttribute(t,g+2),u.subVectors(a,o),d.subVectors(n,o),u.cross(d),r.setXYZ(g+0,u.x,u.y,u.z),r.setXYZ(g+1,u.x,u.y,u.z),r.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(s,c){let l=s.array,u=s.itemSize,d=s.normalized,g=new l.constructor(c.length*u),_=0,h=0;for(let x=0,m=c.length;x<m;x++){s.isInterleavedBufferAttribute?_=c[x]*s.data.stride+s.offset:_=c[x]*u;for(let f=0;f<u;f++)g[h++]=l[_++]}return new St(g,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,r=this.index.array,n=this.attributes;for(let s in n){let c=n[s],l=e(c,r);t.setAttribute(s,l)}let o=this.morphAttributes;for(let s in o){let c=[],l=o[s];for(let u=0,d=l.length;u<d;u++){let g=l[u],_=e(g,r);c.push(_)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,c=a.length;s<c;s++){let l=a[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let c in r){let l=r[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,g=l.length;d<g;d++){let _=l[d];u.push(_.toJSON(e.data))}u.length>0&&(n[c]=u,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let n=e.attributes;for(let l in n){let u=n[l];this.setAttribute(l,u.clone(t))}let o=e.morphAttributes;for(let l in o){let u=[],d=o[l];for(let g=0,_=d.length;g<_;g++)u.push(d[g].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tc=new Ye,Ir=new ba,wa=new Xt,bc=new O,Ca=new O,Pa=new O,Da=new O,Us=new O,La=new O,yc=new O,Ua=new O,ht=class extends st{constructor(e=new zt,t=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){let s=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,o=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(o&&s){La.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=s[c],d=o[c];u!==0&&(Us.fromBufferAttribute(d,e),a?La.addScaledVector(Us,u):La.addScaledVector(Us.sub(t),u))}t.add(La)}return t}raycast(e,t){let r=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),wa.copy(r.boundingSphere),wa.applyMatrix4(o),Ir.copy(e.ray).recast(e.near),!(wa.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(wa,bc)===null||Ir.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Tc.copy(o).invert(),Ir.copy(e.ray).applyMatrix4(Tc),!(r.boundingBox!==null&&Ir.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,r){let n,o=this.geometry,a=this.material,s=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,g=o.groups,_=o.drawRange;if(s!==null)if(Array.isArray(a))for(let h=0,x=g.length;h<x;h++){let m=g[h],f=a[m.materialIndex],A=Math.max(m.start,_.start),y=Math.min(s.count,Math.min(m.start+m.count,_.start+_.count));for(let E=A,C=y;E<C;E+=3){let R=s.getX(E),L=s.getX(E+1),D=s.getX(E+2);n=Ia(this,f,e,r,l,u,d,R,L,D),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let h=Math.max(0,_.start),x=Math.min(s.count,_.start+_.count);for(let m=h,f=x;m<f;m+=3){let A=s.getX(m),y=s.getX(m+1),E=s.getX(m+2);n=Ia(this,a,e,r,l,u,d,A,y,E),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let h=0,x=g.length;h<x;h++){let m=g[h],f=a[m.materialIndex],A=Math.max(m.start,_.start),y=Math.min(c.count,Math.min(m.start+m.count,_.start+_.count));for(let E=A,C=y;E<C;E+=3){let R=E,L=E+1,D=E+2;n=Ia(this,f,e,r,l,u,d,R,L,D),n&&(n.faceIndex=Math.floor(E/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let h=Math.max(0,_.start),x=Math.min(c.count,_.start+_.count);for(let m=h,f=x;m<f;m+=3){let A=m,y=m+1,E=m+2;n=Ia(this,a,e,r,l,u,d,A,y,E),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function Yh(i,e,t,r,n,o,a,s){let c;if(e.side===_t?c=r.intersectTriangle(a,o,n,!0,s):c=r.intersectTriangle(n,o,a,e.side===si,s),c===null)return null;Ua.copy(s),Ua.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ua);return l<t.near||l>t.far?null:{distance:l,point:Ua.clone(),object:i}}function Ia(i,e,t,r,n,o,a,s,c,l){i.getVertexPosition(s,Ca),i.getVertexPosition(c,Pa),i.getVertexPosition(l,Da);let u=Yh(i,e,t,r,Ca,Pa,Da,yc);if(u){let d=new O;gr.getBarycoord(yc,Ca,Pa,Da,d),n&&(u.uv=gr.getInterpolatedAttribute(n,s,c,l,d,new He)),o&&(u.uv1=gr.getInterpolatedAttribute(o,s,c,l,d,new He)),a&&(u.normal=gr.getInterpolatedAttribute(a,s,c,l,d,new O),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let g={a:s,b:c,c:l,normal:new O,materialIndex:0};gr.getNormal(Ca,Pa,Da,g.normal),u.face=g,u.barycoord=d}return u}var xr=class i extends zt{constructor(e=1,t=1,r=1,n=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:n,heightSegments:o,depthSegments:a};let s=this;n=Math.floor(n),o=Math.floor(o),a=Math.floor(a);let c=[],l=[],u=[],d=[],g=0,_=0;h("z","y","x",-1,-1,r,t,e,a,o,0),h("z","y","x",1,-1,r,t,-e,a,o,1),h("x","z","y",1,1,e,r,t,n,a,2),h("x","z","y",1,-1,e,r,-t,n,a,3),h("x","y","z",1,-1,e,t,r,n,o,4),h("x","y","z",-1,-1,e,t,-r,n,o,5),this.setIndex(c),this.setAttribute("position",new Mi(l,3)),this.setAttribute("normal",new Mi(u,3)),this.setAttribute("uv",new Mi(d,2));function h(x,m,f,A,y,E,C,R,L,D,S){let p=E/L,T=C/D,P=E/2,N=C/2,V=R/2,k=L+1,Y=D+1,Z=0,B=0,Q=new O;for(let se=0;se<Y;se++){let be=se*T-N;for(let H=0;H<k;H++){let de=H*p-P;Q[x]=de*A,Q[m]=be*y,Q[f]=V,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[f]=R>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(H/L),d.push(1-se/D),Z+=1}}for(let se=0;se<D;se++)for(let be=0;be<L;be++){let H=g+be+k*se,de=g+be+k*(se+1),oe=g+(be+1)+k*(se+1),ge=g+(be+1)+k*se;c.push(H,de,ge),c.push(de,oe,ge),B+=6}s.addGroup(_,B,S),_+=B,g+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(i){let e={};for(let t in i){e[t]={};for(let r in i[t]){let n=i[t][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=n.clone():Array.isArray(n)?e[t][r]=n.slice():e[t][r]=n}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let r=nr(i[t]);for(let n in r)e[n]=r[n]}return e}function Ac(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fa(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Rc={clone:nr,merge:jt};var wc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Cc=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var Qt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wc,this.fragmentShader=Cc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=Ac(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}};var bn=class extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var vr=new O,Pc=new He,Dc=new He,Lt=class extends bn{constructor(e=50,t=1,r=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wn*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,Pc,Dc),t.subVectors(Dc,Pc)}setViewOffset(e,t,r,n,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,r=2*t,n=this.aspect*r,o=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*n/c,t-=a.offsetY*r/l,n*=a.width/c,r*=a.height/l}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yn=-90,An=1,Na=class extends st{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Lt(yn,An,e,t);n.layers=this.layers,this.add(n);let o=new Lt(yn,An,e,t);o.layers=this.layers,this.add(o);let a=new Lt(yn,An,e,t);a.layers=this.layers,this.add(a);let s=new Lt(yn,An,e,t);s.layers=this.layers,this.add(s);let c=new Lt(yn,An,e,t);c.layers=this.layers,this.add(c);let l=new Lt(yn,An,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,n,o,a,s,c]=t;for(let l of t)this.remove(l);if(e===Vi)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ca)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,s,c,l,u]=this.children,d=e.getRenderTarget(),g=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let x=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,n),e.render(t,o),e.setRenderTarget(r,1,n),e.render(t,a),e.setRenderTarget(r,2,n),e.render(t,s),e.setRenderTarget(r,3,n),e.render(t,c),e.setRenderTarget(r,4,n),e.render(t,l),r.texture.generateMipmaps=x,e.setRenderTarget(r,5,n),e.render(t,u),e.setRenderTarget(d,g,_),e.xr.enabled=h,r.texture.needsPMREMUpdate=!0}};var Rn=class extends vt{constructor(e=[],t=Ai,r,n,o,a,s,c,l,u){super(e,t,r,n,o,a,s,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Oa=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},n=[r,r,r,r,r,r];this.texture=new Rn(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new xr(5,5,5),o=new Qt({name:"CubemapFromEquirect",uniforms:nr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:_t,blending:mi});o.uniforms.tEquirect.value=t;let a=new ht(n,o),s=t.minFilter;return t.minFilter===wi&&(t.minFilter=$t),new Na(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,n=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,n);e.setRenderTarget(o)}};var Kt=class extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}};var jh={type:"move"},wn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let n=null,o=null,a=null,s=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,r),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],g=u.position.distanceTo(d.position),_=.02,h=.005;l.inputState.pinching&&g>_+h?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&g<=_-h&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,r),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(n=t.getPose(e.targetRaySpace,r),n===null&&o!==null&&(n=o),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(jh)))}return s!==null&&(s.visible=n!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Kt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}};var Co=class i{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ee(e),this.near=t,this.far=r}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}};var Po=class extends st{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ba=class extends vt{constructor(e=null,t=1,r=1,n,o,a,s,c,l=Ut,u=Ut,d,g){super(null,a,s,c,l,u,n,o,d,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends St{constructor(e,t,r,n=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Cn=new Ye,Lc=new Ye,Ga=[],Uc=new vi,Kh=new Ye,Do=new ht,Lo=new Xt,Fr=class extends ht{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<r;n++)this.setMatrixAt(n,Kh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Cn),Uc.copy(e.boundingBox).applyMatrix4(Cn),this.boundingBox.union(Uc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Cn),Lo.copy(e.boundingSphere).applyMatrix4(Cn),this.boundingSphere.union(Lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=r.length+1,a=e*o+1;for(let s=0;s<r.length;s++)r[s]=n[a+s]}raycast(e,t){let r=this.matrixWorld,n=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(r),e.ray.intersectsSphere(Lo)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,Cn),Lc.multiplyMatrices(r,Cn),Do.matrixWorld=Lc,Do.raycast(e,Ga);for(let a=0,s=Ga.length;a<s;a++){let c=Ga[a];c.instanceId=o,c.object=this,t.push(c)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,n=r.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(n*this.count),n,this.count,$r,Ht));let o=this.morphTexture.source.data.data,a=0;for(let l=0;l<r.length;l++)a+=r[l];let s=this.geometry.morphTargetsRelative?1:1-a,c=n*e;o[c]=s,o.set(r,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Is=new O,Zh=new O,Jh=new Ie,Fi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=Is.subVectors(r,t).cross(Zh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Is),n=this.normal.dot(r);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/n;return o<0||o>1?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Jh.getNormalMatrix(e),n=this.coplanarPoint(Is).applyMatrix4(e),o=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var Nr=new Xt,$h=new He(.5,.5),Ha=new O,fi=class{constructor(e=new Fi,t=new Fi,r=new Fi,n=new Fi,o=new Fi,a=new Fi){this.planes=[e,t,r,n,o,a]}set(e,t,r,n,o,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(n),s[4].copy(o),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Vi,r=!1){let n=this.planes,o=e.elements,a=o[0],s=o[1],c=o[2],l=o[3],u=o[4],d=o[5],g=o[6],_=o[7],h=o[8],x=o[9],m=o[10],f=o[11],A=o[12],y=o[13],E=o[14],C=o[15];if(n[0].setComponents(l-a,_-u,f-h,C-A).normalize(),n[1].setComponents(l+a,_+u,f+h,C+A).normalize(),n[2].setComponents(l+s,_+d,f+x,C+y).normalize(),n[3].setComponents(l-s,_-d,f-x,C-y).normalize(),r)n[4].setComponents(c,g,m,E).normalize(),n[5].setComponents(l-c,_-g,f-m,C-E).normalize();else if(n[4].setComponents(l-c,_-g,f-m,C-E).normalize(),t===Vi)n[5].setComponents(l+c,_+g,f+m,C+E).normalize();else if(t===ca)n[5].setComponents(c,g,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=$h.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,r=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let n=t[r];if(Ha.x=n.normal.x>0?e.max.x:e.min.x,Ha.y=n.normal.y>0?e.max.y:e.min.y,Ha.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Or=class extends vt{constructor(e,t,r,n,o,a,s,c,l){super(e,t,r,n,o,a,s,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pn=class extends vt{constructor(e,t,r=li,n,o,a,s=Ut,c=Ut,l,u=Ki,d=1){if(u!==Ki&&u!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:d};super(g,n,o,a,s,c,u,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Dn=class extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ln=class i extends zt{constructor(e=1,t=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:n};let o=e/2,a=t/2,s=Math.floor(r),c=Math.floor(n),l=s+1,u=c+1,d=e/s,g=t/c,_=[],h=[],x=[],m=[];for(let f=0;f<u;f++){let A=f*g-a;for(let y=0;y<l;y++){let E=y*d-o;h.push(E,-A,0),x.push(0,0,1),m.push(y/s),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<s;A++){let y=A+l*f,E=A+l*(f+1),C=A+1+l*(f+1),R=A+1+l*f;_.push(y,E,R),_.push(E,C,R)}this.setIndex(_),this.setAttribute("position",new Mi(h,3)),this.setAttribute("normal",new Mi(x,3)),this.setAttribute("uv",new Mi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Uo=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Va=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var za=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Un=class extends st{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Io=class extends Un{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};var Fs=new Ye,Ic=new O,Fc=new O,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Ot,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Ic.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ic),Fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fc),t.updateMatrixWorld(),Fs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fs,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Fs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var In=class extends bn{constructor(e=-1,t=1,r=1,n=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=n,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,n,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=r-e,a=r+e,s=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,s-=u*this.view.offsetY,c=s-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Wa=class extends ka{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Fo=class extends Un{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new Wa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};function Ns(i,e,t,r){let n=Qh(r);switch(t){case na:return i*e;case $r:return i*e/n.components*n.byteLength;case Qr:return i*e/n.components*n.byteLength;case aa:return i*e*2/n.components*n.byteLength;case en:return i*e*2/n.components*n.byteLength;case oa:return i*e*3/n.components*n.byteLength;case Bt:return i*e*4/n.components*n.byteLength;case tn:return i*e*4/n.components*n.byteLength;case rn:case nn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case on:case an:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jn:case Qn:return Math.max(i,16)*Math.max(e,8)/4;case Zn:case $n:return Math.max(i,8)*Math.max(e,8)/2;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xo:case vo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mo:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qh(i){switch(i){case Ot:case ea:return{byteLength:1,components:1};case Yi:case ta:case Hi:return{byteLength:2,components:1};case Zr:case Jr:return{byteLength:2,components:4};case li:case Kr:case Ht:return{byteLength:4,components:1};case ia:case ra:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qa(){let i=null,e=!1,t=null,r=null;function n(o,a){t(o,a),r=i.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(n),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Nc(i){let e=new WeakMap;function t(s,c){let l=s.array,u=s.usage,d=l.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,l,u),s.onUploadCallback();let _;if(l instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)_=i.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)_=i.SHORT;else if(l instanceof Uint32Array)_=i.UNSIGNED_INT;else if(l instanceof Int32Array)_=i.INT;else if(l instanceof Int8Array)_=i.BYTE;else if(l instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:_,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:d}}function r(s,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,s),d.length===0)i.bufferSubData(l,0,u);else{d.sort((_,h)=>_.start-h.start);let g=0;for(let _=1;_<d.length;_++){let h=d[g],x=d[_];x.start<=h.start+h.count+1?h.count=Math.max(h.count,x.start+x.count-h.start):(++g,d[g]=x)}d.length=g+1;for(let _=0,h=d.length;_<h;_++){let x=d[_];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let c=e.get(s);c&&(i.deleteBuffer(c.buffer),e.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let l=e.get(s);if(l===void 0)e.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(l.buffer,s,c),l.version=s.version}}return{get:n,remove:o,update:a}}var Oc=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Bc=`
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
`;var Gc=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Hc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Vc=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var zc=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var kc=`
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
`;var Wc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var Xc=`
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
`;var qc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Yc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var jc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var Kc=`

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

`;var Zc=`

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

`;var Jc=`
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
`;var $c=`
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
`;var Qc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var ef=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var tf=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var rf=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var nf=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var of=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var af=`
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
`;var sf=`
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
`;var lf=`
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
`;var cf=`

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
`;var ff=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var uf=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var df=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var hf=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var pf=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var mf=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var gf=`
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
`;var _f=`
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
`;var xf=`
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
`;var vf=`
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
`;var Sf=`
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
`;var Mf=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var Ef=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Tf=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var bf=`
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
`;var yf=`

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
`;var Af=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Rf=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var wf=`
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
`;var Cf=`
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
`;var Pf=`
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
`;var Df=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Lf=`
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
`;var Uf=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var If=`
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
`;var Ff=`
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
`;var Nf=`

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
`;var Of=`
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
`;var Bf=`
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
`;var Gf=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Hf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Vf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var zf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var kf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var Wf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var Xf=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var qf=`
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
`;var Yf=`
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
`;var jf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var Kf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Zf=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var Jf=`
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
`;var $f=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Qf=`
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
`;var eu=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var tu=`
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

`;var iu=`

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
`;var ru=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var nu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var ou=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var au=`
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
`;var su=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var lu=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var cu=`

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
`;var fu=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var uu=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var du=`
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
`;var hu=`
#ifdef PREMULTIPLIED_ALPHA

	// Get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var pu=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var mu=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var gu=`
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
`;var _u=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var xu=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var vu=`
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
`;var Su=`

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
`;var Mu=`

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


`;var Eu=`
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
`;var Tu=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var bu=`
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
`;var yu=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var Au=`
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
`;var Ru=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var wu=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Cu=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Pu=`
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
`;var Du=`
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
`;var Lu=`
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
`;var Uu=`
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
`;var Iu=`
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
`;var Fu=`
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
`;var Nu=`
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
`;var Ou=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Bu=`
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
`;var Gu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Hu=`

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
`;var Vu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,zu=`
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
`;var ku=`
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
`,Wu=`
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
`;var Xu=`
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
`,qu=`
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
`;var Yu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,ju=`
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
`;var Ku=`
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
`,Zu=`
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
`;var Ju=`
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
`,$u=`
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
`;var Qu=`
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
`,ed=`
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
`;var td=`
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
`,id=`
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
`;var rd=`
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
`,nd=`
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
`;var od=`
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
`,ad=`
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
`;var sd=`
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
`,ld=`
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
`;var cd=`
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
`,fd=`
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
`;var ud=`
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
`,dd=`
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
`;var hd=`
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
`,pd=`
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
`;var md=`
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
`,gd=`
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
`;var Ge={alphahash_fragment:Oc,alphahash_pars_fragment:Bc,alphamap_fragment:Gc,alphamap_pars_fragment:Hc,alphatest_fragment:Vc,alphatest_pars_fragment:zc,aomap_fragment:kc,aomap_pars_fragment:Wc,batching_pars_vertex:Xc,batching_vertex:qc,begin_vertex:Yc,beginnormal_vertex:jc,bsdfs:Kc,iridescence_fragment:Zc,bumpmap_pars_fragment:Jc,clipping_planes_fragment:$c,clipping_planes_pars_fragment:Qc,clipping_planes_pars_vertex:ef,clipping_planes_vertex:tf,color_fragment:rf,color_pars_fragment:nf,color_pars_vertex:of,color_vertex:af,common:sf,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:ff,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:hf,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:_f,envmap_pars_fragment:xf,envmap_pars_vertex:vf,envmap_physical_pars_fragment:Pf,envmap_vertex:Sf,fog_vertex:Mf,fog_pars_vertex:Ef,fog_fragment:Tf,fog_pars_fragment:bf,gradientmap_pars_fragment:yf,lightmap_pars_fragment:Af,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:wf,lights_pars_begin:Cf,lights_toon_fragment:Df,lights_toon_pars_fragment:Lf,lights_phong_fragment:Uf,lights_phong_pars_fragment:If,lights_physical_fragment:Ff,lights_physical_pars_fragment:Nf,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:Gf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:kf,map_fragment:Wf,map_pars_fragment:Xf,map_particle_fragment:qf,map_particle_pars_fragment:Yf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Zf,morphcolor_vertex:Jf,morphnormal_vertex:$f,morphtarget_pars_vertex:Qf,morphtarget_vertex:eu,normal_fragment_begin:tu,normal_fragment_maps:iu,normal_pars_fragment:ru,normal_pars_vertex:nu,normal_vertex:ou,normalmap_pars_fragment:au,clearcoat_normal_fragment_begin:su,clearcoat_normal_fragment_maps:lu,clearcoat_pars_fragment:cu,iridescence_pars_fragment:fu,opaque_fragment:uu,packing:du,premultiplied_alpha_fragment:hu,project_vertex:pu,dithering_fragment:mu,dithering_pars_fragment:gu,roughnessmap_fragment:_u,roughnessmap_pars_fragment:xu,shadowmap_pars_fragment:vu,shadowmap_pars_vertex:Su,shadowmap_vertex:Mu,shadowmask_pars_fragment:Eu,skinbase_vertex:Tu,skinning_pars_vertex:bu,skinning_vertex:yu,skinnormal_vertex:Au,specularmap_fragment:Ru,specularmap_pars_fragment:wu,tonemapping_fragment:Cu,tonemapping_pars_fragment:Pu,transmission_fragment:Du,transmission_pars_fragment:Lu,uv_pars_fragment:Uu,uv_pars_vertex:Iu,uv_vertex:Fu,worldpos_vertex:Nu,background_vert:Ou,background_frag:Bu,backgroundCube_vert:Gu,backgroundCube_frag:Hu,cube_vert:Vu,cube_frag:zu,depth_vert:ku,depth_frag:Wu,distanceRGBA_vert:Xu,distanceRGBA_frag:qu,equirect_vert:Yu,equirect_frag:ju,linedashed_vert:Ku,linedashed_frag:Zu,meshbasic_vert:Ju,meshbasic_frag:$u,meshlambert_vert:Qu,meshlambert_frag:ed,meshmatcap_vert:td,meshmatcap_frag:id,meshnormal_vert:rd,meshnormal_frag:nd,meshphong_vert:od,meshphong_frag:ad,meshphysical_vert:sd,meshphysical_frag:ld,meshtoon_vert:cd,meshtoon_frag:fd,points_vert:ud,points_frag:dd,shadow_vert:hd,shadow_frag:pd,sprite_vert:md,sprite_frag:gd};var ue={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}};var Ti={basic:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:jt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:jt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:jt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:jt([ue.points,ue.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:jt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:jt([ue.common,ue.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:jt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:jt([ue.sprite,ue.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:jt([ue.common,ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:jt([ue.lights,ue.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Ti.physical={uniforms:jt([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Ya={r:0,b:0,g:0},Br=new qt,_p=new Ye;function _d(i,e,t,r,n,o,a){let s=new Ee(0),c=o===!0?0:1,l,u,d=null,g=0,_=null;function h(y){let E=y.isScene===!0?y.background:null;return E&&E.isTexture&&(E=(y.backgroundBlurriness>0?t:e).get(E)),E}function x(y){let E=!1,C=h(y);C===null?f(s,c):C&&C.isColor&&(f(C,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?r.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,E){let C=h(E);C&&(C.isCubeTexture||C.mapping===ar)?(u===void 0&&(u=new ht(new xr(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:nr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:_t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),Br.copy(E.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_p.makeRotationFromEuler(Br)),u.material.toneMapped=qe.getTransfer(C.colorSpace)!==Ze,(d!==C||g!==C.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,d=C,g=C.version,_=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new ht(new Ln(2,2),new Qt({name:"BackgroundMaterial",uniforms:nr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=qe.getTransfer(C.colorSpace)!==Ze,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||g!==C.version||_!==i.toneMapping)&&(l.material.needsUpdate=!0,d=C,g=C.version,_=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,E){y.getRGB(Ya,Fa(i)),r.buffers.color.setClear(Ya.r,Ya.g,Ya.b,E,a)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,E=1){s.set(y),c=E,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(s,c)},render:x,addToRenderList:m,dispose:A}}function xd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},n=g(null),o=n,a=!1;function s(p,T,P,N,V){let k=!1,Y=d(N,P,T);o!==Y&&(o=Y,l(o.object)),k=_(p,N,P,V),k&&h(p,N,P,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,E(p,T,P,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(p){return i.bindVertexArray(p)}function u(p){return i.deleteVertexArray(p)}function d(p,T,P){let N=P.wireframe===!0,V=r[p.id];V===void 0&&(V={},r[p.id]=V);let k=V[T.id];k===void 0&&(k={},V[T.id]=k);let Y=k[N];return Y===void 0&&(Y=g(c()),k[N]=Y),Y}function g(p){let T=[],P=[],N=[];for(let V=0;V<t;V++)T[V]=0,P[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:N,object:p,attributes:{},index:null}}function _(p,T,P,N){let V=o.attributes,k=T.attributes,Y=0,Z=P.getAttributes();for(let B in Z)if(Z[B].location>=0){let se=V[B],be=k[B];if(be===void 0&&(B==="instanceMatrix"&&p.instanceMatrix&&(be=p.instanceMatrix),B==="instanceColor"&&p.instanceColor&&(be=p.instanceColor)),se===void 0||se.attribute!==be||be&&se.data!==be.data)return!0;Y++}return o.attributesNum!==Y||o.index!==N}function h(p,T,P,N){let V={},k=T.attributes,Y=0,Z=P.getAttributes();for(let B in Z)if(Z[B].location>=0){let se=k[B];se===void 0&&(B==="instanceMatrix"&&p.instanceMatrix&&(se=p.instanceMatrix),B==="instanceColor"&&p.instanceColor&&(se=p.instanceColor));let be={};be.attribute=se,se&&se.data&&(be.data=se.data),V[B]=be,Y++}o.attributes=V,o.attributesNum=Y,o.index=N}function x(){let p=o.newAttributes;for(let T=0,P=p.length;T<P;T++)p[T]=0}function m(p){f(p,0)}function f(p,T){let P=o.newAttributes,N=o.enabledAttributes,V=o.attributeDivisors;P[p]=1,N[p]===0&&(i.enableVertexAttribArray(p),N[p]=1),V[p]!==T&&(i.vertexAttribDivisor(p,T),V[p]=T)}function A(){let p=o.newAttributes,T=o.enabledAttributes;for(let P=0,N=T.length;P<N;P++)T[P]!==p[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function y(p,T,P,N,V,k,Y){Y===!0?i.vertexAttribIPointer(p,T,P,V,k):i.vertexAttribPointer(p,T,P,N,V,k)}function E(p,T,P,N){x();let V=N.attributes,k=P.getAttributes(),Y=T.defaultAttributeValues;for(let Z in k){let B=k[Z];if(B.location>=0){let Q=V[Z];if(Q===void 0&&(Z==="instanceMatrix"&&p.instanceMatrix&&(Q=p.instanceMatrix),Z==="instanceColor"&&p.instanceColor&&(Q=p.instanceColor)),Q!==void 0){let se=Q.normalized,be=Q.itemSize,H=e.get(Q);if(H===void 0)continue;let de=H.buffer,oe=H.type,ge=H.bytesPerElement,W=oe===i.INT||oe===i.UNSIGNED_INT||Q.gpuType===Kr;if(Q.isInterleavedBufferAttribute){let X=Q.data,he=X.stride,ce=Q.offset;if(X.isInstancedInterleavedBuffer){for(let fe=0;fe<B.locationSize;fe++)f(B.location+fe,X.meshPerAttribute);p.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe);i.bindBuffer(i.ARRAY_BUFFER,de);for(let fe=0;fe<B.locationSize;fe++)y(B.location+fe,be/B.locationSize,oe,se,he*ge,(ce+be/B.locationSize*fe)*ge,W)}else{if(Q.isInstancedBufferAttribute){for(let X=0;X<B.locationSize;X++)f(B.location+X,Q.meshPerAttribute);p.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let X=0;X<B.locationSize;X++)m(B.location+X);i.bindBuffer(i.ARRAY_BUFFER,de);for(let X=0;X<B.locationSize;X++)y(B.location+X,be/B.locationSize,oe,se,be*ge,be/B.locationSize*X*ge,W)}}else if(Y!==void 0){let se=Y[Z];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(B.location,se);break;case 3:i.vertexAttrib3fv(B.location,se);break;case 4:i.vertexAttrib4fv(B.location,se);break;default:i.vertexAttrib1fv(B.location,se)}}}}A()}function C(){D();for(let p in r){let T=r[p];for(let P in T){let N=T[P];for(let V in N)u(N[V].object),delete N[V];delete T[P]}delete r[p]}}function R(p){if(r[p.id]===void 0)return;let T=r[p.id];for(let P in T){let N=T[P];for(let V in N)u(N[V].object),delete N[V];delete T[P]}delete r[p.id]}function L(p){for(let T in r){let P=r[T];if(P[p.id]===void 0)continue;let N=P[p.id];for(let V in N)u(N[V].object),delete N[V];delete P[p.id]}}function D(){S(),a=!0,o!==n&&(o=n,l(o.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:D,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function vd(i,e,t){let r;function n(l){r=l}function o(l,u){i.drawArrays(r,l,u),t.update(u,r,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(r,l,u,d),t.update(u,r,d))}function s(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,u,0,d);let _=0;for(let h=0;h<d;h++)_+=u[h];t.update(_,r,1)}function c(l,u,d,g){if(d===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let h=0;h<l.length;h++)a(l[h],u[h],g[h]);else{_.multiDrawArraysInstancedWEBGL(r,l,0,u,0,g,0,d);let h=0;for(let x=0;x<d;x++)h+=u[x]*g[x];t.update(h,r,1)}}this.setMode=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Sd(i,e,t,r){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(L){return!(L!==Bt&&r.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(L){let D=L===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ot&&r.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ht&&!D)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=h>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:y,maxFragmentUniforms:E,vertexTextures:C,maxSamples:R}}function Md(i){let e=this,t=null,r=0,n=!1,o=!1,a=new Fi,s=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let _=d.length!==0||g||r!==0||n;return n=g,r=d.length,_},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,g){t=u(d,g,0)},this.setState=function(d,g,_){let h=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!n||h===null||h.length===0||o&&!m)o?u(null):l();else{let A=o?0:r,y=A*4,E=f.clippingState||null;c.value=E,E=u(h,g,y,_);for(let C=0;C!==y;++C)E[C]=t[C];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function u(d,g,_,h){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,h!==!0||m===null){let f=_+x*4,A=g.matrixWorldInverse;s.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,E=_;y!==x;++y,E+=4)a.copy(d[y]).applyMatrix4(A,s),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ed(i){let e=new WeakMap;function t(a,s){return s===Rr?a.mapping=Ai:s===Yn&&(a.mapping=Gi),a}function r(a){if(a&&a.isTexture){let s=a.mapping;if(s===Rr||s===Yn)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Oa(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",n),t(l.texture,a.mapping)}else return null}}return a}function n(a){let s=a.target;s.removeEventListener("dispose",n);let c=e.get(s);c!==void 0&&(e.delete(s),c.dispose())}function o(){e=new WeakMap}return{get:r,dispose:o}}var Nn=4,Td=[.125,.215,.35,.446,.526,.582],Hr=20,Bs=new In,bd=new Ee,Gs=null,Hs=0,Vs=0,zs=!1,Gr=(1+Math.sqrt(5))/2,Fn=1/Gr,yd=[new O(-Gr,Fn,0),new O(Gr,Fn,0),new O(-Fn,0,Gr),new O(Fn,0,Gr),new O(0,Gr,-Fn),new O(0,Gr,Fn),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],xp=new O,No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,n=100,o={}){let{size:a=256,position:s=xp}=o;Gs=this._renderer.getRenderTarget(),Hs=this._renderer.getActiveCubeFace(),Vs=this._renderer.getActiveMipmapLevel(),zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,n,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gs,Hs,Vs),this._renderer.xr.enabled=zs,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gs=this._renderer.getRenderTarget(),Hs=this._renderer.getActiveCubeFace(),Vs=this._renderer.getActiveMipmapLevel(),zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Hi,format:Bt,colorSpace:Ci,depthBuffer:!1},n=Ad(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,r);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vp(o)),this._blurMaterial=Sp(o,e,t)}return n}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Bs)}_sceneToCubeUV(e,t,r,n,o){let c=new Lt(90,1,t,r),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,g=d.autoClear,_=d.toneMapping;d.getClearColor(bd),d.toneMapping=gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null));let x=new rr({name:"PMREM.Background",side:_t,depthWrite:!1,depthTest:!1}),m=new ht(new xr,x),f=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,f=!0):(x.color.copy(bd),f=!0);for(let y=0;y<6;y++){let E=y%3;E===0?(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+u[y],o.y,o.z)):E===1?(c.up.set(0,0,l[y]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+u[y],o.z)):(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+u[y]));let C=this._cubeSize;ja(n,E*C,y>2?C:0,C,C),d.setRenderTarget(n),f&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=_,d.autoClear=g,e.background=A}_textureToCubeUV(e,t){let r=this._renderer,n=e.mapping===Ai||e.mapping===Gi;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());let o=n?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;let c=this._cubeSize;ja(t,0,0,3*c,2*c),r.setRenderTarget(t),r.render(a,Bs)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let o=1;o<n;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=yd[(n-o-1)%yd.length];this._blur(e,o-1,o,a,s)}t.autoClear=r}_blur(e,t,r,n,o){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,n,"latitudinal",o),this._halfBlur(a,e,r,r,n,"longitudinal",o)}_halfBlur(e,t,r,n,o,a,s){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ht(this._lodPlanes[n],l),g=l.uniforms,_=this._sizeLods[r]-1,h=isFinite(o)?Math.PI/(2*_):2*Math.PI/(2*Hr-1),x=o/h,m=isFinite(o)?1+Math.floor(u*x):Hr;m>Hr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hr}`);let f=[],A=0;for(let L=0;L<Hr;++L){let D=L/x,S=Math.exp(-D*D/2);f.push(S),L===0?A+=S:L<m&&(A+=2*S)}for(let L=0;L<f.length;L++)f[L]=f[L]/A;g.envMap.value=e.texture,g.samples.value=m,g.weights.value=f,g.latitudinal.value=a==="latitudinal",s&&(g.poleAxis.value=s);let{_lodMax:y}=this;g.dTheta.value=h,g.mipInt.value=y-r;let E=this._sizeLods[n],C=3*E*(n>y-Nn?n-y+Nn:0),R=4*(this._cubeSize-E);ja(t,C,R,3*E,2*E),c.setRenderTarget(t),c.render(d,Bs)}};function vp(i){let e=[],t=[],r=[],n=i,o=i-Nn+1+Td.length;for(let a=0;a<o;a++){let s=Math.pow(2,n);t.push(s);let c=1/s;a>i-Nn?c=Td[a-i+Nn-1]:a===0&&(c=0),r.push(c);let l=1/(s-2),u=-l,d=1+l,g=[u,u,d,u,d,d,u,u,d,d,u,d],_=6,h=6,x=3,m=2,f=1,A=new Float32Array(x*h*_),y=new Float32Array(m*h*_),E=new Float32Array(f*h*_);for(let R=0;R<_;R++){let L=R%3*2/3-1,D=R>2?0:-1,S=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];A.set(S,x*h*R),y.set(g,m*h*R);let p=[R,R,R,R,R,R];E.set(p,f*h*R)}let C=new zt;C.setAttribute("position",new St(A,x)),C.setAttribute("uv",new St(y,m)),C.setAttribute("faceIndex",new St(E,f)),e.push(C),n>Nn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Ad(i,e,t){let r=new ii(i,e,t);return r.texture.mapping=ar,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ja(i,e,t,r,n){i.viewport.set(e,t,r,n),i.scissor.set(e,t,r,n)}function Sp(i,e,t){let r=new Float32Array(Hr),n=new O(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ks(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Rd(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ks(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function wd(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ks(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ks(){return`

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
	`}function Cd(i){let e=new WeakMap,t=null;function r(s){if(s&&s.isTexture){let c=s.mapping,l=c===Rr||c===Yn,u=c===Ai||c===Gi;if(l||u){let d=e.get(s),g=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==g)return t===null&&(t=new No(i)),d=l?t.fromEquirectangular(s,d):t.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),d.texture;if(d!==void 0)return d.texture;{let _=s.image;return l&&_&&_.height>0||u&&_&&n(_)?(t===null&&(t=new No(i)),d=l?t.fromEquirectangular(s):t.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),s.addEventListener("dispose",o),d.texture):null}}}return s}function n(s){let c=0,l=6;for(let u=0;u<l;u++)s[u]!==void 0&&c++;return c===l}function o(s){let c=s.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:a}}function Pd(i){let e={};function t(r){if(e[r]!==void 0)return e[r];let n;switch(r){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(r)}return e[r]=n,n}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let n=t(r);return n===null&&ur("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function Dd(i,e,t,r){let n={},o=new WeakMap;function a(d){let g=d.target;g.index!==null&&e.remove(g.index);for(let h in g.attributes)e.remove(g.attributes[h]);g.removeEventListener("dispose",a),delete n[g.id];let _=o.get(g);_&&(e.remove(_),o.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function s(d,g){return n[g.id]===!0||(g.addEventListener("dispose",a),n[g.id]=!0,t.memory.geometries++),g}function c(d){let g=d.attributes;for(let _ in g)e.update(g[_],i.ARRAY_BUFFER)}function l(d){let g=[],_=d.index,h=d.attributes.position,x=0;if(_!==null){let A=_.array;x=_.version;for(let y=0,E=A.length;y<E;y+=3){let C=A[y+0],R=A[y+1],L=A[y+2];g.push(C,R,R,L,L,C)}}else if(h!==void 0){let A=h.array;x=h.version;for(let y=0,E=A.length/3-1;y<E;y+=3){let C=y+0,R=y+1,L=y+2;g.push(C,R,R,L,L,C)}}else return;let m=new(ma(g)?En:Mn)(g,1);m.version=x;let f=o.get(d);f&&e.remove(f),o.set(d,m)}function u(d){let g=o.get(d);if(g){let _=d.index;_!==null&&g.version<_.version&&l(d)}else l(d);return o.get(d)}return{get:s,update:c,getWireframeAttribute:u}}function Ld(i,e,t){let r;function n(g){r=g}let o,a;function s(g){o=g.type,a=g.bytesPerElement}function c(g,_){i.drawElements(r,_,o,g*a),t.update(_,r,1)}function l(g,_,h){h!==0&&(i.drawElementsInstanced(r,_,o,g*a,h),t.update(_,r,h))}function u(g,_,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,o,g,0,h);let m=0;for(let f=0;f<h;f++)m+=_[f];t.update(m,r,1)}function d(g,_,h,x){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<g.length;f++)l(g[f]/a,_[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(r,_,0,o,g,0,x,0,h);let f=0;for(let A=0;A<h;A++)f+=_[A]*x[A];t.update(f,r,1)}}this.setMode=n,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Ud(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,a,s){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=s*(o/3);break;case i.LINES:t.lines+=s*(o/2);break;case i.LINE_STRIP:t.lines+=s*(o-1);break;case i.LINE_LOOP:t.lines+=s*o;break;case i.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:r}}function Id(i,e,t){let r=new WeakMap,n=new it;function o(a,s,c){let l=a.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u!==void 0?u.length:0,g=r.get(s);if(g===void 0||g.count!==d){let S=function(){L.dispose(),r.delete(s),s.removeEventListener("dispose",S)};g!==void 0&&g.texture.dispose();let _=s.morphAttributes.position!==void 0,h=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],A=s.morphAttributes.color||[],y=0;_===!0&&(y=1),h===!0&&(y=2),x===!0&&(y=3);let E=s.attributes.position.count*y,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*C*4*d),L=new dn(R,E,C,d);L.type=Ht,L.needsUpdate=!0;let D=y*4;for(let p=0;p<d;p++){let T=m[p],P=f[p],N=A[p],V=E*C*4*p;for(let k=0;k<T.count;k++){let Y=k*D;_===!0&&(n.fromBufferAttribute(T,k),R[V+Y+0]=n.x,R[V+Y+1]=n.y,R[V+Y+2]=n.z,R[V+Y+3]=0),h===!0&&(n.fromBufferAttribute(P,k),R[V+Y+4]=n.x,R[V+Y+5]=n.y,R[V+Y+6]=n.z,R[V+Y+7]=0),x===!0&&(n.fromBufferAttribute(N,k),R[V+Y+8]=n.x,R[V+Y+9]=n.y,R[V+Y+10]=n.z,R[V+Y+11]=N.itemSize===4?n.w:1)}}g={count:d,texture:L,size:new He(E,C)},r.set(s,g),s.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let x=0;x<l.length;x++)_+=l[x];let h=s.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",h),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function Fd(i,e,t,r){let n=new WeakMap;function o(c){let l=r.render.frame,u=c.geometry,d=e.get(c,u);if(n.get(d)!==l&&(e.update(d),n.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),n.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;n.get(g)!==l&&(g.update(),n.set(g,l))}return d}function a(){n=new WeakMap}function s(c){let l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}var kd=new vt,Nd=new Pn(1,1),Wd=new dn,Xd=new xa,qd=new Rn,Od=[],Bd=[],Gd=new Float32Array(16),Hd=new Float32Array(9),Vd=new Float32Array(4);function On(i,e,t){let r=i[0];if(r<=0||r>0)return i;let n=e*t,o=Od[n];if(o===void 0&&(o=new Float32Array(n),Od[n]=o),e!==0){r.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,i[a].toArray(o,s)}return o}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Ka(i,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function Mp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function Tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function bp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function yp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(It(t,r))return;Vd.set(r),i.uniformMatrix2fv(this.addr,!1,Vd),Ft(t,r)}}function Ap(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(It(t,r))return;Hd.set(r),i.uniformMatrix3fv(this.addr,!1,Hd),Ft(t,r)}}function Rp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(It(t,r))return;Gd.set(r),i.uniformMatrix4fv(this.addr,!1,Gd),Ft(t,r)}}function wp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function Lp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function Ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Np(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let o;this.type===i.SAMPLER_2D_SHADOW?(Nd.compareFunction=la,o=Nd):o=kd,t.setTexture2D(e||o,n)}function Op(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture3D(e||Xd,n)}function Bp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTextureCube(e||qd,n)}function Gp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture2DArray(e||Wd,n)}function Hp(i){switch(i){case 5126:return Mp;case 35664:return Ep;case 35665:return Tp;case 35666:return bp;case 35674:return yp;case 35675:return Ap;case 35676:return Rp;case 5124:case 35670:return wp;case 35667:case 35671:return Cp;case 35668:case 35672:return Pp;case 35669:case 35673:return Dp;case 5125:return Lp;case 36294:return Up;case 36295:return Ip;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Bp;case 36289:case 36303:case 36311:case 36292:return Gp}}function Vp(i,e){i.uniform1fv(this.addr,e)}function zp(i,e){let t=On(e,this.size,2);i.uniform2fv(this.addr,t)}function kp(i,e){let t=On(e,this.size,3);i.uniform3fv(this.addr,t)}function Wp(i,e){let t=On(e,this.size,4);i.uniform4fv(this.addr,t)}function Xp(i,e){let t=On(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qp(i,e){let t=On(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yp(i,e){let t=On(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jp(i,e){i.uniform1iv(this.addr,e)}function Kp(i,e){i.uniform2iv(this.addr,e)}function Zp(i,e){i.uniform3iv(this.addr,e)}function Jp(i,e){i.uniform4iv(this.addr,e)}function $p(i,e){i.uniform1uiv(this.addr,e)}function Qp(i,e){i.uniform2uiv(this.addr,e)}function em(i,e){i.uniform3uiv(this.addr,e)}function tm(i,e){i.uniform4uiv(this.addr,e)}function im(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);It(r,o)||(i.uniform1iv(this.addr,o),Ft(r,o));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||kd,o[a])}function rm(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);It(r,o)||(i.uniform1iv(this.addr,o),Ft(r,o));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Xd,o[a])}function nm(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);It(r,o)||(i.uniform1iv(this.addr,o),Ft(r,o));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||qd,o[a])}function om(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);It(r,o)||(i.uniform1iv(this.addr,o),Ft(r,o));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Wd,o[a])}function am(i){switch(i){case 5126:return Vp;case 35664:return zp;case 35665:return kp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return jp;case 35667:case 35671:return Kp;case 35668:case 35672:return Zp;case 35669:case 35673:return Jp;case 5125:return $p;case 36294:return Qp;case 36295:return em;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return om}}var Xs=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Hp(t.type)}},qs=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=am(t.type)}},Ys=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let n=this.seq;for(let o=0,a=n.length;o!==a;++o){let s=n[o];s.setValue(e,t[s.id],r)}}},Ws=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function sm(i,e,t){let r=i.name,n=r.length;for(Ws.lastIndex=0;;){let o=Ws.exec(r),a=Ws.lastIndex,s=o[1],c=o[2]==="]",l=o[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===n){zd(t,l===void 0?new Xs(s,i,e):new qs(s,i,e));break}else{let d=t.map[s];d===void 0&&(d=new Ys(s),zd(t,d)),t=d}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let o=e.getActiveUniform(t,n),a=e.getUniformLocation(t,o.name);sm(o,a,this)}}setValue(e,t,r,n){let o=this.map[t];o!==void 0&&o.setValue(e,r,n)}setOptional(e,t,r){let n=t[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,t,r,n){for(let o=0,a=t.length;o!==a;++o){let s=t[o],c=r[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,n)}}static seqWithValue(e,t){let r=[];for(let n=0,o=e.length;n!==o;++n){let a=e[n];a.id in t&&r.push(a)}return r}};function js(i,e,t){let r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}var lm=37297,cm=0;function fm(i,e){let t=i.split(`
`),r=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=n;a<o;a++){let s=a+1;r.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var Yd=new Ie;function um(i){qe._getMatrix(Yd,qe.workingColorSpace,i);let e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Cr:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jd(i,e,t){let r=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(r&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+fm(i.getShaderSource(e),s)}else return o}function dm(i,e){let t=um(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hm(i,e){let t;switch(e){case Ol:t="Linear";break;case Bl:t="Reinhard";break;case Gl:t="Cineon";break;case Hl:t="ACESFilmic";break;case zl:t="AgX";break;case kl:t="Neutral";break;case Vl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new O;function pm(){qe.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function gm(i){let e=[];for(let t in i){let r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function _m(i,e){let t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let o=i.getActiveAttrib(e,n),a=o.name,s=1;o.type===i.FLOAT_MAT2&&(s=2),o.type===i.FLOAT_MAT3&&(s=3),o.type===i.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:s}}return t}function Oo(i){return i!==""}function Kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ks(i){return i.replace(xm,Sm)}var vm=new Map;function Sm(i,e){let t=Ge[e];if(t===void 0){let r=vm.get(e);if(r!==void 0)t=Ge[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Ks(t)}var Mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(i){return i.replace(Mm,Em)}function Em(i,e,t,r){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function $d(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Tm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function bm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ai:case Gi:e="ENVMAP_TYPE_CUBE";break;case ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ym(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gi:e="ENVMAP_MODE_REFRACTION";break}return e}function Am(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $o:e="ENVMAP_BLENDING_MULTIPLY";break;case Fl:e="ENVMAP_BLENDING_MIX";break;case Nl:e="ENVMAP_BLENDING_ADD";break}return e}function Rm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Qd(i,e,t,r){let n=i.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,c=Tm(t),l=bm(t),u=ym(t),d=Am(t),g=Rm(t),_=mm(t),h=gm(o),x=n.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Oo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Oo).join(`
`),f.length>0&&(f+=`
`)):(m=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),f=[$d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==gi?hm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,dm("linearToOutputTexel",t.outputColorSpace),pm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),a=Ks(a),a=Kd(a,t),a=Zd(a,t),s=Ks(s),s=Kd(s,t),s=Zd(s,t),a=Jd(a),s=Jd(s),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ds?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ds?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=A+m+a,E=A+f+s,C=js(n,n.VERTEX_SHADER,y),R=js(n,n.FRAGMENT_SHADER,E);n.attachShader(x,C),n.attachShader(x,R),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function L(T){if(i.debug.checkShaderErrors){let P=n.getProgramInfoLog(x)||"",N=n.getShaderInfoLog(C)||"",V=n.getShaderInfoLog(R)||"",k=P.trim(),Y=N.trim(),Z=V.trim(),B=!0,Q=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,x,C,R);else{let se=jd(n,C,"vertex"),be=jd(n,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+se+`
`+be)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(Y===""||Z==="")&&(Q=!1);Q&&(T.diagnostics={runnable:B,programLog:k,vertexShader:{log:Y,prefix:m},fragmentShader:{log:Z,prefix:f}})}n.deleteShader(C),n.deleteShader(R),D=new Mr(n,x),S=_m(n,x)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let p=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=n.getProgramParameter(x,lm)),p},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=R,this}var wm=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,n=this._getShaderStage(t),o=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new Zs(e),t.set(e,r)),r}},Zs=class{constructor(e){this.id=wm++,this.code=e,this.usedTimes=0}};function eh(i,e,t,r,n,o,a){let s=new gn,c=new Ja,l=new Set,u=[],d=n.logarithmicDepthBuffer,g=n.vertexTextures,_=n.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,p,T,P,N){let V=P.fog,k=N.geometry,Y=S.isMeshStandardMaterial?P.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),B=Z&&Z.mapping===ar?Z.image.height:null,Q=h[S.type];S.precision!==null&&(_=n.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));let se=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,be=se!==void 0?se.length:0,H=0;k.morphAttributes.position!==void 0&&(H=1),k.morphAttributes.normal!==void 0&&(H=2),k.morphAttributes.color!==void 0&&(H=3);let de,oe,ge,W;if(Q){let et=Ti[Q];de=et.vertexShader,oe=et.fragmentShader}else de=S.vertexShader,oe=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),W=c.getFragmentShaderID(S);let X=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),ce=N.isInstancedMesh===!0,fe=N.isBatchedMesh===!0,ke=!!S.map,ut=!!S.matcap,w=!!Z,$e=!!S.aoMap,Fe=!!S.lightMap,Le=!!S.bumpMap,ve=!!S.normalMap,Je=!!S.displacementMap,Se=!!S.emissiveMap,Xe=!!S.metalnessMap,Nt=!!S.roughnessMap,Rt=S.anisotropy>0,b=S.clearcoat>0,v=S.dispersion>0,G=S.iridescence>0,K=S.sheen>0,ee=S.transmission>0,j=Rt&&!!S.anisotropyMap,Ce=b&&!!S.clearcoatMap,ae=b&&!!S.clearcoatNormalMap,Ae=b&&!!S.clearcoatRoughnessMap,Re=G&&!!S.iridescenceMap,re=G&&!!S.iridescenceThicknessMap,_e=K&&!!S.sheenColorMap,Oe=K&&!!S.sheenRoughnessMap,we=!!S.specularMap,pe=!!S.specularColorMap,We=!!S.specularIntensityMap,U=ee&&!!S.transmissionMap,ne=ee&&!!S.thicknessMap,le=!!S.gradientMap,Me=!!S.alphaMap,te=S.alphaTest>0,$=!!S.alphaHash,ye=!!S.extensions,ze=gi;S.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ze=i.toneMapping);let lt={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:de,fragmentShader:oe,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:fe,batchingColor:fe&&N._colorsTexture!==null,instancing:ce,instancingColor:ce&&N.instanceColor!==null,instancingMorph:ce&&N.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ci,alphaToCoverage:!!S.alphaToCoverage,map:ke,matcap:ut,envMap:w,envMapMode:w&&Z.mapping,envMapCubeUVHeight:B,aoMap:$e,lightMap:Fe,bumpMap:Le,normalMap:ve,displacementMap:g&&Je,emissiveMap:Se,normalMapObjectSpace:ve&&S.normalMapType===Yl,normalMapTangentSpace:ve&&S.normalMapType===sa,metalnessMap:Xe,roughnessMap:Nt,anisotropy:Rt,anisotropyMap:j,clearcoat:b,clearcoatMap:Ce,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ae,dispersion:v,iridescence:G,iridescenceMap:Re,iridescenceThicknessMap:re,sheen:K,sheenColorMap:_e,sheenRoughnessMap:Oe,specularMap:we,specularColorMap:pe,specularIntensityMap:We,transmission:ee,transmissionMap:U,thicknessMap:ne,gradientMap:le,opaque:S.transparent===!1&&S.blending===Xi&&S.alphaToCoverage===!1,alphaMap:Me,alphaTest:te,alphaHash:$,combine:S.combine,mapUv:ke&&x(S.map.channel),aoMapUv:$e&&x(S.aoMap.channel),lightMapUv:Fe&&x(S.lightMap.channel),bumpMapUv:Le&&x(S.bumpMap.channel),normalMapUv:ve&&x(S.normalMap.channel),displacementMapUv:Je&&x(S.displacementMap.channel),emissiveMapUv:Se&&x(S.emissiveMap.channel),metalnessMapUv:Xe&&x(S.metalnessMap.channel),roughnessMapUv:Nt&&x(S.roughnessMap.channel),anisotropyMapUv:j&&x(S.anisotropyMap.channel),clearcoatMapUv:Ce&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(S.sheenRoughnessMap.channel),specularMapUv:we&&x(S.specularMap.channel),specularColorMapUv:pe&&x(S.specularColorMap.channel),specularIntensityMapUv:We&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ne&&x(S.thicknessMap.channel),alphaMapUv:Me&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||Rt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(ke||Me),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:H,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:ke&&S.map.isVideoTexture===!0&&qe.getTransfer(S.map.colorSpace)===Ze,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&qe.getTransfer(S.emissiveMap.colorSpace)===Ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Wt,flipSided:S.side===_t,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ye&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&S.extensions.multiDraw===!0||fe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function f(S){let p=[];if(S.shaderID?p.push(S.shaderID):(p.push(S.customVertexShaderID),p.push(S.customFragmentShaderID)),S.defines!==void 0)for(let T in S.defines)p.push(T),p.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(A(p,S),y(p,S),p.push(i.outputColorSpace)),p.push(S.customProgramCacheKey),p.join()}function A(S,p){S.push(p.precision),S.push(p.outputColorSpace),S.push(p.envMapMode),S.push(p.envMapCubeUVHeight),S.push(p.mapUv),S.push(p.alphaMapUv),S.push(p.lightMapUv),S.push(p.aoMapUv),S.push(p.bumpMapUv),S.push(p.normalMapUv),S.push(p.displacementMapUv),S.push(p.emissiveMapUv),S.push(p.metalnessMapUv),S.push(p.roughnessMapUv),S.push(p.anisotropyMapUv),S.push(p.clearcoatMapUv),S.push(p.clearcoatNormalMapUv),S.push(p.clearcoatRoughnessMapUv),S.push(p.iridescenceMapUv),S.push(p.iridescenceThicknessMapUv),S.push(p.sheenColorMapUv),S.push(p.sheenRoughnessMapUv),S.push(p.specularMapUv),S.push(p.specularColorMapUv),S.push(p.specularIntensityMapUv),S.push(p.transmissionMapUv),S.push(p.thicknessMapUv),S.push(p.combine),S.push(p.fogExp2),S.push(p.sizeAttenuation),S.push(p.morphTargetsCount),S.push(p.morphAttributeCount),S.push(p.numDirLights),S.push(p.numPointLights),S.push(p.numSpotLights),S.push(p.numSpotLightMaps),S.push(p.numHemiLights),S.push(p.numRectAreaLights),S.push(p.numDirLightShadows),S.push(p.numPointLightShadows),S.push(p.numSpotLightShadows),S.push(p.numSpotLightShadowsWithMaps),S.push(p.numLightProbes),S.push(p.shadowMapType),S.push(p.toneMapping),S.push(p.numClippingPlanes),S.push(p.numClipIntersection),S.push(p.depthPacking)}function y(S,p){s.disableAll(),p.supportsVertexTextures&&s.enable(0),p.instancing&&s.enable(1),p.instancingColor&&s.enable(2),p.instancingMorph&&s.enable(3),p.matcap&&s.enable(4),p.envMap&&s.enable(5),p.normalMapObjectSpace&&s.enable(6),p.normalMapTangentSpace&&s.enable(7),p.clearcoat&&s.enable(8),p.iridescence&&s.enable(9),p.alphaTest&&s.enable(10),p.vertexColors&&s.enable(11),p.vertexAlphas&&s.enable(12),p.vertexUv1s&&s.enable(13),p.vertexUv2s&&s.enable(14),p.vertexUv3s&&s.enable(15),p.vertexTangents&&s.enable(16),p.anisotropy&&s.enable(17),p.alphaHash&&s.enable(18),p.batching&&s.enable(19),p.dispersion&&s.enable(20),p.batchingColor&&s.enable(21),p.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),p.fog&&s.enable(0),p.useFog&&s.enable(1),p.flatShading&&s.enable(2),p.logarithmicDepthBuffer&&s.enable(3),p.reversedDepthBuffer&&s.enable(4),p.skinning&&s.enable(5),p.morphTargets&&s.enable(6),p.morphNormals&&s.enable(7),p.morphColors&&s.enable(8),p.premultipliedAlpha&&s.enable(9),p.shadowMapEnabled&&s.enable(10),p.doubleSided&&s.enable(11),p.flipSided&&s.enable(12),p.useDepthPacking&&s.enable(13),p.dithering&&s.enable(14),p.transmission&&s.enable(15),p.sheen&&s.enable(16),p.opaque&&s.enable(17),p.pointsUvs&&s.enable(18),p.decodeVideoTexture&&s.enable(19),p.decodeVideoTextureEmissive&&s.enable(20),p.alphaToCoverage&&s.enable(21),S.push(s.mask)}function E(S){let p=h[S.type],T;if(p){let P=Ti[p];T=Rc.clone(P.uniforms)}else T=S.uniforms;return T}function C(S,p){let T;for(let P=0,N=u.length;P<N;P++){let V=u[P];if(V.cacheKey===p){T=V,++T.usedTimes;break}}return T===void 0&&(T=new Qd(i,p,S,o),u.push(T)),T}function R(S){if(--S.usedTimes===0){let p=u.indexOf(S);u[p]=u[u.length-1],u.pop(),S.destroy()}}function L(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:E,acquireProgram:C,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:D}}function th(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let s=i.get(a);return s===void 0&&(s={},i.set(a,s)),s}function r(a){i.delete(a)}function n(a,s,c){i.get(a)[s]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:r,update:n,dispose:o}}function Cm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ih(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rh(){let i=[],e=0,t=[],r=[],n=[];function o(){e=0,t.length=0,r.length=0,n.length=0}function a(d,g,_,h,x,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:g,material:_,groupOrder:h,renderOrder:d.renderOrder,z:x,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=g,f.material=_,f.groupOrder=h,f.renderOrder=d.renderOrder,f.z=x,f.group=m),e++,f}function s(d,g,_,h,x,m){let f=a(d,g,_,h,x,m);_.transmission>0?r.push(f):_.transparent===!0?n.push(f):t.push(f)}function c(d,g,_,h,x,m){let f=a(d,g,_,h,x,m);_.transmission>0?r.unshift(f):_.transparent===!0?n.unshift(f):t.unshift(f)}function l(d,g){t.length>1&&t.sort(d||Cm),r.length>1&&r.sort(g||ih),n.length>1&&n.sort(g||ih)}function u(){for(let d=e,g=i.length;d<g;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:n,init:o,push:s,unshift:c,finish:u,sort:l}}function nh(){let i=new WeakMap;function e(r,n){let o=i.get(r),a;return o===void 0?(a=new rh,i.set(r,[a])):n>=o.length?(a=new rh,o.push(a)):a=o[n],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ee};break;case"SpotLight":t={position:new O,direction:new O,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Dm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Lm=0;function Um(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function oh(i){let e=new Pm,t=Dm(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new O);let n=new O,o=new Ye,a=new Ye;function s(l){let u=0,d=0,g=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let _=0,h=0,x=0,m=0,f=0,A=0,y=0,E=0,C=0,R=0,L=0;l.sort(Um);for(let S=0,p=l.length;S<p;S++){let T=l[S],P=T.color,N=T.intensity,V=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=P.r*N,d+=P.g*N,g+=P.b*N;else if(T.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(T.sh.coefficients[Y],N);L++}else if(T.isDirectionalLight){let Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z=T.shadow,B=t.get(T);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,r.directionalShadow[_]=B,r.directionalShadowMap[_]=k,r.directionalShadowMatrix[_]=T.shadow.matrix,A++}r.directional[_]=Y,_++}else if(T.isSpotLight){let Y=e.get(T);Y.position.setFromMatrixPosition(T.matrixWorld),Y.color.copy(P).multiplyScalar(N),Y.distance=V,Y.coneCos=Math.cos(T.angle),Y.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),Y.decay=T.decay,r.spot[x]=Y;let Z=T.shadow;if(T.map&&(r.spotLightMap[C]=T.map,C++,Z.updateMatrices(T),T.castShadow&&R++),r.spotLightMatrix[x]=Z.matrix,T.castShadow){let B=t.get(T);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,r.spotShadow[x]=B,r.spotShadowMap[x]=k,E++}x++}else if(T.isRectAreaLight){let Y=e.get(T);Y.color.copy(P).multiplyScalar(N),Y.halfWidth.set(T.width*.5,0,0),Y.halfHeight.set(0,T.height*.5,0),r.rectArea[m]=Y,m++}else if(T.isPointLight){let Y=e.get(T);if(Y.color.copy(T.color).multiplyScalar(T.intensity),Y.distance=T.distance,Y.decay=T.decay,T.castShadow){let Z=T.shadow,B=t.get(T);B.shadowIntensity=Z.intensity,B.shadowBias=Z.bias,B.shadowNormalBias=Z.normalBias,B.shadowRadius=Z.radius,B.shadowMapSize=Z.mapSize,B.shadowCameraNear=Z.camera.near,B.shadowCameraFar=Z.camera.far,r.pointShadow[h]=B,r.pointShadowMap[h]=k,r.pointShadowMatrix[h]=T.shadow.matrix,y++}r.point[h]=Y,h++}else if(T.isHemisphereLight){let Y=e.get(T);Y.skyColor.copy(T.color).multiplyScalar(N),Y.groundColor.copy(T.groundColor).multiplyScalar(N),r.hemi[f]=Y,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ue.LTC_FLOAT_1,r.rectAreaLTC2=ue.LTC_FLOAT_2):(r.rectAreaLTC1=ue.LTC_HALF_1,r.rectAreaLTC2=ue.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=d,r.ambient[2]=g;let D=r.hash;(D.directionalLength!==_||D.pointLength!==h||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==A||D.numPointShadows!==y||D.numSpotShadows!==E||D.numSpotMaps!==C||D.numLightProbes!==L)&&(r.directional.length=_,r.spot.length=x,r.rectArea.length=m,r.point.length=h,r.hemi.length=f,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.pointShadow.length=y,r.pointShadowMap.length=y,r.spotShadow.length=E,r.spotShadowMap.length=E,r.directionalShadowMatrix.length=A,r.pointShadowMatrix.length=y,r.spotLightMatrix.length=E+C-R,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=L,D.directionalLength=_,D.pointLength=h,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=A,D.numPointShadows=y,D.numSpotShadows=E,D.numSpotMaps=C,D.numLightProbes=L,r.version=Lm++)}function c(l,u){let d=0,g=0,_=0,h=0,x=0,m=u.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let y=l[f];if(y.isDirectionalLight){let E=r.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),d++}else if(y.isSpotLight){let E=r.spot[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(m),_++}else if(y.isRectAreaLight){let E=r.rectArea[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),o.copy(y.matrixWorld),o.premultiply(m),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),h++}else if(y.isPointLight){let E=r.point[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let E=r.hemi[x];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),x++}}}return{setup:s,setupView:c,state:r}}function ah(i){let e=new oh(i),t=[],r=[];function n(u){l.camera=u,t.length=0,r.length=0}function o(u){t.push(u)}function a(u){r.push(u)}function s(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:s,setupLightsView:c,pushLight:o,pushShadow:a}}function sh(i){let e=new WeakMap;function t(n,o=0){let a=e.get(n),s;return a===void 0?(s=new ah(i),e.set(n,[s])):o>=a.length?(s=new ah(i),a.push(s)):s=a[o],s}function r(){e=new WeakMap}return{get:t,dispose:r}}var lh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,ch=`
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
`;function fh(i,e,t){let r=new fi,n=new He,o=new He,a=new it,s=new Va({depthPacking:ql}),c=new za,l={},u=t.maxTextureSize,d={[si]:_t,[_t]:si,[Wt]:Wt},g=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:lh,fragmentShader:ch}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let h=new zt;h.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(h,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let f=this.type;this.render=function(R,L,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),p=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(mi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=f!==yi&&this.type===yi,V=f===yi&&this.type!==yi;for(let k=0,Y=R.length;k<Y;k++){let Z=R[k],B=Z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let Q=B.getFrameExtents();if(n.multiply(Q),o.copy(B.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(o.x=Math.floor(u/Q.x),n.x=o.x*Q.x,B.mapSize.x=o.x),n.y>u&&(o.y=Math.floor(u/Q.y),n.y=o.y*Q.y,B.mapSize.y=o.y)),B.map===null||N===!0||V===!0){let be=this.type!==yi?{minFilter:Ut,magFilter:Ut}:{};B.map!==null&&B.map.dispose(),B.map=new ii(n.x,n.y,be),B.map.texture.name=Z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let se=B.getViewportCount();for(let be=0;be<se;be++){let H=B.getViewport(be);a.set(o.x*H.x,o.y*H.y,o.x*H.z,o.y*H.w),P.viewport(a),B.updateMatrices(Z,be),r=B.getFrustum(),E(L,D,B.camera,Z,this.type)}B.isPointLightShadow!==!0&&this.type===yi&&A(B,D),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,p,T)};function A(R,L){let D=e.update(x);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,_.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ii(n.x,n.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,D,g,x,null),_.uniforms.shadow_pass.value=R.mapPass.texture,_.uniforms.resolution.value=R.mapSize,_.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,D,_,x,null)}function y(R,L,D,S){let p=null,T=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)p=T;else if(p=D.isPointLight===!0?c:s,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let P=p.uuid,N=L.uuid,V=l[P];V===void 0&&(V={},l[P]=V);let k=V[N];k===void 0&&(k=p.clone(),V[N]=k,L.addEventListener("dispose",C)),p=k}if(p.visible=L.visible,p.wireframe=L.wireframe,S===yi?p.side=L.shadowSide!==null?L.shadowSide:L.side:p.side=L.shadowSide!==null?L.shadowSide:d[L.side],p.alphaMap=L.alphaMap,p.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,p.map=L.map,p.clipShadows=L.clipShadows,p.clippingPlanes=L.clippingPlanes,p.clipIntersection=L.clipIntersection,p.displacementMap=L.displacementMap,p.displacementScale=L.displacementScale,p.displacementBias=L.displacementBias,p.wireframeLinewidth=L.wireframeLinewidth,p.linewidth=L.linewidth,D.isPointLight===!0&&p.isMeshDistanceMaterial===!0){let P=i.properties.get(p);P.light=D}return p}function E(R,L,D,S,p){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&p===yi)&&(!R.frustumCulled||r.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let N=e.update(R),V=R.material;if(Array.isArray(V)){let k=N.groups;for(let Y=0,Z=k.length;Y<Z;Y++){let B=k[Y],Q=V[B.materialIndex];if(Q&&Q.visible){let se=y(R,Q,S,p);R.onBeforeShadow(i,R,L,D,N,se,B),i.renderBufferDirect(D,null,N,se,R,B),R.onAfterShadow(i,R,L,D,N,se,B)}}}else if(V.visible){let k=y(R,V,S,p);R.onBeforeShadow(i,R,L,D,N,k,null),i.renderBufferDirect(D,null,N,k,R,null),R.onAfterShadow(i,R,L,D,N,k,null)}}let P=R.children;for(let N=0,V=P.length;N<V;N++)E(P[N],L,D,S,p)}function C(R){R.target.removeEventListener("dispose",C);for(let D in l){let S=l[D],p=R.target.uuid;p in S&&(S[p].dispose(),delete S[p])}}}var Fm={[Xo]:qo,[Yo]:Zo,[jo]:Jo,[or]:Ko,[qo]:Xo,[Zo]:Yo,[Jo]:jo,[Ko]:or};function uh(i,e){function t(){let U=!1,ne=new it,le=null,Me=new it(0,0,0,0);return{setMask:function(te){le!==te&&!U&&(i.colorMask(te,te,te,te),le=te)},setLocked:function(te){U=te},setClear:function(te,$,ye,ze,lt){lt===!0&&(te*=ze,$*=ze,ye*=ze),ne.set(te,$,ye,ze),Me.equals(ne)===!1&&(i.clearColor(te,$,ye,ze),Me.copy(ne))},reset:function(){U=!1,le=null,Me.set(-1,0,0,0)}}}function r(){let U=!1,ne=!1,le=null,Me=null,te=null;return{setReversed:function($){if(ne!==$){let ye=e.get("EXT_clip_control");$?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ne=$;let ze=te;te=null,this.setClear(ze)}},getReversed:function(){return ne},setTest:function($){$?X(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function($){le!==$&&!U&&(i.depthMask($),le=$)},setFunc:function($){if(ne&&($=Fm[$]),Me!==$){switch($){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=$}},setLocked:function($){U=$},setClear:function($){te!==$&&(ne&&($=1-$),i.clearDepth($),te=$)},reset:function(){U=!1,le=null,Me=null,te=null,ne=!1}}}function n(){let U=!1,ne=null,le=null,Me=null,te=null,$=null,ye=null,ze=null,lt=null;return{setTest:function(et){U||(et?X(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(et){ne!==et&&!U&&(i.stencilMask(et),ne=et)},setFunc:function(et,ki,Oi){(le!==et||Me!==ki||te!==Oi)&&(i.stencilFunc(et,ki,Oi),le=et,Me=ki,te=Oi)},setOp:function(et,ki,Oi){($!==et||ye!==ki||ze!==Oi)&&(i.stencilOp(et,ki,Oi),$=et,ye=ki,ze=Oi)},setLocked:function(et){U=et},setClear:function(et){lt!==et&&(i.clearStencil(et),lt=et)},reset:function(){U=!1,ne=null,le=null,Me=null,te=null,$=null,ye=null,ze=null,lt=null}}}let o=new t,a=new r,s=new n,c=new WeakMap,l=new WeakMap,u={},d={},g=new WeakMap,_=[],h=null,x=!1,m=null,f=null,A=null,y=null,E=null,C=null,R=null,L=new Ee(0,0,0),D=0,S=!1,p=null,T=null,P=null,N=null,V=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),Y=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Y=Z>=2);let Q=null,se={},be=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),de=new it().fromArray(be),oe=new it().fromArray(H);function ge(U,ne,le,Me){let te=new Uint8Array(4),$=i.createTexture();i.bindTexture(U,$),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<le;ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(ne+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return $}let W={};W[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),X(i.DEPTH_TEST),a.setFunc(or),Le(!1),ve(os),X(i.CULL_FACE),$e(mi);function X(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function he(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ce(U,ne){return d[U]!==ne?(i.bindFramebuffer(U,ne),d[U]=ne,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ne),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function fe(U,ne){let le=_,Me=!1;if(U){le=g.get(ne),le===void 0&&(le=[],g.set(ne,le));let te=U.textures;if(le.length!==te.length||le[0]!==i.COLOR_ATTACHMENT0){for(let $=0,ye=te.length;$<ye;$++)le[$]=i.COLOR_ATTACHMENT0+$;le.length=te.length,Me=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Me=!0);Me&&i.drawBuffers(le)}function ke(U){return h!==U?(i.useProgram(U),h=U,!0):!1}let ut={[qi]:i.FUNC_ADD,[xl]:i.FUNC_SUBTRACT,[vl]:i.FUNC_REVERSE_SUBTRACT};ut[Sl]=i.MIN,ut[Ml]=i.MAX;let w={[El]:i.ZERO,[Tl]:i.ONE,[bl]:i.SRC_COLOR,[Xn]:i.SRC_ALPHA,[Pl]:i.SRC_ALPHA_SATURATE,[wl]:i.DST_COLOR,[Al]:i.DST_ALPHA,[yl]:i.ONE_MINUS_SRC_COLOR,[qn]:i.ONE_MINUS_SRC_ALPHA,[Cl]:i.ONE_MINUS_DST_COLOR,[Rl]:i.ONE_MINUS_DST_ALPHA,[Dl]:i.CONSTANT_COLOR,[Ll]:i.ONE_MINUS_CONSTANT_COLOR,[Ul]:i.CONSTANT_ALPHA,[Il]:i.ONE_MINUS_CONSTANT_ALPHA};function $e(U,ne,le,Me,te,$,ye,ze,lt,et){if(U===mi){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(X(i.BLEND),x=!0),U!==_l){if(U!==m||et!==S){if((f!==qi||E!==qi)&&(i.blendEquation(i.FUNC_ADD),f=qi,E=qi),et)switch(U){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFunc(i.ONE,i.ONE);break;case ss:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ls:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ss:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ls:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}A=null,y=null,C=null,R=null,L.set(0,0,0),D=0,m=U,S=et}return}te=te||ne,$=$||le,ye=ye||Me,(ne!==f||te!==E)&&(i.blendEquationSeparate(ut[ne],ut[te]),f=ne,E=te),(le!==A||Me!==y||$!==C||ye!==R)&&(i.blendFuncSeparate(w[le],w[Me],w[$],w[ye]),A=le,y=Me,C=$,R=ye),(ze.equals(L)===!1||lt!==D)&&(i.blendColor(ze.r,ze.g,ze.b,lt),L.copy(ze),D=lt),m=U,S=!1}function Fe(U,ne){U.side===Wt?he(i.CULL_FACE):X(i.CULL_FACE);let le=U.side===_t;ne&&(le=!le),Le(le),U.blending===Xi&&U.transparent===!1?$e(mi):$e(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),o.setMask(U.colorWrite);let Me=U.stencilWrite;s.setTest(Me),Me&&(s.setMask(U.stencilWriteMask),s.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),s.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(U){p!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),p=U)}function ve(U){U!==pl?(X(i.CULL_FACE),U!==T&&(U===os?i.cullFace(i.BACK):U===ml?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),T=U}function Je(U){U!==P&&(Y&&i.lineWidth(U),P=U)}function Se(U,ne,le){U?(X(i.POLYGON_OFFSET_FILL),(N!==ne||V!==le)&&(i.polygonOffset(ne,le),N=ne,V=le)):he(i.POLYGON_OFFSET_FILL)}function Xe(U){U?X(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Nt(U){U===void 0&&(U=i.TEXTURE0+k-1),Q!==U&&(i.activeTexture(U),Q=U)}function Rt(U,ne,le){le===void 0&&(Q===null?le=i.TEXTURE0+k-1:le=Q);let Me=se[le];Me===void 0&&(Me={type:void 0,texture:void 0},se[le]=Me),(Me.type!==U||Me.texture!==ne)&&(Q!==le&&(i.activeTexture(le),Q=le),i.bindTexture(U,ne||W[U]),Me.type=U,Me.texture=ne)}function b(){let U=se[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(U){de.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),de.copy(U))}function Oe(U){oe.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function we(U,ne){let le=l.get(ne);le===void 0&&(le=new WeakMap,l.set(ne,le));let Me=le.get(U);Me===void 0&&(Me=i.getUniformBlockIndex(ne,U.name),le.set(U,Me))}function pe(U,ne){let Me=l.get(ne).get(U);c.get(ne)!==Me&&(i.uniformBlockBinding(ne,Me,U.__bindingPointIndex),c.set(ne,Me))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,se={},d={},g=new WeakMap,_=[],h=null,x=!1,m=null,f=null,A=null,y=null,E=null,C=null,R=null,L=new Ee(0,0,0),D=0,S=!1,p=null,T=null,P=null,N=null,V=null,de.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:X,disable:he,bindFramebuffer:ce,drawBuffers:fe,useProgram:ke,setBlending:$e,setMaterial:Fe,setFlipSided:Le,setCullFace:ve,setLineWidth:Je,setPolygonOffset:Se,setScissorTest:Xe,activeTexture:Nt,bindTexture:Rt,unbindTexture:b,compressedTexImage2D:v,compressedTexImage3D:G,texImage2D:Re,texImage3D:re,updateUBOMapping:we,uniformBlockBinding:pe,texStorage2D:ae,texStorage3D:Ae,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:_e,viewport:Oe,reset:We}}function dh(i,e,t,r,n,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,u=new WeakMap,d,g=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(b,v){return _?new OffscreenCanvas(b,v):fn("canvas")}function x(b,v,G){let K=1,ee=Rt(b);if((ee.width>G||ee.height>G)&&(K=G/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let j=Math.floor(K*ee.width),Ce=Math.floor(K*ee.height);d===void 0&&(d=h(j,Ce));let ae=v?h(j,Ce):d;return ae.width=j,ae.height=Ce,ae.getContext("2d").drawImage(b,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Ce+")."),ae}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,v,G,K,ee=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j=v;if(v===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),v===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let Ce=ee?Cr:qe.getTransfer(K);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Ce===Ze?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function E(b,v){let G;return b?v===null||v===li||v===ji?G=i.DEPTH24_STENCIL8:v===Ht?G=i.DEPTH32F_STENCIL8:v===Yi&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===li||v===ji?G=i.DEPTH_COMPONENT24:v===Ht?G=i.DEPTH_COMPONENT32F:v===Yi&&(G=i.DEPTH_COMPONENT16),G}function C(b,v){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ut&&b.minFilter!==$t?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function R(b){let v=b.target;v.removeEventListener("dispose",R),D(v),v.isVideoTexture&&u.delete(v)}function L(b){let v=b.target;v.removeEventListener("dispose",L),p(v)}function D(b){let v=r.get(b);if(v.__webglInit===void 0)return;let G=b.source,K=g.get(G);if(K){let ee=K[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(b),Object.keys(K).length===0&&g.delete(G)}r.remove(b)}function S(b){let v=r.get(b);i.deleteTexture(v.__webglTexture);let G=b.source,K=g.get(G);delete K[v.__cacheKey],a.memory.textures--}function p(b){let v=r.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),r.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let ee=0;ee<v.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=b.textures;for(let K=0,ee=G.length;K<ee;K++){let j=r.get(G[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),r.remove(G[K])}r.remove(b)}let T=0;function P(){T=0}function N(){let b=T;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),T+=1,b}function V(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function k(b,v){let G=r.get(b);if(b.isVideoTexture&&Xe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&G.__version!==b.version){let K=b.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,b,v);return}}else b.isExternalTexture&&(G.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function Y(b,v){let G=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){W(G,b,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function Z(b,v){let G=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){W(G,b,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function B(b,v){let G=r.get(b);if(b.version>0&&G.__version!==b.version){X(G,b,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let Q={[wr]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[jn]:i.MIRRORED_REPEAT},se={[Ut]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[Kn]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},be={[jl]:i.NEVER,[ec]:i.ALWAYS,[Kl]:i.LESS,[la]:i.LEQUAL,[Zl]:i.EQUAL,[Ql]:i.GEQUAL,[Jl]:i.GREATER,[$l]:i.NOTEQUAL};function H(b,v){if(v.type===Ht&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===$t||v.magFilter===Qo||v.magFilter===Kn||v.magFilter===wi||v.minFilter===$t||v.minFilter===Qo||v.minFilter===Kn||v.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Q[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Q[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Q[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,se[v.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,se[v.minFilter]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ut||v.minFilter!==Kn&&v.minFilter!==wi||v.type===Ht&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||r.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),r.get(v).__currentAnisotropy=v.anisotropy}}}function de(b,v){let G=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",R));let K=v.source,ee=g.get(K);ee===void 0&&(ee={},g.set(K,ee));let j=V(v);if(j!==b.__cacheKey){ee[j]===void 0&&(ee[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[j].usedTimes++;let Ce=ee[b.__cacheKey];Ce!==void 0&&(ee[b.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(v)),b.__cacheKey=j,b.__webglTexture=ee[j].texture}return G}function oe(b,v,G){return Math.floor(Math.floor(b/G)/v)}function ge(b,v,G,K){let j=b.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,K,v.data);else{j.sort((re,_e)=>re.start-_e.start);let Ce=0;for(let re=1;re<j.length;re++){let _e=j[Ce],Oe=j[re],we=_e.start+_e.count,pe=oe(Oe.start,v.width,4),We=oe(_e.start,v.width,4);Oe.start<=we+1&&pe===We&&oe(Oe.start+Oe.count-1,v.width,4)===pe?_e.count=Math.max(_e.count,Oe.start+Oe.count-_e.start):(++Ce,j[Ce]=Oe)}j.length=Ce+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let re=0,_e=j.length;re<_e;re++){let Oe=j[re],we=Math.floor(Oe.start/4),pe=Math.ceil(Oe.count/4),We=we%v.width,U=Math.floor(we/v.width),ne=pe,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,We,U,ne,le,G,K,v.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function W(b,v,G){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);let ee=de(b,v),j=v.source;t.bindTexture(K,b.__webglTexture,i.TEXTURE0+G);let Ce=r.get(j);if(j.version!==Ce.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);let ae=qe.getPrimaries(qe.workingColorSpace),Ae=v.colorSpace===_i?null:qe.getPrimaries(v.colorSpace),Re=v.colorSpace===_i||ae===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let re=x(v.image,!1,n.maxTextureSize);re=Nt(v,re);let _e=o.convert(v.format,v.colorSpace),Oe=o.convert(v.type),we=y(v.internalFormat,_e,Oe,v.colorSpace,v.isVideoTexture);H(K,v);let pe,We=v.mipmaps,U=v.isVideoTexture!==!0,ne=Ce.__version===void 0||ee===!0,le=j.dataReady,Me=C(v,re);if(v.isDepthTexture)we=E(v.format===Zi,v.type),ne&&(U?t.texStorage2D(i.TEXTURE_2D,1,we,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,we,re.width,re.height,0,_e,Oe,null));else if(v.isDataTexture)if(We.length>0){U&&ne&&t.texStorage2D(i.TEXTURE_2D,Me,we,We[0].width,We[0].height);for(let te=0,$=We.length;te<$;te++)pe=We[te],U?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,_e,Oe,pe.data):t.texImage2D(i.TEXTURE_2D,te,we,pe.width,pe.height,0,_e,Oe,pe.data);v.generateMipmaps=!1}else U?(ne&&t.texStorage2D(i.TEXTURE_2D,Me,we,re.width,re.height),le&&ge(v,re,_e,Oe)):t.texImage2D(i.TEXTURE_2D,0,we,re.width,re.height,0,_e,Oe,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,we,We[0].width,We[0].height,re.depth);for(let te=0,$=We.length;te<$;te++)if(pe=We[te],v.format!==Bt)if(_e!==null)if(U){if(le)if(v.layerUpdates.size>0){let ye=Ns(pe.width,pe.height,v.format,v.type);for(let ze of v.layerUpdates){let lt=pe.data.subarray(ze*ye/pe.data.BYTES_PER_ELEMENT,(ze+1)*ye/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ze,pe.width,pe.height,1,_e,lt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,re.depth,_e,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,we,pe.width,pe.height,re.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,re.depth,_e,Oe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,we,pe.width,pe.height,re.depth,0,_e,Oe,pe.data)}else{U&&ne&&t.texStorage2D(i.TEXTURE_2D,Me,we,We[0].width,We[0].height);for(let te=0,$=We.length;te<$;te++)pe=We[te],v.format!==Bt?_e!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,_e,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,we,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,pe.width,pe.height,_e,Oe,pe.data):t.texImage2D(i.TEXTURE_2D,te,we,pe.width,pe.height,0,_e,Oe,pe.data)}else if(v.isDataArrayTexture)if(U){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,we,re.width,re.height,re.depth),le)if(v.layerUpdates.size>0){let te=Ns(re.width,re.height,v.format,v.type);for(let $ of v.layerUpdates){let ye=re.data.subarray($*te/re.data.BYTES_PER_ELEMENT,($+1)*te/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,re.width,re.height,1,_e,Oe,ye)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,re.width,re.height,re.depth,0,_e,Oe,re.data);else if(v.isData3DTexture)U?(ne&&t.texStorage3D(i.TEXTURE_3D,Me,we,re.width,re.height,re.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,we,re.width,re.height,re.depth,0,_e,Oe,re.data);else if(v.isFramebufferTexture){if(ne)if(U)t.texStorage2D(i.TEXTURE_2D,Me,we,re.width,re.height);else{let te=re.width,$=re.height;for(let ye=0;ye<Me;ye++)t.texImage2D(i.TEXTURE_2D,ye,we,te,$,0,_e,Oe,null),te>>=1,$>>=1}}else if(We.length>0){if(U&&ne){let te=Rt(We[0]);t.texStorage2D(i.TEXTURE_2D,Me,we,te.width,te.height)}for(let te=0,$=We.length;te<$;te++)pe=We[te],U?le&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,_e,Oe,pe):t.texImage2D(i.TEXTURE_2D,te,we,_e,Oe,pe);v.generateMipmaps=!1}else if(U){if(ne){let te=Rt(re);t.texStorage2D(i.TEXTURE_2D,Me,we,te.width,te.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,we,_e,Oe,re);m(v)&&f(K),Ce.__version=j.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function X(b,v,G){if(v.image.length!==6)return;let K=de(b,v),ee=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+G);let j=r.get(ee);if(ee.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+G);let Ce=qe.getPrimaries(qe.workingColorSpace),ae=v.colorSpace===_i?null:qe.getPrimaries(v.colorSpace),Ae=v.colorSpace===_i||Ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Re=v.isCompressedTexture||v.image[0].isCompressedTexture,re=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let $=0;$<6;$++)!Re&&!re?_e[$]=x(v.image[$],!0,n.maxCubemapSize):_e[$]=re?v.image[$].image:v.image[$],_e[$]=Nt(v,_e[$]);let Oe=_e[0],we=o.convert(v.format,v.colorSpace),pe=o.convert(v.type),We=y(v.internalFormat,we,pe,v.colorSpace),U=v.isVideoTexture!==!0,ne=j.__version===void 0||K===!0,le=ee.dataReady,Me=C(v,Oe);H(i.TEXTURE_CUBE_MAP,v);let te;if(Re){U&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,Oe.width,Oe.height);for(let $=0;$<6;$++){te=_e[$].mipmaps;for(let ye=0;ye<te.length;ye++){let ze=te[ye];v.format!==Bt?we!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,ze.width,ze.height,we,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,We,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,ze.width,ze.height,we,pe,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,We,ze.width,ze.height,0,we,pe,ze.data)}}}else{if(te=v.mipmaps,U&&ne){te.length>0&&Me++;let $=Rt(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,We,$.width,$.height)}for(let $=0;$<6;$++)if(re){U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,_e[$].width,_e[$].height,we,pe,_e[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,_e[$].width,_e[$].height,0,we,pe,_e[$].data);for(let ye=0;ye<te.length;ye++){let lt=te[ye].image[$].image;U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,lt.width,lt.height,we,pe,lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,We,lt.width,lt.height,0,we,pe,lt.data)}}else{U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,we,pe,_e[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,we,pe,_e[$]);for(let ye=0;ye<te.length;ye++){let ze=te[ye];U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,we,pe,ze.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,We,we,pe,ze.image[$])}}}m(v)&&f(i.TEXTURE_CUBE_MAP),j.__version=ee.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function he(b,v,G,K,ee,j){let Ce=o.convert(G.format,G.colorSpace),ae=o.convert(G.type),Ae=y(G.internalFormat,Ce,ae,G.colorSpace),Re=r.get(v),re=r.get(G);if(re.__renderTarget=v,!Re.__hasExternalTextures){let _e=Math.max(1,v.width>>j),Oe=Math.max(1,v.height>>j);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Ae,_e,Oe,v.depth,0,Ce,ae,null):t.texImage2D(ee,j,Ae,_e,Oe,0,Ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Se(v)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,re.__webglTexture,0,Je(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,re.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(b,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let K=v.depthTexture,ee=K&&K.isDepthTexture?K.type:null,j=E(v.stencilBuffer,ee),Ce=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Je(v);Se(v)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,j,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,b)}else{let K=v.textures;for(let ee=0;ee<K.length;ee++){let j=K[ee],Ce=o.convert(j.format,j.colorSpace),ae=o.convert(j.type),Ae=y(j.internalFormat,Ce,ae,j.colorSpace),Re=Je(v);G&&Se(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,Ae,v.width,v.height):Se(v)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,Ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=r.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k(v.depthTexture,0);let ee=K.__webglTexture,j=Je(v);if(v.depthTexture.format===Ki)Se(v)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(v.depthTexture.format===Zi)Se(v)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ke(b){let v=r.get(b),G=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let K=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=K}if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=b.texture.mipmaps;K&&K.length>0?fe(v.__webglFramebuffer[0],b):fe(v.__webglFramebuffer,b)}else if(G){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),ce(v.__webglDepthbuffer[K],b,!1);else{let ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}else{let K=b.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ce(v.__webglDepthbuffer,b,!1);else{let ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(b,v,G){let K=r.get(b);v!==void 0&&he(K.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ke(b)}function w(b){let v=b.texture,G=r.get(b),K=r.get(v);b.addEventListener("dispose",L);let ee=b.textures,j=b.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[ae]=[];for(let Ae=0;Ae<v.mipmaps.length;Ae++)G.__webglFramebuffer[ae][Ae]=i.createFramebuffer()}else G.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let ae=0;ae<v.mipmaps.length;ae++)G.__webglFramebuffer[ae]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ae=0,Ae=ee.length;ae<Ae;ae++){let Re=r.get(ee[ae]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Se(b)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ae=0;ae<ee.length;ae++){let Ae=ee[ae];G.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ae]);let Re=o.convert(Ae.format,Ae.colorSpace),re=o.convert(Ae.type),_e=y(Ae.internalFormat,Re,re,Ae.colorSpace,b.isXRRenderTarget===!0),Oe=Je(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,_e,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,G.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),H(i.TEXTURE_CUBE_MAP,v);for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)he(G.__webglFramebuffer[ae][Ae],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae);else he(G.__webglFramebuffer[ae],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(v)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ae=0,Ae=ee.length;ae<Ae;ae++){let Re=ee[ae],re=r.get(Re),_e=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(_e=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,re.__webglTexture),H(_e,Re),he(G.__webglFramebuffer,b,Re,i.COLOR_ATTACHMENT0+ae,_e,0),m(Re)&&f(_e)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ae=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),H(ae,v),v.mipmaps&&v.mipmaps.length>0)for(let Ae=0;Ae<v.mipmaps.length;Ae++)he(G.__webglFramebuffer[Ae],b,v,i.COLOR_ATTACHMENT0,ae,Ae);else he(G.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,ae,0);m(v)&&f(ae),t.unbindTexture()}b.depthBuffer&&ke(b)}function $e(b){let v=b.textures;for(let G=0,K=v.length;G<K;G++){let ee=v[G];if(m(ee)){let j=A(b),Ce=r.get(ee).__webglTexture;t.bindTexture(j,Ce),f(j),t.unbindTexture()}}}let Fe=[],Le=[];function ve(b){if(b.samples>0){if(Se(b)===!1){let v=b.textures,G=b.width,K=b.height,ee=i.COLOR_BUFFER_BIT,j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=r.get(b),ae=v.length>1;if(ae)for(let Re=0;Re<v.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Ae=b.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<v.length;Re++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let re=r.get(v[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,ee,i.NEAREST),c===!0&&(Fe.length=0,Le.length=0,Fe.push(i.COLOR_ATTACHMENT0+Re),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Fe.push(j),Le.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Re=0;Re<v.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let re=r.get(v[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Je(b){return Math.min(n.maxSamples,b.samples)}function Se(b){let v=r.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Xe(b){let v=a.render.frame;u.get(b)!==v&&(u.set(b,v),b.update())}function Nt(b,v){let G=b.colorSpace,K=b.format,ee=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||G!==Ci&&G!==_i&&(qe.getTransfer(G)===Ze?(K!==Bt||ee!==Ot)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Rt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=Y,this.setTexture3D=Z,this.setTextureCube=B,this.rebindTextures=ut,this.setupRenderTarget=w,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Se}function hh(i,e){function t(r,n=_i){let o,a=qe.getTransfer(n);if(r===Ot)return i.UNSIGNED_BYTE;if(r===Zr)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Jr)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ia)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===ra)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===ea)return i.BYTE;if(r===ta)return i.SHORT;if(r===Yi)return i.UNSIGNED_SHORT;if(r===Kr)return i.INT;if(r===li)return i.UNSIGNED_INT;if(r===Ht)return i.FLOAT;if(r===Hi)return i.HALF_FLOAT;if(r===na)return i.ALPHA;if(r===oa)return i.RGB;if(r===Bt)return i.RGBA;if(r===Ki)return i.DEPTH_COMPONENT;if(r===Zi)return i.DEPTH_STENCIL;if(r===$r)return i.RED;if(r===Qr)return i.RED_INTEGER;if(r===aa)return i.RG;if(r===en)return i.RG_INTEGER;if(r===tn)return i.RGBA_INTEGER;if(r===rn||r===nn||r===on||r===an)if(a===Ze)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===rn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===nn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===on)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===an)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===rn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===nn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===on)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===an)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Zn||r===Jn||r===$n||r===Qn)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Zn)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$n)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qn)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eo||r===to||r===io)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===eo||r===to)return a===Ze?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===io)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ro||r===no||r===oo||r===ao||r===so||r===lo||r===co||r===fo||r===uo||r===ho||r===po||r===mo||r===go||r===_o)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ro)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===no)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===oo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ao)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===so)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===co)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===uo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ho)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===po)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===go)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_o)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===xo||r===vo||r===So)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===xo)return a===Ze?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===So)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mo||r===Eo||r===To||r===bo)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Mo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Eo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===To)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bo)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}var Nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Om=`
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

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Dn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new Qt({vertexShader:Nm,fragmentShader:Om,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Ln(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Qa=class extends ti{constructor(e,t){super();let r=this,n=null,o=1,a=null,s="local-floor",c=1,l=null,u=null,d=null,g=null,_=null,h=null,x=typeof XRWebGLBinding<"u",m=new $a,f={},A=t.getContextAttributes(),y=null,E=null,C=[],R=[],L=new He,D=null,S=new Lt;S.viewport=new it;let p=new Lt;p.viewport=new it;let T=[S,p],P=new Xa,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let X=C[W];return X===void 0&&(X=new wn,C[W]=X),X.getTargetRaySpace()},this.getControllerGrip=function(W){let X=C[W];return X===void 0&&(X=new wn,C[W]=X),X.getGripSpace()},this.getHand=function(W){let X=C[W];return X===void 0&&(X=new wn,C[W]=X),X.getHandSpace()};function k(W){let X=R.indexOf(W.inputSource);if(X===-1)return;let he=C[X];he!==void 0&&(he.update(W.inputSource,W.frame,l||a),he.dispatchEvent({type:W.type,data:W.inputSource}))}function Y(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",Z);for(let W=0;W<C.length;W++){let X=R[W];X!==null&&(R[W]=null,C[W].disconnect(X))}N=null,V=null,m.reset();for(let W in f)delete f[W];e.setRenderTarget(y),_=null,g=null,d=null,n=null,E=null,ge.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(L.width,L.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return h},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(y=e.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",Z),A.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ce=null,fe=null;A.depth&&(fe=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=A.stencil?Zi:Ki,ce=A.stencil?ji:li);let ke={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:o};d=this.getBinding(),g=d.createProjectionLayer(ke),n.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),E=new ii(g.textureWidth,g.textureHeight,{format:Bt,type:Ot,depthTexture:new Pn(g.textureWidth,g.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let he={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(n,t,he),n.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new ii(_.framebufferWidth,_.framebufferHeight,{format:Bt,type:Ot,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(s),ge.setContext(n),ge.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(W){for(let X=0;X<W.removed.length;X++){let he=W.removed[X],ce=R.indexOf(he);ce>=0&&(R[ce]=null,C[ce].disconnect(he))}for(let X=0;X<W.added.length;X++){let he=W.added[X],ce=R.indexOf(he);if(ce===-1){for(let ke=0;ke<C.length;ke++)if(ke>=R.length){R.push(he),ce=ke;break}else if(R[ke]===null){R[ke]=he,ce=ke;break}if(ce===-1)break}let fe=C[ce];fe&&fe.connect(he)}}let B=new O,Q=new O;function se(W,X,he){B.setFromMatrixPosition(X.matrixWorld),Q.setFromMatrixPosition(he.matrixWorld);let ce=B.distanceTo(Q),fe=X.projectionMatrix.elements,ke=he.projectionMatrix.elements,ut=fe[14]/(fe[10]-1),w=fe[14]/(fe[10]+1),$e=(fe[9]+1)/fe[5],Fe=(fe[9]-1)/fe[5],Le=(fe[8]-1)/fe[0],ve=(ke[8]+1)/ke[0],Je=ut*Le,Se=ut*ve,Xe=ce/(-Le+ve),Nt=Xe*-Le;if(X.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Nt),W.translateZ(Xe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),fe[10]===-1)W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let Rt=ut+Xe,b=w+Xe,v=Je-Nt,G=Se+(ce-Nt),K=$e*w/b*Rt,ee=Fe*w/b*Rt;W.projectionMatrix.makePerspective(v,G,K,ee,Rt,b),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function be(W,X){X===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(X.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let X=W.near,he=W.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(he=m.depthFar)),P.near=p.near=S.near=X,P.far=p.far=S.far=he,(N!==P.near||V!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,V=P.far),P.layers.mask=W.layers.mask|6,S.layers.mask=P.layers.mask&3,p.layers.mask=P.layers.mask&5;let ce=W.parent,fe=P.cameras;be(P,ce);for(let ke=0;ke<fe.length;ke++)be(fe[ke],ce);fe.length===2?se(P,S,p):P.projectionMatrix.copy(S.projectionMatrix),H(W,P,ce)};function H(W,X,he){he===null?W.matrix.copy(X.matrixWorld):(W.matrix.copy(he.matrixWorld),W.matrix.invert(),W.matrix.multiply(X.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Wn*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(g===null&&_===null))return c},this.setFoveation=function(W){c=W,g!==null&&(g.fixedFoveation=W),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(W){return f[W]};let de=null;function oe(W,X){if(u=X.getViewerPose(l||a),h=X,u!==null){let he=u.views;_!==null&&(e.setRenderTargetFramebuffer(E,_.framebuffer),e.setRenderTarget(E));let ce=!1;he.length!==P.cameras.length&&(P.cameras.length=0,ce=!0);for(let w=0;w<he.length;w++){let $e=he[w],Fe=null;if(_!==null)Fe=_.getViewport($e);else{let ve=d.getViewSubImage(g,$e);Fe=ve.viewport,w===0&&(e.setRenderTargetTextures(E,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(E))}let Le=T[w];Le===void 0&&(Le=new Lt,Le.layers.enable(w),Le.viewport=new it,T[w]=Le),Le.matrix.fromArray($e.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray($e.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),w===0&&(P.matrix.copy(Le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ce===!0&&P.cameras.push(Le)}let fe=n.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=r.getBinding();let w=d.getDepthInformation(he[0]);w&&w.isValid&&w.texture&&m.init(w,n.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),d=r.getBinding();for(let w=0;w<he.length;w++){let $e=he[w].camera;if($e){let Fe=f[$e];Fe||(Fe=new Dn,f[$e]=Fe);let Le=d.getCameraImage($e);Fe.sourceTexture=Le}}}}for(let he=0;he<C.length;he++){let ce=R[he],fe=C[he];ce!==null&&fe!==void 0&&fe.update(ce,X,l||a)}de&&de(W,X),X.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:X}),h=null}let ge=new qa;ge.setAnimationLoop(oe),this.setAnimationLoop=function(W){de=W},this.dispose=function(){}}};var Vr=new qt,Bm=new Ye;function ph(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Fa(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,A,y,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),u(m,f)):f.isMeshStandardMaterial?(o(m,f),g(m,f),f.isMeshPhysicalMaterial&&_(m,f,E)):f.isMeshMatcapMaterial?(o(m,f),h(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),x(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&s(m,f)):f.isPointsMaterial?c(m,f,A,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===_t&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===_t&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),y=A.envMap,E=A.envMapRotation;y&&(m.envMap.value=y,Vr.copy(E),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(Vr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function s(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,A,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=y*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function g(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function _(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===_t&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function h(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function mh(i,e,t,r){let n={},o={},a=[],s=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,y){let E=y.program;r.uniformBlockBinding(A,E)}function l(A,y){let E=n[A.id];E===void 0&&(h(A),E=u(A),n[A.id]=E,A.addEventListener("dispose",m));let C=y.program;r.updateUBOMapping(A,C);let R=e.render.frame;o[A.id]!==R&&(g(A),o[A.id]=R)}function u(A){let y=d();A.__bindingPointIndex=y;let E=i.createBuffer(),C=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,E),E}function d(){for(let A=0;A<s;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){let y=n[A.id],E=A.uniforms,C=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,L=E.length;R<L;R++){let D=Array.isArray(E[R])?E[R]:[E[R]];for(let S=0,p=D.length;S<p;S++){let T=D[S];if(_(T,R,S,C)===!0){let P=T.__offset,N=Array.isArray(T.value)?T.value:[T.value],V=0;for(let k=0;k<N.length;k++){let Y=N[k],Z=x(Y);typeof Y=="number"||typeof Y=="boolean"?(T.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,P+V,T.__data)):Y.isMatrix3?(T.__data[0]=Y.elements[0],T.__data[1]=Y.elements[1],T.__data[2]=Y.elements[2],T.__data[3]=0,T.__data[4]=Y.elements[3],T.__data[5]=Y.elements[4],T.__data[6]=Y.elements[5],T.__data[7]=0,T.__data[8]=Y.elements[6],T.__data[9]=Y.elements[7],T.__data[10]=Y.elements[8],T.__data[11]=0):(Y.toArray(T.__data,V),V+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(A,y,E,C){let R=A.value,L=y+"_"+E;if(C[L]===void 0)return typeof R=="number"||typeof R=="boolean"?C[L]=R:C[L]=R.clone(),!0;{let D=C[L];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return C[L]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function h(A){let y=A.uniforms,E=0,C=16;for(let L=0,D=y.length;L<D;L++){let S=Array.isArray(y[L])?y[L]:[y[L]];for(let p=0,T=S.length;p<T;p++){let P=S[p],N=Array.isArray(P.value)?P.value:[P.value];for(let V=0,k=N.length;V<k;V++){let Y=N[V],Z=x(Y),B=E%C,Q=B%Z.boundary,se=B+Q;E+=Q,se!==0&&C-se<Z.storage&&(E+=C-se),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=E,E+=Z.storage}}}let R=E%C;return R>0&&(E+=C-R),A.__size=E,A.__cache={},this}function x(A){let y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),y}function m(A){let y=A.target;y.removeEventListener("dispose",m);let E=a.indexOf(y.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(n[y.id]),delete n[y.id],delete o[y.id]}function f(){for(let A in n)i.deleteBuffer(n[A]);a=[],n={},o={}}return{bind:c,update:l,dispose:f}}var Bo=class{constructor(e={}){let{canvas:t=fc(),context:r=null,depth:n=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=a;let h=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,A=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1;this._outputColorSpace=xt;let R=0,L=0,D=null,S=-1,p=null,T=new it,P=new it,N=null,V=new Ee(0),k=0,Y=t.width,Z=t.height,B=1,Q=null,se=null,be=new it(0,0,Y,Z),H=new it(0,0,Y,Z),de=!1,oe=new fi,ge=!1,W=!1,X=new Ye,he=new O,ce=new it,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function ut(){return D===null?B:1}let w=r;function $e(M,I){return t.getContext(M,I)}try{let M={alpha:!0,depth:n,stencil:o,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",te,!1),w===null){let I="webgl2";if(w=$e(I,M),w===null)throw $e(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Fe,Le,ve,Je,Se,Xe,Nt,Rt,b,v,G,K,ee,j,Ce,ae,Ae,Re,re,_e,Oe,we,pe,We;function U(){Fe=new Pd(w),Fe.init(),we=new hh(w,Fe),Le=new Sd(w,Fe,e,we),ve=new uh(w,Fe),Le.reversedDepthBuffer&&g&&ve.buffers.depth.setReversed(!0),Je=new Ud(w),Se=new th,Xe=new dh(w,Fe,ve,Se,Le,we,Je),Nt=new Ed(E),Rt=new Cd(E),b=new Nc(w),pe=new xd(w,b),v=new Dd(w,b,Je,pe),G=new Fd(w,v,b,Je),re=new Id(w,Le,Xe),ae=new Md(Se),K=new eh(E,Nt,Rt,Fe,Le,pe,ae),ee=new ph(E,Se),j=new nh,Ce=new sh(Fe),Re=new _d(E,Nt,Rt,ve,G,_,c),Ae=new fh(E,G,Le),We=new mh(w,Je,Le,ve),_e=new vd(w,Fe,Je),Oe=new Ld(w,Fe,Je),Je.programs=K.programs,E.capabilities=Le,E.extensions=Fe,E.properties=Se,E.renderLists=j,E.shadowMap=Ae,E.state=ve,E.info=Je}U();let ne=new Qa(E,w);this.xr=ne,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let M=Fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(M){M!==void 0&&(B=M,this.setSize(Y,Z,!1))},this.getSize=function(M){return M.set(Y,Z)},this.setSize=function(M,I,z=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=M,Z=I,t.width=Math.floor(M*B),t.height=Math.floor(I*B),z===!0&&(t.style.width=M+"px",t.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(Y*B,Z*B).floor()},this.setDrawingBufferSize=function(M,I,z){Y=M,Z=I,B=z,t.width=Math.floor(M*z),t.height=Math.floor(I*z),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy(be)},this.setViewport=function(M,I,z,q){M.isVector4?be.set(M.x,M.y,M.z,M.w):be.set(M,I,z,q),ve.viewport(T.copy(be).multiplyScalar(B).round())},this.getScissor=function(M){return M.copy(H)},this.setScissor=function(M,I,z,q){M.isVector4?H.set(M.x,M.y,M.z,M.w):H.set(M,I,z,q),ve.scissor(P.copy(H).multiplyScalar(B).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(M){ve.setScissorTest(de=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){se=M},this.getClearColor=function(M){return M.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,z=!0){let q=0;if(M){let F=!1;if(D!==null){let ie=D.texture.format;F=ie===tn||ie===en||ie===Qr}if(F){let ie=D.texture.type,me=ie===Ot||ie===li||ie===Yi||ie===ji||ie===Zr||ie===Jr,Te=Re.getClearColor(),xe=Re.getClearAlpha(),Ne=Te.r,Be=Te.g,De=Te.b;me?(h[0]=Ne,h[1]=Be,h[2]=De,h[3]=xe,w.clearBufferuiv(w.COLOR,0,h)):(x[0]=Ne,x[1]=Be,x[2]=De,x[3]=xe,w.clearBufferiv(w.COLOR,0,x))}else q|=w.COLOR_BUFFER_BIT}I&&(q|=w.DEPTH_BUFFER_BIT),z&&(q|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Re.dispose(),j.dispose(),Ce.dispose(),Se.dispose(),Nt.dispose(),Rt.dispose(),G.dispose(),pe.dispose(),We.dispose(),K.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Oi),ne.removeEventListener("sessionend",sl),yr.stop()};function le(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=Je.autoReset,I=Ae.enabled,z=Ae.autoUpdate,q=Ae.needsUpdate,F=Ae.type;U(),Je.autoReset=M,Ae.enabled=I,Ae.autoUpdate=z,Ae.needsUpdate=q,Ae.type=F}function te(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $(M){let I=M.target;I.removeEventListener("dispose",$),ye(I)}function ye(M){ze(M),Se.remove(M)}function ze(M){let I=Se.get(M).programs;I!==void 0&&(I.forEach(function(z){K.releaseProgram(z)}),M.isShaderMaterial&&K.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,z,q,F,ie){I===null&&(I=fe);let me=F.isMesh&&F.matrixWorld.determinant()<0,Te=wh(M,I,z,q,F);ve.setMaterial(q,me);let xe=z.index,Ne=1;if(q.wireframe===!0){if(xe=v.getWireframeAttribute(z),xe===void 0)return;Ne=2}let Be=z.drawRange,De=z.attributes.position,je=Be.start*Ne,ot=(Be.start+Be.count)*Ne;ie!==null&&(je=Math.max(je,ie.start*Ne),ot=Math.min(ot,(ie.start+ie.count)*Ne)),xe!==null?(je=Math.max(je,0),ot=Math.min(ot,xe.count)):De!=null&&(je=Math.max(je,0),ot=Math.min(ot,De.count));let Mt=ot-je;if(Mt<0||Mt===1/0)return;pe.setup(F,q,Te,z,xe);let dt,at=_e;if(xe!==null&&(dt=b.get(xe),at=Oe,at.setIndex(dt)),F.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*ut()),at.setMode(w.LINES)):at.setMode(w.TRIANGLES);else if(F.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),ve.setLineWidth(Ue*ut()),F.isLineSegments?at.setMode(w.LINES):F.isLineLoop?at.setMode(w.LINE_LOOP):at.setMode(w.LINE_STRIP)}else F.isPoints?at.setMode(w.POINTS):F.isSprite&&at.setMode(w.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))at.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ue=F._multiDrawStarts,pt=F._multiDrawCounts,Qe=F._multiDrawCount,oi=xe?b.get(xe).bytesPerElement:1,qr=Se.get(q).currentProgram.getUniforms();for(let ai=0;ai<Qe;ai++)qr.setValue(w,"_gl_DrawID",ai),at.render(Ue[ai]/oi,pt[ai])}else if(F.isInstancedMesh)at.renderInstances(je,Mt,F.count);else if(z.isInstancedBufferGeometry){let Ue=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,pt=Math.min(z.instanceCount,Ue);at.renderInstances(je,Mt,pt)}else at.render(je,Mt)};function lt(M,I,z){M.transparent===!0&&M.side===Wt&&M.forceSinglePass===!1?(M.side=_t,M.needsUpdate=!0,Ho(M,I,z),M.side=si,M.needsUpdate=!0,Ho(M,I,z),M.side=Wt):Ho(M,I,z)}this.compile=function(M,I,z=null){z===null&&(z=M),f=Ce.get(z),f.init(I),y.push(f),z.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),M!==z&&M.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let q=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ie=F.material;if(ie)if(Array.isArray(ie))for(let me=0;me<ie.length;me++){let Te=ie[me];lt(Te,z,F),q.add(Te)}else lt(ie,z,F),q.add(ie)}),f=y.pop(),q},this.compileAsync=function(M,I,z=null){let q=this.compile(M,I,z);return new Promise(F=>{function ie(){if(q.forEach(function(me){Se.get(me).currentProgram.isReady()&&q.delete(me)}),q.size===0){F(M);return}setTimeout(ie,10)}Fe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let et=null;function ki(M){et&&et(M)}function Oi(){yr.stop()}function sl(){yr.start()}let yr=new qa;yr.setAnimationLoop(ki),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(M){et=M,ne.setAnimationLoop(M),M===null?yr.stop():yr.start()},ne.addEventListener("sessionstart",Oi),ne.addEventListener("sessionend",sl),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(I),I=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,I,D),f=Ce.get(M,y.length),f.init(I),y.push(f),X.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),oe.setFromProjectionMatrix(X,Vi,I.reversedDepth),W=this.localClippingEnabled,ge=ae.init(this.clippingPlanes,W),m=j.get(M,A.length),m.init(),A.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ie=E.xr.getDepthSensingMesh();ie!==null&&rs(ie,I,-1/0,E.sortObjects)}rs(M,I,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(Q,se),ke=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ke&&Re.addToRenderList(m,M),this.info.render.frame++,ge===!0&&ae.beginShadows();let z=f.state.shadowsArray;Ae.render(z,M,I),ge===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,F=m.transmissive;if(f.setupLights(),I.isArrayCamera){let ie=I.cameras;if(F.length>0)for(let me=0,Te=ie.length;me<Te;me++){let xe=ie[me];cl(q,F,M,xe)}ke&&Re.render(M);for(let me=0,Te=ie.length;me<Te;me++){let xe=ie[me];ll(m,M,xe,xe.viewport)}}else F.length>0&&cl(q,F,M,I),ke&&Re.render(M),ll(m,M,I);D!==null&&L===0&&(Xe.updateMultisampleRenderTarget(D),Xe.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(E,M,I),pe.resetDefaultState(),S=-1,p=null,y.pop(),y.length>0?(f=y[y.length-1],ge===!0&&ae.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function rs(M,I,z,q){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||oe.intersectsSprite(M)){q&&ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4(X);let me=G.update(M),Te=M.material;Te.visible&&m.push(M,me,Te,z,ce.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||oe.intersectsObject(M))){let me=G.update(M),Te=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ce.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ce.copy(me.boundingSphere.center)),ce.applyMatrix4(M.matrixWorld).applyMatrix4(X)),Array.isArray(Te)){let xe=me.groups;for(let Ne=0,Be=xe.length;Ne<Be;Ne++){let De=xe[Ne],je=Te[De.materialIndex];je&&je.visible&&m.push(M,me,je,z,ce.z,De)}}else Te.visible&&m.push(M,me,Te,z,ce.z,null)}}let ie=M.children;for(let me=0,Te=ie.length;me<Te;me++)rs(ie[me],I,z,q)}function ll(M,I,z,q){let F=M.opaque,ie=M.transmissive,me=M.transparent;f.setupLightsView(z),ge===!0&&ae.setGlobalState(E.clippingPlanes,z),q&&ve.viewport(T.copy(q)),F.length>0&&Go(F,I,z),ie.length>0&&Go(ie,I,z),me.length>0&&Go(me,I,z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function cl(M,I,z,q){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new ii(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?Hi:Ot,minFilter:wi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let ie=f.state.transmissionRenderTarget[q.id],me=q.viewport||T;ie.setSize(me.z*E.transmissionResolutionScale,me.w*E.transmissionResolutionScale);let Te=E.getRenderTarget(),xe=E.getActiveCubeFace(),Ne=E.getActiveMipmapLevel();E.setRenderTarget(ie),E.getClearColor(V),k=E.getClearAlpha(),k<1&&E.setClearColor(16777215,.5),E.clear(),ke&&Re.render(z);let Be=E.toneMapping;E.toneMapping=gi;let De=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),ge===!0&&ae.setGlobalState(E.clippingPlanes,q),Go(M,z,q),Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ot=0,Mt=I.length;ot<Mt;ot++){let dt=I[ot],at=dt.object,Ue=dt.geometry,pt=dt.material,Qe=dt.group;if(pt.side===Wt&&at.layers.test(q.layers)){let oi=pt.side;pt.side=_t,pt.needsUpdate=!0,fl(at,z,q,Ue,pt,Qe),pt.side=oi,pt.needsUpdate=!0,je=!0}}je===!0&&(Xe.updateMultisampleRenderTarget(ie),Xe.updateRenderTargetMipmap(ie))}E.setRenderTarget(Te,xe,Ne),E.setClearColor(V,k),De!==void 0&&(q.viewport=De),E.toneMapping=Be}function Go(M,I,z){let q=I.isScene===!0?I.overrideMaterial:null;for(let F=0,ie=M.length;F<ie;F++){let me=M[F],Te=me.object,xe=me.geometry,Ne=me.group,Be=me.material;Be.allowOverride===!0&&q!==null&&(Be=q),Te.layers.test(z.layers)&&fl(Te,I,z,xe,Be,Ne)}}function fl(M,I,z,q,F,ie){M.onBeforeRender(E,I,z,q,F,ie),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(E,I,z,q,M,ie),F.transparent===!0&&F.side===Wt&&F.forceSinglePass===!1?(F.side=_t,F.needsUpdate=!0,E.renderBufferDirect(z,I,q,F,M,ie),F.side=si,F.needsUpdate=!0,E.renderBufferDirect(z,I,q,F,M,ie),F.side=Wt):E.renderBufferDirect(z,I,q,F,M,ie),M.onAfterRender(E,I,z,q,F,ie)}function Ho(M,I,z){I.isScene!==!0&&(I=fe);let q=Se.get(M),F=f.state.lights,ie=f.state.shadowsArray,me=F.state.version,Te=K.getParameters(M,F.state,ie,I,z),xe=K.getProgramCacheKey(Te),Ne=q.programs;q.environment=M.isMeshStandardMaterial?I.environment:null,q.fog=I.fog,q.envMap=(M.isMeshStandardMaterial?Rt:Nt).get(M.envMap||q.environment),q.envMapRotation=q.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",$),Ne=new Map,q.programs=Ne);let Be=Ne.get(xe);if(Be!==void 0){if(q.currentProgram===Be&&q.lightsStateVersion===me)return dl(M,Te),Be}else Te.uniforms=K.getUniforms(M),M.onBeforeCompile(Te,E),Be=K.acquireProgram(Te,xe),Ne.set(xe,Be),q.uniforms=Te.uniforms;let De=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(De.clippingPlanes=ae.uniform),dl(M,Te),q.needsLights=Ph(M),q.lightsStateVersion=me,q.needsLights&&(De.ambientLightColor.value=F.state.ambient,De.lightProbe.value=F.state.probe,De.directionalLights.value=F.state.directional,De.directionalLightShadows.value=F.state.directionalShadow,De.spotLights.value=F.state.spot,De.spotLightShadows.value=F.state.spotShadow,De.rectAreaLights.value=F.state.rectArea,De.ltc_1.value=F.state.rectAreaLTC1,De.ltc_2.value=F.state.rectAreaLTC2,De.pointLights.value=F.state.point,De.pointLightShadows.value=F.state.pointShadow,De.hemisphereLights.value=F.state.hemi,De.directionalShadowMap.value=F.state.directionalShadowMap,De.directionalShadowMatrix.value=F.state.directionalShadowMatrix,De.spotShadowMap.value=F.state.spotShadowMap,De.spotLightMatrix.value=F.state.spotLightMatrix,De.spotLightMap.value=F.state.spotLightMap,De.pointShadowMap.value=F.state.pointShadowMap,De.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=Be,q.uniformsList=null,Be}function ul(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Mr.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function dl(M,I){let z=Se.get(M);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function wh(M,I,z,q,F){I.isScene!==!0&&(I=fe),Xe.resetTextureUnits();let ie=I.fog,me=q.isMeshStandardMaterial?I.environment:null,Te=D===null?E.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ci,xe=(q.isMeshStandardMaterial?Rt:Nt).get(q.envMap||me),Ne=q.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Be=!!z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!z.morphAttributes.position,je=!!z.morphAttributes.normal,ot=!!z.morphAttributes.color,Mt=gi;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Mt=E.toneMapping);let dt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,at=dt!==void 0?dt.length:0,Ue=Se.get(q),pt=f.state.lights;if(ge===!0&&(W===!0||M!==p)){let Zt=M===p&&q.id===S;ae.setState(q,M,Zt)}let Qe=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==pt.state.version||Ue.outputColorSpace!==Te||F.isBatchedMesh&&Ue.batching===!1||!F.isBatchedMesh&&Ue.batching===!0||F.isBatchedMesh&&Ue.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ue.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ue.instancing===!1||!F.isInstancedMesh&&Ue.instancing===!0||F.isSkinnedMesh&&Ue.skinning===!1||!F.isSkinnedMesh&&Ue.skinning===!0||F.isInstancedMesh&&Ue.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ue.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ue.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ue.instancingMorph===!1&&F.morphTexture!==null||Ue.envMap!==xe||q.fog===!0&&Ue.fog!==ie||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ae.numPlanes||Ue.numIntersection!==ae.numIntersection)||Ue.vertexAlphas!==Ne||Ue.vertexTangents!==Be||Ue.morphTargets!==De||Ue.morphNormals!==je||Ue.morphColors!==ot||Ue.toneMapping!==Mt||Ue.morphTargetsCount!==at)&&(Qe=!0):(Qe=!0,Ue.__version=q.version);let oi=Ue.currentProgram;Qe===!0&&(oi=Ho(q,I,F));let qr=!1,ai=!1,kn=!1,mt=oi.getUniforms(),hi=Ue.uniforms;if(ve.useProgram(oi.program)&&(qr=!0,ai=!0,kn=!0),q.id!==S&&(S=q.id,ai=!0),qr||p!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),mt.setValue(w,"projectionMatrix",M.projectionMatrix),mt.setValue(w,"viewMatrix",M.matrixWorldInverse);let ei=mt.map.cameraPosition;ei!==void 0&&ei.setValue(w,he.setFromMatrixPosition(M.matrixWorld)),Le.logarithmicDepthBuffer&&mt.setValue(w,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(w,"isOrthographic",M.isOrthographicCamera===!0),p!==M&&(p=M,ai=!0,kn=!0)}if(F.isSkinnedMesh){mt.setOptional(w,F,"bindMatrix"),mt.setOptional(w,F,"bindMatrixInverse");let Zt=F.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),mt.setValue(w,"boneTexture",Zt.boneTexture,Xe))}F.isBatchedMesh&&(mt.setOptional(w,F,"batchingTexture"),mt.setValue(w,"batchingTexture",F._matricesTexture,Xe),mt.setOptional(w,F,"batchingIdTexture"),mt.setValue(w,"batchingIdTexture",F._indirectTexture,Xe),mt.setOptional(w,F,"batchingColorTexture"),F._colorsTexture!==null&&mt.setValue(w,"batchingColorTexture",F._colorsTexture,Xe));let pi=z.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&re.update(F,z,oi),(ai||Ue.receiveShadow!==F.receiveShadow)&&(Ue.receiveShadow=F.receiveShadow,mt.setValue(w,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(hi.envMap.value=xe,hi.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&I.environment!==null&&(hi.envMapIntensity.value=I.environmentIntensity),ai&&(mt.setValue(w,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&Ch(hi,kn),ie&&q.fog===!0&&ee.refreshFogUniforms(hi,ie),ee.refreshMaterialUniforms(hi,q,B,Z,f.state.transmissionRenderTarget[M.id]),Mr.upload(w,ul(Ue),hi,Xe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Mr.upload(w,ul(Ue),hi,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(w,"center",F.center),mt.setValue(w,"modelViewMatrix",F.modelViewMatrix),mt.setValue(w,"normalMatrix",F.normalMatrix),mt.setValue(w,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Zt=q.uniformsGroups;for(let ei=0,ns=Zt.length;ei<ns;ei++){let Ar=Zt[ei];We.update(Ar,oi),We.bind(Ar,oi)}}return oi}function Ch(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Ph(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,I,z){let q=Se.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Se.get(M.texture).__webglTexture=I,Se.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let z=Se.get(M);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0};let Dh=w.createFramebuffer();this.setRenderTarget=function(M,I=0,z=0){D=M,R=I,L=z;let q=!0,F=null,ie=!1,me=!1;if(M){let xe=Se.get(M);if(xe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(w.FRAMEBUFFER,null),q=!1;else if(xe.__webglFramebuffer===void 0)Xe.setupRenderTarget(M);else if(xe.__hasExternalTextures)Xe.rebindTextures(M,Se.get(M.texture).__webglTexture,Se.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let De=M.depthTexture;if(xe.__boundDepthTexture!==De){if(De!==null&&Se.has(De)&&(M.width!==De.image.width||M.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(M)}}let Ne=M.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(me=!0);let Be=Se.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Be[I])?F=Be[I][z]:F=Be[I],ie=!0):M.samples>0&&Xe.useMultisampledRTT(M)===!1?F=Se.get(M).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[z]:F=Be,T.copy(M.viewport),P.copy(M.scissor),N=M.scissorTest}else T.copy(be).multiplyScalar(B).floor(),P.copy(H).multiplyScalar(B).floor(),N=de;if(z!==0&&(F=Dh),ve.bindFramebuffer(w.FRAMEBUFFER,F)&&q&&ve.drawBuffers(M,F),ve.viewport(T),ve.scissor(P),ve.setScissorTest(N),ie){let xe=Se.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+I,xe.__webglTexture,z)}else if(me){let xe=I;for(let Ne=0;Ne<M.textures.length;Ne++){let Be=Se.get(M.textures[Ne]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ne,Be.__webglTexture,z,xe)}}else if(M!==null&&z!==0){let xe=Se.get(M.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,xe.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(M,I,z,q,F,ie,me,Te=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe){ve.bindFramebuffer(w.FRAMEBUFFER,xe);try{let Ne=M.textures[Te],Be=Ne.format,De=Ne.type;if(!Le.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-q&&z>=0&&z<=M.height-F&&(M.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Te),w.readPixels(I,z,q,F,we.convert(Be),we.convert(De),ie))}finally{let Ne=D!==null?Se.get(D).__webglFramebuffer:null;ve.bindFramebuffer(w.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(M,I,z,q,F,ie,me,Te=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Se.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(xe=xe[me]),xe)if(I>=0&&I<=M.width-q&&z>=0&&z<=M.height-F){ve.bindFramebuffer(w.FRAMEBUFFER,xe);let Ne=M.textures[Te],Be=Ne.format,De=Ne.type;if(!Le.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,je),w.bufferData(w.PIXEL_PACK_BUFFER,ie.byteLength,w.STREAM_READ),M.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Te),w.readPixels(I,z,q,F,we.convert(Be),we.convert(De),0);let ot=D!==null?Se.get(D).__webglFramebuffer:null;ve.bindFramebuffer(w.FRAMEBUFFER,ot);let Mt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await uc(w,Mt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,je),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,ie),w.deleteBuffer(je),w.deleteSync(Mt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,z=0){let q=Math.pow(2,-z),F=Math.floor(M.image.width*q),ie=Math.floor(M.image.height*q),me=I!==null?I.x:0,Te=I!==null?I.y:0;Xe.setTexture2D(M,0),w.copyTexSubImage2D(w.TEXTURE_2D,z,0,0,me,Te,F,ie),ve.unbindTexture()};let Lh=w.createFramebuffer(),Uh=w.createFramebuffer();this.copyTextureToTexture=function(M,I,z=null,q=null,F=0,ie=null){ie===null&&(F!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=F,F=0):ie=0);let me,Te,xe,Ne,Be,De,je,ot,Mt,dt=M.isCompressedTexture?M.mipmaps[ie]:M.image;if(z!==null)me=z.max.x-z.min.x,Te=z.max.y-z.min.y,xe=z.isBox3?z.max.z-z.min.z:1,Ne=z.min.x,Be=z.min.y,De=z.isBox3?z.min.z:0;else{let pi=Math.pow(2,-F);me=Math.floor(dt.width*pi),Te=Math.floor(dt.height*pi),M.isDataArrayTexture?xe=dt.depth:M.isData3DTexture?xe=Math.floor(dt.depth*pi):xe=1,Ne=0,Be=0,De=0}q!==null?(je=q.x,ot=q.y,Mt=q.z):(je=0,ot=0,Mt=0);let at=we.convert(I.format),Ue=we.convert(I.type),pt;I.isData3DTexture?(Xe.setTexture3D(I,0),pt=w.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Xe.setTexture2DArray(I,0),pt=w.TEXTURE_2D_ARRAY):(Xe.setTexture2D(I,0),pt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,I.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,I.unpackAlignment);let Qe=w.getParameter(w.UNPACK_ROW_LENGTH),oi=w.getParameter(w.UNPACK_IMAGE_HEIGHT),qr=w.getParameter(w.UNPACK_SKIP_PIXELS),ai=w.getParameter(w.UNPACK_SKIP_ROWS),kn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,dt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,dt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ne),w.pixelStorei(w.UNPACK_SKIP_ROWS,Be),w.pixelStorei(w.UNPACK_SKIP_IMAGES,De);let mt=M.isDataArrayTexture||M.isData3DTexture,hi=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let pi=Se.get(M),Zt=Se.get(I),ei=Se.get(pi.__renderTarget),ns=Se.get(Zt.__renderTarget);ve.bindFramebuffer(w.READ_FRAMEBUFFER,ei.__webglFramebuffer),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let Ar=0;Ar<xe;Ar++)mt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Se.get(M).__webglTexture,F,De+Ar),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Se.get(I).__webglTexture,ie,Mt+Ar)),w.blitFramebuffer(Ne,Be,me,Te,je,ot,me,Te,w.DEPTH_BUFFER_BIT,w.NEAREST);ve.bindFramebuffer(w.READ_FRAMEBUFFER,null),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(F!==0||M.isRenderTargetTexture||Se.has(M)){let pi=Se.get(M),Zt=Se.get(I);ve.bindFramebuffer(w.READ_FRAMEBUFFER,Lh),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,Uh);for(let ei=0;ei<xe;ei++)mt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pi.__webglTexture,F,De+ei):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,pi.__webglTexture,F),hi?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Zt.__webglTexture,ie,Mt+ei):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Zt.__webglTexture,ie),F!==0?w.blitFramebuffer(Ne,Be,me,Te,je,ot,me,Te,w.COLOR_BUFFER_BIT,w.NEAREST):hi?w.copyTexSubImage3D(pt,ie,je,ot,Mt+ei,Ne,Be,me,Te):w.copyTexSubImage2D(pt,ie,je,ot,Ne,Be,me,Te);ve.bindFramebuffer(w.READ_FRAMEBUFFER,null),ve.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else hi?M.isDataTexture||M.isData3DTexture?w.texSubImage3D(pt,ie,je,ot,Mt,me,Te,xe,at,Ue,dt.data):I.isCompressedArrayTexture?w.compressedTexSubImage3D(pt,ie,je,ot,Mt,me,Te,xe,at,dt.data):w.texSubImage3D(pt,ie,je,ot,Mt,me,Te,xe,at,Ue,dt):M.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,ie,je,ot,me,Te,at,Ue,dt.data):M.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,ie,je,ot,dt.width,dt.height,at,dt.data):w.texSubImage2D(w.TEXTURE_2D,ie,je,ot,me,Te,at,Ue,dt);w.pixelStorei(w.UNPACK_ROW_LENGTH,Qe),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,oi),w.pixelStorei(w.UNPACK_SKIP_PIXELS,qr),w.pixelStorei(w.UNPACK_SKIP_ROWS,ai),w.pixelStorei(w.UNPACK_SKIP_IMAGES,kn),ie===0&&I.generateMipmaps&&w.generateMipmap(pt),ve.unbindTexture()},this.initRenderTarget=function(M){Se.get(M).__webglFramebuffer===void 0&&Xe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xe.setTextureCube(M,0):M.isData3DTexture?Xe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xe.setTexture2DArray(M,0):Xe.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){R=0,L=0,D=null,ve.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Gm=Float32Array.from({length:4096},(i,e)=>{let t=e/4095;return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}),es=class{constructor(e){this.canvas=e,this.vp=new Ye,this.frustum=new fi,this.mx=new Ye,this.meshes=new Map,this.maps=new Map,this.drawList=[],this.scale=1,this.quality=new nc}async init(){let e;try{e=this.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}if(e)this.gpu=new Bo({canvas:this.canvas,context:e,alpha:!0,antialias:!0}),this.gpu.setClearColor(0,0);else{this.ctx=this.canvas.getContext("2d",{desynchronized:!0}),this.scale=.83,this.quality.level=1;let t=await(await fetch("./lib/raster.wasm")).arrayBuffer(),{instance:r}=await WebAssembly.instantiate(t,{env:{abort(){throw Error("Renderer error")}}});this.cpu=r.exports,this.heap=this.cpu.base()+128,this.base=this.alloc(96e4*8),this.tmp=this.alloc(18e3*80+256),this.mat=this.alloc(64),this.checkpoint=this.heap}this.resize(),document.body.classList.toggle("economy",this.quality.level<2)}clearScene(){this.meshes.clear(),this.maps.clear(),this.drawList.length=0,this.cpu&&(this.heap=this.checkpoint),this.gpu?.renderLists.dispose()}alloc(e){let t=this.heap;return this.heap+=Math.ceil(e/8)*8,this.heap>this.cpu.memory.buffer.byteLength&&this.cpu.memory.grow(Math.max(64,Math.ceil((this.heap-this.cpu.memory.buffer.byteLength)/65536))),t}resize(){let e=Math.min(devicePixelRatio,this.cpu?1.25:this.quality.density,Math.sqrt((this.cpu?65e4:192e4)/innerWidth/innerHeight))*this.scale;this.ratio=e;let t=Math.round(innerWidth*e),r=Math.round(innerHeight*e);this.gpu?this.gpu.setSize(t,r,!1):(this.canvas.width=t,this.canvas.height=r),this.image=null,this.slow=0,this.fast=0}adapt(e){this.quality.update(e)&&(this.cpu&&(this.scale=[.65,.83,.91,1][this.quality.level]),document.body.classList.toggle("economy",this.quality.level<2),this.resize())}upload(e){let t=e.geometry,r=e.material.map,n=t.id*1e4+e.material.id,o=this.meshes.get(n);if(o){if(t.userData.revision)return t.userData.revision!==o.revision&&(new Float32Array(this.cpu.memory.buffer,o.v,t.userData.source.length).set(t.userData.source),new Uint32Array(this.cpu.memory.buffer,o.i,t.index.count).set(t.index.array),o.revision=t.userData.revision,o.n=Math.min(t.index.count,t.drawRange.count)),o;let g=t.attributes.color;if(o.version!==g.version){let _=new Float32Array(this.cpu.memory.buffer,o.v,o.count*8),h=t.userData.glints;for(let x=0;x<(h?h.length/3:o.count);x++){let m=h?h[x*3]:x;for(let f=0;f<3;f++)_[m*8+3+f]=Math.round(Gm[Et(g.array[m*3+f]*4095|0,0,4095)]*255)}o.version=g.version}return o}let a=null;if(r&&(a=this.maps.get(r.id),!a)){let g=r.image,_=document.createElement("canvas"),h=_.width=g.width,x=_.height=g.height;if(h&h-1||x&x-1)throw Error("WASM texture must be a power of two");let m=_.getContext("2d");m.drawImage(g,0,0);let f=this.alloc(h*x*4);new Uint8Array(this.cpu.memory.buffer,f,h*x*4).set(m.getImageData(0,0,h,x).data),a={addr:f,w:h,h:x},this.maps.set(r.id,a)}let s=t.userData.source,c=s.length/8,l=t.index.array,u=this.alloc(s.byteLength),d=this.alloc(l.length*4);return new Float32Array(this.cpu.memory.buffer,u,s.length).set(s),new Uint32Array(this.cpu.memory.buffer,d,l.length).set(l),o={v:u,count:c,i:d,revision:t.userData.revision,n:Math.min(l.length,t.drawRange.count),tex:a,map:r?.id,version:0},this.meshes.set(n,o),t.attributes.color.version?this.upload(e):o}render(e,t){if(this.gpu){this.gpu.render(e,t),this.calls=this.gpu.info.render.calls,this.tris=this.gpu.info.render.triangles;return}let r=this.cpu,n=this.canvas.width,o=this.canvas.height;e.updateMatrixWorld(),t.updateMatrixWorld(),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.vp),this.drawList.length=0,e.traverseVisible(a=>{a.isMesh&&(!a.frustumCulled||this.frustum.intersectsObject(a))&&this.drawList.push(a)}),this.drawList.sort((a,s)=>a.renderOrder-s.renderOrder||a.geometry.boundingSphere.center.distanceToSquared(t.position)-s.geometry.boundingSphere.center.distanceToSquared(t.position)),r.start(n,o,e.fog.color.getHex(),e.fog.far,this.base),this.tris=0,this.calls=this.drawList.length;for(let a of this.drawList){let{v:s,count:c,i:l,n:u,tex:d}=this.upload(a);this.tris+=u/3,this.mx.multiplyMatrices(this.vp,a.matrixWorld),new Float32Array(r.memory.buffer,this.mat,16).set(this.mx.elements),r.draw(this.mat,s,c,l,u,this.tmp,d?.addr||0,d?.w||1,d?.h||1)}(!this.image||!this.image.data.byteLength)&&(this.image=new ImageData(new Uint8ClampedArray(r.memory.buffer,this.base,n*o*4),n,o)),this.ctx.putImageData(this.image,0,0)}};function bi(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var Er,ts,Hm=i=>new Promise((e,t)=>{let r=new Image;r.onload=()=>e(r),r.onerror=t,r.src="./assets/"+i});function Tr(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function kr(i,e=!1){let t=null;return i&&(t=new Or(i),t.colorSpace=xt,t.wrapS=t.wrapT=wr,t.anisotropy=4),new rr({map:t,side:Wt,vertexColors:!0,transparent:e,depthWrite:!e,alphaTest:e?.02:0,forceSinglePass:!0})}function Vm(i){let e=Tr(512,512),t=bi(3962);for(let d=0;d<2;d++)for(let g=0;g<2;g++)e.drawImage(i,g*256,d*256,256,256);let r=e.getImageData(0,0,512,512),n=r.data,o=Tr(512,512),a=o.createImageData(512,512),s=a.data,c=d=>Math.exp(-d*d),l=Float32Array.from({length:512},()=>t()-.5),u=Float32Array.from({length:512},()=>t()-.5);for(let d=0;d<512;d++){let g=d*Math.PI/256,_=u[d]*.019+.005*Math.sin(g*23);for(let h=0;h<512;h++){let x=(d*512+h)*4,m=h/256-1,f=Math.abs(m),A=l[h],y=c((f-.11)/.081)*.13+.14*c(f/.33),E=t()-.5,R=((n[x]*.26+n[x+1]*.53+n[x+2]*.21)*.81+28+E*12+A*3.5)*(1-y-.23*f**6),L=f>.73&&t()<.033?t()*22:0;n[x]=R*.93-L,n[x+1]=R*.96-L,n[x+2]=R*1.08-L,n[x+3]=255;let D=m+_+E*.013,S=.66+.22*Math.sin(19*m+4*Math.sin(2*g))+.12*Math.sin(61*m-4*Math.cos(g*3)),p=(.79+u[d]*.4+E*.36+A*.23)*(.62+.38*S),T=c((D+.69)/.045)*104+c((D+.68)/.17)*46+c((D-.39)/.12)*21,P=c((D-.72)/.07)*83+c((D-.72)/.23)*46+c((D+.32)/.096)*23,N=R*.87+16*S+12;s[x]=.9*N+p*(.68*T+P),s[x+1]=1.04*N+p*(.9*T+.9*P),s[x+2]=1.26*N+p*(1.18*T+.72*P),s[x+3]=255}}return e.putImageData(r,0,0),o.putImageData(a,0,0),[e.canvas,o.canvas]}function Ni(i,e,t,r=91,n=512,o=128,a="Arial"){let s=Tr(n,o);return s.fillStyle=e,s.fillRect(0,0,n,o),s.fillStyle=t,s.textBaseline="middle",s.textAlign="center",s.font="900 italic "+r+"px "+a,s.fillText(i,n/2,o*.535,n*.89),s.canvas}function zm(i){let e=Wi[i.team],t=e.title.toUpperCase(),r="#"+e.color.toString(16).padStart(6,"0"),n=[2,6,7,9].includes(i.team)?"#10121c":"#ffffff",o=Pt.id==="yas"?"ETIHAD":Pt.id==="sepang"?"SEPANG":Pt.id==="monza"?"ITALIA":"SPIELBERG",a=Tr(2048,2048),s=(h,x,m)=>a.drawImage(h,x,m);s(Ni(o,"#181523","#fff4da",87),0,0),s(Ni(Pt.country.toUpperCase(),"#146693","#ffffff",77),512,0),s(Ni(Pt.title.toUpperCase(),"#0f5266","#6bffff",76),1024,0),s(Ni("APEX  20","#da071f","#fff",82),1536,0),ha(a,e,"wing",0,128,512,128,i.number),s(Ni(i.number,r,n,122,256,128,"Speed"),512,128),s(Ni("DRS","#00e6b8","#052932",94,256,128),768,128);for(let h=0;h<4;h++)s(Ni(["50","100","150","PIT"][h],"#eeeef6","#171623",94,256),1024+h*256,128);a.fillStyle="#181c2b",a.fillRect(0,256,1024,512);let c=["#eeceab","#1396bb","#26547b","#f44e39","#bbb5d6","#f4af25","#303442","#434979","#976a60","#eeeee2"];for(let h=0;h<22;h++){let x=257+h*23;a.fillStyle="#475376",a.fillRect(0,x+19,1024,4);for(let m=0;m<86;m++){let f=m*12+Er()*3;m%22<2||Er()<.1||(a.fillStyle=c[Math.floor(Er()*c.length)],a.fillRect(f,x+7,10,12),a.fillStyle=Er()>.65?"#ac745b":"#d4af97",a.fillRect(f+2,x+3,6,6),a.fillStyle="#272637",a.fillRect(f+2,x+2,6,3))}}for(let h=0;h<4;h++){let x=h*264;a.fillStyle="#343d51",a.fillRect(x,256,22,512);for(let m=264;m<760;m+=12)a.fillStyle="#8492a3",a.fillRect(x,m,22,3),a.fillStyle="#ffc976",a.fillRect(x+3,m,4,3);a.fillStyle="#121727",a.fillRect(x,516,46,39),a.fillStyle="#6ff0d4",a.fillRect(x+13,520,18,5)}let l=a.createLinearGradient(0,256,0,768);for(let[h,x]of[[0,"#090e28d9"],[.34,"#1820377c"],[.56,"#1b1f385c"],[1,"#17162a3a"]])l.addColorStop(h,x);a.fillStyle=l,a.fillRect(0,256,1024,512);for(let h=0;h<2;h++){let x=1024+512*h;a.fillStyle="#182336",a.fillRect(x,256,512,512);for(let m=258;m<758;m+=25)for(let f=x+1;f<x+506;f+=20)a.fillStyle=Er()<(h?.68:.3)?["#ffd599","#efab71","#fff1c4","#85bedf"][Er()*4|0]:["#3a455e","#303149","#1a2c43","#62647b"][Er()*4|0],a.fillRect(f,m,16,16)}for(let h=0;h<2;h++){let x=256+256*h,m=1536,f=a.createLinearGradient(0,x,0,x+256);for(let[A,y]of[[0,"#111629"],[.13,"#34364b"],[.2,"#f1c291"],[.24,"#fff6db"],[.27,"#7a7475"],[.54,"#485574"],[1,"#192137"]])f.addColorStop(A,y);a.fillStyle=f,a.fillRect(m,x,512,256);for(let A=0;A<8;A++){let y=m+A*64;a.fillStyle=["#111d3677","#b2daf326","#13152938","#fff58e19"][(A+2*h)%4],a.fillRect(y,x,64,256),a.fillStyle="#10172c",a.fillRect(y,x,5,256),a.fillStyle="#cce4ff4d",a.fillRect(y+5,x,2,256),a.fillStyle="#182038",a.fillRect(y+14,x+159,34,57)}a.fillStyle="#1c2539ba",a.fillRect(m,x+167,512,89),a.fillStyle="#e2e7ecb5",a.fillRect(m,x+165,512,4),a.fillStyle="#86f0ff",a.fillRect(m,x+238,512,4)}let u=a.createLinearGradient(0,768,0,1024);u.addColorStop(0,"#17223c"),u.addColorStop(.32,"#586684"),u.addColorStop(.56,"#242839"),u.addColorStop(.84,"#171a2c"),u.addColorStop(1,"#827f8a"),a.fillStyle=u,a.fillRect(0,768,1024,256);for(let h=0;h<5;h++){let x=h*205,m=[r,"#1447cb","#11ab9e","#ff7613","#b42539"][h];a.fillStyle="#b7bcc6",a.fillRect(x,768,11,256),a.fillStyle="#101521",a.fillRect(x+11,768,194,47),a.fillStyle=m,a.fillRect(x+11,773,194,36),a.fillStyle="#f8f9ff",a.font="bold 24px Arial",a.textAlign="left",a.fillText("0"+(h+1),x+22,801);for(let f=0;f<3;f++)a.fillStyle="#ffffff",a.fillRect(x+22+f*13,819+f*13,168-f*26,5),a.fillStyle="#ffffff36",a.fillRect(x+24+f*13,815+f*13,164-f*26,13);for(let f of[x+20,x+141]){a.fillStyle="#0e1422",a.fillRect(f,883,53,116),a.fillStyle=m,a.fillRect(f+4,887,45,11),a.fillStyle="#a2d5ef",a.fillRect(f+6,907,41,23);for(let A=0;A<4;A++)a.fillStyle="#464c64",a.fillRect(f+5,947+10*A,43,3)}}let d=a.createLinearGradient(0,768,0,1024);d.addColorStop(0,"#6b2fd5"),d.addColorStop(.52,"#f344d2"),d.addColorStop(1,"#71277b"),a.save(),a.beginPath(),a.rect(1024,768,1024,256),a.clip(),a.fillStyle=d,a.fillRect(1024,768,1024,256),a.strokeStyle="#ffbbff",a.lineWidth=4,a.beginPath();for(let h=0;h<26;h++){let x=1024+h*52;a.moveTo(x,768),a.lineTo(x-160,1024),a.moveTo(x-210,768),a.lineTo(x-50,1024)}a.stroke(),a.restore(),a.clearRect(0,1024,2048,1024),a.strokeStyle="#273449a0",a.beginPath(),a.lineWidth=1.5;for(let h=-512;h<1024;h+=24)a.moveTo(h,1024),a.lineTo(h+512,1536),a.moveTo(h+512,1024),a.lineTo(h,1536);a.stroke();for(let h=0;h<=1024;h+=256)a.fillStyle="#3c3a4b",a.fillRect(h,1024,8,512);for(let h=1024;h<1536;h+=128)a.fillStyle="#272939",a.fillRect(0,h,1024,4);a.clearRect(1024,1024,1024,512);function g(h,x,m){let f=a.createRadialGradient(h,x,0,h,x,252);m.forEach(([A,y])=>f.addColorStop(A,y)),a.fillStyle=f,a.fillRect(h-255,x-255,510,510)}g(1280,1280,[[0,"#080512f7"],[.59,"#0c0714dd"],[.78,"#100a1a99"],[1,"#08061100"]]),g(1792,1280,[[0,"#fff9df"],[.1,"#ffde95be"],[.34,"#ffac3926"],[1,"#ffba7300"]]);for(let h of[!1,!0]){a.save(),h?(a.translate(896,1664),a.scale(.5,.5)):a.translate(256,1792);for(let[x,m]of[[249,"#15131a"],[225,h?"#edeff2":"#eb1723"],[217,"#171720"],[165,"#494753"],[160,"#090a10"],[141,"#262530"],[125,"#18171e"],[48,"#101319"],[29,"#d5a225"],[18,"#121112"]])a.fillStyle=m,a.beginPath(),a.arc(0,0,x,0,Math.PI*2),a.fill();a.font="italic 900 40px Arial",a.textAlign="center",a.fillStyle=h?"#eeeeee":"#fd443a";for(let x=0;x<2;x++){a.save(),a.rotate(-.36);for(let m of"P ZERO")a.fillText(m,0,-173),a.rotate(.15);a.restore(),a.rotate(Math.PI)}a.restore()}s(Ni(i.name,"#202534",e.light,99,256,132,"Speed"),512,1536),s(Ni(i.number,r,n,201,256,252,"Speed"),512,1668),s(Ni((e.id===0?"SCUDERIA ":"")+t+"   /   "+i.name,r,n,91,1024),1024,1536),Vo.forEach((h,x)=>ha(a,Wi[h.team],"wing",...pa(x),h.number)),s(Ni("PIT LANE   /   80","#151927","#fff",94,1024),1024,1664);let _=bi(288);for(let h=512;h<766;h++){let x=(.22+_()*.36)*Math.sin((h-512)*Math.PI/254)**.45;a.fillStyle="rgba(8,9,14,"+x+")",a.fillRect(h,1921+_()*21,1,85+_()*22)}return a.canvas}function km(){let i=Tr(256,128),e=i.createLinearGradient(0,0,0,128);for(let[r,n]of[[0,"#869bc1"],[.38,"#d5e3fc"],[.5,"#c4c2ce"],[.51,"#303444"],[1,"#191b21"]])e.addColorStop(r,n);i.fillStyle=e,i.fillRect(0,0,256,128);for(let r=0;r<256;r+=24)i.fillStyle="#ffffff",i.fillRect(r,25,16,10),i.fillStyle="#f7ebd1",i.fillRect(r+7,56,4,5);let t=new Or(i.canvas);return t.colorSpace=xt,t.mapping=Rr,new Uo({metalness:.48,roughness:.26,vertexColors:!0,envMap:t,envMapIntensity:1.05,side:Wt})}async function gh(i,e=!1){ts||(ts=Promise.all(["clean.webp","carbon.webp","track.webp","sky.webp"].map(Hm)).catch(m=>{throw ts=null,m}));let[t,r,n,o]=await ts;Er=bi(286);let a=e?1536:1024,s=zm(i),c=Tr(a,a);c.drawImage(s,0,0,a,a),s.width=s.height=1;let l=kr(c.canvas),u=l.clone();u.transparent=!0,u.depthWrite=!1,u.alphaTest=.02,u.map=l.map;let d=Tr(512,512);d.drawImage(r,0,0,512,512);let[g,_]=Vm(t),h=Tr(1024,512);lc(h,Wi[i.team],i.number);let x=e?km():kr();return x.map=new Or(h.canvas),x.map.colorSpace=xt,x.map.anisotropy=4,{plain:kr(),skin:x,road:kr(g),wet:kr(_),carbon:kr(d.canvas),track:kr(n),decal:l,alpha:u,sky:o,paint:e?x:null}}function wt(i,e,t,r){return[(i+2)/2048,1-(e+r-2)/2048,(i+t-2)/2048,1-(e+2)/2048]}var rt={rubber:wt(512,1921,256,126),ads:[0,1,2,3].map(i=>wt(512*i,0,512,128)),wing:wt(0,128,512,128),num:wt(512,128,256,128),drs:wt(768,128,256,128),dist:[0,1,2,3].map(i=>wt(1024+256*i,128,256,128)),crowd:wt(0,256,1024,512),glass:wt(1024,256,512,512),hotel:wt(1536,256,512,512),garage:wt(0,768,1024,256),shell:wt(1024,768,1024,256),fence:wt(0,1024,1024,512),shadow:wt(1024,1024,512,512),glow:wt(1536,1024,512,512),wheel:wt(0,1536,512,512),hardWheel:wt(768,1536,256,256),shield:wt(512,1536,256,384),team:wt(1024,1536,1024,128),pit:wt(1024,1664,1024,128)};function $s(i){return{data:Float32Array.from(i.data),index:Uint16Array.from(i.idx)}}var Js=Float32Array.from({length:256},(i,e)=>new Ee(e<<16).r);function _h(i,e,t,r){let n=Math.max(1,...i.map(g=>g[e].data.length/8)),o=Math.max(3,...i.map(g=>g[e].index.length)),a=new zt,s=(g,_)=>new St(g,_).setUsage(sr),c=s(new Float32Array(n*3),3),l=s(new Float32Array(n*3),3),u=s(new Float32Array(n*2),2);a.setAttribute("position",c),a.setAttribute("color",l),a.setAttribute("uv",u),a.setIndex(s(new Uint16Array(o),1)),r&&(a.userData.source=new Float32Array(n*8)),a.boundingSphere=new Xt(new O,105);let d=new ht(a,t);return d.renderOrder=t.transparent?2:0,{mesh:d,assign(g){let{data:_,index:h}=g[e],x=_.length/8;if(r)a.userData.source.set(_),a.userData.revision=(a.userData.revision||0)+1;else{for(let f=0;f<x;f++){let A=f*8;c.setXYZ(f,_[A],_[A+1],_[A+2]),l.setXYZ(f,Js[_[A+3]],Js[_[A+4]],Js[_[A+5]]),u.setXY(f,_[A+6],_[A+7])}c.needsUpdate=l.needsUpdate=u.needsUpdate=!0}a.index.array.set(h),a.index.needsUpdate=!0,a.setDrawRange(0,h.length);let m=g.p;a.boundingSphere.center.set(m.x,m.y,m.z)}}}function xh(i,e,t,r){let n=Array.from({length:10},()=>{let a=_h(t,"foliage",e.plain,r),s=_h(t,"fences",e.alpha,r);return i.add(a.mesh,s.mesh),{opaque:a,alpha:s,page:null}}),o=0;return function(s,c,l){let u=Math.max(l.near+115,Math.abs(c)/3.6*3+170);for(let g of n){let _=g.page;if(_){let h=Pi(_.s-s);(h<-160||h>u+96)&&(_.slot=null,g.page=null,g.opaque.mesh.visible=g.alpha.mesh.visible=!1)}}let d=0;for(let g of t){let _=Pi(g.s-s);if(!(_<-160||_>u+96)){if(!g.slot&&_<=u){let h;for(let x=0;x<n.length;x++){let m=n[o];if(o=(o+1)%n.length,!m.page){h=m;break}}if(!h)continue;g.slot=h,h.page=g,h.opaque.assign(g),h.alpha.assign(g)}if(g.slot){let h=_>-75&&_<l.near+48;g.slot.opaque.mesh.visible=h&&g.foliage.index.length>0,g.slot.alpha.mesh.visible=h&&g.fences.index.length>0,h&&d++}}}return d}}var Ve=16777215,Wm=[0,0,1,1],Xm=Array.from({length:256},(i,e)=>new Ee().setRGB(e/255,0,0,xt).r);function nt(i,e){return Math.min(255,(i>>16)*e|0)<<16|Math.min(255,(i>>8&255)*e|0)<<8|Math.min(255,(i&255)*e|0)}var bt=(i,e,t,r)=>[i[0]+e,i[1]+t,i[2]+r],ct=class{constructor(){this.data=[],this.idx=[]}v(e,t,r=0,n=0){let o=this.data.length/8;return this.data.push(...e,t>>16,t>>8&255,t&255,r,n),o}quad(e,t,r,n,o,a=Wm){let s=Array.isArray(o),[c,l,u,d]=a,g=this.v(e,s?o[0]:o,c,l);this.v(t,s?o[1]:o,u,l),this.v(r,s?o[2]:o,u,d),this.v(n,s?o[3]:o,c,d),this.idx.push(g,g+1,g+2,g,g+2,g+3)}tri(e,t,r,n){let o=this.v(e,n);this.v(t,n),this.v(r,n),this.idx.push(o,o+1,o+2)}box(e,t,r,n,o,a,s){let c=n*.5,l=a*.5,u=o*.5,d=[e-c,t-u,r+l],g=[e+c,t-u,r+l],_=[e+c,t-u,r-l],h=[e-c,t-u,r-l],x=bt(d,0,o,0),m=bt(g,0,o,0),f=bt(_,0,o,0),A=bt(h,0,o,0);this.quad(d,g,m,x,nt(s,.88)),this.quad(_,h,A,f,nt(s,.76)),this.quad(g,_,f,m,nt(s,.68)),this.quad(h,d,x,A,nt(s,.93)),this.quad(x,m,f,A,nt(s,1.16)),this.quad(d,g,_,h,nt(s,.45))}rod(e,t,r,n,o=5,a=r){let s=new O(...t).sub(new O(...e)).normalize(),c=new O(Math.abs(s.y)>.96?1:0,Math.abs(s.y)>.96?0:1,0).cross(s).normalize(),l=s.clone().cross(c),u,d;for(let g=0;g<=o;g++){let _=g/o*6.2831853,h=c.clone().multiplyScalar(Math.cos(_)).addScaledVector(l,Math.sin(_)),x=bt(e,h.x*r,h.y*r,h.z*r),m=bt(t,h.x*a,h.y*a,h.z*a);g&&this.quad(u,x,m,d,nt(n,.89+.28*h.y-.16*h.x)),u=x,d=m}}mesh(e){if(!this.data.length)return null;let t=this.data.length/8,r=new Float32Array(t*3),n=new Float32Array(t*3),o=new Float32Array(t*2);for(let s=0;s<t;s++){let c=s*8;for(let l=0;l<3;l++)r[s*3+l]=this.data[c+l],n[s*3+l]=Xm[this.data[c+l+3]];o[s*2]=this.data[c+6],o[s*2+1]=this.data[c+7]}let a=new zt;return a.setAttribute("position",new St(r,3)),a.setAttribute("color",new St(n,3)),a.setAttribute("uv",new St(o,2)),a.setIndex(this.idx),a.computeBoundingSphere(),a.userData.source=Float32Array.from(this.data),new ht(a,e)}};function Wr(i,e){let t=new Kt;for(let r in e){let n=i[r],o=e[r].mesh(n);o&&(o.renderOrder=n.transparent?2:0,t.add(o))}return t}function vh(i,e,t){let r=i.geometry,n=new Fr(r,e,t);return n.instanceMatrix.setUsage(sr),n.frustumCulled=!1,n}var Bn=Math.PI,Hn=4473431,il=12300986,is=1645618,At,br,Gn=16774100,J=(i,e,t,r=0)=>[i.x-e*i.fz+r*i.fx,i.y+t-e*(i.bank||0),i.z+e*i.fx+r*i.fz],yt=(i,e,t,r,n,o,a,s)=>i.quad(J(e,r,o),J(e,n,o),J(t,n,o),J(t,r,o),a,s);function ui(i,e,t,r,n,o,a,s,c=0){i.quad(J(e,t-r/2,n,c),J(e,t+r/2,n,c),J(e,t+r/2,n+o,c),J(e,t-r/2,n+o,c),a,s)}function ri(i,e,t,r,n,o,a,s){r>0&&([e,t]=[t,e]),i.quad(J(e,r,n),J(t,r,n),J(t,r,n+o),J(e,r,n+o),a,s)}function qm(){let i=new Map,e=40;function t(r,n){let o=Math.floor(r.x/e)*1e3+Math.floor(r.z/e);i.has(o)||i.set(o,[]),i.get(o).push({x:r.x,z:r.z,r:n})}for(let r=0;r<Ct;r+=2)t(Pe(r),12.25),(r>lr-23||r<224)&&t(Pe(r,15.5),6.3);return([r,n,o],a=0)=>{let s=a+13;for(let c=Math.floor((r-s)/e);c<=Math.floor((r+s)/e);c++)for(let l=Math.floor((o-s)/e);l<=Math.floor((o+s)/e);l++){let u=i.get(c*1e3+l);if(u){for(let d of u)if((d.x-r)**2+(d.z-o)**2<(d.r+a)**2)return!1}}return!0}}function Qs(i,e,t,r,n){let o=J(e,t,-1),a=J(e,t,r);i.rod(o,a,.21,5259317,4,.13);let s=n?[2113598,2773320,3498327]:[2706486,4420168,6656082],c=r*(n?.24:.35);if(n)for(let l=0;l<3;l++)i.rod(J(e,t,r*(.22+l*.21)),J(e,t,r*(.66+l*.22)),c*(1-.18*l),s[l],6,.065);else{i.rod(J(e,t,r*.36),J(e,t,r*.75),c*.39,s[0],6,c),i.rod(J(e,t,r*.75),a,c,s[1],6,c*.53),i.rod(a,J(e,t,r*1.1),c*.53,s[2],6,.02);for(let l of[-1,1]){let u=J(e,t+c*l*.64,r*.73);i.rod(J(e,t,r*.45),u,c*.39,s[0],5,c*.59),i.rod(u,J(e,t+c*l*.59,r*(.89+.08*l)),c*.59,s[1],5,c*.09)}}}function Sh(i,e,t,r){let n=J(e,t,-1),o=J(e,t+1,r);i.rod(n,o,.225,6897972,5,.145);for(let a=0;a<11;a++){let s=2.4+At()*1.85,c=a*Bn*2/11,l=Math.sin(c),u=Math.cos(c),d=.55,g=bt(o,l*s,At()*2.7-1.8,u*s),_=bt(o,l*s*.51-d*u,1.2+At()*.45,u*s*.51+d*l),h=bt(_,d*u*2,-.17,-d*l*2),x=bt(_,d*u,.19,-d*l),m=[1523520,3498314,2110777,4285002,2242355][a%5];i.tri(o,_,x,m),i.tri(x,_,g,nt(m,.84)),i.tri(o,x,h,nt(m,1.2)),i.tri(h,x,g,m)}}function el(i,e,t,r){let n=Math.sign(r);i.rod(J(t,r,0),J(t,r,16),.142,6710138,5,.084),i.rod(J(t,r,15),J(t,r-n*1.33,16),.092,Hn,4),ui(i,t,r-1*n,3.9,15.84,1.48,is);for(let o=0;o<2;o++)ui(i,t,r-n,3.76,16+o*.61,.49,Gn,void 0,-.04);return ui(e,t,r-n,9.9,12.4,8.6,Ve,rt.glow,-.17),J(t,r-n,16.55,-.17)}function Mh(i,e,t,r,n,o){for(let a=0;a<n;a++){let s=Pe(t+a*20),c=Pe(t+(a+1)*20),l=Math.sign(r),u=r+l*13,d=J(Pe(t+a*20+10),r+6*l,0),g=0;for(let E of[s,c])for(let C of[r-4*l,u+3*l]){let R=J(E,C,0);g=Math.max(g,Math.hypot(d[0]-R[0],d[2]-R[2]))}if(!o(d,g+.35))continue;i.quad(J(s,r,-.8),J(c,r,-.8),J(c,r,3),J(s,r,3),6775419),e.quad(J(s,r,3),J(c,r,3),J(c,u,12),J(s,u,12),Ve,rt.crowd),i.quad(J(s,u,0),J(c,u,0),J(c,u,14),J(s,u,14),Hn),i.rod(J(s,r,2),J(s,u,12.3),.19,il,4),i.rod(J(s,r,0),J(s,r,15.7),.13,15328219,5);let _=J(s,r-l*4,16),h=J(c,r-l*4,16),x=J(s,u+3*l,14),m=J(c,u+3*l,14),f=J(Pe(t+(a+.5)*20),r+5*l,22+At()*2);i.tri(_,h,f,10067642),i.tri(_,x,f,6777998),i.tri(h,m,f,11841986),i.tri(x,m,f,5327714),i.rod(_,h,.18,Gn,5);let A=bt(_,0,-.34,0),y=bt(h,0,-.34,0);i.quad(A,y,h,_,[4412775,4412775,10021104,10021104]),i.quad(bt(A,0,-.08,0),bt(y,0,-.08,0),y,A,12845055),i.rod(J(s,r,12),_,.11,15721188,5),i.rod(J(s,r,12),f,.09,16446435,5),ri(e,s,c,r,1,1.95,Ve,rt.ads[a%3]),i.rod(J(s,r,3.1),J(c,r,3.1),.074,Gn,4)}}function tl(i,e,t,r,n,o,a){for(let d=0;d<6&&!a(J(t,r,0),o*.51);d++)r+=24*Math.sign(r);if(!a(J(t,r,0),o*.51))return;let[s,c,l]=J(t,r,-12),u=o/2;for(let d=0;d<3;d++){let g=u*(1-.16*d),_=n*(d===2?.17:.42),h=c+_,x=6;for(let m=0;m<x;m++){let f=m*2*Bn/x,A=(m+1)*2*Bn/x,y=[s+Math.cos(f)*g,c,l+Math.sin(f)*g],E=[s+Math.cos(A)*g,c,l+Math.sin(A)*g];e.quad(y,E,bt(E,0,_,0),bt(y,0,_,0),nt(Ve,.73+.17*Math.cos(f)),rt.glass),i.quad(bt(y,0,_,0),bt(E,0,_,0),bt(E,0,_+.52,0),bt(y,0,_+.52,0),d===2?Gn:9863048)}i.box(s,h,l,g*1.39,.53,g*1.39,3289674),c=h+.52}i.rod([s,c,l],[s,c+n*.12,l],.19,Hn,4),i.box(s,c+n*.12,l,.6,.7,.6,16733542)}function Ym(i,e,t,r){let n=Pe(t);for(let o of[-11.05,11.05])i.rod(J(n,o,0),J(n,o,8),.31,Hn,5),i.rod(J(n,o,4.5),J(n,o*.64,7),.18,il,4);ui(i,n,0,21.8,5.95,2.54,is),ui(e,n,0,10.56,6.05,2.305,Ve,r,-.05);for(let o of[-8,8])ui(e,n,o,5.1,6.61,1.35,Ve,rt.ads[0],-.05);if(i.rod(J(n,-10.9,5.98),J(n,10.9,5.98),.077,br,4),t===6){ui(i,n,0,4.6,4.45,1.49,1446942,void 0,-.09);for(let o=0;o<5;o++)for(let a=0;a<2;a++)ui(i,n,(o-2)*.83,.49,4.62+a*.606,.475,5573401,void 0,-.11)}}function jm(i,e,t){let r=Pe(t),n=Pe(t+20);ri(e,r,n,20.5,0,4.6,Ve,rt.garage),ri(e,r,n,21.24,4.6,7.5,Ve,rt.hotel);for(let o=0;o<3;o++){let a=4.6+3.65*o;ri(i,r,n,19.5,a,.5,[5921908,5921908,12569302,12569302]),ri(i,r,n,19.48,a,.075,Gn),yt(i,r,n,19.5,34,a,6578805)}i.rod(J(r,20.1,0),J(r,20.1,12),.18,il,4),ri(e,r,n,19.4,12,2,Ve,t>Ct-80&&t<Ct-26?rt.team:rt.ads[0]),i.rod(J(r,19.39,14),J(n,19.39,14),.082,br,4)}function Km(i,e,t){let r;for(let n of[62,88,112,142,176,-96,-130,-165]){let o=Pe(4395,n);if(t([o.x,0,o.z],74)){r=o;break}}if(r){for(let n=0;n<26;n++){let o=n/26*2*Bn,a=(n+1)/26*2*Bn,s=(u,d,g)=>[r.x+Math.cos(u)*(38+d),g,r.z+Math.sin(u)*(65+d)],c=s(o,0,0),l=s(a,0,0);e.quad(c,l,s(a,0,22),s(o,0,22),Ve,rt.hotel);for(let u=0;u<5;u++)i.rod(s(o,1,4*u+4),s(a,1,4*u+4),.31,14334122,4);for(let u=0;u<4;u++){let d=(g,_)=>s(g,3+5*Math.sin(_*Bn*.25),16+12*_*.25+3*Math.cos(3*g)+2*Math.cos(7*g));e.quad(d(o,u),d(a,u),d(a,u+1),d(o,u+1),Ve,rt.shell)}}for(let n=0;n<12;n++){let o=Pe(4284+n*2.2),a=Pe(4284+(n+1)*2.2);yt(i,o,a,-23,32,10,3682378),(!n||n===11)&&ui(e,o,0,62,10,7,Ve,rt.shell),n%3===0&&i.rod(J(o,-20,9.88),J(o,26,9.88),.09,16095231,4)}}}function Zm(i,e,t){let r=0,n=J(e,t,1,-7),o=J(e,t,1,9);for(let a of[-1,1]){let s=J(e,t+a*2.6,1.76,-7),c=J(e,t+a*2.5,1.7,5);i.quad(s,c,J(e,t+a*2.3,-.1,5),J(e,t+a*2.4,-.1,-7),16047308),i.tri(c,o,bt(o,0,1.1,0),16242099),i.quad(J(e,t+a*2,1.7,-5),J(e,t+a*2,1.7,4),J(e,t+a*1.4,3.6,1),J(e,t+a*1.4,3.6,-3),3486283),i.rod(J(e,t+a*1.4,3.7,-4),J(e,t+a*1.4,3.7,2),.24,Ve)}i.rod(J(e,t,1),J(e,t,9),.078,Gn,4),i.tri(J(e,t,8),J(e,t,5),J(e,t,6,-3),16764567)}function Eh(i,e,t,r){let n=t*r;i.v(J(e,-ua,0),Ve,0,n),i.v(J(e,tc[sn(t)|0],0),Ve,.5,n),i.v(J(e,ua,0),Ve,1,n)}function Th(i,e=13571109,t=null){At=bi(fa);let r=t!==null,n=t===!1,o=new ct,a={x:0,y:0,z:0,fx:0,fz:-1};n&&(Pt.id==="yas"||Pt.id==="sepang"?Sh(o,a,0,10):Qs(o,a,0,10,Pt.id==="spielberg"));let s=n?o.mesh(i.plain):null;At=bi(fa);let c=qm(),l=Pt.id==="yas",u=Pt.id==="sepang",d=Pt.id==="spielberg",g=!l&&!u;br=l?1154990:u?1281657:d?482981:1474886;let _=l?9796979:u?4752203:d?6328922:5338961,h=l?[1165,1265,1365,2443,2543,3445,3545,3645,3745]:u?[295,1100,2340,3790,4290,4390,4510,4610,4710,4810]:d?[265,1100,1200,1900,2e3,3500,3800]:[490,590,1690,1790,2300,3690,4900,5e3,5100],x=l?[6,421,1190,1515,2220,2700,3350,3840,4700]:[6,...Pt.zones.map(D=>D[0]-56),...hs.filter((D,S)=>S%4===0).map(D=>D-81)],m=hs.filter(D=>{for(let S=-56;S<=56;S+=8)if(Math.abs(Pe(D+S).k)>.009)return!0;return!1}),f=new Kt,A=[],y=96;for(let D=0;D<Ct;D+=y){let Q=function(H,de){H>=D&&H<S&&de()},S=Math.min(D+y,Ct);if(Ct-D<5)break;Ct-S<5&&(S=Ct);let p=new ct,T=new ct,P=new ct,N=new ct,V=new ct,k=new ct,Y=new ct,Z=[],B=[];At=bi(fa+D*13);for(let H=D;H<S;H+=4){let de=Math.min(S,H+4),oe=Pe(H),ge=Pe(de),W=Math.round(Ct/23)/Ct;H===D&&Eh(p,oe,H,W);let X=p.data.length/8-3;Eh(p,ge,de,W),p.idx.push(X,X+1,X+4,X,X+4,X+3,X+1,X+2,X+5,X+1,X+5,X+4);for(let he of[-1,1]){let ce=he,fe=ce>0&&(H>lr-22||H<222),ke=fe?Math.min(da(sn(de)),da(H)):0,ut=Math.abs(oe.k)>.003,w=ce*ua,$e=w+ce*.98,Fe=ce*10.9,Le=ce*11.14;if(yt(T,oe,ge,w-.17*ce,w,.02,Ve),!fe&&H%12===0&&yt(k,oe,Pe(H+.92),w-ce*.42,w-ce*.24,.022,16247988),ut&&(yt(k,oe,ge,w,$e,.017,H%8===0?14228267:16183275),ri(k,oe,ge,$e,.018,.035,6307923)),yt(T,oe,ge,w,$e,0,ut?H%8===0?14623285:16773094:br),!ut&&H%12===0){let Je=Pe(Math.min(S,H+12));Math.abs(Je.k)<.003&&yt(k,oe,Je,$e-ce*.19,$e-ce*.09,.014,nt(br,1.55))}let ve=ut?nt(br,1.18):nt(br,.8);if(yt(T,oe,ge,$e,Fe,0,[ve,nt(ve,.37),nt(ve,.37),ve]),fe&&(yt(V,oe,ge,Fe,21,-.007,10525864,[0,H/11,1,de/11]),ke<1&&yt(V,oe,ge,$e,15,.013,10854574,[0,H/7,1,de/7]),yt(T,oe,ge,12.6,12.73,.02,Ve),yt(T,oe,ge,16.02,16.13,.02,16768326)),(!fe||ke>.99)&&(ri(T,oe,ge,Fe,-.42,1.51,[6317175,6317175,13288639,13288639]),yt(T,oe,ge,Fe,Le,1.09,14999515),ri(T,oe,ge,Fe-ce*.026,.048,.182,br)),(!fe||ke>.99)&&H%16===0&&H+16<=S&&(!fe||da(sn(H+16))>.99)){let Je=Pe(H+16),Se=rc(H)?2:Math.floor(H/160)%4;Math.abs(oe.k)<.015&&ri(P,oe,Je,Fe-ce*.11,.27,.76,Ve,rt.ads[Se]),!fe&&Math.abs(oe.k)<.009&&ri(Y,oe,Je,Le,1.04,2.48,Ve,rt.fence)}if(!fe){let Je=Se=>ce*Et(.82/Math.max(.001,Se.k*ce),12.2,31);T.quad(J(oe,Le,-.24),J(oe,Je(oe),-.26),J(ge,Je(ge),-.26),J(ge,Le,-.24),ut&&l?4951191:_)}fe&&(ri(T,oe,ge,20.6,-.4,1.1,5924472),yt(T,oe,ge,20.6,21,.73,12959684),H<222&&H>95&&ri(T,oe,ge,20.6,.71,1.35,1533572))}}for(let H=D;H<S;H+=48){let de=Pe(H),oe=H>Ct-245||H<224,ge=oe||h.some(W=>H>=W-21&&H<W+102);if((!oe||H%96===0)&&B.push(el(T,N,de,-13.28)),oe&&H%96===0&&B.push(el(T,N,Pe(H+25),20.5)),!oe&&H%96===0&&B.push(el(T,N,Pe(H+23),13.24)),!oe&&!ge){l&&H>320&&H<4200&&H%96===0&&tl(T,P,de,-115-At()*35,26+At()*34,16+At()*15,c);for(let W=0;W<4;W++){let X=Pe(H+W*12),he=W%2?1:-1,ce=he*(19+At()*7),fe=7+6*At();c(J(X,ce,0),5.4)&&(g||!l||H<4130||H>4490)&&(n?Z.push(new Ye().makeScale(.98,fe/10,.98).setPosition(...J(X,ce,0))):g?Qs(k,X,ce,fe,d):Sh(k,X,ce,fe));let ke=he*(35+At()*5),ut=J(X,ke,-.25);c(ut,7)&&(g||u?Qs(T,X,ke,fe*1.17,d):T.box(...ut,11,1.85+At()*3,6,3556164))}}if(l)H>=3770&&H<4090&&c(J(de,-27,0),10)&&Zm(T,de,-27),(H>500&&H<1100||H>1650&&H<2250||H>2730&&H<3400||H>3820&&H<4080)&&H%96===0&&tl(T,P,de,72+At()*72,18+At()*42,14+At()*15,c);else if((d||u)&&H%96===0)for(let W of[-1,1]){let X=W*(170+46*At()),he=J(de,X,-de.y-11);if(c(he,103)){let ce=18+At()*(d?56:17),fe=J(de,X+4,ce*.68);T.rod(he,fe,99,d?5399936:4153426,9,50),T.rod(fe,J(de,X+9,ce),50,d?6782348:5533267,9,9)}}}for(let H of x)Q(H,()=>Ym(T,P,H,rt.ads[H===6?1:H%3]));for(let[H,de]of ic)Q(H,()=>{let oe=Pe(H);yt(T,oe,Pe(H+.46),-8.55,8.55,.017,3792830);for(let ge of[-1,1])ui(P,oe,10.51*ge,1.63,1.11,1.18,Ve,rt.drs),T.rod(J(oe,ge*10.51,0),J(oe,ge*10.51,1.2),.065,Hn)});for(let H of m)for(let de=0;de<3;de++){let oe=H-50*(de+1);Q(oe,()=>{let ge=Pe(H+13).k<0?10.55:-10.55,W=Pe(oe);ui(P,W,ge,1.6,1.16,.92,Ve,rt.dist[de]),T.rod(J(W,ge,0),J(W,ge,1.1),.054,is)})}for(let H=Ct-194;H<Ct+129;H+=20)Q(sn(H),()=>jm(T,P,H));for(let H of[Ct-227,Ct-127,Ct-27,73,...h])Q(sn(H),()=>Mh(T,P,H,-21,5,c));Q(161,()=>Mh(T,P,173,-21,3,c)),Q(0,()=>{for(let H=0;H<2;H++)for(let de=0;de<34;de++)yt(T,Pe(.4*H),Pe(.4*(H+1)),de*.5-8.5,de*.5-8,.023,(de+H)%2?Ve:1645349);if(l)for(let H=0;H<7;H++)tl(T,P,Pe(238+H*10),65+At()*77,27+At()*51,14+At()*12,c)}),Q(lr,()=>{ui(P,Pe(lr),9.7,1.8,1.5,.95,Ve,rt.dist[3]),ui(P,Pe(lr+58),15.9,8.4,4.85,1.32,Ve,rt.pit);for(let H of[11.15,20.05])T.rod(J(Pe(lr+58),H,0),J(Pe(lr+58),H,6),.13,is,5)}),Q(zi,()=>{yt(T,Pe(zi-4),Pe(zi+4),15.4,18.94,.045,nt(e,.8)),yt(T,Pe(zi+2.8),Pe(zi+2.94),15.33,18.98,.049,16766756),ri(P,Pe(zi-7),Pe(zi+7),19.91,3.34,1.98,Ve,rt.team)}),l&&Q(4350,()=>Km(T,P,c));for(let H=0;H<20;H++){let de=Ct-6-8*H,oe=(H%2?1:-1)*2.65;Q(de,()=>{for(let X of[-1,1]){let he=oe+X*.9;yt(N,Pe(de-2.36),Pe(de+2.2+.22*(H%4)),he-.22,he+.22,.018,Ve,rt.rubber)}let ge=Pe(de+2.95),W=Pe(de+3.075);yt(T,ge,W,oe-1.39,oe+1.39,.026,Ve);for(let X of[-1,1])yt(T,Pe(de-1.7),W,oe+1.28*X,oe+1.39*X,.022,16381415);yt(T,Pe(de+1.64),Pe(de+1.75),oe-1.29,oe+1.29,.024,16240710)})}let se=Wr(i,{plain:T,road:p,decal:P,track:V,alpha:N}),be=r?new Kt:Wr(i,{plain:k,alpha:Y});if(Z.length){let H=new Fr(s.geometry,i.plain,Z.length);Z.forEach((de,oe)=>H.setMatrixAt(oe,de)),H.computeBoundingSphere(),be.add(H)}f.add(se,be),A.push({base:se,near:be,lamps:B,s:(D+S)/2,p:Pe((D+S)/2),foliage:r?$s(k):null,fences:r?$s(Y):null,slot:null})}let E=new ct;for(let D=-1260;D<1800;D+=180)for(let S=-1980;S<1440;S+=180)E.quad([D,-1,S],[D+180,-1,S],[D+180,-1,S+180],[D,-1,S+180],l&&S>=360&&D<140?2128010:_);let C=E.mesh(i.plain);C.renderOrder=.8,f.add(C);let R=r?xh(f,i,A,t):null;f.updateMatrixWorld(!0),f.traverse(D=>{D.matrixAutoUpdate=!1,D.matrixWorldAutoUpdate=!1});let L;return{world:f,chunks:A,light(D,S){let p=Number(D)+2*Number(S);if(p===L)return;L=p;let T=new Ee,P=Math.round(Ct/96);for(let{base:N}of A){let V=N.children.find(B=>B.material===i.road||B.material===i.wet);if(!V)continue;let{color:k,uv:Y}=V.geometry.attributes,Z=P*2*Math.PI/Math.round(Ct/23);for(let B=0;B<k.count;B++){let Q=Y.getX(B)*2-1,se=Y.getY(B)*Z,be=(.5+.5*Math.cos(se*2))**2,H=(.5+.5*Math.sin(se))**3,de=be*(1-Q)*.5,oe=H*(1+Q)*.5,ge=D?(S?.51:.63)+.27*(de+oe):S?.77:.92,W=Q*Q,X=ge-.115*W+.03*Math.sin(se*2);T.setRGB(Et(X+.23*oe*W+(D?0:.04),0,1),Et(X+.07+.07*de,0,1),Et(X+(D?.17:.02)+.13*de*W,0,1),xt),k.setXYZ(B,T.r,T.g,T.b)}k.needsUpdate=!0}},show(D,S,p,T=0,P={near:200}){R&&(this.active=R(D,T,P));for(let N of A){let V=Pi(N.s-D),k=(S.x-N.p.x)**2+(S.z-N.p.z)**2;N.base.visible=V>-82&&V<p+58||k<(p*.77)**2,N.near.visible=V>-75&&V<P.near+48}}}}function bh(i,e=15142934){let t=new Kt,r=[];for(let o of[-1,1])for(let a of[-1.77,1.67]){let s=new ct;s.box(0,.566,0,.36,.54,.396,15142934),s.box(0,.985,0,.318,.334,.339,nt(e,1.21)),s.box(-.137*o,.993,0,.068,.128,.354,2168615);for(let l of[-1,1])s.rod([0,.56,.14*l],[-.33*o,.26,.14*l],.11,nt(e,.77)),s.rod([-.33*o,.26,.14*l],[.1*o,.09,.14*l],.099,nt(e,.77)),s.rod([0,.75,.22*l],[-.37*o,.47,.17*l],.088,e),s.box(-.417*o,.452,.163*l,.18,.105,.127,1250078);s.rod([-.36*o,.425,0],[-.6*o,.425,0],.085,Hn);let c=s.mesh(i.plain);t.add(c),r.push({x:o,z:a,obj:c})}let n=Pe(zi,16.9);return t.position.set(n.x,n.y+.05,n.z),t.rotation.y=n.yaw,{team:t,update(o){t.visible=Math.abs(Pi(o.p.s-zi))<68&&!!o.box;for(let{x:a,z:s,obj:c}of r){let l=o.pit==="stop"?Math.min(1,(2.2-o.stop)*4,o.stop*4):0;c.position.set(a*(2.45-.77*l),.035*l*Math.sin(o.time*18),s)}}}}var ni=Math.PI,kt=1644320,di=3683907;function Jm(i,e){let t=(r,n)=>Math.min(255,r+(n-r)*e)|0;return t(i>>16,239)<<16|t(i>>8&255,245)<<8|t(i&255,255)}function $m(i,e,t){let r=e==="nose"?e:e+(t?"R":""),[n,o,a,s]=cn[r],c=i.data;for(let l=c.length-32;l<c.length;l+=8){let u=c[l],d=c[l+1],g=c[l+2],_=e==="nose"?.5+u/.59:e==="cover"?g/2.2:(g+.836)/2.436,h=e==="nose"?(g+2.89)/1.94:e==="cover"?(d-.18)/.865:(d-.136)/.487;c[l+6]=n+(a-n)*Math.min(1,Math.max(0,_)),c[l+7]=o+(s-o)*Math.min(1,Math.max(0,h))}}function Xr(i,e,t,r,n=.7,o=!1,a=""){let s,c;for(let[l,u,d,g,_=0,h=t]of e){let x=[],m=[];for(let f=0;f<=r;f++){let A=f/r*ni*2,y=Math.sin(A),E=Math.cos(A),C=Math.sign(y)*Math.abs(y)**n,R=Math.sign(E)*Math.abs(E)**n;x.push([_+C*g,(u+d)*.5+R*(d-u)*.5,l]);let L=.61+.38*E-.22*y+.41*Math.pow(Math.max(0,E*.78-y*.625),12)+.32*Math.pow(Math.max(0,E*.82+y*.572),24),D=nt(h,L);if(o){let S=.29*Math.pow(Math.max(0,E*.825-y*.565),18)+.49*Math.pow(Math.max(0,E*.54+y*.842),26)+.11*Math.max(0,E);D=Jm(D,S)}if(m.push(D),s&&f){if(o){let T=i.data.length/8;i.glints||(i.glints=[]);for(let P=0;P<4;P++){let N=A-(P<2?ni*2/r:0);i.glints.push(T+P,Math.sin(N),Math.cos(N))}}let S=o&&a&&(a!=="nose"||l<=-.62),p=[c[f-1],m[f-1],m[f],c[f]];if(i.quad(s[f-1],x[f-1],x[f],s[f],p),S){$m(i,a,a==="pod"?_>0:f<=r/2);for(let T=0;T<4;T++){let P=i.data.length-32+T*8+3,N=Math.min(255,Math.round(166+86*Math.cos(A-(T<2?2*ni/r:0))-22*y));i.data[P]=i.data[P+1]=i.data[P+2]=N}}}}s=x,c=m}}function Qm(i,e){let t=i.geometry.attributes.color,r=t.array.slice();i.geometry.userData.glints=e,t.setUsage(sr);let n=1/0;return o=>{if(Math.abs(n-o)<.021)return;n=o;let a=.68*Math.cos(o+.48),s=Math.sqrt(1-a*a);for(let c=0;c<e.length;c+=3){let l=e[c],u=e[c+1],d=e[c+2],g=Math.max(0,u*a+d*s),_=.42*g**36+.095*g**7,h=3*l;t.setXYZ(l,r[h]+(1-r[h])*_,r[h+1]+(.88-r[h+1])*_,r[h+2]+(.78-r[h+2])*_)}t.needsUpdate=!0}}function rl(i,e,t,r,n,o,a){i.quad([e-n,t-o,r],[e+n,t-o,r],[e+n,t+o,r],[e-n,t+o,r],a)}function eg(i,e,t,r,n,o,a,s,c){let l=t*(n?.924:.902),u=n?.33:.43,d=.382,g=d+.012,_=o?c?36:22:s?c?20:14:c?10:8,h=o?[[-.5,.3],[-.495,.338],[-.456,.368],[-.36,.38],[-.29,.381],[-.21,.382],[-.1,.383],[.12,.383],[.19,.382],[.27,.382],[.38,.38],[.46,.365],[.5,.33],[.5,.22],[.51,0]]:[[-.5,.35],[-.38,.38],[.38,.38],[.5,.34],[.5,0]],x=[.43,.66,1.07,1.2,1,.91,1.04,.95,.87,1.03,1.21,.72,.47,.45,.37],m=(E,C)=>{let R=Math.max(0,Math.cos(E-.72)),L=Math.max(0,Math.cos(E-.22)),D=.26+.48*R+.79*R**9+.64*L**36;return nt(3684932,D*x[C])},f=([E,C],R)=>[l+t*E*u,g+C*Math.cos(R),r+C*Math.sin(R)],A=E=>.55+.4*Math.cos(E)+.23*Math.sin(E)+.85*Math.pow(Math.max(0,Math.cos(E-.74)),7),y=h.length-(o?0:1);for(let E=0;E<=_;E++){let C=E*2*ni/_;for(let R=0;R<y;R++){let L=i.v(f(h[R],C),o?m(C,R):nt(3157301,A(C)));!E||!R||i.idx.push(L-y-1,L-y,L,L-y-1,L,L-1)}}for(let E=1;E<=_;E++){let C=E*2*ni/_,R=C-ni*2/_;if(o||(i.tri([l+t*u*.5,g,r],f([.5,.34],C),f([.5,.34],R),1512733),i.tri([l-t*u*.5,g,r],f([-.5,.35],C),f([-.5,.35],R),1512733)),o){for(let L of[-1,1]){let D=L*.475;i.stripes||(i.stripes=[]),i.stripes.push(i.data.length/8),i.quad(f([D,.359],R),f([D-L*.025,.37],R),f([D-L*.025,.37],C),f([D,.359],C),nt(a,.82))}i.tri([l-t*u*.49,g,r],f([-.495,.338],C),f([-.495,.338],R),kt)}}if(o){let E=l+t*u*.515;e.quad([E,g-d,r+t*d],[E,g-d,r-t*d],[E,g+d,r-t*d],[E,g+d,r+t*d],Ve,rt.wheel)}}function Vn(i,e,t=0,r="Soft",n=Wi[0].drivers[0]){let o=Wi[n.team],a=fr[n.team],s=t!==0&&e===16711680,c=s?255:o.trim,l=s?65280:a[6],u=s?65535:a[7],d=t===0,g=t<=1,_=t===.5,h=new ct,x=new ct,m=new ct,f=d?new ct:h,A=[],y=[],E=[],C=nt(e,.62),R=nt(e,1.14),L=r==="Soft"?16064561:15658734;f.box(0,.134,.24,1.775,.084,3.83,3354941),h.box(0,.187,1.98,1.23,.12,.87,921110);for(let p=-3;p<=3;p++)h.box(p*.171,.16,2.29,.019,.205,.38,di);if(Xr(h,[[-2.88,.15,.16,.08],[-2.78,.142,.249,.135],[-2.5,.21,.32,.158],[-1.88,.302,.493,.194],[-1.19,.249,.595,.237],[-.62,.18,.637,.288],[.14,.13,.66,.36],[.94,.15,.53,.324],[1.86,.2,.35,.178],[2.1,.2,.21,.13]],e,d?24:_?16:7,.72,d,"nose"),Xr(h,[[.016,.38,.75,.165],[.21,.36,.956,.248],[.47,.32,.91,.285],[.85,.28,.765,.27],[1.4,.2,.57,.2],[1.89,.21,.445,.176],[2.1,.19,.37,.16]],l,d?24:_?16:7,.87,d,"cover"),h.quad([0,.43,.48],[0,.52,1.64],[0,.63,1.64],[0,.93,.42],R),h.box(0,.943,.235,.217,.12,.19,l),h.box(0,1.023,.235,.34,.034,.076,kt),h.box(0,1.052,.233,.131,.029,.065,n===o.drivers[1]||n.number===o.drivers[1].number?16772406:di),d){h.quad([-.158,.699,1.11],[.158,.699,1.11],[.153,.918,.519],[-.153,.918,.519],Ve,cn.cowl);for(let p=-1;p<2;p++){let T=p*.028;h.quad([T-.014,.7,1.11],[T+.014,.7,1.11],[T+.014,.54,1.55],[T-.014,.54,1.55],(o.id?[c,Ve,c]:[2143365,Ve,16722471])[p+1])}h.box(0,.964,.128,.148,.061,.04,kt),Xr(h,[[-.828,.58,.61,.045],[-.566,.57,.668,.24],[-.28,.52,.65,.264],[.17,.57,.65,.21]],kt,12),Xr(h,[[-.594,.71,.75,.043],[-.54,.62,.813,.112],[-.413,.6,.864,.155],[-.348,.615,.875,.167],[-.23,.624,.841,.129],[-.184,.645,.8,.032]],c,14,1),Xr(h,[[-.601,.709,.766,.068],[-.53,.705,.794,.141],[-.4,.696,.793,.16],[-.32,.69,.76,.16]],3420235,12),h.rod([0,.55,-.938],[0,.728,-.898],.022,kt,7),h.rod([0,.695,-.899],[0,.855,-.75],.025,kt,7);for(let p=0;p<14;p++){let T=p*ni/14,P=(p+1)*ni/14;h.rod([.313*Math.cos(T),.838,-.407-.35*Math.sin(T)],[.313*Math.cos(P),.838,-.407-.35*Math.sin(P)],.026,di,7)}x.quad([-.136,.345,-2.434],[.136,.345,-2.434],[.136,.47,-2.02],[-.136,.47,-2.02],Ve,rt.num)}for(let p of[-1,1]){if(Xr(h,[[-.755,.34,.46,.215,p*.535,C],[-.62,.286,.574,.291,p*.53],[-.22,.23,.604,.322,p*.543],[.31,.18,.56,.31,p*.534],[.79,.174,.43,.284,p*.505],[1.34,.16,.32,.16,p*.431],[1.73,.153,.189,.095,p*.316]],e,d?20:_?12:6,.62,d,"pod"),h.box(p*.89,.19,.169,.027,.082,2.4,C),h.box(p*.534,.42,-.76,.406,.104,.024,kt),h.box(p*.45,.53,1.952,.043,.47,.1,kt),d){let P=o.id===10&&p>0?Ve:c;h.quad([p*.78,.54,.287],[p*.81,.512,.287],[p*.649,.345,1.1],[p*.604,.391,1.1],P);let N=p*.48-.119,V=p*.48+.119;h.quad([N,.395,1.009],[V,.395,1.009],[V,.522,.491],[N,.522,.491],Ve,cn.shoulder),h.rod([p*.313,.833,-.409],[p*.257,.758,.152],.025,di,6),h.rod([p*.257,.758,.15],[p*.18,.589,.267],.032,kt),h.rod([p*.234,.56,-.969],[p*.77,.648,-.924],.014,kt),h.box(p*.752,.665,-.932,.169,.075,.105,e),h.box(p*.752,.666,-.875,.145,.049,.006,9603756);for(let k=0;k<6;k++)h.rod([p*.39,.599-k*.009,.016+k*.074],[p*.689,.582-k*.013,.106+k*.073],.011,kt,4);h.rod([p*.868,.203,-.63],[p*.88,.225,.687],.012,c,4),h.rod([p*.364,.578,.18],[p*.294,.45,1.02],.013,c,4),h.rod([p*.609,.999,2.48],[p*.609,.967,2.04],.011,c,4),h.rod([p*.85,.16,-1.27],[p*.97,.35,-1.3],.024,kt)}for(let P of[-1.772,1.67]){let N=E.length;d&&(E.push([p*(P<0?.924:.902),.394,P]),A.push(new ct),y.push(new ct)),eg(d?A[N]:h,d?y[N]:m,p,P,P<0,d,L,_,!!i.paint);for(let V of g?[.227,.45]:[.29])for(let k of[-.43,.43])h.rod([p*.145,V+.037,P+k],[p*.86,V,P],.024,di,d?6:3);h.rod([p*.144,.55,P],[p*.87,.196,P],.023,di,d?6:3)}d||(h.quad([p*.794,.493,.21],[p*.828,.448,.21],[p*.592,.311,1.21],[p*.556,.346,1.21],c),h.quad([p*.62,.572,.23],[p*.757,.56,.23],[p*.59,.341,1.2],[p*.502,.353,1.2],l));let T=P=>p<0?P:[P[2],P[1],P[0],P[3]];for(let P=0;P<(g?4:1);P++){let N=-2.872+P*.119,V=.086+P*.04;h.quad([p*.092,V,N],[p*1.092,V+.014,N+.137],[p*1.092,V+.057,N+.275],[p*.092,V+.034,N+.135],P===0||P===3?e:di)}h.quad([p*1.089,.071,-2.8],[p*1.095,.073,-2.147],[p*1.088,.393,-2.203],[p*1.089,.267,-2.661],d?Ve:e,d?T(cn.front):void 0),h.box(p*.171,.553,2.128,.036,.65,.135,2368300),h.quad([p*.598,.465,2.045],[p*.606,.62,2.472],[p*.603,1.004,2.485],[p*.596,.959,2.036],d?Ve:e,d?T(cn.end):void 0),h.box(p*.585,.774,2.457,.034,.192,.024,16721964)}if(h.box(0,.713,2.234,1.205,.065,.425,di),h.box(0,.62,2.256,1.139,.049,.284,kt),h.box(0,.448,2.24,.178,.172,.32,1512733),h.box(0,.438,2.407,.119,.082,.025,460815),h.box(0,.268,2.437,.083,.097,.029,15667742),d){for(let p=-3;p<3;p++){let T=p*.171,P=(p+1)*.171;h.quad([T,.1,2.14],[P,.1,2.14],[P,.221,2.475],[T,.221,2.475],[592400,592400,3553092,2236715]),h.quad([T,.221,2.475],[P,.221,2.475],[P,.231,2.475],[T,.231,2.475],6842745)}for(let p of[-1,1]){h.rod([p*.126,.394,2.35],[p*.584,.592,2.23],.018,6382449,5),h.rod([p*.122,.491,2.289],[p*.556,.35,2.277],.014,9737634,5);for(let T=0;T<4;T++)rl(h,p*.595,.71+T*.047,2.48,.0175,.0175,16745067)}h.box(0,.304,2.463,.115,.17,.059,1053466);for(let p=-1;p<=1;p++)for(let T=0;T<4;T++)rl(h,p*.029,.245+T*.037,2.502,.011,.013,13311530);h.box(0,.609,2.16,.048,.645,.084,3025206),h.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,14,.078),h.rod([0,.453,2.449],[0,.453,2.461],.068,591888,14);for(let p=0;p<12;p++){let T=p*ni/6,P=(p+1)*ni/6;h.tri([0,.453,2.461],[.069*Math.cos(T),.453+.069*Math.sin(T),2.461],[.069*Math.cos(P),.453+.069*Math.sin(P),2.461],855056)}h.box(0,.753,2.444,1.202,.013,.02,10066341);for(let p=0;p<18;p++){let T=p*ni/9,P=(p+1)*ni/9,N=(k,Y)=>[Y*Math.cos(k),.453+Y*Math.sin(k),2.469],V=nt(14925981,.71+.33*Math.sin(T));h.quad(N(T,.065),N(P,.065),N(P,.085),N(T,.085),V)}}else h.box(0,.865,2.338,1.168,.218,.177,u),h.box(0,.932,2.436,1.099,.035,.016,c);if(_){Xr(h,[[-.73,.58,.64,.18],[-.34,.56,.83,.19],[-.22,.56,.75,.15]],di,10),h.rod([0,.59,-.88],[0,.85,-.77],.027,di,6);for(let p=0;p<12;p++){let T=P=>[.316*Math.cos(P),.84,-.407-.36*Math.sin(P)];h.rod(T(p*ni/12),T((p+1)*ni/12),.029,di,5)}for(let p of[-1,1]){h.rod([p*.31,.84,-.408],[p*.25,.65,.17],.028,di,5),h.rod([p*.24,.575,-.916],[p*.743,.633,-.887],.012,kt,5),h.box(p*.737,.655,-.88,.16,.084,.124,e);for(let T=0;T<6;T++)h.rod([p*.43,.596-T*.007,.041+T*.072],[p*.68,.575-T*.017,.123+T*.076],.012,kt,3);h.rod([p*.58,.97,2.455],[p*.58,.8,2.455],.023,Ve,5)}h.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,12,.078)}let D={plain:h};if(d){for(let p=6;p<h.data.length;p+=8)(h.data[p]===0||h.data[p]===1)&&(h.data[p]=.75,h.data[p+1]=.11);D.carbon=f,D.decal=x,D.alpha=m}let S=Wr(i,D);if(d){let p=S.children[0];if(i.skin&&(p.material=i.skin),i.paint){p.material=i.paint,p.geometry.computeVertexNormals();let T=p.geometry.attributes.normal;for(let P=0;P<h.glints.length;P+=3)T.setXYZ(h.glints[P],h.glints[P+1],h.glints[P+2],.12)}else S.userData.polish=Qm(p,Float32Array.from(h.glints))}if(S.userData.rotors=[],d){let p=[];for(let Z=0;Z<4;Z++){let B=E[Z];for(let H of[A[Z],y[Z]]){let de=H.data;for(let oe=0;oe<de.length;oe+=8)for(let ge=0;ge<3;ge++)de[oe+ge]-=B[ge]}let Q=Wr(i,{plain:A[Z],alpha:y[Z]}),se=Q.children[0].geometry,be=Q.children[1].geometry;p.push({tread:se,cover:be,indices:A[Z].stripes}),Q.position.set(...B),Q.userData.center=B,Q.rotation.order="YXZ",S.add(Q),S.userData.rotors.push(Q)}let T=new Ee;S.userData.compound=Z=>{if(Z===S.userData.tyre)return;S.userData.tyre=Z;let B=Z==="Hard",[Q,se,be,H]=B?rt.hardWheel:rt.wheel;T.setHex(nt(B?15658734:16064561,.82));for(let{tread:de,cover:oe,indices:ge}of p){let W=de.attributes.color,X=oe.attributes.uv;for(let ce of ge)for(let fe=ce;fe<ce+4;fe++)W.setXYZ(fe,T.r,T.g,T.b);W.needsUpdate=!0,X.setXY(0,Q,se),X.setXY(1,be,se),X.setXY(2,be,H),X.setXY(3,Q,H),X.needsUpdate=!0;let he=oe.userData.source;if(he){for(let ce=0;ce<4;ce++)he[ce*8+6]=X.getX(ce),he[ce*8+7]=X.getY(ce);oe.userData.revision=(oe.userData.revision||0)+1}}},S.userData.tyre="Soft",S.userData.compound(r);let P=new ct;for(let Z=-1;Z<=1;Z++)for(let B=0;B<4;B++)rl(P,Z*.029,.245+B*.037,2.509,.012,.014,16764056);for(let Z of[-1,1])P.box(Z*.595,.781,2.486,.032,.174,.015,16758165);let N=P.mesh(i.plain);S.add(N),S.userData.rear=N;let V=new ct,k=new ct;V.box(0,.105,-.036,1.165,.212,.075,C),V.box(0,.222,-.026,1.178,.022,.109,1644321);for(let Z of[-.55,-.32,.32,.55])V.box(Z,.209,.012,.016,.012,.012,12896983);k.quad([-.58,.004,.005],[.58,.004,.005],[.58,.213,.005],[-.58,.213,.005],[13814744,12762575,16250622,Ve],rt.wing),V.box(0,.232,-.022,1.184,.009,.113,c);let Y=Wr(i,{plain:V,decal:k});Y.position.set(0,.768,2.413),S.add(Y),S.userData.wing=Y}return S}function yh(i){let e=new ct;e.quad([-1.55,.043,3.37],[1.55,.043,3.37],[1.55,.043,-3.37],[-1.55,.043,-3.37],Ve,rt.shadow);for(let r of[-1,1])for(let n of[-1.77,1.67]){let o=r*.904;e.quad([o-.47,.046,n+.61],[o+.47,.046,n+.61],[o+.47,.046,n-.61],[o-.47,.046,n-.61],Ve,rt.shadow)}let t=e.mesh(i.alpha);return t.renderOrder=1,t}function Ah(i,e){let t=Vo.findIndex(n=>n.number===e),r=new ct;return r.quad([-.573,-.105,.107],[.573,-.105,.107],[.573,.105,.107],[-.573,.105,.107],Ve,wt(...pa(t))),r.mesh(i.decal)}function nl(i){let e=new ct;e.box(0,.28,0,1.52,.315,3.85,i),e.box(0,.57,.1,.541,.57,2.56,i),e.box(0,.843,2.02,1.3,.293,.23,i),e.box(0,.15,-2.27,2.12,.134,.443,i),e.box(0,.11,.07,1.78,.1,3.5,di),e.box(0,.33,2.17,.128,.17,.16,16727097);for(let t of[-.91,.91]){e.box(t*.5,.59,1.98,.09,.58,.13,kt);for(let r of[-1.65,1.69])e.rod([t-.207,.388,r],[t+.207,.388,r],.383,3157301,9),e.rod([0,.3,r],[t,.3,r],.065,kt,3)}return e}function ol(i=!1,e=!1){let t=document.createElement("canvas");t.width=128,t.height=128;let r=t.getContext("2d"),n=bi(954),o=i?"255,23,7":"167,201,255";function a(s,c){let l=r.createRadialGradient(64,64,0,64,64,s);for(let[u,d]of[[0,1],[.07,.85],[.18,.43],[.4,.16],[.7,.054],[1,0]])l.addColorStop(u,"rgba("+o+","+d*c+")");r.fillStyle=l,r.fillRect(0,0,128,128)}if(a(64,e?.99:.91),e){r.globalCompositeOperation="destination-out";for(let s=0;s<128;s++)r.fillStyle="rgba(0,0,0,"+n()**2*.83+")",r.fillRect(0,s,128,1)}else r.translate(0,64),r.scale(1,.064),r.translate(0,-64),a(64,.98);return t}var tg=Math.PI,ig=tg/180,ft=new O,al=new st;function zn(i,e,t,r=0,n=0,o=0){i.position.set(t.x,t.y+.037+o,t.z),i.rotation.set(Math.atan(t.grade),t.yaw+r-n,-t.bank,"YXZ")}function rg(i){let e=i.plain.clone();return e.onBeforeCompile=r=>{let n=Ge.color_vertex.replace("vColor.xyz *= instanceColor.xyz;",`
    if(vColor.r > 2.0*vColor.g) vColor.xyz = vColor.rrr * instanceColor.xyz;
    else if(vColor.g > 2.0*vColor.r && vColor.b > 2.0*vColor.r) vColor.xyz = vColor.ggg * wingPaint;
    else if(vColor.g > 2.0*vColor.r) vColor.xyz = vColor.ggg * coverPaint;
    else if(vColor.b > 2.0*vColor.r) vColor.xyz = vColor.bbb * flashPaint;
  `);r.vertexShader=`attribute vec3 coverPaint;
attribute vec3 wingPaint;
attribute vec3 flashPaint;
`+r.vertexShader.replace("#include <color_vertex>",n)},[Vn(i,16711680,.5).children[0],Vn(i,16711680,1).children[0],nl(16711680).mesh(e)].map(r=>{let n=vh(r,e,19);for(let o of["coverPaint","flashPaint","wingPaint"])n.geometry.setAttribute(o,new Sr(new Float32Array(57),3).setUsage(sr));return n})}var Rh=class{constructor(){this.renderer=new es(document.getElementById("view")),this.scene=new Po,this.camera=new Lt(52,1,.25,500),this.sky=document.getElementById("sky").getContext("2d",{alpha:!1}),this.fx=document.getElementById("fx").getContext("2d"),this.mist=document.createElement("canvas"),this.mist.width=this.mist.height=64;let e=this.mist.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,31);t.addColorStop(0,"#e8f6ff48"),t.addColorStop(.5,"#dceeff1a"),t.addColorStop(1,"#d5eaff00"),e.fillStyle=t,e.fillRect(0,0,64,64),this.headlight=ol(),this.tail=ol(!0),this.reflection=ol(!0,!0),this.loc={},this.ahead={},this.behind={},this.bot={},this.shake=0,this.open=0,this.particles=Array.from({length:96},()=>({x:0,y:0,vx:0,vy:0,life:0})),this.cursor=0,this.lens=new fi,this.combined=new Ye,this.ball=new Xt(new O,3.45)}async init(e){if(this.initialized||(await this.renderer.init(),this.initialized=!0),this.m){let o=new Set(Object.values(this.m).filter(s=>s?.isMaterial));this.scene.traverse(s=>{s.material&&o.add(s.material),s.isInstancedMesh&&s.dispose(),s.geometry?.dispose()});let a=new Set;for(let s of o)s.map&&a.add(s.map),s.envMap&&a.add(s.envMap),s.dispose();for(let s of a)s.dispose();this.scene.clear(),this.renderer.clearScene(),this.skyTexture=null,this.track=this.field=this.instances=this.mechanic=this.player=this.m=null}this.accelerated=!!this.renderer.gpu;let t=this.m=await gh(e.p,this.accelerated);this.track=Th(t,e.p.color,!this.accelerated),this.scene.add(this.track.world),this.mechanic=bh(t,e.p.color),this.scene.add(this.mechanic.team),this.player=Vn(t,e.p.color,0,"Soft",e.p),this.scene.add(this.player),this.accelerated&&(this.sun=new Fo(16774361,2.05),this.sun.position.set(4,9,-2),this.fill=new Io(13952511,5326949,1.08),this.scene.add(this.sun,this.fill),this.instances=rg(t),this.scene.add(...this.instances));let r=yh(t),n=new Map;this.field=e.cars.map(o=>{let a=r.clone(),s={mark:a,color:new Ee(o.color),level:2,cover:new Ee(fr[o.team][6]),flash:new Ee(Wi[o.team].trim),wing:new Ee(fr[o.team][7])};if(this.scene.add(a),o!==e.p){let c=Ah(t,o.number);s.mount=new Kt,s.mount.add(c),this.scene.add(s.mount),c.position.set(0,.865,2.338),s.plate=c,this.accelerated||(n.has(o.color)||n.set(o.color,[Vn(t,o.color,.5,"Soft",o),Vn(t,o.color,1,"Soft",o),nl(o.color).mesh(t.plain)]),s.models=n.get(o.color).map(l=>l.clone()),this.scene.add(...s.models))}return s}),this.accelerated&&this.scene.traverse(o=>{o.geometry&&delete o.geometry.userData.source}),this.resize(),this.reset(e)}reset(e){for(let t of this.particles)t.life=0;for(let t of this.field)t.level=2;this.cursor=0,this.open=0,this.camX=e.p.x,this.boost=0,this.far=this.accelerated?e.rain?335:540:e.rain?265:376,this.scene.fog=new Co(e.night?e.rain?4740203:3357281:e.rain?10199469:Pt.id==="yas"?15052704:12506079,.16*this.far,this.far),this.camera.far=this.far+24,this.camera.updateProjectionMatrix(),(this.skyTexture==null||this.previousWet!==e.rain||this.previousNight!==e.night)&&(this.skyTexture=ng(this.m.sky,e.rain,e.night)),this.previousNight=e.night,this.sun&&(this.sun.color.setHex(e.night?14806271:16773068),this.sun.intensity=e.night?1.45:2.2),document.body.classList.toggle("night",e.night),this.previousWet=e.rain,this.track.light(e.night,e.rain),this.track.world.traverse(t=>{(t.material===this.m.wet||t.material===this.m.road)&&(t.material=e.rain?this.m.wet:this.m.road)}),document.body.classList.toggle("rain",e.rain)}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.resize();for(let r of[this.sky,this.fx])r.canvas.width=e,r.canvas.height=t}draw(e,t,r=1){let n=this.renderer.quality,o=e.p,a=cr(o.prevS,o.s,r),s=cr(o.prevX,o.x,r),c=this.camera,l=Pe(a,s,this.loc),u=c.aspect,d=o.v/350,g=e.pit==="stop";this.camX=cr(this.camX,Et(o.x,-8.3,e.pit?18:8.3),1-Math.exp(-9*t)),this.boost=cr(this.boost,e.drs?1:0,1-Math.exp(-t*4.7));let _=7.15+.57*d+Math.max(0,1.07-u)*3.9,h=Pe(a+Et(o.v*.022,2.5,8),0,this.ahead),x=l.yaw+Math.atan2(Math.sin(h.yaw-l.yaw),Math.cos(h.yaw-l.yaw))*.39,m=Et(2.82-(u-1.4)*.34,2.57,3.1)+.24*d,f=e.flash*Et(o.v/160,.24,1),A=Et(this.camX-o.x,-1.5,1.5);c.position.set(l.x+Math.sin(x)*_-l.fz*A,l.y+m-_*l.grade+f*(Math.random()-.5),l.z+Math.cos(x)*_+l.fx*A);let y=0;if(!e.pit&&Math.abs(o.x)>6.5){let p=Pe(o.s-_,0,this.behind),T=(c.position.z-p.z)*p.fx-(c.position.x-p.x)*p.fz,P=Et(T,-9.74,9.74)-T;c.position.x-=p.fz*P,c.position.z+=p.fx*P,y=Math.atan2(P,_)}let E=.207+(u<1?.018:0);c.rotation.set(-E+Math.atan(l.grade),x+y-.026*e.steer+f*(Math.random()-.5)*.021,Et(l.k*o.v/530,-.011,.011)+e.steer*.009,"YXZ");let C=Et(54+(1.68-u)*4,52,63)+3.6*d+this.boost*2;Math.abs(C-c.fov)>.02&&(c.fov=C,c.updateProjectionMatrix()),this.track.show(a,l,this.far,o.v,n),this.mechanic.update(e);let R=this.player;R.userData.compound(e.tyre);let L=Et(o.vx/(Math.max(60,o.v)/3.6)*.55,-.15,.15)+e.slip*.047;e.pit&&(L=0),zn(R,o,l,e.spinYaw,L,g?.12*Math.min(1,e.stop*4,(2.2-e.stop)*4):0),R.userData.polish?.(l.yaw+e.spinYaw),R.rotation.z=-l.bank+Et(-l.k*o.v/210,-.035,.035)+e.steer*.026,this.open=cr(this.open,e.drs?1:0,1-Math.exp(-t*10)),R.userData.wing.rotation.x=-1.43*this.open,R.userData.rear.visible=!!(o.braking||(e.rain||e.pit)&&e.time%1<.43);let D=g?Math.sin(Math.PI*Et((2.2-e.stop-.39)/1.37,0,1)):0,S=Et(o.v/210,0,1)*(.011*Math.sin(a*1.65)+.006*Math.sin(a*2.17));R.position.y+=S;for(let p of R.userData.rotors){let[T,P,N]=p.userData.center;p.position.set(T+Math.sign(T)*D*.405,P-S,N),p.children[1].rotation.x=-a/.382,p.rotation.y=N<0?-e.steer*(.3-.17*d):0}if(c.updateMatrixWorld(),this.combined.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.lens.setFromProjectionMatrix(this.combined),this.accelerated)for(let p of this.instances)p.count=0;for(let p of e.cars){let T=this.field[p.id];if(p===o){zn(T.mark,p,l,e.spinYaw,L);continue}let P=cr(p.prevS,p.s,r),N=Pi(P-a),V=N>=-8&&N<this.far-12,k=this.bot;V&&(Pe(P,cr(p.prevX,p.x,r),k),this.ball.center.set(k.x,k.y+.4,k.z),V=this.lens.intersectsSphere(this.ball)),T.level=oc(T.level,this.accelerated?N:N+Math.max(0,N-16)*.48,n.level);let Y=T.level;if(!this.accelerated)for(let B=0;B<3;B++)T.models[B].visible=V&&Y===B;if(T.mark.visible=V&&N<n.near*.55,T.mount.visible=V&&Y===0,!V)continue;let Z=Et(p.vx/Math.max(20,p.v/3.6),-.1,.1);if(this.accelerated){let B=this.instances[Y];zn(al,p,k,0,Z),al.updateMatrix();let Q=B.geometry.attributes,se=B.count++;B.setMatrixAt(se,al.matrix),B.setColorAt(se,T.color),Q.coverPaint.setXYZ(se,T.cover.r,T.cover.g,T.cover.b),Q.flashPaint.setXYZ(se,T.flash.r,T.flash.g,T.flash.b),Q.wingPaint.setXYZ(se,T.wing.r,T.wing.g,T.wing.b)}else zn(T.models[Y],p,k,0,Z);T.mount.visible&&(zn(T.mount,p,k,0,Z),T.plate.rotation.x=p.drs?-1.17:0,T.plate.position.z=p.drs?2.445:2.338),T.mark.visible&&zn(T.mark,p,k,0,Z)}if(this.accelerated){for(let p of this.instances)if(p.visible=!!p.count,p.count){let T=p.geometry.attributes;p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0,T.coverPaint.needsUpdate=T.flashPaint.needsUpdate=T.wingPaint.needsUpdate=!0}}this.paintSky(x,E-Math.atan(l.grade),c.fov),this.renderer.render(this.scene,c),this.effects(e,t,R)}paintSky(e,t,r){let n=this.sky,o=n.canvas.width,a=n.canvas.height,s=this.skyTexture,c=a/(2*Math.tan(r*ig/2)),l=a*.5-Math.tan(t)*c,u=Math.ceil(c*5.14),d=u*.5,g=-(.515-(e+1.434)/6.2832)*u+o*.5,_=l-d*.5;for(let h=-1;h<=1;h++){let x=Math.floor(g+h*u);if(x<o&&x+u>=0){let m=Math.max(0,x),f=Math.min(o,Math.ceil(x+u)),A=Math.ceil(a*.62);n.drawImage(s,(m-x)*s.width/u,-_*s.height/d,(f-m+.4)*s.width/u,A*s.height/d,m,0,f-m+.4,A)}}}effects(e,t,r){let n=this.fx,o=n.canvas.width,a=n.canvas.height,s=this.renderer.quality.effects;if(n.clearRect(0,0,o,a),e.rain){n.strokeStyle="rgba(206,232,255,.45)",n.lineWidth=1.15,n.beginPath();for(let c=0;c<Math.min(235,o*.18)*s;c++){let l=Math.random()*o,u=Math.random()*a;n.moveTo(l,u),n.lineTo(l+(l-o*.53)*(.02+e.p.v*18e-5),u+5+Math.random()*16)}n.stroke()}if(e.rain&&e.p.v>60)for(let c of e.cars){if(c===e.p)continue;let l=Pi(c.s-e.p.s);if(l<3||l>45)continue;let u=Pe(c.s-1.83,c.x,this.bot);ft.set(u.x,u.y+.25,u.z).project(this.camera);let d=(ft.x+1)*o*.5,g=(1-ft.y)*a*.5,_=a/(l+6);for(let h=0;h<9*s;h++){let x=h%2?1:-1,m=(e.time*2.4+h*.138)%1,f=_*(.62+m*.9);n.drawImage(this.mist,d+x*_*(.72+m*.6)-f*.5,g+_*m*.26-f*.38,f,f*.7)}}if(n.globalCompositeOperation="lighter",e.night)for(let c of this.track.chunks){if(!c.base.visible)continue;let l=Pi(c.s-e.p.s);if(!(l<-56||l>268))for(let u of c.lamps){if(ft.fromArray(u).project(this.camera),ft.z>=1||ft.z<0||Math.abs(ft.x)>1.09||Math.abs(ft.y)>1.18)continue;let d=(ft.x+1)*o/2,g=(1-ft.y)*a/2,_=a*Et(8.6*(1-ft.z)/.5+8.6/this.far,.014,.128);n.globalAlpha=e.rain?.99:.8,n.drawImage(this.headlight,d-_*1.7,g-_,_*3.4,_*2)}}for(let c of e.cars){let l=c===e.p;if(l?!r.userData.rear.visible:!c.braking&&!(e.rain&&(e.time+c.id*.19)%1<.42))continue;let u=l?0:Pi(c.s-e.p.s);if(l&&e.spin||!l&&(u<4.6||u>54||!this.field[c.id].mark.visible))continue;if(l)ft.set(0,.3,2.51).applyMatrix4(r.matrixWorld);else{let x=Pe(c.s-2.46,c.x,this.bot);ft.set(x.x,x.y+.34,x.z)}if(ft.project(this.camera),ft.z>=1||ft.z<0||Math.abs(ft.x)>1.06)continue;let d=(ft.x+1)*o/2,g=(1-ft.y)*a/2,_=a*((1-ft.z)*2+1/this.camera.far),h=_*(e.rain?.47:.34);if(n.globalAlpha=e.rain?.98:.8,n.drawImage(this.tail,d-h,g-h,h*2,h*2),l||(n.fillStyle="#ff402b",n.fillRect(d-.039*_,g-.056*_,.078*_,.112*_)),e.rain||l&&e.night){n.globalAlpha=e.rain?.78:.24;let x=g+_*(e.rain?.35:.27);n.drawImage(this.reflection,d-h*.79,x-h*.55,h*1.58,h*(e.rain?1.76:.77))}if(l&&s>.55)for(let x=-1;x<=1;x+=2)ft.set(.599*x,.783,2.487).applyMatrix4(r.matrixWorld).project(this.camera),n.globalAlpha=.63,n.drawImage(this.tail,(ft.x+1)*o/2-h*.41,(1-ft.y)*a/2-h*.6,h*.82,h*1.2)}if(n.globalAlpha=1,e.sparks||e.flash>.2)for(let c=0;c<Math.min(11,t*285)*s;c++){let l=Math.random()<.5?-1:1;ft.set(l*(.24+Math.random()*.52),.132,2.46).applyMatrix4(r.matrixWorld).project(this.camera);let u=this.particles[this.cursor++%this.particles.length];u.x=(ft.x+1)*o/2,u.y=(1-ft.y)*a/2,u.vx=l*(.12+Math.random()*.57)*a,u.vy=(Math.random()-.72)*a,u.life=.14+Math.random()*.19}n.lineWidth=Math.max(1.05,a*.0025);for(let c=this.particles.length-1;c>=0;c--){let l=this.particles[c];l.life<=0||(n.globalAlpha=Math.min(1,l.life*14),l.life>.15&&s>.55&&n.drawImage(this.tail,l.x-a*.015,l.y-a*.015,a*.03,a*.03),n.strokeStyle=l.life>.21?"#fff4a7":l.life>.12?"#ffb129":"#fc4b0e",n.beginPath(),n.moveTo(l.x,l.y),l.x+=l.vx*t,l.y+=l.vy*t,l.vy+=3.6*a*t,l.life-=t,n.lineTo(l.x+.018*l.vx,l.y+.018*l.vy),n.stroke())}if(n.globalAlpha=1,n.globalCompositeOperation="source-over",e.flash>0){let c=n.createRadialGradient(o*.5,a*.5,a*.22,o*.5,a*.5,o*.56);c.addColorStop(0,"rgba(255,25,8,0)"),c.addColorStop(1,"rgba(255,25,8,"+e.flash+")"),n.fillStyle=c,n.fillRect(0,0,o,a)}}};function ng(i,e,t){let r=document.createElement("canvas");r.width=2048,r.height=1024;let n=r.getContext("2d");n.scale(2/3,2/3),n.filter=e?"saturate(.17) brightness(.77) contrast(1.17)":"saturate(1.3) contrast(1.1)",n.drawImage(i,0,0,3072,1536),n.filter="none";let o=n.createLinearGradient(0,405,0,790);if((t?e?["#080d1aef","#111c39ed","#29314ee8","#697688ff"]:["#060922f8","#131f4cf4","#423c77f7","#ad648afb"]:e?["#1e25486b","#263b565e","#8290a8bb","#a3a8bb"]:Pt.id==="yas"?["#1b175496","#62337075","#f755307e","#ffbb83ed"]:["#1b4d83b0","#468fd7a7","#8cb1dca1","#c5dcebe8"]).forEach((u,d)=>o.addColorStop([0,.47,.84,1][d],u)),n.fillStyle=o,n.fillRect(0,0,3072,1536),t&&!e){let u=bi(1123);for(let g=0;g<930;g++)n.globalAlpha=.15+.6*u(),n.fillStyle="#eef4ff",n.fillRect(u()*3072,390+u()*310,1.15,1.15);n.globalAlpha=1;let d=n.createRadialGradient(1745,638,2,1745,638,92);d.addColorStop(0,"#fff8e6"),d.addColorStop(.13,"#f4f2fa"),d.addColorStop(.145,"#dfeaff77"),d.addColorStop(1,"#afcfff00"),n.fillStyle=d,n.fillRect(1644,530,210,210)}if(!e&&!t){let u=n.createRadialGradient(1612,701,0,1612,701,203);u.addColorStop(0,"#fffbee"),u.addColorStop(.055,"#fffcea"),u.addColorStop(.067,"#ffec98"),u.addColorStop(.22,"#ff9f247e"),u.addColorStop(1,"#fe800000"),n.fillStyle=u,n.fillRect(1350,480,530,456)}let s=bi(594),c=Pt.id==="yas",l=Pt.id==="spielberg";for(let u=0;u<3;u++){let d=l?117:c?19:Pt.id==="monza"?36:71,g=t?["#4343699f","#262e59cc","#131834da"]:e?["#727f954d","#62778a68","#515d7280"]:c?["#986e7e44","#82627d70","#68567669"]:["#6377a044","#516b8b63","#38547080"];n.fillStyle=g[u],n.beginPath(),n.moveTo(0,1024);for(let _=0;_<=768;_++){let h=_*2*Math.PI/768,x=783+u*9-d*(.47+.19*Math.sin(7*h+u)+.23*Math.cos(13*h-u)+.08*Math.sin(24*h)+.04*Math.cos(83*h)-.07*s());if(n.lineTo(_*4,x),c&&_%3===0){let m=s()**2*40+u*3;n.fillRect(_*4,x-m,6+s()*12,m+5),m>28&&(n.fillRect(_*4+4,x-m-7,1,7),n.fillStyle="#ffddb99a",n.fillRect(_*4+4,x-m-8,1,1),n.fillStyle=g[u])}}n.lineTo(3072,1024),n.closePath(),n.fill()}if(t&&c){let u=bi(569);for(let d=0;d<210;d++){let g=u()*3072,_=768-u()**3*94,h=8+u()*25;n.fillStyle=u()<.6?"#19203e":"#212951",n.fillRect(g,_,h,165),n.fillStyle=u()<.72?"#72defb":"#ff76b4",n.fillRect(g,_,h,1.6);for(let x=_+4;x<786;x+=5)for(let m=g+2;m<g+h-2;m+=4)u()<.58||(n.fillStyle=u()<.57?"#f9d290":"#a4cefe",n.fillRect(m,x,1.85,1.9))}}return r}export{Rh as View};
