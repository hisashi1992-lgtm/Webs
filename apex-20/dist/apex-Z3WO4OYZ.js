import{$ as sr,$a as rn,$b as Hi,A as ss,Aa as jn,Ab as vo,B as ls,Ba as Qt,Bb as So,Bc as tc,C as cs,Ca as Qo,Cb as Mo,Cc as ic,D as ml,Da as Ri,Db as Eo,E as qi,Ea as Ft,Eb as To,F as gl,Fa as ea,Fb as kl,G as _l,Ga as ta,Gb as Wl,H as xl,Ha as Yi,Hb as sa,I as vl,Ia as Kr,Ib as Xl,J as Sl,Ja as li,Jb as _i,K as Ml,Ka as Gt,Kb as Tt,L as El,La as Gi,Lb as wi,M as Tl,Ma as Zr,Mb as wr,N as Wn,Na as Jr,Nb as Ze,O as Xn,Oa as ji,Ob as Cr,P as bl,Pa as ia,Pb as us,Q as yl,Qa as ra,Qb as ql,R as Al,Ra as na,Rb as Yl,S as Rl,Sa as oa,Sb as jl,T as wl,Ta as Nt,Tb as la,U as Cl,Ua as Ki,Ub as Kl,V as Pl,Va as Zi,Vb as Zl,W as Dl,Wa as $r,Wb as Jl,X as Ll,Xa as Qr,Xb as $l,Y as Xo,Ya as aa,Yb as ds,Z as qo,Za as en,Zb as cr,_ as Yo,_a as tn,_b as hs,aa as jo,ab as nn,ac as ca,b as Wi,ba as Ko,bb as on,bc as Ye,c as Vo,ca as Zo,cb as an,da as Jo,db as Kn,e as zo,ea as $o,eb as Zn,ec as fa,f as kn,fa as Ul,fb as Jn,fc as Xt,g as Oi,ga as Il,gb as $n,h as pt,ha as gi,hb as Qn,i as ul,ia as Fl,ib as eo,ic as At,j as ko,ja as Nl,jb as to,jc as ps,k as Yr,ka as Ol,kb as io,kc as Ql,l as $t,la as Bl,lb as ro,lc as fr,m as jr,ma as Gl,mb as no,mc as Vi,n as O,na as Hl,nb as oo,o as He,oa as Vl,ob as ao,oc as ua,p as dl,pa as fs,pb as so,q as as,qa as yi,qb as lo,qc as bo,r as hl,ra as Bi,rb as co,rc as Ji,s as Wo,sa as Ar,sb as fo,sc as Dt,t as pl,ta as qn,tb as uo,u as bi,ua as lr,ub as ho,uc as ur,v as si,va as Rr,vb as po,w as mt,wa as Ai,wb as mo,wc as Pe,x as Wt,xa as Yn,xb as go,xc as ec,y as mi,ya as Pt,yb as _o,z as Xi,za as zl,zb as xo,zc as da}from"./apex-HUI2IVDO.js";var dr=[["Shell","hp","hp","IBM","UniCredit","AWS",16119284,15861785],["PETRONAS","star","PETRONAS","INEOS","adidas","CrowdStrike",1251104,1119515],["Chrome","mastercard","McLaren","OKX","Dell","Google",1118742,1052950],["ORACLE","Bull","ORACLE","Ford","Mobil 1","TAG HEUER",1588664,1326016],["aramco","HONDA","aramco","Cognizant","JCB","Valvoline",27489,26453],["BWT","ALPINE","BWT","BWT","E-TECH","MSC",1856223,16751307],["HAAS","GR","TOYOTA","HAAS","GR","TOYOTA",15987699,15015466],["VISA","Bull","VISA","Cash App","Ford","HUGO",16777215,1063901],["Atlassian","W","Atlassian","Gulf","KOMATSU","DURACELL",1193392,1190293],["Revolut","rings","rings","Audi","adidas","Revolut",1579034,1250326],["TWG AI","Cadillac","CADILLAC","IFS","TWG","Tommy Hilfiger",1184534,1118741]],sn=i=>"#"+i.toString(16).padStart(6,"0"),St="#0b0e16",Ke="#ffffff",Ci="#ef1122",Ph="#0059c5";function xi(i,e,t,r,n,o){i.fillStyle=e,i.fillRect(t,r,n,o)}function $i(i,e,...t){i.fillStyle=e,i.beginPath();for(let r=0;r<t.length;r+=2)i.lineTo(t[r],t[r+1]);i.closePath(),i.fill()}function Ht(i,e,t,r,n,o=0){i.beginPath(),i.arc(t,r,n,0,Math.PI*2),o?(i.strokeStyle=e,i.lineWidth=o,i.stroke()):(i.fillStyle=e,i.fill())}var ms=new WeakSet;function Qe(i,e,t,r,n,o,a,s=!1,c=800){i.save(),i.translate(t,r),ms.has(i)&&i.scale(-1,1),i.font=(s?"italic ":"")+c+' 100px Arial, "Liberation Sans", "DejaVu Sans", sans-serif',i.textAlign="center",i.textBaseline="alphabetic";let l=i.measureText(e),d=l.actualBoundingBoxAscent||72,p=l.actualBoundingBoxDescent||0;i.scale(n/l.width,o/(d+p)),i.fillStyle=a,i.fillText(e,0,(d-p)*.5),i.restore()}function rc(i,e,t,r,n,o,a=Ke){if(i.save(),i.translate(t,r),i.scale(n/100,o/100),e==="hp")Ht(i,Ke,0,0,50),Ht(i,"#0096db",0,0,48),Qe(i,"hp",-1,0,74,79,Ke,!0,700);else if(e==="Shell"){Ht(i,Ke,0,-5,48),Ht(i,Ci,0,-5,45),Ht(i,"#ffd820",0,-6,39),$i(i,Ci,-47,1,-33,44,33,44,47,1,0,-4),$i(i,"#ffd820",-39,-4,-28,36,28,36,39,-4);for(let s=-3;s<=3;s++)i.save(),i.translate(0,37),i.rotate(s*.206),$i(i,Ci,0,-73,-2,-9,2,-9),i.restore()}else if(e==="star"){Ht(i,a,0,0,46,5);for(let s=0;s<3;s++)$i(i,a,0,-48,-7,2,0,8,7,2),i.rotate(Math.PI*2/3)}else if(e==="rings")for(let s=-1.5;s<=1.5;s++)Ht(i,a,23*s,0,14,3.4);else if(e==="Bull"){Ht(i,"#ffca0c",0,0,39);for(let s of[1.06,1])i.save(),i.scale(s,s),$i(i,s===1?Ci:"#ffda28",-47,0,-36,-9,-25,-8,-11,-21,3,-19,30,-9,44,-20,35,1,17,4,8,15,-4,11,-18,29,-10,11,-30,7,-45,11,-37,6),i.restore()}else if(e==="mastercard")Ht(i,"#ed001b",-17,-5,27),Ht(i,"#ff9d00",17,-5,27),i.save(),i.beginPath(),i.arc(-17,-5,27,0,7),i.clip(),Ht(i,"#ff5c00",17,-5,27),i.restore(),Qe(i,e,0,34,97,15,a,!1,500);else if(e==="Chrome"){let s=["#ea4235","#fbbc05","#31a853"];for(let c=0;c<3;c++)i.fillStyle=s[c],i.beginPath(),i.moveTo(-38,-9),i.arc(-38,0,11,-2.6,-.45),i.fill(),i.translate(-38,0),i.rotate(2*Math.PI/3),i.translate(38,0);Ht(i,Ke,-38,0,6),Ht(i,"#3685f8",-38,0,5),Qe(i,e,13,0,73,56,a,!1,600)}else e==="Ford"?(i.scale(1,.53),Ht(i,Ke,0,0,49),Ht(i,"#09288f",0,0,45),Qe(i,e,0,0,70,55,Ke,!0)):e==="GR"?(xi(i,St,-49,-41,98,82),$i(i,Ci,0,40,14,-40,49,-40,49,40),Qe(i,"GR",0,0,83,60,Ke,!0)):e==="Gulf"?(Ht(i,Ke,0,0,46),Ht(i,"#ff751e",0,0,43),xi(i,Ke,-47,-15,94,30),Qe(i,"Gulf",0,0,74,26,"#102c61")):e==="Atlassian"?($i(i,a,-50,30,-45,-21,-42,30),$i(i,a,-42,30,-46,-12,-42,-37,-35,30),Qe(i,"ATLASSIAN",9,0,81,67,a)):e==="IBM"?Qe(i,e,0,0,95,72,a):e==="BWT"?(i.lineWidth=1.4,Qe(i,e,0,0,94,72,Ke),Qe(i,e,0,0,92,66,"#044da0")):Qe(i,e,0,0,94,68,a,["VISA","HAAS","W","IFS","adidas"].includes(e),["ORACLE","ALPINE","CADILLAC","PETRONAS"].includes(e)?600:900);i.restore()}var Dh={pod:[1024,256],cover:[1024,384],end:[384,384],front:[512,224],nose:[256,1024],wing:[512,128],cowl:[256,256]};function ha(i,e,t,r,n,o,a,s=0,c=!1){let l=e.id,d=dr[l],p=sn(e.color),u=sn(d[6]),g=sn(e.trim),_=sn(d[7]),[M,m]=Dh[t],y=[2,6,7,9].includes(l)?St:Ke;i.save(),i.translate(r,n),i.scale(o/M,a/m),i.beginPath(),i.rect(0,0,M,m),i.clip();let A=R=>xi(i,R,0,0,M,m),S=(R,...P)=>rc(i,R,...P),C=(R,...P)=>$i(i,R,...P);if(t==="pod"){if(A(p),l===0)C("#b10418",0,198,620,148,1024,6,1024,256,0,256),C(Ci,0,198,640,146,1024,90,1024,233,0,240),S("Shell",278,111,109,133),Qe(i,"UniCredit",472,94,206,54,Ke),Qe(i,"IBM",110,116,107,42,Ke);else if(l===1)A(St),C(p,0,0,860,0,415,38,0,71),C(g,0,70,340,42,935,0,724,37,0,92),S("PETRONAS",368,127,421,71),Qe(i,"adidas",93,142,94,26,Ke,!0);else if(l===2)A(St),C(p,0,0,1e3,0,630,41,218,67,0,38),C(p,0,148,223,187,761,149,1024,0,1024,256,0,256),S("Chrome",342,117,345,88);else if(l===3)C("#101854",0,230,686,146,900,2,1024,0,1024,256,0,256),C(Ke,0,64,600,24,895,0,566,34,0,77),S("ORACLE",330,112,440,85),Qe(i,"Mobil 1",309,177,139,25,Ke);else if(l===4)S("aramco",342,93,423,93),Qe(i,"Cognizant",342,165,195,32,Ke);else if(l===5)C(g,0,0,725,0,587,132,412,191,0,240),S("BWT",306,101,353,159);else if(l===6)C(Ci,0,241,550,133,855,0,1024,0,1024,256,0,256),S("HAAS",313,94,382,114,Ci);else if(l===7)C(g,0,0,924,0,701,69,428,118,0,219),S("VISA",256,78,305,109),Qe(i,"Cash App",437,143,167,33,St);else if(l===8)C("#0b1645",0,0,635,0,332,200,0,236),S("Atlassian",311,100,436,84),Qe(i,"KOMATSU",270,171,154,27,Ke);else if(l===9)C(St,0,168,212,191,694,18,854,0,1024,0,1024,256,0,256),C(g,0,160,212,178,694,12,754,0,213,191,0,175),S("Revolut",295,93,323,110,St);else{A(c?Ke:"#15161a");for(let R=0;R<9;R++)C("#707275",480+R*33,260,677+R*33,0,695+R*33,0,495+R*33,260);S("TWG AI",316,121,355,87,c?St:Ke)}C(St,0,232,535,186,889,84,1024,66,1024,256,0,256),C(g,0,224,548,179,916,69,995,65,535,190,0,239)}else if(t==="cover")if(A(u),l===0)C(p,0,259,320,173,740,63,1024,0,1024,384,0,384),C("#008051",0,234,363,146,660,75,391,148,0,245),S("hp",248,102,132,126),Qe(i,"SCUDERIA FERRARI",522,164,212,25,Ke,!0);else if(l===1){for(let R=0;R<5;R++)for(let P=0;P<10;P++)S("star",48+83*P+R%2*35,21+50*R,31,29,"#535969");S("star",252,123,155,152),C(g,0,316,546,195,955,133,1024,135,521,212,0,341)}else l===2?(C(p,0,223,489,131,832,17,1024,0,1024,384,0,384),S("mastercard",249,93,162,153)):l===3||l===7?(l===7?C(g,0,301,670,81,1024,0,1024,384,0,384):C("#0b1f74",0,205,612,127,1024,35,1024,384,0,384),S("Bull",279,123,377,214),Qe(i,"Red Bull",509,173,173,42,l===3?Ke:Ci,!0)):l===4?(S("HONDA",271,112,234,54),Qe(i,"ASTON MARTIN",265,169,218,24,Ke)):l===5?(S("ALPINE",277,107,305,72),C(g,0,271,237,257,1024,0,1024,157,0,340)):l===6?(C(Ci,0,306,1024,0,1024,384,0,384),S("GR",280,109,139,128),Qe(i,"TOYOTA",476,126,158,33,St)):l===8?(C(Ke,0,175,438,182,1024,41,1024,260,33,260),S("W",257,106,175,139),Qe(i,"DURACELL",286,212,237,38,St)):l===9?(C(g,441,0,812,0,464,384,113,384),S("rings",244,119,227,222)):(A(c?Ke:St),S("Cadillac",274,113,249,85,c?St:Ke),C("#898989",323,274,1024,0,1024,11,330,289));else if(t==="wing")A(_),l===0?(S("hp",56,62,94,94),Qe(i,"FERRARI",240,62,245,53,Ke,!0)):l===9?S("rings",216,62,250,248,g):S(d[2],213,61,349,99),xi(i,g,0,120,512,8),C(l===10?Ke:St,417,0,512,0,512,128,386,128),s&&Qe(i,String(s),458,65,String(s).length===1?39:79,73,l===10?St:Ke,!0,900);else if(t==="end"||t==="front"){let R=t==="end";A(l===1||l===2||l===9||l===10?St:l===7?Ph:l===5?g:p);let P=R?d[3]:d[4],U=l===6?Ci:Ke,E=["GR","Gulf","Ford"].includes(P)?142:268;R?(S(P,182,127,E,E===142?146:113,U),C(g,0,200,M,243,M,277,0,218),Qe(i,d[5],163,251,210,34,U)):(S(P,254,132,Math.min(E*1.26,322),85,U),C(g,0,197,512,184,512,205,0,211))}else if(t==="nose"){A(l===3?g:l===10?St:p),l===10&&xi(i,Ke,128,0,128,1024);for(let R=0;R<2;R++)xi(i,l===0?Ke:g,54+R*141,0,6,1024);S(d[1],128,393,111,118,l===3?St:y),Qe(i,d[4],128,555,127,49,l===3?St:y),Qe(i,d[5],128,705,100,47,l===3?St:y),S(d[0],128,846,85,82,l===3?St:y)}else{A(u),l===9&&C(g,187,0,236,0,137,256,88,256),l===10&&xi(i,Ke,128,0,128,256);let R=l===0||l===6||l===7?St:Ke;l===0&&(xi(i,"#059461",0,236,85,20),xi(i,p,170,236,86,20)),Qe(i,String(s),128,142,s<10?59:117,89,l===0?p:l===10?"#f92639":R,!0),Qe(i,d[1]==="star"?"AMG":e.model,128,51,134,30,l===10?"#d7a849":R)}i.restore()}var nc={pod:[0,0,448,112],podR:[448,0,448,112],cover:[0,112,448,168],coverR:[448,112,448,168],nose:[896,0,128,512],end:[0,280,192,192],front:[192,280,256,112],cowl:[448,280,192,192],shoulder:[640,280,224,112]},ln=Object.fromEntries(Object.entries(nc).map(([i,[e,t,r,n]])=>[i,[(e+2)/1024,1-(t+n-2)/512,(e+r-2)/1024,1-(t+2)/512]]));function oc(i,e,t){xi(i,Ke,0,0,1024,512);for(let[r,n]of Object.entries(nc)){let o=r.endsWith("R");if(r==="shoulder"){let[a,s,c,l]=n;xi(i,sn(dr[e.id][7]),...n);let d=dr[e.id][3];rc(i,d,a+c/2,s+l/2,["Gulf","Ford","GR"].includes(d)?95:186,86),xi(i,sn(e.trim),a,s+l-10,c,10)}else o&&ms.add(i),ha(i,e,r.replace(/R$/,""),...n,t,o),ms.delete(i)}}function pa(i){return[768+320*(i%4),1794+42*Math.floor(i/4),320,40]}var ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let n=r[e];if(n!==void 0){let o=n.indexOf(t);o!==-1&&n.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let n=r.slice(0);for(let o=0,a=n.length;o<a;o++)n[o].call(this,e);e.target=null}}};var Ie=class i{constructor(e,t,r,n,o,a,s,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,n,o,a,s,c,l)}set(e,t,r,n,o,a,s,c,l){let d=this.elements;return d[0]=e,d[1]=n,d[2]=s,d[3]=t,d[4]=o,d[5]=c,d[6]=r,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,n=t.elements,o=this.elements,a=r[0],s=r[3],c=r[6],l=r[1],d=r[4],p=r[7],u=r[2],g=r[5],_=r[8],M=n[0],m=n[3],f=n[6],y=n[1],A=n[4],S=n[7],C=n[2],R=n[5],P=n[8];return o[0]=a*M+s*y+c*C,o[3]=a*m+s*A+c*R,o[6]=a*f+s*S+c*P,o[1]=l*M+d*y+p*C,o[4]=l*m+d*A+p*R,o[7]=l*f+d*S+p*P,o[2]=u*M+g*y+_*C,o[5]=u*m+g*A+_*R,o[8]=u*f+g*S+_*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*s*l-r*o*d+r*s*c+n*o*l-n*a*c}invert(){let e=this.elements,t=e[0],r=e[1],n=e[2],o=e[3],a=e[4],s=e[5],c=e[6],l=e[7],d=e[8],p=d*a-s*l,u=s*c-d*o,g=l*o-a*c,_=t*p+r*u+n*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=p*M,e[1]=(n*l-d*r)*M,e[2]=(s*r-n*a)*M,e[3]=u*M,e[4]=(d*t-n*c)*M,e[5]=(n*o-s*t)*M,e[6]=g*M,e[7]=(r*c-l*t)*M,e[8]=(a*t-r*o)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,n,o,a,s){let c=Math.cos(o),l=Math.sin(o);return this.set(r*c,r*l,-r*(c*a+l*s)+a+e,-n*l,n*c,-n*(-l*a+c*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(gs.makeScale(e,t)),this}rotate(e){return this.premultiply(gs.makeRotation(-e)),this}translate(e,t){return this.premultiply(gs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let n=0;n<9;n++)if(t[n]!==r[n])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gs=new Ie;function ma(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sc(){let i=cn("canvas");return i.style.display="block",i}var ac={};function hr(i){i in ac||(ac[i]=!0,console.warn(i))}function lc(i,e,t){return new Promise(function(r,n){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:r()}}setTimeout(o,t)})}var cc=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){let i={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(n,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Ze&&(n.r=Pi(n.r),n.g=Pi(n.g),n.b=Pi(n.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(n.r=Pr(n.r),n.g=Pr(n.g),n.b=Pr(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?wr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,a){return n.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,o){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(n,o)},toWorkingColorSpace:function(n,o){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(n,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[wi]:{primaries:e,whitePoint:r,transfer:wr,toXYZ:cc,fromXYZ:fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:r,transfer:Ze,toXYZ:cc,fromXYZ:fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var Xe=Lh();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fn,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{fn===void 0&&(fn=cn("canvas")),fn.width=e.width,fn.height=e.height;let n=fn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),r=fn}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cn("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let n=r.getImageData(0,0,e.width,e.height),o=n.data;for(let a=0;a<o.length;a++)o[a]=Pi(o[a]/255)*255;return r.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Pi(t[r]/255)*255):t[r]=Pi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Uh=0,pr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?o.push(_s(n[a].image)):o.push(_s(n[a]))}else o=_s(n);r.url=o}return t||(e.images[this.uuid]=r),r}};function _s(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ih=0,xs=new O,gt=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,r=Ai,n=Ai,o=Qt,a=Ri,s=Nt,c=Ft,l=i.DEFAULT_ANISOTROPY,d=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Oi(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xs).x}get height(){return this.source.getSize(xs).y}get depth(){return this.source.getSize(xs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fs)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case Yn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case Yn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gt.DEFAULT_IMAGE=null;gt.DEFAULT_MAPPING=fs;gt.DEFAULT_ANISOTROPY=1;var et=class i{constructor(e=0,t=0,r=0,n=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,n){return this.x=e,this.y=t,this.z=r,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,n=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*n+a[12]*o,this.y=a[1]*t+a[5]*r+a[9]*n+a[13]*o,this.z=a[2]*t+a[6]*r+a[10]*n+a[14]*o,this.w=a[3]*t+a[7]*r+a[11]*n+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,n,o,c=e.elements,l=c[0],d=c[4],p=c[8],u=c[1],g=c[5],_=c[9],M=c[2],m=c[6],f=c[10];if(Math.abs(d-u)<.01&&Math.abs(p-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+M)<.1&&Math.abs(_+m)<.1&&Math.abs(l+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,S=(g+1)/2,C=(f+1)/2,R=(d+u)/4,P=(p+M)/4,U=(_+m)/4;return A>S&&A>C?A<.01?(r=0,n=.707106781,o=.707106781):(r=Math.sqrt(A),n=R/r,o=P/r):S>C?S<.01?(r=.707106781,n=0,o=.707106781):(n=Math.sqrt(S),r=R/n,o=U/n):C<.01?(r=.707106781,n=.707106781,o=0):(o=Math.sqrt(C),r=P/o,n=U/o),this.set(r,n,o,t),this}let y=Math.sqrt((m-_)*(m-_)+(p-M)*(p-M)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(p-M)/y,this.z=(u-d)/y,this.w=Math.acos((l+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(pt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var _a=class extends ii{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let n={width:e,height:t,depth:r.depth},o=new gt(n);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=r,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ri=class extends _a{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}};var un=class extends gt{constructor(e=null,t=1,r=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends gt{constructor(e=null,t=1,r=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:n},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let o=r.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Di):Di.fromBufferAttribute(o,a),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),va.copy(r.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let n=e.children;for(let o=0,a=n.length;o<a;o++)this.expandByObject(n[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),Sa.subVectors(this.max,yo),dn.subVectors(e.a,yo),hn.subVectors(e.b,yo),pn.subVectors(e.c,yo),mr.subVectors(hn,dn),gr.subVectors(pn,hn),Dr.subVectors(dn,pn);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Dr.z,Dr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Dr.z,0,-Dr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Dr.y,Dr.x,0];return!vs(t,dn,hn,pn,Sa)||(t=[1,0,0,0,1,0,0,0,1],!vs(t,dn,hn,pn,Sa))?!1:(Ma.crossVectors(mr,gr),t=[Ma.x,Ma.y,Ma.z],vs(t,dn,hn,pn,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new O,new O,new O,new O,new O,new O,new O,new O],Di=new O,va=new vi,dn=new O,hn=new O,pn=new O,mr=new O,gr=new O,Dr=new O,yo=new O,Sa=new O,Ma=new O,Lr=new O;function vs(i,e,t,r,n){for(let o=0,a=i.length-3;o<=a;o+=3){Lr.fromArray(i,o);let s=n.x*Math.abs(Lr.x)+n.y*Math.abs(Lr.y)+n.z*Math.abs(Lr.z),c=e.dot(Lr),l=t.dot(Lr),d=r.dot(Lr);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>s)return!1}return!0}var Fh=new vi,Ao=new O,Ss=new O,qt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Fh.setFromPoints(e).getCenter(r);let n=0;for(let o=0,a=e.length;o<a;o++)n=Math.max(n,r.distanceToSquared(e[o]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),n=(r-this.radius)*.5;this.center.addScaledVector(Ao,n/r),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ss.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Ss)),this.expandByPoint(Ao.copy(e.center).sub(Ss))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var er=new O,Ms=new O,Ea=new O,_r=new O,Es=new O,Ta=new O,Ts=new O,ba=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,r,n){Ms.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(Ms);let o=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),s=_r.dot(this.direction),c=-_r.dot(Ea),l=_r.lengthSq(),d=Math.abs(1-a*a),p,u,g,_;if(d>0)if(p=a*c-s,u=a*s-c,_=o*d,p>=0)if(u>=-_)if(u<=_){let M=1/d;p*=M,u*=M,g=p*(p+a*u+2*s)+u*(a*p+u+2*c)+l}else u=o,p=Math.max(0,-(a*u+s)),g=-p*p+u*(u+2*c)+l;else u=-o,p=Math.max(0,-(a*u+s)),g=-p*p+u*(u+2*c)+l;else u<=-_?(p=Math.max(0,-(-a*o+s)),u=p>0?-o:Math.min(Math.max(-o,-c),o),g=-p*p+u*(u+2*c)+l):u<=_?(p=0,u=Math.min(Math.max(-o,-c),o),g=u*(u+2*c)+l):(p=Math.max(0,-(a*o+s)),u=p>0?o:Math.min(Math.max(-o,-c),o),g=-p*p+u*(u+2*c)+l);else u=a>0?-o:o,p=Math.max(0,-(a*u+s)),g=-p*p+u*(u+2*c)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,p),n&&n.copy(Ms).addScaledVector(Ea,u),g}intersectSphere(e,t){er.subVectors(e.center,this.origin);let r=er.dot(this.direction),n=er.dot(er)-r*r,o=e.radius*e.radius;if(n>o)return null;let a=Math.sqrt(o-n),s=r-a,c=r+a;return c<0?null:s<0?this.at(c,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,n,o,a,s,c,l=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(r=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(r=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),d>=0?(o=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(o=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),r>a||o>n||((o>r||isNaN(r))&&(r=o),(a<n||isNaN(n))&&(n=a),p>=0?(s=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(s=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),r>c||s>n)||((s>r||r!==r)&&(r=s),(c<n||n!==n)&&(n=c),n<0)?null:this.at(r>=0?r:n,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,r,n,o){Es.subVectors(t,e),Ta.subVectors(r,e),Ts.crossVectors(Es,Ta);let a=this.direction.dot(Ts),s;if(a>0){if(n)return null;s=1}else if(a<0)s=-1,a=-a;else return null;_r.subVectors(this.origin,e);let c=s*this.direction.dot(Ta.crossVectors(_r,Ta));if(c<0)return null;let l=s*this.direction.dot(Es.cross(_r));if(l<0||c+l>a)return null;let d=-s*_r.dot(Ts);return d<0?null:this.at(d/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var uc=new Ye,dc=new jr,Yt=class i{constructor(e=0,t=0,r=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,n=this._order){return this._x=e,this._y=t,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){let n=e.elements,o=n[0],a=n[4],s=n[8],c=n[1],l=n[5],d=n[9],p=n[2],u=n[6],g=n[10];switch(t){case"XYZ":this._y=Math.asin(pt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(s,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-pt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(s,g));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var mn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Nh=0,hc=new O,gn=new jr,tr=new Ye,ya=new O,Ro=new O,Oh=new O,Bh=new jr,pc=new O(1,0,0),mc=new O(0,1,0),gc=new O(0,0,1),_c={type:"added"},Gh={type:"removed"},_n={type:"childadded",child:null},bs={type:"childremoved",child:null},ot=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Yt,r=new jr,n=new O(1,1,1);function o(){r.setFromEuler(t,!1)}function a(){t.setFromQuaternion(r,void 0,!1)}t._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ie}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.multiply(gn),this}rotateOnWorldAxis(e,t){return gn.setFromAxisAngle(e,t),this.quaternion.premultiply(gn),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ya.copy(e):ya.set(e,t,r);let n=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Ro,ya,this.up):tr.lookAt(ya,Ro,this.up),this.quaternion.setFromRotationMatrix(tr),n&&(tr.extractRotation(n.matrixWorld),gn.setFromRotationMatrix(tr),this.quaternion.premultiply(gn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),_n.child=e,this.dispatchEvent(_n),_n.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gh),bs.child=e,this.dispatchEvent(bs),bs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),_n.child=e,this.dispatchEvent(_n),_n.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,Oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,Bh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,n=t.length;r<n;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(s=>({...s})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let p=c[l];o(e.shapes,p)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,l=this.material.length;c<l;c++)s.push(o(e.materials,this.material[c]));n.material=s}else n.material=o(e.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];n.animations.push(o(e.animations,c))}}if(t){let s=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),p=a(e.shapes),u=a(e.skeletons),g=a(e.animations),_=a(e.nodes);s.length>0&&(r.geometries=s),c.length>0&&(r.materials=c),l.length>0&&(r.textures=l),d.length>0&&(r.images=d),p.length>0&&(r.shapes=p),u.length>0&&(r.skeletons=u),g.length>0&&(r.animations=g),_.length>0&&(r.nodes=_)}return r.object=n,r;function a(s){let c=[];for(let l in s){let d=s[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){let n=e.children[r];this.add(n.clone())}return this}};ot.DEFAULT_UP=new O(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new O,ir=new O,ys=new O,rr=new O,xn=new O,vn=new O,xc=new O,As=new O,Rs=new O,ws=new O,Cs=new et,Ps=new et,Ds=new et,xr=class i{constructor(e=new O,t=new O,r=new O){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,n){n.subVectors(r,t),Li.subVectors(e,t),n.cross(Li);let o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(e,t,r,n,o){Li.subVectors(n,t),ir.subVectors(r,t),ys.subVectors(e,t);let a=Li.dot(Li),s=Li.dot(ir),c=Li.dot(ys),l=ir.dot(ir),d=ir.dot(ys),p=a*l-s*s;if(p===0)return o.set(0,0,0),null;let u=1/p,g=(l*c-s*d)*u,_=(a*d-s*c)*u;return o.set(1-g-_,_,g)}static containsPoint(e,t,r,n){return this.getBarycoord(e,t,r,n,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,r,n,o,a,s,c){return this.getBarycoord(e,t,r,n,rr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,rr.x),c.addScaledVector(a,rr.y),c.addScaledVector(s,rr.z),c)}static getInterpolatedAttribute(e,t,r,n,o,a){return Cs.setScalar(0),Ps.setScalar(0),Ds.setScalar(0),Cs.fromBufferAttribute(e,t),Ps.fromBufferAttribute(e,r),Ds.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Cs,o.x),a.addScaledVector(Ps,o.y),a.addScaledVector(Ds,o.z),a}static isFrontFacing(e,t,r,n){return Li.subVectors(r,t),ir.subVectors(e,t),Li.cross(ir).dot(n)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,n){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,r,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Li.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,n,o){return i.getInterpolation(e,this.a,this.b,this.c,t,r,n,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r=this.a,n=this.b,o=this.c,a,s;xn.subVectors(n,r),vn.subVectors(o,r),As.subVectors(e,r);let c=xn.dot(As),l=vn.dot(As);if(c<=0&&l<=0)return t.copy(r);Rs.subVectors(e,n);let d=xn.dot(Rs),p=vn.dot(Rs);if(d>=0&&p<=d)return t.copy(n);let u=c*p-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(r).addScaledVector(xn,a);ws.subVectors(e,o);let g=xn.dot(ws),_=vn.dot(ws);if(_>=0&&g<=_)return t.copy(o);let M=g*l-c*_;if(M<=0&&l>=0&&_<=0)return s=l/(l-_),t.copy(r).addScaledVector(vn,s);let m=d*_-g*p;if(m<=0&&p-d>=0&&g-_>=0)return xc.subVectors(o,n),s=(p-d)/(p-d+(g-_)),t.copy(n).addScaledVector(xc,s);let f=1/(m+M+u);return a=M*f,s=u*f,t.copy(r).addScaledVector(xn,a).addScaledVector(vn,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function Ls(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Me=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,r,n=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=r,Xe.colorSpaceToWorking(this,n),this}setHSL(e,t,r,n=Xe.workingColorSpace){if(e=ul(e,1),t=pt(t,0,1),r=pt(r,0,1),t===0)this.r=this.g=this.b=r;else{let o=r<=.5?r*(1+t):r+t-r*t,a=2*r-o;this.r=Ls(a,o,e+1/3),this.g=Ls(a,o,e),this.b=Ls(a,o,e-1/3)}return Xe.colorSpaceToWorking(this,n),this}setStyle(e,t=Tt){function r(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=n[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let r=vc[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Xe.workingToColorSpace(jt.copy(this),e),Math.round(pt(jt.r*255,0,255))*65536+Math.round(pt(jt.g*255,0,255))*256+Math.round(pt(jt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(jt.copy(this),t);let r=jt.r,n=jt.g,o=jt.b,a=Math.max(r,n,o),s=Math.min(r,n,o),c,l,d=(s+a)/2;if(s===a)c=0,l=0;else{let p=a-s;switch(l=d<=.5?p/(a+s):p/(2-a-s),a){case r:c=(n-o)/p+(n<o?6:0);break;case n:c=(o-r)/p+2;break;case o:c=(r-n)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Tt){Xe.workingToColorSpace(jt.copy(this),e);let t=jt.r,r=jt.g,n=jt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(n*255)})`}offsetHSL(e,t,r){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Aa);let r=ko(vr.h,Aa.h,t),n=ko(vr.s,Aa.s,t),o=ko(vr.l,Aa.l,t);return this.setHSL(r,n,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,n=this.b,o=e.elements;return this.r=o[0]*t+o[3]*r+o[6]*n,this.g=o[1]*t+o[4]*r+o[7]*n,this.b=o[2]*t+o[5]*r+o[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Me;Me.NAMES=vc;var Hh=0,Si=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Xi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wn,this.blendDst=Xn,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=us,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(r):n&&n.isVector3&&r&&r.isVector3?n.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(r.blending=this.blending),this.side!==si&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Wn&&(r.blendSrc=this.blendSrc),this.blendDst!==Xn&&(r.blendDst=this.blendDst),this.blendEquation!==qi&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==us&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function n(o){let a=[];for(let s in o){let c=o[s];delete c.metadata,a.push(c)}return a}if(t){let o=n(e.textures),a=n(e.images);o.length>0&&(r.textures=o),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let n=t.length;r=new Array(n);for(let o=0;o!==n;++o)r[o]=t[o].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var nr=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new O,Ra=new He,Vh=0,_t=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=ds,this.updateRanges=[],this.gpuType=Gt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[e+n]=t.array[r+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Yr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=$t(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this}setXYZW(e,t,r,n,o){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),r=$t(r,this.array),n=$t(n,this.array),o=$t(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=n,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ds&&(e.usage=this.usage),e}};var Sn=class extends _t{constructor(e,t,r){super(new Uint16Array(e),t,r)}};var Mn=class extends _t{constructor(e,t,r){super(new Uint32Array(e),t,r)}};var Mi=class extends _t{constructor(e,t,r){super(new Float32Array(e),t,r)}};var zh=0,Ei=new Ye,Us=new ot,En=new O,ci=new vi,wo=new vi,Ot=new O,Vt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ma(e)?Mn:Sn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let o=new Ie().getNormalMatrix(e);r.applyNormalMatrix(o),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,r){return Ei.makeTranslation(e,t,r),this.applyMatrix4(Ei),this}scale(e,t,r){return Ei.makeScale(e,t,r),this.applyMatrix4(Ei),this}lookAt(e){return Us.lookAt(e),Us.updateMatrix(),this.applyMatrix4(Us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(En).negate(),this.translate(En.x,En.y,En.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let r=[];for(let n=0,o=e.length;n<o;n++){let a=e[n];r.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mi(r,3))}else{let r=Math.min(e.length,t.count);for(let n=0;n<r;n++){let o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,n=t.length;r<n;r++){let o=t[r];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let r=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let s=t[o];wo.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(ci.min,wo.min),ci.expandByPoint(Ot),Ot.addVectors(ci.max,wo.max),ci.expandByPoint(Ot)):(ci.expandByPoint(wo.min),ci.expandByPoint(wo.max))}ci.getCenter(r);let n=0;for(let o=0,a=e.count;o<a;o++)Ot.fromBufferAttribute(e,o),n=Math.max(n,r.distanceToSquared(Ot));if(t)for(let o=0,a=t.length;o<a;o++){let s=t[o],c=this.morphTargetsRelative;for(let l=0,d=s.count;l<d;l++)Ot.fromBufferAttribute(s,l),c&&(En.fromBufferAttribute(e,l),Ot.add(En)),n=Math.max(n,r.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=t.position,n=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*r.count),4));let a=this.getAttribute("tangent"),s=[],c=[];for(let U=0;U<r.count;U++)s[U]=new O,c[U]=new O;let l=new O,d=new O,p=new O,u=new He,g=new He,_=new He,M=new O,m=new O;function f(U,E,h){l.fromBufferAttribute(r,U),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,h),u.fromBufferAttribute(o,U),g.fromBufferAttribute(o,E),_.fromBufferAttribute(o,h),d.sub(l),p.sub(l),g.sub(u),_.sub(u);let T=1/(g.x*_.y-_.x*g.y);isFinite(T)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(T),m.copy(p).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(T),s[U].add(M),s[E].add(M),s[h].add(M),c[U].add(m),c[E].add(m),c[h].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,E=y.length;U<E;++U){let h=y[U],T=h.start,D=h.count;for(let G=T,z=T+D;G<z;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new O,S=new O,C=new O,R=new O;function P(U){C.fromBufferAttribute(n,U),R.copy(C);let E=s[U];A.copy(E),A.sub(C.multiplyScalar(C.dot(E))).normalize(),S.crossVectors(R,E);let T=S.dot(c[U])<0?-1:1;a.setXYZW(U,A.x,A.y,A.z,T)}for(let U=0,E=y.length;U<E;++U){let h=y[U],T=h.start,D=h.count;for(let G=T,z=T+D;G<z;G+=3)P(e.getX(G+0)),P(e.getX(G+1)),P(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let u=0,g=r.count;u<g;u++)r.setXYZ(u,0,0,0);let n=new O,o=new O,a=new O,s=new O,c=new O,l=new O,d=new O,p=new O;if(e)for(let u=0,g=e.count;u<g;u+=3){let _=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,_),o.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),d.subVectors(a,o),p.subVectors(n,o),d.cross(p),s.fromBufferAttribute(r,_),c.fromBufferAttribute(r,M),l.fromBufferAttribute(r,m),s.add(d),c.add(d),l.add(d),r.setXYZ(_,s.x,s.y,s.z),r.setXYZ(M,c.x,c.y,c.z),r.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,g=t.count;u<g;u+=3)n.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,o),p.subVectors(n,o),d.cross(p),r.setXYZ(u+0,d.x,d.y,d.z),r.setXYZ(u+1,d.x,d.y,d.z),r.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(s,c){let l=s.array,d=s.itemSize,p=s.normalized,u=new l.constructor(c.length*d),g=0,_=0;for(let M=0,m=c.length;M<m;M++){s.isInterleavedBufferAttribute?g=c[M]*s.data.stride+s.offset:g=c[M]*d;for(let f=0;f<d;f++)u[_++]=l[g++]}return new _t(u,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,r=this.index.array,n=this.attributes;for(let s in n){let c=n[s],l=e(c,r);t.setAttribute(s,l)}let o=this.morphAttributes;for(let s in o){let c=[],l=o[s];for(let d=0,p=l.length;d<p;d++){let u=l[d],g=e(u,r);c.push(g)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let s=0,c=a.length;s<c;s++){let l=a[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let c in r){let l=r[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let p=0,u=l.length;p<u;p++){let g=l[p];d.push(g.toJSON(e.data))}d.length>0&&(n[c]=d,o=!0)}o&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let n=e.attributes;for(let l in n){let d=n[l];this.setAttribute(l,d.clone(t))}let o=e.morphAttributes;for(let l in o){let d=[],p=o[l];for(let u=0,g=p.length;u<g;u++)d.push(p[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new Ye,Ur=new ba,wa=new qt,Mc=new O,Ca=new O,Pa=new O,Da=new O,Is=new O,La=new O,Ec=new O,Ua=new O,ut=class extends ot{constructor(e=new Vt,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){let n=t[r[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){let s=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){let r=this.geometry,n=r.attributes.position,o=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(n,e);let s=this.morphTargetInfluences;if(o&&s){La.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let d=s[c],p=o[c];d!==0&&(Is.fromBufferAttribute(p,e),a?La.addScaledVector(Is,d):La.addScaledVector(Is.sub(t),d))}t.add(La)}return t}raycast(e,t){let r=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),wa.copy(r.boundingSphere),wa.applyMatrix4(o),Ur.copy(e.ray).recast(e.near),!(wa.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(wa,Mc)===null||Ur.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(Sc.copy(o).invert(),Ur.copy(e.ray).applyMatrix4(Sc),!(r.boundingBox!==null&&Ur.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,r){let n,o=this.geometry,a=this.material,s=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,p=o.attributes.normal,u=o.groups,g=o.drawRange;if(s!==null)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let m=u[_],f=a[m.materialIndex],y=Math.max(m.start,g.start),A=Math.min(s.count,Math.min(m.start+m.count,g.start+g.count));for(let S=y,C=A;S<C;S+=3){let R=s.getX(S),P=s.getX(S+1),U=s.getX(S+2);n=Ia(this,f,e,r,l,d,p,R,P,U),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let _=Math.max(0,g.start),M=Math.min(s.count,g.start+g.count);for(let m=_,f=M;m<f;m+=3){let y=s.getX(m),A=s.getX(m+1),S=s.getX(m+2);n=Ia(this,a,e,r,l,d,p,y,A,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=u.length;_<M;_++){let m=u[_],f=a[m.materialIndex],y=Math.max(m.start,g.start),A=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let S=y,C=A;S<C;S+=3){let R=S,P=S+1,U=S+2;n=Ia(this,f,e,r,l,d,p,R,P,U),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let _=Math.max(0,g.start),M=Math.min(c.count,g.start+g.count);for(let m=_,f=M;m<f;m+=3){let y=m,A=m+1,S=m+2;n=Ia(this,a,e,r,l,d,p,y,A,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function kh(i,e,t,r,n,o,a,s){let c;if(e.side===mt?c=r.intersectTriangle(a,o,n,!0,s):c=r.intersectTriangle(n,o,a,e.side===si,s),c===null)return null;Ua.copy(s),Ua.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ua);return l<t.near||l>t.far?null:{distance:l,point:Ua.clone(),object:i}}function Ia(i,e,t,r,n,o,a,s,c,l){i.getVertexPosition(s,Ca),i.getVertexPosition(c,Pa),i.getVertexPosition(l,Da);let d=kh(i,e,t,r,Ca,Pa,Da,Ec);if(d){let p=new O;xr.getBarycoord(Ec,Ca,Pa,Da,p),n&&(d.uv=xr.getInterpolatedAttribute(n,s,c,l,p,new He)),o&&(d.uv1=xr.getInterpolatedAttribute(o,s,c,l,p,new He)),a&&(d.normal=xr.getInterpolatedAttribute(a,s,c,l,p,new O),d.normal.dot(r.direction)>0&&d.normal.multiplyScalar(-1));let u={a:s,b:c,c:l,normal:new O,materialIndex:0};xr.getNormal(Ca,Pa,Da,u.normal),d.face=u,d.barycoord=p}return d}var Sr=class i extends Vt{constructor(e=1,t=1,r=1,n=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:n,heightSegments:o,depthSegments:a};let s=this;n=Math.floor(n),o=Math.floor(o),a=Math.floor(a);let c=[],l=[],d=[],p=[],u=0,g=0;_("z","y","x",-1,-1,r,t,e,a,o,0),_("z","y","x",1,-1,r,t,-e,a,o,1),_("x","z","y",1,1,e,r,t,n,a,2),_("x","z","y",1,-1,e,r,-t,n,a,3),_("x","y","z",1,-1,e,t,r,n,o,4),_("x","y","z",-1,-1,e,t,-r,n,o,5),this.setIndex(c),this.setAttribute("position",new Mi(l,3)),this.setAttribute("normal",new Mi(d,3)),this.setAttribute("uv",new Mi(p,2));function _(M,m,f,y,A,S,C,R,P,U,E){let h=S/P,T=C/U,D=S/2,G=C/2,z=R/2,X=P+1,q=U+1,Z=0,H=0,ne=new O;for(let F=0;F<q;F++){let ee=F*T-G;for(let te=0;te<X;te++){let ge=te*h-D;ne[M]=ge*y,ne[m]=ee*A,ne[f]=z,l.push(ne.x,ne.y,ne.z),ne[M]=0,ne[m]=0,ne[f]=R>0?1:-1,d.push(ne.x,ne.y,ne.z),p.push(te/P),p.push(1-F/U),Z+=1}}for(let F=0;F<U;F++)for(let ee=0;ee<P;ee++){let te=u+ee+X*F,ge=u+ee+X*(F+1),De=u+(ee+1)+X*(F+1),we=u+(ee+1)+X*F;c.push(te,ge,we),c.push(ge,De,we),H+=6}s.addGroup(g,H,E),g+=H,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(i){let e={};for(let t in i){e[t]={};for(let r in i[t]){let n=i[t][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=n.clone():Array.isArray(n)?e[t][r]=n.slice():e[t][r]=n}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let r=or(i[t]);for(let n in r)e[n]=r[n]}return e}function Tc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fa(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var bc={clone:or,merge:Kt};var yc=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Ac=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;var ei=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yc,this.fragmentShader=Ac,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Tc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let n in this.extensions)this.extensions[n]===!0&&(r[n]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}};var Tn=class extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};var Mr=new O,Rc=new He,wc=new He,wt=class extends Tn{constructor(e=50,t=1,r=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kn*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,wc),t.subVectors(wc,Rc)}setViewOffset(e,t,r,n,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,r=2*t,n=this.aspect*r,o=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*n/c,t-=a.offsetY*r/l,n*=a.width/c,r*=a.height/l}let s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bn=-90,yn=1,Na=class extends ot{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new wt(bn,yn,e,t);n.layers=this.layers,this.add(n);let o=new wt(bn,yn,e,t);o.layers=this.layers,this.add(o);let a=new wt(bn,yn,e,t);a.layers=this.layers,this.add(a);let s=new wt(bn,yn,e,t);s.layers=this.layers,this.add(s);let c=new wt(bn,yn,e,t);c.layers=this.layers,this.add(c);let l=new wt(bn,yn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,n,o,a,s,c]=t;for(let l of t)this.remove(l);if(e===Hi)r.up.set(0,1,0),r.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ca)r.up.set(0,-1,0),r.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,s,c,l,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,n),e.render(t,o),e.setRenderTarget(r,1,n),e.render(t,a),e.setRenderTarget(r,2,n),e.render(t,s),e.setRenderTarget(r,3,n),e.render(t,c),e.setRenderTarget(r,4,n),e.render(t,l),r.texture.generateMipmaps=M,e.setRenderTarget(r,5,n),e.render(t,d),e.setRenderTarget(p,u,g),e.xr.enabled=_,r.texture.needsPMREMUpdate=!0}};var An=class extends gt{constructor(e=[],t=yi,r,n,o,a,s,c,l,d){super(e,t,r,n,o,a,s,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Oa=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},n=[r,r,r,r,r,r];this.texture=new An(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Sr(5,5,5),o=new ei({name:"CubemapFromEquirect",uniforms:or(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:mt,blending:mi});o.uniforms.tEquirect.value=t;let a=new ut(n,o),s=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Qt),new Na(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,n=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,n);e.setRenderTarget(o)}};var Zt=class extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Wh={type:"move"},Rn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let n=null,o=null,a=null,s=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,r),f=this._getHandJoint(l,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let d=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=d.position.distanceTo(p.position),g=.02,_=.005;l.inputState.pinching&&u>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,r),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(n=t.getPose(e.targetRaySpace,r),n===null&&o!==null&&(n=o),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Wh)))}return s!==null&&(s.visible=n!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Zt;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}};var Co=class i{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=r}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}};var Po=class extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ba=class extends gt{constructor(e=null,t=1,r=1,n,o,a,s,c,l=Pt,d=Pt,p,u){super(null,a,s,c,l,d,n,o,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends _t{constructor(e,t,r,n=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var wn=new Ye,Cc=new Ye,Ga=[],Pc=new vi,Xh=new Ye,Do=new ut,Lo=new qt,Ir=class extends ut{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<r;n++)this.setMatrixAt(n,Xh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,wn),Pc.copy(e.boundingBox).applyMatrix4(wn),this.boundingBox.union(Pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,wn),Lo.copy(e.boundingSphere).applyMatrix4(wn),this.boundingSphere.union(Lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let r=t.morphTargetInfluences,n=this.morphTexture.source.data.data,o=r.length+1,a=e*o+1;for(let s=0;s<r.length;s++)r[s]=n[a+s]}raycast(e,t){let r=this.matrixWorld,n=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(r),e.ray.intersectsSphere(Lo)!==!1))for(let o=0;o<n;o++){this.getMatrixAt(o,wn),Cc.multiplyMatrices(r,wn),Do.matrixWorld=Cc,Do.raycast(e,Ga);for(let a=0,s=Ga.length;a<s;a++){let c=Ga[a];c.instanceId=o,c.object=this,t.push(c)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let r=t.morphTargetInfluences,n=r.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(n*this.count),n,this.count,$r,Gt));let o=this.morphTexture.source.data.data,a=0;for(let l=0;l<r.length;l++)a+=r[l];let s=this.geometry.morphTargetsRelative?1:1-a,c=n*e;o[c]=s,o.set(r,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Fs=new O,qh=new O,Yh=new Ie,Ui=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,n){return this.normal.set(e,t,r),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let n=Fs.subVectors(r,t).cross(qh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Fs),n=this.normal.dot(r);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/n;return o<0||o>1?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Yh.getNormalMatrix(e),n=this.coplanarPoint(Fs).applyMatrix4(e),o=this.normal.applyMatrix3(r).normalize();return this.constant=-n.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}};var Fr=new qt,jh=new He(.5,.5),Ha=new O,fi=class{constructor(e=new Ui,t=new Ui,r=new Ui,n=new Ui,o=new Ui,a=new Ui){this.planes=[e,t,r,n,o,a]}set(e,t,r,n,o,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(n),s[4].copy(o),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Hi,r=!1){let n=this.planes,o=e.elements,a=o[0],s=o[1],c=o[2],l=o[3],d=o[4],p=o[5],u=o[6],g=o[7],_=o[8],M=o[9],m=o[10],f=o[11],y=o[12],A=o[13],S=o[14],C=o[15];if(n[0].setComponents(l-a,g-d,f-_,C-y).normalize(),n[1].setComponents(l+a,g+d,f+_,C+y).normalize(),n[2].setComponents(l+s,g+p,f+M,C+A).normalize(),n[3].setComponents(l-s,g-p,f-M,C-A).normalize(),r)n[4].setComponents(c,u,m,S).normalize(),n[5].setComponents(l-c,g-u,f-m,C-S).normalize();else if(n[4].setComponents(l-c,g-u,f-m,C-S).normalize(),t===Hi)n[5].setComponents(l+c,g+u,f+m,C+S).normalize();else if(t===ca)n[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){Fr.center.set(0,0,0);let t=jh.distanceTo(e.center);return Fr.radius=.7071067811865476+t,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){let t=this.planes,r=e.center,n=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(r)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let n=t[r];if(Ha.x=n.normal.x>0?e.max.x:e.min.x,Ha.y=n.normal.y>0?e.max.y:e.min.y,Ha.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nr=class extends gt{constructor(e,t,r,n,o,a,s,c,l){super(e,t,r,n,o,a,s,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cn=class extends gt{constructor(e,t,r=li,n,o,a,s=Pt,c=Pt,l,d=Ki,p=1){if(d!==Ki&&d!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,n,o,a,s,c,d,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Pn=class extends gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Dn=class i extends Vt{constructor(e=1,t=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:n};let o=e/2,a=t/2,s=Math.floor(r),c=Math.floor(n),l=s+1,d=c+1,p=e/s,u=t/c,g=[],_=[],M=[],m=[];for(let f=0;f<d;f++){let y=f*u-a;for(let A=0;A<l;A++){let S=A*p-o;_.push(S,-y,0),M.push(0,0,1),m.push(A/s),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<s;y++){let A=y+l*f,S=y+l*(f+1),C=y+1+l*(f+1),R=y+1+l*f;g.push(A,S,R),g.push(S,C,R)}this.setIndex(g),this.setAttribute("position",new Mi(_,3)),this.setAttribute("normal",new Mi(M,3)),this.setAttribute("uv",new Mi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Uo=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sa,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Va=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var za=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Ln=class extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Io=class extends Ln{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}};var Ns=new Ye,Dc=new O,Lc=new O,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Ft,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),Ns.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ns,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ns)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Un=class extends Tn{constructor(e=-1,t=1,r=1,n=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=n,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,n,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,n=(this.top+this.bottom)/2,o=r-e,a=r+e,s=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,s-=d*this.view.offsetY,c=s-d*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Wa=class extends ka{constructor(){super(new Un(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var Fo=class extends Ln{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new Wa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};function Os(i,e,t,r){let n=Kh(r);switch(t){case na:return i*e;case $r:return i*e/n.components*n.byteLength;case Qr:return i*e/n.components*n.byteLength;case aa:return i*e*2/n.components*n.byteLength;case en:return i*e*2/n.components*n.byteLength;case oa:return i*e*3/n.components*n.byteLength;case Nt:return i*e*4/n.components*n.byteLength;case tn:return i*e*4/n.components*n.byteLength;case rn:case nn:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case on:case an:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zn:case $n:return Math.max(i,16)*Math.max(e,8)/4;case Kn:case Jn:return Math.max(i,8)*Math.max(e,8)/2;case Qn:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case xo:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case So:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kh(i){switch(i){case Ft:case ea:return{byteLength:1,components:1};case Yi:case ta:case Gi:return{byteLength:2,components:1};case Zr:case Jr:return{byteLength:2,components:4};case li:case Kr:case Gt:return{byteLength:4,components:1};case ia:case ra:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qa(){let i=null,e=!1,t=null,r=null;function n(o,a){t(o,a),r=i.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(n),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Uc(i){let e=new WeakMap;function t(s,c){let l=s.array,d=s.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),s.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:p}}function r(s,c,l){let d=c.array,p=c.updateRanges;if(i.bindBuffer(l,s),p.length===0)i.bufferSubData(l,0,d);else{p.sort((g,_)=>g.start-_.start);let u=0;for(let g=1;g<p.length;g++){let _=p[u],M=p[g];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,p[u]=M)}p.length=u+1;for(let g=0,_=p.length;g<_;g++){let M=p[g];i.bufferSubData(l,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);let c=e.get(s);c&&(i.deleteBuffer(c.buffer),e.delete(s))}function a(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let d=e.get(s);(!d||d.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let l=e.get(s);if(l===void 0)e.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(l.buffer,s,c),l.version=s.version}}return{get:n,remove:o,update:a}}var Ic=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var Fc=`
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
`;var Nc=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var Oc=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var Bc=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var Gc=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var Hc=`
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
`;var Vc=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var zc=`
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
`;var kc=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var Wc=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var Xc=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var qc=`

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

`;var Yc=`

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

`;var jc=`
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
`;var Kc=`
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
`;var Zc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var Jc=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var $c=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var Qc=`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`;var ef=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`;var tf=`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec3 vColor;

#endif
`;var rf=`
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
`;var nf=`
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
`;var of=`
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
`;var af=`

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
`;var sf=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var lf=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var cf=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var ff=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var uf=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var df=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var hf=`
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
`;var pf=`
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
`;var mf=`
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
`;var gf=`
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
`;var _f=`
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
`;var xf=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var vf=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Sf=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Mf=`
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
`;var Ef=`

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
`;var Tf=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var bf=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var yf=`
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
`;var Af=`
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
`;var Rf=`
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
`;var wf=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Cf=`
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
`;var Pf=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Df=`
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
`;var Lf=`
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
`;var Uf=`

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
`;var If=`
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
`;var Ff=`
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
`;var Nf=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var Of=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var Bf=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Gf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var Hf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var Vf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var zf=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var kf=`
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
`;var Wf=`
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
`;var Xf=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var qf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var Yf=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var jf=`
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
`;var Kf=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var Zf=`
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
`;var Jf=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var $f=`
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

`;var Qf=`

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
`;var eu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var tu=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var iu=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif
`;var ru=`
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
`;var nu=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var ou=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var au=`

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
`;var su=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var lu=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var cu=`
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
`;var fu=`
#ifdef PREMULTIPLIED_ALPHA

	// Get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var uu=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var du=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var hu=`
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
`;var pu=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var mu=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var gu=`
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
`;var _u=`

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
`;var xu=`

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


`;var vu=`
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
`;var Su=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Mu=`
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
`;var Eu=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var Tu=`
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
`;var bu=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var yu=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Au=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Ru=`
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
`;var wu=`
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
`;var Cu=`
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
`;var Pu=`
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
`;var Du=`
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
`;var Lu=`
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
`;var Uu=`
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
`;var Iu=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,Fu=`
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
`;var Nu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Ou=`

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
`;var Bu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,Gu=`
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
`;var Hu=`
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
`,Vu=`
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
`;var zu=`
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
`,ku=`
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
`;var Wu=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,Xu=`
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
`;var qu=`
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
`,Yu=`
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
`;var ju=`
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
`,Ku=`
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
`;var Zu=`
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
`,Ju=`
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
`;var $u=`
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
`,Qu=`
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
`;var ed=`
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
`,td=`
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
`;var id=`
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
`,rd=`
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
`;var nd=`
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
`,od=`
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
`;var ad=`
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
`,sd=`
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
`;var ld=`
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
`,cd=`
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
`;var fd=`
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
`,ud=`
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
`;var dd=`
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
`,hd=`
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
`;var Ge={alphahash_fragment:Ic,alphahash_pars_fragment:Fc,alphamap_fragment:Nc,alphamap_pars_fragment:Oc,alphatest_fragment:Bc,alphatest_pars_fragment:Gc,aomap_fragment:Hc,aomap_pars_fragment:Vc,batching_pars_vertex:zc,batching_vertex:kc,begin_vertex:Wc,beginnormal_vertex:Xc,bsdfs:qc,iridescence_fragment:Yc,bumpmap_pars_fragment:jc,clipping_planes_fragment:Kc,clipping_planes_pars_fragment:Zc,clipping_planes_pars_vertex:Jc,clipping_planes_vertex:$c,color_fragment:Qc,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:rf,common:nf,cube_uv_reflection_fragment:of,defaultnormal_vertex:af,displacementmap_pars_vertex:sf,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:ff,colorspace_fragment:uf,colorspace_pars_fragment:df,envmap_fragment:hf,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Rf,envmap_vertex:_f,fog_vertex:xf,fog_pars_vertex:vf,fog_fragment:Sf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:bf,lights_lambert_pars_fragment:yf,lights_pars_begin:Af,lights_toon_fragment:wf,lights_toon_pars_fragment:Cf,lights_phong_fragment:Pf,lights_phong_pars_fragment:Df,lights_physical_fragment:Lf,lights_physical_pars_fragment:Uf,lights_fragment_begin:If,lights_fragment_maps:Ff,lights_fragment_end:Nf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Hf,map_fragment:Vf,map_pars_fragment:zf,map_particle_fragment:kf,map_particle_pars_fragment:Wf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:qf,morphinstance_vertex:Yf,morphcolor_vertex:jf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Zf,morphtarget_vertex:Jf,normal_fragment_begin:$f,normal_fragment_maps:Qf,normal_pars_fragment:eu,normal_pars_vertex:tu,normal_vertex:iu,normalmap_pars_fragment:ru,clearcoat_normal_fragment_begin:nu,clearcoat_normal_fragment_maps:ou,clearcoat_pars_fragment:au,iridescence_pars_fragment:su,opaque_fragment:lu,packing:cu,premultiplied_alpha_fragment:fu,project_vertex:uu,dithering_fragment:du,dithering_pars_fragment:hu,roughnessmap_fragment:pu,roughnessmap_pars_fragment:mu,shadowmap_pars_fragment:gu,shadowmap_pars_vertex:_u,shadowmap_vertex:xu,shadowmask_pars_fragment:vu,skinbase_vertex:Su,skinning_pars_vertex:Mu,skinning_vertex:Eu,skinnormal_vertex:Tu,specularmap_fragment:bu,specularmap_pars_fragment:yu,tonemapping_fragment:Au,tonemapping_pars_fragment:Ru,transmission_fragment:wu,transmission_pars_fragment:Cu,uv_pars_fragment:Pu,uv_pars_vertex:Du,uv_vertex:Lu,worldpos_vertex:Uu,background_vert:Iu,background_frag:Fu,backgroundCube_vert:Nu,backgroundCube_frag:Ou,cube_vert:Bu,cube_frag:Gu,depth_vert:Hu,depth_frag:Vu,distanceRGBA_vert:zu,distanceRGBA_frag:ku,equirect_vert:Wu,equirect_frag:Xu,linedashed_vert:qu,linedashed_frag:Yu,meshbasic_vert:ju,meshbasic_frag:Ku,meshlambert_vert:Zu,meshlambert_frag:Ju,meshmatcap_vert:$u,meshmatcap_frag:Qu,meshnormal_vert:ed,meshnormal_frag:td,meshphong_vert:id,meshphong_frag:rd,meshphysical_vert:nd,meshphysical_frag:od,meshtoon_vert:ad,meshtoon_frag:sd,points_vert:ld,points_frag:cd,shadow_vert:fd,shadow_frag:ud,sprite_vert:dd,sprite_frag:hd};var fe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}};var Ti={basic:{uniforms:Kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Kt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Kt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Kt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Kt([fe.points,fe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Kt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Kt([fe.common,fe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Kt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Kt([fe.sprite,fe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Kt([fe.common,fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Kt([fe.lights,fe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Ti.physical={uniforms:Kt([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Ya={r:0,b:0,g:0},Or=new Yt,hp=new Ye;function pd(i,e,t,r,n,o,a){let s=new Me(0),c=o===!0?0:1,l,d,p=null,u=0,g=null;function _(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?t:e).get(S)),S}function M(A){let S=!1,C=_(A);C===null?f(s,c):C&&C.isColor&&(f(C,1),S=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?r.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,S){let C=_(S);C&&(C.isCubeTexture||C.mapping===lr)?(d===void 0&&(d=new ut(new Sr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:or(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:mt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),Or.copy(S.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(Or)),d.material.toneMapped=Xe.getTransfer(C.colorSpace)!==Ze,(p!==C||u!==C.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,p=C,u=C.version,g=i.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new ut(new Dn(2,2),new ei({name:"BackgroundMaterial",uniforms:or(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(C.colorSpace)!==Ze,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(p!==C||u!==C.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,p=C,u=C.version,g=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function f(A,S){A.getRGB(Ya,Fa(i)),r.buffers.color.setClear(Ya.r,Ya.g,Ya.b,S,a)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(A,S=1){s.set(A),c=S,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,f(s,c)},render:M,addToRenderList:m,dispose:y}}function md(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},n=u(null),o=n,a=!1;function s(h,T,D,G,z){let X=!1,q=p(G,D,T);o!==q&&(o=q,l(o.object)),X=g(h,G,D,z),X&&_(h,G,D,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(h,T,D,G),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(h){return i.bindVertexArray(h)}function d(h){return i.deleteVertexArray(h)}function p(h,T,D){let G=D.wireframe===!0,z=r[h.id];z===void 0&&(z={},r[h.id]=z);let X=z[T.id];X===void 0&&(X={},z[T.id]=X);let q=X[G];return q===void 0&&(q=u(c()),X[G]=q),q}function u(h){let T=[],D=[],G=[];for(let z=0;z<t;z++)T[z]=0,D[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:G,object:h,attributes:{},index:null}}function g(h,T,D,G){let z=o.attributes,X=T.attributes,q=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let F=z[H],ee=X[H];if(ee===void 0&&(H==="instanceMatrix"&&h.instanceMatrix&&(ee=h.instanceMatrix),H==="instanceColor"&&h.instanceColor&&(ee=h.instanceColor)),F===void 0||F.attribute!==ee||ee&&F.data!==ee.data)return!0;q++}return o.attributesNum!==q||o.index!==G}function _(h,T,D,G){let z={},X=T.attributes,q=0,Z=D.getAttributes();for(let H in Z)if(Z[H].location>=0){let F=X[H];F===void 0&&(H==="instanceMatrix"&&h.instanceMatrix&&(F=h.instanceMatrix),H==="instanceColor"&&h.instanceColor&&(F=h.instanceColor));let ee={};ee.attribute=F,F&&F.data&&(ee.data=F.data),z[H]=ee,q++}o.attributes=z,o.attributesNum=q,o.index=G}function M(){let h=o.newAttributes;for(let T=0,D=h.length;T<D;T++)h[T]=0}function m(h){f(h,0)}function f(h,T){let D=o.newAttributes,G=o.enabledAttributes,z=o.attributeDivisors;D[h]=1,G[h]===0&&(i.enableVertexAttribArray(h),G[h]=1),z[h]!==T&&(i.vertexAttribDivisor(h,T),z[h]=T)}function y(){let h=o.newAttributes,T=o.enabledAttributes;for(let D=0,G=T.length;D<G;D++)T[D]!==h[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function A(h,T,D,G,z,X,q){q===!0?i.vertexAttribIPointer(h,T,D,z,X):i.vertexAttribPointer(h,T,D,G,z,X)}function S(h,T,D,G){M();let z=G.attributes,X=D.getAttributes(),q=T.defaultAttributeValues;for(let Z in X){let H=X[Z];if(H.location>=0){let ne=z[Z];if(ne===void 0&&(Z==="instanceMatrix"&&h.instanceMatrix&&(ne=h.instanceMatrix),Z==="instanceColor"&&h.instanceColor&&(ne=h.instanceColor)),ne!==void 0){let F=ne.normalized,ee=ne.itemSize,te=e.get(ne);if(te===void 0)continue;let ge=te.buffer,De=te.type,we=te.bytesPerElement,j=De===i.INT||De===i.UNSIGNED_INT||ne.gpuType===Kr;if(ne.isInterleavedBufferAttribute){let W=ne.data,se=W.stride,xe=ne.offset;if(W.isInstancedInterleavedBuffer){for(let pe=0;pe<H.locationSize;pe++)f(H.location+pe,W.meshPerAttribute);h.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<H.locationSize;pe++)m(H.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let pe=0;pe<H.locationSize;pe++)A(H.location+pe,ee/H.locationSize,De,F,se*we,(xe+ee/H.locationSize*pe)*we,j)}else{if(ne.isInstancedBufferAttribute){for(let W=0;W<H.locationSize;W++)f(H.location+W,ne.meshPerAttribute);h.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let W=0;W<H.locationSize;W++)m(H.location+W);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let W=0;W<H.locationSize;W++)A(H.location+W,ee/H.locationSize,De,F,ee*we,ee/H.locationSize*W*we,j)}}else if(q!==void 0){let F=q[Z];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(H.location,F);break;case 3:i.vertexAttrib3fv(H.location,F);break;case 4:i.vertexAttrib4fv(H.location,F);break;default:i.vertexAttrib1fv(H.location,F)}}}}y()}function C(){U();for(let h in r){let T=r[h];for(let D in T){let G=T[D];for(let z in G)d(G[z].object),delete G[z];delete T[D]}delete r[h]}}function R(h){if(r[h.id]===void 0)return;let T=r[h.id];for(let D in T){let G=T[D];for(let z in G)d(G[z].object),delete G[z];delete T[D]}delete r[h.id]}function P(h){for(let T in r){let D=r[T];if(D[h.id]===void 0)continue;let G=D[h.id];for(let z in G)d(G[z].object),delete G[z];delete D[h.id]}}function U(){E(),a=!0,o!==n&&(o=n,l(o.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:s,reset:U,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function gd(i,e,t){let r;function n(l){r=l}function o(l,d){i.drawArrays(r,l,d),t.update(d,r,1)}function a(l,d,p){p!==0&&(i.drawArraysInstanced(r,l,d,p),t.update(d,r,p))}function s(l,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,d,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];t.update(g,r,1)}function c(l,d,p,u){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<l.length;_++)a(l[_],d[_],u[_]);else{g.multiDrawArraysInstancedWEBGL(r,l,0,d,0,u,0,p);let _=0;for(let M=0;M<p;M++)_+=d[M]*u[M];t.update(_,r,1)}}this.setMode=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function _d(i,e,t,r){let n;function o(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(P){return!(P!==Nt&&r.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(P){let U=P===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ft&&r.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gt&&!U)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let p=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:C,maxSamples:R}}function xd(i){let e=this,t=null,r=0,n=!1,o=!1,a=new Ui,s=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let g=p.length!==0||u||r!==0||n;return n=u,r=p.length,g},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,u){t=d(p,u,0)},this.setState=function(p,u,g){let _=p.clippingPlanes,M=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!n||_===null||_.length===0||o&&!m)o?d(null):l();else{let y=o?0:r,A=y*4,S=f.clippingState||null;c.value=S,S=d(_,u,A,g);for(let C=0;C!==A;++C)S[C]=t[C];f.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function d(p,u,g,_){let M=p!==null?p.length:0,m=null;if(M!==0){if(m=c.value,_!==!0||m===null){let f=g+M*4,y=u.matrixWorldInverse;s.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let A=0,S=g;A!==M;++A,S+=4)a.copy(p[A]).applyMatrix4(y,s),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function vd(i){let e=new WeakMap;function t(a,s){return s===Ar?a.mapping=yi:s===qn&&(a.mapping=Bi),a}function r(a){if(a&&a.isTexture){let s=a.mapping;if(s===Ar||s===qn)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Oa(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",n),t(l.texture,a.mapping)}else return null}}return a}function n(a){let s=a.target;s.removeEventListener("dispose",n);let c=e.get(s);c!==void 0&&(e.delete(s),c.dispose())}function o(){e=new WeakMap}return{get:r,dispose:o}}var Fn=4,Sd=[.125,.215,.35,.446,.526,.582],Gr=20,Gs=new Un,Md=new Me,Hs=null,Vs=0,zs=0,ks=!1,Br=(1+Math.sqrt(5))/2,In=1/Br,Ed=[new O(-Br,In,0),new O(Br,In,0),new O(-In,0,Br),new O(In,0,Br),new O(0,Br,-In),new O(0,Br,In),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],pp=new O,No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,n=100,o={}){let{size:a=256,position:s=pp}=o;Hs=this._renderer.getRenderTarget(),Vs=this._renderer.getActiveCubeFace(),zs=this._renderer.getActiveMipmapLevel(),ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,n,c,s),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hs,Vs,zs),this._renderer.xr.enabled=ks,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yi||e.mapping===Bi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hs=this._renderer.getRenderTarget(),Vs=this._renderer.getActiveCubeFace(),zs=this._renderer.getActiveMipmapLevel(),ks=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Gi,format:Nt,colorSpace:wi,depthBuffer:!1},n=Td(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Td(e,t,r);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mp(o)),this._blurMaterial=gp(o,e,t)}return n}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Gs)}_sceneToCubeUV(e,t,r,n,o){let c=new wt(90,1,t,r),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,g=p.toneMapping;p.getClearColor(Md),p.toneMapping=gi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(n),p.clearDepth(),p.setRenderTarget(null));let M=new nr({name:"PMREM.Background",side:mt,depthWrite:!1,depthTest:!1}),m=new ut(new Sr,M),f=!1,y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,f=!0):(M.color.copy(Md),f=!0);for(let A=0;A<6;A++){let S=A%3;S===0?(c.up.set(0,l[A],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+d[A],o.y,o.z)):S===1?(c.up.set(0,0,l[A]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+d[A],o.z)):(c.up.set(0,l[A],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+d[A]));let C=this._cubeSize;ja(n,S*C,A>2?C:0,C,C),p.setRenderTarget(n),f&&p.render(m,c),p.render(e,c)}m.geometry.dispose(),m.material.dispose(),p.toneMapping=g,p.autoClear=u,e.background=y}_textureToCubeUV(e,t){let r=this._renderer,n=e.mapping===yi||e.mapping===Bi;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let o=n?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;let c=this._cubeSize;ja(t,0,0,3*c,2*c),r.setRenderTarget(t),r.render(a,Gs)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let o=1;o<n;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Ed[(n-o-1)%Ed.length];this._blur(e,o-1,o,a,s)}t.autoClear=r}_blur(e,t,r,n,o){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,n,"latitudinal",o),this._halfBlur(a,e,r,r,n,"longitudinal",o)}_halfBlur(e,t,r,n,o,a,s){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new ut(this._lodPlanes[n],l),u=l.uniforms,g=this._sizeLods[r]-1,_=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*Gr-1),M=o/_,m=isFinite(o)?1+Math.floor(d*M):Gr;m>Gr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gr}`);let f=[],y=0;for(let P=0;P<Gr;++P){let U=P/M,E=Math.exp(-U*U/2);f.push(E),P===0?y+=E:P<m&&(y+=2*E)}for(let P=0;P<f.length;P++)f[P]=f[P]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:A}=this;u.dTheta.value=_,u.mipInt.value=A-r;let S=this._sizeLods[n],C=3*S*(n>A-Fn?n-A+Fn:0),R=4*(this._cubeSize-S);ja(t,C,R,3*S,2*S),c.setRenderTarget(t),c.render(p,Gs)}};function mp(i){let e=[],t=[],r=[],n=i,o=i-Fn+1+Sd.length;for(let a=0;a<o;a++){let s=Math.pow(2,n);t.push(s);let c=1/s;a>i-Fn?c=Sd[a-i+Fn-1]:a===0&&(c=0),r.push(c);let l=1/(s-2),d=-l,p=1+l,u=[d,d,p,d,p,p,d,d,p,p,d,p],g=6,_=6,M=3,m=2,f=1,y=new Float32Array(M*_*g),A=new Float32Array(m*_*g),S=new Float32Array(f*_*g);for(let R=0;R<g;R++){let P=R%3*2/3-1,U=R>2?0:-1,E=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];y.set(E,M*_*R),A.set(u,m*_*R);let h=[R,R,R,R,R,R];S.set(h,f*_*R)}let C=new Vt;C.setAttribute("position",new _t(y,M)),C.setAttribute("uv",new _t(A,m)),C.setAttribute("faceIndex",new _t(S,f)),e.push(C),n>Fn&&n--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Td(i,e,t){let r=new ri(i,e,t);return r.texture.mapping=lr,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function ja(i,e,t,r,n){i.viewport.set(e,t,r,n),i.scissor.set(e,t,r,n)}function gp(i,e,t){let r=new Float32Array(Gr),n=new O(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ws(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function bd(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ws(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function yd(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ws(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ws(){return`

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
	`}function Ad(i){let e=new WeakMap,t=null;function r(s){if(s&&s.isTexture){let c=s.mapping,l=c===Ar||c===qn,d=c===yi||c===Bi;if(l||d){let p=e.get(s),u=p!==void 0?p.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new No(i)),p=l?t.fromEquirectangular(s,p):t.fromCubemap(s,p),p.texture.pmremVersion=s.pmremVersion,e.set(s,p),p.texture;if(p!==void 0)return p.texture;{let g=s.image;return l&&g&&g.height>0||d&&g&&n(g)?(t===null&&(t=new No(i)),p=l?t.fromEquirectangular(s):t.fromCubemap(s),p.texture.pmremVersion=s.pmremVersion,e.set(s,p),s.addEventListener("dispose",o),p.texture):null}}}return s}function n(s){let c=0,l=6;for(let d=0;d<l;d++)s[d]!==void 0&&c++;return c===l}function o(s){let c=s.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:a}}function Rd(i){let e={};function t(r){if(e[r]!==void 0)return e[r];let n;switch(r){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(r)}return e[r]=n,n}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){let n=t(r);return n===null&&hr("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function wd(i,e,t,r){let n={},o=new WeakMap;function a(p){let u=p.target;u.index!==null&&e.remove(u.index);for(let _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete n[u.id];let g=o.get(u);g&&(e.remove(g),o.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(p,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,t.memory.geometries++),u}function c(p){let u=p.attributes;for(let g in u)e.update(u[g],i.ARRAY_BUFFER)}function l(p){let u=[],g=p.index,_=p.attributes.position,M=0;if(g!==null){let y=g.array;M=g.version;for(let A=0,S=y.length;A<S;A+=3){let C=y[A+0],R=y[A+1],P=y[A+2];u.push(C,R,R,P,P,C)}}else if(_!==void 0){let y=_.array;M=_.version;for(let A=0,S=y.length/3-1;A<S;A+=3){let C=A+0,R=A+1,P=A+2;u.push(C,R,R,P,P,C)}}else return;let m=new(ma(u)?Mn:Sn)(u,1);m.version=M;let f=o.get(p);f&&e.remove(f),o.set(p,m)}function d(p){let u=o.get(p);if(u){let g=p.index;g!==null&&u.version<g.version&&l(p)}else l(p);return o.get(p)}return{get:s,update:c,getWireframeAttribute:d}}function Cd(i,e,t){let r;function n(u){r=u}let o,a;function s(u){o=u.type,a=u.bytesPerElement}function c(u,g){i.drawElements(r,g,o,u*a),t.update(g,r,1)}function l(u,g,_){_!==0&&(i.drawElementsInstanced(r,g,o,u*a,_),t.update(g,r,_))}function d(u,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,o,u,0,_);let m=0;for(let f=0;f<_;f++)m+=g[f];t.update(m,r,1)}function p(u,g,_,M){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,g[f],M[f]);else{m.multiDrawElementsInstancedWEBGL(r,g,0,o,u,0,M,0,_);let f=0;for(let y=0;y<_;y++)f+=g[y]*M[y];t.update(f,r,1)}}this.setMode=n,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function Pd(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,a,s){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=s*(o/3);break;case i.LINES:t.lines+=s*(o/2);break;case i.LINE_STRIP:t.lines+=s*(o-1);break;case i.LINE_LOOP:t.lines+=s*o;break;case i.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:r}}function Dd(i,e,t){let r=new WeakMap,n=new et;function o(a,s,c){let l=a.morphTargetInfluences,d=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,p=d!==void 0?d.length:0,u=r.get(s);if(u===void 0||u.count!==p){let E=function(){P.dispose(),r.delete(s),s.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let g=s.morphAttributes.position!==void 0,_=s.morphAttributes.normal!==void 0,M=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],f=s.morphAttributes.normal||[],y=s.morphAttributes.color||[],A=0;g===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let S=s.attributes.position.count*A,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let R=new Float32Array(S*C*4*p),P=new un(R,S,C,p);P.type=Gt,P.needsUpdate=!0;let U=A*4;for(let h=0;h<p;h++){let T=m[h],D=f[h],G=y[h],z=S*C*4*h;for(let X=0;X<T.count;X++){let q=X*U;g===!0&&(n.fromBufferAttribute(T,X),R[z+q+0]=n.x,R[z+q+1]=n.y,R[z+q+2]=n.z,R[z+q+3]=0),_===!0&&(n.fromBufferAttribute(D,X),R[z+q+4]=n.x,R[z+q+5]=n.y,R[z+q+6]=n.z,R[z+q+7]=0),M===!0&&(n.fromBufferAttribute(G,X),R[z+q+8]=n.x,R[z+q+9]=n.y,R[z+q+10]=n.z,R[z+q+11]=G.itemSize===4?n.w:1)}}u={count:p,texture:P,size:new He(S,C)},r.set(s,u),s.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<l.length;M++)g+=l[M];let _=s.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Ld(i,e,t,r){let n=new WeakMap;function o(c){let l=r.render.frame,d=c.geometry,p=e.get(c,d);if(n.get(p)!==l&&(e.update(p),n.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),n.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==l&&(u.update(),n.set(u,l))}return p}function a(){n=new WeakMap}function s(c){let l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}var Hd=new gt,Ud=new Cn(1,1),Vd=new un,zd=new xa,kd=new An,Id=[],Fd=[],Nd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function Nn(i,e,t){let r=i[0];if(r<=0||r>0)return i;let n=e*t,o=Id[n];if(o===void 0&&(o=new Float32Array(n),Id[n]=o),e!==0){r.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,i[a].toArray(o,s)}return o}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Ka(i,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function _p(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function Sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function Mp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,r))return;Bd.set(r),i.uniformMatrix2fv(this.addr,!1,Bd),Ut(t,r)}}function Ep(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,r))return;Od.set(r),i.uniformMatrix3fv(this.addr,!1,Od),Ut(t,r)}}function Tp(i,e){let t=this.cache,r=e.elements;if(r===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Lt(t,r))return;Nd.set(r),i.uniformMatrix4fv(this.addr,!1,Nd),Ut(t,r)}}function bp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Ap(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function wp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Pp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Dp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Lp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n);let o;this.type===i.SAMPLER_2D_SHADOW?(Ud.compareFunction=la,o=Ud):o=Hd,t.setTexture2D(e||o,n)}function Up(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture3D(e||zd,n)}function Ip(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTextureCube(e||kd,n)}function Fp(i,e,t){let r=this.cache,n=t.allocateTextureUnit();r[0]!==n&&(i.uniform1i(this.addr,n),r[0]=n),t.setTexture2DArray(e||Vd,n)}function Np(i){switch(i){case 5126:return _p;case 35664:return xp;case 35665:return vp;case 35666:return Sp;case 35674:return Mp;case 35675:return Ep;case 35676:return Tp;case 5124:case 35670:return bp;case 35667:case 35671:return yp;case 35668:case 35672:return Ap;case 35669:case 35673:return Rp;case 5125:return wp;case 36294:return Cp;case 36295:return Pp;case 36296:return Dp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Fp}}function Op(i,e){i.uniform1fv(this.addr,e)}function Bp(i,e){let t=Nn(e,this.size,2);i.uniform2fv(this.addr,t)}function Gp(i,e){let t=Nn(e,this.size,3);i.uniform3fv(this.addr,t)}function Hp(i,e){let t=Nn(e,this.size,4);i.uniform4fv(this.addr,t)}function Vp(i,e){let t=Nn(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zp(i,e){let t=Nn(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kp(i,e){let t=Nn(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wp(i,e){i.uniform1iv(this.addr,e)}function Xp(i,e){i.uniform2iv(this.addr,e)}function qp(i,e){i.uniform3iv(this.addr,e)}function Yp(i,e){i.uniform4iv(this.addr,e)}function jp(i,e){i.uniform1uiv(this.addr,e)}function Kp(i,e){i.uniform2uiv(this.addr,e)}function Zp(i,e){i.uniform3uiv(this.addr,e)}function Jp(i,e){i.uniform4uiv(this.addr,e)}function $p(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Lt(r,o)||(i.uniform1iv(this.addr,o),Ut(r,o));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Hd,o[a])}function Qp(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Lt(r,o)||(i.uniform1iv(this.addr,o),Ut(r,o));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||zd,o[a])}function em(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Lt(r,o)||(i.uniform1iv(this.addr,o),Ut(r,o));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||kd,o[a])}function tm(i,e,t){let r=this.cache,n=e.length,o=Ka(t,n);Lt(r,o)||(i.uniform1iv(this.addr,o),Ut(r,o));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||Vd,o[a])}function im(i){switch(i){case 5126:return Op;case 35664:return Bp;case 35665:return Gp;case 35666:return Hp;case 35674:return Vp;case 35675:return zp;case 35676:return kp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return jp;case 36294:return Kp;case 36295:return Zp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return tm}}var qs=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=Np(t.type)}},Ys=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=im(t.type)}},js=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let n=this.seq;for(let o=0,a=n.length;o!==a;++o){let s=n[o];s.setValue(e,t[s.id],r)}}},Xs=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function rm(i,e,t){let r=i.name,n=r.length;for(Xs.lastIndex=0;;){let o=Xs.exec(r),a=Xs.lastIndex,s=o[1],c=o[2]==="]",l=o[3];if(c&&(s=s|0),l===void 0||l==="["&&a+2===n){Gd(t,l===void 0?new qs(s,i,e):new Ys(s,i,e));break}else{let p=t.map[s];p===void 0&&(p=new js(s),Gd(t,p)),t=p}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<r;++n){let o=e.getActiveUniform(t,n),a=e.getUniformLocation(t,o.name);rm(o,a,this)}}setValue(e,t,r,n){let o=this.map[t];o!==void 0&&o.setValue(e,r,n)}setOptional(e,t,r){let n=t[r];n!==void 0&&this.setValue(e,r,n)}static upload(e,t,r,n){for(let o=0,a=t.length;o!==a;++o){let s=t[o],c=r[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,n)}}static seqWithValue(e,t){let r=[];for(let n=0,o=e.length;n!==o;++n){let a=e[n];a.id in t&&r.push(a)}return r}};function Ks(i,e,t){let r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}var nm=37297,om=0;function am(i,e){let t=i.split(`
`),r=[],n=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=n;a<o;a++){let s=a+1;r.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return r.join(`
`)}var Wd=new Ie;function sm(i){Xe._getMatrix(Wd,Xe.workingColorSpace,i);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xd(i,e,t){let r=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(r&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+am(i.getShaderSource(e),s)}else return o}function lm(i,e){let t=sm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cm(i,e){let t;switch(e){case Fl:t="Linear";break;case Nl:t="Reinhard";break;case Ol:t="Cineon";break;case Bl:t="ACESFilmic";break;case Hl:t="AgX";break;case Vl:t="Neutral";break;case Gl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new O;function fm(){Xe.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function um(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function dm(i){let e=[];for(let t in i){let r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function hm(i,e){let t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let o=i.getActiveAttrib(e,n),a=o.name,s=1;o.type===i.FLOAT_MAT2&&(s=2),o.type===i.FLOAT_MAT3&&(s=3),o.type===i.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:s}}return t}function Oo(i){return i!==""}function qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zs(i){return i.replace(pm,gm)}var mm=new Map;function gm(i,e){let t=Ge[e];if(t===void 0){let r=mm.get(e);if(r!==void 0)t=Ge[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Zs(t)}var _m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(_m,xm)}function xm(i,e,t,r){let n="";for(let o=parseInt(e);o<parseInt(t);o++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function Kd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function vm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Sm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yi:case Bi:e="ENVMAP_TYPE_CUBE";break;case lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bi:e="ENVMAP_MODE_REFRACTION";break}return e}function Em(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $o:e="ENVMAP_BLENDING_MULTIPLY";break;case Ul:e="ENVMAP_BLENDING_MIX";break;case Il:e="ENVMAP_BLENDING_ADD";break}return e}function Tm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Zd(i,e,t,r){let n=i.getContext(),o=t.defines,a=t.vertexShader,s=t.fragmentShader,c=vm(t),l=Sm(t),d=Mm(t),p=Em(t),u=Tm(t),g=um(t),_=dm(o),M=n.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oo).join(`
`),f.length>0&&(f+=`
`)):(m=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),f=[Kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==gi?cm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,lm("linearToOutputTexel",t.outputColorSpace),fm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),a=Zs(a),a=qd(a,t),a=Yd(a,t),s=Zs(s),s=qd(s,t),s=Yd(s,t),a=jd(a),s=jd(s),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===hs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let A=y+m+a,S=y+f+s,C=Ks(n,n.VERTEX_SHADER,A),R=Ks(n,n.FRAGMENT_SHADER,S);n.attachShader(M,C),n.attachShader(M,R),t.index0AttributeName!==void 0?n.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(M,0,"position"),n.linkProgram(M);function P(T){if(i.debug.checkShaderErrors){let D=n.getProgramInfoLog(M)||"",G=n.getShaderInfoLog(C)||"",z=n.getShaderInfoLog(R)||"",X=D.trim(),q=G.trim(),Z=z.trim(),H=!0,ne=!0;if(n.getProgramParameter(M,n.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,M,C,R);else{let F=Xd(n,C,"vertex"),ee=Xd(n,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(M,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+X+`
`+F+`
`+ee)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(q===""||Z==="")&&(ne=!1);ne&&(T.diagnostics={runnable:H,programLog:X,vertexShader:{log:q,prefix:m},fragmentShader:{log:Z,prefix:f}})}n.deleteShader(C),n.deleteShader(R),U=new Tr(n,M),E=hm(n,M)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let h=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return h===!1&&(h=n.getProgramParameter(M,nm)),h},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=om++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=R,this}var bm=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,n=this._getShaderStage(t),o=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new Js(e),t.set(e,r)),r}},Js=class{constructor(e){this.id=bm++,this.code=e,this.usedTimes=0}};function Jd(i,e,t,r,n,o,a){let s=new mn,c=new Ja,l=new Set,d=[],p=n.logarithmicDepthBuffer,u=n.vertexTextures,g=n.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,h,T,D,G){let z=D.fog,X=G.geometry,q=E.isMeshStandardMaterial?D.environment:null,Z=(E.isMeshStandardMaterial?t:e).get(E.envMap||q),H=Z&&Z.mapping===lr?Z.image.height:null,ne=_[E.type];E.precision!==null&&(g=n.getMaxPrecision(E.precision),g!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",g,"instead."));let F=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ee=F!==void 0?F.length:0,te=0;X.morphAttributes.position!==void 0&&(te=1),X.morphAttributes.normal!==void 0&&(te=2),X.morphAttributes.color!==void 0&&(te=3);let ge,De,we,j;if(ne){let $e=Ti[ne];ge=$e.vertexShader,De=$e.fragmentShader}else ge=E.vertexShader,De=E.fragmentShader,c.update(E),we=c.getVertexShaderID(E),j=c.getFragmentShaderID(E);let W=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),xe=G.isInstancedMesh===!0,pe=G.isBatchedMesh===!0,ze=!!E.map,xt=!!E.matcap,w=!!Z,tt=!!E.aoMap,Ne=!!E.lightMap,Le=!!E.bumpMap,Ee=!!E.normalMap,ft=!!E.displacementMap,Te=!!E.emissiveMap,We=!!E.metalnessMap,It=!!E.roughnessMap,Et=E.anisotropy>0,b=E.clearcoat>0,x=E.dispersion>0,B=E.iridescence>0,K=E.sheen>0,Q=E.transmission>0,Y=Et&&!!E.anisotropyMap,Re=b&&!!E.clearcoatMap,le=b&&!!E.clearcoatNormalMap,be=b&&!!E.clearcoatRoughnessMap,ye=B&&!!E.iridescenceMap,oe=B&&!!E.iridescenceThicknessMap,he=K&&!!E.sheenColorMap,Oe=K&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,ue=!!E.specularColorMap,ke=!!E.specularIntensityMap,L=Q&&!!E.transmissionMap,ae=Q&&!!E.thicknessMap,ce=!!E.gradientMap,_e=!!E.alphaMap,ie=E.alphaTest>0,J=!!E.alphaHash,Se=!!E.extensions,Ve=gi;E.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let at={shaderID:ne,shaderType:E.type,shaderName:E.name,vertexShader:ge,fragmentShader:De,defines:E.defines,customVertexShaderID:we,customFragmentShaderID:j,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:g,batching:pe,batchingColor:pe&&G._colorsTexture!==null,instancing:xe,instancingColor:xe&&G.instanceColor!==null,instancingMorph:xe&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:wi,alphaToCoverage:!!E.alphaToCoverage,map:ze,matcap:xt,envMap:w,envMapMode:w&&Z.mapping,envMapCubeUVHeight:H,aoMap:tt,lightMap:Ne,bumpMap:Le,normalMap:Ee,displacementMap:u&&ft,emissiveMap:Te,normalMapObjectSpace:Ee&&E.normalMapType===Xl,normalMapTangentSpace:Ee&&E.normalMapType===sa,metalnessMap:We,roughnessMap:It,anisotropy:Et,anisotropyMap:Y,clearcoat:b,clearcoatMap:Re,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:x,iridescence:B,iridescenceMap:ye,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:he,sheenRoughnessMap:Oe,specularMap:Ae,specularColorMap:ue,specularIntensityMap:ke,transmission:Q,transmissionMap:L,thicknessMap:ae,gradientMap:ce,opaque:E.transparent===!1&&E.blending===Xi&&E.alphaToCoverage===!1,alphaMap:_e,alphaTest:ie,alphaHash:J,combine:E.combine,mapUv:ze&&M(E.map.channel),aoMapUv:tt&&M(E.aoMap.channel),lightMapUv:Ne&&M(E.lightMap.channel),bumpMapUv:Le&&M(E.bumpMap.channel),normalMapUv:Ee&&M(E.normalMap.channel),displacementMapUv:ft&&M(E.displacementMap.channel),emissiveMapUv:Te&&M(E.emissiveMap.channel),metalnessMapUv:We&&M(E.metalnessMap.channel),roughnessMapUv:It&&M(E.roughnessMap.channel),anisotropyMapUv:Y&&M(E.anisotropyMap.channel),clearcoatMapUv:Re&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:le&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:he&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&M(E.sheenRoughnessMap.channel),specularMapUv:Ae&&M(E.specularMap.channel),specularColorMapUv:ue&&M(E.specularColorMap.channel),specularIntensityMapUv:ke&&M(E.specularIntensityMap.channel),transmissionMapUv:L&&M(E.transmissionMap.channel),thicknessMapUv:ae&&M(E.thicknessMap.channel),alphaMapUv:_e&&M(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ee||Et),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(ze||_e),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:se,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:te,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ze&&E.map.isVideoTexture===!0&&Xe.getTransfer(E.map.colorSpace)===Ze,decodeVideoTextureEmissive:Te&&E.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(E.emissiveMap.colorSpace)===Ze,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wt,flipSided:E.side===mt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Se&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&E.extensions.multiDraw===!0||pe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function f(E){let h=[];if(E.shaderID?h.push(E.shaderID):(h.push(E.customVertexShaderID),h.push(E.customFragmentShaderID)),E.defines!==void 0)for(let T in E.defines)h.push(T),h.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(y(h,E),A(h,E),h.push(i.outputColorSpace)),h.push(E.customProgramCacheKey),h.join()}function y(E,h){E.push(h.precision),E.push(h.outputColorSpace),E.push(h.envMapMode),E.push(h.envMapCubeUVHeight),E.push(h.mapUv),E.push(h.alphaMapUv),E.push(h.lightMapUv),E.push(h.aoMapUv),E.push(h.bumpMapUv),E.push(h.normalMapUv),E.push(h.displacementMapUv),E.push(h.emissiveMapUv),E.push(h.metalnessMapUv),E.push(h.roughnessMapUv),E.push(h.anisotropyMapUv),E.push(h.clearcoatMapUv),E.push(h.clearcoatNormalMapUv),E.push(h.clearcoatRoughnessMapUv),E.push(h.iridescenceMapUv),E.push(h.iridescenceThicknessMapUv),E.push(h.sheenColorMapUv),E.push(h.sheenRoughnessMapUv),E.push(h.specularMapUv),E.push(h.specularColorMapUv),E.push(h.specularIntensityMapUv),E.push(h.transmissionMapUv),E.push(h.thicknessMapUv),E.push(h.combine),E.push(h.fogExp2),E.push(h.sizeAttenuation),E.push(h.morphTargetsCount),E.push(h.morphAttributeCount),E.push(h.numDirLights),E.push(h.numPointLights),E.push(h.numSpotLights),E.push(h.numSpotLightMaps),E.push(h.numHemiLights),E.push(h.numRectAreaLights),E.push(h.numDirLightShadows),E.push(h.numPointLightShadows),E.push(h.numSpotLightShadows),E.push(h.numSpotLightShadowsWithMaps),E.push(h.numLightProbes),E.push(h.shadowMapType),E.push(h.toneMapping),E.push(h.numClippingPlanes),E.push(h.numClipIntersection),E.push(h.depthPacking)}function A(E,h){s.disableAll(),h.supportsVertexTextures&&s.enable(0),h.instancing&&s.enable(1),h.instancingColor&&s.enable(2),h.instancingMorph&&s.enable(3),h.matcap&&s.enable(4),h.envMap&&s.enable(5),h.normalMapObjectSpace&&s.enable(6),h.normalMapTangentSpace&&s.enable(7),h.clearcoat&&s.enable(8),h.iridescence&&s.enable(9),h.alphaTest&&s.enable(10),h.vertexColors&&s.enable(11),h.vertexAlphas&&s.enable(12),h.vertexUv1s&&s.enable(13),h.vertexUv2s&&s.enable(14),h.vertexUv3s&&s.enable(15),h.vertexTangents&&s.enable(16),h.anisotropy&&s.enable(17),h.alphaHash&&s.enable(18),h.batching&&s.enable(19),h.dispersion&&s.enable(20),h.batchingColor&&s.enable(21),h.gradientMap&&s.enable(22),E.push(s.mask),s.disableAll(),h.fog&&s.enable(0),h.useFog&&s.enable(1),h.flatShading&&s.enable(2),h.logarithmicDepthBuffer&&s.enable(3),h.reversedDepthBuffer&&s.enable(4),h.skinning&&s.enable(5),h.morphTargets&&s.enable(6),h.morphNormals&&s.enable(7),h.morphColors&&s.enable(8),h.premultipliedAlpha&&s.enable(9),h.shadowMapEnabled&&s.enable(10),h.doubleSided&&s.enable(11),h.flipSided&&s.enable(12),h.useDepthPacking&&s.enable(13),h.dithering&&s.enable(14),h.transmission&&s.enable(15),h.sheen&&s.enable(16),h.opaque&&s.enable(17),h.pointsUvs&&s.enable(18),h.decodeVideoTexture&&s.enable(19),h.decodeVideoTextureEmissive&&s.enable(20),h.alphaToCoverage&&s.enable(21),E.push(s.mask)}function S(E){let h=_[E.type],T;if(h){let D=Ti[h];T=bc.clone(D.uniforms)}else T=E.uniforms;return T}function C(E,h){let T;for(let D=0,G=d.length;D<G;D++){let z=d[D];if(z.cacheKey===h){T=z,++T.usedTimes;break}}return T===void 0&&(T=new Zd(i,h,E,o),d.push(T)),T}function R(E){if(--E.usedTimes===0){let h=d.indexOf(E);d[h]=d[d.length-1],d.pop(),E.destroy()}}function P(E){c.remove(E)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:C,releaseProgram:R,releaseShaderCache:P,programs:d,dispose:U}}function $d(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let s=i.get(a);return s===void 0&&(s={},i.set(a,s)),s}function r(a){i.delete(a)}function n(a,s,c){i.get(a)[s]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:r,update:n,dispose:o}}function ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Qd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function eh(){let i=[],e=0,t=[],r=[],n=[];function o(){e=0,t.length=0,r.length=0,n.length=0}function a(p,u,g,_,M,m){let f=i[e];return f===void 0?(f={id:p.id,object:p,geometry:u,material:g,groupOrder:_,renderOrder:p.renderOrder,z:M,group:m},i[e]=f):(f.id=p.id,f.object=p,f.geometry=u,f.material=g,f.groupOrder=_,f.renderOrder=p.renderOrder,f.z=M,f.group=m),e++,f}function s(p,u,g,_,M,m){let f=a(p,u,g,_,M,m);g.transmission>0?r.push(f):g.transparent===!0?n.push(f):t.push(f)}function c(p,u,g,_,M,m){let f=a(p,u,g,_,M,m);g.transmission>0?r.unshift(f):g.transparent===!0?n.unshift(f):t.unshift(f)}function l(p,u){t.length>1&&t.sort(p||ym),r.length>1&&r.sort(u||Qd),n.length>1&&n.sort(u||Qd)}function d(){for(let p=e,u=i.length;p<u;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:n,init:o,push:s,unshift:c,finish:d,sort:l}}function th(){let i=new WeakMap;function e(r,n){let o=i.get(r),a;return o===void 0?(a=new eh,i.set(r,[a])):n>=o.length?(a=new eh,o.push(a)):a=o[n],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Am(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Me};break;case"SpotLight":t={position:new O,direction:new O,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Rm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wm=0;function Cm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ih(i){let e=new Am,t=Rm(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new O);let n=new O,o=new Ye,a=new Ye;function s(l){let d=0,p=0,u=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let g=0,_=0,M=0,m=0,f=0,y=0,A=0,S=0,C=0,R=0,P=0;l.sort(Cm);for(let E=0,h=l.length;E<h;E++){let T=l[E],D=T.color,G=T.intensity,z=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=D.r*G,p+=D.g*G,u+=D.b*G;else if(T.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(T.sh.coefficients[q],G);P++}else if(T.isDirectionalLight){let q=e.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z=T.shadow,H=t.get(T);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,r.directionalShadow[g]=H,r.directionalShadowMap[g]=X,r.directionalShadowMatrix[g]=T.shadow.matrix,y++}r.directional[g]=q,g++}else if(T.isSpotLight){let q=e.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(D).multiplyScalar(G),q.distance=z,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,r.spot[M]=q;let Z=T.shadow;if(T.map&&(r.spotLightMap[C]=T.map,C++,Z.updateMatrices(T),T.castShadow&&R++),r.spotLightMatrix[M]=Z.matrix,T.castShadow){let H=t.get(T);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,r.spotShadow[M]=H,r.spotShadowMap[M]=X,S++}M++}else if(T.isRectAreaLight){let q=e.get(T);q.color.copy(D).multiplyScalar(G),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),r.rectArea[m]=q,m++}else if(T.isPointLight){let q=e.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),q.distance=T.distance,q.decay=T.decay,T.castShadow){let Z=T.shadow,H=t.get(T);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,r.pointShadow[_]=H,r.pointShadowMap[_]=X,r.pointShadowMatrix[_]=T.shadow.matrix,A++}r.point[_]=q,_++}else if(T.isHemisphereLight){let q=e.get(T);q.skyColor.copy(T.color).multiplyScalar(G),q.groundColor.copy(T.groundColor).multiplyScalar(G),r.hemi[f]=q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=fe.LTC_FLOAT_1,r.rectAreaLTC2=fe.LTC_FLOAT_2):(r.rectAreaLTC1=fe.LTC_HALF_1,r.rectAreaLTC2=fe.LTC_HALF_2)),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=u;let U=r.hash;(U.directionalLength!==g||U.pointLength!==_||U.spotLength!==M||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==y||U.numPointShadows!==A||U.numSpotShadows!==S||U.numSpotMaps!==C||U.numLightProbes!==P)&&(r.directional.length=g,r.spot.length=M,r.rectArea.length=m,r.point.length=_,r.hemi.length=f,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=A,r.pointShadowMap.length=A,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=A,r.spotLightMatrix.length=S+C-R,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=R,r.numLightProbes=P,U.directionalLength=g,U.pointLength=_,U.spotLength=M,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=y,U.numPointShadows=A,U.numSpotShadows=S,U.numSpotMaps=C,U.numLightProbes=P,r.version=wm++)}function c(l,d){let p=0,u=0,g=0,_=0,M=0,m=d.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let A=l[f];if(A.isDirectionalLight){let S=r.directional[p];S.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),p++}else if(A.isSpotLight){let S=r.spot[g];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),g++}else if(A.isRectAreaLight){let S=r.rectArea[_];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),a.identity(),o.copy(A.matrixWorld),o.premultiply(m),a.extractRotation(o),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let S=r.point[u];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){let S=r.hemi[M];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(m),M++}}}return{setup:s,setupView:c,state:r}}function rh(i){let e=new ih(i),t=[],r=[];function n(d){l.camera=d,t.length=0,r.length=0}function o(d){t.push(d)}function a(d){r.push(d)}function s(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:s,setupLightsView:c,pushLight:o,pushShadow:a}}function nh(i){let e=new WeakMap;function t(n,o=0){let a=e.get(n),s;return a===void 0?(s=new rh(i),e.set(n,[s])):o>=a.length?(s=new rh(i),a.push(s)):s=a[o],s}function r(){e=new WeakMap}return{get:t,dispose:r}}var oh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,ah=`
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
`;function sh(i,e,t){let r=new fi,n=new He,o=new He,a=new et,s=new Va({depthPacking:Wl}),c=new za,l={},d=t.maxTextureSize,p={[si]:mt,[mt]:si,[Wt]:Wt},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:oh,fragmentShader:ah}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new Vt;_.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ut(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wo;let f=this.type;this.render=function(R,P,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),h=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=f!==bi&&this.type===bi,z=f===bi&&this.type!==bi;for(let X=0,q=R.length;X<q;X++){let Z=R[X],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let ne=H.getFrameExtents();if(n.multiply(ne),o.copy(H.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(o.x=Math.floor(d/ne.x),n.x=o.x*ne.x,H.mapSize.x=o.x),n.y>d&&(o.y=Math.floor(d/ne.y),n.y=o.y*ne.y,H.mapSize.y=o.y)),H.map===null||G===!0||z===!0){let ee=this.type!==bi?{minFilter:Pt,magFilter:Pt}:{};H.map!==null&&H.map.dispose(),H.map=new ri(n.x,n.y,ee),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let F=H.getViewportCount();for(let ee=0;ee<F;ee++){let te=H.getViewport(ee);a.set(o.x*te.x,o.y*te.y,o.x*te.z,o.y*te.w),D.viewport(a),H.updateMatrices(Z,ee),r=H.getFrustum(),S(P,U,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===bi&&y(H,U),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,h,T)};function y(R,P){let U=e.update(M);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,g.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ri(n.x,n.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,U,u,M,null),g.uniforms.shadow_pass.value=R.mapPass.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,U,g,M,null)}function A(R,P,U,E){let h=null,T=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)h=T;else if(h=U.isPointLight===!0?c:s,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let D=h.uuid,G=P.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let X=z[G];X===void 0&&(X=h.clone(),z[G]=X,P.addEventListener("dispose",C)),h=X}if(h.visible=P.visible,h.wireframe=P.wireframe,E===bi?h.side=P.shadowSide!==null?P.shadowSide:P.side:h.side=P.shadowSide!==null?P.shadowSide:p[P.side],h.alphaMap=P.alphaMap,h.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,h.map=P.map,h.clipShadows=P.clipShadows,h.clippingPlanes=P.clippingPlanes,h.clipIntersection=P.clipIntersection,h.displacementMap=P.displacementMap,h.displacementScale=P.displacementScale,h.displacementBias=P.displacementBias,h.wireframeLinewidth=P.wireframeLinewidth,h.linewidth=P.linewidth,U.isPointLight===!0&&h.isMeshDistanceMaterial===!0){let D=i.properties.get(h);D.light=U}return h}function S(R,P,U,E,h){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&h===bi)&&(!R.frustumCulled||r.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let G=e.update(R),z=R.material;if(Array.isArray(z)){let X=G.groups;for(let q=0,Z=X.length;q<Z;q++){let H=X[q],ne=z[H.materialIndex];if(ne&&ne.visible){let F=A(R,ne,E,h);R.onBeforeShadow(i,R,P,U,G,F,H),i.renderBufferDirect(U,null,G,F,R,H),R.onAfterShadow(i,R,P,U,G,F,H)}}}else if(z.visible){let X=A(R,z,E,h);R.onBeforeShadow(i,R,P,U,G,X,null),i.renderBufferDirect(U,null,G,X,R,null),R.onAfterShadow(i,R,P,U,G,X,null)}}let D=R.children;for(let G=0,z=D.length;G<z;G++)S(D[G],P,U,E,h)}function C(R){R.target.removeEventListener("dispose",C);for(let U in l){let E=l[U],h=R.target.uuid;h in E&&(E[h].dispose(),delete E[h])}}}var Dm={[Xo]:qo,[Yo]:Zo,[jo]:Jo,[sr]:Ko,[qo]:Xo,[Zo]:Yo,[Jo]:jo,[Ko]:sr};function lh(i,e){function t(){let L=!1,ae=new et,ce=null,_e=new et(0,0,0,0);return{setMask:function(ie){ce!==ie&&!L&&(i.colorMask(ie,ie,ie,ie),ce=ie)},setLocked:function(ie){L=ie},setClear:function(ie,J,Se,Ve,at){at===!0&&(ie*=Ve,J*=Ve,Se*=Ve),ae.set(ie,J,Se,Ve),_e.equals(ae)===!1&&(i.clearColor(ie,J,Se,Ve),_e.copy(ae))},reset:function(){L=!1,ce=null,_e.set(-1,0,0,0)}}}function r(){let L=!1,ae=!1,ce=null,_e=null,ie=null;return{setReversed:function(J){if(ae!==J){let Se=e.get("EXT_clip_control");J?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),ae=J;let Ve=ie;ie=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(J){J?W(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(J){ce!==J&&!L&&(i.depthMask(J),ce=J)},setFunc:function(J){if(ae&&(J=Dm[J]),_e!==J){switch(J){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=J}},setLocked:function(J){L=J},setClear:function(J){ie!==J&&(ae&&(J=1-J),i.clearDepth(J),ie=J)},reset:function(){L=!1,ce=null,_e=null,ie=null,ae=!1}}}function n(){let L=!1,ae=null,ce=null,_e=null,ie=null,J=null,Se=null,Ve=null,at=null;return{setTest:function($e){L||($e?W(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function($e){ae!==$e&&!L&&(i.stencilMask($e),ae=$e)},setFunc:function($e,ki,Ni){(ce!==$e||_e!==ki||ie!==Ni)&&(i.stencilFunc($e,ki,Ni),ce=$e,_e=ki,ie=Ni)},setOp:function($e,ki,Ni){(J!==$e||Se!==ki||Ve!==Ni)&&(i.stencilOp($e,ki,Ni),J=$e,Se=ki,Ve=Ni)},setLocked:function($e){L=$e},setClear:function($e){at!==$e&&(i.clearStencil($e),at=$e)},reset:function(){L=!1,ae=null,ce=null,_e=null,ie=null,J=null,Se=null,Ve=null,at=null}}}let o=new t,a=new r,s=new n,c=new WeakMap,l=new WeakMap,d={},p={},u=new WeakMap,g=[],_=null,M=!1,m=null,f=null,y=null,A=null,S=null,C=null,R=null,P=new Me(0,0,0),U=0,E=!1,h=null,T=null,D=null,G=null,z=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=Z>=2);let ne=null,F={},ee=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),ge=new et().fromArray(ee),De=new et().fromArray(te);function we(L,ae,ce,_e){let ie=new Uint8Array(4),J=i.createTexture();i.bindTexture(L,J),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<ce;Se++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(ae+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return J}let j={};j[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),W(i.DEPTH_TEST),a.setFunc(sr),Le(!1),Ee(as),W(i.CULL_FACE),tt(mi);function W(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function se(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function xe(L,ae){return p[L]!==ae?(i.bindFramebuffer(L,ae),p[L]=ae,L===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ae),L===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function pe(L,ae){let ce=g,_e=!1;if(L){ce=u.get(ae),ce===void 0&&(ce=[],u.set(ae,ce));let ie=L.textures;if(ce.length!==ie.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Se=ie.length;J<Se;J++)ce[J]=i.COLOR_ATTACHMENT0+J;ce.length=ie.length,_e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ce)}function ze(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let xt={[qi]:i.FUNC_ADD,[gl]:i.FUNC_SUBTRACT,[_l]:i.FUNC_REVERSE_SUBTRACT};xt[xl]=i.MIN,xt[vl]=i.MAX;let w={[Sl]:i.ZERO,[Ml]:i.ONE,[El]:i.SRC_COLOR,[Wn]:i.SRC_ALPHA,[wl]:i.SRC_ALPHA_SATURATE,[Al]:i.DST_COLOR,[bl]:i.DST_ALPHA,[Tl]:i.ONE_MINUS_SRC_COLOR,[Xn]:i.ONE_MINUS_SRC_ALPHA,[Rl]:i.ONE_MINUS_DST_COLOR,[yl]:i.ONE_MINUS_DST_ALPHA,[Cl]:i.CONSTANT_COLOR,[Pl]:i.ONE_MINUS_CONSTANT_COLOR,[Dl]:i.CONSTANT_ALPHA,[Ll]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(L,ae,ce,_e,ie,J,Se,Ve,at,$e){if(L===mi){M===!0&&(se(i.BLEND),M=!1);return}if(M===!1&&(W(i.BLEND),M=!0),L!==ml){if(L!==m||$e!==E){if((f!==qi||S!==qi)&&(i.blendEquation(i.FUNC_ADD),f=qi,S=qi),$e)switch(L){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFunc(i.ONE,i.ONE);break;case ls:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cs:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ls:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cs:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,A=null,C=null,R=null,P.set(0,0,0),U=0,m=L,E=$e}return}ie=ie||ae,J=J||ce,Se=Se||_e,(ae!==f||ie!==S)&&(i.blendEquationSeparate(xt[ae],xt[ie]),f=ae,S=ie),(ce!==y||_e!==A||J!==C||Se!==R)&&(i.blendFuncSeparate(w[ce],w[_e],w[J],w[Se]),y=ce,A=_e,C=J,R=Se),(Ve.equals(P)===!1||at!==U)&&(i.blendColor(Ve.r,Ve.g,Ve.b,at),P.copy(Ve),U=at),m=L,E=!1}function Ne(L,ae){L.side===Wt?se(i.CULL_FACE):W(i.CULL_FACE);let ce=L.side===mt;ae&&(ce=!ce),Le(ce),L.blending===Xi&&L.transparent===!1?tt(mi):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),o.setMask(L.colorWrite);let _e=L.stencilWrite;s.setTest(_e),_e&&(s.setMask(L.stencilWriteMask),s.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),s.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Te(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(L){h!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),h=L)}function Ee(L){L!==dl?(W(i.CULL_FACE),L!==T&&(L===as?i.cullFace(i.BACK):L===hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),T=L}function ft(L){L!==D&&(q&&i.lineWidth(L),D=L)}function Te(L,ae,ce){L?(W(i.POLYGON_OFFSET_FILL),(G!==ae||z!==ce)&&(i.polygonOffset(ae,ce),G=ae,z=ce)):se(i.POLYGON_OFFSET_FILL)}function We(L){L?W(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function It(L){L===void 0&&(L=i.TEXTURE0+X-1),ne!==L&&(i.activeTexture(L),ne=L)}function Et(L,ae,ce){ce===void 0&&(ne===null?ce=i.TEXTURE0+X-1:ce=ne);let _e=F[ce];_e===void 0&&(_e={type:void 0,texture:void 0},F[ce]=_e),(_e.type!==L||_e.texture!==ae)&&(ne!==ce&&(i.activeTexture(ce),ne=ce),i.bindTexture(L,ae||j[L]),_e.type=L,_e.texture=ae)}function b(){let L=F[ne];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(L){ge.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ge.copy(L))}function Oe(L){De.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),De.copy(L))}function Ae(L,ae){let ce=l.get(ae);ce===void 0&&(ce=new WeakMap,l.set(ae,ce));let _e=ce.get(L);_e===void 0&&(_e=i.getUniformBlockIndex(ae,L.name),ce.set(L,_e))}function ue(L,ae){let _e=l.get(ae).get(L);c.get(ae)!==_e&&(i.uniformBlockBinding(ae,_e,L.__bindingPointIndex),c.set(ae,_e))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ne=null,F={},p={},u=new WeakMap,g=[],_=null,M=!1,m=null,f=null,y=null,A=null,S=null,C=null,R=null,P=new Me(0,0,0),U=0,E=!1,h=null,T=null,D=null,G=null,z=null,ge.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:W,disable:se,bindFramebuffer:xe,drawBuffers:pe,useProgram:ze,setBlending:tt,setMaterial:Ne,setFlipSided:Le,setCullFace:Ee,setLineWidth:ft,setPolygonOffset:Te,setScissorTest:We,activeTexture:It,bindTexture:Et,unbindTexture:b,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:ye,texImage3D:oe,updateUBOMapping:Ae,uniformBlockBinding:ue,texStorage2D:le,texStorage3D:be,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Re,scissor:he,viewport:Oe,reset:ke}}function ch(i,e,t,r,n,o,a){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,d=new WeakMap,p,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,x){return g?new OffscreenCanvas(b,x):cn("canvas")}function M(b,x,B){let K=1,Q=Et(b);if((Q.width>B||Q.height>B)&&(K=B/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Y=Math.floor(K*Q.width),Re=Math.floor(K*Q.height);p===void 0&&(p=_(Y,Re));let le=x?_(Y,Re):p;return le.width=Y,le.height=Re,le.getContext("2d").drawImage(b,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Re+")."),le}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,x,B,K,Q=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Re=Q?wr:Xe.getTransfer(K);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Re===Ze?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function S(b,x){let B;return b?x===null||x===li||x===ji?B=i.DEPTH24_STENCIL8:x===Gt?B=i.DEPTH32F_STENCIL8:x===Yi&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===li||x===ji?B=i.DEPTH_COMPONENT24:x===Gt?B=i.DEPTH_COMPONENT32F:x===Yi&&(B=i.DEPTH_COMPONENT16),B}function C(b,x){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Pt&&b.minFilter!==Qt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function R(b){let x=b.target;x.removeEventListener("dispose",R),U(x),x.isVideoTexture&&d.delete(x)}function P(b){let x=b.target;x.removeEventListener("dispose",P),h(x)}function U(b){let x=r.get(b);if(x.__webglInit===void 0)return;let B=b.source,K=u.get(B);if(K){let Q=K[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(b),Object.keys(K).length===0&&u.delete(B)}r.remove(b)}function E(b){let x=r.get(b);i.deleteTexture(x.__webglTexture);let B=b.source,K=u.get(B);delete K[x.__cacheKey],a.memory.textures--}function h(b){let x=r.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),r.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let Q=0;Q<x.__webglFramebuffer[K].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[K][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=b.textures;for(let K=0,Q=B.length;K<Q;K++){let Y=r.get(B[K]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),r.remove(B[K])}r.remove(b)}let T=0;function D(){T=0}function G(){let b=T;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),T+=1,b}function z(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function X(b,x){let B=r.get(b);if(b.isVideoTexture&&We(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){let K=b.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(B,b,x);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function q(b,x){let B=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){j(B,b,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Z(b,x){let B=r.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){j(B,b,x);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function H(b,x){let B=r.get(b);if(b.version>0&&B.__version!==b.version){W(B,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let ne={[Rr]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Yn]:i.MIRRORED_REPEAT},F={[Pt]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[jn]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},ee={[ql]:i.NEVER,[$l]:i.ALWAYS,[Yl]:i.LESS,[la]:i.LEQUAL,[jl]:i.EQUAL,[Jl]:i.GEQUAL,[Kl]:i.GREATER,[Zl]:i.NOTEQUAL};function te(b,x){if(x.type===Gt&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Qt||x.magFilter===Qo||x.magFilter===jn||x.magFilter===Ri||x.minFilter===Qt||x.minFilter===Qo||x.minFilter===jn||x.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ne[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ne[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ne[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,F[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,F[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ee[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pt||x.minFilter!==jn&&x.minFilter!==Ri||x.type===Gt&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function ge(b,x){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",R));let K=x.source,Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));let Y=z(x);if(Y!==b.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Y].usedTimes++;let Re=Q[b.__cacheKey];Re!==void 0&&(Q[b.__cacheKey].usedTimes--,Re.usedTimes===0&&E(x)),b.__cacheKey=Y,b.__webglTexture=Q[Y].texture}return B}function De(b,x,B){return Math.floor(Math.floor(b/B)/x)}function we(b,x,B,K){let Y=b.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,K,x.data);else{Y.sort((oe,he)=>oe.start-he.start);let Re=0;for(let oe=1;oe<Y.length;oe++){let he=Y[Re],Oe=Y[oe],Ae=he.start+he.count,ue=De(Oe.start,x.width,4),ke=De(he.start,x.width,4);Oe.start<=Ae+1&&ue===ke&&De(Oe.start+Oe.count-1,x.width,4)===ue?he.count=Math.max(he.count,Oe.start+Oe.count-he.start):(++Re,Y[Re]=Oe)}Y.length=Re+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),ye=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let oe=0,he=Y.length;oe<he;oe++){let Oe=Y[oe],Ae=Math.floor(Oe.start/4),ue=Math.ceil(Oe.count/4),ke=Ae%x.width,L=Math.floor(Ae/x.width),ae=ue,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,ke,L,ae,ce,B,K,x.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function j(b,x,B){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);let Q=ge(b,x),Y=x.source;t.bindTexture(K,b.__webglTexture,i.TEXTURE0+B);let Re=r.get(Y);if(Y.version!==Re.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let le=Xe.getPrimaries(Xe.workingColorSpace),be=x.colorSpace===_i?null:Xe.getPrimaries(x.colorSpace),ye=x.colorSpace===_i||le===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let oe=M(x.image,!1,n.maxTextureSize);oe=It(x,oe);let he=o.convert(x.format,x.colorSpace),Oe=o.convert(x.type),Ae=A(x.internalFormat,he,Oe,x.colorSpace,x.isVideoTexture);te(K,x);let ue,ke=x.mipmaps,L=x.isVideoTexture!==!0,ae=Re.__version===void 0||Q===!0,ce=Y.dataReady,_e=C(x,oe);if(x.isDepthTexture)Ae=S(x.format===Zi,x.type),ae&&(L?t.texStorage2D(i.TEXTURE_2D,1,Ae,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ae,oe.width,oe.height,0,he,Oe,null));else if(x.isDataTexture)if(ke.length>0){L&&ae&&t.texStorage2D(i.TEXTURE_2D,_e,Ae,ke[0].width,ke[0].height);for(let ie=0,J=ke.length;ie<J;ie++)ue=ke[ie],L?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,he,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,ie,Ae,ue.width,ue.height,0,he,Oe,ue.data);x.generateMipmaps=!1}else L?(ae&&t.texStorage2D(i.TEXTURE_2D,_e,Ae,oe.width,oe.height),ce&&we(x,oe,he,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ae,oe.width,oe.height,0,he,Oe,oe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ae,ke[0].width,ke[0].height,oe.depth);for(let ie=0,J=ke.length;ie<J;ie++)if(ue=ke[ie],x.format!==Nt)if(he!==null)if(L){if(ce)if(x.layerUpdates.size>0){let Se=Os(ue.width,ue.height,x.format,x.type);for(let Ve of x.layerUpdates){let at=ue.data.subarray(Ve*Se/ue.data.BYTES_PER_ELEMENT,(Ve+1)*Se/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ve,ue.width,ue.height,1,he,at)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,oe.depth,he,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Ae,ue.width,ue.height,oe.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,oe.depth,he,Oe,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Ae,ue.width,ue.height,oe.depth,0,he,Oe,ue.data)}else{L&&ae&&t.texStorage2D(i.TEXTURE_2D,_e,Ae,ke[0].width,ke[0].height);for(let ie=0,J=ke.length;ie<J;ie++)ue=ke[ie],x.format!==Nt?he!==null?L?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,he,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Ae,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,he,Oe,ue.data):t.texImage2D(i.TEXTURE_2D,ie,Ae,ue.width,ue.height,0,he,Oe,ue.data)}else if(x.isDataArrayTexture)if(L){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ae,oe.width,oe.height,oe.depth),ce)if(x.layerUpdates.size>0){let ie=Os(oe.width,oe.height,x.format,x.type);for(let J of x.layerUpdates){let Se=oe.data.subarray(J*ie/oe.data.BYTES_PER_ELEMENT,(J+1)*ie/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,oe.width,oe.height,1,he,Oe,Se)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,he,Oe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,oe.width,oe.height,oe.depth,0,he,Oe,oe.data);else if(x.isData3DTexture)L?(ae&&t.texStorage3D(i.TEXTURE_3D,_e,Ae,oe.width,oe.height,oe.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,he,Oe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,oe.width,oe.height,oe.depth,0,he,Oe,oe.data);else if(x.isFramebufferTexture){if(ae)if(L)t.texStorage2D(i.TEXTURE_2D,_e,Ae,oe.width,oe.height);else{let ie=oe.width,J=oe.height;for(let Se=0;Se<_e;Se++)t.texImage2D(i.TEXTURE_2D,Se,Ae,ie,J,0,he,Oe,null),ie>>=1,J>>=1}}else if(ke.length>0){if(L&&ae){let ie=Et(ke[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ae,ie.width,ie.height)}for(let ie=0,J=ke.length;ie<J;ie++)ue=ke[ie],L?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,he,Oe,ue):t.texImage2D(i.TEXTURE_2D,ie,Ae,he,Oe,ue);x.generateMipmaps=!1}else if(L){if(ae){let ie=Et(oe);t.texStorage2D(i.TEXTURE_2D,_e,Ae,ie.width,ie.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Oe,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ae,he,Oe,oe);m(x)&&f(K),Re.__version=Y.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function W(b,x,B){if(x.image.length!==6)return;let K=ge(b,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);let Y=r.get(Q);if(Q.version!==Y.__version||K===!0){t.activeTexture(i.TEXTURE0+B);let Re=Xe.getPrimaries(Xe.workingColorSpace),le=x.colorSpace===_i?null:Xe.getPrimaries(x.colorSpace),be=x.colorSpace===_i||Re===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,oe=x.image[0]&&x.image[0].isDataTexture,he=[];for(let J=0;J<6;J++)!ye&&!oe?he[J]=M(x.image[J],!0,n.maxCubemapSize):he[J]=oe?x.image[J].image:x.image[J],he[J]=It(x,he[J]);let Oe=he[0],Ae=o.convert(x.format,x.colorSpace),ue=o.convert(x.type),ke=A(x.internalFormat,Ae,ue,x.colorSpace),L=x.isVideoTexture!==!0,ae=Y.__version===void 0||K===!0,ce=Q.dataReady,_e=C(x,Oe);te(i.TEXTURE_CUBE_MAP,x);let ie;if(ye){L&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,ke,Oe.width,Oe.height);for(let J=0;J<6;J++){ie=he[J].mipmaps;for(let Se=0;Se<ie.length;Se++){let Ve=ie[Se];x.format!==Nt?Ae!==null?L?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,Ve.width,Ve.height,Ae,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,ke,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,0,0,Ve.width,Ve.height,Ae,ue,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se,ke,Ve.width,Ve.height,0,Ae,ue,Ve.data)}}}else{if(ie=x.mipmaps,L&&ae){ie.length>0&&_e++;let J=Et(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,ke,J.width,J.height)}for(let J=0;J<6;J++)if(oe){L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,he[J].width,he[J].height,Ae,ue,he[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,he[J].width,he[J].height,0,Ae,ue,he[J].data);for(let Se=0;Se<ie.length;Se++){let at=ie[Se].image[J].image;L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,at.width,at.height,Ae,ue,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,ke,at.width,at.height,0,Ae,ue,at.data)}}else{L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,ue,he[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ke,Ae,ue,he[J]);for(let Se=0;Se<ie.length;Se++){let Ve=ie[Se];L?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,0,0,Ae,ue,Ve.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se+1,ke,Ae,ue,Ve.image[J])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),Y.__version=Q.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function se(b,x,B,K,Q,Y){let Re=o.convert(B.format,B.colorSpace),le=o.convert(B.type),be=A(B.internalFormat,Re,le,B.colorSpace),ye=r.get(x),oe=r.get(B);if(oe.__renderTarget=x,!ye.__hasExternalTextures){let he=Math.max(1,x.width>>Y),Oe=Math.max(1,x.height>>Y);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,be,he,Oe,x.depth,0,Re,le,null):t.texImage2D(Q,Y,be,he,Oe,0,Re,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Te(x)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,oe.__webglTexture,0,ft(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,oe.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(b,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let K=x.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=S(x.stencilBuffer,Q),Re=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=ft(x);Te(x)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Y,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,b)}else{let K=x.textures;for(let Q=0;Q<K.length;Q++){let Y=K[Q],Re=o.convert(Y.format,Y.colorSpace),le=o.convert(Y.type),be=A(Y.internalFormat,Re,le,Y.colorSpace),ye=ft(x);B&&Te(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,be,x.width,x.height):Te(x)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,be,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,be,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=r.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);let Q=K.__webglTexture,Y=ft(x);if(x.depthTexture.format===Ki)Te(x)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(x.depthTexture.format===Zi)Te(x)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function ze(b){let x=r.get(b),B=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let K=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=K}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let K=b.texture.mipmaps;K&&K.length>0?pe(x.__webglFramebuffer[0],b):pe(x.__webglFramebuffer,b)}else if(B){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),xe(x.__webglDepthbuffer[K],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}else{let K=b.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),xe(x.__webglDepthbuffer,b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(b,x,B){let K=r.get(b);x!==void 0&&se(K.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ze(b)}function w(b){let x=b.texture,B=r.get(b),K=r.get(x);b.addEventListener("dispose",P);let Q=b.textures,Y=b.isWebGLCubeRenderTarget===!0,Re=Q.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let be=0;be<x.mipmaps.length;be++)B.__webglFramebuffer[le][be]=i.createFramebuffer()}else B.__webglFramebuffer[le]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)B.__webglFramebuffer[le]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Re)for(let le=0,be=Q.length;le<be;le++){let ye=r.get(Q[le]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Te(b)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){let be=Q[le];B.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[le]);let ye=o.convert(be.format,be.colorSpace),oe=o.convert(be.type),he=A(be.internalFormat,ye,oe,be.colorSpace,b.isXRRenderTarget===!0),Oe=ft(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,he,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,B.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),te(i.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let be=0;be<x.mipmaps.length;be++)se(B.__webglFramebuffer[le][be],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else se(B.__webglFramebuffer[le],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let le=0,be=Q.length;le<be;le++){let ye=Q[le],oe=r.get(ye),he=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(he=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,oe.__webglTexture),te(he,ye),se(B.__webglFramebuffer,b,ye,i.COLOR_ATTACHMENT0+le,he,0),m(ye)&&f(he)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(le=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,K.__webglTexture),te(le,x),x.mipmaps&&x.mipmaps.length>0)for(let be=0;be<x.mipmaps.length;be++)se(B.__webglFramebuffer[be],b,x,i.COLOR_ATTACHMENT0,le,be);else se(B.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,le,0);m(x)&&f(le),t.unbindTexture()}b.depthBuffer&&ze(b)}function tt(b){let x=b.textures;for(let B=0,K=x.length;B<K;B++){let Q=x[B];if(m(Q)){let Y=y(b),Re=r.get(Q).__webglTexture;t.bindTexture(Y,Re),f(Y),t.unbindTexture()}}}let Ne=[],Le=[];function Ee(b){if(b.samples>0){if(Te(b)===!1){let x=b.textures,B=b.width,K=b.height,Q=i.COLOR_BUFFER_BIT,Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=r.get(b),le=x.length>1;if(le)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let be=b.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ye]);let oe=r.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,B,K,0,0,B,K,Q,i.NEAREST),c===!0&&(Ne.length=0,Le.length=0,Ne.push(i.COLOR_ATTACHMENT0+ye),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ne.push(Y),Le.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ye]);let oe=r.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ft(b){return Math.min(n.maxSamples,b.samples)}function Te(b){let x=r.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function We(b){let x=a.render.frame;d.get(b)!==x&&(d.set(b,x),b.update())}function It(b,x){let B=b.colorSpace,K=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==wi&&B!==_i&&(Xe.getTransfer(B)===Ze?(K!==Nt||Q!==Ft)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Et(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=xt,this.setupRenderTarget=w,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Te}function fh(i,e){function t(r,n=_i){let o,a=Xe.getTransfer(n);if(r===Ft)return i.UNSIGNED_BYTE;if(r===Zr)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Jr)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ia)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===ra)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===ea)return i.BYTE;if(r===ta)return i.SHORT;if(r===Yi)return i.UNSIGNED_SHORT;if(r===Kr)return i.INT;if(r===li)return i.UNSIGNED_INT;if(r===Gt)return i.FLOAT;if(r===Gi)return i.HALF_FLOAT;if(r===na)return i.ALPHA;if(r===oa)return i.RGB;if(r===Nt)return i.RGBA;if(r===Ki)return i.DEPTH_COMPONENT;if(r===Zi)return i.DEPTH_STENCIL;if(r===$r)return i.RED;if(r===Qr)return i.RED_INTEGER;if(r===aa)return i.RG;if(r===en)return i.RG_INTEGER;if(r===tn)return i.RGBA_INTEGER;if(r===rn||r===nn||r===on||r===an)if(a===Ze)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===rn)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===nn)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===on)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===an)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===rn)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===nn)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===on)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===an)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Kn||r===Zn||r===Jn||r===$n)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Kn)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zn)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Jn)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$n)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Qn||r===eo||r===to)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Qn||r===eo)return a===Ze?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===to)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===io||r===ro||r===no||r===oo||r===ao||r===so||r===lo||r===co||r===fo||r===uo||r===ho||r===po||r===mo||r===go)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===io)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ro)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===no)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===oo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ao)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===so)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===lo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===co)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===fo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===uo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ho)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===po)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mo)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===go)return a===Ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===_o||r===xo||r===vo)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===_o)return a===Ze?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===vo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===So||r===Mo||r===Eo||r===To)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===So)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Mo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Eo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===To)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}var Lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Um=`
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

}`,$a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Pn(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new ei({vertexShader:Lm,fragmentShader:Um,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Dn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};var Qa=class extends ii{constructor(e,t){super();let r=this,n=null,o=1,a=null,s="local-floor",c=1,l=null,d=null,p=null,u=null,g=null,_=null,M=typeof XRWebGLBinding<"u",m=new $a,f={},y=t.getContextAttributes(),A=null,S=null,C=[],R=[],P=new He,U=null,E=new wt;E.viewport=new et;let h=new wt;h.viewport=new et;let T=[E,h],D=new Xa,G=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let W=C[j];return W===void 0&&(W=new Rn,C[j]=W),W.getTargetRaySpace()},this.getControllerGrip=function(j){let W=C[j];return W===void 0&&(W=new Rn,C[j]=W),W.getGripSpace()},this.getHand=function(j){let W=C[j];return W===void 0&&(W=new Rn,C[j]=W),W.getHandSpace()};function X(j){let W=R.indexOf(j.inputSource);if(W===-1)return;let se=C[W];se!==void 0&&(se.update(j.inputSource,j.frame,l||a),se.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",Z);for(let j=0;j<C.length;j++){let W=R[j];W!==null&&(R[j]=null,C[j].disconnect(W))}G=null,z=null,m.reset();for(let j in f)delete f[j];e.setRenderTarget(A),g=null,u=null,p=null,n=null,S=null,we.stop(),r.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(n,t)),p},this.getFrame=function(){return _},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(A=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",q),n.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,xe=null,pe=null;y.depth&&(pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?Zi:Ki,xe=y.stencil?ji:li);let ze={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:o};p=this.getBinding(),u=p.createProjectionLayer(ze),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new ri(u.textureWidth,u.textureHeight,{format:Nt,type:Ft,depthTexture:new Cn(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new ri(g.framebufferWidth,g.framebufferHeight,{format:Nt,type:Ft,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(s),we.setContext(n),we.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let W=0;W<j.removed.length;W++){let se=j.removed[W],xe=R.indexOf(se);xe>=0&&(R[xe]=null,C[xe].disconnect(se))}for(let W=0;W<j.added.length;W++){let se=j.added[W],xe=R.indexOf(se);if(xe===-1){for(let ze=0;ze<C.length;ze++)if(ze>=R.length){R.push(se),xe=ze;break}else if(R[ze]===null){R[ze]=se,xe=ze;break}if(xe===-1)break}let pe=C[xe];pe&&pe.connect(se)}}let H=new O,ne=new O;function F(j,W,se){H.setFromMatrixPosition(W.matrixWorld),ne.setFromMatrixPosition(se.matrixWorld);let xe=H.distanceTo(ne),pe=W.projectionMatrix.elements,ze=se.projectionMatrix.elements,xt=pe[14]/(pe[10]-1),w=pe[14]/(pe[10]+1),tt=(pe[9]+1)/pe[5],Ne=(pe[9]-1)/pe[5],Le=(pe[8]-1)/pe[0],Ee=(ze[8]+1)/ze[0],ft=xt*Le,Te=xt*Ee,We=xe/(-Le+Ee),It=We*-Le;if(W.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(It),j.translateZ(We),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),pe[10]===-1)j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Et=xt+We,b=w+We,x=ft-It,B=Te+(xe-It),K=tt*w/b*Et,Q=Ne*w/b*Et;j.projectionMatrix.makePerspective(x,B,K,Q,Et,b),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ee(j,W){W===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(W.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let W=j.near,se=j.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(se=m.depthFar)),D.near=h.near=E.near=W,D.far=h.far=E.far=se,(G!==D.near||z!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,z=D.far),D.layers.mask=j.layers.mask|6,E.layers.mask=D.layers.mask&3,h.layers.mask=D.layers.mask&5;let xe=j.parent,pe=D.cameras;ee(D,xe);for(let ze=0;ze<pe.length;ze++)ee(pe[ze],xe);pe.length===2?F(D,E,h):D.projectionMatrix.copy(E.projectionMatrix),te(j,D,xe)};function te(j,W,se){se===null?j.matrix.copy(W.matrixWorld):(j.matrix.copy(se.matrixWorld),j.matrix.invert(),j.matrix.multiply(W.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(W.projectionMatrix),j.projectionMatrixInverse.copy(W.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=kn*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return f[j]};let ge=null;function De(j,W){if(d=W.getViewerPose(l||a),_=W,d!==null){let se=d.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let xe=!1;se.length!==D.cameras.length&&(D.cameras.length=0,xe=!0);for(let w=0;w<se.length;w++){let tt=se[w],Ne=null;if(g!==null)Ne=g.getViewport(tt);else{let Ee=p.getViewSubImage(u,tt);Ne=Ee.viewport,w===0&&(e.setRenderTargetTextures(S,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(S))}let Le=T[w];Le===void 0&&(Le=new wt,Le.layers.enable(w),Le.viewport=new et,T[w]=Le),Le.matrix.fromArray(tt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(tt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),w===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),xe===!0&&D.cameras.push(Le)}let pe=n.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&M){p=r.getBinding();let w=p.getDepthInformation(se[0]);w&&w.isValid&&w.texture&&m.init(w,n.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),p=r.getBinding();for(let w=0;w<se.length;w++){let tt=se[w].camera;if(tt){let Ne=f[tt];Ne||(Ne=new Pn,f[tt]=Ne);let Le=p.getCameraImage(tt);Ne.sourceTexture=Le}}}}for(let se=0;se<C.length;se++){let xe=R[se],pe=C[se];xe!==null&&pe!==void 0&&pe.update(xe,W,l||a)}ge&&ge(j,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),_=null}let we=new qa;we.setAnimationLoop(De),this.setAnimationLoop=function(j){ge=j},this.dispose=function(){}}};var Hr=new Yt,Im=new Ye;function uh(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Fa(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,y,A,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),p(m,f)):f.isMeshPhongMaterial?(o(m,f),d(m,f)):f.isMeshStandardMaterial?(o(m,f),u(m,f),f.isMeshPhysicalMaterial&&g(m,f,S)):f.isMeshMatcapMaterial?(o(m,f),_(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),M(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&s(m,f)):f.isPointsMaterial?c(m,f,y,A):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===mt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===mt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),A=y.envMap,S=y.envMapRotation;A&&(m.envMap.value=A,Hr.copy(S),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),m.envMapRotation.value.setFromMatrix4(Im.makeRotationFromEuler(Hr)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function s(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,A){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=A*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===mt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function dh(i,e,t,r){let n={},o={},a=[],s=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,A){let S=A.program;r.uniformBlockBinding(y,S)}function l(y,A){let S=n[y.id];S===void 0&&(_(y),S=d(y),n[y.id]=S,y.addEventListener("dispose",m));let C=A.program;r.updateUBOMapping(y,C);let R=e.render.frame;o[y.id]!==R&&(u(y),o[y.id]=R)}function d(y){let A=p();y.__bindingPointIndex=A;let S=i.createBuffer(),C=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function p(){for(let y=0;y<s;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let A=n[y.id],S=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,P=S.length;R<P;R++){let U=Array.isArray(S[R])?S[R]:[S[R]];for(let E=0,h=U.length;E<h;E++){let T=U[E];if(g(T,R,E,C)===!0){let D=T.__offset,G=Array.isArray(T.value)?T.value:[T.value],z=0;for(let X=0;X<G.length;X++){let q=G[X],Z=M(q);typeof q=="number"||typeof q=="boolean"?(T.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,D+z,T.__data)):q.isMatrix3?(T.__data[0]=q.elements[0],T.__data[1]=q.elements[1],T.__data[2]=q.elements[2],T.__data[3]=0,T.__data[4]=q.elements[3],T.__data[5]=q.elements[4],T.__data[6]=q.elements[5],T.__data[7]=0,T.__data[8]=q.elements[6],T.__data[9]=q.elements[7],T.__data[10]=q.elements[8],T.__data[11]=0):(q.toArray(T.__data,z),z+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(y,A,S,C){let R=y.value,P=A+"_"+S;if(C[P]===void 0)return typeof R=="number"||typeof R=="boolean"?C[P]=R:C[P]=R.clone(),!0;{let U=C[P];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return C[P]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function _(y){let A=y.uniforms,S=0,C=16;for(let P=0,U=A.length;P<U;P++){let E=Array.isArray(A[P])?A[P]:[A[P]];for(let h=0,T=E.length;h<T;h++){let D=E[h],G=Array.isArray(D.value)?D.value:[D.value];for(let z=0,X=G.length;z<X;z++){let q=G[z],Z=M(q),H=S%C,ne=H%Z.boundary,F=H+ne;S+=ne,F!==0&&C-F<Z.storage&&(S+=C-F),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=Z.storage}}}let R=S%C;return R>0&&(S+=C-R),y.__size=S,y.__cache={},this}function M(y){let A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),A}function m(y){let A=y.target;A.removeEventListener("dispose",m);let S=a.indexOf(A.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(n[A.id]),delete n[A.id],delete o[A.id]}function f(){for(let y in n)i.deleteBuffer(n[y]);a=[],n={},o={}}return{bind:c,update:l,dispose:f}}var Bo=class{constructor(e={}){let{canvas:t=sc(),context:r=null,depth:n=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=a;let _=new Uint32Array(4),M=new Int32Array(4),m=null,f=null,y=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1;this._outputColorSpace=Tt;let R=0,P=0,U=null,E=-1,h=null,T=new et,D=new et,G=null,z=new Me(0),X=0,q=t.width,Z=t.height,H=1,ne=null,F=null,ee=new et(0,0,q,Z),te=new et(0,0,q,Z),ge=!1,De=new fi,we=!1,j=!1,W=new Ye,se=new O,xe=new et,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function xt(){return U===null?H:1}let w=r;function tt(v,I){return t.getContext(v,I)}try{let v={alpha:!0,depth:n,stencil:o,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ie,!1),w===null){let I="webgl2";if(w=tt(I,v),w===null)throw tt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ne,Le,Ee,ft,Te,We,It,Et,b,x,B,K,Q,Y,Re,le,be,ye,oe,he,Oe,Ae,ue,ke;function L(){Ne=new Rd(w),Ne.init(),Ae=new fh(w,Ne),Le=new _d(w,Ne,e,Ae),Ee=new lh(w,Ne),Le.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),ft=new Pd(w),Te=new $d,We=new ch(w,Ne,Ee,Te,Le,Ae,ft),It=new vd(S),Et=new Ad(S),b=new Uc(w),ue=new md(w,b),x=new wd(w,b,ft,ue),B=new Ld(w,x,b,ft),oe=new Dd(w,Le,We),le=new xd(Te),K=new Jd(S,It,Et,Ne,Le,ue,le),Q=new uh(S,Te),Y=new th,Re=new nh(Ne),ye=new pd(S,It,Et,Ee,B,g,c),be=new sh(S,B,Le),ke=new dh(w,ft,Le,Ee),he=new gd(w,Ne,ft),Oe=new Cd(w,Ne,ft),ft.programs=K.programs,S.capabilities=Le,S.extensions=Ne,S.properties=Te,S.renderLists=Y,S.shadowMap=be,S.state=Ee,S.info=ft}L();let ae=new Qa(S,w);this.xr=ae,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let v=Ne.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ne.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(v){v!==void 0&&(H=v,this.setSize(q,Z,!1))},this.getSize=function(v){return v.set(q,Z)},this.setSize=function(v,I,V=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=v,Z=I,t.width=Math.floor(v*H),t.height=Math.floor(I*H),V===!0&&(t.style.width=v+"px",t.style.height=I+"px"),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(q*H,Z*H).floor()},this.setDrawingBufferSize=function(v,I,V){q=v,Z=I,H=V,t.width=Math.floor(v*V),t.height=Math.floor(I*V),this.setViewport(0,0,v,I)},this.getCurrentViewport=function(v){return v.copy(T)},this.getViewport=function(v){return v.copy(ee)},this.setViewport=function(v,I,V,k){v.isVector4?ee.set(v.x,v.y,v.z,v.w):ee.set(v,I,V,k),Ee.viewport(T.copy(ee).multiplyScalar(H).round())},this.getScissor=function(v){return v.copy(te)},this.setScissor=function(v,I,V,k){v.isVector4?te.set(v.x,v.y,v.z,v.w):te.set(v,I,V,k),Ee.scissor(D.copy(te).multiplyScalar(H).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(v){Ee.setScissorTest(ge=v)},this.setOpaqueSort=function(v){ne=v},this.setTransparentSort=function(v){F=v},this.getClearColor=function(v){return v.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,V=!0){let k=0;if(v){let N=!1;if(U!==null){let re=U.texture.format;N=re===tn||re===en||re===Qr}if(N){let re=U.texture.type,de=re===Ft||re===li||re===Yi||re===ji||re===Zr||re===Jr,ve=ye.getClearColor(),me=ye.getClearAlpha(),Fe=ve.r,Be=ve.g,Ce=ve.b;de?(_[0]=Fe,_[1]=Be,_[2]=Ce,_[3]=me,w.clearBufferuiv(w.COLOR,0,_)):(M[0]=Fe,M[1]=Be,M[2]=Ce,M[3]=me,w.clearBufferiv(w.COLOR,0,M))}else k|=w.COLOR_BUFFER_BIT}I&&(k|=w.DEPTH_BUFFER_BIT),V&&(k|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),ye.dispose(),Y.dispose(),Re.dispose(),Te.dispose(),It.dispose(),Et.dispose(),B.dispose(),ue.dispose(),ke.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ni),ae.removeEventListener("sessionend",ol),br.stop()};function ce(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let v=ft.autoReset,I=be.enabled,V=be.autoUpdate,k=be.needsUpdate,N=be.type;L(),ft.autoReset=v,be.enabled=I,be.autoUpdate=V,be.needsUpdate=k,be.type=N}function ie(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function J(v){let I=v.target;I.removeEventListener("dispose",J),Se(I)}function Se(v){Ve(v),Te.remove(v)}function Ve(v){let I=Te.get(v).programs;I!==void 0&&(I.forEach(function(V){K.releaseProgram(V)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,V,k,N,re){I===null&&(I=pe);let de=N.isMesh&&N.matrixWorld.determinant()<0,ve=bh(v,I,V,k,N);Ee.setMaterial(k,de);let me=V.index,Fe=1;if(k.wireframe===!0){if(me=x.getWireframeAttribute(V),me===void 0)return;Fe=2}let Be=V.drawRange,Ce=V.attributes.position,je=Be.start*Fe,rt=(Be.start+Be.count)*Fe;re!==null&&(je=Math.max(je,re.start*Fe),rt=Math.min(rt,(re.start+re.count)*Fe)),me!==null?(je=Math.max(je,0),rt=Math.min(rt,me.count)):Ce!=null&&(je=Math.max(je,0),rt=Math.min(rt,Ce.count));let vt=rt-je;if(vt<0||vt===1/0)return;ue.setup(N,k,ve,V,me);let ct,nt=he;if(me!==null&&(ct=b.get(me),nt=Oe,nt.setIndex(ct)),N.isMesh)k.wireframe===!0?(Ee.setLineWidth(k.wireframeLinewidth*xt()),nt.setMode(w.LINES)):nt.setMode(w.TRIANGLES);else if(N.isLine){let Ue=k.linewidth;Ue===void 0&&(Ue=1),Ee.setLineWidth(Ue*xt()),N.isLineSegments?nt.setMode(w.LINES):N.isLineLoop?nt.setMode(w.LINE_LOOP):nt.setMode(w.LINE_STRIP)}else N.isPoints?nt.setMode(w.POINTS):N.isSprite&&nt.setMode(w.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ue=N._multiDrawStarts,dt=N._multiDrawCounts,Je=N._multiDrawCount,oi=me?b.get(me).bytesPerElement:1,qr=Te.get(k).currentProgram.getUniforms();for(let ai=0;ai<Je;ai++)qr.setValue(w,"_gl_DrawID",ai),nt.render(Ue[ai]/oi,dt[ai])}else if(N.isInstancedMesh)nt.renderInstances(je,vt,N.count);else if(V.isInstancedBufferGeometry){let Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,dt=Math.min(V.instanceCount,Ue);nt.renderInstances(je,vt,dt)}else nt.render(je,vt)};function at(v,I,V){v.transparent===!0&&v.side===Wt&&v.forceSinglePass===!1?(v.side=mt,v.needsUpdate=!0,Ho(v,I,V),v.side=si,v.needsUpdate=!0,Ho(v,I,V),v.side=Wt):Ho(v,I,V)}this.compile=function(v,I,V=null){V===null&&(V=v),f=Re.get(V),f.init(I),A.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),v!==V&&v.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let k=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let re=N.material;if(re)if(Array.isArray(re))for(let de=0;de<re.length;de++){let ve=re[de];at(ve,V,N),k.add(ve)}else at(re,V,N),k.add(re)}),f=A.pop(),k},this.compileAsync=function(v,I,V=null){let k=this.compile(v,I,V);return new Promise(N=>{function re(){if(k.forEach(function(de){Te.get(de).currentProgram.isReady()&&k.delete(de)}),k.size===0){N(v);return}setTimeout(re,10)}Ne.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let $e=null;function ki(v){$e&&$e(v)}function Ni(){br.stop()}function ol(){br.start()}let br=new qa;br.setAnimationLoop(ki),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(v){$e=v,ae.setAnimationLoop(v),v===null?br.stop():br.start()},ae.addEventListener("sessionstart",Ni),ae.addEventListener("sessionend",ol),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,I,U),f=Re.get(v,A.length),f.init(I),A.push(f),W.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),De.setFromProjectionMatrix(W,Hi,I.reversedDepth),j=this.localClippingEnabled,we=le.init(this.clippingPlanes,j),m=Y.get(v,y.length),m.init(),y.push(m),ae.enabled===!0&&ae.isPresenting===!0){let re=S.xr.getDepthSensingMesh();re!==null&&ns(re,I,-1/0,S.sortObjects)}ns(v,I,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ne,F),ze=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ze&&ye.addToRenderList(m,v),this.info.render.frame++,we===!0&&le.beginShadows();let V=f.state.shadowsArray;be.render(V,v,I),we===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,N=m.transmissive;if(f.setupLights(),I.isArrayCamera){let re=I.cameras;if(N.length>0)for(let de=0,ve=re.length;de<ve;de++){let me=re[de];sl(k,N,v,me)}ze&&ye.render(v);for(let de=0,ve=re.length;de<ve;de++){let me=re[de];al(m,v,me,me.viewport)}}else N.length>0&&sl(k,N,v,I),ze&&ye.render(v),al(m,v,I);U!==null&&P===0&&(We.updateMultisampleRenderTarget(U),We.updateRenderTargetMipmap(U)),v.isScene===!0&&v.onAfterRender(S,v,I),ue.resetDefaultState(),E=-1,h=null,A.pop(),A.length>0?(f=A[A.length-1],we===!0&&le.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ns(v,I,V,k){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||De.intersectsSprite(v)){k&&xe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(W);let de=B.update(v),ve=v.material;ve.visible&&m.push(v,de,ve,V,xe.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||De.intersectsObject(v))){let de=B.update(v),ve=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),xe.copy(v.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),xe.copy(de.boundingSphere.center)),xe.applyMatrix4(v.matrixWorld).applyMatrix4(W)),Array.isArray(ve)){let me=de.groups;for(let Fe=0,Be=me.length;Fe<Be;Fe++){let Ce=me[Fe],je=ve[Ce.materialIndex];je&&je.visible&&m.push(v,de,je,V,xe.z,Ce)}}else ve.visible&&m.push(v,de,ve,V,xe.z,null)}}let re=v.children;for(let de=0,ve=re.length;de<ve;de++)ns(re[de],I,V,k)}function al(v,I,V,k){let N=v.opaque,re=v.transmissive,de=v.transparent;f.setupLightsView(V),we===!0&&le.setGlobalState(S.clippingPlanes,V),k&&Ee.viewport(T.copy(k)),N.length>0&&Go(N,I,V),re.length>0&&Go(re,I,V),de.length>0&&Go(de,I,V),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function sl(v,I,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new ri(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Gi:Ft,minFilter:Ri,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let re=f.state.transmissionRenderTarget[k.id],de=k.viewport||T;re.setSize(de.z*S.transmissionResolutionScale,de.w*S.transmissionResolutionScale);let ve=S.getRenderTarget(),me=S.getActiveCubeFace(),Fe=S.getActiveMipmapLevel();S.setRenderTarget(re),S.getClearColor(z),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),ze&&ye.render(V);let Be=S.toneMapping;S.toneMapping=gi;let Ce=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),we===!0&&le.setGlobalState(S.clippingPlanes,k),Go(v,V,k),We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let rt=0,vt=I.length;rt<vt;rt++){let ct=I[rt],nt=ct.object,Ue=ct.geometry,dt=ct.material,Je=ct.group;if(dt.side===Wt&&nt.layers.test(k.layers)){let oi=dt.side;dt.side=mt,dt.needsUpdate=!0,ll(nt,V,k,Ue,dt,Je),dt.side=oi,dt.needsUpdate=!0,je=!0}}je===!0&&(We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re))}S.setRenderTarget(ve,me,Fe),S.setClearColor(z,X),Ce!==void 0&&(k.viewport=Ce),S.toneMapping=Be}function Go(v,I,V){let k=I.isScene===!0?I.overrideMaterial:null;for(let N=0,re=v.length;N<re;N++){let de=v[N],ve=de.object,me=de.geometry,Fe=de.group,Be=de.material;Be.allowOverride===!0&&k!==null&&(Be=k),ve.layers.test(V.layers)&&ll(ve,I,V,me,Be,Fe)}}function ll(v,I,V,k,N,re){v.onBeforeRender(S,I,V,k,N,re),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(S,I,V,k,v,re),N.transparent===!0&&N.side===Wt&&N.forceSinglePass===!1?(N.side=mt,N.needsUpdate=!0,S.renderBufferDirect(V,I,k,N,v,re),N.side=si,N.needsUpdate=!0,S.renderBufferDirect(V,I,k,N,v,re),N.side=Wt):S.renderBufferDirect(V,I,k,N,v,re),v.onAfterRender(S,I,V,k,N,re)}function Ho(v,I,V){I.isScene!==!0&&(I=pe);let k=Te.get(v),N=f.state.lights,re=f.state.shadowsArray,de=N.state.version,ve=K.getParameters(v,N.state,re,I,V),me=K.getProgramCacheKey(ve),Fe=k.programs;k.environment=v.isMeshStandardMaterial?I.environment:null,k.fog=I.fog,k.envMap=(v.isMeshStandardMaterial?Et:It).get(v.envMap||k.environment),k.envMapRotation=k.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Fe===void 0&&(v.addEventListener("dispose",J),Fe=new Map,k.programs=Fe);let Be=Fe.get(me);if(Be!==void 0){if(k.currentProgram===Be&&k.lightsStateVersion===de)return fl(v,ve),Be}else ve.uniforms=K.getUniforms(v),v.onBeforeCompile(ve,S),Be=K.acquireProgram(ve,me),Fe.set(me,Be),k.uniforms=ve.uniforms;let Ce=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ce.clippingPlanes=le.uniform),fl(v,ve),k.needsLights=Ah(v),k.lightsStateVersion=de,k.needsLights&&(Ce.ambientLightColor.value=N.state.ambient,Ce.lightProbe.value=N.state.probe,Ce.directionalLights.value=N.state.directional,Ce.directionalLightShadows.value=N.state.directionalShadow,Ce.spotLights.value=N.state.spot,Ce.spotLightShadows.value=N.state.spotShadow,Ce.rectAreaLights.value=N.state.rectArea,Ce.ltc_1.value=N.state.rectAreaLTC1,Ce.ltc_2.value=N.state.rectAreaLTC2,Ce.pointLights.value=N.state.point,Ce.pointLightShadows.value=N.state.pointShadow,Ce.hemisphereLights.value=N.state.hemi,Ce.directionalShadowMap.value=N.state.directionalShadowMap,Ce.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ce.spotShadowMap.value=N.state.spotShadowMap,Ce.spotLightMatrix.value=N.state.spotLightMatrix,Ce.spotLightMap.value=N.state.spotLightMap,Ce.pointShadowMap.value=N.state.pointShadowMap,Ce.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Be,k.uniformsList=null,Be}function cl(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Tr.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function fl(v,I){let V=Te.get(v);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function bh(v,I,V,k,N){I.isScene!==!0&&(I=pe),We.resetTextureUnits();let re=I.fog,de=k.isMeshStandardMaterial?I.environment:null,ve=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:wi,me=(k.isMeshStandardMaterial?Et:It).get(k.envMap||de),Fe=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Be=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ce=!!V.morphAttributes.position,je=!!V.morphAttributes.normal,rt=!!V.morphAttributes.color,vt=gi;k.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(vt=S.toneMapping);let ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,nt=ct!==void 0?ct.length:0,Ue=Te.get(k),dt=f.state.lights;if(we===!0&&(j===!0||v!==h)){let Jt=v===h&&k.id===E;le.setState(k,v,Jt)}let Je=!1;k.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==dt.state.version||Ue.outputColorSpace!==ve||N.isBatchedMesh&&Ue.batching===!1||!N.isBatchedMesh&&Ue.batching===!0||N.isBatchedMesh&&Ue.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ue.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ue.instancing===!1||!N.isInstancedMesh&&Ue.instancing===!0||N.isSkinnedMesh&&Ue.skinning===!1||!N.isSkinnedMesh&&Ue.skinning===!0||N.isInstancedMesh&&Ue.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ue.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ue.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ue.instancingMorph===!1&&N.morphTexture!==null||Ue.envMap!==me||k.fog===!0&&Ue.fog!==re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Be||Ue.morphTargets!==Ce||Ue.morphNormals!==je||Ue.morphColors!==rt||Ue.toneMapping!==vt||Ue.morphTargetsCount!==nt)&&(Je=!0):(Je=!0,Ue.__version=k.version);let oi=Ue.currentProgram;Je===!0&&(oi=Ho(k,I,N));let qr=!1,ai=!1,zn=!1,ht=oi.getUniforms(),hi=Ue.uniforms;if(Ee.useProgram(oi.program)&&(qr=!0,ai=!0,zn=!0),k.id!==E&&(E=k.id,ai=!0),qr||h!==v){Ee.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ht.setValue(w,"projectionMatrix",v.projectionMatrix),ht.setValue(w,"viewMatrix",v.matrixWorldInverse);let ti=ht.map.cameraPosition;ti!==void 0&&ti.setValue(w,se.setFromMatrixPosition(v.matrixWorld)),Le.logarithmicDepthBuffer&&ht.setValue(w,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ht.setValue(w,"isOrthographic",v.isOrthographicCamera===!0),h!==v&&(h=v,ai=!0,zn=!0)}if(N.isSkinnedMesh){ht.setOptional(w,N,"bindMatrix"),ht.setOptional(w,N,"bindMatrixInverse");let Jt=N.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),ht.setValue(w,"boneTexture",Jt.boneTexture,We))}N.isBatchedMesh&&(ht.setOptional(w,N,"batchingTexture"),ht.setValue(w,"batchingTexture",N._matricesTexture,We),ht.setOptional(w,N,"batchingIdTexture"),ht.setValue(w,"batchingIdTexture",N._indirectTexture,We),ht.setOptional(w,N,"batchingColorTexture"),N._colorsTexture!==null&&ht.setValue(w,"batchingColorTexture",N._colorsTexture,We));let pi=V.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&oe.update(N,V,oi),(ai||Ue.receiveShadow!==N.receiveShadow)&&(Ue.receiveShadow=N.receiveShadow,ht.setValue(w,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(hi.envMap.value=me,hi.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&I.environment!==null&&(hi.envMapIntensity.value=I.environmentIntensity),ai&&(ht.setValue(w,"toneMappingExposure",S.toneMappingExposure),Ue.needsLights&&yh(hi,zn),re&&k.fog===!0&&Q.refreshFogUniforms(hi,re),Q.refreshMaterialUniforms(hi,k,H,Z,f.state.transmissionRenderTarget[v.id]),Tr.upload(w,cl(Ue),hi,We)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Tr.upload(w,cl(Ue),hi,We),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ht.setValue(w,"center",N.center),ht.setValue(w,"modelViewMatrix",N.modelViewMatrix),ht.setValue(w,"normalMatrix",N.normalMatrix),ht.setValue(w,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Jt=k.uniformsGroups;for(let ti=0,os=Jt.length;ti<os;ti++){let yr=Jt[ti];ke.update(yr,oi),ke.bind(yr,oi)}}return oi}function yh(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Ah(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,I,V){let k=Te.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Te.get(v.texture).__webglTexture=I,Te.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let V=Te.get(v);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0};let Rh=w.createFramebuffer();this.setRenderTarget=function(v,I=0,V=0){U=v,R=I,P=V;let k=!0,N=null,re=!1,de=!1;if(v){let me=Te.get(v);if(me.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(w.FRAMEBUFFER,null),k=!1;else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(v);else if(me.__hasExternalTextures)We.rebindTextures(v,Te.get(v.texture).__webglTexture,Te.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ce=v.depthTexture;if(me.__boundDepthTexture!==Ce){if(Ce!==null&&Te.has(Ce)&&(v.width!==Ce.image.width||v.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(v)}}let Fe=v.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(de=!0);let Be=Te.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Be[I])?N=Be[I][V]:N=Be[I],re=!0):v.samples>0&&We.useMultisampledRTT(v)===!1?N=Te.get(v).__webglMultisampledFramebuffer:Array.isArray(Be)?N=Be[V]:N=Be,T.copy(v.viewport),D.copy(v.scissor),G=v.scissorTest}else T.copy(ee).multiplyScalar(H).floor(),D.copy(te).multiplyScalar(H).floor(),G=ge;if(V!==0&&(N=Rh),Ee.bindFramebuffer(w.FRAMEBUFFER,N)&&k&&Ee.drawBuffers(v,N),Ee.viewport(T),Ee.scissor(D),Ee.setScissorTest(G),re){let me=Te.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+I,me.__webglTexture,V)}else if(de){let me=I;for(let Fe=0;Fe<v.textures.length;Fe++){let Be=Te.get(v.textures[Fe]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,V,me)}}else if(v!==null&&V!==0){let me=Te.get(v.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,me.__webglTexture,V)}E=-1},this.readRenderTargetPixels=function(v,I,V,k,N,re,de,ve=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Te.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me){Ee.bindFramebuffer(w.FRAMEBUFFER,me);try{let Fe=v.textures[ve],Be=Fe.format,Ce=Fe.type;if(!Le.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-k&&V>=0&&V<=v.height-N&&(v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ve),w.readPixels(I,V,k,N,Ae.convert(Be),Ae.convert(Ce),re))}finally{let Fe=U!==null?Te.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(w.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(v,I,V,k,N,re,de,ve=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Te.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&de!==void 0&&(me=me[de]),me)if(I>=0&&I<=v.width-k&&V>=0&&V<=v.height-N){Ee.bindFramebuffer(w.FRAMEBUFFER,me);let Fe=v.textures[ve],Be=Fe.format,Ce=Fe.type;if(!Le.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,je),w.bufferData(w.PIXEL_PACK_BUFFER,re.byteLength,w.STREAM_READ),v.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ve),w.readPixels(I,V,k,N,Ae.convert(Be),Ae.convert(Ce),0);let rt=U!==null?Te.get(U).__webglFramebuffer:null;Ee.bindFramebuffer(w.FRAMEBUFFER,rt);let vt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await lc(w,vt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,je),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,re),w.deleteBuffer(je),w.deleteSync(vt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,V=0){let k=Math.pow(2,-V),N=Math.floor(v.image.width*k),re=Math.floor(v.image.height*k),de=I!==null?I.x:0,ve=I!==null?I.y:0;We.setTexture2D(v,0),w.copyTexSubImage2D(w.TEXTURE_2D,V,0,0,de,ve,N,re),Ee.unbindTexture()};let wh=w.createFramebuffer(),Ch=w.createFramebuffer();this.copyTextureToTexture=function(v,I,V=null,k=null,N=0,re=null){re===null&&(N!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=N,N=0):re=0);let de,ve,me,Fe,Be,Ce,je,rt,vt,ct=v.isCompressedTexture?v.mipmaps[re]:v.image;if(V!==null)de=V.max.x-V.min.x,ve=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Be=V.min.y,Ce=V.isBox3?V.min.z:0;else{let pi=Math.pow(2,-N);de=Math.floor(ct.width*pi),ve=Math.floor(ct.height*pi),v.isDataArrayTexture?me=ct.depth:v.isData3DTexture?me=Math.floor(ct.depth*pi):me=1,Fe=0,Be=0,Ce=0}k!==null?(je=k.x,rt=k.y,vt=k.z):(je=0,rt=0,vt=0);let nt=Ae.convert(I.format),Ue=Ae.convert(I.type),dt;I.isData3DTexture?(We.setTexture3D(I,0),dt=w.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(We.setTexture2DArray(I,0),dt=w.TEXTURE_2D_ARRAY):(We.setTexture2D(I,0),dt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,I.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,I.unpackAlignment);let Je=w.getParameter(w.UNPACK_ROW_LENGTH),oi=w.getParameter(w.UNPACK_IMAGE_HEIGHT),qr=w.getParameter(w.UNPACK_SKIP_PIXELS),ai=w.getParameter(w.UNPACK_SKIP_ROWS),zn=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,ct.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,ct.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Fe),w.pixelStorei(w.UNPACK_SKIP_ROWS,Be),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ce);let ht=v.isDataArrayTexture||v.isData3DTexture,hi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let pi=Te.get(v),Jt=Te.get(I),ti=Te.get(pi.__renderTarget),os=Te.get(Jt.__renderTarget);Ee.bindFramebuffer(w.READ_FRAMEBUFFER,ti.__webglFramebuffer),Ee.bindFramebuffer(w.DRAW_FRAMEBUFFER,os.__webglFramebuffer);for(let yr=0;yr<me;yr++)ht&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Te.get(v).__webglTexture,N,Ce+yr),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,re,vt+yr)),w.blitFramebuffer(Fe,Be,de,ve,je,rt,de,ve,w.DEPTH_BUFFER_BIT,w.NEAREST);Ee.bindFramebuffer(w.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||Te.has(v)){let pi=Te.get(v),Jt=Te.get(I);Ee.bindFramebuffer(w.READ_FRAMEBUFFER,wh),Ee.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ch);for(let ti=0;ti<me;ti++)ht?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pi.__webglTexture,N,Ce+ti):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,pi.__webglTexture,N),hi?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Jt.__webglTexture,re,vt+ti):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Jt.__webglTexture,re),N!==0?w.blitFramebuffer(Fe,Be,de,ve,je,rt,de,ve,w.COLOR_BUFFER_BIT,w.NEAREST):hi?w.copyTexSubImage3D(dt,re,je,rt,vt+ti,Fe,Be,de,ve):w.copyTexSubImage2D(dt,re,je,rt,Fe,Be,de,ve);Ee.bindFramebuffer(w.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else hi?v.isDataTexture||v.isData3DTexture?w.texSubImage3D(dt,re,je,rt,vt,de,ve,me,nt,Ue,ct.data):I.isCompressedArrayTexture?w.compressedTexSubImage3D(dt,re,je,rt,vt,de,ve,me,nt,ct.data):w.texSubImage3D(dt,re,je,rt,vt,de,ve,me,nt,Ue,ct):v.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,re,je,rt,de,ve,nt,Ue,ct.data):v.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,re,je,rt,ct.width,ct.height,nt,ct.data):w.texSubImage2D(w.TEXTURE_2D,re,je,rt,de,ve,nt,Ue,ct);w.pixelStorei(w.UNPACK_ROW_LENGTH,Je),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,oi),w.pixelStorei(w.UNPACK_SKIP_PIXELS,qr),w.pixelStorei(w.UNPACK_SKIP_ROWS,ai),w.pixelStorei(w.UNPACK_SKIP_IMAGES,zn),re===0&&I.generateMipmaps&&w.generateMipmap(dt),Ee.unbindTexture()},this.initRenderTarget=function(v){Te.get(v).__webglFramebuffer===void 0&&We.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?We.setTextureCube(v,0):v.isData3DTexture?We.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?We.setTexture2DArray(v,0):We.setTexture2D(v,0),Ee.unbindTexture()},this.resetState=function(){R=0,P=0,U=null,Ee.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var Fm=Float32Array.from({length:4096},(i,e)=>{let t=e/4095;return t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055}),es=class{constructor(e){this.canvas=e,this.vp=new Ye,this.frustum=new fi,this.mx=new Ye,this.meshes=new Map,this.maps=new Map,this.drawList=[],this.scale=1,this.quality=new tc}async init(){let e;try{e=this.canvas.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}if(e)this.gpu=new Bo({canvas:this.canvas,context:e,alpha:!0,antialias:!0}),this.gpu.setClearColor(0,0);else{this.ctx=this.canvas.getContext("2d",{desynchronized:!0}),this.scale=.83,this.quality.level=1;let t=await(await fetch("./lib/raster.wasm")).arrayBuffer(),{instance:r}=await WebAssembly.instantiate(t,{env:{abort(){throw Error("Renderer error")}}});this.cpu=r.exports,this.heap=this.cpu.base()+128,this.base=this.alloc(96e4*8),this.tmp=this.alloc(18e3*80+256),this.mat=this.alloc(64),this.checkpoint=this.heap}this.resize(),document.body.classList.toggle("economy",this.quality.level<2)}clearScene(){this.meshes.clear(),this.maps.clear(),this.drawList.length=0,this.cpu&&(this.heap=this.checkpoint),this.gpu?.renderLists.dispose()}alloc(e){let t=this.heap;return this.heap+=Math.ceil(e/8)*8,this.heap>this.cpu.memory.buffer.byteLength&&this.cpu.memory.grow(Math.max(64,Math.ceil((this.heap-this.cpu.memory.buffer.byteLength)/65536))),t}resize(){let e=Math.min(devicePixelRatio,this.cpu?1.25:this.quality.density,Math.sqrt((this.cpu?65e4:192e4)/innerWidth/innerHeight))*this.scale;this.ratio=e;let t=Math.round(innerWidth*e),r=Math.round(innerHeight*e);this.gpu?this.gpu.setSize(t,r,!1):(this.canvas.width=t,this.canvas.height=r),this.image=null,this.slow=0,this.fast=0}adapt(e){this.quality.update(e)&&(this.cpu&&(this.scale=[.65,.83,.91,1][this.quality.level]),document.body.classList.toggle("economy",this.quality.level<2),this.resize())}upload(e){let t=e.geometry,r=e.material.map,n=t.id*1e4+e.material.id,o=this.meshes.get(n);if(o){if(t.userData.revision)return t.userData.revision!==o.revision&&(new Float32Array(this.cpu.memory.buffer,o.v,t.userData.source.length).set(t.userData.source),new Uint32Array(this.cpu.memory.buffer,o.i,t.index.count).set(t.index.array),o.revision=t.userData.revision,o.n=Math.min(t.index.count,t.drawRange.count)),o;let u=t.attributes.color;if(o.version!==u.version){let g=new Float32Array(this.cpu.memory.buffer,o.v,o.count*8),_=t.userData.glints;for(let M=0;M<(_?_.length/3:o.count);M++){let m=_?_[M*3]:M;for(let f=0;f<3;f++)g[m*8+3+f]=Math.round(Fm[Dt(u.array[m*3+f]*4095|0,0,4095)]*255)}o.version=u.version}return o}let a=null;if(r&&(a=this.maps.get(r.id),!a)){let u=r.image,g=document.createElement("canvas"),_=g.width=u.width,M=g.height=u.height;if(_&_-1||M&M-1)throw Error("WASM texture must be a power of two");let m=g.getContext("2d");m.drawImage(u,0,0);let f=this.alloc(_*M*4);new Uint8Array(this.cpu.memory.buffer,f,_*M*4).set(m.getImageData(0,0,_,M).data),a={addr:f,w:_,h:M},this.maps.set(r.id,a)}let s=t.userData.source,c=s.length/8,l=t.index.array,d=this.alloc(s.byteLength),p=this.alloc(l.length*4);return new Float32Array(this.cpu.memory.buffer,d,s.length).set(s),new Uint32Array(this.cpu.memory.buffer,p,l.length).set(l),o={v:d,count:c,i:p,revision:t.userData.revision,n:Math.min(l.length,t.drawRange.count),tex:a,map:r?.id,version:0},this.meshes.set(n,o),t.attributes.color.version?this.upload(e):o}render(e,t){if(this.gpu){this.gpu.render(e,t),this.calls=this.gpu.info.render.calls,this.tris=this.gpu.info.render.triangles;return}let r=this.cpu,n=this.canvas.width,o=this.canvas.height;e.updateMatrixWorld(),t.updateMatrixWorld(),this.vp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.vp),this.drawList.length=0,e.traverseVisible(a=>{a.isMesh&&(!a.frustumCulled||this.frustum.intersectsObject(a))&&this.drawList.push(a)}),this.drawList.sort((a,s)=>a.renderOrder-s.renderOrder||a.geometry.boundingSphere.center.distanceToSquared(t.position)-s.geometry.boundingSphere.center.distanceToSquared(t.position)),r.start(n,o,e.fog.color.getHex(),e.fog.far,this.base),this.tris=0,this.calls=this.drawList.length;for(let a of this.drawList){let{v:s,count:c,i:l,n:d,tex:p}=this.upload(a);this.tris+=d/3,this.mx.multiplyMatrices(this.vp,a.matrixWorld),new Float32Array(r.memory.buffer,this.mat,16).set(this.mx.elements),r.draw(this.mat,s,c,l,d,this.tmp,p?.addr||0,p?.w||1,p?.h||1)}(!this.image||!this.image.data.byteLength)&&(this.image=new ImageData(new Uint8ClampedArray(r.memory.buffer,this.base,n*o*4),n,o)),this.ctx.putImageData(this.image,0,0)}};function ar(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}var bt,ts,Nm=i=>new Promise((e,t)=>{let r=new Image;r.onload=()=>e(r),r.onerror=t,r.src="./assets/"+i});function zi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d")}function zr(i,e=!1){let t=null;return i&&(t=new Nr(i),t.colorSpace=Tt,t.wrapS=t.wrapT=Rr,t.anisotropy=4),new nr({map:t,side:Wt,vertexColors:!0,transparent:e,depthWrite:!e,alphaTest:e?.02:0,forceSinglePass:!0})}function Om(i){let e=zi(1024,1024);for(let r=0;r<2;r++)for(let n=0;n<2;n++)e.drawImage(i,n*512,r*512,512,512);let t=e.createLinearGradient(0,0,1024,0);for(let[r,n]of[[0,.4],[.12,.1],[.33,.16],[.42,.3],[.45,.17],[.54,.19],[.59,.32],[.72,.13],[.9,.08],[1,.4]])t.addColorStop(r,"rgba(22,18,36,"+n+")");e.fillStyle=t,e.fillRect(0,0,1024,1024);for(let r=0;r<360;r++)e.fillStyle="rgba(26,22,28,"+bt()*.075+")",e.fillRect(bt()*1024,0,bt()*9+1,1024);for(let r=0;r<3500;r++)e.fillStyle=bt()>.5?"#19162140":"#f4cebd24",e.fillRect(bt()*1024,bt()*1024,bt()*2,bt()*10);return e.fillStyle="#0b10203a",e.fillRect(0,0,1024,1024),e.canvas}function Ii(i,e,t,r=91,n=512,o=128,a="Arial"){let s=zi(n,o);return s.fillStyle=e,s.fillRect(0,0,n,o),s.fillStyle=t,s.textBaseline="middle",s.textAlign="center",s.font="900 italic "+r+"px "+a,s.fillText(i,n/2,o*.535,n*.89),s.canvas}function Bm(i){let e=Wi[i.team],t=e.title.toUpperCase(),r="#"+e.color.toString(16).padStart(6,"0"),n=[2,6,7,9].includes(i.team)?"#10121c":"#ffffff",o=At.id==="yas"?"ETIHAD":At.id==="sepang"?"SEPANG":At.id==="monza"?"ITALIA":"SPIELBERG",a=zi(2048,2048),s=(u,g,_)=>a.drawImage(u,g,_);s(Ii(o,"#181523","#fff4da",87),0,0),s(Ii(At.country.toUpperCase(),"#146693","#ffffff",77),512,0),s(Ii(At.title.toUpperCase(),"#0f5266","#6bffff",76),1024,0),s(Ii("APEX  20","#da071f","#fff",82),1536,0),ha(a,e,"wing",0,128,512,128,i.number),s(Ii(i.number,r,n,122,256,128,"Speed"),512,128),s(Ii("DRS","#00e6b8","#052932",94,256,128),768,128);for(let u=0;u<4;u++)s(Ii(["50","100","150","PIT"][u],"#eeeef6","#171623",94,256),1024+u*256,128);a.fillStyle="#181c2b",a.fillRect(0,256,1024,512);let c=["#eeceab","#1396bb","#26547b","#f44e39","#bbb5d6","#f4af25","#303442","#434979","#976a60","#eeeee2"];for(let u=0;u<22;u++){let g=257+u*23;a.fillStyle="#475376",a.fillRect(0,g+19,1024,4);for(let _=0;_<86;_++){let M=_*12+bt()*3;_%22<2||bt()<.1||(a.fillStyle=c[Math.floor(bt()*c.length)],a.fillRect(M,g+7,10,12),a.fillStyle=bt()>.65?"#ac745b":"#d4af97",a.fillRect(M+2,g+3,6,6),a.fillStyle="#272637",a.fillRect(M+2,g+2,6,3))}}for(let u=0;u<2;u++){let g=1024+512*u;a.fillStyle="#182336",a.fillRect(g,256,512,512);for(let _=258;_<758;_+=25)for(let M=g+1;M<g+506;M+=20)a.fillStyle=bt()<(u?.68:.3)?["#ffd599","#efab71","#fff1c4","#85bedf"][bt()*4|0]:["#3a455e","#303149","#1a2c43","#62647b"][bt()*4|0],a.fillRect(M,_,16,16)}let l=a.createLinearGradient(0,768,0,1024);l.addColorStop(0,"#0c1228"),l.addColorStop(.68,"#322b42"),l.addColorStop(1,"#52617a"),a.fillStyle=l,a.fillRect(0,768,1024,256);for(let u=0;u<8;u++){let g=u*128;a.fillStyle="#dddddf",a.fillRect(g,768,5,256),a.fillStyle="#faebcd",a.fillRect(g+12,788,105,6),a.fillStyle=[r,"#1447cb","#11ab9e","#ff7613"][u%4],a.fillRect(g+8,808,116,15),a.fillStyle="#080a10",a.fillRect(g+23,911,88,90),a.fillStyle="#857e87",a.fillRect(g+30,920,74,14)}let d=a.createLinearGradient(0,768,0,1024);d.addColorStop(0,"#6b2fd5"),d.addColorStop(.52,"#f344d2"),d.addColorStop(1,"#71277b"),a.save(),a.beginPath(),a.rect(1024,768,1024,256),a.clip(),a.fillStyle=d,a.fillRect(1024,768,1024,256),a.strokeStyle="#ffbbff",a.lineWidth=4,a.beginPath();for(let u=0;u<26;u++){let g=1024+u*52;a.moveTo(g,768),a.lineTo(g-160,1024),a.moveTo(g-210,768),a.lineTo(g-50,1024)}a.stroke(),a.restore(),a.clearRect(0,1024,2048,1024),a.strokeStyle="#273449a0",a.beginPath(),a.lineWidth=1.5;for(let u=-512;u<1024;u+=24)a.moveTo(u,1024),a.lineTo(u+512,1536),a.moveTo(u+512,1024),a.lineTo(u,1536);a.stroke();for(let u=0;u<=1024;u+=256)a.fillStyle="#3c3a4b",a.fillRect(u,1024,8,512);for(let u=1024;u<1536;u+=128)a.fillStyle="#272939",a.fillRect(0,u,1024,4);a.clearRect(1024,1024,1024,512);function p(u,g,_){let M=a.createRadialGradient(u,g,0,u,g,252);_.forEach(([m,f])=>M.addColorStop(m,f)),a.fillStyle=M,a.fillRect(u-255,g-255,510,510)}p(1280,1280,[[0,"#080512f7"],[.59,"#0c0714dd"],[.78,"#100a1a99"],[1,"#08061100"]]),p(1792,1280,[[0,"#fff9df"],[.1,"#ffde95be"],[.34,"#ffac3926"],[1,"#ffba7300"]]);for(let u of[!1,!0]){a.save(),u?(a.translate(896,1664),a.scale(.5,.5)):a.translate(256,1792);for(let[g,_]of[[249,"#15131a"],[225,u?"#edeff2":"#eb1723"],[217,"#171720"],[165,"#494753"],[160,"#090a10"],[141,"#262530"],[125,"#18171e"],[48,"#101319"],[29,"#d5a225"],[18,"#121112"]])a.fillStyle=_,a.beginPath(),a.arc(0,0,g,0,Math.PI*2),a.fill();a.font="italic 900 40px Arial",a.textAlign="center",a.fillStyle=u?"#eeeeee":"#fd443a";for(let g=0;g<2;g++){a.save(),a.rotate(-.36);for(let _ of"P ZERO")a.fillText(_,0,-173),a.rotate(.15);a.restore(),a.rotate(Math.PI)}a.restore()}return s(Ii(i.name,"#202534",e.light,99,256,132,"Speed"),512,1536),s(Ii(i.number,r,n,201,256,252,"Speed"),512,1668),s(Ii((e.id===0?"SCUDERIA ":"")+t+"   /   "+i.name,r,n,91,1024),1024,1536),Vo.forEach((u,g)=>ha(a,Wi[u.team],"wing",...pa(g),u.number)),s(Ii("PIT LANE   /   80","#151927","#fff",94,1024),1024,1664),a.canvas}function Gm(){let i=zi(256,128),e=i.createLinearGradient(0,0,0,128);for(let[r,n]of[[0,"#869bc1"],[.38,"#d5e3fc"],[.5,"#c4c2ce"],[.51,"#303444"],[1,"#191b21"]])e.addColorStop(r,n);i.fillStyle=e,i.fillRect(0,0,256,128);for(let r=0;r<256;r+=24)i.fillStyle="#ffffff",i.fillRect(r,25,16,10),i.fillStyle="#f7ebd1",i.fillRect(r+7,56,4,5);let t=new Nr(i.canvas);return t.colorSpace=Tt,t.mapping=Ar,new Uo({metalness:.48,roughness:.26,vertexColors:!0,envMap:t,envMapIntensity:1.05,side:Wt})}async function hh(i,e=!1){ts||(ts=Promise.all(["clean.webp","carbon.webp","track.webp","sky.webp"].map(Nm)).catch(A=>{throw ts=null,A}));let[t,r,n,o]=await ts;bt=ar(286);let a=e?1536:1024,s=Bm(i),c=zi(a,a);c.drawImage(s,0,0,a,a),s.width=s.height=1;let l=zr(c.canvas),d=l.clone();d.transparent=!0,d.depthWrite=!1,d.alphaTest=.02,d.map=l.map;let p=zi(512,512);p.drawImage(r,0,0,512,512);let u=Om(t),g=zi(1024,1024);g.drawImage(u,0,0);let _=g.createLinearGradient(0,0,1024,0);for(let[A,S]of[[0,"#42557c55"],[.21,"#acbfdc46"],[.41,"#9bb4cc51"],[.54,"#a2a3b535"],[.6,"#a7b8d156"],[.91,"#91b3d846"],[1,"#2b446a30"]])_.addColorStop(A,S);g.fillStyle=_,g.fillRect(0,0,1024,1024);for(let A=0;A<4600;A++){let S=bt()*1024,C=bt()*1024;g.fillStyle=bt()<.3?"#d3e0ff1e":"#27365b13",g.fillRect(S,C,4+bt()*29,.8+bt()*3)}let M=zi(512,512),m=zi(512,512);M.drawImage(u,0,0,512,512),m.drawImage(g.canvas,0,0,512,512);let f=zi(1024,512);oc(f,Wi[i.team],i.number);let y=e?Gm():zr();return y.map=new Nr(f.canvas),y.map.colorSpace=Tt,y.map.anisotropy=4,{plain:zr(),skin:y,road:zr(M.canvas),wet:zr(m.canvas),carbon:zr(p.canvas),track:zr(n),decal:l,alpha:d,sky:o,paint:e?y:null}}function Ct(i,e,t,r){return[(i+2)/2048,1-(e+r-2)/2048,(i+t-2)/2048,1-(e+2)/2048]}var it={ads:[0,1,2,3].map(i=>Ct(512*i,0,512,128)),wing:Ct(0,128,512,128),num:Ct(512,128,256,128),drs:Ct(768,128,256,128),dist:[0,1,2,3].map(i=>Ct(1024+256*i,128,256,128)),crowd:Ct(0,256,1024,512),glass:Ct(1024,256,512,512),hotel:Ct(1536,256,512,512),garage:Ct(0,768,1024,256),shell:Ct(1024,768,1024,256),fence:Ct(0,1024,1024,512),shadow:Ct(1024,1024,512,512),glow:Ct(1536,1024,512,512),wheel:Ct(0,1536,512,512),hardWheel:Ct(768,1536,256,256),shield:Ct(512,1536,256,384),team:Ct(1024,1536,1024,128),pit:Ct(1024,1664,1024,128)};function Qs(i){return{data:Float32Array.from(i.data),index:Uint16Array.from(i.idx)}}var $s=Float32Array.from({length:256},(i,e)=>new Me(e<<16).r);function ph(i,e,t,r){let n=Math.max(1,...i.map(u=>u[e].data.length/8)),o=Math.max(3,...i.map(u=>u[e].index.length)),a=new Vt,s=(u,g)=>new _t(u,g).setUsage(cr),c=s(new Float32Array(n*3),3),l=s(new Float32Array(n*3),3),d=s(new Float32Array(n*2),2);a.setAttribute("position",c),a.setAttribute("color",l),a.setAttribute("uv",d),a.setIndex(s(new Uint16Array(o),1)),r&&(a.userData.source=new Float32Array(n*8)),a.boundingSphere=new qt(new O,105);let p=new ut(a,t);return p.renderOrder=t.transparent?2:0,{mesh:p,assign(u){let{data:g,index:_}=u[e],M=g.length/8;if(r)a.userData.source.set(g),a.userData.revision=(a.userData.revision||0)+1;else{for(let f=0;f<M;f++){let y=f*8;c.setXYZ(f,g[y],g[y+1],g[y+2]),l.setXYZ(f,$s[g[y+3]],$s[g[y+4]],$s[g[y+5]]),d.setXY(f,g[y+6],g[y+7])}c.needsUpdate=l.needsUpdate=d.needsUpdate=!0}a.index.array.set(_),a.index.needsUpdate=!0,a.setDrawRange(0,_.length);let m=u.p;a.boundingSphere.center.set(m.x,m.y,m.z)}}}function mh(i,e,t,r){let n=Array.from({length:10},()=>{let a=ph(t,"foliage",e.plain,r),s=ph(t,"fences",e.alpha,r);return i.add(a.mesh,s.mesh),{opaque:a,alpha:s,page:null}}),o=0;return function(s,c,l){let d=Math.max(l.near+115,Math.abs(c)/3.6*3+170);for(let u of n){let g=u.page;if(g){let _=Ji(g.s-s);(_<-160||_>d+96)&&(g.slot=null,u.page=null,u.opaque.mesh.visible=u.alpha.mesh.visible=!1)}}let p=0;for(let u of t){let g=Ji(u.s-s);if(!(g<-160||g>d+96)){if(!u.slot&&g<=d){let _;for(let M=0;M<n.length;M++){let m=n[o];if(o=(o+1)%n.length,!m.page){_=m;break}}if(!_)continue;u.slot=_,_.page=u,_.opaque.assign(u),_.alpha.assign(u)}if(u.slot){let _=g>-75&&g<l.near+48;u.slot.opaque.mesh.visible=_&&u.foliage.index.length>0,u.slot.alpha.mesh.visible=_&&u.fences.index.length>0,_&&p++}}}return p}}var qe=16777215,Hm=[0,0,1,1],Vm=Array.from({length:256},(i,e)=>new Me().setRGB(e/255,0,0,Tt).r);function st(i,e){return Math.min(255,(i>>16)*e|0)<<16|Math.min(255,(i>>8&255)*e|0)<<8|Math.min(255,(i&255)*e|0)}var Bt=(i,e,t,r)=>[i[0]+e,i[1]+t,i[2]+r],lt=class{constructor(){this.data=[],this.idx=[]}v(e,t,r=0,n=0){let o=this.data.length/8;return this.data.push(...e,t>>16,t>>8&255,t&255,r,n),o}quad(e,t,r,n,o,a=Hm){let s=Array.isArray(o),[c,l,d,p]=a,u=this.v(e,s?o[0]:o,c,l);this.v(t,s?o[1]:o,d,l),this.v(r,s?o[2]:o,d,p),this.v(n,s?o[3]:o,c,p),this.idx.push(u,u+1,u+2,u,u+2,u+3)}tri(e,t,r,n){let o=this.v(e,n);this.v(t,n),this.v(r,n),this.idx.push(o,o+1,o+2)}box(e,t,r,n,o,a,s){let c=n*.5,l=a*.5,d=o*.5,p=[e-c,t-d,r+l],u=[e+c,t-d,r+l],g=[e+c,t-d,r-l],_=[e-c,t-d,r-l],M=Bt(p,0,o,0),m=Bt(u,0,o,0),f=Bt(g,0,o,0),y=Bt(_,0,o,0);this.quad(p,u,m,M,st(s,.88)),this.quad(g,_,y,f,st(s,.76)),this.quad(u,g,f,m,st(s,.68)),this.quad(_,p,M,y,st(s,.93)),this.quad(M,m,f,y,st(s,1.16)),this.quad(p,u,g,_,st(s,.45))}rod(e,t,r,n,o=5,a=r){let s=new O(...t).sub(new O(...e)).normalize(),c=new O(Math.abs(s.y)>.96?1:0,Math.abs(s.y)>.96?0:1,0).cross(s).normalize(),l=s.clone().cross(c),d,p;for(let u=0;u<=o;u++){let g=u/o*6.2831853,_=c.clone().multiplyScalar(Math.cos(g)).addScaledVector(l,Math.sin(g)),M=Bt(e,_.x*r,_.y*r,_.z*r),m=Bt(t,_.x*a,_.y*a,_.z*a);u&&this.quad(d,M,m,p,st(n,.89+.28*_.y-.16*_.x)),d=M,p=m}}mesh(e){if(!this.data.length)return null;let t=this.data.length/8,r=new Float32Array(t*3),n=new Float32Array(t*3),o=new Float32Array(t*2);for(let s=0;s<t;s++){let c=s*8;for(let l=0;l<3;l++)r[s*3+l]=this.data[c+l],n[s*3+l]=Vm[this.data[c+l+3]];o[s*2]=this.data[c+6],o[s*2+1]=this.data[c+7]}let a=new Vt;return a.setAttribute("position",new _t(r,3)),a.setAttribute("color",new _t(n,3)),a.setAttribute("uv",new _t(o,2)),a.setIndex(this.idx),a.computeBoundingSphere(),a.userData.source=Float32Array.from(this.data),new ut(a,e)}};function kr(i,e){let t=new Zt;for(let r in e){let n=i[r],o=e[r].mesh(n);o&&(o.renderOrder=n.transparent?2:0,t.add(o))}return t}function gh(i,e,t){let r=i.geometry,n=new Ir(r,e,t);return n.instanceMatrix.setUsage(cr),n.frustumCulled=!1,n}var On=Math.PI,Gn=4473431,is=12300986,rs=1645618,Mt,Wr,Bn=16774100,$=(i,e,t,r=0)=>[i.x-e*i.fz+r*i.fx,i.y+t-e*(i.bank||0),i.z+e*i.fx+r*i.fz],yt=(i,e,t,r,n,o,a,s)=>i.quad($(e,r,o),$(e,n,o),$(t,n,o),$(t,r,o),a,s);function ui(i,e,t,r,n,o,a,s,c=0){i.quad($(e,t-r/2,n,c),$(e,t+r/2,n,c),$(e,t+r/2,n+o,c),$(e,t-r/2,n+o,c),a,s)}function ni(i,e,t,r,n,o,a,s){r>0&&([e,t]=[t,e]),i.quad($(e,r,n),$(t,r,n),$(t,r,n+o),$(e,r,n+o),a,s)}function zm(){let i=new Map,e=40;function t(r,n){let o=Math.floor(r.x/e)*1e3+Math.floor(r.z/e);i.has(o)||i.set(o,[]),i.get(o).push({x:r.x,z:r.z,r:n})}for(let r=0;r<Xt;r+=2)t(Pe(r),12.25),(r>fr-23||r<224)&&t(Pe(r,15.5),6.3);return([r,n,o],a=0)=>{let s=a+13;for(let c=Math.floor((r-s)/e);c<=Math.floor((r+s)/e);c++)for(let l=Math.floor((o-s)/e);l<=Math.floor((o+s)/e);l++){let d=i.get(c*1e3+l);if(d){for(let p of d)if((p.x-r)**2+(p.z-o)**2<(p.r+a)**2)return!1}}return!0}}function el(i,e,t,r,n){let o=$(e,t,-1),a=$(e,t,r);i.rod(o,a,.21,5259317,4,.13);let s=n?[2113598,2773320,3498327]:[2706486,4420168,6656082],c=r*(n?.24:.35);if(n)for(let l=0;l<3;l++)i.rod($(e,t,r*(.22+l*.21)),$(e,t,r*(.66+l*.22)),c*(1-.18*l),s[l],6,.065);else{i.rod($(e,t,r*.36),$(e,t,r*.75),c*.39,s[0],6,c),i.rod($(e,t,r*.75),a,c,s[1],6,c*.53),i.rod(a,$(e,t,r*1.1),c*.53,s[2],6,.02);for(let l of[-1,1]){let d=$(e,t+c*l*.64,r*.73);i.rod($(e,t,r*.45),d,c*.39,s[0],5,c*.59),i.rod(d,$(e,t+c*l*.59,r*(.89+.08*l)),c*.59,s[1],5,c*.09)}}}function _h(i,e,t,r){let n=$(e,t,-1),o=$(e,t+1,r);i.rod(n,o,.225,6897972,5,.145);for(let a=0;a<11;a++){let s=2.4+Mt()*1.85,c=a*On*2/11,l=Math.sin(c),d=Math.cos(c),p=.55,u=Bt(o,l*s,Mt()*2.7-1.8,d*s),g=Bt(o,l*s*.51-p*d,1.2+Mt()*.45,d*s*.51+p*l),_=Bt(g,p*d*2,-.17,-p*l*2),M=Bt(g,p*d,.19,-p*l),m=[1523520,3498314,2110777,4285002,2242355][a%5];i.tri(o,g,M,m),i.tri(M,g,u,st(m,.84)),i.tri(o,M,_,st(m,1.2)),i.tri(_,M,u,m)}}function tl(i,e,t,r){let n=Math.sign(r);i.rod($(t,r,0),$(t,r,16),.142,6710138,5,.084),i.rod($(t,r,15),$(t,r-n*1.33,16),.092,Gn,4),ui(i,t,r-1*n,3.9,15.84,1.48,rs);for(let o=0;o<2;o++)ui(i,t,r-n,3.76,16+o*.61,.49,Bn,void 0,-.04);ui(e,t,r-n,9.9,12.4,8.6,qe,it.glow,-.17)}function xh(i,e,t,r,n,o){for(let a=0;a<n;a++){let s=Pe(t+a*20),c=Pe(t+(a+1)*20),l=Math.sign(r),d=r+l*13,p=$(Pe(t+a*20+10),r+6*l,0),u=0;for(let y of[s,c])for(let A of[r-4*l,d+3*l]){let S=$(y,A,0);u=Math.max(u,Math.hypot(p[0]-S[0],p[2]-S[2]))}if(!o(p,u+.35))continue;i.quad($(s,r,-.8),$(c,r,-.8),$(c,r,3),$(s,r,3),6775419),e.quad($(s,r,3),$(c,r,3),$(c,d,12),$(s,d,12),qe,it.crowd),i.quad($(s,d,0),$(c,d,0),$(c,d,14),$(s,d,14),Gn),i.rod($(s,r,2),$(s,d,12.3),.19,is,4),i.rod($(s,r,0),$(s,r,15.7),.13,15328219,5);let g=$(s,r-l*4,16),_=$(c,r-l*4,16),M=$(s,d+3*l,14),m=$(c,d+3*l,14),f=$(Pe(t+(a+.5)*20),r+5*l,22+Mt()*2);i.tri(g,_,f,16768955),i.tri(g,M,f,15710111),i.tri(_,m,f,16770249),i.tri(M,m,f,11831441),i.rod(g,_,.18,Bn,5),i.rod($(s,r,12),g,.11,15721188,5),i.rod($(s,r,12),f,.09,16446435,5),ni(e,s,c,r,1,1.95,qe,it.ads[a%3]),i.rod($(s,r,3.1),$(c,r,3.1),.074,Bn,4)}}function il(i,e,t,r,n,o,a){for(let p=0;p<6&&!a($(t,r,0),o*.51);p++)r+=24*Math.sign(r);if(!a($(t,r,0),o*.51))return;let[s,c,l]=$(t,r,-12),d=o/2;for(let p=0;p<3;p++){let u=d*(1-.16*p),g=n*(p===2?.17:.42),_=c+g,M=6;for(let m=0;m<M;m++){let f=m*2*On/M,y=(m+1)*2*On/M,A=[s+Math.cos(f)*u,c,l+Math.sin(f)*u],S=[s+Math.cos(y)*u,c,l+Math.sin(y)*u];e.quad(A,S,Bt(S,0,g,0),Bt(A,0,g,0),st(qe,.73+.17*Math.cos(f)),it.glass),i.quad(Bt(A,0,g,0),Bt(S,0,g,0),Bt(S,0,g+.52,0),Bt(A,0,g+.52,0),p===2?Bn:9863048)}i.box(s,_,l,u*1.39,.53,u*1.39,3289674),c=_+.52}i.rod([s,c,l],[s,c+n*.12,l],.19,Gn,4),i.box(s,c+n*.12,l,.6,.7,.6,16733542)}function km(i,e,t,r){let n=Pe(t);for(let o of[-11.05,11.05])i.rod($(n,o,0),$(n,o,8),.31,Gn,5),i.rod($(n,o,4.5),$(n,o*.64,7),.18,is,4);ui(i,n,0,21.8,5.95,2.54,rs),ui(e,n,0,10.56,6.05,2.305,qe,r,-.05);for(let o of[-8,8])ui(e,n,o,5.1,6.61,1.35,qe,it.ads[0],-.05);if(i.rod($(n,-10.9,5.98),$(n,10.9,5.98),.077,Wr,4),t===6){ui(i,n,0,4.6,4.45,1.49,1446942,void 0,-.09);for(let o=0;o<5;o++)for(let a=0;a<2;a++)ui(i,n,(o-2)*.83,.49,4.62+a*.606,.475,5573401,void 0,-.11)}}function Wm(i,e,t){let r=Pe(t),n=Pe(t+20);ni(e,r,n,20.5,0,4.6,qe,it.garage),ni(e,r,n,21.24,4.6,7.5,qe,it.hotel);for(let o=0;o<3;o++){let a=4.6+3.65*o;ni(i,r,n,19.5,a,.5,is),ni(i,r,n,19.48,a,.075,Bn),yt(i,r,n,19.5,34,a,6578805)}i.rod($(r,20.1,0),$(r,20.1,12),.18,is,4),ni(e,r,n,19.4,12,2,qe,t>Xt-80&&t<Xt-26?it.team:it.ads[0]),i.rod($(r,19.39,14),$(n,19.39,14),.082,Wr,4)}function Xm(i,e,t){let r;for(let n of[62,88,112,142,176,-96,-130,-165]){let o=Pe(4395,n);if(t([o.x,0,o.z],74)){r=o;break}}if(r){for(let n=0;n<26;n++){let o=n/26*2*On,a=(n+1)/26*2*On,s=(d,p,u)=>[r.x+Math.cos(d)*(38+p),u,r.z+Math.sin(d)*(65+p)],c=s(o,0,0),l=s(a,0,0);e.quad(c,l,s(a,0,22),s(o,0,22),qe,it.hotel);for(let d=0;d<5;d++)i.rod(s(o,1,4*d+4),s(a,1,4*d+4),.31,14334122,4);for(let d=0;d<4;d++){let p=(u,g)=>s(u,3+5*Math.sin(g*On*.25),16+12*g*.25+3*Math.cos(3*u)+2*Math.cos(7*u));e.quad(p(o,d),p(a,d),p(a,d+1),p(o,d+1),qe,it.shell)}}for(let n=0;n<12;n++){let o=Pe(4284+n*2.2),a=Pe(4284+(n+1)*2.2);yt(i,o,a,-23,32,10,3682378),(!n||n===11)&&ui(e,o,0,62,10,7,qe,it.shell),n%3===0&&i.rod($(o,-20,9.88),$(o,26,9.88),.09,16095231,4)}}}function qm(i,e,t){let r=0,n=$(e,t,1,-7),o=$(e,t,1,9);for(let a of[-1,1]){let s=$(e,t+a*2.6,1.76,-7),c=$(e,t+a*2.5,1.7,5);i.quad(s,c,$(e,t+a*2.3,-.1,5),$(e,t+a*2.4,-.1,-7),16047308),i.tri(c,o,Bt(o,0,1.1,0),16242099),i.quad($(e,t+a*2,1.7,-5),$(e,t+a*2,1.7,4),$(e,t+a*1.4,3.6,1),$(e,t+a*1.4,3.6,-3),3486283),i.rod($(e,t+a*1.4,3.7,-4),$(e,t+a*1.4,3.7,2),.24,qe)}i.rod($(e,t,1),$(e,t,9),.078,Bn,4),i.tri($(e,t,8),$(e,t,5),$(e,t,6,-3),16764567)}function vh(i,e=13571109,t=null){Mt=ar(fa);let r=t!==null,n=t===!1,o=new lt,a={x:0,y:0,z:0,fx:0,fz:-1};n&&(At.id==="yas"||At.id==="sepang"?_h(o,a,0,10):el(o,a,0,10,At.id==="spielberg"));let s=n?o.mesh(i.plain):null;Mt=ar(fa);let c=zm(),l=At.id==="yas",d=At.id==="sepang",p=At.id==="spielberg",u=!l&&!d;Wr=l?1154990:d?1281657:p?482981:1474886;let g=l?9796979:d?4752203:p?6328922:5338961,_=l?[1165,1265,1365,2443,2543,3445,3545,3645,3745]:d?[295,1100,2340,3790,4290,4390,4510,4610,4710,4810]:p?[265,1100,1200,1900,2e3,3500,3800]:[490,590,1690,1790,2300,3690,4900,5e3,5100],M=l?[6,421,1190,1515,2220,2700,3350,3840,4700]:[6,...At.zones.map(P=>P[0]-56),...ps.filter((P,U)=>U%4===0).map(P=>P-81)],m=ps.filter(P=>{for(let U=-56;U<=56;U+=8)if(Math.abs(Pe(P+U).k)>.009)return!0;return!1}),f=new Zt,y=[],A=96;for(let P=0;P<Xt;P+=A){let Z=function(F,ee){F>=P&&F<U&&ee()},U=Math.min(P+A,Xt);if(Xt-P<5)break;Xt-U<5&&(U=Xt);let E=new lt,h=new lt,T=new lt,D=new lt,G=new lt,z=new lt,X=new lt,q=[];Mt=ar(fa+P*13);for(let F=P;F<U;F+=4){let ee=Math.min(U,F+4),te=Pe(F),ge=Pe(ee),De=.89+.105*Math.cos(F*Math.PI/24),we=st(16777215,De);yt(E,te,ge,-ua,ua,0,we,[0,F/17.2,1,ee/17.2]);for(let j of[-1,1]){let W=j,se=W>0&&(F>fr-22||F<222),xe=se?Math.min(da(bo(ee)),da(F)):0,pe=Math.abs(te.k)>.003,ze=W*ua,xt=ze+W*.98,w=W*10.9,tt=W*11.14;if(yt(h,te,ge,ze-.17*W,ze,.02,qe),!se&&F%12===0&&yt(z,te,Pe(F+.92),ze-W*.42,ze-W*.24,.022,16247988),pe&&(yt(z,te,ge,ze,xt,.017,F%8===0?14228267:16183275),ni(z,te,ge,xt,.018,.035,6307923)),yt(h,te,ge,ze,xt,0,pe?F%8===0?14623285:16773094:Wr),yt(h,te,ge,xt,w,0,pe?st(Wr,1.24):st(Wr,.8)),se&&(yt(G,te,ge,w,21,-.007,10525864,[0,F/11,1,ee/11]),xe<1&&yt(G,te,ge,xt,15,.013,10854574,[0,F/7,1,ee/7]),yt(h,te,ge,12.6,12.73,.02,qe),yt(h,te,ge,16.02,16.13,.02,16768326)),(!se||xe>.99)&&(ni(h,te,ge,w,-.42,1.51,13288639),yt(h,te,ge,w,tt,1.09,14999515),ni(h,te,ge,w-W*.026,.048,.182,Wr)),(!se||xe>.99)&&F%16===0&&F+16<=U&&(!se||da(bo(F+16))>.99)){let Ne=Pe(F+16),Le=ec(F)?2:Math.floor(F/160)%4;Math.abs(te.k)<.015&&ni(T,te,Ne,w-W*.11,.27,.76,qe,it.ads[Le]),!se&&Math.abs(te.k)<.009&&ni(X,te,Ne,tt,1.04,2.48,qe,it.fence)}if(!se){let Ne=Le=>W*Dt(.82/Math.max(.001,Le.k*W),12.2,31);h.quad($(te,tt,-.24),$(te,Ne(te),-.26),$(ge,Ne(ge),-.26),$(ge,tt,-.24),pe&&l?4951191:g)}se&&(ni(h,te,ge,20.6,-.4,1.1,5924472),yt(h,te,ge,20.6,21,.73,12959684),F<222&&F>95&&ni(h,te,ge,20.6,.71,1.35,1533572))}}for(let F=P;F<U;F+=48){let ee=Pe(F),te=F>Xt-245||F<224,ge=te||_.some(De=>F>=De-21&&F<De+102);if((!te||F%96===0)&&tl(h,D,ee,-13.28),te&&F%96===0&&tl(h,D,Pe(F+25),20.5),!te&&F%96===0&&tl(h,D,Pe(F+23),13.24),!te&&!ge){l&&F>320&&F<4200&&F%96===0&&il(h,T,ee,-115-Mt()*35,26+Mt()*34,16+Mt()*15,c);for(let De=0;De<4;De++){let we=Pe(F+De*12),j=De%2?1:-1,W=j*(19+Mt()*7),se=7+6*Mt();c($(we,W,0),5.4)&&(u||!l||F<4130||F>4490)&&(n?q.push(new Ye().makeScale(.98,se/10,.98).setPosition(...$(we,W,0))):u?el(z,we,W,se,p):_h(z,we,W,se));let xe=j*(35+Mt()*5),pe=$(we,xe,-.25);c(pe,7)&&(u||d?el(h,we,xe,se*1.17,p):h.box(...pe,11,1.85+Mt()*3,6,3556164))}}if(l)F>=3770&&F<4090&&c($(ee,-27,0),10)&&qm(h,ee,-27),(F>500&&F<1100||F>1650&&F<2250||F>2730&&F<3400||F>3820&&F<4080)&&F%96===0&&il(h,T,ee,72+Mt()*72,18+Mt()*42,14+Mt()*15,c);else if((p||d)&&F%96===0)for(let De of[-1,1]){let we=De*(170+46*Mt()),j=$(ee,we,-ee.y-11);if(c(j,103)){let W=18+Mt()*(p?56:17),se=$(ee,we+4,W*.68);h.rod(j,se,99,p?5399936:4153426,9,50),h.rod(se,$(ee,we+9,W),50,p?6782348:5533267,9,9)}}}for(let F of M)Z(F,()=>km(h,T,F,it.ads[F===6?1:F%3]));for(let[F,ee]of Ql)Z(F,()=>{let te=Pe(F);yt(h,te,Pe(F+.46),-8.55,8.55,.017,3792830);for(let ge of[-1,1])ui(T,te,10.51*ge,1.63,1.11,1.18,qe,it.drs),h.rod($(te,ge*10.51,0),$(te,ge*10.51,1.2),.065,Gn)});for(let F of m)for(let ee=0;ee<3;ee++){let te=F-50*(ee+1);Z(te,()=>{let ge=Pe(F+13).k<0?10.55:-10.55,De=Pe(te);ui(T,De,ge,1.6,1.16,.92,qe,it.dist[ee]),h.rod($(De,ge,0),$(De,ge,1.1),.054,rs)})}for(let F=Xt-194;F<Xt+129;F+=20)Z(bo(F),()=>Wm(h,T,F));for(let F of[Xt-227,Xt-127,Xt-27,73,..._])Z(bo(F),()=>xh(h,T,F,-21,5,c));Z(161,()=>xh(h,T,173,-21,3,c)),Z(0,()=>{for(let F=0;F<2;F++)for(let ee=0;ee<34;ee++)yt(h,Pe(.4*F),Pe(.4*(F+1)),ee*.5-8.5,ee*.5-8,.023,(ee+F)%2?qe:1645349);if(l)for(let F=0;F<7;F++)il(h,T,Pe(238+F*10),65+Mt()*77,27+Mt()*51,14+Mt()*12,c)}),Z(fr,()=>{ui(T,Pe(fr),9.7,1.8,1.5,.95,qe,it.dist[3]),ui(T,Pe(fr+58),15.9,8.4,4.85,1.32,qe,it.pit);for(let F of[11.15,20.05])h.rod($(Pe(fr+58),F,0),$(Pe(fr+58),F,6),.13,rs,5)}),Z(Vi,()=>{yt(h,Pe(Vi-4),Pe(Vi+4),15.4,18.94,.045,st(e,.8)),yt(h,Pe(Vi+2.8),Pe(Vi+2.94),15.33,18.98,.049,16766756),ni(T,Pe(Vi-7),Pe(Vi+7),19.91,3.34,1.98,qe,it.team)}),l&&Z(4350,()=>Xm(h,T,c));for(let F=0;F<20;F++){let ee=Xt-6-8*F,te=(F%2?1:-1)*2.65;Z(ee,()=>{let ge=Pe(ee+2.95),De=Pe(ee+3.075);yt(h,ge,De,te-1.39,te+1.39,.026,qe);for(let we of[-1,1])yt(h,Pe(ee-1.7),De,te+1.28*we,te+1.39*we,.022,16381415);yt(h,Pe(ee+1.64),Pe(ee+1.75),te-1.29,te+1.29,.024,16240710)})}let H=kr(i,{plain:h,road:E,decal:T,track:G,alpha:D}),ne=r?new Zt:kr(i,{plain:z,alpha:X});if(q.length){let F=new Ir(s.geometry,i.plain,q.length);q.forEach((ee,te)=>F.setMatrixAt(te,ee)),F.computeBoundingSphere(),ne.add(F)}f.add(H,ne),y.push({base:H,near:ne,s:(P+U)/2,p:Pe((P+U)/2),foliage:r?Qs(z):null,fences:r?Qs(X):null,slot:null})}let S=new lt;for(let P=-1260;P<1800;P+=180)for(let U=-1980;U<1440;U+=180)S.quad([P,-1,U],[P+180,-1,U],[P+180,-1,U+180],[P,-1,U+180],l&&U>=360&&P<140?2128010:g);let C=S.mesh(i.plain);C.renderOrder=.8,f.add(C);let R=r?mh(f,i,y,t):null;return f.updateMatrixWorld(!0),f.traverse(P=>{P.matrixAutoUpdate=!1,P.matrixWorldAutoUpdate=!1}),{world:f,chunks:y,show(P,U,E,h=0,T={near:200}){R&&(this.active=R(P,h,T));for(let D of y){let G=Ji(D.s-P),z=(U.x-D.p.x)**2+(U.z-D.p.z)**2;D.base.visible=G>-82&&G<E+58||z<(E*.77)**2,D.near.visible=G>-75&&G<T.near+48}}}}function Sh(i,e=15142934){let t=new Zt,r=[];for(let o of[-1,1])for(let a of[-1.77,1.67]){let s=new lt;s.box(0,.566,0,.36,.54,.396,15142934),s.box(0,.985,0,.318,.334,.339,st(e,1.21)),s.box(-.137*o,.993,0,.068,.128,.354,2168615);for(let l of[-1,1])s.rod([0,.56,.14*l],[-.33*o,.26,.14*l],.11,st(e,.77)),s.rod([-.33*o,.26,.14*l],[.1*o,.09,.14*l],.099,st(e,.77)),s.rod([0,.75,.22*l],[-.37*o,.47,.17*l],.088,e),s.box(-.417*o,.452,.163*l,.18,.105,.127,1250078);s.rod([-.36*o,.425,0],[-.6*o,.425,0],.085,Gn);let c=s.mesh(i.plain);t.add(c),r.push({x:o,z:a,obj:c})}let n=Pe(Vi,16.9);return t.position.set(n.x,n.y+.05,n.z),t.rotation.y=n.yaw,{team:t,update(o){t.visible=Math.abs(Ji(o.p.s-Vi))<68&&!!o.box;for(let{x:a,z:s,obj:c}of r){let l=o.pit==="stop"?Math.min(1,(2.2-o.stop)*4,o.stop*4):0;c.position.set(a*(2.45-.77*l),.035*l*Math.sin(o.time*18),s)}}}}var Fi=Math.PI,zt=1644320,di=3683907;function Ym(i,e){let t=(r,n)=>Math.min(255,r+(n-r)*e)|0;return t(i>>16,239)<<16|t(i>>8&255,245)<<8|t(i&255,255)}function jm(i,e,t){let r=e==="nose"?e:e+(t?"R":""),[n,o,a,s]=ln[r],c=i.data;for(let l=c.length-32;l<c.length;l+=8){let d=c[l],p=c[l+1],u=c[l+2],g=e==="nose"?.5+d/.59:e==="cover"?u/2.2:(u+.836)/2.436,_=e==="nose"?(u+2.89)/1.94:e==="cover"?(p-.18)/.865:(p-.136)/.487;c[l+6]=n+(a-n)*Math.min(1,Math.max(0,g)),c[l+7]=o+(s-o)*Math.min(1,Math.max(0,_))}}function Xr(i,e,t,r,n=.7,o=!1,a=""){let s,c;for(let[l,d,p,u,g=0,_=t]of e){let M=[],m=[];for(let f=0;f<=r;f++){let y=f/r*Fi*2,A=Math.sin(y),S=Math.cos(y),C=Math.sign(A)*Math.abs(A)**n,R=Math.sign(S)*Math.abs(S)**n;M.push([g+C*u,(d+p)*.5+R*(p-d)*.5,l]);let P=.61+.38*S-.22*A+.41*Math.pow(Math.max(0,S*.78-A*.625),12)+.32*Math.pow(Math.max(0,S*.82+A*.572),24),U=st(_,P);if(o){let E=.29*Math.pow(Math.max(0,S*.825-A*.565),18)+.49*Math.pow(Math.max(0,S*.54+A*.842),26)+.11*Math.max(0,S);U=Ym(U,E)}if(m.push(U),s&&f){if(o){let T=i.data.length/8;i.glints||(i.glints=[]);for(let D=0;D<4;D++){let G=y-(D<2?Fi*2/r:0);i.glints.push(T+D,Math.sin(G),Math.cos(G))}}let E=o&&a&&(a!=="nose"||l<=-.62),h=[c[f-1],m[f-1],m[f],c[f]];if(i.quad(s[f-1],M[f-1],M[f],s[f],h),E){jm(i,a,a==="pod"?g>0:f<=r/2);for(let T=0;T<4;T++){let D=i.data.length-32+T*8+3,G=Math.min(255,Math.round(166+86*Math.cos(y-(T<2?2*Fi/r:0))-22*A));i.data[D]=i.data[D+1]=i.data[D+2]=G}}}}s=M,c=m}}function Km(i,e){let t=i.geometry.attributes.color,r=t.array.slice();i.geometry.userData.glints=e,t.setUsage(cr);let n=1/0;return o=>{if(Math.abs(n-o)<.021)return;n=o;let a=.68*Math.cos(o+.48),s=Math.sqrt(1-a*a);for(let c=0;c<e.length;c+=3){let l=e[c],d=e[c+1],p=e[c+2],u=Math.max(0,d*a+p*s),g=.42*u**36+.095*u**7,_=3*l;t.setXYZ(l,r[_]+(1-r[_])*g,r[_+1]+(.88-r[_+1])*g,r[_+2]+(.78-r[_+2])*g)}t.needsUpdate=!0}}function Zm(i,e,t,r,n,o,a,s,c){let l=t*(n?.924:.902),d=n?.33:.43,p=.382,u=p+.012,g=o?c?36:22:s?c?20:14:c?10:8,_=o?[[-.5,.3],[-.495,.338],[-.456,.368],[-.36,.38],[-.13,.383],[.18,.382],[.38,.38],[.46,.365],[.5,.33],[.5,.22],[.51,0]]:[[-.5,.35],[-.38,.38],[.38,.38],[.5,.34],[.5,0]];for(let M=0;M<=g;M++){let m=M*2*Fi/g,f=m-Fi*2/g,y=([S,C],R)=>[l+t*S*d,u+C*Math.cos(R),r+C*Math.sin(R)],A=S=>o?.9+.05*Math.sin(S*7):.55+.4*Math.cos(S)+.23*Math.sin(S)+.85*Math.pow(Math.max(0,Math.cos(S-.74)),7);if(M){for(let S=1;S<_.length-(o?0:1);S++){let C=st(3157301,A(f)*(S===3?1.1:1)),R=st(3157301,A(m)*(S===3?1.1:1));i.quad(y(_[S-1],f),y(_[S],f),y(_[S],m),y(_[S-1],m),[C,C,R,R])}if(o||(i.tri([l+t*d*.5,u,r],y([.5,.34],m),y([.5,.34],f),1512733),i.tri([l-t*d*.5,u,r],y([-.5,.35],m),y([-.5,.35],f),1512733)),o){for(let S of[-1,1]){let C=S*.475;i.stripes||(i.stripes=[]),i.stripes.push(i.data.length/8),i.quad(y([C,.359],f),y([C-S*.025,.37],f),y([C-S*.025,.37],m),y([C,.359],m),st(a,.82))}i.tri([l-t*d*.49,u,r],y([-.495,.338],m),y([-.495,.338],f),zt)}}}if(o){let M=l+t*d*.515;e.quad([M,u-p,r+t*p],[M,u-p,r-t*p],[M,u+p,r-t*p],[M,u+p,r+t*p],qe,it.wheel)}}function Hn(i,e,t=0,r="Soft",n=Wi[0].drivers[0]){let o=Wi[n.team],a=dr[n.team],s=t!==0&&e===16711680,c=s?255:o.trim,l=s?65280:a[6],d=s?65535:a[7],p=t===0,u=t<=1,g=t===.5,_=new lt,M=new lt,m=new lt,f=p?new lt:_,y=[],A=[],S=[],C=st(e,.62),R=st(e,1.14),P=r==="Soft"?16064561:15658734;f.box(0,.134,.24,1.775,.084,3.83,3354941),_.box(0,.187,1.98,1.23,.12,.87,921110);for(let h=-3;h<=3;h++)_.box(h*.171,.16,2.29,.019,.205,.38,di);if(Xr(_,[[-2.88,.15,.16,.08],[-2.78,.142,.249,.135],[-2.5,.21,.32,.158],[-1.88,.302,.493,.194],[-1.19,.249,.595,.237],[-.62,.18,.637,.288],[.14,.13,.66,.36],[.94,.15,.53,.324],[1.86,.2,.35,.178],[2.1,.2,.21,.13]],e,p?24:g?16:7,.72,p,"nose"),Xr(_,[[.016,.38,.75,.165],[.21,.36,.956,.248],[.47,.32,.91,.285],[.85,.28,.765,.27],[1.4,.2,.57,.2],[1.89,.21,.445,.176],[2.1,.19,.37,.16]],l,p?24:g?16:7,.87,p,"cover"),_.quad([0,.43,.48],[0,.52,1.64],[0,.63,1.64],[0,.93,.42],R),_.box(0,.943,.235,.217,.12,.19,l),_.box(0,1.023,.235,.34,.034,.076,zt),_.box(0,1.052,.233,.131,.029,.065,n===o.drivers[1]||n.number===o.drivers[1].number?16772406:di),p){_.quad([-.158,.699,1.11],[.158,.699,1.11],[.153,.918,.519],[-.153,.918,.519],qe,ln.cowl);for(let h=-1;h<2;h++){let T=h*.028;_.quad([T-.014,.7,1.11],[T+.014,.7,1.11],[T+.014,.54,1.55],[T-.014,.54,1.55],(o.id?[c,qe,c]:[2143365,qe,16722471])[h+1])}_.box(0,.964,.128,.148,.061,.04,zt),Xr(_,[[-.828,.58,.61,.045],[-.566,.57,.668,.24],[-.28,.52,.65,.264],[.17,.57,.65,.21]],zt,12),Xr(_,[[-.594,.71,.75,.043],[-.54,.62,.813,.112],[-.413,.6,.864,.155],[-.348,.615,.875,.167],[-.23,.624,.841,.129],[-.184,.645,.8,.032]],c,14,1),Xr(_,[[-.601,.709,.766,.068],[-.53,.705,.794,.141],[-.4,.696,.793,.16],[-.32,.69,.76,.16]],3420235,12),_.rod([0,.55,-.938],[0,.728,-.898],.022,zt,7),_.rod([0,.695,-.899],[0,.855,-.75],.025,zt,7);for(let h=0;h<14;h++){let T=h*Fi/14,D=(h+1)*Fi/14;_.rod([.313*Math.cos(T),.838,-.407-.35*Math.sin(T)],[.313*Math.cos(D),.838,-.407-.35*Math.sin(D)],.026,di,7)}M.quad([-.136,.345,-2.434],[.136,.345,-2.434],[.136,.47,-2.02],[-.136,.47,-2.02],qe,it.num)}for(let h of[-1,1]){if(Xr(_,[[-.755,.34,.46,.215,h*.535,C],[-.62,.286,.574,.291,h*.53],[-.22,.23,.604,.322,h*.543],[.31,.18,.56,.31,h*.534],[.79,.174,.43,.284,h*.505],[1.34,.16,.32,.16,h*.431],[1.73,.153,.189,.095,h*.316]],e,p?20:g?12:6,.62,p,"pod"),_.box(h*.89,.19,.169,.027,.082,2.4,C),_.box(h*.534,.42,-.76,.406,.104,.024,zt),_.box(h*.45,.53,1.952,.043,.47,.1,zt),p){let D=o.id===10&&h>0?qe:c;_.quad([h*.78,.54,.287],[h*.81,.512,.287],[h*.649,.345,1.1],[h*.604,.391,1.1],D);let G=h*.48-.119,z=h*.48+.119;_.quad([G,.395,1.009],[z,.395,1.009],[z,.522,.491],[G,.522,.491],qe,ln.shoulder),_.rod([h*.313,.833,-.409],[h*.257,.758,.152],.025,di,6),_.rod([h*.257,.758,.15],[h*.18,.589,.267],.032,zt),_.rod([h*.234,.56,-.969],[h*.77,.648,-.924],.014,zt),_.box(h*.752,.665,-.932,.169,.075,.105,e),_.box(h*.752,.666,-.875,.145,.049,.006,9603756);for(let X=0;X<6;X++)_.rod([h*.39,.599-X*.009,.016+X*.074],[h*.689,.582-X*.013,.106+X*.073],.011,zt,4);_.rod([h*.868,.203,-.63],[h*.88,.225,.687],.012,c,4),_.rod([h*.364,.578,.18],[h*.294,.45,1.02],.013,c,4),_.rod([h*.609,.999,2.48],[h*.609,.967,2.04],.011,c,4),_.rod([h*.85,.16,-1.27],[h*.97,.35,-1.3],.024,zt)}for(let D of[-1.772,1.67]){let G=S.length;p&&(S.push([h*(D<0?.924:.902),.394,D]),y.push(new lt),A.push(new lt)),Zm(p?y[G]:_,p?A[G]:m,h,D,D<0,p,P,g,!!i.paint);for(let z of u?[.227,.45]:[.29])for(let X of[-.43,.43])_.rod([h*.145,z+.037,D+X],[h*.86,z,D],.024,di,p?6:3);_.rod([h*.144,.55,D],[h*.87,.196,D],.023,di,p?6:3)}p||(_.quad([h*.794,.493,.21],[h*.828,.448,.21],[h*.592,.311,1.21],[h*.556,.346,1.21],c),_.quad([h*.62,.572,.23],[h*.757,.56,.23],[h*.59,.341,1.2],[h*.502,.353,1.2],l));let T=D=>h<0?D:[D[2],D[1],D[0],D[3]];for(let D=0;D<(u?4:1);D++){let G=-2.872+D*.119,z=.086+D*.04;_.quad([h*.092,z,G],[h*1.092,z+.014,G+.137],[h*1.092,z+.057,G+.275],[h*.092,z+.034,G+.135],D===0||D===3?e:di)}_.quad([h*1.089,.071,-2.8],[h*1.095,.073,-2.147],[h*1.088,.393,-2.203],[h*1.089,.267,-2.661],p?qe:e,p?T(ln.front):void 0),_.box(h*.171,.553,2.128,.036,.65,.135,2368300),_.quad([h*.598,.465,2.045],[h*.606,.62,2.472],[h*.603,1.004,2.485],[h*.596,.959,2.036],p?qe:e,p?T(ln.end):void 0),_.box(h*.585,.774,2.457,.034,.192,.024,16721964)}if(_.box(0,.713,2.234,1.205,.065,.425,di),_.box(0,.62,2.256,1.139,.049,.284,zt),_.box(0,.448,2.24,.178,.172,.32,1512733),_.box(0,.438,2.407,.119,.082,.025,460815),_.box(0,.268,2.437,.083,.097,.029,15667742),p){for(let h=-2;h<=2;h++)_.box(h*.016,.268,2.455,.007,.091,.006,16740449);_.box(0,.609,2.16,.048,.645,.084,3025206),_.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,14,.078),_.rod([0,.453,2.449],[0,.453,2.461],.068,591888,14);for(let h=0;h<12;h++){let T=h*Fi/6,D=(h+1)*Fi/6;_.tri([0,.453,2.461],[.069*Math.cos(T),.453+.069*Math.sin(T),2.461],[.069*Math.cos(D),.453+.069*Math.sin(D),2.461],855056)}_.box(0,.753,2.444,1.202,.013,.02,10066341)}else _.box(0,.865,2.338,1.168,.218,.177,d),_.box(0,.932,2.436,1.099,.035,.016,c);if(g){Xr(_,[[-.73,.58,.64,.18],[-.34,.56,.83,.19],[-.22,.56,.75,.15]],di,10),_.rod([0,.59,-.88],[0,.85,-.77],.027,di,6);for(let h=0;h<12;h++){let T=D=>[.316*Math.cos(D),.84,-.407-.36*Math.sin(D)];_.rod(T(h*Fi/12),T((h+1)*Fi/12),.029,di,5)}for(let h of[-1,1]){_.rod([h*.31,.84,-.408],[h*.25,.65,.17],.028,di,5),_.rod([h*.24,.575,-.916],[h*.743,.633,-.887],.012,zt,5),_.box(h*.737,.655,-.88,.16,.084,.124,e);for(let T=0;T<6;T++)_.rod([h*.43,.596-T*.007,.041+T*.072],[h*.68,.575-T*.017,.123+T*.076],.012,zt,3);_.rod([h*.58,.97,2.455],[h*.58,.8,2.455],.023,qe,5)}_.rod([0,.453,2.336],[0,.453,2.45],.086,9996164,12,.078)}let U={plain:_};if(p){for(let h=6;h<_.data.length;h+=8)(_.data[h]===0||_.data[h]===1)&&(_.data[h]=.75,_.data[h+1]=.11);U.carbon=f,U.decal=M,U.alpha=m}let E=kr(i,U);if(p){let h=E.children[0];if(i.skin&&(h.material=i.skin),i.paint){h.material=i.paint,h.geometry.computeVertexNormals();let T=h.geometry.attributes.normal;for(let D=0;D<_.glints.length;D+=3)T.setXYZ(_.glints[D],_.glints[D+1],_.glints[D+2],.12)}else E.userData.polish=Km(h,Float32Array.from(_.glints))}if(E.userData.rotors=[],p){let h=[];for(let Z=0;Z<4;Z++){let H=S[Z];for(let te of[y[Z],A[Z]]){let ge=te.data;for(let De=0;De<ge.length;De+=8)for(let we=0;we<3;we++)ge[De+we]-=H[we]}let ne=kr(i,{plain:y[Z],alpha:A[Z]}),F=ne.children[0].geometry,ee=ne.children[1].geometry;h.push({tread:F,cover:ee,indices:y[Z].stripes}),ne.position.set(...H),ne.userData.center=H,ne.rotation.order="YXZ",E.add(ne),E.userData.rotors.push(ne)}let T=new Me;E.userData.compound=Z=>{if(Z===E.userData.tyre)return;E.userData.tyre=Z;let H=Z==="Hard",[ne,F,ee,te]=H?it.hardWheel:it.wheel;T.setHex(st(H?15658734:16064561,.82));for(let{tread:ge,cover:De,indices:we}of h){let j=ge.attributes.color,W=De.attributes.uv;for(let xe of we)for(let pe=xe;pe<xe+4;pe++)j.setXYZ(pe,T.r,T.g,T.b);j.needsUpdate=!0,W.setXY(0,ne,F),W.setXY(1,ee,F),W.setXY(2,ee,te),W.setXY(3,ne,te),W.needsUpdate=!0;let se=De.userData.source;if(se){for(let xe=0;xe<4;xe++)se[xe*8+6]=W.getX(xe),se[xe*8+7]=W.getY(xe);De.userData.revision=(De.userData.revision||0)+1}}},E.userData.tyre="Soft",E.userData.compound(r);let D=new lt;D.box(0,.307,2.475,.085,.147,.014,16741958),D.box(0,.307,2.486,.048,.128,.012,16765570);let G=D.mesh(i.plain);E.add(G),E.userData.rear=G;let z=new lt,X=new lt;z.box(0,.105,-.036,1.165,.212,.075,C),z.box(0,.222,-.026,1.178,.022,.109,1644321),X.quad([-.58,.004,.005],[.58,.004,.005],[.58,.213,.005],[-.58,.213,.005],qe,it.wing),z.box(0,.232,-.022,1.184,.009,.113,c);let q=kr(i,{plain:z,decal:X});q.position.set(0,.768,2.413),E.add(q),E.userData.wing=q}return E}function Mh(i){let e=new lt;e.quad([-1.55,.043,3.37],[1.55,.043,3.37],[1.55,.043,-3.37],[-1.55,.043,-3.37],qe,it.shadow);for(let r of[-1,1])for(let n of[-1.77,1.67]){let o=r*.904;e.quad([o-.47,.046,n+.61],[o+.47,.046,n+.61],[o+.47,.046,n-.61],[o-.47,.046,n-.61],qe,it.shadow)}let t=e.mesh(i.alpha);return t.renderOrder=1,t}function Eh(i,e){let t=Vo.findIndex(n=>n.number===e),r=new lt;return r.quad([-.573,-.105,.107],[.573,-.105,.107],[.573,.105,.107],[-.573,.105,.107],qe,Ct(...pa(t))),r.mesh(i.decal)}function rl(i){let e=new lt;e.box(0,.28,0,1.52,.315,3.85,i),e.box(0,.57,.1,.541,.57,2.56,i),e.box(0,.843,2.02,1.3,.293,.23,i),e.box(0,.15,-2.27,2.12,.134,.443,i),e.box(0,.11,.07,1.78,.1,3.5,di),e.box(0,.33,2.17,.128,.17,.16,16727097);for(let t of[-.91,.91]){e.box(t*.5,.59,1.98,.09,.58,.13,zt);for(let r of[-1.65,1.69])e.rod([t-.207,.388,r],[t+.207,.388,r],.383,3157301,9),e.rod([0,.3,r],[t,.3,r],.065,zt,3)}return e}var Jm=Math.PI,$m=Jm/180,kt=new O,nl=new ot;function Vn(i,e,t,r=0,n=0,o=0){i.position.set(t.x,t.y+.037+o,t.z),i.rotation.set(Math.atan(t.grade),t.yaw+r-n,-t.bank,"YXZ")}function Qm(i){let e=i.plain.clone();return e.onBeforeCompile=r=>{let n=Ge.color_vertex.replace("vColor.xyz *= instanceColor.xyz;",`
    if(vColor.r > 2.0*vColor.g) vColor.xyz = vColor.rrr * instanceColor.xyz;
    else if(vColor.g > 2.0*vColor.r && vColor.b > 2.0*vColor.r) vColor.xyz = vColor.ggg * wingPaint;
    else if(vColor.g > 2.0*vColor.r) vColor.xyz = vColor.ggg * coverPaint;
    else if(vColor.b > 2.0*vColor.r) vColor.xyz = vColor.bbb * flashPaint;
  `);r.vertexShader=`attribute vec3 coverPaint;
attribute vec3 wingPaint;
attribute vec3 flashPaint;
`+r.vertexShader.replace("#include <color_vertex>",n)},[Hn(i,16711680,.5).children[0],Hn(i,16711680,1).children[0],rl(16711680).mesh(e)].map(r=>{let n=gh(r,e,19);for(let o of["coverPaint","flashPaint","wingPaint"])n.geometry.setAttribute(o,new Er(new Float32Array(57),3).setUsage(cr));return n})}var Th=class{constructor(){this.renderer=new es(document.getElementById("view")),this.scene=new Po,this.camera=new wt(52,1,.25,500),this.sky=document.getElementById("sky").getContext("2d",{alpha:!1}),this.fx=document.getElementById("fx").getContext("2d"),this.mist=document.createElement("canvas"),this.mist.width=this.mist.height=64;let e=this.mist.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,31);t.addColorStop(0,"#e8f6ff48"),t.addColorStop(.5,"#dceeff1a"),t.addColorStop(1,"#d5eaff00"),e.fillStyle=t,e.fillRect(0,0,64,64),this.loc={},this.ahead={},this.behind={},this.bot={},this.shake=0,this.open=0,this.particles=Array.from({length:96},()=>({x:0,y:0,vx:0,vy:0,life:0})),this.cursor=0,this.lens=new fi,this.combined=new Ye,this.ball=new qt(new O,3.45)}async init(e){if(this.initialized||(await this.renderer.init(),this.initialized=!0),this.m){let o=new Set(Object.values(this.m).filter(s=>s?.isMaterial));this.scene.traverse(s=>{s.material&&o.add(s.material),s.isInstancedMesh&&s.dispose(),s.geometry?.dispose()});let a=new Set;for(let s of o)s.map&&a.add(s.map),s.envMap&&a.add(s.envMap),s.dispose();for(let s of a)s.dispose();this.scene.clear(),this.renderer.clearScene(),this.skyTexture=null,this.track=this.field=this.instances=this.mechanic=this.player=this.m=null}this.accelerated=!!this.renderer.gpu;let t=this.m=await hh(e.p,this.accelerated);this.track=vh(t,e.p.color,!this.accelerated),this.scene.add(this.track.world),this.mechanic=Sh(t,e.p.color),this.scene.add(this.mechanic.team),this.player=Hn(t,e.p.color,0,"Soft",e.p),this.scene.add(this.player),this.accelerated&&(this.sun=new Fo(16774361,2.05),this.sun.position.set(4,9,-2),this.fill=new Io(13952511,5326949,1.08),this.scene.add(this.sun,this.fill),this.instances=Qm(t),this.scene.add(...this.instances));let r=Mh(t),n=new Map;this.field=e.cars.map(o=>{let a=r.clone(),s={mark:a,color:new Me(o.color),level:2,cover:new Me(dr[o.team][6]),flash:new Me(Wi[o.team].trim),wing:new Me(dr[o.team][7])};if(this.scene.add(a),o!==e.p){let c=Eh(t,o.number);s.mount=new Zt,s.mount.add(c),this.scene.add(s.mount),c.position.set(0,.865,2.338),s.plate=c,this.accelerated||(n.has(o.color)||n.set(o.color,[Hn(t,o.color,.5,"Soft",o),Hn(t,o.color,1,"Soft",o),rl(o.color).mesh(t.plain)]),s.models=n.get(o.color).map(l=>l.clone()),this.scene.add(...s.models))}return s}),this.accelerated&&this.scene.traverse(o=>{o.geometry&&delete o.geometry.userData.source}),this.resize(),this.reset(e)}reset(e){for(let t of this.particles)t.life=0;for(let t of this.field)t.level=2;this.cursor=0,this.open=0,this.camX=e.p.x,this.boost=0,this.far=this.accelerated?e.rain?335:540:e.rain?265:376,this.scene.fog=new Co(e.night?e.rain?4740203:3357281:e.rain?10199469:At.id==="yas"?15052704:12506079,.16*this.far,this.far),this.camera.far=this.far+24,this.camera.updateProjectionMatrix(),(this.skyTexture==null||this.previousWet!==e.rain||this.previousNight!==e.night)&&(this.skyTexture=eg(this.m.sky,e.rain,e.night)),this.previousNight=e.night,this.sun&&(this.sun.color.setHex(e.night?14806271:16773068),this.sun.intensity=e.night?1.45:2.2),document.body.classList.toggle("night",e.night),this.previousWet=e.rain,this.track.world.traverse(t=>{(t.material===this.m.wet||t.material===this.m.road)&&(t.material=e.rain?this.m.wet:this.m.road)}),document.body.classList.toggle("rain",e.rain)}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.resize();for(let r of[this.sky,this.fx])r.canvas.width=e,r.canvas.height=t}draw(e,t,r=1){let n=this.renderer.quality,o=e.p,a=ur(o.prevS,o.s,r),s=ur(o.prevX,o.x,r),c=this.camera,l=Pe(a,s,this.loc),d=c.aspect,p=o.v/350,u=e.pit==="stop";this.camX=ur(this.camX,Dt(o.x,-8.3,e.pit?18:8.3),1-Math.exp(-9*t)),this.boost=ur(this.boost,e.drs?1:0,1-Math.exp(-t*4.7));let g=7.15+.57*p+Math.max(0,1.07-d)*3.9,_=Pe(a+Dt(o.v*.022,2.5,8),0,this.ahead),M=l.yaw+Math.atan2(Math.sin(_.yaw-l.yaw),Math.cos(_.yaw-l.yaw))*.39,m=Dt(2.82-(d-1.4)*.34,2.57,3.1)+.24*p,f=e.flash*Dt(o.v/160,.24,1),y=Dt(this.camX-o.x,-1.5,1.5);c.position.set(l.x+Math.sin(M)*g-l.fz*y,l.y+m-g*l.grade+f*(Math.random()-.5),l.z+Math.cos(M)*g+l.fx*y);let A=0;if(!e.pit&&Math.abs(o.x)>6.5){let h=Pe(o.s-g,0,this.behind),T=(c.position.z-h.z)*h.fx-(c.position.x-h.x)*h.fz,D=Dt(T,-9.74,9.74)-T;c.position.x-=h.fz*D,c.position.z+=h.fx*D,A=Math.atan2(D,g)}let S=.207+(d<1?.018:0);c.rotation.set(-S+Math.atan(l.grade),M+A-.026*e.steer+f*(Math.random()-.5)*.021,Dt(l.k*o.v/530,-.011,.011)+e.steer*.009,"YXZ");let C=Dt(54+(1.68-d)*4,52,63)+3.6*p+this.boost*2;Math.abs(C-c.fov)>.02&&(c.fov=C,c.updateProjectionMatrix()),this.track.show(a,l,this.far,o.v,n),this.mechanic.update(e);let R=this.player;R.userData.compound(e.tyre);let P=Dt(o.vx/(Math.max(60,o.v)/3.6)*.55,-.15,.15)+e.slip*.047;e.pit&&(P=0),Vn(R,o,l,e.spinYaw,P,u?.12*Math.min(1,e.stop*4,(2.2-e.stop)*4):0),R.userData.polish?.(l.yaw+e.spinYaw),R.rotation.z=-l.bank+Dt(-l.k*o.v/210,-.035,.035)+e.steer*.026,this.open=ur(this.open,e.drs?1:0,1-Math.exp(-t*10)),R.userData.wing.rotation.x=-1.43*this.open,R.userData.rear.visible=!!(o.braking||(e.rain||e.pit)&&e.time%1<.43);let U=u?Math.sin(Math.PI*Dt((2.2-e.stop-.39)/1.37,0,1)):0,E=Dt(o.v/210,0,1)*(.011*Math.sin(a*1.65)+.006*Math.sin(a*2.17));R.position.y+=E;for(let h of R.userData.rotors){let[T,D,G]=h.userData.center;h.position.set(T+Math.sign(T)*U*.405,D-E,G),h.rotation.x=-a/.382,h.rotation.y=G<0?-e.steer*(.3-.17*p):0}if(c.updateMatrixWorld(),this.combined.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),this.lens.setFromProjectionMatrix(this.combined),this.accelerated)for(let h of this.instances)h.count=0;for(let h of e.cars){let T=this.field[h.id];if(h===o){Vn(T.mark,h,l,e.spinYaw,P);continue}let D=ur(h.prevS,h.s,r),G=Ji(D-a),z=G>=-8&&G<this.far-12,X=this.bot;z&&(Pe(D,ur(h.prevX,h.x,r),X),this.ball.center.set(X.x,X.y+.4,X.z),z=this.lens.intersectsSphere(this.ball)),T.level=ic(T.level,this.accelerated?G:G+Math.max(0,G-16)*.48,n.level);let q=T.level;if(!this.accelerated)for(let H=0;H<3;H++)T.models[H].visible=z&&q===H;if(T.mark.visible=z&&G<n.near*.55,T.mount.visible=z&&q===0,!z)continue;let Z=Dt(h.vx/Math.max(20,h.v/3.6),-.1,.1);if(this.accelerated){let H=this.instances[q];Vn(nl,h,X,0,Z),nl.updateMatrix();let ne=H.geometry.attributes,F=H.count++;H.setMatrixAt(F,nl.matrix),H.setColorAt(F,T.color),ne.coverPaint.setXYZ(F,T.cover.r,T.cover.g,T.cover.b),ne.flashPaint.setXYZ(F,T.flash.r,T.flash.g,T.flash.b),ne.wingPaint.setXYZ(F,T.wing.r,T.wing.g,T.wing.b)}else Vn(T.models[q],h,X,0,Z);T.mount.visible&&(Vn(T.mount,h,X,0,Z),T.plate.rotation.x=h.drs?-1.17:0,T.plate.position.z=h.drs?2.445:2.338),T.mark.visible&&Vn(T.mark,h,X,0,Z)}if(this.accelerated){for(let h of this.instances)if(h.visible=!!h.count,h.count){let T=h.geometry.attributes;h.instanceMatrix.needsUpdate=h.instanceColor.needsUpdate=!0,T.coverPaint.needsUpdate=T.flashPaint.needsUpdate=T.wingPaint.needsUpdate=!0}}this.paintSky(M,S-Math.atan(l.grade),c.fov),this.renderer.render(this.scene,c),this.effects(e,t,R)}paintSky(e,t,r){let n=this.sky,o=n.canvas.width,a=n.canvas.height,s=this.skyTexture,c=a/(2*Math.tan(r*$m/2)),l=a*.5-Math.tan(t)*c,d=Math.ceil(c*5.14),p=d*.5,u=-(.515-(e+1.434)/6.2832)*d+o*.5,g=l-p*.5;for(let _=-1;_<=1;_++){let M=Math.floor(u+_*d);if(M<o&&M+d>=0){let m=Math.max(0,M),f=Math.min(o,Math.ceil(M+d)),y=Math.ceil(a*.62);n.drawImage(s,(m-M)*s.width/d,-g*s.height/p,(f-m+.4)*s.width/d,y*s.height/p,m,0,f-m+.4,y)}}}effects(e,t,r){let n=this.fx,o=n.canvas.width,a=n.canvas.height,s=this.renderer.quality.effects;if(n.clearRect(0,0,o,a),e.rain){n.strokeStyle="rgba(206,232,255,.45)",n.lineWidth=1.15,n.beginPath();for(let c=0;c<Math.min(235,o*.18)*s;c++){let l=Math.random()*o,d=Math.random()*a;n.moveTo(l,d),n.lineTo(l+(l-o*.53)*(.02+e.p.v*18e-5),d+5+Math.random()*16)}n.stroke()}if(e.rain&&e.p.v>60)for(let c of e.cars){if(c===e.p)continue;let l=Ji(c.s-e.p.s);if(l<3||l>45)continue;let d=Pe(c.s-1.83,c.x,this.bot);kt.set(d.x,d.y+.25,d.z).project(this.camera);let p=(kt.x+1)*o*.5,u=(1-kt.y)*a*.5,g=a/(l+6);for(let _=0;_<9*s;_++){let M=_%2?1:-1,m=(e.time*2.4+_*.138)%1,f=g*(.62+m*.9);n.drawImage(this.mist,p+M*g*(.72+m*.6)-f*.5,u+g*m*.26-f*.38,f,f*.7)}}if(e.night){n.globalCompositeOperation="lighter";let c=96,l=Math.floor(e.p.s/c)*c;for(let d=0;d<4;d++){let p=l+d*c;for(let u=-1;u<=1;u+=2){let g=Pe(p+(u>0?23:0),u*12.1,this.bot);if(kt.set(g.x,g.y+16.4,g.z).project(this.camera),kt.z>1||kt.z<0||Math.abs(kt.x)>1.12)continue;let _=(kt.x+1)*o/2,M=(1-kt.y)*a/2,m=a*Dt(10/(1+Math.abs(p-e.p.s)),.028,.14);n.globalAlpha=.65,n.drawImage(this.mist,_-m,M-m,2*m,2*m),e.rain&&(kt.set(g.x-u*5,g.y+.025,g.z).project(this.camera),kt.z<1&&kt.z>0&&n.drawImage(this.mist,(kt.x+1)*o*.5-m*.3,(1-kt.y)*a*.5-m*.38,m*.6,m*2))}}n.globalAlpha=1,n.globalCompositeOperation="source-over"}if(e.sparks||e.flash>.2)for(let c=0;c<5*s;c++){let l=Math.random()<.5?-1:1;kt.set(l*(.24+Math.random()*.52),.132,2.46).applyMatrix4(r.matrixWorld).project(this.camera);let d=this.particles[this.cursor++%this.particles.length];d.x=(kt.x+1)*o/2,d.y=(1-kt.y)*a/2,d.vx=l*(.12+Math.random()*.57)*a,d.vy=(Math.random()-.72)*a,d.life=.14+Math.random()*.19}n.lineWidth=Math.max(1.1,a*.0024),n.globalCompositeOperation="lighter";for(let c=this.particles.length-1;c>=0;c--){let l=this.particles[c];l.life<=0||(n.strokeStyle=l.life>.21?"#fff4a7":l.life>.12?"#ffb129":"#fc4b0e",n.beginPath(),n.moveTo(l.x,l.y),l.x+=l.vx*t,l.y+=l.vy*t,l.vy+=3.6*a*t,l.life-=t,n.lineTo(l.x+.018*l.vx,l.y+.018*l.vy),n.stroke())}if(n.globalCompositeOperation="source-over",e.flash>0){let c=n.createRadialGradient(o*.5,a*.5,a*.22,o*.5,a*.5,o*.56);c.addColorStop(0,"rgba(255,25,8,0)"),c.addColorStop(1,"rgba(255,25,8,"+e.flash+")"),n.fillStyle=c,n.fillRect(0,0,o,a)}}};function eg(i,e,t){let r=document.createElement("canvas");r.width=2048,r.height=1024;let n=r.getContext("2d");n.scale(2/3,2/3),n.filter=e?"saturate(.17) brightness(.77) contrast(1.17)":"saturate(1.3) contrast(1.1)",n.drawImage(i,0,0,3072,1536),n.filter="none";let o=n.createLinearGradient(0,405,0,790);if((t?e?["#080d1aef","#111c39ed","#29314ee8","#697688ff"]:["#060922f8","#131f4cf4","#423c77f7","#ad648afb"]:e?["#1e25486b","#263b565e","#8290a8bb","#a3a8bb"]:At.id==="yas"?["#1b175496","#62337075","#f755307e","#ffbb83ed"]:["#1b4d83b0","#468fd7a7","#8cb1dca1","#c5dcebe8"]).forEach((d,p)=>o.addColorStop([0,.47,.84,1][p],d)),n.fillStyle=o,n.fillRect(0,0,3072,1536),t&&!e){let d=ar(1123);for(let u=0;u<930;u++)n.globalAlpha=.15+.6*d(),n.fillStyle="#eef4ff",n.fillRect(d()*3072,390+d()*310,1.15,1.15);n.globalAlpha=1;let p=n.createRadialGradient(1745,638,2,1745,638,92);p.addColorStop(0,"#fff8e6"),p.addColorStop(.13,"#f4f2fa"),p.addColorStop(.145,"#dfeaff77"),p.addColorStop(1,"#afcfff00"),n.fillStyle=p,n.fillRect(1644,530,210,210)}if(!e&&!t){let d=n.createRadialGradient(1612,701,0,1612,701,203);d.addColorStop(0,"#fffbee"),d.addColorStop(.055,"#fffcea"),d.addColorStop(.067,"#ffec98"),d.addColorStop(.22,"#ff9f247e"),d.addColorStop(1,"#fe800000"),n.fillStyle=d,n.fillRect(1350,480,530,456)}let s=ar(594),c=At.id==="yas",l=At.id==="spielberg";for(let d=0;d<3;d++){let p=l?117:c?19:At.id==="monza"?36:71,u=t?["#4343699f","#262e59cc","#131834da"]:e?["#727f954d","#62778a68","#515d7280"]:c?["#986e7e44","#82627d70","#68567669"]:["#6377a044","#516b8b63","#38547080"];n.fillStyle=u[d],n.beginPath(),n.moveTo(0,1024);for(let g=0;g<=768;g++){let _=g*2*Math.PI/768,M=783+d*9-p*(.47+.19*Math.sin(7*_+d)+.23*Math.cos(13*_-d)+.08*Math.sin(24*_)+.04*Math.cos(83*_)-.07*s());if(n.lineTo(g*4,M),c&&g%3===0){let m=s()**2*40+d*3;n.fillRect(g*4,M-m,6+s()*12,m+5),m>28&&(n.fillRect(g*4+4,M-m-7,1,7),n.fillStyle="#ffddb99a",n.fillRect(g*4+4,M-m-8,1,1),n.fillStyle=u[d])}}n.lineTo(3072,1024),n.closePath(),n.fill()}if(t&&c){let d=ar(569);for(let p=0;p<210;p++){let u=d()*3072,g=768-d()**3*94,_=8+d()*25;n.fillStyle=d()<.6?"#19203e":"#212951",n.fillRect(u,g,_,165),n.fillStyle=d()<.72?"#72defb":"#ff76b4",n.fillRect(u,g,_,1.6);for(let M=g+4;M<786;M+=5)for(let m=u+2;m<u+_-2;m+=4)d()<.58||(n.fillStyle=d()<.57?"#f9d290":"#a4cefe",n.fillRect(m,M,1.85,1.9))}}return r}export{Th as View};
