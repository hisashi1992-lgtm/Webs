(()=>{var Po=Math.PI/180,Zn=534,ui=-296;function Nt(n,e,t=0){let i=Math.cos(t),r=Math.sin(t);function s(l,c){return[n+l*i-c*r,e+l*r+c*i]}function o(l,c){return[(l-n)*i+(c-e)*r,(c-e)*i-(l-n)*r]}function a(l,c=0){for(let h=c;h<l.len;h++){let f=l.faces[h];[f[0],f[2]]=s(f[0],f[2]);for(let u=3;u<7;u+=3){let m=f[u],g=f[u+2];f[u]=i*m-r*g,f[u+2]=r*m+i*g}}}return{x:n,z:e,a:t,point:s,inverse:o,place:a}}var Dh=Nt(36,-432,-12*Po),ln=Nt(...Dh.point(81,-131),Dh.a),kt=Nt(...ln.point(-25.7,-4.2),ln.a+49*Po),hr=n=>Math.max(0,Math.min(34,(n-23)*34/80)),Ut=(n,e)=>ln.point(n+hr(e),-e);function Ft(n,e){let[t,i]=ln.inverse(n,e);return[t-hr(-i),-i]}var Fl=[[0,-450],kt.point(-10,100),kt.point(-10,0),Ut(-27,23),Ut(-27,103),Ut(-27,344),[23,-960]];function Vr(n){for(let e=1;e<Fl.length;e++){let[t,i]=Fl[e-1],[r,s]=Fl[e];if(n>=s)return t+(n-i)*(r-t)/(s-i)}return 23}function Gt(n,e=0){let t=Math.max(0,(n-ui)/Zn);return n<-450?Nt(Vr(n)+e,n):Nt(Zn-(Zn-e)*Math.cos(t),n<=ui?n:ui+(Zn-e)*Math.sin(t),-t)}function Jn(n,e){return e<=ui?[n-Gt(e).x,e]:[Zn-Math.hypot(Zn-n,e-ui),ui+Zn*Math.atan2(e-ui,Zn-n)]}var Ui=-165,zr=232,Yt=Ui+zr*1.568,qt=-463;function yt(n,e=0){let t=Math.max(0,(n-Ui)/zr);return Nt(440-(zr-e)*Math.cos(t),n<=Ui?n:Ui+(zr-e)*Math.sin(t),-t)}function Zt(n,e){return e<=Ui?[n-208,e]:[zr-Math.hypot(440-n,e-Ui),Ui+zr*Math.atan2(e-Ui,440-n)]}var Ot=Gt(184,18),Kn=Gt(404,5.4),Is=[[57,149,-407,-337,"centre",31],[32,152,-334,-261,"centre",28],[45,115,-238,-123,"art",27],[128,186,-248,-230,"space",16],[148,183,-161,-130,"garden",7]],Uh=[44,110,-439,-426],cr=[-404,-300];function $n(n){return Math.round((n+415)/112)*112-415}function Nh(n,e){if(n<9.2||n>16.8||e<cr[0]||e>cr[1])return 0;let t=Math.min(e-cr[0],cr[1]-e);return Math.min(4.32,t/.38*.16)}var Ol=[-447,-351,-255,-159],Fh=["\u5EE3\u6771\u9053","\u4E5D\u9F8D\u516C\u5712\u5F91","\u6F22\u53E3\u9053","\u5F4C\u6566\u9053"],Io=Ol.map(n=>yt(n));function Ps(n,e){for(let t=0;t<Io.length;t++){let[i,r]=Io[t].inverse(n,e);if(i>=8.22&&i<58&&Math.abs(r)<(i<15?6.7:6.27))return t}return-1}var Oh=["\u5929\u661F\u78BC\u982D\u51FA\u53E3","\u6D77\u904B\u5927\u5EC8 \xB7 \u5927\u6A13\u68AF\u65C1",...Ut(-15.1,-28.1),ln.a-.035,.182],kl=[22,73];function Bh(n,e){let[t,i]=kt.inverse(n,e);return i<-.34||i>100.34||t>7.6?!1:t<-3.61||Math.abs(t-6.71)<.55&&Math.abs(i-2.5-Math.round((i-2.5)/5)*5)<.56||i>32&&i<43&&t<.6||i>81&&i<92&&t<.6}function kh(n,e){let[t,i]=kt.inverse(n,e);return i>-.5&&i<101&&t<9.2&&t>-10}var vn=1201220,Hr=2586468,Gr=997433,di=15918796,Ls=16183773,Bl=16768920;function zh(n,e,t,i,r,s,o){for(let a of[-1,1]){n.q(e+a*i/4,s+o/2,t,a*i/2,-o,0,0,0,r,"white",a>0?3374696:2316111),n.box(e+a*i/2,s,t,.17,.23,r,vn);for(let l of[-1,1])n.q(e+a*i/4,s+o/2,t+l*r/2,a*i/2,-o,0,0,-.17,0,"white",Ls)}n.box(e,s+o,t,.24,.18,r,Gr)}function Od(n,e){let t=n.len,i=Nt(...kt.point(-7,e),kt.a-Math.PI/2);n.box(0,-.55,26.5,15.6,1.1,53,6117721,5590607,9669237),n.box(0,2.92,26,14.4,.49,52,Ls,vn),n.box(0,5.94,26,14.2,.31,52,di);for(let r of[-1,1])for(let s=0;s<=12;s++){let o=s*4.2;n.box(r*6.53,3,o,.29,6,.33,di),n.box(r*7.71,-.78,o,.34,2.44,.44,Gr),s<12&&(n.side(r*6.42,4.54,o+2.1,4.18,2.44,"glass",10409666),n.side(r*6.6,3.57,o+2.1,4.2,.89,"white",Hr),n.side(r*6.6,5.85,o+2.1,4.2,.14,"white",vn))}zh(n,0,26,15,53,6.12,1.84),n.front(0,4.24,52.1,13.8,3.32,"curtain"),n.front(0,4.41,52.13,9.3,1.9,"pier"),i.place(n,t)}function Vh(n){let e=n.len;n.box(0,3.57,50,15.8,.48,100.2,Ls,di,Hr),n.box(0,6.96,50,16.1,.33,100.3,Hr,vn),n.box(-6.15,1.75,50,4.3,3.5,100,vn,Gr),n.floor(1,.024,50,16.8,100,"stone",12564645),n.floor(3.1,.036,50,.3,99.5,"white",13018469);for(let t=0;t<20;t++){let i=2.5+5*t;n.box(6.71,1.72,i,.46,3.48,.46,di,Ls),n.box(6.71,.33,i,.53,.66,.54,Hr),n.box(6.71,3.14,i,.77,.46,.75,vn),n.side(-3.97,1.81,i,4.95,3.12,"glass",8434863),n.side(-3.92,.46,i,-4.98,.9,"white",Hr),n.side(-3.93,2.94,i,-4.98,.64,"white",vn),n.floor(1.4,3.3,i,.15,3.44,"white",Bl),n.floor(1,.039,i,8.9,5,"lit",16766611,.45);for(let r of[-1,1]){n.side(7.48*r,5.42,i,4.96,3.28,"white",di);for(let s=-1;s<=1;s++)n.side(7.51*r,5.5,i+s*1.47,1.29,1.94,"white",Gr),n.side(7.54*r,5.5,i+s*1.47,1.17,1.78,"glass",9752262),n.side(7.58*r,5.83,i+s*1.47,1.25,.07,"white",di);n.box(r*7.65,5.43,i+2.5,.45,3.26,.29,di)}t%2===0&&n.box(8.27,3.71,i,.034,.055,2.93,Bl)}for(let t of[0,100]){n.front(0,5.39,t,15.22,3.3,"white",di);for(let i=-3;i<=3;i++)n.front(i*2,5.47,t+(t?.03:-.03),1.66,1.88,"glass",9882058);n.front(1,3.64,t+(t?.09:-.09),t?9:-9,1.78,"pier")}for(let[t,i]of[[8,13],[34,9],[63,13],[90,9]])n.box(8.04,3.87,t,.46,1.88,i+.22,vn,Gr),n.side(8.31,3.87,t,i,1.77,i===13?"pier":"pier2"),n.floor(8,2.918,t,1,i-.32,"white",Bl);for(let t of[37.5,86.5])n.box(-1.92,1.51,t,4.43,3,11,vn),n.side(.32,1.55,t,-10.95,1.7,"glazing",10277850),n.side(.42,2.73,t,9.3,.76,"pier2");for(let t of[3.55,4.22,6.67,7.08])n.box(7.98,t,50,.54,.12,100.22,t<4?vn:Hr);zh(n,0,50,16.72,101,7.19,1.96);for(let t=0;t<25;t++)for(let i of[-1,1])n.q(i*4.18,8.194,t*4.16,8.36*i,-1.96,0,0,0,.098,"white",vn);n.box(0,6.94,7,3.65,4.35,8.5,vn,di),n.box(0,9.21,7,4.07,.27,8.8,vn);for(let t=0;t<4;t++)n.side(1.85,8.48,4+t*2,1.74,.87,"white",Gr);n.box(0,11.8,7,.088,5.1,.088,Ls),kt.place(n,e);for(let t of kl)Od(n,t)}var Bd="#ffedc0";function zl(n,e,t,i,r,s,o=Bd,a=!1){n.save(),n.shadowBlur=s*.08,n.shadowColor="#f7ad63",n.fillStyle=o,n.font=(a?"700 ":"")+s+'px "Times New Roman", "Noto Serif CJK HK", serif',n.textAlign="center",n.textBaseline="middle",n.fillText(e,t,i,r),n.restore()}function Hh(n){let e=Kt(2234);ye("hc",1080,120,(i,r,s)=>{P(i,Tt(i,s,"#55515a","#252635","#181e2a","#313134"),0,0,r,s);for(let o=0;o<12;o++)P(i,"#ffffff18",o*90,0,1,s);for(let o=0;o<3;o++)i.save(),i.translate(63,61),i.rotate(o*at/3),i.strokeStyle=["#ff5d36","#ffaf26","#ed3543"][o],i.lineWidth=13,i.beginPath(),i.arc(0,-12,23,.08,Math.PI*1.73),i.stroke(),i.restore();zl(i,"HARBOUR CITY",476,65,675,88,"#fffcee",!0),Xe(i,"#fff9ea","\u6D77\u6E2F\u57CE",932,61,75,214);for(let o of[1,118])P(i,"#dbb981",0,o,r,2)}),ye("campaign",768,320,(i,r,s)=>{P(i,Tt(i,s,"#0d1126","#392639","#85352c","#e07836"),0,0,r,s),Rt(i,"#ff9a47aa",r*.75,245,195),Rt(i,"#da3c5d60",154,190,145);for(let o=0;o<75;o++){let a=[],l=o/74;for(let c=-1;c<=r;c+=3)a.push(c,246+(.64-l)*90+Math.sin(c*.008+1.8*l)*57+Math.cos(.013*c-1.3*l)*21);It(i,o%5===0?"#fff4aa99":"#ffad7748",o%4?1:2,...a)}for(let o=0;o<820;o++){let a=e()*r,l=e()*s,c=e()**5;Rt(i,"#ffb72c85",a,l,2+11*c),Je(i,"#fff2d8",a,l,.42+1.28*c)}zl(i,"Ocean Terminal",r/2,135,r*.9,85,"#fff3da"),zl(i,"H O N G   K O N G     \u2022     \u7DAD \u591A \u5229 \u4E9E \u6E2F",r/2,202,550,23)});for(let i=0;i<3;i++)ye("salon"+i,900,300,(r,s,o)=>{if(n.shops)r.drawImage(n.shops,0,i*360+2,1080,356,0,0,s,o);else{P(r,Tt(r,o,"#212239","#ffa76e","#a96d44"),0,0,s,o);for(let a=0;a<8;a++){let l=a*115;Rt(r,"#fff7ce",l+57,70,88),P(r,"#3f3330",l,153,110,124),P(r,"#ffcf87",l,157,110,3)}}});for(let i=0;i<4;i++)ye("face"+i,224,224,(r,s,o)=>{if(n.faces)r.drawImage(n.faces,i%2*320,(i>>1)*320,320,320,0,0,s,o);else{P(r,"#ebb18a",0,0,s,o);for(let a of[-1,1])Je(r,"#422021",112+36*a,90,6);It(r,"#a95346",4,90,169,111,174,135,169)}});let t={hcDeck:"\u2191    \u6D77\u904B\u89C0\u666F\u53F0     OCEAN TERMINAL DECK",hcExit:"\u5929\u661F\u78BC\u982D    STAR FERRY PIER    \u2191",hcLC:"L A N E   C R A W F O R D",hcOT:"\u6D77\u904B\u5927\u5EC8    O C E A N   T E R M I N A L",hcSea:"\u6D77\u904B\u89C0\u666F\u53F0   OCEAN TERMINAL DECK"};for(let[i,r]of Object.entries(t))ye(i,576,74,(s,o,a)=>{P(s,Tt(s,a,"#393543","#262430","#151923"),0,0,o,a),s.shadowColor="#fdcf8e",s.shadowBlur=5,Xe(s,"#fff7e3",r,o/2,a/2,37,o*.92,"600"),P(s,"#dcaf72",0,a-2,o,2)});ye("marble",384,384,(i,r,s)=>{P(i,Tt(i,s,"#c7bcb7","#e3d6c8","#d5c6bd","#c7bcb7"),0,0,r,s);for(let o=0;o<150;o++){let a=e()*r,l=e()*s;Rt(i,o%2?"#faf5ed2c":"#7c746d14",a,l,e()*65+10);for(let c=0;c<21;c++){let h=a+6+e()*5,f=l-5+e()*8;It(i,o%2?"#f8f8f633":"#725d4f19",.2+e()*1.4,a,l,h,f),a=h,l=f}}for(let o=0;o<4;o++)P(i,"#5b525054",o*96,0,1,s),P(i,"#5b525054",0,o*96,r,1);Jt(i,6,e)}),ye("coffer",256,256,(i,r,s)=>{P(i,Tt(i,s,"#ab9587","#e4c8af","#ab9587"),0,0,r,s);for(let o=0;o<4;o++)P(i,"#1c181b60",o*64,0,1,s),P(i,"#1c181b60",0,o*64,r,1);for(let o of[32,160])for(let a of[32,160])Rt(i,"#ffce87",o,a,61),Je(i,"#75625c",o,a,8),Je(i,"#fffff0",o,a,6),Rt(i,"#fff9deaa",o,a,21)}),ye("inox",128,256,(i,r,s)=>{let o=i.createLinearGradient(0,0,r,0);["#34364b","#a69b97","#ffe9c9","#b5967f","#746869","#424158","#948989","#fff0db","#baa695","#534e55","#2e293c"].forEach((a,l)=>o.addColorStop(l/10,a)),P(i,o,0,0,r,s);for(let a=0;a<s;a++)P(i,a%2?"#ffffff10":"#1a142504",0,a,r,1);Jt(i,9,e)}),ye("turf",256,256,(i,r,s)=>{P(i,"#345438",0,0,r,s);for(let o=0;o<14500;o++){let a=e()*r,l=e()*s;It(i,o%2?"#82934e77":"#1a3927aa",1,a,l,a+e()*3-1,l-3)}}),ye("glazing",256,128,(i,r,s)=>{P(i,Tt(i,s,"#c2efff1a","#c2eeff5f","#3a68839a"),0,0,r,s);for(let o of[0,24,152])Pt(i,"#dfffff42",o,0,o+17,0,o+70,s,o+53,s)}),ye("riser",384,32,(i,r,s)=>{P(i,Tt(i,s,"#201f2b","#75666a","#b49782","#6c5854"),0,0,r,s),P(i,"#fff6cf",0,3,r,3);for(let o=0;o<4;o++)P(i,"#4e4048",o*96,0,1,s);Jt(i,11,e)}),ye("railLight",64,64,(i,r,s)=>P(i,Tt(i,s,"#ffe6a3","#857265","#413441","#fdd78a"),0,0,r,s));for(let i of["roundMask","sleeveMask"])ye(i,48,64,(r,s,o)=>{let a=r.createLinearGradient(0,0,s,0);a.addColorStop(0,"#635f77"),a.addColorStop(.6,"#fff3e6"),a.addColorStop(1,"#9f8997"),r.fillStyle=a,r.beginPath(),r.roundRect(0,0,s,o,i==="roundMask"?24:10),r.fill()});for(let i=0;i<4;i++)ye("portrait"+i,112,112,(r,s,o)=>{r.beginPath(),r.ellipse(56,56,46,55,0,0,at),r.clip(),n.faces?r.drawImage(n.faces,i%2*320,(i>>1)*320,320,320,0,0,s,o):P(r,"#dda476",0,0,s,o)});for(let[i,r]of[["skirtMask",[11,0,53,0,64,62,41,64,19,64,0,62]],["torsoMask",[22,0,42,0,59,6,64,13,57,45,59,63,34,64,5,63,7,45,0,13,5,6]]])ye(i,64,64,s=>{let o=s.createLinearGradient(0,0,64,0);o.addColorStop(0,"#897483"),o.addColorStop(.53,"#ffeee1"),o.addColorStop(1,"#b5a8b4"),Pt(s,o,...r)})}var kd=[["2","\u8607\u5C4B"],["7","\u6A02\u5BCC"],["1","\u7AF9\u5712\u90A8"],["6","\u8354\u679D\u89D2"],["1A","\u4E2D\u79C0\u8302\u576A"],["5 \xB7 28","\u5BCC\u5C71  \xB7  \u6A02\u83EF"],["5  8  26","\u5C16\u6771\u7AD9"],["5","\u5BCC\u5C71"]],zd=["GUCCI","CARTIER","DIOR","LOEWE","CHANEL","PRADA"];function Gh(){let n=Kt(4949),e=(t,i,r="#241e25",s="#fff1c6",o=384,a=80)=>{ye(t,o,a,l=>{r&&P(l,r,0,0,o,a),l.shadowColor=s,l.shadowBlur=6,Xe(l,s,i,o/2,a*.5,a*.68,o*.91)})};ye("k11",768,130,(t,i,r)=>{P(t,Tt(t,r,"#161320","#392831","#191720"),0,0,i,r);for(let s=0;s<i;s+=5)P(t,"#c194631a",s,0,1,r);for(let s of[3,r-4])P(t,"#f5ce8c",0,s,i,2);t.shadowColor="#ffb354",t.shadowBlur=13,t.fillStyle="#fff9db",t.textBaseline="middle",t.textAlign="center",t.font="bold 103px Georgia,serif",t.fillText("K11",139,69,198),t.font="86px Georgia,serif",t.fillText("M U S E A",492,69,465),P(t,"#ffda98",246,25,2,80)}),ye("stone",384,384,(t,i,r)=>{for(let s=0;s<8;s++)for(let o=-1;o<4;o++){let a=o*96+s%2*48,l=s*48;P(t,["#b2a098","#ac9a91","#b09c93","#ac9990"][n()*4|0],a,l,96,48),P(t,"#776672",a,l,96,.95),P(t,"#7c6d73",a,l,1,48),P(t,"#e0d1c3",a,l+1,96,.8)}Jt(t,16,n)}),ye("atrium",384,384,(t,i,r)=>{P(t,Tt(t,r,"#432938","#a16443","#45283a"),0,0,i,r);for(let s=0;s<i;s+=96)for(let o=0;o<r;o+=96)Pt(t,"#6e453c",s,o,s+96,o,s+48,o+48),Pt(t,"#bb895b",s+96,o,s+96,o+96,s+48,o+48),Pt(t,"#50313a",s,o+96,s+96,o+96,s+48,o+48),It(t,"#dfaa73",2,s,o,s+96,o+96),Rt(t,"#ffbb52a0",s+48,o+48,33),Je(t,"#fffccb",s+48,o+48,5)}),ye("vine",512,256,(t,i,r)=>{for(let s=0;s<300;s++){let o=n()*i,a=20+n()**3*187,l=3+n()*6;for(let c=0;c<a;c+=6)o+=n()*5-2.5,Je(t,["#142f31","#233e31","#35523b","#58743e","#728343"][n()*5|0],o,c,l*n()+2)}}),ye("curtain",512,256,(t,i,r)=>{P(t,Tt(t,r,"#122132","#52607b","#b2807a","#614858","#313349"),0,0,i,r);for(let s=0;s<4;s++){let o=s*128;if(n()>.35){P(t,"#4f35396e",o+1,8,125,r-14);for(let a=0;a<8;a++)P(t,"#ffb07630",o+a*16,4,9,r-8);P(t,"#ffda96",o+6,22,114,5)}P(t,"#211d2f",o,0,6,r),P(t,"#f9b779",o+6,0,2,r),Pt(t,"#f6d7bb20",o+35,0,o+76,0,o+126,198,o+126,242)}for(let s of[0,210,251])P(t,"#221f30",0,s,512,5)}),ye("boutique",512,256,(t,i,r)=>{P(t,Tt(t,r,"#342031","#d1905b","#ffdb9c","#99674e"),0,0,i,r);for(let s=0;s<3;s++){let o=11+s*170;P(t,"#332333",o,19,148,203),P(t,"#59413e",o+5,28,138,193);for(let a=0;a<3;a++){let l=83+a*60;Rt(t,"#ffce87bf",o+73,l-24,86,.63);for(let c=0;c<3;c++){let h=o+20+c*40;t.strokeStyle="#653127",t.lineWidth=3,t.beginPath(),t.arc(h+13,l-17,8,Math.PI,at),t.stroke(),P(t,["#292436","#b44726","#f3bd70","#694344"][n()*4|0],h,l-18,27,19),P(t,"#f6ce78",h+12,l-10,4,4)}P(t,"#fff1bd",o+6,l,136,3)}P(t,"#241d2c",o-9,0,6,256),Pt(t,"#fff7d921",o,0,o+70,0,o+150,180,o+150,232)}P(t,"#1a1821",0,227,512,29)}),ye("towerGlass",384,384,(t,i,r)=>{P(t,Tt(t,r,"#272433","#353548","#211d2c"),0,0,i,r);for(let s=0;s<r;s+=48)for(let o=0;o<i;o+=64){P(t,"#141522",o,s,64,32),P(t,n()<.4?"#cf8756":"#454154",o+3,s+5,57,25);for(let a=0;a<5;a++)P(t,"#1b15279a",o+5+a*11,s+5,2,25);P(t,"#d7ab79",o,s+33,64,2),P(t,"#9a7363",o,s+35,64,7)}}),ye("office",384,384,(t,i,r)=>{P(t,"#b8a8a4",0,0,i,r);for(let s=0;s<r;s+=64){for(let o=0;o<i;o+=48)P(t,"#19212b",o+2,s+6,46,41),P(t,n()>.59?"#ffc68a":"#425169",o+4,s+9,40,33),P(t,"#363240a0",o+4,s+9,40,n()*24),P(t,"#142536",o+23,s+9,2,34);P(t,"#6c676a",0,s+49,i,8),P(t,"#eee0ca",0,s+57,i,3)}}),ye("watsons",512,96,(t,i,r)=>{P(t,"#009ca4",0,0,i,r),Xe(t,"white","watsons",146,44,68,248),Xe(t,"#fff","\u5C48\u81E3\u6C0F",388,46,56,190),Pt(t,"#fc633e",0,r,0,64,40,r),P(t,"#70fff0",0,r-5,512,5)}),ye("mcd",512,96,t=>{P(t,Tt(t,96,"#444347","#272530","#28252f"),0,0,512,96),P(t,"#d62229",0,76,512,19),P(t,"#ff5947",0,76,512,3),t.shadowBlur=8,t.shadowColor="#ffdcaa",Xe(t,"#fffdf6","McDonald's",289,40,54,381,"bold")}),ye("arches",320,224,(t,i,r)=>{P(t,"#16131a",0,0,i,r);for(let s=0;s<r;s+=8)P(t,"#3d3941",0,s,i,2);Rt(t,"#ef8d273f",158,125,116),t.shadowBlur=4,t.shadowColor="#ffa711";for(let[s,o]of[[18,"#c6780d"],[15,"#ffca1e"],[10,"#ffdc3f"]])t.strokeStyle=o,t.lineWidth=s,t.beginPath(),t.moveTo(85,187),t.bezierCurveTo(87,-16,157,-12,159,175),t.bezierCurveTo(163,-12,231,-16,235,187),t.stroke()}),ye("beauty",320,96,(t,i,r)=>{P(t,Tt(t,r,"#196e72","#418b88","#245758"),0,0,i,r),Xe(t,"#e9ffeb","@cosme",160,33,48,289,"500"),Xe(t,"#e5ffe9","S T O R E",160,76,31,202,"400")}),ye("starBanner",128,448,(t,i,r)=>{P(t,Tt(t,r,"#2b5c9a","#17326f","#2458bd","#0d2446"),0,0,i,r),t.strokeStyle="#ffefd0",t.lineWidth=2,t.beginPath(),t.arc(64,44,30,0,at),t.stroke(),Xe(t,"#fff7c8","HKD",64,44,23,52);for(let[s,o]of["\u9999\u6E2F","\u6578\u5B57\u8CC7\u7522","\u4EA4\u6613\u6240","HKD.com"].entries())Xe(t,"#fffdf8",o,64,113+s*35,25,110);for(let s=0;s<7;s++)P(t,"#d4e5ff",14,259+7*s,87+Math.sin(s*3)*15,2);for(let s=0;s<7;s++){let o=93+Math.cos(s*2)*45,a=335+s*13;Je(t,"#fbc068",o,a,29),Je(t,"#986336",o,a,26),Je(t,"#d5954f",o,a,22),Xe(t,"#ffde8d","$",o,a,28)}Jt(t,12,n)}),ye("starWindow",384,384,(t,i,r)=>{P(t,"#cbb9a5",0,0,i,r);for(let s=0;s<3;s++)for(let o=0;o<2;o++){let a=o*192,l=s*128;P(t,"#87766d",a,l,192,6),P(t,"#302b31",a+3,l+7,186,92),P(t,Tt(t,384,"#6f7789","#384555","#252432","#b39072"),a+7,l+13,177,79),o+s===1&&P(t,"#fbd4919e",a+7,l+13,177,79);for(let c=0;c<3;c++){let h=a+7+c*59;P(t,"#22243242",h,l+13,57,n()*58),P(t,"#252933",h,l+12,3,82),P(t,"#c4bcb1",h+3,l+12,1,82),P(t,"#fff4cb",h+6,l+18+Math.floor(6*n()),33,2)}if(P(t,"#353539",a+6,l+39,178,4),P(t,"#987f74",a+6,l+43,178,1),P(t,"#fae5bf",a,l+97,192,4),P(t,"#9f9086",a+59,l+102,1,26),s===0)for(let c=0;c<3;c++){let h=a+12+c*59;P(t,"#645856",h-1,l+72,45,32),P(t,"#e1d2c0",h,l+72,41,26),Je(t,"#524849",h+13,l+85,11);for(let f=0;f<9;f++)P(t,"#aba294",h+1,l+74+f*2.5,36,1)}}Jt(t,19,n)}),ye("pharmacy",448,224,(t,i,r)=>{P(t,Tt(t,r,"#1e1a24","#5d4556","#3e3039"),0,0,i,r);for(let s=0;s<5;s++){let o=8+s*87;P(t,"#fff6cf",o,9,75,4),P(t,s%2?"#f8cacc":"#f5efd9",o,19,76,28),Xe(t,s%2?"#c93d6a":"#205d70",s%2?"\u7F8E\u808C":"\u5065\u5EB7",o+38,34,19,60);for(let a=0;a<5;a++){let l=74+a*28;for(let c=0;c<8;c++){let h=10+n()*13,f=o+9.6*c;P(t,["#56cfc8","#eee3ce","#f69191","#f8fef6","#82a8cc"][n()*5|0],f,l-h,8,h),P(t,"#422e474f",f,l-7,8,4)}P(t,"#f4d49f",o,l,75,3),P(t,"#ad183e",o+15,l,31,6)}P(t,"#232c33",o-6,0,5,r),Pt(t,"#d6fdff20",o,42,o+33,7,o+74,113,o+74,192)}P(t,"#483d40",0,r-22,i,22),Jt(t,13,n)}),ye("rx",128,96,t=>{P(t,"#009ba5",0,0,128,96),P(t,"#fff",23,33,82,30),P(t,"#fff",49,8,30,80)}),e("entry","\u5165\u53E3   ENTRY","#1a2f2c","#fff",192,48),ye("diner",512,192,t=>{P(t,Tt(t,192,"#2a1e25","#e6ae6d","#894c30","#341f24"),0,0,512,192);for(let i=0;i<4;i++){let r=10+i*126;P(t,"#201724",r-5,10,124,80),P(t,i%2?"#f4ce77":"#b63122",r,15,114,70);for(let s of[0,1,2,3])P(t,"#fff2c3",r+6,25+s*9,34-n()*12,4);Je(t,"#eda445",r+78,49,28);for(let[s,o]of["#f5ae4a","#7e3c1e","#f7b72f","#79301a","#90a940","#f09b30"].entries())P(t,o,r+48,42+s*6,59,6);P(t,"#f8dda0",r,111,126,7),P(t,"#492e2c",r,118,126,21);for(let s=0;s<3;s++)P(t,"#291f29",r+40*s,121,27,22),P(t,"#31272b",r+6+40*s,143,5,32);P(t,"#271d25",r-10,0,6,192),Pt(t,"#fff7d91d",r,0,r+49,0,r+115,188,r+76,188)}P(t,"#191924",0,174,512,18)}),ye("seven",384,80,(t,i,r)=>{P(t,"white",0,0,i,r);for(let[s,o]of["#ff811b","#118253","#d83926"].entries())P(t,o,0,6+23*s,i,19);P(t,"#fff9ed",103,0,178,80),Xe(t,"#d93728","7",192,32,67),Xe(t,"#007b61","ELEVEN",192,56,25)}),e("arcade","\u2190  \u6D77\u6E2F\u57CE   HARBOUR CITY","#20232b","#fff5d5",448,96),e("star","\u661F \u5149 \u884C   S T A R   H O U S E","#26373f","#ffd99b",512),e("coffee","STARBUCKS   \u661F\u5DF4\u514B","#034d42","#fff1db"),e("cafe","\u5927\u5BB6\u6A02   Caf\xE9 de Coral","#ec7722","#fff8db"),e("mtr","\u5C16\u6771\u7AD9    EAST TSIM SHA TSUI","#1c3752","#fff",512),e("exit","\u68B3\u58EB\u5DF4\u5229\u9053    SALISBURY RD","#292028","#ffe6ae",448),e("harbour","\u661F\u5149\u5927\u9053    AVENUE OF STARS","#292028","#ffe6ae",448),e("art","\u9999\u6E2F\u85DD\u8853\u9928    HKMoA","#453438","#fae2d1"),e("centre","\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3    HKCC","#5d3d38","#ffe8ba");for(let[t,i]of zd.entries())ye("brand"+t,256,64,r=>{P(r,"#2b2028",0,0,256,64),r.textAlign="center",r.fillStyle="#fff7d9",r.font="36px Georgia,serif",r.fillText(i.split("").join(" "),128,44,239)});ye("kmb",128,128,t=>{Je(t,"#e3dfca",64,64,63),Je(t,"#d32026",64,64,59),Je(t,"#fff7da",64,64,48),Xe(t,"#cf1925","\u4E5D\u5DF4",64,43,34,83),Xe(t,"#c21824","KMB",64,80,31,92)}),ye("timetable",128,208,t=>{P(t,"#ffffe9",0,0,128,208),P(t,"#ce1918",0,0,128,22),Xe(t,"white","BUS STOP",64,11,15);for(let i=0;i<5;i++){P(t,"#19406e",4,26+i*36,120,9);for(let r=0;r<4;r++)P(t,"#58616a",7,39+i*36+r*5,97*n()+12,2)}});for(let[t,[i,r]]of kd.entries())ye("routeK"+t,256,64,s=>{P(s,"#151518",0,0,256,64),Xe(s,"#ffbf4d",r,78,31,34,138),Xe(s,"#ffba32",i,201,31,46,94)}),ye("stop"+t,160,92,s=>{P(s,"#f5f1df",0,0,160,92),Xe(s,"#17243c",i,80,26,45,151),P(s,"#ca2421",0,54,160,38),Xe(s,"#fff",r,80,71,24,154)})}var at=Math.PI*2,ct=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function Kt(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function fr(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d",{willReadFrequently:!0})}var mi=2560,pi=fr(4096,mi),ur={},Lo=new Uint16Array(4096),Vl=[];function ye(...n){Vl.push(n)}function Vd(n,e,t,i){let r=2,s=1/0;for(let a=0;a+e+4<=Lo.length;){let l=-1,c=a+1;for(let h=a;h<a+e+4;h++)Lo[h]>=l&&(l=Lo[h],c=h+1);if(l+2<s&&(s=l+2,r=a+2),!l)break;a=c}if(s+t+2>pi.canvas.height)throw Error("Texture atlas full at "+n);let o=fr(e,t);i(o,e,t),pi.drawImage(o.canvas,r,s);for(let a=1;a<=2;a++)pi.drawImage(o.canvas,0,0,e,1,r,s-a,e,1),pi.drawImage(o.canvas,0,t-1,e,1,r,s+t-1+a,e,1),pi.drawImage(o.canvas,0,0,1,t,r-a,s,1,t),pi.drawImage(o.canvas,e-1,0,1,t,r+e-1+a,s,1,t);ur[n]={x:r,y:s,w:e,h:t},Lo.fill(s+t+2,r-2,r+e+2)}function P(n,e,t,i,r,s){n.fillStyle=e,n.fillRect(t,i,r,s)}function It(n,e,t,...i){n.strokeStyle=e,n.lineWidth=t,n.beginPath();for(let r=0;r<i.length;r+=2)n.lineTo(i[r],i[r+1]);n.stroke()}function Pt(n,e,...t){n.fillStyle=e,n.beginPath();for(let i=0;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fill()}function Je(n,e,t,i,r){n.fillStyle=e,n.beginPath(),n.arc(t,i,r,0,at),n.fill()}function Rt(n,e,t,i,r,s=1){n.save(),n.translate(t,i),n.scale(1,s);let o=n.createRadialGradient(0,0,0,0,0,r);o.addColorStop(0,e),o.addColorStop(1,e.slice(0,7)+"00"),P(n,o,-r,-r,2*r,2*r),n.restore()}function Tt(n,e,...t){let i=n.createLinearGradient(0,0,0,e);return t.forEach((r,s)=>i.addColorStop(s/(t.length-1),r)),i}function Xe(n,e,t,i,r,s,o=1e3,a="900"){n.font=a+" "+s+'px "Noto Sans CJK HK","PingFang HK","Microsoft JhengHei",Arial,sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle=e,n.fillText(t,i,r,o)}function Jt(n,e,t){let i=n.canvas.width,r=n.canvas.height,s=n.getImageData(0,0,i,r);for(let o=0;o<s.data.length;o+=4){let a=(t()-.5)*e;for(let l=0;l<3;l++)s.data[o+l]+=a}n.putImageData(s,0,0)}var Hd=[["\u9F8D\u9CF3\u51B0\u5BA4","DRAGON CAF\xC9","#ff3732","#ffda73"],["\u6E2F\u7063\u9152\u5E97","HOTEL","#00e9e4","#aafff8"],["\u91D1\u57CE\u9152\u5BB6","KAM SHING","#ff317c","#fff19d"],["\u6DF1\u591C\u98DF\u5802","MIDNIGHT","#ff9636","#fffac1"],["\u661F\u5149\u6232\u9662","STAR CINEMA","#7561ff","#ffa1ed"],["\u6D77\u9BAE\u5927\u6392\u6A94","SEAFOOD","#13e18d","#e6ffbe"],["\u6C38\u6A02\u62BC","PAWN","#f72d30","#ffca39"],["\u96F2\u541E\u9EB5\u5BB6","NOODLES","#07befa","#f8fffe"]];function Gd(){let n=Kt(222);ye("walk",512,512,(e,t,i)=>{P(e,"#242334",0,0,t,i);for(let r=0;r<16;r++)for(let s=-1;s<8;s++){let o=s*64+r%2*32,a=r*32;P(e,["#545064","#534c5f","#4e4b5e","#434559","#4e4857","#5d5565"][n()*6|0],o+1,a+1,63,31),P(e,"#ceaba66a",o+1,a+1,62,1),P(e,"#17172970",o+1,a+31,63,1);for(let l=0;l<7;l++)P(e,"#15142650",o+n()*62,a+n()*32,1+n()*1.6,1)}for(let r=0;r<380;r++)Rt(e,r%2?"#16193518":"#eae1fe0e",n()*512,n()*512,4+n()*28);Jt(e,23,n)}),ye("road",512,512,(e,t,i)=>{P(e,"#24273a",0,0,t,i);for(let r=0;r<230;r++)P(e,"#17172d17",n()*t,0,1+n()*16,i);for(let r=0;r<5;r++){let s=n()*t,o=n()*i;for(let a=0;a<25;a++){let l=s+n()*10-3,c=o+n()*5;It(e,"#0d101e96",1,s,o,l,c),s=l,o=c}}Jt(e,28,n);for(let r=0;r<4e3;r++)P(e,"#b1b7ce40",n()*t,n()*i,1+n()*1.2,1)});for(let e=0;e<2;e++)ye("wall"+e,512,512,(t,i,r)=>{P(t,e?"#282438":"#353248",0,0,i,r);for(let s=0;s<6;s++){let o=s*86;P(t,"#111628",0,o,i,5),P(t,"#6e5661",0,o+5,i,2);for(let a=0;a<5;a++){let l=5+a*103;P(t,"#15172a",l,o+11,89,57),P(t,"#805961",l-1,o+66,92,3);for(let c=0;c<4;c++){let h=l+3+c*21,f=o+14,u=n();P(t,u<.34?["#ffc576","#e89465","#aadeda","#ffe0aa"][n()*4|0]:["#111528","#222840","#434053"][n()*3|0],h,f,19,48),P(t,"#291b3288",h,f,19,n()*33),P(t,"#151529",h,f+16,19,2),n()<.3&&P(t,"#fff8c34e",h+3,f+17,6,31)}if(n()<.5){P(t,"#101124",l+27,o+52,32,23),P(t,"#78717c",l+26,o+51,32,19),Je(t,"#25273b",l+37,o+61,8);for(let c=0;c<6;c++)P(t,"#282331",l+48,o+54+c*2,8,1)}P(t,"#10172b",l+93,o,4,86)}}Jt(t,10,n)});ye("glass",512,256,(e,t,i)=>{P(e,Tt(e,i,"#222139","#784155","#38273d","#191929"),0,0,t,i);for(let r=0;r<4;r++){let s=r*128;P(e,"#ffedde",s+8,15,104,5),Rt(e,"#ffb76680",s+60,39,110),P(e,"#ffac635a",s+10,51,110,150);for(let o=0;o<4;o++){for(let a=0;a<12;a++){let l=6+n()*15;P(e,["#fcdf8b","#ff6f49","#c26563","#389898","#6a3950"][n()*5|0],s+10+a*9,91+o*31-l,7,l)}P(e,"#381e32",s+7,91+o*31,114,6),P(e,"#ffae5b",s+7,92+o*31,114,2)}P(e,"#141524",s,0,7,i),P(e,"#22213a",s,209,128,47),Pt(e,"#dfecff14",s+42,0,s+72,0,s+6,192,s+6,116)}P(e,"#141524",0,0,t,8),P(e,"#111329",0,43,t,6),Jt(e,14,n)})}function Wd(){Hd.forEach(([n,e,t,i],r)=>{ye("sign"+r,150,444,(s,o,a)=>{P(s,"#100e1e",0,0,o,a),Rt(s,t+"60",75,205,102,2.6),s.strokeStyle=t,s.lineWidth=6,s.shadowBlur=13,s.shadowColor=t,s.beginPath(),s.roundRect(6,6,o-12,a-12,r%2?32:7),s.stroke(),s.lineWidth=2,s.strokeStyle=i,s.stroke();let l=n.length;for(let c=0;c<l;c++){let h=16+(c+.5)*(a-84)/l;Xe(s,t,n[c],75,h,Math.min(112,365/l),122),Xe(s,i,n[c],75,h,Math.min(108,351/l),120)}It(s,t,3,16,375,134,375),Xe(s,"#fffadc",e,75,400,26,118)}),ye("shop"+r,448,100,(s,o,a)=>{P(s,"#171427",0,0,o,a),P(s,t+"48",2,2,o-4,a-4),s.shadowBlur=8,s.shadowColor=t;for(let l=0;l<2;l++)It(s,t,4,2,4+l*92,o-2,4+l*92);Xe(s,i,n.split("").join(" "),224,37,53,399),Xe(s,"#fff9e3",e.split("").join(" "),224,78,18,384)})}),ye("clock",160,160,n=>{Je(n,"#39202c",80,80,79),Je(n,"#ffde99",80,80,73),Je(n,"#fffbbf",80,80,66),n.translate(80,80);for(let e=0;e<12;e++)n.rotate(Math.PI/6),P(n,"#251526",-3,50,6,16);It(n,"#251526",7,-34,-19,0,0,34,-39)}),ye("route",256,54,n=>{P(n,"#100e18",0,0,256,54),Xe(n,"#ffad28","\u5C16\u6C99\u5480\u78BC\u982D   6",128,26,37,237)}),ye("taxi",128,48,n=>{P(n,"#fff9c9",0,0,128,48),Xe(n,"#eb2226","TAXI",64,25,44,116)}),ye("cab",180,92,n=>{Xe(n,"#fffbeb","\u7684 \u58EB",90,26,42,156),Xe(n,"#fffbeb","TAXI",90,70,35)}),ye("street",320,112,n=>{P(n,"#f0f1e4",0,0,320,112),P(n,"#152637",4,4,312,104),Xe(n,"#fff","Salisbury Road",160,30,32,300),Xe(n,"#fff","\u68B3 \u58EB \u5DF4 \u5229 \u9053",160,81,37,296)})}function Wh(n={}){Gd(),Wd();let e=Kt(785);ye("pier",444,96,t=>{P(t,"#124438",0,0,444,96),t.strokeStyle="#e0db94",t.lineWidth=4,t.strokeRect(3,3,438,90),Xe(t,"#fffacd","\u5929 \u661F \u78BC \u982D",222,33,44,395),Xe(t,"#f6f4d5","S T A R   F E R R Y   P I E R",222,71,21,400)}),ye("brick",256,256,t=>{P(t,"#633746",0,0,256,256);for(let i=0;i<32;i++)for(let r=-16+i%2*8;r<256;r+=16)P(t,["#a65339","#bc6449","#9c4f41","#b65a3c"][Math.floor(4*e())],r+1,i*8+1,15,7);Jt(t,19,e)}),ye("lit",256,256,t=>{for(let i=0;i<256;i++)for(let r=0;r<2;r++){let s=(1-Math.abs(i-128)/128)**2;t.globalAlpha=(.1+.65*e())*s;let o=128+(e()-.5)*30,a=t.createLinearGradient(0,0,256,0);for(let[l,c]of[[0,"#ffffff00"],[.32,"#ffffff44"],[o/256,"#fffffffa"],[.68,"#ffffff44"],[1,"#ffffff00"]])a.addColorStop(l,c);P(t,a,0,i,256,1)}}),ye("halo",128,128,t=>{for(let[i,r]of[[64,"35"],[40,"45"],[24,"64"],[12,"bf"],[7,"ff"]])Rt(t,"#ffffff"+r,64,64,i)}),ye("shade",64,64,t=>Rt(t,"#100b24fa",32,32,32)),ye("dot",64,64,t=>Je(t,"#fff",32,32,31)),ye("white",4,4,t=>P(t,"#fff",0,0,4,4)),ye("tree",384,384,t=>{for(let i=0;i<72;i++){let r=at*e(),s=Math.sqrt(e()),o=192+Math.cos(r)*130*s,a=183+Math.sin(r)*109*s;It(t,"#241929",7,192,384,188,280,o,a)}for(let i=0;i<130;i++){let r=at*e(),s=Math.sqrt(e()),o=192+Math.cos(r)*137*s,a=173+Math.sin(r)*115*s,l=a<134?["#314654","#39595a","#637156","#38494c"]:["#132536","#182237","#22323c","#293b43"];for(let c=0;c<145;c++){let h=e()*at,f=Math.sqrt(e())*46,u=o+Math.sin(h)*f,m=a+Math.cos(h)*f;t.fillStyle=l[e()*4|0],t.beginPath(),t.ellipse(u,m,3+e()*6,2+e()*3,h,0,at),t.fill()}}}),ye("sail",256,320,t=>{for(let i=0;i<8;i++){let r=29+i*35,s=38-Math.sin(i*.44)*29+i*4,o=85+Math.sin(i*.34)*101,a=38-Math.sin((i+1)*.44)*29+(i+1)*4,l=85+Math.sin((i+1)*.34)*101;Pt(t,i%2?"#ff4221":"#ec291b",s,r,s+o,r-21,a+l,r+15,a,r+35),It(t,"#421724",4,s,r,s+o,r-21),It(t,"#ff9a4c",2,s+6,r+4,s+o-5,r-16);for(let c=0;c<6;c++)It(t,"#aa1e25",1,s+o*c/6,r-21*c/6,a+l*c/6,r+35-21*c/6)}});for(let t=0;t<2;t++)ye("man"+t,96,96,i=>{let r=t?"#34ff95":"#ff332d";Je(i,r,48,48,46),Je(i,"#081422",48,48,42),Je(i,r,50,21,8),It(i,r,13,49,31,46,54),It(i,r,8,...t?[25,71,45,50,65,75]:[41,74,44,52,52,52,55,74]),It(i,r,6,...t?[25,52,35,36,49,34,61,46,73,43]:[34,54,34,34,60,34,60,54])});Gh(),Hh(n),Xd(),Vl.sort((t,i)=>i[2]-t[2]).forEach(t=>Vd(...t)),Vl.length=0}function Xd(){let n={west:"\u9418\u6A13   Clock Tower   \u2191",west2:"\u5929\u661F\u78BC\u982D   Star Ferry   \u2191",east:"\u661F\u5149\u5927\u9053   Avenue of Stars   \u2191",east2:"\u674E\u5C0F\u9F8D\u9285\u50CF   Bruce Lee Statue   \u2191",space:"\u9999\u6E2F\u592A\u7A7A\u9928   SPACE MUSEUM",garden:"\u68B3\u58EB\u5DF4\u5229\u82B1\u5712   SALISBURY GARDEN",avenue:"\u661F \u5149 \u5927 \u9053    AVENUE OF STARS",plaque:"\u674E \u5C0F \u9F8D    BRUCE LEE",publicPier:"\u4E5D \u9F8D \u516C \u773E \u78BC \u982D   KOWLOON PUBLIC PIER",road1:"\u5EE3\u6771\u9053    Canton Road",road2:"\u6F22\u53E3\u9053    Hankow Road",road3:"\u5F4C\u6566\u9053    Nathan Road",road4:"\u4E5D\u9F8D\u516C\u5712\u5F91    Kowloon Park Drive",hotel:"THE   PENINSULA",ymca:"Y M C A",heritage:"1 8 8 1    H E R I T A G E",hotel2:"S H E R A T O N",rose:"ROSEWOOD",taxiplate:"HK  3726",bikeplate:"KT  912",pier2:"\u4E2D\u74B0   CENTRAL     \u2022     \u7063\u4ED4   WAN CHAI",busword:"\u5DF4 \u58EB \u7AD9    BUS STOP",stopline:"\u6162 \u99DB    SLOW",turn:"\u8FF4 \u65CB \u8655    TURN",aos:"\u661F \u5149 \u5927 \u9053",jump:"\u8DF3"};for(let[t,i]of Object.entries(n))ye(t,384,64,(r,s,o)=>{t.includes("plate")?(P(r,"#ffc735",0,0,s,o),Xe(r,"#1d1920",i,s/2,o/2,58,s-25)):(P(r,t.startsWith("road")?"#22364b":"#211f27",0,0,s,o),Xe(r,"#ffe6b7",i,s/2,o/2,41,s-18))});let e={0:"VACHERON CONSTANTIN   \xB7   OT288",46:"FANATICS   \xB7   OT247",47:"HAGL\xD6FS   \xB7   OT248"};for(let t=0;t<68;t++)ye("ot"+t,246,42,(i,r,s)=>{P(i,"#292327",0,0,r,s);let o=e[t];Xe(i,o?"#fff3cc":"#d2b890",o||"O C E A N    T E R M I N A L",r/2,s/2,o?24:16,r-6)});ye("print",80,136,(t,i,r)=>{P(t,Tt(t,r,"#b48047","#ffe5a2","#6c4827"),0,0,i,r),Je(t,"#6a361a",40,65,20);for(let s=0;s<5;s++)t.fillStyle="#5a3418",t.beginPath(),t.ellipse(17+10*s,41+Math.abs(s-2)*5,4,18-Math.abs(s-2)*3,(s-2)*.17,0,at),t.fill();Xe(t,"#53391c","\u2605   HK   \u2605",40,108,14,76)}),ye("wet",256,128,(t,i,r)=>{t.translate(128,64),t.scale(1,.43),t.beginPath();for(let s=0;s<90;s++){let o=s*at/90,a=104+7*Math.sin(7*o)+10*Math.sin(o*5)+4*Math.cos(13*o);t.lineTo(a*Math.cos(o),a*Math.sin(o))}t.fillStyle="#7885a3",t.fill(),t.lineWidth=3,t.strokeStyle="#cde1ff",t.stroke()}),ye("palm",384,256,t=>{for(let i=0;i<24;i++){let r=at*i/24,s=Math.sin(r),o=Math.cos(r),a=156*s,l=72*o-5,c=h=>[192+a*h,132+l*h-57*Math.sin(h*3.14)];for(let h=0;h<35;h++){let f=h/35,[u,m]=c(f),[g,x]=c(f+.07),p=12+14*Math.sin(f*3.14);Pt(t,["#213839","#285449","#3f6645","#3a5740"][i%4],u,m,g,x,u+s*p,m+p)}It(t,"#88905c",1.1,...Array.from({length:21},(h,f)=>c(f/20)).flat())}})}var Ye=3.84,xt=8.64;function Do(n,e=0){for(let t=e;t<n.len;t++){let i=n.faces[t],r=-i[2];i[0]+=hr(r);for(let s=3;s<=6;s+=3){let o=i[s+2];if(!o)continue;let a=hr(r-o/2),l=hr(r+o/2);i[s]+=a-l,i[0]+=(a+l)*.5-hr(r)}}ln.place(n,e)}var dr=9.6,pt=15,yn=287,bt=299,jn=342,Hl=[[-25,312],[-25,332],[-5,312],[-5,332],[12,312],[12,332]],Uo=[[-15.6,-1.66],[18,-8],[-9,30],[9,30],[-9,62],[9,62]],qh=[["\u6D77\u6E2F\u57CE","\u6D77\u904B\u5927\u5EC8 \xB7 \u6B63\u9580\u5927\u6A13\u68AF",...Ut(0,-20.4),ln.a,.255],["\u6D77\u6E2F\u57CE\u4E2D\u5EAD","\u6D77\u904B\u5927\u5EC8 \xB7 \u8CFC\u7269\u9577\u5ECA",...Ut(0,21),ln.a+Math.atan(34/80),.105],["\u6D77\u904B\u89C0\u666F\u53F0","\u5929\u53F0\u82B1\u5712 \xB7 \u7DAD\u6E2F\u5168\u666F",...Ut(-36.65,320.8),ln.a-1.26,-.036,!0]];function Gl(n,e,t){let[i,r]=Ft(n,e);return r>=bt&&r<=jn&&i>=-48&&i<=21&&(i>=-18||t===!0)}function No(n,e,t){let[i,r]=Ft(n,e);return r<0||r>jn?0:r>=bt?Gl(n,e,t)?xt:0:i<-18||i>36?0:r<dr?Xh(r,24):r>=yn?Ye+Xh(r-yn,30):Ye}function Xh(n,e){let t=Math.min(e,n/.4),i=Math.floor(t),r=Math.min(1,(t-i)*1.35);return(i+r*r*(3-2*r))*.16}function Wl(n,e,t=!1){let[i,r]=Ft(n,e),s=Math.abs(i);if(t)return r<bt?!(r>yn&&s<7.55):r>jn-.45||i<-47.55||i>20.55||r<bt+.45&&s>=7.55?!0:Hl.some(([o,a])=>Math.abs(i-o)<1.57&&Math.abs(r-a)<.98);if(r<-12||r>jn+.34)return!1;if(Uo.some(([o,a])=>(i-o)**2+(r-a)**2<1.32))return!0;if(r<-.33||i<-18.33||i>36.33)return!1;if(r>=bt)return i<21.35;if(r<pt){if(i<=-11.6||i>=15.62||r<dr+.3&&(Math.abs(s-6)<.34||Math.abs(i-12)<.36||Math.abs(i-14)<.34)||r>=dr&&i>=11.6&&r>13||(s-10.2)**2+(r-10.85)**2<1.12)return!0}else if(s>=10.58)return!0;return Math.abs(r-pt)<.38&&s>3.32&&(s<5.04||s>8.3)||r>yn-.34&&s>=7.55}function Yh(n,e,t){let[i,r]=Ft(n,e);return t?"\u6D77\u904B\u89C0\u666F\u53F0":r<-26||r>=bt||i<-18||i>36?"":r<0?"\u6D77\u904B\u5927\u5EC8 \xB7 \u524D\u5730":r<pt?"\u6D77\u6E2F\u57CE \xB7 \u5927\u6A13\u68AF":r<yn?"\u6D77\u6E2F\u57CE \xB7 \u6D77\u904B\u5927\u5EC8":"\u6D77\u904B\u89C0\u666F\u53F0 \xB7 \u5929\u53F0\u68AF\u7D1A"}function Zh(n,e){let[t,i]=Ft(n,e);return i<0||i>dr?0:Math.abs(t-13)<.69?-.63:Math.abs(t-15)<.69?.63:0}var $t=16113606,zt=13014368,Lt=16772541,Mt=2631479,Fo=1513513,Pn=[-1,1],Wr=11523563;function Xr(n){let e=(a,l,c,h,f,...u)=>n.front(a,l,-c,h,f,...u),t=(a,l,c,h,f,...u)=>n.side(a,l,-c,h,f,...u),i=(a,l,c,h,f,...u)=>n.floor(a,l,-c,h,f,...u),r=(a,l,c,h,f,u,...m)=>n.box(a,l,-c,h,f,u,...m);function s(a,l,c,h,f,u="inox",m=16777215,g=16){for(let x=0;x<g;x++){let p=(x+.5)*at/g,d=Math.cos(p),y=Math.sin(p),M=2*h*Math.sin(Math.PI/g),v=h*Math.cos(Math.PI/g);n.q(a+v*d,l,-c+v*y,-y*M,0,d*M,0,-f,0,u,m)}}function o(a,l,c){i(a,c+.025,l,2.7,2.7,"shade",16777215,.83),s(a,c+.41,l,.68,.82,"white",7299419,12),s(a,c+.77,l,.69,.1,"railLight",$t,12);for(let h=0;h<4;h++){let f=at*h/8;n.q(a,c+1.49,-l,1.94*Math.cos(f),0,1.94*Math.sin(f),0,-1.89,0,"tree",12582827)}i(a,c+.015,l,2.57,2.57,"lit",16764016,.65)}return{face:e,side:t,slab:i,box:r,tube:s,pot:o}}function Jh(n,e,t,i,r,s){let{slab:o,face:a,side:l,box:c}=Xr(n),h=i*.4,f=i*.16,u=s?[-12,-6,6,12,14,16]:[-8,8];for(let m=0;m<i;m++){let g=t+m*.4,x=e+(m+1)*.16;for(let p=-r/2;p<r/2;p+=4)o(p+2,x,g+.2,4.003,.401,"marble",s?13483441:11974592),a(p+2,x-.08,g,4.003,.16,"riser",s?16178121:14019839);o(0,x+.002,g+.045,r,.027,"white",7756869),s&&(o(14,x+.004,g+.2,4,.401,"white",4078920),a(14,x-.08,g-.006,4,.16,"white",2368563),o(14,x+.007,g+.024,4,.046,"white",15452276))}for(let m of u){let g=m,x=-t-h/2,p=s&&m>=12;for(let[d,y,M]of[[.98,.083,p?Fo:Lt],[.17,.075,Mt],[.89,.04,zt]])n.q(g,e+d+f/2,x,0,f,-h,0,-y,0,"railLight",M),n.q(g,e+d+f/2+y/2,x,0,f,-h,y,0,0,"white",M);n.q(g,e+.53+f/2,x,0,f,-h,0,-.74,0,"glazing",Wr,.55);for(let d=0;d<=i;d+=3)c(m,e+.53+d*.16,t+d*.4,.065,.99,.068,zt,Mt,$t)}if(s){for(let m of[13,15])c(m,.15,-.22,1.94,.3,.42,Mt),a(m,.21,-.436,1.76,.062,"white",m===13?6815639:16742233);l(-12,1.92,4.8,9.6,3.84,"white",Mt)}}function qd(n){let{face:e,side:t,slab:i,box:r,tube:s,pot:o}=Xr(n);for(let a=-3;a<0;a++)for(let l=-2;l<3;l++)i(4+l*8,.024,a*8+4,8.005,8.005,"marble",8155774);for(let a of[-12,-6,6,12,16]){i(a,.033,-12,.13,24,"white",13016697);for(let l=-1;l>-24;l-=4)i(a,.038,l,.24,.36,"white",Lt),i(a,.042,l,1.72,2.3,"halo",16760429,.51)}for(let[a,l]of Uo)l<0&&o(a,l,0);for(let a of[-11,-5,5,11]){i(a,.038,-2.2,6.89,8.1,"halo",16757333,.46);for(let l=1;l<24;l+=3){let c=.16*l-.055,h=.4*(l-1)-.06;e(a,c,h,.72,.44,"halo",16763261,.65)}}Jh(n,0,0,24,24,!0),i(2,Ye,(dr+pt)/2,28,pt-dr+.02,"marble");for(let a of Pn){let l=a*10.2;s(l,6.66,10.85,.68,5.77);for(let c of[4,4.24,9.1,9.29])s(l,c,10.85,.73,.097,"railLight",$t);i(l,Ye+.011,10.85,3.52,3.52,"shade",16777215,.72),e(l,7.14,10.1,.19,3.35,"white",16768165,.28)}for(let a=-2;a<=2;a++)i(a*6,9.67,9.7,6.005,10.72,"coffer"),i(a*6,9.64,9.7,.052,10.74,"white",Lt);r(0,10.94,9.73,30,2.5,10.72,Mt,6447209,Fo),e(0,10.98,4.352,20.8,2.31,"hc");for(let a of[9.7,12.17])e(0,a,4.34,30,.107,"railLight",Lt);for(let a=-7;a<=7;a++)Math.abs(a)>=6&&e(2*a,10.93,4.334,.063,2.33,"white",12625800);for(let a of Pn){e(10*a,16.51,10.01,10.15,8.64,"curtain",13098239);for(let l=0;l<7;l++)r(a*(6.43+l*1.36),16.45,9.89,.127,8.46,.3,$t,Mt);for(let l of[12.27,16.33,20.46])e(a*10,l,9.7,10.33,.112,"white",Lt);t(14.93*a,16.52,15.08,10.13,8.62,"curtain")}r(0,15.7,8.02,16.8,7.24,3.85,Fo,Mt),e(0,15.7,6.074,16.36,6.82,"campaign");for(let a of[12.21,19.17])e(0,a,6.062,16.65,.052,"white",zt);for(let[a,l,c]of[[-15,6,"hcOT"],[26,20,"hcLC"]]){r(a,9.28,7.48,l,18.56,15,Mt,5722201,$t);for(let u=0;u<Math.ceil(l/9);u++){let m=Math.ceil(l/9),g=a-l/2+(u+.5)*l/m;e(g,2.55,-.05,l/m,5.11,"salon"+(u?0:2)),e(g,12.93,-.06,l/m,11.26,"curtain",11184842)}e(a,6.14,-.07,l,2.21,"white",2236714),e(a,6.14,-.09,Math.min(l*.97,13),Math.min(1.67,l/7.78),c);let h=a<0?-11.99:15.99,f=a<0?1:-1;for(let u=0;u<3;u++){let m=3.08+u*6.2;t(h,m,7.47,15,6.2,u===0?"salon1":"curtain",u===0?12296086:11247786);for(let g=0;g<=6;g++)t(h+f*.04,m,g*2.49,.11,6.2,"inox",14336419),t(h+f*.051,m,g*2.49,.026,6.18,"white",Lt);t(h+f*.06,m+2.97,7.5,15,.23,"railLight",zt)}t(h+f*.08,5.83,6.3,12.43,.82,"white",Mt),t(h+f*.09,5.84,6.3,f*6.56,.82,"hcOT");for(let u=a-l/2;u<=a+l/2+.01;u+=2)r(u,12.92,-.16,.108,11.48,.19,zt,Mt),r(u,2.56,-.16,.069,5.12,.12,zt,Mt),e(u,12.9,-.267,.04,11.22,"white",Lt);for(let u of[5.14,7.21,18.49])e(a,u,-.29,l,.068,"white",Lt);i(a,.047,-2,l,6,"lit",16756060,.73)}e(-14.97,6.75,14.92,6,5.83,"curtain"),e(14.8,6.75,14.92,7.6,5.83,"curtain");for(let a of Pn){e(a*4.18,Ye+1.97,pt,.97,3.94,"glazing",Wr,.69),e(a*9.98,Ye+1.97,pt,2.71,3.94,"glazing",Wr,.69);for(let l of[3.68,4.69,8.64,10.95])r(a*l,Ye+1.96,pt,.14,3.92,.19,zt,Mt);i(a*6.66,Ye+.02,pt,3.88,1.66,"white",4341063)}i(0,Ye+.02,pt,7.33,1.66,"white",4341063),e(0,Ye+4.78,pt,22,1.93,"curtain"),e(0,Ye+4.69,pt-.08,8.82,1.16,"hcOT"),r(0,Ye+3.89,pt,22,.14,.42,zt,Mt);for(let a of[-9,0,9])i(a,Ye+.01,12.1,6,5.45,"lit",Lt,.52)}function Yd(n,e,t){let{face:i,side:r,slab:s,box:o}=Xr(n);for(let a of Pn){let l=a<0?-18:36;for(let c=e;c<t;c++){let h=5+c*10;r(l-.035*a,4,h,10.02,8,"curtain",11713992),r(l,12.8,h,10.02,9.65,"curtain",11322849),o(l+.2*a,8.66,h-4.85,.44,17.32,.31,Mt,10918021),r(l+.44*a,8.78,h-4.85,.07,16.9,"white",16767665),r(l+.46*a,5.4,h,10,.82,"white",2237233),c%3===2&&r(l+.48*a,5.4,h,a*6.62,.79,"hcOT")}for(let c of[5.01,8.03,13.11,17.51])o(l+a*.32,c,5*(t+e),.98,.26,(t-e)*10,Mt,7826791),r(l+a*.82,c-.03,5*(t+e),(t-e)*10,.053,"white",Lt);{if(t<29)continue;let c=a<0?-14.5:23.5;i(c,9.38,287,a<0?-7:-25,18.76,"curtain"),a>0&&i(28,7.25,287,-16,14.5,"curtain")}}if(!e)for(let[a,l,c,h]of[[23,21,19,54],[12,47,24,32],[-7,33,18,25]]){let f=Math.ceil(h/12);for(let u=0;u<f;u++){let m=17+(u+.5)*12;for(let g of Pn)i(a,m,l+g*8,c,12.01,"office",12104379),r(a+g*c/2,m,l,16,12.01,"towerGlass",12432573)}o(a,17+12*f,l,c+.6,.38,16.6,zt,Mt);for(let u=-2;u<=2;u++)i(a+u*c*.245,17+6*f,l-8.04,.11,f*12,"white",13544832)}for(let a=e;a<t;a++)s(9,17.66,a*10+5,54,10.004,"white",Mt);if(!(t<29))for(let a of Pn){let l=a<0?-13:22;i(l,8.67,yn,a<0?10:28,17.34,"curtain"),o(a*9.47,6.24,293,2.92,4.8,12,Mt,6181462,$t),r(a*8,6.22,293,12,4.8,"white",6576215),r(a*8,8.57,293,12,.062,"white",Lt)}}function Zd(n,e,t=!1){let{slab:i,face:r,tube:s}=Xr(n),o=t?1.43:2.47;s(0,14.9,e,o,.24,"railLight",zt,28),i(0,14.83,e,o*2,o*2,"dot",Lt);for(let a=0;a<46;a++){let l=a*at/23,c=a<23?o:o*.63,h=Math.cos(l)*c,f=e+Math.sin(l)*c,u=11.46+Math.sin(l*2+.4)*.96-(a<23?0:1.4)+(t?1.12:0);r(h,(u+14.9)/2,f,.018,14.9-u,"white",zt);for(let m=0;m<3;m++){let g=u+.34*m;n.q(h,g,-f,.123,.11,0,.075,-.32,0,"railLight",m===0?Lt:$t),m||r(h,g,f,1.31,1.36,"halo",16758622,.71)}}i(0,Ye+.021,e,9,10,"lit",16766593,.46)}function Jd(n,e,t){let{slab:i,side:r,box:s,face:o,pot:a,tube:l}=Xr(n);for(let c=e;c<t;c++){let h=pt+4+c*8;for(let f of[-8,0,8])i(f,Ye,h,8.006,8.006,"marble"),i(f,15.41,h,8.01,8.01,"coffer");for(let f of Pn){let u=(c+(f>0?2:0))%3,m=f*11;r(f*11.63,Ye+1.78,h,-f*8,3.57,"salon"+u);for(let p of Pn)o(m+f*.33,Ye+1.77,h+3.98*p,.77,3.58,"white",6509398),r(m,Ye+1.82,h+p*1.9,.039,3.64,"white",8480583),r(m-.024*f,Ye+1.83,h+p*1.99,3.97,3.63,"glazing",13884671,.21);r(m,Ye+.09,h,8,.18,"railLight",zt);let g=(c+(f<0?3:0))%6;r(m,Ye+4.1,h,8,1.04,"white",2826280),r(m-.032*f,Ye+4.1,h,-f*4.16,1.04,"ot"+(f<0?33-c:34+c)),s(m,Ye+4.84,h-3.97,.49,9.68,.21,9335893,$t),r(m-.258*f,Ye+4.55,h-3.97,.065,8.83,"white",Lt),r(m,Ye+8.02,h,-f*8,6.71,"salon"+(u+2)%3,12630730);let x=7.42+.42*Math.cos(c*1.18);s(f*(11+x)/2,Ye+4.92,h,11-x,.66,8,11178622,$t),i(f*(11+x)/2,Ye+4.58,h,11-x,8,"coffer");for(let p of[4.62,5.17,6.31])r(f*(x-.01),Ye+p,h,8.02,.066,"white",p===6.31?zt:Lt);r(f*x,Ye+5.76,h,8,1.07,"glazing",12445692,.62);for(let p=-2;p<2;p++)r(f*(x-.02),Ye+5.76,h+2*p,.049,1.08,"white",zt);i(f*8.3,Ye+.013,h,5.6,7.93,"lit",16770746,.59);for(let p of[4.8,5.06,10.1])i(f*p,Ye+.007,h,p===4.8?.133:.045,8.002,"white",8938809);i(f*5.8,15.36,h,1.3,8,"white",4403258);for(let p of[-1,1])i(f*5.8+.62*p,15.32,h,.089,8.01,"white",Lt)}}for(let[c,h]of Uo)h>0&&a(c,h,Ye);for(let c=e;c<t;c+=3)Zd(n,pt+10+c*8,c%2===0);for(let c of[pt+e*8+6]){for(let h of[-3.37,3.37])s(h,11.8,c,.033,7.3,.033,zt);o(0,8.26,c-.07,7.6,.98,"hcDeck"),o(0,8.26,c+.07,-7.6,.98,"hcExit")}if(e||(o(0,12.56,pt+.04,-22,5.74,"curtain"),o(0,9.57,pt+.08,-22,3.68,"white",8413775),o(0,8.58,pt+.13,-8.56,1.09,"hcExit")),!(t<34)){o(0,13.59,yn,22,3.69,"white",12428682),o(0,12.62,yn-.05,11.2,1.44,"hcSea");for(let c of Pn)o(9.51*c,7.81,yn-.1,3.1,7.97,"curtain"),l(c*8.45,7.88,yn-.53,.35,8.1)}}function Kd(n){let{slab:e,face:t,side:i,box:r}=Xr(n);Jh(n,Ye,yn,30,16,!1);let s=(bt+jn)*.5,o=jn-bt;r(-13.5,xt-.47,s,69,.93,o,11970722,9930116,$t);for(let a=0;a<9;a++)for(let l=0;l<5;l++)e(-48+(a+.5)*69/9,xt,bt+(l+.5)*o/5,69/9+.004,o/5+.004,"marble",12168885);for(let a=0;a<3;a++){let l=-13.5+2*a,c=69-4*a,h=xt-.71-a*3.49;i(l-c/2-.015,h,s,o-2*a,.132,"white",Lt),a!==0&&(a===1?r(l,h-.27,s,c,.58,o-2*a,13942691,11444640,$t):r(-40,h-.27,s,8,.58,o-2*a,13942691,11444640,$t),i(l-c/2+2,h+1.46,s,o-2*a-3,2.94,"curtain"))}for(let a of Pn){let l=s+a*o/2,c=a<0?0:-13.5;for(let[f,u]of a<0?[[-28,40],[14.5,13]]:[[c,69]]){for(let m=0,g=Math.ceil(u/2.6);m<g;m++){let x=f-u/2+(m+.5)*u/g;t(x,xt+.55,l,u/g-.015,1.1,"glazing",Wr,.45),r(x-u/g*.5,xt+.55,l,.045,1.1,.061,Mt,zt)}for(let m of[.07,1.12])r(f,xt+m,l,u,.056,.081,zt,Mt,$t)}let h=-13.5+a*34.5;for(let f=0;f<18;f++)i(h,xt+.55,bt+(f+.5)*o/18,o/18-.016,1.1,"glazing",Wr,.44),r(h,xt+.55,bt+f*o/18,.056,1.11,.05,Mt,Mt,$t);for(let f of[.08,1.12])r(h,xt+f,s,.074,.065,o,zt,Mt,$t);for(let f=0;f<5;f++){let u=s+a*10.5;e(-23+8*f,xt+.012,u,8,8,"turf");for(let m of[-1,1])e(-23+8*f,xt+.016,u+4*m,8,.07,"white",Lt)}}for(let[a,l]of Hl){r(a,xt+.235,l,2.52,.47,1.29,5783353,5784897,11895126);for(let c=-2;c<=2;c++)e(a,xt+.473,l+.24*c,2.51,.02,"white",Mt);t(a,xt+.31,l-.651,2.49,.057,"white",Lt),e(a,xt+.025,l-.58,4,2.86,"lit",16759906,.63)}for(let a=0;a<10;a++){let l=-46+a*7;e(l,xt+.026,jn-1.6,.16,.32,"white",Lt),e(l,xt+.028,jn-1.6,2.8,3.86,"lit",16763269,.65)}for(let a=0;a<5;a++){let l=bt+(a+.5)*o/5;i(-18,2.44,l,o/5+.01,4.9,"curtain"),e(-23,3.85,l,10,o/5+.01,"coffer"),e(-23,.025,l,7,o/5,"lit",Lt,.41)}r(1.5,2.17,s,39,4.34,o,6905962,2433328,$t);for(let a=-15;a<=18;a+=6)t(a,2.18,jn+.02,-6,4.36,"curtain");for(let a of Pn){i(a*7.98,9.44,293,12.02,1.52,"glazing",Wr,.58),i(a*7.96,10.22,293,12,.088,"railLight",Lt);for(let l=0;l<5;l++)i(a*7.95,9.42,287+3*l,.053,1.56,"white",zt)}t(0,12.63,yn+.04,-10.13,1.31,"hcExit");for(let a of Pn)r(a*8.73,xt+2.45,bt-1.4,1.46,4.9,2.8,Mt,8545367),t(a*8.72,xt+2.45,bt+.04,.073,4.74,"white",Lt);r(0,xt+4.76,bt-3.98,18.93,1.62,8,Fo,Mt),t(0,xt+4.76,bt+.05,-12.47,1.4,"hc"),e(0,xt+3.94,bt-3.98,18.95,8,"coffer")}function Kh(n){let e=[[qd,-132,61],[Kd,166,442]],t=new Map;for(let i=0;i<34;i+=6){let r=Math.min(i+6,34);e.push([s=>Jd(s,i,r),pt+i*8-96,pt+r*8+96,!0])}for(let i=0;i<29;i+=6){let r=Math.min(i+6,29);e.push([s=>Yd(s,i,r),i*10-163,r*10+163])}return(i,r)=>{let[s,o]=Ft(i,r),a=[];for(let[l,c,h,f]of e){if(o<c||o>h||f&&Math.abs(s)>31){t.delete(l);continue}if(!t.has(l)){let u=new n;l(u),Do(u),t.set(l,u)}a.push(t.get(l))}return a}}function $h(n,e,t,i=1,r=0,s=0){let o=t*Math.PI/180,a=Math.cos(o)*i,l=Math.sin(o)*i,c=(m,g)=>[n+a*(m-r)-l*(g-s),e+l*(m-r)+a*(g-s)];function h(m,g){return[r+((m-n)*a+(g-e)*l)/(i*i),s+((g-e)*a-(m-n)*l)/(i*i)]}function f(m,g){for(let x=g;x<m.len;x++){let p=m.faces[x];[p[0],p[2]]=c(p[0],p[2]);for(let d of[3,6]){let y=p[d],M=p[d+2];p[d]=y*a-M*l,p[d+2]=y*l+M*a}}}function u(m,g){m.translate(n,e-g),m.rotate(o),m.scale(i,i),m.translate(-r,-s)}return{point:c,inverse:h,place:f,map:u,radians:o}}var jt=$h(108.4,-540,-11.4),Bn=$h(71,-493,-43,1.04,28,-496),Qn=n=>12.6+n*5.9,Xl=[[0,-500],[1,-488],[3,-505],[4,-491],[5,-511]],jh=["\u661F\u5149\u884C","\u9EA5\u7576\u52DE \xB7 \u5C48\u81E3\u6C0F",...jt.point(-18.6,1.9),71.9*Math.PI/180,14.82*Math.PI/180],Qh=["\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9","\u5929\u661F\u78BC\u982D \xB7 \u5019\u8ECA\u6708\u53F0",...Bn.point(25,-459),Bn.radians+.09,.085],gi=64.8,Mn=48,ql=[-23,-17,-11,-5,1,7,13],Yl=[[-5.7,17.3],[-6.3,47.6],[-6.3,59.2]];function ef(n,e){let[t,i]=Bn.inverse(n,e);if(Math.abs(i+496)<24.5){for(let r=0;r<6;r++)if(Math.abs(t-Qn(r))<1.18)return .123}return 0}function tf(n,e){let[t,i]=jt.inverse(n,e);if(i>-.33&&i<gi+.33&&t>-.32&&t<Mn+.32||t>-1.65&&t<=-.32&&i>2.95&&i<17.38||t>13.64&&t<18.5&&i>-36.4&&i<.33||Yl.some(([o,a])=>(t-o)**2+(i-a)**2<1.2)||Math.abs(t+.83)<.46&&Math.abs(i+1.69)<.46||Math.abs(i+8.32)<.49&&ql.some(o=>Math.abs(t-o)<.48)||Math.abs(i+11.28)<.37&&t>-16.3&&t<9.3)return!0;let[r,s]=Bn.inverse(n,e);if(Math.abs(s+496)>25)return!1;for(let o=0;o<6;o++){let a=r-Qn(o);if(Math.abs(a)<.47&&Math.abs(s+476)<.47||Math.abs(a+.75)<.49&&s>=-518.5&&s<=-477.5&&Math.abs(s-Math.round((s+478)/8)*8+478)<.5||Math.abs(a+.35)<.69&&Math.abs(s+497)<1.92)return!0}return Xl.some(([o,a])=>Math.abs(r-Qn(o)-2.94)<1.66&&Math.abs(s-a)<6.43)}function nf(n,e){let[t,i]=jt.inverse(n,e);if(i>=-12&&i<gi+2&&t>=(i<30?-24:-6.7)&&t<Mn+3.2)return"\u661F\u5149\u884C";if(i<-12&&t>-24&&i>-36)return"\u6D77\u904B\u5927\u5EC8 \xB7 \u524D\u5730";let[r,s]=Bn.inverse(n,e);return r>2&&r<53&&s>-532&&s<-454?"\u5C16\u6C99\u5480\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9":""}var qr=13745323,Ln=7693416,kn=11050386,ei=3486267,xi=16772044,Zl=[-1,1];function rf(n){let e=n.len;n.box(Mn/2,24.1,gi/2,Mn,48.2,gi,Ln,12429720,qr);for(let t=0;t<6;t++){let i=5.4+t*10.8;for(let r=0;r<4;r++)n.side(-.035,12.4+r*10.18,i,-10.8,10.19,"starWindow",r%2?14603473:15721945)}for(let t=0;t<=12;t++){let i=.26+t*(gi-.52)/12;n.box(-.18,27.75,i,.35,40.6,.53,Ln,qr),n.side(-.362,27.7,i,.033,40.58,"white",xi)}for(let t of Zl){let i=t<0?-.03:gi+.03;for(let r=0;r<4;r++)n.front(Mn/2,12.4+r*10.18,i,t*Mn,10.19,"starWindow",12630971);for(let r=0;r<2;r++)n.front(Mn/2,1.8+r*3.6,i,t*Mn,3.61,"curtain",9220294);n.front(Mn/2,4.42,i+t*.025,t*Mn,.96,"star")}n.box(-1.56,7.15,33.37,3.28,1.02,62.86,Ln,qr,kn),n.side(-3.22,6.74,33.37,62.85,.078,"white",Ln);for(let t=0;t<22;t++){let i=2+t*2.94;n.side(-3.23,7.14,i,.023,.99,"white",kn),n.floor(-1.72,6.627,i,3.01,.048,"white",Ln),n.floor(-2.28,6.61,i+1.3,.65,.65,"white",ei),n.floor(-2.28,6.6,i+1.3,.43,.43,"white",xi),n.floor(-2.28,6.57,i+1.3,2.29,2.29,"halo",16764036,.65),n.floor(-1.54,.037,i,6.5,5.9,"lit",16761731,.6)}n.box(-.34,10.73,1.4,.7,21.46,2.8,Ln,kn),n.side(-.71,13.48,1.4,-2.78,11.35,"starBanner"),n.side(-.72,5.38,1.4,-2.8,4.9,"white",3843486),n.side(-.74,4.25,1.4,-2.8,1.12,"beauty"),n.side(-.73,1.56,1.4,-2.8,3.19,"pharmacy",8766126),n.side(-.77,1.56,1.4,-2.8,3.19,"glazing",6272424,.73);for(let t=0;t<4;t++)n.box(-.78,1.55,.12+.86*t,.09,3.1,.048,ei);for(let t=0;t<3;t++)n.box(-.85,1.5*t+.09,1.4,.14,.09,2.79,kn);n.box(-.81,3.18,1.4,.22,.29,2.8,ei),n.side(-.97,3.16,1.4,2.74,.02,"white",xi),n.box(-.82,4.93,.05,.28,1.8,3.97,ei,kn),n.side(-.98,4.93,.05,3.89,1.71,"white",2368304),n.side(-1,4.99,.05,-3.77,.87,"arcade"),n.side(-1,4.31,.05,-3.82,.5,"star"),n.box(-.83,2.03,-1.69,.24,4.06,.24,Ln,kn),n.floor(-.85,.03,2.1,6.2,9.1,"shade",16777215,.6),n.side(-.49,10.11,8.29,-4.24,.81,"star");for(let t=0;t<12;t++)n.side(-.44,7.97,2.7+t*5.4,7.9,2.73,"halo",16759655,.27);n.side(-.03,1.83,5.93,-5.85,3.5,"diner",9861494);for(let t of[3.51,8.35]){n.box(-.79,3.33,t,1.58,6.66,.78,Ln,12161139);for(let i=1;i<31;i++)n.side(-1.596,.21*i,t,.78,.016,"white",8214853)}n.side(-1.11,5.23,5.94,-4.46,2.88,"arches"),n.box(-1.39,3.53,5.94,.77,1.01,4.99,1579037),n.floor(-1.88,.052,5.94,5.7,6.91,"halo",16748873,.21),n.side(-1.791,3.52,5.94,-5,1.02,"mcd"),n.floor(-1,3,5.95,1.87,4.45,"white",10885412),n.side(-.14,1.75,5.94,4.09,2.66,"glazing",6772323,.46);for(let t of[4.15,5.18,6.83,7.81])n.box(-.2,1.78,t,.1,2.55,.085,ei);n.box(-.21,2.79,5.96,.11,.124,3.73,ei),n.side(-.29,1.66,4.61,-.88,.96,"arches"),n.side(-.3,.96,4.61,.88,.4,"white",2499114);for(let t=0;t<3;t++)n.box(-1.24+.46*t,.083+.166*t,5.94,.46,.166,4.07,Ln,7430229,11441793),n.side(-1.48+.46*t,.164+t*.166,5.94,4.07,.017,"white",xi);n.box(-.72,1.05,7.39,.19,1.44,.75,ei),n.side(-.83,1.12,7.39,-.7,1.07,"diner"),n.floor(-1.68,.042,5.94,4.42,5.54,"lit",16744246,.68);for(let[t,i,r]of[["watsons",8.74,17.04],["cafe",17.04,24.1],["seven",24.1,33],["coffee",33,43],["star",43,54],["beauty",54,64.8]]){let s=r-i,o=(i+r)/2,a=t==="watsons",l=a?38041:t==="cafe"?14179106:2112320;n.side(-.12,5.16,o,-s,2.83,"curtain",7049871),n.side(-.44,1.61,o,-s,3.22,a?"pharmacy":"glass");for(let c of Zl)n.box(-.66,3.32,o+c*(s/2-.14),1.32,6.62,.28,Ln,kn),n.box(-.63,1.56,o+c*1.06,.4,3.12,.083,ei,xi),n.box(-.63,1.56,o+c*.12,.12,3.12,.042,ei),n.box(-.84,1.32,o+c*.2,.068,.62,.048,xi);n.side(-.518,1.57,o,-2.09,3.14,"glazing",3616825,.72),n.box(-.62,3.62,o,1.27,1,s-.29,ei,l),n.side(-1.27,3.63,o-(a?.85:0),-Math.min(a?4.95:5.39,s-.64),.91,t),n.side(-1.28,3.147,o,s-.29,.046,"white",a?16738131:xi),n.floor(-1,.033,o,3.6,s,"lit",a?6291450:16767633,.54),a&&(n.front(-1.51,3.69,i+.43,-.84,.94,"rx"),n.side(-.56,5.41,r-1.65,-6.76,1.95,"beauty"),n.side(-.58,2.93,r-2.07,3.6,.041,"white",15663096))}for(let[t,i]of Yl){n.box(t,.31,i,1.58,.62,1.58,Ln,kn,qr),n.box(t,2.49,i,.34,4.73,.32,4535864);for(let r=0;r<5;r++){let s=r*Math.PI/5;n.q(t,6.6,i,10.34*Math.cos(s),0,10.34*Math.sin(s),0,-9.89,0,"tree",13369262)}n.floor(t,.044,i,7.12,8.7,"shade",16777215,.84)}for(let t=0;t<6;t++){let i=4.6+t*10;n.floor(-8,.024,i,15.94,9.97,"stone",t%2?12692650:11971764),n.floor(-14.31,.028,i,.13,10,"white",12166811);for(let r=0;r<8;r++)n.floor(-14.29,.029,i+r*1.27-4.3,.32,.48,"white",6577249);n.floor(-.83,.032,i,6,12,"shade",16777215,.52),n.floor(-4,.039,i,7,12,"lit",16762006,.34)}$d(n),jt.place(n,e)}function $d(n){n.box(-5,3.67,-8.32,38,.22,4.38,Ln,9352624,8033428);for(let t of Zl)n.front(-5,3.69,-8.32+t*2.21,38,.33,"white",16770753);for(let t of ql)n.box(t,1.82,-8.32,.23,3.63,.23,10991281,7507343),n.box(t,.35,-8.32,.47,.7,.47,6907240,kn),n.box(t,3.42,-8.32,.21,.23,4.23,7239541),n.box(t-1,3.52,-8.32+.92,1.92,.068,.16,16774358),n.floor(t,3.47,-8.32+.92,5.44,2.1,"halo",16767652,.54),n.floor(t,.031,-8.32,6,4.5,"lit",12244188,.34);for(let t=0;t<=14;t++)n.box(-16+t*1.78,.53,-11.28,.08,1.06,.08,kn);for(let t of[.17,.56,1.07])n.box(-3.54,t,-11.28,25,.069,.074,10202036,xi);for(let t=0;t<7;t++)for(let i=0;i<2;i++)n.floor(-25+6*t,.018,-3.63-6*i,6.01,6.01,"stone",i?13025219:12105151);for(let t of[-.63,-5.65,-11.8])n.floor(-7,.023,t,42,.088,"white",13877412);n.box(16,4.93,-18,4,9.86,36,9669505,qr),n.side(13.96,3.8,-18,36,6.4,"white",2708313);for(let t=0;t<6;t++){let i=-3-6*t;n.side(13.92,2.01,i,-5.87,3.7,"glass",9941693),n.side(13.92,5.59,i,-5.87,3.26,"glazing",7331285,.47)}for(let t=0;t<=48;t++){let i=-t*.75;n.side(13.87,5.56,i,.082,3.39,"white",14411724),n.box(13.85,8.62,i,.61,2.36,.14,10327431,16772567)}for(let t of[3.9,7.36,9.84])n.box(13.62,t,-18,1.09,.24,36,kn,qr);for(let t=0;t<17;t++){let i=-1.1-2.1*t;n.side(14.49,11.13,i,.038,2.78,"white",xi),n.q(14.5,12.07,i+.45,0,-.16,.91,0,-.57,0,"white",t%2?12462651:16008761)}n.side(13.03,3.97,-5,-7.56,1,"hc")}var nt={time:2,mode:0,wind:.06,rain:0,wet:0,inside:!1,t:0},Jl=["07:30","13:00","18:35","21:00"],Kl=["\u6E05\u6668","\u65E5\u7167","\u9EC3\u660F","\u591C\u665A"],$l=["\u5929\u6674","\u843D\u96E8","\u5F37\u98A8","\u6A6B\u98A8\u6A6B\u96E8"];function jl(n,e){Object.assign(nt,{time:n,mode:e,wind:[.05,.24,1,1][e],rain:[0,.74,0,1][e],wet:[0,.98,.14,1][e]})}function sf(n,e){let[t,i]=Ot.inverse(n.x,n.z),[r,s]=Ft(n.x,n.z),[o,a]=kt.inverse(n.x,n.z);nt.inside=Math.abs(i)<11&&t>15&&t<65||r>-18&&r<36&&s>5&&s<299||Math.abs(o)<7.5&&a>0&&a<100,nt.t=e}function of(n){let e=n.getContext("2d"),t=Kt(961),i=!1,r=Array.from({length:610},()=>[t(),t(),.3+t()*.7]);return(s,o,a,l)=>{let{wind:c,rain:h,inside:f,t:u}=nt;if(f||!h&&c<.5){i&&e.clearRect(0,0,n.width,n.height),i=!1;return}i=!0,(n.width!==s||n.height!==o)&&(n.width=s,n.height=o),e.clearRect(0,0,s,o);let m=(.98*Math.sin(a+.85)+.16)*c,g=1+.27*Math.sin(u*2.56)+.19*Math.sin(u*1.17);if(h){e.strokeStyle="#deeaff66",e.lineWidth=.95,e.beginPath();let x=ct(Math.round(s*o/(l?3800:2300)*h),92,560);for(let p=0;p<x;p++){let[d,y,M]=r[p],v=u*M,T=(d+v*m*.86+1e3)%1*(s+120)-60,E=(y+v*1.83)%1*(o+90)-45;e.moveTo(T,E),e.lineTo(T+m*M*g*26,E+18*M)}e.stroke(),e.fillStyle="#94aacc13",e.fillRect(0,0,s,o)}if(c>.5)for(let x=0;x<33;x++){let[p,d,y]=r[x],M=(p+u*y*.5*(Math.sign(m)||1)+1e3)%1*s,v=o*(d+.068*Math.sin(x+u*4.3));e.fillStyle=x%2?"#c59644b8":"#8e9545b8",e.beginPath(),e.ellipse(M,v,8*y,2.9*y,u*4+x,0,6.29),e.fill()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ef=0,Cc=1,Af=2;var Rc=1,Cf=2,si=3,wi=0,hn=1,mn=2,Ci=0,yr=1,Ic=2,Pc=3,Lc=4,Rf=5,Gi=100,If=101,Pf=102,Lf=103,Df=104,Uf=200,Nf=201,Ff=202,Of=203,ia=204,ra=205,Bf=206,kf=207,zf=208,Vf=209,Hf=210,Gf=211,Wf=212,Xf=213,qf=214,Ca=0,Ra=1,Ia=2,Mr=3,Pa=4,La=5,Da=6,Ua=7,Dc=0,Yf=1,Zf=2,Ri=0,Jf=1,Kf=2,$f=3,jf=4,Qf=5,eu=6,tu=7;var Uc=300,Cr=301,Rr=302,Na=303,Fa=304,no=306,Sr=1e3,Hi=1001,sa=1002,pn=1003,nu=1004;var io=1005;var En=1006,Oa=1007;var Zi=1008;var oi=1009,Nc=1010,Fc=1011,us=1012,Ba=1013,Ji=1014,Wn=1015,ds=1016,ka=1017,za=1018,ps=1020,Oc=35902,Bc=35899,kc=1021,zc=1022,Fn=1023,as=1026,ms=1027,Va=1028,Ha=1029,Vc=1030,Ga=1031;var Wa=1033,ro=33776,so=33777,oo=33778,ao=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ja=36196,Ka=37492,$a=37496,ja=37808,Qa=37809,el=37810,tl=37811,nl=37812,il=37813,rl=37814,sl=37815,ol=37816,al=37817,ll=37818,cl=37819,hl=37820,fl=37821,ul=36492,dl=36494,pl=36495,ml=36283,gl=36284,xl=36285,_l=36286;var zs=2300,oa=2301,na=2302,Sc=2400,bc=2401,wc=2402;var iu=3200,ru=3201;var su=0,ou=1,Ii="",wn="srgb",br="srgb-linear",Vs="linear",ut="srgb";var _r=7680;var Tc=519,au=512,lu=513,cu=514,Hc=515,hu=516,fu=517,uu=518,du=519,Ec=35044,gs=35048;var Gc="300 es",Gn=2e3,Hs=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ql=Math.PI/180,aa=180/Math.PI;function lo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function jd(n,e){return(n%e+e)%e}function ec(n,e,t){return(1-t)*n+t*e}function Ds(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var lt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==u||c!==m||h!==g){let p=1-a,d=l*u+c*m+h*g+f*x,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let T=Math.sqrt(M),E=Math.atan2(T,d*y);p=Math.sin(p*E)/T,a=Math.sin(a*E)/T}let v=a*y;if(l=l*p+u*v,c=c*p+m*v,h=h*p+g*v,f=f*p+x*v,p===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+h*f+l*m-c*u,e[t+1]=l*g+h*u+c*f-a*m,e[t+2]=c*g+h*m+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"YXZ":this._x=u*h*f+c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"ZXY":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f-u*m*g;break;case"ZYX":this._x=u*h*f-c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f+u*m*g;break;case"YZX":this._x=u*h*f+c*m*g,this._y=c*m*f+u*h*g,this._z=c*h*g-u*m*f,this._w=c*h*f-u*m*g;break;case"XZY":this._x=u*h*f-c*m*g,this._y=c*m*f-u*h*g,this._z=c*h*g+u*m*f,this._w=c*h*f+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new W,af=new Ei,qe=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],m=i[5],g=i[8],x=r[0],p=r[3],d=r[6],y=r[1],M=r[4],v=r[7],T=r[2],E=r[5],C=r[8];return s[0]=o*x+a*y+l*T,s[3]=o*p+a*M+l*E,s[6]=o*d+a*v+l*C,s[1]=c*x+h*y+f*T,s[4]=c*p+h*M+f*E,s[7]=c*d+h*v+f*C,s[2]=u*x+m*y+g*T,s[5]=u*p+m*M+g*E,s[8]=u*d+m*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,m=c*s-o*l,g=t*f+i*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nc.makeScale(e,t)),this}rotate(e){return this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nc=new qe;function Wc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pu(){let n=Gs("canvas");return n.style.display="block",n}var lf={};function ls(n){n in lf||(lf[n]=!0,console.warn(n))}function mu(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var cf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ut&&(r.r=bi(r.r),r.g=bi(r.g),r.b=bi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(r.r=os(r.r),r.g=os(r.g),r.b=os(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ii?Vs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:e,whitePoint:i,transfer:Vs,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var rt=Qd();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yr,la=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yr===void 0&&(Yr=Gs("canvas")),Yr.width=e.width,Yr.height=e.height;let r=Yr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=bi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ic(r[o].image)):s.push(ic(r[o]))}else s=ic(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?la.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,rc=new W,cn=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hi,r=Hi,s=En,o=Zi,a=Fn,l=oi,c=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=lo(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sr:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sr:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Uc;cn.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(m+1)/2,T=(d+1)/2,E=(h+u)/4,C=(f+x)/4,U=(g+p)/4;return M>v&&M>T?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=E/i,s=C/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=U/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=C/s,r=U/s),this.set(i,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new cn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ca{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ws=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),Bo.subVectors(this.max,Us),Zr.subVectors(e.a,Us),Jr.subVectors(e.b,Us),Kr.subVectors(e.c,Us),Ni.subVectors(Jr,Zr),Fi.subVectors(Kr,Jr),pr.subVectors(Zr,Kr);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-pr.z,pr.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,pr.z,0,-pr.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-pr.y,pr.x,0];return!sc(t,Zr,Jr,Kr,Bo)||(t=[1,0,0,0,1,0,0,0,1],!sc(t,Zr,Jr,Kr,Bo))?!1:(ko.crossVectors(Ni,Fi),t=[ko.x,ko.y,ko.z],sc(t,Zr,Jr,Kr,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new W,new W,new W,new W,new W,new W,new W,new W],zn=new W,Oo=new ni,Zr=new W,Jr=new W,Kr=new W,Ni=new W,Fi=new W,pr=new W,Us=new W,Bo=new W,ko=new W,mr=new W;function sc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){mr.fromArray(n,s);let a=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var np=new ni,Ns=new W,oc=new W,Wi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):np.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ns,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(oc)),this.expandByPoint(Ns.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vi=new W,ac=new W,zo=new W,Oi=new W,lc=new W,Vo=new W,cc=new W,fa=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ac.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(ac);let s=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=Oi.dot(this.direction),l=-Oi.dot(zo),c=Oi.lengthSq(),h=Math.abs(1-o*o),f,u,m,g;if(h>0)if(f=o*l-a,u=o*a-l,g=s*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,m=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ac).addScaledVector(zo,u),m}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,r,s){lc.subVectors(t,e),Vo.subVectors(i,e),cc.crossVectors(lc,Vo);let o=this.direction.dot(cc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let l=a*this.direction.dot(Vo.crossVectors(Oi,Vo));if(l<0)return null;let c=a*this.direction.dot(lc.cross(Oi));if(c<0||l+c>o)return null;let h=-a*Oi.dot(cc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,r,s,o,a,l,c,h,f,u,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,u,m,g,x,p)}set(e,t,i,r,s,o,a,l,c,h,f,u,m,g,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/$r.setFromMatrixColumn(e,0).length(),s=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*h,m=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,m=l*f,g=c*h,x=c*f;t[0]=u+x*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,m=l*f,g=c*h,x=c*f;t[0]=u-x*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,m=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=g*c-m,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=g*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+g,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,rp)}lookAt(e,t,i){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Bi.crossVectors(i,Sn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Bi.crossVectors(i,Sn)),Bi.normalize(),Ho.crossVectors(Sn,Bi),r[0]=Bi.x,r[4]=Ho.x,r[8]=Sn.x,r[1]=Bi.y,r[5]=Ho.y,r[9]=Sn.y,r[2]=Bi.z,r[6]=Ho.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],y=i[3],M=i[7],v=i[11],T=i[15],E=r[0],C=r[4],U=r[8],b=r[12],S=r[1],I=r[5],D=r[9],N=r[13],O=r[2],V=r[6],G=r[10],ee=r[14],z=r[3],K=r[7],ie=r[11],oe=r[15];return s[0]=o*E+a*S+l*O+c*z,s[4]=o*C+a*I+l*V+c*K,s[8]=o*U+a*D+l*G+c*ie,s[12]=o*b+a*N+l*ee+c*oe,s[1]=h*E+f*S+u*O+m*z,s[5]=h*C+f*I+u*V+m*K,s[9]=h*U+f*D+u*G+m*ie,s[13]=h*b+f*N+u*ee+m*oe,s[2]=g*E+x*S+p*O+d*z,s[6]=g*C+x*I+p*V+d*K,s[10]=g*U+x*D+p*G+d*ie,s[14]=g*b+x*N+p*ee+d*oe,s[3]=y*E+M*S+v*O+T*z,s[7]=y*C+M*I+v*V+T*K,s[11]=y*U+M*D+v*G+T*ie,s[15]=y*b+M*N+v*ee+T*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],m=e[14],g=e[3],x=e[7],p=e[11],d=e[15];return g*(+s*l*f-r*c*f-s*a*u+i*c*u+r*a*m-i*l*m)+x*(+t*l*m-t*c*u+s*o*u-r*o*m+r*c*h-s*l*h)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*h-i*c*h)+d*(-r*a*h-t*l*f+t*a*u+r*o*f-i*o*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],m=e[11],g=e[12],x=e[13],p=e[14],d=e[15],y=f*p*c-x*u*c+x*l*m-a*p*m-f*l*d+a*u*d,M=g*u*c-h*p*c-g*l*m+o*p*m+h*l*d-o*u*d,v=h*x*c-g*f*c+g*a*m-o*x*m-h*a*d+o*f*d,T=g*f*l-h*x*l-g*a*u+o*x*u+h*a*p-o*f*p,E=t*y+i*M+r*v+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/E;return e[0]=y*C,e[1]=(x*u*s-f*p*s-x*r*m+i*p*m+f*r*d-i*u*d)*C,e[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*d+i*l*d)*C,e[3]=(f*l*s-a*u*s-f*r*c+i*u*c+a*r*m-i*l*m)*C,e[4]=M*C,e[5]=(h*p*s-g*u*s+g*r*m-t*p*m-h*r*d+t*u*d)*C,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*d-t*l*d)*C,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*m+t*l*m)*C,e[8]=v*C,e[9]=(g*f*s-h*x*s-g*i*m+t*x*m+h*i*d-t*f*d)*C,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*d+t*a*d)*C,e[11]=(h*a*s-o*f*s-h*i*c+t*f*c+o*i*m-t*a*m)*C,e[12]=T*C,e[13]=(h*x*r-g*f*r+g*i*u-t*x*u-h*i*p+t*f*p)*C,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*p-t*a*p)*C,e[15]=(o*f*r-h*a*r+h*i*l-t*f*l-o*i*u+t*a*u)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,m=s*h,g=s*f,x=o*h,p=o*f,d=a*f,y=l*c,M=l*h,v=l*f,T=i.x,E=i.y,C=i.z;return r[0]=(1-(x+d))*T,r[1]=(m+v)*T,r[2]=(g-M)*T,r[3]=0,r[4]=(m-v)*E,r[5]=(1-(u+d))*E,r[6]=(p+y)*E,r[7]=0,r[8]=(g+M)*C,r[9]=(p-y)*C,r[10]=(1-(u+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=$r.set(r[0],r[1],r[2]).length(),o=$r.set(r[4],r[5],r[6]).length(),a=$r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);let c=1/s,h=1/o,f=1/a;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,t.setFromRotationMatrix(Vn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Gn,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),m=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Gn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Hs)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Gn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),m=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Gn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Hs)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$r=new W,Vn=new _t,ip=new W(0,0,0),rp=new W(1,1,1),Bi=new W,Ho=new W,Sn=new W,ff=new _t,uf=new Ei,ii=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uf.setFromEuler(this),this.setFromQuaternion(uf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,df=new W,jr=new Ei,yi=new _t,Go=new W,Fs=new W,op=new W,ap=new Ei,pf=new W(1,0,0),mf=new W(0,1,0),gf=new W(0,0,1),xf={type:"added"},lp={type:"removed"},Qr={type:"childadded",child:null},hc={type:"childremoved",child:null},Nn=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new ii,i=new Ei,r=new W(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new qe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return df.copy(e).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Go.copy(e):Go.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Fs,Go,this.up):yi.lookAt(Go,Fs,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),jr.setFromRotationMatrix(yi),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Nn.DEFAULT_UP=new W(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new W,Mi=new W,fc=new W,Si=new W,es=new W,ts=new W,_f=new W,uc=new W,dc=new W,pc=new W,mc=new vt,gc=new vt,xc=new vt,Vi=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hn.subVectors(e,t),r.cross(Hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Hn.subVectors(r,t),Mi.subVectors(i,t),fc.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(Mi),l=Hn.dot(fc),c=Mi.dot(Mi),h=Mi.dot(fc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,m=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,i),xc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(mc,s.x),o.addScaledVector(gc,s.y),o.addScaledVector(xc,s.z),o}static isFrontFacing(e,t,i,r){return Hn.subVectors(i,t),Mi.subVectors(e,t),Hn.cross(Mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Hn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;es.subVectors(r,i),ts.subVectors(s,i),uc.subVectors(e,i);let l=es.dot(uc),c=ts.dot(uc);if(l<=0&&c<=0)return t.copy(i);dc.subVectors(e,r);let h=es.dot(dc),f=ts.dot(dc);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(es,o);pc.subVectors(e,s);let m=es.dot(pc),g=ts.dot(pc);if(g>=0&&m<=g)return t.copy(s);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ts,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return _f.subVectors(s,r),a=(f-h)/(f-h+(m-g)),t.copy(r).addScaledVector(_f,a);let d=1/(p+x+u);return o=x*d,a=u*d,t.copy(i).addScaledVector(es,o).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function _c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=jd(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=_c(o,s,e+1/3),this.g=_c(o,s,e),this.b=_c(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=wn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return rt.workingToColorSpace(en.copy(this),e),Math.round(Qe(en.r*255,0,255))*65536+Math.round(Qe(en.g*255,0,255))*256+Math.round(Qe(en.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(en.copy(this),t);let i=en.r,r=en.g,s=en.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=wn){rt.workingToColorSpace(en.copy(this),e);let t=en.r,i=en.g,r=en.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Wo);let i=ec(ki.h,Wo.h,t),r=ec(ki.s,Wo.s,t),s=ec(ki.l,Wo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ht;ht.NAMES=gu;var cp=0,wr=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=yr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=ra,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ia&&(i.blendSrc=this.blendSrc),this.blendDst!==ra&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qs=class extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new W,Xo=new lt,hp=0,dn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ec,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ds(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ds(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ds(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ds(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),r=un(r,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ec&&(e.usage=this.usage),e}};var Ys=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zs=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Tn=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},fp=0,Dn=new _t,vc=new Nn,ns=new W,bn=new ni,Os=new ni,Wt=new W,ri=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wc(e)?Zs:Ys)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tn(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(bn.min,Os.min),bn.expandByPoint(Wt),Wt.addVectors(bn.max,Os.max),bn.expandByPoint(Wt)):(bn.expandByPoint(Os.min),bn.expandByPoint(Os.max))}bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Wt.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(e,c),Wt.add(ns)),r=Math.max(r,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new W,l[U]=new W;let c=new W,h=new W,f=new W,u=new lt,m=new lt,g=new lt,x=new W,p=new W;function d(U,b,S){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),u.fromBufferAttribute(s,U),m.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),h.sub(c),f.sub(c),m.sub(u),g.sub(u);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(I),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(I),a[U].add(x),a[b].add(x),a[S].add(x),l[U].add(p),l[b].add(p),l[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,b=y.length;U<b;++U){let S=y[U],I=S.start,D=S.count;for(let N=I,O=I+D;N<O;N+=3)d(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new W,v=new W,T=new W,E=new W;function C(U){T.fromBufferAttribute(r,U),E.copy(T);let b=a[U];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(E,b);let I=v.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,I)}for(let U=0,b=y.length;U<b;++U){let S=y[U],I=S.start,D=S.count;for(let N=I,O=I+D;N<O;N+=3)C(e.getX(N+0)),C(e.getX(N+1)),C(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(e)for(let u=0,m=e.count;u<m;u+=3){let g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let d=0;d<h;d++)u[g++]=c[m++]}return new dn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=e(u,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vf=new _t,gr=new fa,qo=new Wi,yf=new W,Yo=new W,Zo=new W,Jo=new W,yc=new W,Ko=new W,Mf=new W,$o=new W,nn=class extends Nn{constructor(e=new ri,t=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(yc.fromBufferAttribute(f,e),o?Ko.addScaledVector(yc,h):Ko.addScaledVector(yc.sub(t),h))}t.add(Ko)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(s),gr.copy(e.ray).recast(e.near),!(qo.containsPoint(gr.origin)===!1&&(gr.intersectSphere(qo,yf)===null||gr.origin.distanceToSquared(yf)>(e.far-e.near)**2))&&(vf.copy(s).invert(),gr.copy(e.ray).applyMatrix4(vf),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,T=M;v<T;v+=3){let E=a.getX(v),C=a.getX(v+1),U=a.getX(v+2);r=jo(this,d,e,i,c,h,f,E,C,U),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let y=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);r=jo(this,o,e,i,c,h,f,y,M,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],d=o[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,T=M;v<T;v+=3){let E=v,C=v+1,U=v+2;r=jo(this,d,e,i,c,h,f,E,C,U),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let y=p,M=p+1,v=p+2;r=jo(this,o,e,i,c,h,f,y,M,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function up(n,e,t,i,r,s,o,a){let l;if(e.side===hn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===wi,a),l===null)return null;$o.copy(a),$o.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:n}}function jo(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Yo),n.getVertexPosition(l,Zo),n.getVertexPosition(c,Jo);let h=up(n,e,t,i,Yo,Zo,Jo,Mf);if(h){let f=new W;Vi.getBarycoord(Mf,Yo,Zo,Jo,f),r&&(h.uv=Vi.getInterpolatedAttribute(r,a,l,c,f,new lt)),s&&(h.uv1=Vi.getInterpolatedAttribute(s,a,l,c,f,new lt)),o&&(h.normal=Vi.getInterpolatedAttribute(o,a,l,c,f,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new W,materialIndex:0};Vi.getNormal(Yo,Zo,Jo,u.normal),h.face=u,h.barycoord=f}return h}var hs=class n extends ri{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Tn(c,3)),this.setAttribute("normal",new Tn(h,3)),this.setAttribute("uv",new Tn(f,2));function g(x,p,d,y,M,v,T,E,C,U,b){let S=v/C,I=T/U,D=v/2,N=T/2,O=E/2,V=C+1,G=U+1,ee=0,z=0,K=new W;for(let ie=0;ie<G;ie++){let oe=ie*I-N;for(let Ue=0;Ue<V;Ue++){let st=Ue*S-D;K[x]=st*y,K[p]=oe*M,K[d]=O,c.push(K.x,K.y,K.z),K[x]=0,K[p]=0,K[d]=E>0?1:-1,h.push(K.x,K.y,K.z),f.push(Ue/C),f.push(1-ie/U),ee+=1}}for(let ie=0;ie<U;ie++)for(let oe=0;oe<C;oe++){let Ue=u+oe+V*ie,st=u+oe+V*(ie+1),et=u+(oe+1)+V*(ie+1),je=u+(oe+1)+V*ie;l.push(Ue,st,je),l.push(st,et,je),z+=6}a.addGroup(m,z,b),m+=z,u+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ir(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=Ir(n[t]);for(let r in i)e[r]=i[r]}return e}function dp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var xu={clone:Ir,merge:sn},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Js=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new W,Sf=new lt,bf=new lt,tn=class extends Js{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=aa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,bf),t.subVectors(bf,Sf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ql*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,rs=1,ua=class extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tn(is,rs,e,t);r.layers=this.layers,this.add(r);let s=new tn(is,rs,e,t);s.layers=this.layers,this.add(s);let o=new tn(is,rs,e,t);o.layers=this.layers,this.add(o);let a=new tn(is,rs,e,t);a.layers=this.layers,this.add(a);let l=new tn(is,rs,e,t);l.layers=this.layers,this.add(l);let c=new tn(is,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ks=class extends cn{constructor(e=[],t=Cr,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ks(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hs(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Ci});s.uniforms.tEquirect.value=t;let o=new nn(r,s),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=En),new ua(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},vr=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var $s=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var pa=class extends cn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=pn,h=pn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends dn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new _t,wf=new _t,Qo=[],Tf=new ni,xp=new _t,Bs=new nn,ks=new Wi,Tr=class extends nn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ni),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),Tf.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),ks.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(i),e.ray.intersectsSphere(ks)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ss),wf.multiplyMatrices(i,ss),Bs.matrixWorld=wf,Bs.raycast(e,Qo);for(let o=0,a=Qo.length;o<a;o++){let l=Qo[o];l.instanceId=s,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new pa(new Float32Array(r*this.count),r,this.count,Va,Wn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mc=new W,_p=new W,vp=new qe,ti=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mc.subVectors(i,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vp.getNormalMatrix(e),r=this.coplanarPoint(Mc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new Wi,yp=new lt(.5,.5),ea=new W,js=class{constructor(e=new ti,t=new ti,i=new ti,r=new ti,s=new ti,o=new ti){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],m=s[7],g=s[8],x=s[9],p=s[10],d=s[11],y=s[12],M=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-o,m-h,d-g,T-y).normalize(),r[1].setComponents(c+o,m+h,d+g,T+y).normalize(),r[2].setComponents(c+a,m+f,d+x,T+M).normalize(),r[3].setComponents(c-a,m-f,d-x,T-M).normalize(),i)r[4].setComponents(l,u,p,v).normalize(),r[5].setComponents(c-l,m-u,d-p,T-v).normalize();else if(r[4].setComponents(c-l,m-u,d-p,T-v).normalize(),t===Gn)r[5].setComponents(c+l,m+u,d+p,T+v).normalize();else if(t===Hs)r[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=yp.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ea.x=r.normal.x>0?e.max.x:e.min.x,ea.y=r.normal.y>0?e.max.y:e.min.y,ea.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Er=class extends cn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qs=class extends cn{constructor(e,t,i=Ji,r,s,o,a=pn,l=pn,c,h=as,f=1){if(h!==as&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xi=class n extends ri{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,u=t/l,m=[],g=[],x=[],p=[];for(let d=0;d<h;d++){let y=d*u-o;for(let M=0;M<c;M++){let v=M*f-s;g.push(v,-y,0),x.push(0,0,1),p.push(M/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let M=y+c*d,v=y+c*(d+1),T=y+1+c*(d+1),E=y+1+c*d;m.push(M,v,E),m.push(v,T,E)}this.setIndex(m),this.setAttribute("position",new Tn(g,3)),this.setAttribute("normal",new Tn(x,3)),this.setAttribute("uv",new Tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ma=class extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ga=class extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Mp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ar=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xa=class extends Ar{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:s=e,a=2*t-i;break;case wc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=e,l=2*i-t;break;case wc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,d=-u*p+2*u*x-u*g,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-m)*p+(1.5+m)*x+.5*g,v=m*p-m*x;for(let T=0;T!==a;++T)s[T]=d*o[h+T]+y*o[c+T]+M*o[l+T]+v*o[f+T];return s}},_a=class extends Ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},va=class extends Ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Mp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,u=f-i,m=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[u+g]||x!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let m=0;m!==i;++m)t[u+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=oa;var qi=class extends An{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=zs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};ya.prototype.ValueTypeName="color";var Ma=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};Ma.prototype.ValueTypeName="number";var Sa=class extends Ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ei.slerpFlat(s,0,o,c-a,o,c,l);return s}},to=class extends An{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends An{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=zs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends An{constructor(e,t,i,r){super(e,t,i,r)}};ba.prototype.ValueTypeName="vector";var wa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_u=new wa,Ta=class{constructor(e){this.manager=e!==void 0?e:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=class extends Js{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Aa=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qc="\\[\\]\\.:\\/",Sp=new RegExp("["+qc+"]","g"),Yc="[^"+qc+"]",bp="[^"+qc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Yc),Tp=/(WCOD+)?/.source.replace("WCOD",bp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),Cp=new RegExp("^"+wp+Tp+Ep+Ap+"$"),Rp=["material","materials","bones","map"],Ac=class{constructor(e,t,i){let r=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Rp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Ac;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);function Zc(n,e,t,i){let r=Ip(i);switch(t){case kc:return n*e;case Va:return n*e/r.components*r.byteLength;case Ha:return n*e/r.components*r.byteLength;case Vc:return n*e*2/r.components*r.byteLength;case Ga:return n*e*2/r.components*r.byteLength;case zc:return n*e*3/r.components*r.byteLength;case Fn:return n*e*4/r.components*r.byteLength;case Wa:return n*e*4/r.components*r.byteLength;case ro:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:case Za:return Math.max(n,16)*Math.max(e,8)/4;case Xa:case Ya:return Math.max(n,8)*Math.max(e,8)/2;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case dl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(n){switch(n){case oi:case Nc:return{byteLength:1,components:1};case us:case Fc:case ds:return{byteLength:2,components:1};case ka:case za:return{byteLength:2,components:4};case Ji:case Ba:case Wn:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hu(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Lp(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<f.length;m++){let g=f[u],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,g=f.length;m<g;m++){let x=f[m];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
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
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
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
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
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
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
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
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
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
			mip = - 2.0 * log2( 1.16 * roughness );		}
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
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
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pm=`struct PhysicalMaterial {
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
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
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
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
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
	float alpha = pow2( roughness );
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
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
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
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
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
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lm=`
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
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
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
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
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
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
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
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
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif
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
#endif`,x0=`float getShadowMask() {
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
	#endif
	return shadow;
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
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
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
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
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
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
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,e1=`#define PHONG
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
}`,t1=`#define PHONG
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
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n1=`#define STANDARD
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
}`,i1=`#define STANDARD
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
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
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
}`,r1=`#define TOON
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
}`,s1=`#define TOON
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
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 color;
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
}`,h1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Dp,alphahash_pars_fragment:Up,alphamap_fragment:Np,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:kp,aomap_pars_fragment:zp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:$p,color_fragment:jp,color_pars_fragment:Qp,color_pars_vertex:em,color_vertex:tm,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:rm,displacementmap_pars_vertex:sm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:fm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:bm,lights_pars_begin:wm,lights_toon_fragment:Em,lights_toon_pars_fragment:Am,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:km,map_pars_fragment:zm,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:$m,normal_pars_fragment:jm,normal_pars_vertex:Qm,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:s0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:f0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:y0,skinnormal_vertex:M0,specularmap_fragment:S0,specularmap_pars_fragment:b0,tonemapping_fragment:w0,tonemapping_pars_fragment:T0,transmission_fragment:E0,transmission_pars_fragment:A0,uv_pars_fragment:C0,uv_pars_vertex:R0,uv_vertex:I0,worldpos_vertex:P0,background_vert:L0,background_frag:D0,backgroundCube_vert:U0,backgroundCube_frag:N0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:k0,distanceRGBA_vert:z0,distanceRGBA_frag:V0,equirect_vert:H0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:$0,meshnormal_vert:j0,meshnormal_frag:Q0,meshphong_vert:e1,meshphong_frag:t1,meshphysical_vert:n1,meshphysical_frag:i1,meshtoon_vert:r1,meshtoon_frag:s1,points_vert:o1,points_frag:a1,shadow_vert:l1,shadow_frag:c1,sprite_vert:h1,sprite_frag:f1},ge={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ai={basic:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:sn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:sn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:sn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ht(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:sn([ge.points,ge.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:sn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:sn([ge.common,ge.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:sn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:sn([ge.sprite,ge.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:sn([ge.common,ge.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:sn([ge.lights,ge.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};ai.physical={uniforms:sn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var vl={r:0,b:0,g:0},Pr=new ii,u1=new _t;function d1(n,e,t,i,r,s,o){let a=new ht(0),l=s===!0?0:1,c,h,f=null,u=0,m=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,T=g(M);T===null?d(a,l):T&&T.isColor&&(d(T,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===no)?(h===void 0&&(h=new nn(new hs(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ir(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Pr.copy(v.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(u1.makeRotationFromEuler(Pr)),h.material.toneMapped=rt.getTransfer(T.colorSpace)!==ut,(f!==T||u!==T.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,m=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new nn(new Xi(2,2),new rn({name:"BackgroundMaterial",uniforms:Ir(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=rt.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,v){M.getRGB(vl,Xc(n)),i.buffers.color.setClear(vl.r,vl.g,vl.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:x,addToRenderList:p,dispose:y}}function p1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(S,I,D,N,O){let V=!1,G=f(N,D,I);s!==G&&(s=G,c(s.object)),V=m(S,N,D,O),V&&g(S,N,D,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(S,I,D,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,I,D){let N=D.wireframe===!0,O=i[S.id];O===void 0&&(O={},i[S.id]=O);let V=O[I.id];V===void 0&&(V={},O[I.id]=V);let G=V[N];return G===void 0&&(G=u(l()),V[N]=G),G}function u(S){let I=[],D=[],N=[];for(let O=0;O<t;O++)I[O]=0,D[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:N,object:S,attributes:{},index:null}}function m(S,I,D,N){let O=s.attributes,V=I.attributes,G=0,ee=D.getAttributes();for(let z in ee)if(ee[z].location>=0){let ie=O[z],oe=V[z];if(oe===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),ie===void 0||ie.attribute!==oe||oe&&ie.data!==oe.data)return!0;G++}return s.attributesNum!==G||s.index!==N}function g(S,I,D,N){let O={},V=I.attributes,G=0,ee=D.getAttributes();for(let z in ee)if(ee[z].location>=0){let ie=V[z];ie===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));let oe={};oe.attribute=ie,ie&&ie.data&&(oe.data=ie.data),O[z]=oe,G++}s.attributes=O,s.attributesNum=G,s.index=N}function x(){let S=s.newAttributes;for(let I=0,D=S.length;I<D;I++)S[I]=0}function p(S){d(S,0)}function d(S,I){let D=s.newAttributes,N=s.enabledAttributes,O=s.attributeDivisors;D[S]=1,N[S]===0&&(n.enableVertexAttribArray(S),N[S]=1),O[S]!==I&&(n.vertexAttribDivisor(S,I),O[S]=I)}function y(){let S=s.newAttributes,I=s.enabledAttributes;for(let D=0,N=I.length;D<N;D++)I[D]!==S[D]&&(n.disableVertexAttribArray(D),I[D]=0)}function M(S,I,D,N,O,V,G){G===!0?n.vertexAttribIPointer(S,I,D,O,V):n.vertexAttribPointer(S,I,D,N,O,V)}function v(S,I,D,N){x();let O=N.attributes,V=D.getAttributes(),G=I.defaultAttributeValues;for(let ee in V){let z=V[ee];if(z.location>=0){let K=O[ee];if(K===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),K!==void 0){let ie=K.normalized,oe=K.itemSize,Ue=e.get(K);if(Ue===void 0)continue;let st=Ue.buffer,et=Ue.type,je=Ue.bytesPerElement,J=et===n.INT||et===n.UNSIGNED_INT||K.gpuType===Ba;if(K.isInterleavedBufferAttribute){let te=K.data,xe=te.stride,Pe=K.offset;if(te.isInstancedInterleavedBuffer){for(let Z=0;Z<z.locationSize;Z++)d(z.location+Z,te.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Z=0;Z<z.locationSize;Z++)p(z.location+Z);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Z=0;Z<z.locationSize;Z++)M(z.location+Z,oe/z.locationSize,et,ie,xe*je,(Pe+oe/z.locationSize*Z)*je,J)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<z.locationSize;te++)d(z.location+te,K.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<z.locationSize;te++)p(z.location+te);n.bindBuffer(n.ARRAY_BUFFER,st);for(let te=0;te<z.locationSize;te++)M(z.location+te,oe/z.locationSize,et,ie,oe*je,oe/z.locationSize*te*je,J)}}else if(G!==void 0){let ie=G[ee];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(z.location,ie);break;case 3:n.vertexAttrib3fv(z.location,ie);break;case 4:n.vertexAttrib4fv(z.location,ie);break;default:n.vertexAttrib1fv(z.location,ie)}}}}y()}function T(){U();for(let S in i){let I=i[S];for(let D in I){let N=I[D];for(let O in N)h(N[O].object),delete N[O];delete I[D]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let D in I){let N=I[D];for(let O in N)h(N[O].object),delete N[O];delete I[D]}delete i[S.id]}function C(S){for(let I in i){let D=i[I];if(D[S.id]===void 0)continue;let N=D[S.id];for(let O in N)h(N[O].object),delete N[O];delete D[S.id]}}function U(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function m1(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];t.update(m,i,1)}function l(c,h,f,u){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function g1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Fn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==oi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!U)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function x1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ti,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||i!==0||r;return r=u,i=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{let y=s?0:i,M=y*4,v=d.clippingState||null;l.value=v,v=h(g,u,M,m);for(let T=0;T!==M;++T)v[T]=t[T];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,m,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=m+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,v=m;M!==x;++M,v+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function _1(n){let e=new WeakMap;function t(o,a){return a===Na?o.mapping=Cr:a===Fa&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Na||a===Fa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new da(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var _s=4,vu=[.125,.215,.35,.446,.526,.582],Ur=20,Jc=new Ea,yu=new ht,Kc=null,$c=0,jc=0,Qc=!1,Dr=(1+Math.sqrt(5))/2,xs=1/Dr,Mu=[new W(-Dr,xs,0),new W(Dr,xs,0),new W(-xs,0,Dr),new W(xs,0,Dr),new W(0,Dr,-xs),new W(0,Dr,xs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],v1=new W,Sl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=v1}=s;Kc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,$c,jc),this._renderer.xr.enabled=Qc,e.scissorTest=!1,yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cr||e.mapping===Rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:ds,format:Fn,colorSpace:br,depthBuffer:!1},r=Su(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y1(s)),this._blurMaterial=M1(s,e,t)}return r}_compileMaterial(e){let t=new nn(this._lodPlanes[0],e);this._renderer.compile(t,Jc)}_sceneToCubeUV(e,t,i,r,s){let l=new tn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(yu),f.toneMapping=Ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new qs({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),p=new nn(new hs,x),d=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,d=!0):(x.color.copy(yu),d=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let T=this._cubeSize;yl(r,v*T,M>2?T:0,T,T),f.setRenderTarget(r),d&&f.render(p,l),f.render(e,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=u,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Cr||e.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new nn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;yl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Jc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mu[(r-s-1)%Mu.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new nn(this._lodPlanes[r],c),u=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ur-1),x=s/g,p=isFinite(s)?1+Math.floor(h*x):Ur;p>Ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ur}`);let d=[],y=0;for(let C=0;C<Ur;++C){let U=C/x,b=Math.exp(-U*U/2);d.push(b),C===0?y+=b:C<p&&(y+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;let v=this._sizeLods[r],T=3*v*(r>M-_s?r-M+_s:0),E=4*(this._cubeSize-v);yl(t,T,E,3*v,2*v),l.setRenderTarget(t),l.render(f,Jc)}};function y1(n){let e=[],t=[],i=[],r=n,s=n-_s+1+vu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-_s?l=vu[o-n+_s-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,x=3,p=2,d=1,y=new Float32Array(x*g*m),M=new Float32Array(p*g*m),v=new Float32Array(d*g*m);for(let E=0;E<m;E++){let C=E%3*2/3-1,U=E>2?0:-1,b=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];y.set(b,x*g*E),M.set(u,p*g*E);let S=[E,E,E,E,E,E];v.set(S,d*g*E)}let T=new ri;T.setAttribute("position",new dn(y,x)),T.setAttribute("uv",new dn(M,p)),T.setAttribute("faceIndex",new dn(v,d)),e.push(T),r>_s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Su(n,e,t){let i=new Un(n,e,t);return i.texture.mapping=no,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function M1(n,e,t){let i=new Float32Array(Ur),r=new W(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function bu(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function wu(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function S1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Na||l===Fa,h=l===Cr||l===Rr;if(c||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Sl(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new Sl(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function b1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function w1(n,e,t,i){let r={},s=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];let m=s.get(u);m&&(e.remove(m),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER)}function c(f){let u=[],m=f.index,g=f.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let M=0,v=y.length;M<v;M+=3){let T=y[M+0],E=y[M+1],C=y[M+2];u.push(T,E,E,C,C,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let T=M+0,E=M+1,C=M+2;u.push(T,E,E,C,C,T)}}else return;let p=new(Wc(u)?Zs:Ys)(u,1);p.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,p)}function h(f){let u=s.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function T1(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,m){n.drawElements(i,m,s,u*o),t.update(m,i,1)}function c(u,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,u*o,g),t.update(m,i,g))}function h(u,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,u,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,i,1)}function f(u,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)c(u[d]/o,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,u,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=m[y]*x[y];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function E1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function A1(n,e,t){let i=new WeakMap,r=new vt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*T*4*f),C=new Ws(E,v,T,f);C.type=Wn,C.needsUpdate=!0;let U=M*4;for(let S=0;S<f;S++){let I=p[S],D=d[S],N=y[S],O=v*T*4*S;for(let V=0;V<I.count;V++){let G=V*U;m===!0&&(r.fromBufferAttribute(I,V),E[O+G+0]=r.x,E[O+G+1]=r.y,E[O+G+2]=r.z,E[O+G+3]=0),g===!0&&(r.fromBufferAttribute(D,V),E[O+G+4]=r.x,E[O+G+5]=r.y,E[O+G+6]=r.z,E[O+G+7]=0),x===!0&&(r.fromBufferAttribute(N,V),E[O+G+8]=r.x,E[O+G+9]=r.y,E[O+G+10]=r.z,E[O+G+11]=N.itemSize===4?r.w:1)}}u={count:f,texture:C,size:new lt(v,T)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function C1(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Gu=new cn,Tu=new Qs(1,1),Wu=new Ws,Xu=new ha,qu=new Ks,Eu=[],Au=[],Cu=new Float32Array(16),Ru=new Float32Array(9),Iu=new Float32Array(4);function ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Eu[r];if(s===void 0&&(s=new Float32Array(r),Eu[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wl(n,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function P1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function D1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Iu.set(i),n.uniformMatrix2fv(this.addr,!1,Iu),Ht(t,i)}}function U1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Ru.set(i),n.uniformMatrix3fv(this.addr,!1,Ru),Ht(t,i)}}function N1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),Ht(t,i)}}function F1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function z1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function H1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function W1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Tu.compareFunction=Hc,s=Tu):s=Gu,t.setTexture2D(e||s,r)}function X1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xu,r)}function q1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||qu,r)}function Y1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wu,r)}function Z1(n){switch(n){case 5126:return R1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return k1;case 5125:return z1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function J1(n,e){n.uniform1fv(this.addr,e)}function K1(n,e){let t=ys(e,this.size,2);n.uniform2fv(this.addr,t)}function $1(n,e){let t=ys(e,this.size,3);n.uniform3fv(this.addr,t)}function j1(n,e){let t=ys(e,this.size,4);n.uniform4fv(this.addr,t)}function Q1(n,e){let t=ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eg(n,e){let t=ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tg(n,e){let t=ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ng(n,e){n.uniform1iv(this.addr,e)}function ig(n,e){n.uniform2iv(this.addr,e)}function rg(n,e){n.uniform3iv(this.addr,e)}function sg(n,e){n.uniform4iv(this.addr,e)}function og(n,e){n.uniform1uiv(this.addr,e)}function ag(n,e){n.uniform2uiv(this.addr,e)}function lg(n,e){n.uniform3uiv(this.addr,e)}function cg(n,e){n.uniform4uiv(this.addr,e)}function hg(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Gu,s[o])}function fg(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xu,s[o])}function ug(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qu,s[o])}function dg(n,e,t){let i=this.cache,r=e.length,s=wl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wu,s[o])}function pg(n){switch(n){case 5126:return J1;case 35664:return K1;case 35665:return $1;case 35666:return j1;case 35674:return Q1;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return rg;case 35669:case 35673:return sg;case 5125:return og;case 36294:return ag;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}var th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z1(t.type)}},nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Pu(n,e){n.seq.push(e),n.map[e.id]=e}function mg(n,e,t){let i=n.name,r=i.length;for(eh.lastIndex=0;;){let s=eh.exec(i),o=eh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Pu(t,c===void 0?new th(a,n,e):new nh(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new ih(a),Pu(t,f)),t=f}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);mg(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Lu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gg=37297,xg=0;function _g(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Du=new qe;function vg(n){rt._getMatrix(Du,rt.workingColorSpace,n);let e=`mat3( ${Du.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case Vs:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Uu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_g(n.getShaderSource(e),a)}else return s}function yg(n,e){let t=vg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mg(n,e){let t;switch(e){case Jf:t="Linear";break;case Kf:t="Reinhard";break;case $f:t="Cineon";break;case jf:t="ACESFilmic";break;case eu:t="AgX";break;case tu:t="Neutral";break;case Qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new W;function Sg(){rt.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function wg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function co(n){return n!==""}function Nu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(Eg,Cg)}var Ag=new Map;function Cg(n,e){let t=Ze[e];if(t===void 0){let i=Ag.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}var Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(Rg,Ig)}function Ig(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function Lg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Rr:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rr:e="ENVMAP_MODE_REFRACTION";break}return e}function Ug(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Yf:e="ENVMAP_BLENDING_MIX";break;case Zf:e="ENVMAP_BLENDING_ADD";break}return e}function Ng(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Fg(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Pg(t),c=Lg(t),h=Dg(t),f=Ug(t),u=Ng(t),m=bg(t),g=wg(s),x=r.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),d.length>0&&(d+=`
`)):(p=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),d=[Bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),Sg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),o=rh(o),o=Nu(o,t),o=Fu(o,t),a=rh(a),a=Nu(a,t),a=Fu(a,t),o=Ou(o),a=Ou(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=y+p+o,v=y+d+a,T=Lu(r,r.VERTEX_SHADER,M),E=Lu(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(I){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(T)||"",O=r.getShaderInfoLog(E)||"",V=D.trim(),G=N.trim(),ee=O.trim(),z=!0,K=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,E);else{let ie=Uu(r,T,"vertex"),oe=Uu(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+ie+`
`+oe)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||ee==="")&&(K=!1);K&&(I.diagnostics={runnable:z,programLog:V,vertexShader:{log:G,prefix:p},fragmentShader:{log:ee,prefix:d}})}r.deleteShader(T),r.deleteShader(E),U=new vs(r,x),b=Tg(r,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,gg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var Og=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new oh(e),t.set(e,i)),i}},oh=class{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}};function Bg(n,e,t,i,r,s,o){let a=new Xs,l=new sh,c=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,I,D,N){let O=D.fog,V=N.geometry,G=b.isMeshStandardMaterial?D.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),z=ee&&ee.mapping===no?ee.image.height:null,K=g[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=ie!==void 0?ie.length:0,Ue=0;V.morphAttributes.position!==void 0&&(Ue=1),V.morphAttributes.normal!==void 0&&(Ue=2),V.morphAttributes.color!==void 0&&(Ue=3);let st,et,je,J;if(K){let tt=ai[K];st=tt.vertexShader,et=tt.fragmentShader}else st=b.vertexShader,et=b.fragmentShader,l.update(b),je=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let te=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Pe=N.isInstancedMesh===!0,Z=N.isBatchedMesh===!0,j=!!b.map,pe=!!b.matcap,R=!!ee,Ge=!!b.aoMap,Me=!!b.lightMap,Re=!!b.bumpMap,me=!!b.normalMap,We=!!b.displacementMap,fe=!!b.emissiveMap,Be=!!b.metalnessMap,Ke=!!b.roughnessMap,it=b.anisotropy>0,A=b.clearcoat>0,_=b.dispersion>0,k=b.iridescence>0,q=b.sheen>0,$=b.transmission>0,H=it&&!!b.anisotropyMap,ve=A&&!!b.clearcoatMap,ce=A&&!!b.clearcoatNormalMap,we=A&&!!b.clearcoatRoughnessMap,Se=k&&!!b.iridescenceMap,ne=k&&!!b.iridescenceThicknessMap,he=q&&!!b.sheenColorMap,Ne=q&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,de=!!b.specularColorMap,Ve=!!b.specularIntensityMap,L=$&&!!b.transmissionMap,se=$&&!!b.thicknessMap,ue=!!b.gradientMap,be=!!b.alphaMap,ae=b.alphaTest>0,Q=!!b.alphaHash,Ae=!!b.extensions,He=Ri;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(He=n.toneMapping);let ft={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:st,fragmentShader:et,defines:b.defines,customVertexShaderID:je,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Z,batchingColor:Z&&N._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&N.instanceColor!==null,instancingMorph:Pe&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:br,alphaToCoverage:!!b.alphaToCoverage,map:j,matcap:pe,envMap:R,envMapMode:R&&ee.mapping,envMapCubeUVHeight:z,aoMap:Ge,lightMap:Me,bumpMap:Re,normalMap:me,displacementMap:u&&We,emissiveMap:fe,normalMapObjectSpace:me&&b.normalMapType===ou,normalMapTangentSpace:me&&b.normalMapType===su,metalnessMap:Be,roughnessMap:Ke,anisotropy:it,anisotropyMap:H,clearcoat:A,clearcoatMap:ve,clearcoatNormalMap:ce,clearcoatRoughnessMap:we,dispersion:_,iridescence:k,iridescenceMap:Se,iridescenceThicknessMap:ne,sheen:q,sheenColorMap:he,sheenRoughnessMap:Ne,specularMap:Ce,specularColorMap:de,specularIntensityMap:Ve,transmission:$,transmissionMap:L,thicknessMap:se,gradientMap:ue,opaque:b.transparent===!1&&b.blending===yr&&b.alphaToCoverage===!1,alphaMap:be,alphaTest:ae,alphaHash:Q,combine:b.combine,mapUv:j&&x(b.map.channel),aoMapUv:Ge&&x(b.aoMap.channel),lightMapUv:Me&&x(b.lightMap.channel),bumpMapUv:Re&&x(b.bumpMap.channel),normalMapUv:me&&x(b.normalMap.channel),displacementMapUv:We&&x(b.displacementMap.channel),emissiveMapUv:fe&&x(b.emissiveMap.channel),metalnessMapUv:Be&&x(b.metalnessMap.channel),roughnessMapUv:Ke&&x(b.roughnessMap.channel),anisotropyMapUv:H&&x(b.anisotropyMap.channel),clearcoatMapUv:ve&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:he&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&x(b.sheenRoughnessMap.channel),specularMapUv:Ce&&x(b.specularMap.channel),specularColorMapUv:de&&x(b.specularColorMap.channel),specularIntensityMapUv:Ve&&x(b.specularIntensityMap.channel),transmissionMapUv:L&&x(b.transmissionMap.channel),thicknessMapUv:se&&x(b.thicknessMap.channel),alphaMapUv:be&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(me||it),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(j||be),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:j&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:fe&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ae&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&b.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function d(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=g[b.type],I;if(S){let D=ai[S];I=xu.clone(D.uniforms)}else I=b.uniforms;return I}function T(b,S){let I;for(let D=0,N=h.length;D<N;D++){let O=h[D];if(O.cacheKey===S){I=O,++I.usedTimes;break}}return I===void 0&&(I=new Fg(n,S,b,s),h.push(I)),I}function E(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function U(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:U}}function kg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ku(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zu(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,u,m,g,x,p){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=p),e++,d}function a(f,u,m,g,x,p){let d=o(f,u,m,g,x,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(f,u,m,g,x,p){let d=o(f,u,m,g,x,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,u){t.length>1&&t.sort(f||zg),i.length>1&&i.sort(u||ku),r.length>1&&r.sort(u||ku)}function h(){for(let f=e,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Vg(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new zu,n.set(i,[o])):r>=s.length?(o=new zu,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ht};break;case"SpotLight":t={position:new W,direction:new W,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Gg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Wg=0;function Xg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qg(n){let e=new Hg,t=Gg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let r=new W,s=new _t,o=new _t;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,y=0,M=0,v=0,T=0,E=0,C=0;c.sort(Xg);for(let b=0,S=c.length;b<S;b++){let I=c[b],D=I.color,N=I.intensity,O=I.distance,V=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*N,f+=D.g*N,u+=D.b*N;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],N);C++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,z=t.get(I);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=I.shadow.matrix,y++}i.directional[m]=G,m++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(D).multiplyScalar(N),G.distance=O,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[x]=G;let ee=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,ee.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=ee.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=V,v++}x++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(D).multiplyScalar(N),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=G,p++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let ee=I.shadow,z=t.get(I);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,z.shadowCameraNear=ee.camera.near,z.shadowCameraFar=ee.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=I.shadow.matrix,M++}i.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(N),G.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[d]=G,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let U=i.hash;(U.directionalLength!==m||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==p||U.hemiLength!==d||U.numDirectionalShadows!==y||U.numPointShadows!==M||U.numSpotShadows!==v||U.numSpotMaps!==T||U.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,U.directionalLength=m,U.pointLength=g,U.spotLength=x,U.rectAreaLength=p,U.hemiLength=d,U.numDirectionalShadows=y,U.numPointShadows=M,U.numSpotShadows=v,U.numSpotMaps=T,U.numLightProbes=C,i.version=Wg++)}function l(c,h){let f=0,u=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let M=c[d];if(M.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),f++}else if(M.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Vu(n){let e=new qg(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Yg(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Vu(n),e.set(r,[a])):s>=o.length?(a=new Vu(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`;function Kg(n,e,t){let i=new js,r=new lt,s=new lt,o=new vt,a=new ma({depthPacking:ru}),l=new ga,c={},h=t.maxTextureSize,f={[wi]:hn,[hn]:wi,[mn]:mn},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new ri;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let d=this.type;this.render=function(E,C,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=d!==si&&this.type===si,O=d===si&&this.type!==si;for(let V=0,G=E.length;V<G;V++){let ee=E[V],z=ee.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let K=z.getFrameExtents();if(r.multiply(K),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,z.mapSize.y=s.y)),z.map===null||N===!0||O===!0){let oe=this.type!==si?{minFilter:pn,magFilter:pn}:{};z.map!==null&&z.map.dispose(),z.map=new Un(r.x,r.y,oe),z.map.texture.name=ee.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ie=z.getViewportCount();for(let oe=0;oe<ie;oe++){let Ue=z.getViewport(oe);o.set(s.x*Ue.x,s.y*Ue.y,s.x*Ue.z,s.y*Ue.w),D.viewport(o),z.updateMatrices(ee,oe),i=z.getFrustum(),v(C,U,z.camera,ee,this.type)}z.isPointLightShadow!==!0&&this.type===si&&y(z,U),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,I)};function y(E,C){let U=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Un(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,U,u,x,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,U,m,x,null)}function M(E,C,U,b){let S=null,I=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)S=I;else if(S=U.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=S.uuid,N=C.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let V=O[N];V===void 0&&(V=S.clone(),O[N]=V,C.addEventListener("dispose",T)),S=V}if(S.visible=C.visible,S.wireframe=C.wireframe,b===si?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=n.properties.get(S);D.light=U}return S}function v(E,C,U,b,S){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===si)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let N=e.update(E),O=E.material;if(Array.isArray(O)){let V=N.groups;for(let G=0,ee=V.length;G<ee;G++){let z=V[G],K=O[z.materialIndex];if(K&&K.visible){let ie=M(E,K,b,S);E.onBeforeShadow(n,E,C,U,N,ie,z),n.renderBufferDirect(U,null,N,ie,E,z),E.onAfterShadow(n,E,C,U,N,ie,z)}}}else if(O.visible){let V=M(E,O,b,S);E.onBeforeShadow(n,E,C,U,N,V,null),n.renderBufferDirect(U,null,N,V,E,null),E.onAfterShadow(n,E,C,U,N,V,null)}}let D=E.children;for(let N=0,O=D.length;N<O;N++)v(D[N],C,U,b,S)}function T(E){E.target.removeEventListener("dispose",T);for(let U in c){let b=c[U],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var $g={[Ca]:Ra,[Ia]:Da,[Pa]:Ua,[Mr]:La,[Ra]:Ca,[Da]:Ia,[Ua]:Pa,[La]:Mr};function jg(n,e){function t(){let L=!1,se=new vt,ue=null,be=new vt(0,0,0,0);return{setMask:function(ae){ue!==ae&&!L&&(n.colorMask(ae,ae,ae,ae),ue=ae)},setLocked:function(ae){L=ae},setClear:function(ae,Q,Ae,He,ft){ft===!0&&(ae*=He,Q*=He,Ae*=He),se.set(ae,Q,Ae,He),be.equals(se)===!1&&(n.clearColor(ae,Q,Ae,He),be.copy(se))},reset:function(){L=!1,ue=null,be.set(-1,0,0,0)}}}function i(){let L=!1,se=!1,ue=null,be=null,ae=null;return{setReversed:function(Q){if(se!==Q){let Ae=e.get("EXT_clip_control");Q?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),se=Q;let He=ae;ae=null,this.setClear(He)}},getReversed:function(){return se},setTest:function(Q){Q?te(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Q){ue!==Q&&!L&&(n.depthMask(Q),ue=Q)},setFunc:function(Q){if(se&&(Q=$g[Q]),be!==Q){switch(Q){case Ca:n.depthFunc(n.NEVER);break;case Ra:n.depthFunc(n.ALWAYS);break;case Ia:n.depthFunc(n.LESS);break;case Mr:n.depthFunc(n.LEQUAL);break;case Pa:n.depthFunc(n.EQUAL);break;case La:n.depthFunc(n.GEQUAL);break;case Da:n.depthFunc(n.GREATER);break;case Ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Q}},setLocked:function(Q){L=Q},setClear:function(Q){ae!==Q&&(se&&(Q=1-Q),n.clearDepth(Q),ae=Q)},reset:function(){L=!1,ue=null,be=null,ae=null,se=!1}}}function r(){let L=!1,se=null,ue=null,be=null,ae=null,Q=null,Ae=null,He=null,ft=null;return{setTest:function(tt){L||(tt?te(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(tt){se!==tt&&!L&&(n.stencilMask(tt),se=tt)},setFunc:function(tt,fi,Yn){(ue!==tt||be!==fi||ae!==Yn)&&(n.stencilFunc(tt,fi,Yn),ue=tt,be=fi,ae=Yn)},setOp:function(tt,fi,Yn){(Q!==tt||Ae!==fi||He!==Yn)&&(n.stencilOp(tt,fi,Yn),Q=tt,Ae=fi,He=Yn)},setLocked:function(tt){L=tt},setClear:function(tt){ft!==tt&&(n.clearStencil(tt),ft=tt)},reset:function(){L=!1,se=null,ue=null,be=null,ae=null,Q=null,Ae=null,He=null,ft=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,m=[],g=null,x=!1,p=null,d=null,y=null,M=null,v=null,T=null,E=null,C=new ht(0,0,0),U=0,b=!1,S=null,I=null,D=null,N=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=ee>=2);let K=null,ie={},oe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),st=new vt().fromArray(oe),et=new vt().fromArray(Ue);function je(L,se,ue,be){let ae=new Uint8Array(4),Q=n.createTexture();n.bindTexture(L,Q),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<ue;Ae++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(se+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return Q}let J={};J[n.TEXTURE_2D]=je(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Mr),Re(!1),me(Cc),te(n.CULL_FACE),Ge(Ci);function te(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function xe(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Pe(L,se){return f[L]!==se?(n.bindFramebuffer(L,se),f[L]=se,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Z(L,se){let ue=m,be=!1;if(L){ue=u.get(se),ue===void 0&&(ue=[],u.set(se,ue));let ae=L.textures;if(ue.length!==ae.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ae=ae.length;Q<Ae;Q++)ue[Q]=n.COLOR_ATTACHMENT0+Q;ue.length=ae.length,be=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,be=!0);be&&n.drawBuffers(ue)}function j(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let pe={[Gi]:n.FUNC_ADD,[If]:n.FUNC_SUBTRACT,[Pf]:n.FUNC_REVERSE_SUBTRACT};pe[Lf]=n.MIN,pe[Df]=n.MAX;let R={[Uf]:n.ZERO,[Nf]:n.ONE,[Ff]:n.SRC_COLOR,[ia]:n.SRC_ALPHA,[Hf]:n.SRC_ALPHA_SATURATE,[zf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[ra]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[kf]:n.ONE_MINUS_DST_ALPHA,[Gf]:n.CONSTANT_COLOR,[Wf]:n.ONE_MINUS_CONSTANT_COLOR,[Xf]:n.CONSTANT_ALPHA,[qf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(L,se,ue,be,ae,Q,Ae,He,ft,tt){if(L===Ci){x===!0&&(xe(n.BLEND),x=!1);return}if(x===!1&&(te(n.BLEND),x=!0),L!==Rf){if(L!==p||tt!==b){if((d!==Gi||v!==Gi)&&(n.blendEquation(n.FUNC_ADD),d=Gi,v=Gi),tt)switch(L){case yr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFunc(n.ONE,n.ONE);break;case Pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case yr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ic:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,M=null,T=null,E=null,C.set(0,0,0),U=0,p=L,b=tt}return}ae=ae||se,Q=Q||ue,Ae=Ae||be,(se!==d||ae!==v)&&(n.blendEquationSeparate(pe[se],pe[ae]),d=se,v=ae),(ue!==y||be!==M||Q!==T||Ae!==E)&&(n.blendFuncSeparate(R[ue],R[be],R[Q],R[Ae]),y=ue,M=be,T=Q,E=Ae),(He.equals(C)===!1||ft!==U)&&(n.blendColor(He.r,He.g,He.b,ft),C.copy(He),U=ft),p=L,b=!1}function Me(L,se){L.side===mn?xe(n.CULL_FACE):te(n.CULL_FACE);let ue=L.side===hn;se&&(ue=!ue),Re(ue),L.blending===yr&&L.transparent===!1?Ge(Ci):Ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);let be=L.stencilWrite;a.setTest(be),be&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function me(L){L!==Ef?(te(n.CULL_FACE),L!==I&&(L===Cc?n.cullFace(n.BACK):L===Af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),I=L}function We(L){L!==D&&(G&&n.lineWidth(L),D=L)}function fe(L,se,ue){L?(te(n.POLYGON_OFFSET_FILL),(N!==se||O!==ue)&&(n.polygonOffset(se,ue),N=se,O=ue)):xe(n.POLYGON_OFFSET_FILL)}function Be(L){L?te(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Ke(L){L===void 0&&(L=n.TEXTURE0+V-1),K!==L&&(n.activeTexture(L),K=L)}function it(L,se,ue){ue===void 0&&(K===null?ue=n.TEXTURE0+V-1:ue=K);let be=ie[ue];be===void 0&&(be={type:void 0,texture:void 0},ie[ue]=be),(be.type!==L||be.texture!==se)&&(K!==ue&&(n.activeTexture(ue),K=ue),n.bindTexture(L,se||J[L]),be.type=L,be.texture=se)}function A(){let L=ie[K];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(L){st.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),st.copy(L))}function Ne(L){et.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),et.copy(L))}function Ce(L,se){let ue=c.get(se);ue===void 0&&(ue=new WeakMap,c.set(se,ue));let be=ue.get(L);be===void 0&&(be=n.getUniformBlockIndex(se,L.name),ue.set(L,be))}function de(L,se){let be=c.get(se).get(L);l.get(se)!==be&&(n.uniformBlockBinding(se,be,L.__bindingPointIndex),l.set(se,be))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,ie={},f={},u=new WeakMap,m=[],g=null,x=!1,p=null,d=null,y=null,M=null,v=null,T=null,E=null,C=new ht(0,0,0),U=0,b=!1,S=null,I=null,D=null,N=null,O=null,st.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:xe,bindFramebuffer:Pe,drawBuffers:Z,useProgram:j,setBlending:Ge,setMaterial:Me,setFlipSided:Re,setCullFace:me,setLineWidth:We,setPolygonOffset:fe,setScissorTest:Be,activeTexture:Ke,bindTexture:it,unbindTexture:A,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:Se,texImage3D:ne,updateUBOMapping:Ce,uniformBlockBinding:de,texStorage2D:ce,texStorage3D:we,texSubImage2D:q,texSubImage3D:$,compressedTexSubImage2D:H,compressedTexSubImage3D:ve,scissor:he,viewport:Ne,reset:Ve}}function Qg(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return m?new OffscreenCanvas(A,_):Gs("canvas")}function x(A,_,k){let q=1,$=it(A);if(($.width>k||$.height>k)&&(q=k/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let H=Math.floor(q*$.width),ve=Math.floor(q*$.height);f===void 0&&(f=g(H,ve));let ce=_?g(H,ve):f;return ce.width=H,ce.height=ve,ce.getContext("2d").drawImage(A,0,0,H,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+H+"x"+ve+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function p(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,_,k,q,$=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let H=_;if(_===n.RED&&(k===n.FLOAT&&(H=n.R32F),k===n.HALF_FLOAT&&(H=n.R16F),k===n.UNSIGNED_BYTE&&(H=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(H=n.R8UI),k===n.UNSIGNED_SHORT&&(H=n.R16UI),k===n.UNSIGNED_INT&&(H=n.R32UI),k===n.BYTE&&(H=n.R8I),k===n.SHORT&&(H=n.R16I),k===n.INT&&(H=n.R32I)),_===n.RG&&(k===n.FLOAT&&(H=n.RG32F),k===n.HALF_FLOAT&&(H=n.RG16F),k===n.UNSIGNED_BYTE&&(H=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(H=n.RG8UI),k===n.UNSIGNED_SHORT&&(H=n.RG16UI),k===n.UNSIGNED_INT&&(H=n.RG32UI),k===n.BYTE&&(H=n.RG8I),k===n.SHORT&&(H=n.RG16I),k===n.INT&&(H=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(H=n.RGB8UI),k===n.UNSIGNED_SHORT&&(H=n.RGB16UI),k===n.UNSIGNED_INT&&(H=n.RGB32UI),k===n.BYTE&&(H=n.RGB8I),k===n.SHORT&&(H=n.RGB16I),k===n.INT&&(H=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),k===n.UNSIGNED_INT&&(H=n.RGBA32UI),k===n.BYTE&&(H=n.RGBA8I),k===n.SHORT&&(H=n.RGBA16I),k===n.INT&&(H=n.RGBA32I)),_===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),_===n.RGBA){let ve=$?Vs:rt.getTransfer(q);k===n.FLOAT&&(H=n.RGBA32F),k===n.HALF_FLOAT&&(H=n.RGBA16F),k===n.UNSIGNED_BYTE&&(H=ve===ut?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function v(A,_){let k;return A?_===null||_===Ji||_===ps?k=n.DEPTH24_STENCIL8:_===Wn?k=n.DEPTH32F_STENCIL8:_===us&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ji||_===ps?k=n.DEPTH_COMPONENT24:_===Wn?k=n.DEPTH_COMPONENT32F:_===us&&(k=n.DEPTH_COMPONENT16),k}function T(A,_){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==pn&&A.minFilter!==En?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function E(A){let _=A.target;_.removeEventListener("dispose",E),U(_),_.isVideoTexture&&h.delete(_)}function C(A){let _=A.target;_.removeEventListener("dispose",C),S(_)}function U(A){let _=i.get(A);if(_.__webglInit===void 0)return;let k=A.source,q=u.get(k);if(q){let $=q[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(A),Object.keys(q).length===0&&u.delete(k)}i.remove(A)}function b(A){let _=i.get(A);n.deleteTexture(_.__webglTexture);let k=A.source,q=u.get(k);delete q[_.__cacheKey],o.memory.textures--}function S(A){let _=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let $=0;$<_.__webglFramebuffer[q].length;$++)n.deleteFramebuffer(_.__webglFramebuffer[q][$]);else n.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)n.deleteFramebuffer(_.__webglFramebuffer[q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=A.textures;for(let q=0,$=k.length;q<$;q++){let H=i.get(k[q]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(k[q])}i.remove(A)}let I=0;function D(){I=0}function N(){let A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function O(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function V(A,_){let k=i.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,A,_);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function G(A,_){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function ee(A,_){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){J(k,A,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function z(A,_){let k=i.get(A);if(A.version>0&&k.__version!==A.version){te(k,A,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let K={[Sr]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[sa]:n.MIRRORED_REPEAT},ie={[pn]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[io]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},oe={[au]:n.NEVER,[du]:n.ALWAYS,[lu]:n.LESS,[Hc]:n.LEQUAL,[cu]:n.EQUAL,[uu]:n.GEQUAL,[hu]:n.GREATER,[fu]:n.NOTEQUAL};function Ue(A,_){if(_.type===Wn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===En||_.magFilter===Oa||_.magFilter===io||_.magFilter===Zi||_.minFilter===En||_.minFilter===Oa||_.minFilter===io||_.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,K[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,K[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,K[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ie[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ie[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,oe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===pn||_.minFilter!==io&&_.minFilter!==Zi||_.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function st(A,_){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",E));let q=_.source,$=u.get(q);$===void 0&&($={},u.set(q,$));let H=O(_);if(H!==A.__cacheKey){$[H]===void 0&&($[H]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[H].usedTimes++;let ve=$[A.__cacheKey];ve!==void 0&&($[A.__cacheKey].usedTimes--,ve.usedTimes===0&&b(_)),A.__cacheKey=H,A.__webglTexture=$[H].texture}return k}function et(A,_,k){return Math.floor(Math.floor(A/k)/_)}function je(A,_,k,q){let H=A.updateRanges;if(H.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,k,q,_.data);else{H.sort((ne,he)=>ne.start-he.start);let ve=0;for(let ne=1;ne<H.length;ne++){let he=H[ve],Ne=H[ne],Ce=he.start+he.count,de=et(Ne.start,_.width,4),Ve=et(he.start,_.width,4);Ne.start<=Ce+1&&de===Ve&&et(Ne.start+Ne.count-1,_.width,4)===de?he.count=Math.max(he.count,Ne.start+Ne.count-he.start):(++ve,H[ve]=Ne)}H.length=ve+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),we=n.getParameter(n.UNPACK_SKIP_PIXELS),Se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ne=0,he=H.length;ne<he;ne++){let Ne=H[ne],Ce=Math.floor(Ne.start/4),de=Math.ceil(Ne.count/4),Ve=Ce%_.width,L=Math.floor(Ce/_.width),se=de,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Ve,L,se,ue,k,q,_.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,we),n.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function J(A,_,k){let q=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=n.TEXTURE_3D);let $=st(A,_),H=_.source;t.bindTexture(q,A.__webglTexture,n.TEXTURE0+k);let ve=i.get(H);if(H.version!==ve.__version||$===!0){t.activeTexture(n.TEXTURE0+k);let ce=rt.getPrimaries(rt.workingColorSpace),we=_.colorSpace===Ii?null:rt.getPrimaries(_.colorSpace),Se=_.colorSpace===Ii||ce===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ne=x(_.image,!1,r.maxTextureSize);ne=Ke(_,ne);let he=s.convert(_.format,_.colorSpace),Ne=s.convert(_.type),Ce=M(_.internalFormat,he,Ne,_.colorSpace,_.isVideoTexture);Ue(q,_);let de,Ve=_.mipmaps,L=_.isVideoTexture!==!0,se=ve.__version===void 0||$===!0,ue=H.dataReady,be=T(_,ne);if(_.isDepthTexture)Ce=v(_.format===ms,_.type),se&&(L?t.texStorage2D(n.TEXTURE_2D,1,Ce,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ne.width,ne.height,0,he,Ne,null));else if(_.isDataTexture)if(Ve.length>0){L&&se&&t.texStorage2D(n.TEXTURE_2D,be,Ce,Ve[0].width,Ve[0].height);for(let ae=0,Q=Ve.length;ae<Q;ae++)de=Ve[ae],L?ue&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de.width,de.height,he,Ne,de.data):t.texImage2D(n.TEXTURE_2D,ae,Ce,de.width,de.height,0,he,Ne,de.data);_.generateMipmaps=!1}else L?(se&&t.texStorage2D(n.TEXTURE_2D,be,Ce,ne.width,ne.height),ue&&je(_,ne,he,Ne)):t.texImage2D(n.TEXTURE_2D,0,Ce,ne.width,ne.height,0,he,Ne,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ce,Ve[0].width,Ve[0].height,ne.depth);for(let ae=0,Q=Ve.length;ae<Q;ae++)if(de=Ve[ae],_.format!==Fn)if(he!==null)if(L){if(ue)if(_.layerUpdates.size>0){let Ae=Zc(de.width,de.height,_.format,_.type);for(let He of _.layerUpdates){let ft=de.data.subarray(He*Ae/de.data.BYTES_PER_ELEMENT,(He+1)*Ae/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,He,de.width,de.height,1,he,ft)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,de.width,de.height,ne.depth,he,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Ce,de.width,de.height,ne.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,de.width,de.height,ne.depth,he,Ne,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Ce,de.width,de.height,ne.depth,0,he,Ne,de.data)}else{L&&se&&t.texStorage2D(n.TEXTURE_2D,be,Ce,Ve[0].width,Ve[0].height);for(let ae=0,Q=Ve.length;ae<Q;ae++)de=Ve[ae],_.format!==Fn?he!==null?L?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,de.width,de.height,he,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Ce,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ue&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de.width,de.height,he,Ne,de.data):t.texImage2D(n.TEXTURE_2D,ae,Ce,de.width,de.height,0,he,Ne,de.data)}else if(_.isDataArrayTexture)if(L){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Ce,ne.width,ne.height,ne.depth),ue)if(_.layerUpdates.size>0){let ae=Zc(ne.width,ne.height,_.format,_.type);for(let Q of _.layerUpdates){let Ae=ne.data.subarray(Q*ae/ne.data.BYTES_PER_ELEMENT,(Q+1)*ae/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,he,Ne,Ae)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,he,Ne,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ne.width,ne.height,ne.depth,0,he,Ne,ne.data);else if(_.isData3DTexture)L?(se&&t.texStorage3D(n.TEXTURE_3D,be,Ce,ne.width,ne.height,ne.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,he,Ne,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ne.width,ne.height,ne.depth,0,he,Ne,ne.data);else if(_.isFramebufferTexture){if(se)if(L)t.texStorage2D(n.TEXTURE_2D,be,Ce,ne.width,ne.height);else{let ae=ne.width,Q=ne.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Ce,ae,Q,0,he,Ne,null),ae>>=1,Q>>=1}}else if(Ve.length>0){if(L&&se){let ae=it(Ve[0]);t.texStorage2D(n.TEXTURE_2D,be,Ce,ae.width,ae.height)}for(let ae=0,Q=Ve.length;ae<Q;ae++)de=Ve[ae],L?ue&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,he,Ne,de):t.texImage2D(n.TEXTURE_2D,ae,Ce,he,Ne,de);_.generateMipmaps=!1}else if(L){if(se){let ae=it(ne);t.texStorage2D(n.TEXTURE_2D,be,Ce,ae.width,ae.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,Ne,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ce,he,Ne,ne);p(_)&&d(q),ve.__version=H.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function te(A,_,k){if(_.image.length!==6)return;let q=st(A,_),$=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let H=i.get($);if($.version!==H.__version||q===!0){t.activeTexture(n.TEXTURE0+k);let ve=rt.getPrimaries(rt.workingColorSpace),ce=_.colorSpace===Ii?null:rt.getPrimaries(_.colorSpace),we=_.colorSpace===Ii||ve===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,he=[];for(let Q=0;Q<6;Q++)!Se&&!ne?he[Q]=x(_.image[Q],!0,r.maxCubemapSize):he[Q]=ne?_.image[Q].image:_.image[Q],he[Q]=Ke(_,he[Q]);let Ne=he[0],Ce=s.convert(_.format,_.colorSpace),de=s.convert(_.type),Ve=M(_.internalFormat,Ce,de,_.colorSpace),L=_.isVideoTexture!==!0,se=H.__version===void 0||q===!0,ue=$.dataReady,be=T(_,Ne);Ue(n.TEXTURE_CUBE_MAP,_);let ae;if(Se){L&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ve,Ne.width,Ne.height);for(let Q=0;Q<6;Q++){ae=he[Q].mipmaps;for(let Ae=0;Ae<ae.length;Ae++){let He=ae[Ae];_.format!==Fn?Ce!==null?L?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,He.width,He.height,Ce,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Ve,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,0,0,He.width,He.height,Ce,de,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae,Ve,He.width,He.height,0,Ce,de,He.data)}}}else{if(ae=_.mipmaps,L&&se){ae.length>0&&be++;let Q=it(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ve,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,he[Q].width,he[Q].height,Ce,de,he[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,he[Q].width,he[Q].height,0,Ce,de,he[Q].data);for(let Ae=0;Ae<ae.length;Ae++){let ft=ae[Ae].image[Q].image;L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,ft.width,ft.height,Ce,de,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Ve,ft.width,ft.height,0,Ce,de,ft.data)}}else{L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ce,de,he[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ve,Ce,de,he[Q]);for(let Ae=0;Ae<ae.length;Ae++){let He=ae[Ae];L?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,0,0,Ce,de,He.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ae+1,Ve,Ce,de,He.image[Q])}}}p(_)&&d(n.TEXTURE_CUBE_MAP),H.__version=$.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function xe(A,_,k,q,$,H){let ve=s.convert(k.format,k.colorSpace),ce=s.convert(k.type),we=M(k.internalFormat,ve,ce,k.colorSpace),Se=i.get(_),ne=i.get(k);if(ne.__renderTarget=_,!Se.__hasExternalTextures){let he=Math.max(1,_.width>>H),Ne=Math.max(1,_.height>>H);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,H,we,he,Ne,_.depth,0,ve,ce,null):t.texImage2D($,H,we,he,Ne,0,ve,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),fe(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,$,ne.__webglTexture,0,We(_)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,$,ne.__webglTexture,H),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(A,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){let q=_.depthTexture,$=q&&q.isDepthTexture?q.type:null,H=v(_.stencilBuffer,$),ve=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=We(_);fe(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,H,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,H,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,H,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,A)}else{let q=_.textures;for(let $=0;$<q.length;$++){let H=q[$],ve=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),we=M(H.internalFormat,ve,ce,H.colorSpace),Se=We(_);k&&fe(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,we,_.width,_.height):fe(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,we,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,we,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let $=q.__webglTexture,H=We(_);if(_.depthTexture.format===as)fe(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(_.depthTexture.format===ms)fe(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function j(A){let _=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=q}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let q=A.texture.mipmaps;q&&q.length>0?Z(_.__webglFramebuffer[0],A):Z(_.__webglFramebuffer,A)}else if(k){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=n.createRenderbuffer(),Pe(_.__webglDepthbuffer[q],A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,H)}}else{let q=A.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Pe(_.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,H),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,H)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(A,_,k){let q=i.get(A);_!==void 0&&xe(q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&j(A)}function R(A){let _=A.texture,k=i.get(A),q=i.get(_);A.addEventListener("dispose",C);let $=A.textures,H=A.isWebGLCubeRenderTarget===!0,ve=$.length>1;if(ve||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=_.version,o.memory.textures++),H){k.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ce]=[];for(let we=0;we<_.mipmaps.length;we++)k.__webglFramebuffer[ce][we]=n.createFramebuffer()}else k.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)k.__webglFramebuffer[ce]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ve)for(let ce=0,we=$.length;ce<we;ce++){let Se=i.get($[ce]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&fe(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ce=0;ce<$.length;ce++){let we=$[ce];k.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ce]);let Se=s.convert(we.format,we.colorSpace),ne=s.convert(we.type),he=M(we.internalFormat,Se,ne,we.colorSpace,A.isXRRenderTarget===!0),Ne=We(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,he,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,k.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(H){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)xe(k.__webglFramebuffer[ce][we],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,we);else xe(k.__webglFramebuffer[ce],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(_)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let ce=0,we=$.length;ce<we;ce++){let Se=$[ce],ne=i.get(Se),he=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,ne.__webglTexture),Ue(he,Se),xe(k.__webglFramebuffer,A,Se,n.COLOR_ATTACHMENT0+ce,he,0),p(Se)&&d(he)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,q.__webglTexture),Ue(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let we=0;we<_.mipmaps.length;we++)xe(k.__webglFramebuffer[we],A,_,n.COLOR_ATTACHMENT0,ce,we);else xe(k.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,ce,0);p(_)&&d(ce),t.unbindTexture()}A.depthBuffer&&j(A)}function Ge(A){let _=A.textures;for(let k=0,q=_.length;k<q;k++){let $=_[k];if(p($)){let H=y(A),ve=i.get($).__webglTexture;t.bindTexture(H,ve),d(H),t.unbindTexture()}}}let Me=[],Re=[];function me(A){if(A.samples>0){if(fe(A)===!1){let _=A.textures,k=A.width,q=A.height,$=n.COLOR_BUFFER_BIT,H=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(A),ce=_.length>1;if(ce)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let we=A.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);let ne=i.get(_[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,$,n.NEAREST),l===!0&&(Me.length=0,Re.length=0,Me.push(n.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Me.push(H),Re.push(H),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Se]);let ne=i.get(_[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function We(A){return Math.min(r.maxSamples,A.samples)}function fe(A){let _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Be(A){let _=o.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function Ke(A,_){let k=A.colorSpace,q=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==br&&k!==Ii&&(rt.getTransfer(k)===ut?(q!==Fn||$!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function it(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=z,this.rebindTextures=pe,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=fe}function ex(n,e){function t(i,r=Ii){let s,o=rt.getTransfer(r);if(i===oi)return n.UNSIGNED_BYTE;if(i===ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nc)return n.BYTE;if(i===Fc)return n.SHORT;if(i===us)return n.UNSIGNED_SHORT;if(i===Ba)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===ds)return n.HALF_FLOAT;if(i===kc)return n.ALPHA;if(i===zc)return n.RGB;if(i===Fn)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===Va)return n.RED;if(i===Ha)return n.RED_INTEGER;if(i===Vc)return n.RG;if(i===Ga)return n.RG_INTEGER;if(i===Wa)return n.RGBA_INTEGER;if(i===ro||i===so||i===oo||i===ao)if(o===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ro)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ro)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===Za)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===Ka||i===$a)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ja||i===Ka)return o===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$a)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ja||i===Qa||i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===ll||i===cl||i===hl||i===fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ja)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ol)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return o===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===dl||i===pl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ul)return o===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===xl||i===_l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ml)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:tx,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends Ti{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new ah,d={},y=t.getContextAttributes(),M=null,v=null,T=[],E=[],C=new lt,U=null,b=new tn;b.viewport=new vt;let S=new tn;S.viewport=new vt;let I=[b,S],D=new Aa,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=T[J];return te===void 0&&(te=new fs,T[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=T[J];return te===void 0&&(te=new fs,T[J]=te),te.getGripSpace()},this.getHand=function(J){let te=T[J];return te===void 0&&(te=new fs,T[J]=te),te.getHandSpace()};function V(J){let te=E.indexOf(J.inputSource);if(te===-1)return;let xe=T[te];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||o),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ee);for(let J=0;J<T.length;J++){let te=E[J];te!==null&&(E[J]=null,T[J].disconnect(te))}N=null,O=null,p.reset();for(let J in d)delete d[J];e.setRenderTarget(M),m=null,u=null,f=null,r=null,v=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Pe=null,Z=null;y.depth&&(Z=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?ms:as,Pe=y.stencil?ps:Ji);let j={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(j),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Un(u.textureWidth,u.textureHeight,{format:Fn,type:oi,depthTexture:new Qs(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Un(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),je.setContext(r),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(J){for(let te=0;te<J.removed.length;te++){let xe=J.removed[te],Pe=E.indexOf(xe);Pe>=0&&(E[Pe]=null,T[Pe].disconnect(xe))}for(let te=0;te<J.added.length;te++){let xe=J.added[te],Pe=E.indexOf(xe);if(Pe===-1){for(let j=0;j<T.length;j++)if(j>=E.length){E.push(xe),Pe=j;break}else if(E[j]===null){E[j]=xe,Pe=j;break}if(Pe===-1)break}let Z=T[Pe];Z&&Z.connect(xe)}}let z=new W,K=new W;function ie(J,te,xe){z.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(xe.matrixWorld);let Pe=z.distanceTo(K),Z=te.projectionMatrix.elements,j=xe.projectionMatrix.elements,pe=Z[14]/(Z[10]-1),R=Z[14]/(Z[10]+1),Ge=(Z[9]+1)/Z[5],Me=(Z[9]-1)/Z[5],Re=(Z[8]-1)/Z[0],me=(j[8]+1)/j[0],We=pe*Re,fe=pe*me,Be=Pe/(-Re+me),Ke=Be*-Re;if(te.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ke),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Z[10]===-1)J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let it=pe+Be,A=R+Be,_=We-Ke,k=fe+(Pe-Ke),q=Ge*R/A*it,$=Me*R/A*it;J.projectionMatrix.makePerspective(_,k,q,$,it,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function oe(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let te=J.near,xe=J.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),D.near=S.near=b.near=te,D.far=S.far=b.far=xe,(N!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,O=D.far),D.layers.mask=J.layers.mask|6,b.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let Pe=J.parent,Z=D.cameras;oe(D,Pe);for(let j=0;j<Z.length;j++)oe(Z[j],Pe);Z.length===2?ie(D,b,S):D.projectionMatrix.copy(b.projectionMatrix),Ue(J,D,Pe)};function Ue(J,te,xe){xe===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=aa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(J){return d[J]};let st=null;function et(J,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let xe=h.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let Pe=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let R=0;R<xe.length;R++){let Ge=xe[R],Me=null;if(m!==null)Me=m.getViewport(Ge);else{let me=f.getViewSubImage(u,Ge);Me=me.viewport,R===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let Re=I[R];Re===void 0&&(Re=new tn,Re.layers.enable(R),Re.viewport=new vt,I[R]=Re),Re.matrix.fromArray(Ge.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ge.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Me.x,Me.y,Me.width,Me.height),R===0&&(D.matrix.copy(Re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(Re)}let Z=r.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let R=f.getDepthInformation(xe[0]);R&&R.isValid&&R.texture&&p.init(R,r.renderState)}if(Z&&Z.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let R=0;R<xe.length;R++){let Ge=xe[R].camera;if(Ge){let Me=d[Ge];Me||(Me=new eo,d[Ge]=Me);let Re=f.getCameraImage(Ge);Me.sourceTexture=Re}}}}for(let xe=0;xe<T.length;xe++){let Pe=E[xe],Z=T[xe];Pe!==null&&Z!==void 0&&Z.update(Pe,te,c||o)}st&&st(J,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let je=new Hu;je.setAnimationLoop(et),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}},Lr=new ii,ix=new _t;function rx(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Xc(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,y,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),h(p,d)):d.isMeshStandardMaterial?(s(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,v)):d.isMeshMatcapMaterial?(s(p,d),g(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),x(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,y,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===hn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===hn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,Lr.copy(v),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),p.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(Lr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,y,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sx(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;i.uniformBlockBinding(y,v)}function c(y,M){let v=r[y.id];v===void 0&&(g(y),v=h(y),r[y.id]=v,y.addEventListener("dispose",p));let T=M.program;i.updateUBOMapping(y,T);let E=e.render.frame;s[y.id]!==E&&(u(y),s[y.id]=E)}function h(y){let M=f();y.__bindingPointIndex=M;let v=n.createBuffer(),T=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let M=r[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,C=v.length;E<C;E++){let U=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,S=U.length;b<S;b++){let I=U[b];if(m(I,E,b,T)===!0){let D=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],O=0;for(let V=0;V<N.length;V++){let G=N[V],ee=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,D+O,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,O),O+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,M,v,T){let E=y.value,C=M+"_"+v;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{let U=T[C];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return T[C]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(y){let M=y.uniforms,v=0,T=16;for(let C=0,U=M.length;C<U;C++){let b=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,I=b.length;S<I;S++){let D=b[S],N=Array.isArray(D.value)?D.value:[D.value];for(let O=0,V=N.length;O<V;O++){let G=N[O],ee=x(G),z=v%T,K=z%ee.boundary,ie=z+K;v+=K,ie!==0&&T-ie<ee.storage&&(v+=T-ie),D.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=ee.storage}}}let E=v%T;return E>0&&(v+=T-E),y.__size=v,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function d(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var bl=class{constructor(e={}){let{canvas:t=pu(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=wn;let E=0,C=0,U=null,b=-1,S=null,I=new vt,D=new vt,N=null,O=new ht(0),V=0,G=t.width,ee=t.height,z=1,K=null,ie=null,oe=new vt(0,0,G,ee),Ue=new vt(0,0,G,ee),st=!1,et=new js,je=!1,J=!1,te=new _t,xe=new W,Pe=new vt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function pe(){return U===null?z:1}let R=i;function Ge(w,F){return t.getContext(w,F)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ae,!1),R===null){let F="webgl2";if(R=Ge(F,w),R===null)throw Ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Me,Re,me,We,fe,Be,Ke,it,A,_,k,q,$,H,ve,ce,we,Se,ne,he,Ne,Ce,de,Ve;function L(){Me=new b1(R),Me.init(),Ce=new ex(R,Me),Re=new g1(R,Me,e,Ce),me=new jg(R,Me),Re.reversedDepthBuffer&&u&&me.buffers.depth.setReversed(!0),We=new E1(R),fe=new kg,Be=new Qg(R,Me,me,fe,Re,Ce,We),Ke=new _1(v),it=new S1(v),A=new Lp(R),de=new p1(R,A),_=new w1(R,A,We,de),k=new C1(R,_,A,We),ne=new A1(R,Re,Be),ce=new x1(fe),q=new Bg(v,Ke,it,Me,Re,de,ce),$=new rx(v,fe),H=new Vg,ve=new Yg(Me),Se=new d1(v,Ke,it,me,k,m,l),we=new Kg(v,k,Re),Ve=new sx(R,We,Re,me),he=new m1(R,Me,We),Ne=new T1(R,Me,We),We.programs=q.programs,v.capabilities=Re,v.extensions=Me,v.properties=fe,v.renderLists=H,v.shadowMap=we,v.state=me,v.info=We}L();let se=new lh(v,R);this.xr=se,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let w=Me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(G,ee,!1))},this.getSize=function(w){return w.set(G,ee)},this.setSize=function(w,F,X=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,ee=F,t.width=Math.floor(w*z),t.height=Math.floor(F*z),X===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(G*z,ee*z).floor()},this.setDrawingBufferSize=function(w,F,X){G=w,ee=F,z=X,t.width=Math.floor(w*X),t.height=Math.floor(F*X),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(oe)},this.setViewport=function(w,F,X,Y){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,F,X,Y),me.viewport(I.copy(oe).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(Ue)},this.setScissor=function(w,F,X,Y){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,F,X,Y),me.scissor(D.copy(Ue).multiplyScalar(z).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(w){me.setScissorTest(st=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){ie=w},this.getClearColor=function(w){return w.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,X=!0){let Y=0;if(w){let B=!1;if(U!==null){let le=U.texture.format;B=le===Wa||le===Ga||le===Ha}if(B){let le=U.texture.type,_e=le===oi||le===Ji||le===us||le===ps||le===ka||le===za,Ie=Se.getClearColor(),Te=Se.getClearAlpha(),ke=Ie.r,ze=Ie.g,De=Ie.b;_e?(g[0]=ke,g[1]=ze,g[2]=De,g[3]=Te,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=ke,x[1]=ze,x[2]=De,x[3]=Te,R.clearBufferiv(R.COLOR,0,x))}else Y|=R.COLOR_BUFFER_BIT}F&&(Y|=R.DEPTH_BUFFER_BIT),X&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Se.dispose(),H.dispose(),ve.dispose(),fe.dispose(),Ke.dispose(),it.dispose(),k.dispose(),de.dispose(),Ve.dispose(),q.dispose(),se.dispose(),se.removeEventListener("sessionstart",Yn),se.removeEventListener("sessionend",Ah),ar.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=We.autoReset,F=we.enabled,X=we.autoUpdate,Y=we.needsUpdate,B=we.type;L(),We.autoReset=w,we.enabled=F,we.autoUpdate=X,we.needsUpdate=Y,we.type=B}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Q(w){let F=w.target;F.removeEventListener("dispose",Q),Ae(F)}function Ae(w){He(w),fe.remove(w)}function He(w){let F=fe.get(w).programs;F!==void 0&&(F.forEach(function(X){q.releaseProgram(X)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,Y,B,le){F===null&&(F=Z);let _e=B.isMesh&&B.matrixWorld.determinant()<0,Ie=Pd(w,F,X,Y,B);me.setMaterial(Y,_e);let Te=X.index,ke=1;if(Y.wireframe===!0){if(Te=_.getWireframeAttribute(X),Te===void 0)return;ke=2}let ze=X.drawRange,De=X.attributes.position,$e=ze.start*ke,dt=(ze.start+ze.count)*ke;le!==null&&($e=Math.max($e,le.start*ke),dt=Math.min(dt,(le.start+le.count)*ke)),Te!==null?($e=Math.max($e,0),dt=Math.min(dt,Te.count)):De!=null&&($e=Math.max($e,0),dt=Math.min(dt,De.count));let Dt=dt-$e;if(Dt<0||Dt===1/0)return;de.setup(B,Y,Ie,X,Te);let St,gt=he;if(Te!==null&&(St=A.get(Te),gt=Ne,gt.setIndex(St)),B.isMesh)Y.wireframe===!0?(me.setLineWidth(Y.wireframeLinewidth*pe()),gt.setMode(R.LINES)):gt.setMode(R.TRIANGLES);else if(B.isLine){let Fe=Y.linewidth;Fe===void 0&&(Fe=1),me.setLineWidth(Fe*pe()),B.isLineSegments?gt.setMode(R.LINES):B.isLineLoop?gt.setMode(R.LINE_LOOP):gt.setMode(R.LINE_STRIP)}else B.isPoints?gt.setMode(R.POINTS):B.isSprite&&gt.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Fe=B._multiDrawStarts,At=B._multiDrawCounts,ot=B._multiDrawCount,xn=Te?A.get(Te).bytesPerElement:1,kr=fe.get(Y).currentProgram.getUniforms();for(let _n=0;_n<ot;_n++)kr.setValue(R,"_gl_DrawID",_n),gt.render(Fe[_n]/xn,At[_n])}else if(B.isInstancedMesh)gt.renderInstances($e,Dt,B.count);else if(X.isInstancedBufferGeometry){let Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,Fe);gt.renderInstances($e,Dt,At)}else gt.render($e,Dt)};function ft(w,F,X){w.transparent===!0&&w.side===mn&&w.forceSinglePass===!1?(w.side=hn,w.needsUpdate=!0,Ro(w,F,X),w.side=wi,w.needsUpdate=!0,Ro(w,F,X),w.side=mn):Ro(w,F,X)}this.compile=function(w,F,X=null){X===null&&(X=w),d=ve.get(X),d.init(F),M.push(d),X.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),w!==X&&w.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Y=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let le=B.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let Ie=le[_e];ft(Ie,X,B),Y.add(Ie)}else ft(le,X,B),Y.add(le)}),d=M.pop(),Y},this.compileAsync=function(w,F,X=null){let Y=this.compile(w,F,X);return new Promise(B=>{function le(){if(Y.forEach(function(_e){fe.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){B(w);return}setTimeout(le,10)}Me.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let tt=null;function fi(w){tt&&tt(w)}function Yn(){ar.stop()}function Ah(){ar.start()}let ar=new Hu;ar.setAnimationLoop(fi),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(w){tt=w,se.setAnimationLoop(w),w===null?ar.stop():ar.start()},se.addEventListener("sessionstart",Yn),se.addEventListener("sessionend",Ah),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,U),d=ve.get(w,M.length),d.init(F),M.push(d),te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),et.setFromProjectionMatrix(te,Gn,F.reversedDepth),J=this.localClippingEnabled,je=ce.init(this.clippingPlanes,J),p=H.get(w,y.length),p.init(),y.push(p),se.enabled===!0&&se.isPresenting===!0){let le=v.xr.getDepthSensingMesh();le!==null&&Ul(le,F,-1/0,v.sortObjects)}Ul(w,F,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(K,ie),j=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,j&&Se.addToRenderList(p,w),this.info.render.frame++,je===!0&&ce.beginShadows();let X=d.state.shadowsArray;we.render(X,w,F),je===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,B=p.transmissive;if(d.setupLights(),F.isArrayCamera){let le=F.cameras;if(B.length>0)for(let _e=0,Ie=le.length;_e<Ie;_e++){let Te=le[_e];Rh(Y,B,w,Te)}j&&Se.render(w);for(let _e=0,Ie=le.length;_e<Ie;_e++){let Te=le[_e];Ch(p,w,Te,Te.viewport)}}else B.length>0&&Rh(Y,B,w,F),j&&Se.render(w),Ch(p,w,F);U!==null&&C===0&&(Be.updateMultisampleRenderTarget(U),Be.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(v,w,F),de.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],je===!0&&ce.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ul(w,F,X,Y){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){Y&&Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);let _e=k.update(w),Ie=w.material;Ie.visible&&p.push(w,_e,Ie,X,Pe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){let _e=k.update(w),Ie=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pe.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Pe.copy(_e.boundingSphere.center)),Pe.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(Ie)){let Te=_e.groups;for(let ke=0,ze=Te.length;ke<ze;ke++){let De=Te[ke],$e=Ie[De.materialIndex];$e&&$e.visible&&p.push(w,_e,$e,X,Pe.z,De)}}else Ie.visible&&p.push(w,_e,Ie,X,Pe.z,null)}}let le=w.children;for(let _e=0,Ie=le.length;_e<Ie;_e++)Ul(le[_e],F,X,Y)}function Ch(w,F,X,Y){let B=w.opaque,le=w.transmissive,_e=w.transparent;d.setupLightsView(X),je===!0&&ce.setGlobalState(v.clippingPlanes,X),Y&&me.viewport(I.copy(Y)),B.length>0&&Co(B,F,X),le.length>0&&Co(le,F,X),_e.length>0&&Co(_e,F,X),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Rh(w,F,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?ds:oi,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let le=d.state.transmissionRenderTarget[Y.id],_e=Y.viewport||I;le.setSize(_e.z*v.transmissionResolutionScale,_e.w*v.transmissionResolutionScale);let Ie=v.getRenderTarget(),Te=v.getActiveCubeFace(),ke=v.getActiveMipmapLevel();v.setRenderTarget(le),v.getClearColor(O),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),j&&Se.render(X);let ze=v.toneMapping;v.toneMapping=Ri;let De=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),je===!0&&ce.setGlobalState(v.clippingPlanes,Y),Co(w,X,Y),Be.updateMultisampleRenderTarget(le),Be.updateRenderTargetMipmap(le),Me.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let dt=0,Dt=F.length;dt<Dt;dt++){let St=F[dt],gt=St.object,Fe=St.geometry,At=St.material,ot=St.group;if(At.side===mn&&gt.layers.test(Y.layers)){let xn=At.side;At.side=hn,At.needsUpdate=!0,Ih(gt,X,Y,Fe,At,ot),At.side=xn,At.needsUpdate=!0,$e=!0}}$e===!0&&(Be.updateMultisampleRenderTarget(le),Be.updateRenderTargetMipmap(le))}v.setRenderTarget(Ie,Te,ke),v.setClearColor(O,V),De!==void 0&&(Y.viewport=De),v.toneMapping=ze}function Co(w,F,X){let Y=F.isScene===!0?F.overrideMaterial:null;for(let B=0,le=w.length;B<le;B++){let _e=w[B],Ie=_e.object,Te=_e.geometry,ke=_e.group,ze=_e.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),Ie.layers.test(X.layers)&&Ih(Ie,F,X,Te,ze,ke)}}function Ih(w,F,X,Y,B,le){w.onBeforeRender(v,F,X,Y,B,le),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,F,X,Y,w,le),B.transparent===!0&&B.side===mn&&B.forceSinglePass===!1?(B.side=hn,B.needsUpdate=!0,v.renderBufferDirect(X,F,Y,B,w,le),B.side=wi,B.needsUpdate=!0,v.renderBufferDirect(X,F,Y,B,w,le),B.side=mn):v.renderBufferDirect(X,F,Y,B,w,le),w.onAfterRender(v,F,X,Y,B,le)}function Ro(w,F,X){F.isScene!==!0&&(F=Z);let Y=fe.get(w),B=d.state.lights,le=d.state.shadowsArray,_e=B.state.version,Ie=q.getParameters(w,B.state,le,F,X),Te=q.getProgramCacheKey(Ie),ke=Y.programs;Y.environment=w.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(w.isMeshStandardMaterial?it:Ke).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",Q),ke=new Map,Y.programs=ke);let ze=ke.get(Te);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===_e)return Lh(w,Ie),ze}else Ie.uniforms=q.getUniforms(w),w.onBeforeCompile(Ie,v),ze=q.acquireProgram(Ie,Te),ke.set(Te,ze),Y.uniforms=Ie.uniforms;let De=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=ce.uniform),Lh(w,Ie),Y.needsLights=Dd(w),Y.lightsStateVersion=_e,Y.needsLights&&(De.ambientLightColor.value=B.state.ambient,De.lightProbe.value=B.state.probe,De.directionalLights.value=B.state.directional,De.directionalLightShadows.value=B.state.directionalShadow,De.spotLights.value=B.state.spot,De.spotLightShadows.value=B.state.spotShadow,De.rectAreaLights.value=B.state.rectArea,De.ltc_1.value=B.state.rectAreaLTC1,De.ltc_2.value=B.state.rectAreaLTC2,De.pointLights.value=B.state.point,De.pointLightShadows.value=B.state.pointShadow,De.hemisphereLights.value=B.state.hemi,De.directionalShadowMap.value=B.state.directionalShadowMap,De.directionalShadowMatrix.value=B.state.directionalShadowMatrix,De.spotShadowMap.value=B.state.spotShadowMap,De.spotLightMatrix.value=B.state.spotLightMatrix,De.spotLightMap.value=B.state.spotLightMap,De.pointShadowMap.value=B.state.pointShadowMap,De.pointShadowMatrix.value=B.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function Ph(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=vs.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Lh(w,F){let X=fe.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Pd(w,F,X,Y,B){F.isScene!==!0&&(F=Z),Be.resetTextureUnits();let le=F.fog,_e=Y.isMeshStandardMaterial?F.environment:null,Ie=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:br,Te=(Y.isMeshStandardMaterial?it:Ke).get(Y.envMap||_e),ke=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ze=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,dt=!!X.morphAttributes.color,Dt=Ri;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Dt=v.toneMapping);let St=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=St!==void 0?St.length:0,Fe=fe.get(Y),At=d.state.lights;if(je===!0&&(J===!0||w!==S)){let an=w===S&&Y.id===b;ce.setState(Y,w,an)}let ot=!1;Y.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==At.state.version||Fe.outputColorSpace!==Ie||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==Te||Y.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ce.numPlanes||Fe.numIntersection!==ce.numIntersection)||Fe.vertexAlphas!==ke||Fe.vertexTangents!==ze||Fe.morphTargets!==De||Fe.morphNormals!==$e||Fe.morphColors!==dt||Fe.toneMapping!==Dt||Fe.morphTargetsCount!==gt)&&(ot=!0):(ot=!0,Fe.__version=Y.version);let xn=Fe.currentProgram;ot===!0&&(xn=Ro(Y,F,B));let kr=!1,_n=!1,Rs=!1,Ct=xn.getUniforms(),Rn=Fe.uniforms;if(me.useProgram(xn.program)&&(kr=!0,_n=!0,Rs=!0),Y.id!==b&&(b=Y.id,_n=!0),kr||S!==w){me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ct.setValue(R,"projectionMatrix",w.projectionMatrix),Ct.setValue(R,"viewMatrix",w.matrixWorldInverse);let fn=Ct.map.cameraPosition;fn!==void 0&&fn.setValue(R,xe.setFromMatrixPosition(w.matrixWorld)),Re.logarithmicDepthBuffer&&Ct.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ct.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,_n=!0,Rs=!0)}if(B.isSkinnedMesh){Ct.setOptional(R,B,"bindMatrix"),Ct.setOptional(R,B,"bindMatrixInverse");let an=B.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ct.setValue(R,"boneTexture",an.boneTexture,Be))}B.isBatchedMesh&&(Ct.setOptional(R,B,"batchingTexture"),Ct.setValue(R,"batchingTexture",B._matricesTexture,Be),Ct.setOptional(R,B,"batchingIdTexture"),Ct.setValue(R,"batchingIdTexture",B._indirectTexture,Be),Ct.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&Ct.setValue(R,"batchingColorTexture",B._colorsTexture,Be));let In=X.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&ne.update(B,X,xn),(_n||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,Ct.setValue(R,"receiveShadow",B.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Rn.envMap.value=Te,Rn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&F.environment!==null&&(Rn.envMapIntensity.value=F.environmentIntensity),_n&&(Ct.setValue(R,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&Ld(Rn,Rs),le&&Y.fog===!0&&$.refreshFogUniforms(Rn,le),$.refreshMaterialUniforms(Rn,Y,z,ee,d.state.transmissionRenderTarget[w.id]),vs.upload(R,Ph(Fe),Rn,Be)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(vs.upload(R,Ph(Fe),Rn,Be),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ct.setValue(R,"center",B.center),Ct.setValue(R,"modelViewMatrix",B.modelViewMatrix),Ct.setValue(R,"normalMatrix",B.normalMatrix),Ct.setValue(R,"modelMatrix",B.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let an=Y.uniformsGroups;for(let fn=0,Nl=an.length;fn<Nl;fn++){let lr=an[fn];Ve.update(lr,xn),Ve.bind(lr,xn)}}return xn}function Ld(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Dd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,F,X){let Y=fe.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),fe.get(w.texture).__webglTexture=F,fe.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let X=fe.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};let Ud=R.createFramebuffer();this.setRenderTarget=function(w,F=0,X=0){U=w,E=F,C=X;let Y=!0,B=null,le=!1,_e=!1;if(w){let Te=fe.get(w);if(Te.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(Te.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(Te.__hasExternalTextures)Be.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let De=w.depthTexture;if(Te.__boundDepthTexture!==De){if(De!==null&&fe.has(De)&&(w.width!==De.image.width||w.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(_e=!0);let ze=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?B=ze[F][X]:B=ze[F],le=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?B=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[X]:B=ze,I.copy(w.viewport),D.copy(w.scissor),N=w.scissorTest}else I.copy(oe).multiplyScalar(z).floor(),D.copy(Ue).multiplyScalar(z).floor(),N=st;if(X!==0&&(B=Ud),me.bindFramebuffer(R.FRAMEBUFFER,B)&&Y&&me.drawBuffers(w,B),me.viewport(I),me.scissor(D),me.setScissorTest(N),le){let Te=fe.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,X)}else if(_e){let Te=F;for(let ke=0;ke<w.textures.length;ke++){let ze=fe.get(w.textures[ke]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ke,ze.__webglTexture,X,Te)}}else if(w!==null&&X!==0){let Te=fe.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Te.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(w,F,X,Y,B,le,_e,Ie=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){me.bindFramebuffer(R.FRAMEBUFFER,Te);try{let ke=w.textures[Ie],ze=ke.format,De=ke.type;if(!Re.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-Y&&X>=0&&X<=w.height-B&&(w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(F,X,Y,B,Ce.convert(ze),Ce.convert(De),le))}finally{let ke=U!==null?fe.get(U).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,Y,B,le,_e,Ie=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te)if(F>=0&&F<=w.width-Y&&X>=0&&X<=w.height-B){me.bindFramebuffer(R.FRAMEBUFFER,Te);let ke=w.textures[Ie],ze=ke.format,De=ke.type;if(!Re.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,$e),R.bufferData(R.PIXEL_PACK_BUFFER,le.byteLength,R.STREAM_READ),w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ie),R.readPixels(F,X,Y,B,Ce.convert(ze),Ce.convert(De),0);let dt=U!==null?fe.get(U).__webglFramebuffer:null;me.bindFramebuffer(R.FRAMEBUFFER,dt);let Dt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await mu(R,Dt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,$e),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,le),R.deleteBuffer($e),R.deleteSync(Dt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,X=0){let Y=Math.pow(2,-X),B=Math.floor(w.image.width*Y),le=Math.floor(w.image.height*Y),_e=F!==null?F.x:0,Ie=F!==null?F.y:0;Be.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,_e,Ie,B,le),me.unbindTexture()};let Nd=R.createFramebuffer(),Fd=R.createFramebuffer();this.copyTextureToTexture=function(w,F,X=null,Y=null,B=0,le=null){le===null&&(B!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=B,B=0):le=0);let _e,Ie,Te,ke,ze,De,$e,dt,Dt,St=w.isCompressedTexture?w.mipmaps[le]:w.image;if(X!==null)_e=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,ke=X.min.x,ze=X.min.y,De=X.isBox3?X.min.z:0;else{let In=Math.pow(2,-B);_e=Math.floor(St.width*In),Ie=Math.floor(St.height*In),w.isDataArrayTexture?Te=St.depth:w.isData3DTexture?Te=Math.floor(St.depth*In):Te=1,ke=0,ze=0,De=0}Y!==null?($e=Y.x,dt=Y.y,Dt=Y.z):($e=0,dt=0,Dt=0);let gt=Ce.convert(F.format),Fe=Ce.convert(F.type),At;F.isData3DTexture?(Be.setTexture3D(F,0),At=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Be.setTexture2DArray(F,0),At=R.TEXTURE_2D_ARRAY):(Be.setTexture2D(F,0),At=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);let ot=R.getParameter(R.UNPACK_ROW_LENGTH),xn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),kr=R.getParameter(R.UNPACK_SKIP_PIXELS),_n=R.getParameter(R.UNPACK_SKIP_ROWS),Rs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,St.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,St.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ke),R.pixelStorei(R.UNPACK_SKIP_ROWS,ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,De);let Ct=w.isDataArrayTexture||w.isData3DTexture,Rn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let In=fe.get(w),an=fe.get(F),fn=fe.get(In.__renderTarget),Nl=fe.get(an.__renderTarget);me.bindFramebuffer(R.READ_FRAMEBUFFER,fn.__webglFramebuffer),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nl.__webglFramebuffer);for(let lr=0;lr<Te;lr++)Ct&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,B,De+lr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fe.get(F).__webglTexture,le,Dt+lr)),R.blitFramebuffer(ke,ze,_e,Ie,$e,dt,_e,Ie,R.DEPTH_BUFFER_BIT,R.NEAREST);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||fe.has(w)){let In=fe.get(w),an=fe.get(F);me.bindFramebuffer(R.READ_FRAMEBUFFER,Nd),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fd);for(let fn=0;fn<Te;fn++)Ct?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,In.__webglTexture,B,De+fn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,In.__webglTexture,B),Rn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,an.__webglTexture,le,Dt+fn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,an.__webglTexture,le),B!==0?R.blitFramebuffer(ke,ze,_e,Ie,$e,dt,_e,Ie,R.COLOR_BUFFER_BIT,R.NEAREST):Rn?R.copyTexSubImage3D(At,le,$e,dt,Dt+fn,ke,ze,_e,Ie):R.copyTexSubImage2D(At,le,$e,dt,ke,ze,_e,Ie);me.bindFramebuffer(R.READ_FRAMEBUFFER,null),me.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Rn?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(At,le,$e,dt,Dt,_e,Ie,Te,gt,Fe,St.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(At,le,$e,dt,Dt,_e,Ie,Te,gt,St.data):R.texSubImage3D(At,le,$e,dt,Dt,_e,Ie,Te,gt,Fe,St):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,le,$e,dt,_e,Ie,gt,Fe,St.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,le,$e,dt,St.width,St.height,gt,St.data):R.texSubImage2D(R.TEXTURE_2D,le,$e,dt,_e,Ie,gt,Fe,St);R.pixelStorei(R.UNPACK_ROW_LENGTH,ot),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,kr),R.pixelStorei(R.UNPACK_SKIP_ROWS,_n),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Rs),le===0&&F.generateMipmaps&&R.generateMipmap(At),me.unbindTexture()},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){E=0,C=0,U=null,me.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var ox={oval:[[0,.02],[.09,.61],[.26,.89],[.5,1],[.74,.89],[.91,.61],[1,.02]],leg:[[0,.01],[.035,.6],[.09,.74],[.47,.89],[.81,1],[.94,.98],[1,.46]],sleeve:[[0,.63],[.05,.8],[.6,.95],[.78,1],[.91,.93],[.98,.56],[1,.02]],coat:[[0,.998],[.035,1],[.22,.976],[.45,.87],[.74,1],[.85,1.04],[.94,.92],[1,.41]],blouse:[[0,1],[.12,1.02],[.42,.76],[.69,.95],[.85,1],[.94,.89],[1,.39]],skirt:[[0,1],[.04,1],[.7,.78],[.89,.73],[1,.63]],boot:[[0,.69],[.12,.97],[.35,1],[.57,.98],[.76,.86,-.12],[.98,.72,-.39],[1,.34,-.38]],head:[[0,.33,.46],[.055,.58,.32],[.19,.78,.15],[.43,.98,.02],[.62,1,0],[.83,.94,-.02],[.97,.73,-.08],[1,.45,-.07]],fringe:[[0,.74,-.21],[.15,.96,-.07],[.43,1,0],[.74,.86,0],[.94,.55,0],[1,.09,0]],case:[[0,.8],[.1,.98],[.2,1],[.85,1],[.97,.91],[1,.67]]};function ax(n){let e=ox[n],t=n==="head"?24:n==="case"?8:12,i=new ri,r=[],s=[],o=[];for(let a=0;a<e.length;a++){let[l,c,h=0]=e[a];for(let f=0;f<=t;f++){let u=(f/t-.5)*at,m=Math.cos(u),g=Math.sin(u),x=M=>n==="case"?Math.sign(M)*Math.pow(Math.abs(M),.32):M,p=x(g)*c,d=x(m)*c+h,y=l;if(n==="head"&&(d+=Math.max(m,0)**28*(a===3?.208:a===2?.06:.015)),n==="fringe"&&(y-=(Math.max(0,-m)*.99+.48*(1-m*m)+.15*Math.pow(Math.sin(3*u+.2),2))*(1-l),d+=m*.07*Math.sin(u*3+.4)*(1-l)),r.push(p,y-.5,d),s.push(.5+u*.278,1-l),a&&f){let M=a*(t+1)+f;o.push(M-t-2,M-t-1,M,M-t-2,M,M-1)}}}return i.setAttribute("position",new Tn(r,3)),i.setAttribute("uv",new Tn(s,2)),i.setIndex(o),i.computeVertexNormals(),i}function Ku(n,e){let t=new Map,i=new _t,r=[0,1,2,3].map(o=>{let a=ur["face"+o];return new vt(a.x/4096,a.y/mi,a.w/4096,a.h/mi)}),s=new rn({side:mn,uniforms:{sheet:{value:e},heads:{value:r}},vertexShader:`
 attribute vec4 paint;
 varying vec3 vNormal,vLook;
 varying vec4 paintV;
 varying vec2 coord;
 void main(){
   vec4 world=instanceMatrix*vec4(position,1.);
   mat3 rot=mat3(instanceMatrix);
   vec3 length2=vec3(dot(rot[0],rot[0]),dot(rot[1],rot[1]),dot(rot[2],rot[2]));
   vNormal=normalize(rot*(normal/max(length2,vec3(.000001))));
   vLook=cameraPosition-world.xyz;
   coord=uv;paintV=paint;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`,fragmentShader:`
 varying vec3 vNormal,vLook;
 varying vec2 coord;
 varying vec4 paintV;
 uniform sampler2D sheet;
 uniform vec4 heads[4];
 void main(){
   vec3 n=normalize(vNormal),v=normalize(vLook),c=paintV.rgb;
   if(paintV.a>=0.){
     vec4 box=heads[int(paintV.a+.1)];
     vec2 st=vec2(.5+(coord.x-.5)*.95,coord.y);
     vec3 face=texture2D(sheet,box.xy+clamp(st,.01,.985)*box.zw).rgb;
     c=mix(c,face,1.-smoothstep(.34,.433,abs(coord.x-.5)));
   }
   float direct=dot(n,normalize(vec3(.53,.86,.34)));
   float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
   c*=vec3(.67,.64,.73)+vec3(.39,.36,.27)*max(direct,0.)+.12*n.y;
   if(paintV.a<0.){
    float folds=sin(44.*coord.y+2.*sin(13.*coord.x))+sin(77.*coord.y+sin(33.*coord.x));
    c*=1.+.031*folds;
   }
   c+=rim*vec3(.165,.126,.085)+vec3(.028,.026,.04);
   gl_FragColor=vec4(mix(c,vec3(.43,.35,.54),min(.45,length(vLook)*.0034)),1.);
 }`});return o=>{for(let[a,l]of t)l.mesh.count=0;for(let[a,l]of o.parts){if(!l.n)continue;let c=t.get(a);if(!c||c.cap<l.n){c&&(n.remove(c.mesh),c.mesh.dispose(),c.mesh.geometry.dispose());let u=2**Math.ceil(Math.log2(Math.max(32,l.n))),m=ax(a),g=new Ai(new Float32Array(u*4),4).setUsage(gs);m.setAttribute("paint",g);let x=new Tr(m,s,u);x.frustumCulled=!1,x.instanceMatrix.setUsage(gs),n.add(x),c={mesh:x,paint:g,cap:u},t.set(a,c)}let{mesh:h,paint:f}=c;h.count=l.n;for(let u=0;u<l.n;u++){let[m,g,x,p,d,y,M,v,T,E,C,U,b,S]=l[u];i.set(p,M,E,m,d,v,C,g,y,T,U,x,0,0,0,1),h.setMatrixAt(u,i),f.setXYZW(u,(b>>16)/255,(b>>8&255)/255,(b&255)/255,S)}h.instanceMatrix.needsUpdate=f.needsUpdate=!0}}}var Zu=[15721166,12866627,2106679,9464920,12834783,14921308,2254438,6694970,4740472,15779244,15722719,3556160],Ju=[2168090,3154210,4269602,1577755,2431520],lx=[15051651,14459e3,13470301,14524533];function ho(n,e){return n.id=e,n.look=(e*7+Math.floor(e/7))%4,n.top=Zu[(e*7+Math.floor(e/5))%Zu.length],n.pants=[3155249,3555932,11770501,2897214,6058634][e%5],n.hair=Ju[e%Ju.length],n.face=lx[n.look],n}function fo(n,e,t,i,r){let{x:s,z:o,s:a,phase:l,top:c,pants:h,hair:f,face:u,look:m,id:g}=e,x=e.base||0,p=e.angle??(e.dir>0?0:Math.PI),d=Math.cos(p),y=Math.sin(p),M=m%2===0,v=M&&g%3!==0,T=t<15,E=t<7.5,C=!e.pose,U=e.pose==="photo",b=e.pose==="model",S=C?Math.sin(l):0,I=2/Math.PI*Math.asin(S)*(e.reach??.29),D=(C?.018:.012)*Math.sin(r*1.82+g)+(C?0:.018*Math.sin(g)),N=C?.026*(1-S*S):D*.31,O=1+D*.24,V=M?.192:.226,G=g%4===1,ee=g%4?15524563:3221297,z=(Z,j,pe)=>[s+a*(d*Z+y*pe),x+j*a,o+a*(d*pe-y*Z)],K=Math.cos(i),ie=Math.sin(i);function oe(Z,j,pe,R,Ge,Me,Re,me,We=-1,fe=null,Be=0){var Ne;let[Ke,it,A]=z(j,pe,R),_=Math.cos(p+Be),k=0,q=-Math.sin(p+Be),$=0,H=Me*a,ve=0;if(fe){let[Ce,de,Ve]=z(...fe);$=(Ce-Ke)*2,H=(de-it)*2,ve=(Ve-A)*2;let L=(_*$+q*ve)/Math.max(1e-5,$*$+H*H+ve*ve);_-=$*L,k=-H*L,q-=ve*L;let se=Math.hypot(_,k,q)||1;_/=se,k/=se,q/=se}if(!n.gpuPeople||t>21){let Ce=d*K-y*ie,de=Math.hypot(Ge*Ce,Re*(y*K+d*ie))*a,Ve=We>=0&&Ce>.59,L=K,se=0,ue=ie;if(fe){let ft=$*K+ve*ie,tt=Math.hypot(H,ft)||1;L*=H/tt,se=-ft/tt,ue*=H/tt}let be=Z==="blouse"||Z==="coat",Q=.43*a*Math.hypot(Re*Ce,Ge*(y*K+d*ie))+(Z==="skirt"?.042:be?.024:Z==="fringe"?.037:0),Ae=de*(fe?1.06:1),He=Ve?"portrait"+We:Z==="skirt"?"skirtMask":be?"torsoMask":Z==="case"?"white":fe?"sleeveMask":"roundMask";n.q(Ke-ie*Q,it,A+K*Q,L*Ae,se*Ae,ue*Ae,-$,-H,-ve,He,Ve?15457998:me);return}let ce=Math.hypot($,H,ve)||1,we=Ge*a*.5,Se=Re*a*.5/ce,ne=n.parts.get(Z);ne||(ne=[],ne.n=0,n.parts.set(Z,ne));let he=ne[Ne=ne.n++]??(ne[Ne]=new Float32Array(14));he[0]=Ke,he[1]=it,he[2]=A,he[3]=_*we,he[4]=k*we,he[5]=q*we,he[6]=$,he[7]=H,he[8]=ve,he[9]=(k*ve-q*H)*Se,he[10]=(q*$-_*ve)*Se,he[11]=(_*H-k*$)*Se,he[12]=me,he[13]=We}function Ue(Z,j,pe,R,Ge,Me=R){oe(Z,(j[0]+pe[0])/2,(j[1]+pe[1])/2,(j[2]+pe[2])/2,R,0,Me,Ge,-1,pe)}n.floor(s,x+.052,o,1.18*a,1.05*a,"shade",16777215,.93),n.floor(s-.17,x+.048,o+.21,1.54*a,1.89*a,"shade",16777215,.44);let st=1.387+N,et=.909+N,je=1.477+N;oe(M?"blouse":"coat",D,1.148+N,0,V*2,.622,.302*O,c),oe("oval",0,et-.008,0,M?.355:.35,.219,.246,v?c:h),v&&oe("skirt",0,.73+N,0,.536,.542,.398,g%2?c:h),T&&g%4===0&&oe("case",D,1.004+N,0,V*1.94,.038,.308,5847345),oe("oval",D,je,0,.132,.216,.124,u);let J=C?D*10:Math.sin(r*.96+g)*.086;if(oe("head",D,1.609+N,.022,.175,.224,.204,u,m,null,J),oe("fringe",D,1.725+N,-.009,.209,.134,.25,f,-1,null,J),oe("oval",D,1.637+N,-.058,.203,.246,.184,f),M?(oe("oval",D,1.471+N,-.109,.237,.426,.163,f),g%3===0&&oe("oval",D,1.742+N,-.114,.132,.145,.146,f)):g%4===3&&(oe("fringe",D,1.741+N,0,.236,.106,.26,c),oe("oval",D,1.699+N,.128,.207,.022,.153,c)),T){if(g%7===2){for(let Z of[-1,1])oe("case",D+Z*.042,1.631+N,.116,.082,.046,.012,2367532);oe("case",D,1.641+N,.127,.035,.009,.009,13151350)}oe("oval",D,je-.051,0,.204,.054,.182,g%3?c:15720122);for(let Z of[-1,1])oe("oval",D+Z*.092,1.601+N,0,.033,.061,.04,u),M&&oe("oval",D+Z*.1,1.561+N,.015,.016,.031,.016,16764552),E&&M&&oe("oval",D+Z*.093,1.56+N,-.027,.055,.271,.121,f);if(g%5===2)for(let Z=0;Z<5;Z++)oe("oval",D,1.37+N-.088*Z,.125,.014,.014,.012,15191955)}if(G&&(oe("case",0,1.195+N,-.192,.332,.428,.194,2697266),oe("case",0,1.09+N,-.29,.27,.18,.075,5064265),T))for(let Z of[-1,1])Ue("case",[.153*Z,1.054+N,.116],[.139*Z,1.43+N,.09],.035,3221558,.058);let te=(r*.151+g*.313)%1,xe=U?ct(Math.min((te-.09)*5,(.93-te)*6)):b?.5+.5*Math.sin(r*.7+g):0,Pe;for(let Z of[-1,1]){let j=(C?.092:.119+.027*Math.sin(g*5))*Z,pe=Z*(C?I:e.pose==="ride"||e.pose==="turn"?0:.084*Math.sin(g)),R=C?Math.max(0,Z*Math.cos(l))*.127:0,Ge=[j,.082+R,pe],Me=[j,.48+R*.46+N,v?pe*.25+.018+R*.27:pe*.48+.041+R*.69];if(v||Ue("leg",[j,Me[1]-.056,Me[2]],[.094*Z,et+.035,0],M?.163:.177,h,.187),Ue("leg",Ge,[j,Me[1]+.065,Me[2]],v?.113:.148,v?u:h,v?.119:.16),oe("boot",j,.071+R,pe+.055,.127,.137,.272,ee),T){oe("oval",j,.029+R,pe+.055,.134,.051,.285,14800839);let[Ke,,it]=z(...Ge);n.floor(Ke,x+.055,it,.39,.41,"shade",16777215,.7)}let Re=V*Z+D,me=[Re,st,0],We=[Re*1.14,1.101+N,-pe*.52-.039],fe=[Re*1.125,.827+N,-pe*.84+.072];if(U)We=[Re*1.02,1.12+.213*xe,.148+.104*xe],fe=[Z*.055,1.209+.349*xe,.312+.139*xe],Pe=[0,fe[1]+.029,fe[2]+.019];else if(e.pose==="relax"&&Z===1)We=[.308,1.139,.022],fe=[.177,.94,.102];else if(b&&Z===1&&(We=[.337,1.167+.105*xe,.084],fe=[.306,1.42+.11*xe,.14],T))for(let Ke of[-1,1])Ue("sleeve",[.306+Ke*.015,fe[1]+.026,.14],[.31+Ke*.04,fe[1]+.11,.14],.018,u);let Be=M?.104:.124;if(Ue("sleeve",We,[me[0],me[1]+.04,me[2]],Be*1.13,c),Ue("leg",fe,[We[0],We[1]+.036,We[2]],Be*.877,g%3===1?c:u),oe("oval",...fe,.079,.115,.086,u),!U&&!b&&!G&&Z===1&&g%3===2){let[Ke,it,A]=fe;if(oe("case",Ke+.052,it-.284,A,.178,.316,.335,g%2?14195023:15260362),T)for(let _ of[-1,1])Ue("case",[Ke+.05,it-.136,A+_*.089],fe,.016,5320744)}}if(Pe){let[Z,j,pe]=Pe;if(oe("case",Z,j,pe,.097,.175,.024,1973032),oe("case",Z,j,pe-.015,.086,.153,.005,7575741),oe("case",Z,j-.042,pe-.018,.085,.054,.004,4345205),oe("oval",Z,j-.052,pe-.021,.018,.018,.003,16772554),oe("oval",Z+.018,j+.056,pe+.011,.033,.032,.016,3753810),te>.56&&te<.583){let[R,Ge,Me]=z(Z,j+.05,pe+.039);n.sprite(R,Ge,Me,.7,.7,i,"halo",15923967,.84)}}}var Et=6144,mt=1024,ju=Et/at,Ki=n=>Et/2+n*ju;function $u(n,e=2){let t=fr(Et,mt),i=Kt(127),r=t.createLinearGradient(0,mt,0,0);for(let[p,d]of[[0,"#ff9d66"],[.095,"#fc7e79"],[.18,"#ba6896"],[.3,"#6859a2"],[.48,"#283e82"],[.72,"#112450"],[1,"#101637"]])r.addColorStop(p,d);P(t,r,0,0,Et,mt);let s=e<2,o=e===3;if(s||o){let p=t.createLinearGradient(0,mt,0,0);[["#ffe0a7","#f8c793","#93c9e5","#62afe4","#356fc1"],["#d1ecff","#b6e8ff","#79bcea","#429cdc","#1255b0"],[],["#514569","#272c51","#121f3a","#070c22","#04091b"]][e].forEach((y,M)=>p.addColorStop([0,.14,.31,.64,1][M],y)),P(t,p,0,0,Et,mt)}let a=Ki(s?e===1?-1.92:-2.83:-.455);if(o||(Rt(t,"#ffb563d6",a,mt-76,550,.52),Rt(t,"#ffde8de3",a,mt-90,210,.7),Je(t,"#fff5c2",a,mt-(e===1?674:221),s?26:39)),!s)for(let p=0;p<1450;p++)Je(t,"#fffdf0"+(i()>.85?"c9":"66"),i()*Et,i()*(mt-292),i()**3*1.35+.22);let l=Array.from({length:65536},()=>i()),c=p=>p*p*(3-2*p);function h(p,d){let y=p|0,M=d|0,v=c(p-y),T=c(d-M),E=(y&255)+((M&255)<<8),C=(y+1&255)+((M&255)<<8);return(1-T)*(l[E]*(1-v)+l[C]*v)+T*(l[E+256&65535]*(1-v)+l[C+256&65535]*v)}let f=fr(Et/2,mt/2),u=f.createImageData(Et/2,mt/2);for(let p=50;p<mt/2;p++)for(let d=0;d<Et/2;d++){let y=d/145,M=p/36+.45*Math.sin(d/134)+.13*Math.sin(d/41),v=h(y,M)*.52+h(y*2,M*2)*.24+h(y*4,M*4)*.13+h(y*8,M*9)*.07+h(y*16,M*19)*.04,T=(p*Et/2+d)*4,E=ct(1-(v-.53)*8)*ct((p-280)/165);u.data[T]=55+E*204,u.data[T+1]=48+E*97,u.data[T+2]=102+E*42,u.data[T+3]=ct((v-.49)*6)*ct((p-100)/190)*ct((512-p)/90)*195}if(s||o)for(let p=0;p<u.data.length;p+=4){let d=u.data[p];u.data[p]=s?248:32,u.data[p+1]=s?248:36,u.data[p+2]=s?250:62,u.data[p+3]*=s?.87:.45}f.putImageData(u,0,0),t.drawImage(f.canvas,0,0,Et,mt);for(let p=0;p<3;p++){let d=(s?["#9caec1","#7a9ab1","#568090"]:["#a66385","#6f507a","#433963"])[p],y=0;for(let M=0;M<Et;M+=2){y=y*.94+(i()-.5)*6;let v=mt-(.73+.3*Math.cos(M/136))*(114+43*Math.sin(M/110)+31*Math.cos(M/47)-p*28)+y;P(t,d,M,v,2,mt-v),p==2&&i()<.52&&P(t,"#ffbe7a",M,v+i()*60,1.35,1.13)}}let m=["#ffe89d","#d9edfc","#ffbb65","#b3dbff","#ff7556","#fbfcff"],g=["#ff2355","#71e4ff","#ffb63c","#2b91ff","#d76eff","#6cffcd"];function x(p,d,y,M=0,v=!1){let T=mt-3,E=T-y,C=p+d,U=g[i()*g.length|0],b=v?"#453557":["#131e40","#241f41","#182745","#1d213d","#252944"][i()*5|0];P(t,s?["#456780","#708395","#567086","#889fa9"][Math.floor(d)%4]:b,p,E,d,y),P(t,"#688add33",p,E,d*.29,y),P(t,"#13123488",p,E,d,3);let S=M?4:3+(i()*3|0),I=M?4:3+(i()*3|0),D=m[i()*m.length|0];for(let O=E+5;O<T;O+=S){let V=i()<.19;for(let G=p+2;G<C-2;G+=I)!V&&i()<.53||(t.globalAlpha=(v?.42:.9)*(.4+.6*i()),P(t,s?"#bdd7e2":i()<.38?m[i()*m.length|0]:D,G,O,I*.56,S*.44));t.globalAlpha=1}if(!M){d>20&&i()<.35&&(P(t,b,p+d*.2,E-6,d*.59,7),P(t,b,p+d*.36,E-19,2,18),Je(t,"#ff392b",p+d*.36+1,E-20,1.6)),!s&&!v&&d>20&&i()<.45&&(t.shadowBlur=6,t.shadowColor=U,P(t,U,p,E+1,d,2.5),i()<.52&&P(t,U,p+1,E,2,y),d>=30&&(P(t,"#190f34",p+1,E+6,d-2,13),Xe(t,U,["\u9999\u6E2F","\u7063\u4ED4","HK","\u4E2D\u74B0","\u6D77\u6E2F","\u5149\u83EF"][i()*6|0],p+d/2,E+13,11,d-3)),t.shadowBlur=0);return}let N=(O,V,...G)=>{t.shadowColor=O,t.shadowBlur=7,It(t,O,V,...G),t.shadowBlur=0};if(M===1){for(let O=0;O<6;O++)P(t,"#223155",p+O*3,E-5*O,d-O*6,8),P(t,"#bbfaff",p+O*3,E-5*O,d-O*6,1.5);for(let O=3;O<d;O+=5){let V=E-5*Math.min(5,Math.floor(Math.min(O,d-O)/3));N("#98dfff",1.6,p+O,T,p+O,V),N("#f2ffff",2.5,p+O,V+61,p+O,V-1)}for(let O=0;O<4;O++)N("#bdffff",2,p,E+66*O+3,C,E+66*O+3)}else if(M===2){Pt(t,"#222640",p,E,C,E-d*.77,C,E+1);for(let V of[0,6])N("#d9eeff",1.7,C-V,E,C-V,E-d*.77-39);let O=y/4;for(let V=0;V<4;V++){let G=E+O*V;N("#b8eeff",2.5,p,G,C,G+O),N("#defcff",2.5,C,G,p,G+O)}N("#d7fcff",2.5,p,T,p,E,C,E-d*.77,C,T)}else{for(let O=0;O<y;O+=9)P(t,"#81e8ff69",p,E+O,d,2);N("#ffe898",3,p,T,p,E,p+d/2,E-34,C,E,C,T),N("#fff6ba",2,p+d/2,E-70,p+d/2,E-22)}}for(let p=0;p<2;p++)for(let d=0;d<Et;){let y=9+i()*36,M=24+i()**2*(p?96:124);x(d,y,M,0,!p),d+=y*(.77+i()*.5)}for(let[p,d,y,M]of[[-.656,57,263,1],[-.285,47,165,2],[-1.23,53,190,3],[-1.9,67,189,1],[-2.42,48,147,2],[.52,50,186,3],[-.84,45,149,0],[-.56,40,137,0],[-.19,38,98,0]])x(Ki(p)-d/2,d,y,M);for(let p=0;p<Et;){let d=16+i()*48;x(p,d,9+i()*37),p+=d*.94}for(let p=0;p<Et;p+=2){let d=i()<.65?"#ffdb86":g[i()*6|0];P(t,d,p,mt-4-i()*4,2,2),i()<.18&&Rt(t,d+"90",p,mt-6,10)}if(P(t,"#17192e",0,mt-3,Et,3),Jt(t,6,i),n&&!s){let y=fr(2360,561);y.drawImage(n,0,0,n.width,n.height*.875,0,0,2360,561),y.globalCompositeOperation="destination-in";for(let[M,v]of[[2360,0],[0,561]]){let T=y.createLinearGradient(0,0,M,v);T.addColorStop(0,"transparent"),T.addColorStop(M?.084:.32,"#fff"),M&&(T.addColorStop(.914,"#fff"),T.addColorStop(1,"transparent")),P(y,T,0,0,2360,561)}t.drawImage(y.canvas,Math.round(Ki(-1.43)-2360/2),mt-561)}o&&(P(t,"#06163e42",0,0,Et,mt),Je(t,"#fffcdf",Ki(-1.16),346,21),Rt(t,"#e4ffff69",Ki(-1.16),346,105)),e===0&&(Rt(t,"#ffc878b3",Ki(-2.83),mt-212,390),Je(t,"#ffffd7",Ki(-2.83),mt-212,22));for(let p=0;p<240;p++)t.globalAlpha=(1-p/240)*.98,t.drawImage(t.canvas,Et-1-p,0,1,mt,p,0,1,mt);return t.globalAlpha=1,t.canvas}function Qu(n){let e=Kt(412),t=fr(512,512);for(let o=0;o<3200;o++){let a=e()*512,l=e()*512,c=e()*22+1;for(let h of[a,a-512])Pt(t,e()<.35?"#c6ecff55":"#080e2d88",h,l,h+c/2,l-1-e()*2,h+c,l,h+.6*c,l+2)}let i=2,r=$u(n),s=0;return{sky:r,wave:t.canvas,change(o){return o===i?!1:(i=o,r.getContext("2d").drawImage($u(n,o),0,0),s++,!0)}}}var ed=`
uniform sampler2D panorama;
uniform vec4 weather;
uniform sampler2D ripples;
uniform vec4 frame;
uniform vec2 angles;
const float TAU = 6.2831853;
vec3 skyline(float u,float height){
 float a=atan(u*cos(angles.y));
 vec3 col=texture2D(panorama,vec2(fract(.5+(angles.x+a)/TAU),clamp(.999-height*.95493/sqrt(1.+u*u),.001,.999))).rgb;
 return mix(col,vec3(.38,.435,.51),weather.y*.44);
}
void main(){
 float time=frame.w*(1.+weather.z*1.92), f=frame.z;
 float u=(gl_FragCoord.x-.5*frame.x)/f;
 float d=(.5*frame.y-gl_FragCoord.y)/f-tan(angles.y);
 if(d<0.){gl_FragColor=vec4(skyline(u,-d),1.);return;}
 float row=d*f;
 float a=sin(row*1.79+time*1.84)+sin(row*.71-time*2.73);
 float reflectHeight=d*(.45+.39*sin(row*3.19+time*.93));
 vec3 reflected=skyline(u+a*(.001+.047*d),reflectHeight);
 vec3 water=mix(vec3(.082,.172,.34),vec3(.026,.072,.157),clamp(d*1.32,0.,1.));
 if(weather.x<1.5)water=vec3(.095,.38,.48);
 vec3 col=mix(water,reflected,.86/(1.+2.44*d));
 vec2 pos=vec2((u+angles.x)*1.13/(.36+2.7*d),log(d+.032)*.45);
 vec4 wave=texture2D(ripples,pos+vec2(-.017,.029)*time);
 vec4 wave2=texture2D(ripples,pos*vec2(1.6,2.3)+vec2(.006,-.018)*time);
 col=mix(col,wave.rgb,wave.a*.84);
 col=mix(col,wave2.rgb,wave2.a*.5);
 gl_FragColor=vec4(col,1.);
}`;function td(n,{sky:e,wave:t},i){let r=new Uint32Array(e.getContext("2d").getImageData(0,0,Et,mt).data.buffer),s=new Uint32Array(t.getContext("2d").getImageData(0,0,512,512).data.buffer),o,a,l,c,h,f="",u;return(m,g,x,p,d,y)=>{i.changed&&(r=new Uint32Array(e.getContext("2d").getImageData(0,0,Et,mt).data.buffer),f=""),y*=1+i.wind*1.7;let M=Math.round(g*.5+Math.tan(d)*x);if((!o||o.width!==m||o.height!==g)&&(o=n.createImageData(m,g),a=new Uint32Array(o.data.buffer),l=a.slice(),c=new Int32Array(m),h=new Float32Array(m),f=""),f!==p||u!==M){f=p,u=M;for(let v=0;v<m;v++){let T=(v+.5-m*.5)/x;c[v]=(Ki(p+Math.atan(T*Math.cos(d)))%Et+Et)%Et|0,h[v]=ju/(x*Math.sqrt(1+T*T))}for(let v=0;v<Math.min(g,M);v++)for(let T=0,E=v*m;T<m;T++){let C=Math.max(0,mt-1-((M-v)*h[T]|0));l[E+T]=r[C*Et+c[T]]}}a.set(l);for(let v=Math.max(M,0);v<g;v++){let T=v-M,E=T/x,C=(Math.sin(T*1.79+y*1.84)+Math.sin(T*.71-y*2.73))*(1+E*42)|0,U=Math.max(0,M-1-(T*(.45+.39*Math.sin(T*3.19+y*.93))|0))*m,b=ct(.86/(1+2.44*E)),S=(Math.log(E+.032)*218+800+y*16&511)*512,I=512/(m*(.29+E*1.97)),D=p*120-y*10;for(let N=0,O=v*m;N<m;N++,D+=I){let V=N+C,G=M>0?l[U+Math.max(0,Math.min(m-1,V))]:4281606673,ee=s[S+(D&511)],z=(ee>>>24)*.0031,K=1-z,ie=(ee&255)*z+K*((G&255)*b+11*(1-b)),oe=(ee>>8&255)*z+K*((G>>8&255)*b+38*(1-b)),Ue=(ee>>16&255)*z+K*((G>>16&255)*b+76*(1-b));a[O+N]=4278190080|Ue<<16|oe<<8|ie}}n.putImageData(o,0,0)}}var Xn=class{constructor(e=!1){this.faces=[],this.len=0,this.gpuPeople=e,this.parts=new Map}clear(){this.len=0;for(let e of this.parts.values())e.n=0}q(e,t,i,r,s,o,a,l,c,h="white",f=16777215,u=1){var g,x;let m=(g=this.faces)[x=this.len++]??(g[x]=new Array(14));m[0]=e,m[1]=t,m[2]=i,m[3]=r,m[4]=s,m[5]=o,m[6]=a,m[7]=l,m[8]=c,m[9]=ur[h],m[10]=f>>16,m[11]=f>>8&255,m[12]=f&255,m[13]=u}front(e,t,i,r,s,...o){this.q(e,t,i,r,0,0,0,-s,0,...o)}side(e,t,i,r,s,...o){this.q(e,t,i,0,0,-r,0,-s,0,...o)}floor(e,t,i,r,s,...o){this.q(e,t,i,r,0,0,0,0,s,...o)}box(e,t,i,r,s,o,a,l=a,c=a){this.front(e,t,i+o*.5,r,s,"white",a),this.front(e,t,i-o*.5,r,s,"white",a),this.side(e-r*.5,t,i,o,s,"white",l),this.side(e+r*.5,t,i,o,s,"white",l),this.floor(e,t+s*.5,i,r,o,"white",c),this.floor(e,t-s*.5,i,r,o,"white",l)}sprite(e,t,i,r,s,o,...a){this.q(e,t,i,r*Math.cos(o),0,r*Math.sin(o),0,-s,0,...a)}};function hh(){let n=new tn(64,1,.055,280);return n.rotation.order="YXZ",n}function nd(n,e,t){let i=Qu(t),r=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!r){let S=td(e.getContext("2d",{alpha:!1}),i,nt);return{...cx(n),ocean(...I){nt.changed=i.change(nt.time),S(...I)}}}e.hidden=!0;let s=new bl({canvas:n,context:r,alpha:!0,antialias:!0});s.setClearColor(0,0),s.setPixelRatio(1);let o=new $s,a=new Er(pi.canvas);a.flipY=!1,a.anisotropy=Math.min(4,s.capabilities.getMaxAnisotropy());let l=Ku(o,a),c=new Er(i.sky),h=new Er(i.wave);for(let S of[c,h])S.flipY=!1,S.wrapS=Sr,S.generateMipmaps=!1,S.minFilter=En;h.wrapT=Sr;let f={value:new vt},u={weather:f,panorama:{value:c},ripples:{value:h},frame:{value:new vt},angles:{value:new lt}},m=new nn(new Xi(2,2),new rn({uniforms:u,vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:ed,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=1,o.add(m);let g=hh(),x=new Un(2,2),p={value:null},d={value:-100},y={value:0},M={value:new lt},v=new Xi,T=[0,1].map(S=>new rn({uniforms:{sheet:{value:a},polish:p,plane:d,pass:y,display:M,weather:f,clock:u.frame},transparent:!!S,depthWrite:!S,side:mn,forceSinglePass:!0,vertexShader:`
 attribute vec4 sheetRect;
 attribute vec4 tint;
 uniform vec4 weather, clock;
 varying vec2 vUV;
 varying vec4 vTint;
 varying float depth;
 varying vec3 world;
 void main(){
  vUV=sheetRect.xy+vec2(uv.x,1.-uv.y)*sheetRect.zw;
  vTint=tint;
  world=(instanceMatrix*vec4(position,1.)).xyz;
  if(weather.z>.45 && sheetRect.z>.09 && abs(sheetRect.w-.15)<.001 && world.y>2. && world.y<10.)
     world.z+=weather.z*.31*uv.y*sin(clock.w*4.+instanceMatrix[3].x);
  vec4 pos=modelViewMatrix*vec4(world,1.);
  depth=-pos.z;
  gl_Position=projectionMatrix*pos;
 }`,fragmentShader:`
 uniform sampler2D sheet,polish;
 uniform float plane,pass;
 uniform vec2 display;
 uniform vec4 weather, clock;
 varying vec2 vUV;
 varying vec4 vTint;
 varying float depth;
 varying vec3 world;
 void main(){
  if(pass>.5&&world.y<plane+.04)discard;
  vec4 col=texture2D(sheet,vUV)*vTint;
  if(col.a < ${S?"0.012":"0.42"})discard;
  bool outside=weather.w<.5;
  bool day=weather.x<1.5;
  if(outside&&day){
    vec3 n=normalize(cross(dFdx(world),dFdy(world)));
    float light=.98+.27*abs(dot(n,normalize(vec3(-.4,.76,.49))));
    col.rgb=col.rgb*light+(1.-col.rgb)*vec3(.116,.14,.14);
    if(weather.x<.5) col.rgb*=vec3(1.09,.976,.863);
  }
  if(weather.x>2.5&&outside)col.rgb*=vec3(.78,.84,.96)+smoothstep(.58,.97,col.r)*.2;
  if(outside)col.rgb=mix(col.rgb,vec3(.23,.28,.38),weather.y*.22);
  vec3 fog=day?vec3(.66,.76,.83):weather.x>2.5?vec3(.13,.18,.31):vec3(.43,.35,.54);
  col.rgb=mix(col.rgb,fog,min(.93,depth*(.0028+weather.y*.002)+smoothstep(110.,170.,depth)*.4));

  if(plane>-.5&&pass<.5&&abs(world.y-plane)<(plane<.01?.054:.003)&&vTint.w>.99){
   vec2 uv=gl_FragCoord.xy/display;
   uv.y=1.-uv.y;
   float w=weather.y;
   float puddle=smoothstep(.43,.83,.5+.26*sin(world.x*1.7+sin(world.z*2.4))+.27*cos(world.z*2.+sin(world.x*3.)));
   uv.y+=w*sin(120.*world.z+sin(world.x*22.)+clock.w*3.)*.002;
   vec2 sm=vec2(.0019,.005);
   vec4 c=texture2D(polish,uv)*.4;
   c+=.15*(texture2D(polish,uv+sm)+texture2D(polish,uv-sm)+texture2D(polish,uv+vec2(sm.x,-sm.y))+texture2D(polish,uv+vec2(-sm.x,sm.y)));
   float amount=(plane<1.? .24:plane>6.? .145:.31)*smoothstep(.0,3.,depth);
   if(plane<.01)amount=(.18+.28*puddle)*w+.048;
   col.rgb=mix(col.rgb,c.rgb,amount*c.a);
  }
  gl_FragColor=col;
 }`})),E=new Map,C=new _t;function U(S){for(let I of S)I&&(o.remove(I),I.geometry.dispose(),I.dispose())}function b(S,I){let D=E.get(S);if(!(D&&!I)){D||(D=[],E.set(S,D));for(let N=0;N<2;N++){let O=0;for(let z=0;z<S.len;z++)+(S.faces[z][13]<1)===N&&O++;let V=D[N];if(!O){V&&(V.count=0);continue}if(!V||O>V.instanceMatrix.count){V&&U([V]);let z=I?2**Math.ceil(Math.log2(O)):O,K=v.clone();for(let ie of["sheetRect","tint"])K.setAttribute(ie,new Ai(new Float32Array(z*4),4));V=D[N]=new Tr(K,T[N],z),V.frustumCulled=!I,I&&V.instanceMatrix.setUsage(gs),o.add(V)}V.count=O;let G=V.geometry.attributes,ee=0;for(let z=0;z<S.len;z++){let K=S.faces[z];if(+(K[13]<1)!==N)continue;let ie=K[9];C.set(K[3],-K[6],0,K[0],K[4],-K[7],0,K[1],K[5],-K[8],0,K[2],0,0,0,1),V.setMatrixAt(ee,C),ie===ur.white?G.sheetRect.setXYZW(ee,(ie.x+2)/4096,(ie.y+2)/mi,0,0):G.sheetRect.setXYZW(ee,(ie.x+.5)/4096,(ie.y+.5)/mi,(ie.w-1)/4096,(ie.h-1)/mi),G.tint.setXYZW(ee++,K[10]/255,K[11]/255,K[12]/255,K[13])}V.instanceMatrix.needsUpdate=G.sheetRect.needsUpdate=G.tint.needsUpdate=!0,I||V.computeBoundingSphere()}}}return{name:"Three.js \xB7 WebGL 2",ocean(S,I,D,N,O,V){i.change(nt.time)&&(c.needsUpdate=!0),f.value.set(nt.time,nt.rain,nt.wind,+nt.inside),u.frame.value.set(S,I,D,V),u.angles.value.set(N,O)},resize(S,I){s.setSize(S,I,!1),M.value.set(S,I);let D=Math.min(.42,516/Math.max(S,I));x.setSize(Math.max(1,Math.round(D*S)),Math.max(1,Math.round(D*I)))},draw(S,I,D,N){for(let[ie,oe]of E)ie!==D&&!I.includes(ie)&&(U(oe),E.delete(ie));for(let ie of I)b(ie,!1);b(D,!0),l(D);let{x:O,y:V,z:G}=S.position,[ee,z]=Ft(O,G),K=0;return d.value=-100,N&&z>=-25&&z<343&&(ee>-18&&ee<36&&z<.05&&(d.value=.024),ee>-18&&ee<36&&z>9.57&&z<287.04&&(d.value=Ye),V>xt+1&&z>=299&&(d.value=xt)),N&&nt.wet>.3&&!nt.inside&&d.value<0&&(d.value=.001),d.value>0&&(g.copy(S),g.position.y=2*d.value-V,g.rotation.x*=-1,y.value=1,p.value=null,m.visible=!1,s.setRenderTarget(x),s.render(o,g),K=s.info.render.calls,s.setRenderTarget(null),y.value=0,p.value=x.texture,m.visible=!0),s.render(o,S),s.info.render.calls+K+" draws"}}}function cx(n){let e=n.getContext("2d"),t=pi.getImageData(0,0,4096,mi).data,i,r,s,o,a,l,c,h,f=[],u,m=new _t,g=.055,x=Array.from({length:10},()=>new Float64Array(5)),p,d,y;function M(T){let E=T[9],C=m.elements,U=T[3]*C[0]+T[4]*C[4]+T[5]*C[8],b=T[3]*C[1]+T[4]*C[5]+T[5]*C[9],S=-(T[3]*C[2]+T[4]*C[6]+T[5]*C[10]),I=T[6]*C[0]+T[7]*C[4]+T[8]*C[8],D=T[6]*C[1]+T[7]*C[5]+T[8]*C[9],N=-(T[6]*C[2]+T[7]*C[6]+T[8]*C[10]),O=-(T[0]*C[2]+T[1]*C[6]+T[2]*C[10]+C[14]),V=O+(Math.abs(S)+Math.abs(N))*.5;if(V<g)return;let G=T[0]*C[0]+T[1]*C[4]+T[2]*C[8]+C[12],ee=T[0]*C[1]+T[1]*C[5]+T[2]*C[9]+C[13];if((Math.abs(G)-(Math.abs(U)+Math.abs(I))*.5)*u>V*i*.5||(Math.abs(ee)-(Math.abs(b)+Math.abs(D))*.5)*u>V*r*.5)return;for(let Z=0;Z<4;Z++){let j=Z===1||Z===2?.5:-.5,pe=Z>1?.5:-.5,R=x[Z];R[0]=G+U*j+I*pe,R[1]=ee+b*j+D*pe,R[2]=O+S*j+N*pe,R[3]=E.x+.5+(E.w-1)*(j+.5),R[4]=E.y+.5+(E.h-1)*(pe+.5)}let z=4;for(let Z=0;Z<4;Z++){let j=x[(Z+3)%4],pe=x[Z];if(j[2]<g!=pe[2]<g){let R=(g-j[2])/(pe[2]-j[2]),Ge=x[z++];for(let Me=0;Me<5;Me++)Ge[Me]=j[Me]+(pe[Me]-j[Me])*R}pe[2]>=g&&x[z++].set(pe)}if(z<7)return;let K=r,ie=0,oe=i,Ue=0;for(let Z=4;Z<z;Z++){let j=x[Z],pe=1/j[2];j[0]=j[0]*u*pe+i*.5,j[1]=r*.5-j[1]*u*pe,j[2]=pe,j[3]*=pe,j[4]*=pe,K=Math.min(K,j[1]),ie=Math.max(ie,j[1]),oe=Math.min(oe,j[0]),Ue=Math.max(Ue,j[0])}if(Ue<0||oe>=i||ie<0||K>=r)return;K=Math.max(0,Math.ceil(K-.5)),ie=Math.min(r,Math.ceil(ie-.5));let st=0;for(let Z=4;Z<z;Z++){let j=x[Z],pe=x[Z+1===z?4:Z+1];st+=j[0]*pe[1]-pe[0]*j[1]}if(Math.abs(st)<.22)return;y++;for(let Z=4;Z<z;Z++){let j=x[Z],pe=x[Z+1===z?4:Z+1],R=j[1]>pe[1]==st>0?p:d;if(j[1]>pe[1]){let me=j;j=pe,pe=me}let Ge=Math.max(K,Math.ceil(j[1]-.5)),Me=Math.min(ie,Math.ceil(pe[1]-.5));if(Ge>=Me)continue;let Re=1/(pe[1]-j[1]);for(let me=Ge;me<Me;me++){let We=(me+.5-j[1])*Re,fe=me*4;R[fe]=j[0]+(pe[0]-j[0])*We,R[fe+1]=j[2]+(pe[2]-j[2])*We,R[fe+2]=j[3]+(pe[3]-j[3])*We,R[fe+3]=j[4]+(pe[4]-j[4])*We}}let et=Math.min(.9,Math.max(0,O*.0034)+Math.max(0,(O-104)*.01)),je=T[10]*(1-et)/255,J=T[11]*(1-et)/255,te=T[12]*(1-et)/255,xe=T[13],Pe=E===ur.white;for(let Z=K;Z<ie;Z++){let j=Z*4,pe=p[j],R=d[j],Ge=Math.max(0,Math.ceil(pe-.5)),Me=Math.min(i,Math.ceil(R-.5));if(Me<=Ge)continue;let Re=1/(R-pe),me=(d[j+1]-p[j+1])*Re,We=(d[j+2]-p[j+2])*Re,fe=(d[j+3]-p[j+3])*Re,Be=Ge+.5-pe,Ke=p[j+1]+Be*me,it=p[j+2]+Be*We,A=p[j+3]+Be*fe;for(let _=Z*i+Ge,k=Z*i+Me;_<k;_++,Ke+=me,it+=We,A+=fe){if(a[_]>Ke)continue;let q=4*_,$=Pe?0:((A/Ke|0)*4096+(it/Ke|0))*4,H=Pe?xe:t[$+3]*xe/255;if(H<.012)continue;let ve=(Pe?255:t[$])*je+et*110,ce=(Pe?255:t[$+1])*J+et*89,we=(Pe?255:t[$+2])*te+et*137;if(xe===1){if(H<.42)continue;a[_]=Ke,o[q]=ve,o[q+1]=ce,o[q+2]=we,o[q+3]=255}else{let Se=o[q+3]*(1-H)/255,ne=Se+H;o[q]=(ve*H+o[q]*Se)/ne,o[q+1]=(ce*H+o[q+1]*Se)/ne,o[q+2]=(we*H+o[q+2]*Se)/ne,o[q+3]=255*ne}}}}function v(T,E){for(let C=0;C<T.len;C++){let U=T.faces[C];U[13]<1===E&&M(U)}}return{name:"Three.js \xB7 CPU",resize(T,E){i=n.width=T,r=n.height=E,s=e.createImageData(i,r),o=s.data,a=new Float32Array(i*r),l=a.slice(),c=o.slice(),p=new Float64Array(r*4),d=p.slice(),h=""},draw(T,E,C){m.copy(T.matrixWorldInverse),u=r*.5*T.projectionMatrix.elements[5];let U=m.elements.join(",");if(y=0,h!==U||f.length!==E.length||E.some((b,S)=>b!==f[S])){h=U,f=E.slice(),o.fill(0),a.fill(0);for(let b of E)v(b,!1);for(let b of E)v(b,!0);l.set(a),c.set(o)}else o.set(c),a.set(l);return v(C,!1),v(C,!0),e.putImageData(s,0,0),"CPU"}}}var Le=144,hx=-496,uh=-432,$i=1.8,ji=.35,mo=12,Ms=[["\u661F\u5149\u5927\u9053","\u7DAD\u6E2F\u6D77\u6FF1",...Gt(72,6.6).point(0,0),-1.29,.03],["\u5C16\u6771\u7AD9","\u5DF4\u58EB\u7AD9",...yt(51,-14).point(0,0),yt(51).a+.28,.08],["\u5C16\u6C99\u5480\u9418\u6A13","\u4E5D\u5EE3\u9435\u8DEF \xB7 \u6C34\u6C60",116,-432.5,-1.565,.249],Qh,jh,["\u9999\u6E2F\u592A\u7A7A\u9928","\u68B3\u58EB\u5DF4\u5229\u9053",190,-173,-.51,.18],["K11 MUSEA","\u6D77\u65C1\u5165\u53E3 \xB7 \u4E2D\u5EAD",...Ot.point(-11,14),Ot.a+1.09,.2],...qh,["\u674E\u5C0F\u9F8D\u9285\u50CF","\u661F\u5149\u5927\u9053\u6771\u7AEF",...Kn.point(6.1,-2.7),Kn.a-1.99,.014],["\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3","\u89C0\u666F\u53F0 \xB7 \u6D77\u65C1\u6A13\u68AF",13,-348,-1.87,.02],["\u7684\u58EB","\u68B3\u58EB\u5DF4\u5229\u9053 \xB7 \u958B\u8ECA\u9580",...yt(-146,-10.38).point(0,0),yt(-146).a+1.48,-.17],["\u96FB\u55AE\u8ECA","\u68B3\u58EB\u5DF4\u5229\u9053 \xB7 \u9A0E\u8ECA",...yt(-313,9.66).point(0,0),yt(-313).a-1.43,-.19],["\u9999\u6E2F\u85DD\u8853\u9928","\u6D77\u65C1\u5EE3\u5834",24,-210,1.99,.21],["K11 MUSEA \u4E2D\u5EAD","\u5730\u4E0B \xB7 \u91D1\u8272\u540A\u98FE",...Ot.point(26,0),Ot.a+1.58,.21],["\u4E5D\u9F8D\u516C\u773E\u78BC\u982D","\u6C34\u908A\u9577\u5ECA",4.6,-365,-1.35,-.04],Oh],Pi=8675916,Tl=3023152,go=15655107,li=16768394,Qi=13605468,po=3224646;function fx(n,e){if(n>=22&&n<=61&&Math.abs(e-Le)<=11)return $i;if(Math.abs(e-Le)>7.8)return 0;let t=Math.min(n-13,66-n);if(t<=0)return 0;if(t>=mo*ji)return $i;let i=Math.floor(t/ji),r=ct((t/ji-i)*1.6);return(i+r*r*(3-2*r))*$i/mo}var fh=(n,e,t)=>Math.abs(n-e)<t;function ux(n,e){let t=Math.abs(e-Le);return!!(t<80.32&&(n>21.68&&n<61.32&&(t>10.59||(fh(n,22,.42)||fh(n,61,.42))&&t>3.76)||(n>12.68&&n<21.7||n>61.28&&n<66.32)&&t>7.42&&t<11.36||n>61&&n<64.4&&fh(t,11.55,.92)||n>18.04&&n<21.75&&t>10.85))}function Nr(n,e,t=!1){if(e<-542&&Ft(n,e)[1]>=0)return No(n,e,t);if(e<-448)return ef(n,e);if(e<-270)return Nh(n,e);let[i,r]=Ot.inverse(n,e);return fx(i,r+Le)}function El(n,e,t=!1){if(t)return Wl(n,e,!0);if(e<-450){if(Bh(n,e))return!0;if(e<-542){let[c,h]=Ft(n,e);if(h>342||h>6&&c>36||Wl(n,e))return!0}}let[i,r]=Jn(n,e),[s,o]=Zt(n,e);if(s>8.1&&e>-461&&e<-138&&Ps(n,e)>=0)return!1;if(i<.57||r>425||r<-925||s>15.2||n>436||e<-462&&n>179||e<-433&&tf(n,e)||e>=-409&&e<=-259&&Math.abs(n-26)<1.5&&Math.abs(e+398-Math.round((e+398)/12)*12)<1.5||Math.abs(n-130)<1.5&&e>-201&&e<-134.49&&Math.abs(e+199-Math.round((e+199)/9)*9)<1.49||Math.abs(Math.abs(e+432.5)-9.1)<1.47&&n>45&&n<103.24&&Math.abs(n-46.75-Math.round((n-46.75)/11)*11)<1.47||Math.abs(e-uh)<4.08&&Math.abs(n-36)<4.08)return!0;for(let[c,h,f,u]of[...Is,Uh])if(n>c-.3&&n<h+.3&&e>f-.3&&e<u+.3)return!0;if(Math.hypot(n-168,e+215)<21.2||e>cr[0]&&e<cr[1]&&n>8.66&&n<17.34&&(n<9.64||n>16.36)||Math.hypot(n-Kn.x,e-Kn.z)<2.74)return!0;if(Math.abs(r-311)<44){let[c,h]=Gt(311,66).inverse(n,e);if(Math.abs(c)<25.6&&Math.abs(h)<36.38)return!0}if(o>qt&&o<Yt){let c=o-qt,h=c-32*Math.floor(c/32);if(Math.abs(s+13.1)<1.48&&Math.abs(h-14)<1.56&&Math.abs(o-39)>14||Math.abs(s-10.3)<.38&&Math.abs(h-10)<.45||Math.abs(s+10.3)<.38&&Math.abs(h-26)<.45||Math.abs(s-14.6)<.5&&Math.abs((c+2)%4-2)<.5)return!0}if(s<-9.3&&s>-13.5&&Math.abs(o-39)<6&&(Math.abs(s+12.7)<.45||Math.abs(o-39)<2&&Math.abs(s+11.6)<.74)||Math.abs(s)<9.5&&o>qt&&o<Yt&&Math.abs(o-$n(o)-3)<.44&&Math.abs(Math.abs(s)-8.45)<.42)return!0;if(r>-265&&r<419){let c=Math.round((r-8)/24),h=r-(c*24+8);if(Math.abs(h)<.45&&Math.abs(i-1)<.44||Math.abs(h-6)<1.7&&Math.abs(i-10.2)<1.6&&c<16||Math.abs(h+5)<1.76&&i<2.05&&r>-100)return!0}let[a,l]=Ot.inverse(n,e);return Math.abs(l)>12&&Math.abs(l)<80.35&&a>18.05&&a<=21.78?!0:ux(a,l+Le)}function id(n,e,t,i,r,s,o,a){n.q((e+r)/2,(t+s)/2,i,r-e,s-t,0,0,-o,0,"white",a),n.q((e+r)/2,(t+s)/2+o/2,i,r-e,s-t,0,0,0,o,"white",a)}function rd(n,e){let t=e?13:66,i=e?1:-1,r=mo*ji,s=e?22:61;for(let a=0;a<mo;a++){let l=t+i*a*ji,c=$i/mo,h=c*(a+1);n.floor(l+ji*i*.5,h,Le,ji+.002,15.6,"white",a%2?13349536:12757912),n.side(l,h-c*.5,Le,15.6,c,"white",6967113),n.side(l-i*.004,h-.032,Le,15.6,.029,"white",li),n.floor(l+ji*i*.8,h+.003,Le,.018,15.55,"white",Pi)}let o=t+i*r;n.floor((o+s)/2,$i,Le,Math.abs(s-o)+.01,15.6,"stone",14796465);for(let a of[-1,1]){let l=Le+a*7.62;id(n,t,.96,l,o,$i+.96,.079,Qi),id(n,t,.48,l,o,$i+.48,.044,Qi);for(let f=0;f<=4;f++)n.box(t+i*r*(f/4),.51+$i*f/4,l,.047,1.02,.047,Qi);let c=(t+s)*.5,h=Math.abs(t-s);n.box(c,1.02,Le+a*9.43,h,2.04,3.26,8150603,6179135,11372652),n.box(c,2.14,Le+a*9.43,h-.18,.32,3.1,2704181,2638648,4681528),n.front(c,1.64,Le+a*7.782,h,1.25,"vine"),n.side(t-.012*i,1.81,Le+a*9.43,3.26,.09,"white",li),n.side(t-.018*i,1.47,Le+a*9.43,3.28,1.41,"vine");for(let f=0;f<7;f++){let u=f%3,m=c+(f/6-.5)*(h-1.2),g=Le+a*(9+Math.sin(f));n.front(m,2.6+u*.12,g,1.86,1.5+u*.2,"tree"),n.side(m,2.6+u*.12,g,1.6,1.72,"tree")}}}function uo(n,e,t,i,r,s,o,a,l,c=0){let h=.5*(e+t),f=.5*(i+r);n.q(h,s,f,t-e,0,r-i,0,-o,0,a,l),c&&n.q(h+c/2,s-o*.5,f,t-e,0,r-i,c,0,0,"white",Tl)}function dx(n){for(let e=-80;e<80;e+=4){let t=Le+e;for(let i=0;i<5;i++){let r=l=>19.25+1.68*Math.cos(l*.103+i*.76)+.95*Math.cos(l*.058-i*.4)+i*.6,s=r(e),o=r(e+4),a=9+i*5.24;uo(n,s,o,t,t+4,a+2.62,5.27,"curtain",i%2?16770013:14339034),uo(n,s-1.09,o-1.09,t,t+4,a+.44,.88,"white",i%2?12620649:11631447,4.8),uo(n,s-1.105,o-1.105,t,t+4,a+.068,.069,"white",16768158),uo(n,s-1.13,o-1.13,t,t+4,a+.68,.047,"white",16437123),Math.cos(e*.18+i*1.36)>.02&&uo(n,s-1.15,o-1.15,t,t+4,a+.24,1.55,"vine",16773070)}Math.abs(e+2)>12&&(n.side(18.7,4.97,t+2,4.015,8.23,"curtain"),n.side(18.68,2.48,t+2,4.01,4.96,"boutique",15189947),n.side(18.63,5.66,t+2,4.02,1.42,"white",Tl),n.side(18.52,7.47,t+2,4.04,1.94,"vine"),e%12===0&&Math.abs(e+6)>12&&e<72&&(n.side(18.49,5.69,t+6,-7.85,1.24,"k11"),n.box(18.39,4,t,.46,8,.61,Pi,11570289,Qi),n.side(18.145,4.1,t,.08,7.6,"white",li)))}n.box(42,35.43,Le,41,.89,160,Pi,13737585);for(let e of[-1,1]){for(let t=0;t<4;t++)n.front(41.4,4.4+8.8*t,Le+80*e,39.5,8.81,"curtain");n.front(20.17,4.5,Le+80*e,3.05,9,"white",Pi);for(let t=0;t<4;t++){let i=Le+e*(19.99+t*16);n.side(61,4.58,i,16.02,9.2,"curtain"),n.side(61,21.95,i,16.04,25.6,"towerGlass")}n.side(61,16.44,Le+e*78,4.01,33,"curtain")}n.side(61,22.04,Le,24.2,26.08,"towerGlass");for(let[e,t,i]of[[Le+44,110,48],[Le-25,83,62],[Le-63,218,29]]){let r=Math.ceil((t-35)/16);for(let s=0;s<r;s++){let o=43+s*16;for(let a of[-1,1])n.side(42+a*13,o,e,i,16.05,"towerGlass"),n.front(42,o,e+a*i*.5,26,16.05,"towerGlass")}for(let s=0;s<=4;s++)n.side(28.93,35+8*r,e+i*(s/4-.5),.21,16*r,"white",13546137)}}function sd(n,e){let t=e?22:61,i=e?-1:1;for(let s of[-1,1]){n.side(t,3.66,Le+8*s,8,3.83,"curtain"),n.side(t,.91,Le+9.88*s,4.25,1.82,"white",Pi);for(let o=0;o<=4;o++){let a=Le+s*(4+o*2);n.box(t,4.12,a,.36,4.78,.11,Qi),n.box(t,2.66,a,.62,1.78,.063,go)}n.box(t+i*1.5,4.38,Le+s*11.55,3.12,8.76,1.18,7032896,4337453),n.side(t+i*3.08,5.09,Le+s*11.55,1.26,7.16,"vine")}n.side(t,7.27,Le,24,3.46,"curtain"),n.box(t,5.68,Le,.57,.19,22,Qi),n.side(t+i*.35,5.66,Le,21.95,.056,"white",li);let r=e?6.92:3.3;n.box(t+i*r/2,8.26,Le,r,1.74,25.7,7819328,Tl,Pi);for(let s=-1;s<=1;s++)n.floor(t+i*r/2,7.382,Le+s*8.54,r,8.58,"atrium");n.side(t+i*(r+.01),7.5,Le,25.72,.14,"white",li),n.side(t+i*(r+.03),8.38,Le,i*14.8,2.48,"k11");for(let s of[Le-6,Le,Le+6])n.floor(t+i*3.24,1.817,s,6.85,5.5,"lit",16762478,.62)}function px(n){let e=(i,r)=>[41.5+3.7*Math.cos(i)*Math.sin(r),8.8+3.7*Math.cos(r),Le+3.7*Math.sin(i)*Math.sin(r)];function t(i,r,s,o){let[a,l,c]=i,[h,f,u]=r;for(let m of[[0,s,0],[s,0,s*.4]])n.q((a+h)/2,(l+f)/2,(c+u)/2,h-a,f-l,u-c,...m,"white",o)}for(let i=0;i<12;i++)for(let r=0;r<12;r++){let s=i*at/12,o=Math.PI*r/12,a=Math.PI/12;for(let l of[-1,1])t(e(s+l*o,o),e(s+l*(o+a),o+a),.097,l>0?16766571:14060600);r%3===0&&t(e(s,o),e(s+at/12,o),.12,16772265)}n.box(41.5,14.8,Le,.036,5.21,.036,Qi);for(let i=0;i<12;i++){let r=41.5+2.4*Math.sin(i*23),s=Le+2.1*Math.cos(i*34),o=8.68+Math.cos(i*17)*1.42;n.box(r,o,s,.19,.29,.19,16774562),n.side(r,o,s,2.4,2.4,"halo",16758064,.85)}n.floor(41.5,1.825,Le,9.2,9.2,"shade",16777215,.56)}function mx(n){for(let e=0;e<6;e++){let t=25.25+e*6.5;for(let i of[-1,1]){let r=Le+i*11;n.front(t,4.01,r,6.52,4.42,"boutique"),e%3===1&&n.front(t,6.74,r,-i*6.5,1.1,"k11"),n.front(t,12.3,r,6.52,10.5,"curtain",14794658),n.box(t-3.15,9.6,r,.29,15.64,.44,Pi),n.box(t,7.52,r-i*.7,6.52,.51,1.57,Pi,Tl,go),n.front(t,7.34,r-1.55*i,6.5,.065,"white",li),n.front(t,7.22,r-1.58*i,6.5,1,"vine"),n.front(t,8.45,r-1.44*i,6.5,.82,"white",10804970,.3),n.front(t,8.92,r-1.44*i,6.5,.09,"white",Qi),n.floor(t,1.819,Le+7.75*i,6.55,6.45,"lit",16764790,.61)}for(let i=-1;i<=1;i++)n.floor(t,1.8,Le+7.34*i,6.52,7.35,"stone",16772828),n.floor(t,17.64,Le+7.34*i,6.53,7.36,"atrium")}for(let e of[-1,1]){let t=41.5+19.5*e;n.side(t-e*.09,12.6,Le,22.1,10.1,"curtain"),n.side(t-e*.32,6.42,Le,-e*6.86,1.05,e===1?"exit":"harbour");for(let i of[-1,1])n.floor(41.5,1.812,Le+i*(4.27+.09*e),39,.068,"white",Pi)}px(n)}function gx(n){dx(n),rd(n,!0),rd(n,!1),sd(n,!0),sd(n,!1)}function od(n,e,t,i){n.box(e,1.45,t,.076,2.9,.076,11675175);for(let r of[-1,1])n.front(e,2.84,t+.06*r,r*.68,.68,"kmb"),n.front(e,2.21,t+.061*r,r*.79,.46,"stop"+i),n.front(e,1.38,t+.063*r,r*.56,.93,"timetable")}function xx(n){n.box(69.46,2.79,135,2.87,.19,9.14,7479078,11676459,14135970);for(let e=-1;e<=1;e++)n.box(68.4,1.38,135+4.39*e,.11,2.76,.12,po),n.side(68.438,1.41,135+e*3,2.98,2.23,"white",9428708,.26);n.side(68.01,2.83,135,-8.3,.91,"mtr"),n.front(69.44,2.77,139.63,2.64,.56,"stop6"),n.box(69.32,.49,135,.54,.135,3.43,po,po,go);for(let e of[-1,1])n.box(69.32,.23,135+e*1.42,.42,.46,.12,po);n.box(69.6,2.66,135,.13,.055,8.7,li),n.side(68.33,1.43,132.95,-1.23,1.98,"timetable"),od(n,70.8,140.31,6);for(let e=0;e<10;e++)n.floor(71.18,.033,131+e,.37,.61,"white",16763962)}function dh(n,e,t,i){let r=i!==1&&i!==4,s=r?13180968:12821867,o=r?10756646:11240020;n.floor(e,.021,t,4.31,14.7,"shade",16777215,.94),n.box(e,2.38,t,2.52,4.06,11.99,s,o,15655367);for(let a of[-1,1]){let l=e+1.27*a;for(let c of[1.55,3.46]){n.side(l,c,t,11.89,1.36,"white",1251368);for(let h=0;h<7;h++){let f=t-5.1+h*1.69;n.side(l+a*.018,c,f,1.57,1.17,"white",h%3?3358799:5064016),n.side(l+a*.023,c+.47,f,1.38,.041,"white",16767895);for(let u of[-1,1])n.side(l+a*.024,c-.29,f+u*.32,.36,.44,"white",2237751)}}n.side(l+a*.04,2.51,t,12,.49,"white",s),n.side(l+a*.045,2.53,t+1.25,6.72,.43,"white",16635793);for(let c of[-4.26,-2.85,3.57])n.side(l+a*.055,.64,t+c,1.29,1.28,"dot",1053218),n.side(l+a*.06,.64,t+c,.74,.73,"dot",12695730),n.side(l+a*.065,.64,t+c,.41,.4,"dot",5394785);for(let c of[1.54,3.47])n.front(e,c,t+6.007*a,2.43,1.47,"white",1054759),n.front(e,c,t+6.02*a,2.31,1.25,"white",2306114),n.front(e,c+.46,t+6.032*a,2.15,.04,"white",16766869);n.front(e,2.52,t+a*6.034,a*2.41,.6,"routeK"+(i===5?7:i));for(let c of[-1,1])n.front(e+c*.89,.62,t+6.04*a,.39,.17,"white",a>0?16773569:16197156),n.front(e+c*.89,.62,t+6.05*a,1.61,1.48,"halo",a>0?16762453:16722210,.86);n.front(e,.56,t+6.038*a,.56,.14,"white",a>0?go:li)}for(let a of[t+5.06,t+.71]){n.side(e-1.333,1.38,a,1.28,2.2,"white",1316643);for(let l of[-1,1])n.side(e-1.34,1.41,a+l*.301,.511,1.93,"white",3490389)}}function _x(n){let e=n.len;for(let t=-3;t<3;t++)for(let i=0;i<4;i++)n.floor(13.75+9.5*i,.016,hx+9*t+4.5,9.505,9.005,"road");for(let t=0;t<6;t++){let i=Qn(t);n.box(i,.063,-496,2.36,.12,49,8419695,13352604,9470080),n.floor(i+1.04,.135,-496,.16,48,"white",16638101),n.box(i,3.17,-498,2.97,.19,41.6,2320212,2450260,5542008);for(let r of[-1,1])n.side(i+1.503*r,3.14,-498,41.63,.25,"white",11392704),n.q(i+r*.79,3.48,-498,1.68*r,-.55,0,0,0,41.64,"white",r<0?3899487:2647118);for(let r=0;r<=5;r++){let s=-478-r*8;n.box(i-.75,1.64,s,.19,3.12,.18,15064510,12234387),n.q(i-.06,2.77,s,1.48,.69,0,0,-.09,0,"white",go),n.box(i,3.05,s-2.8,.11,.047,2.25,16773037),n.floor(i+.18,.131,s,2.01,6,"lit",16763776,.45)}n.front(i,2.97,-477.07,2.35,.57,"routeK"+t),od(n,i,-476,t),n.box(i-.35,.5,-497,.56,.19,3.05,4415831);for(let r of[-1,1])n.box(i-.35,.29,-497+r*1.21,.47,.4,.07,po);for(let r=0;r<10;r++)n.floor(i+4.78,.029,-474.2-r*4.7,.094,2.85,"white",16770220),n.floor(i+.5,.139,-476.9-r*.78,.69,.074,"white",16174927)}for(let t=0;t<47;t++)n.floor(9.64+t*.79,.036,-469,.393,3.82,"white",16768131);for(let[t,i]of Xl)dh(n,Qn(t)+2.94,i,t);Bn.place(n,e),rf(n)}function vx(n,[e,t,i,r,s,o]){let a=(i+r)/2,l=(e+t)/2,c=t-e,h=r-i,f=Math.ceil(h/12),u=s==="art"?9208457:13012078;n.box(l,o/2,a,c,o,h,6706528,3418434,12165524);for(let m=0;m<f;m++){let g=i+h*(m+.5)/f;n.side(e-.04,3.43,g,h/f+.01,6.8,"curtain"),n.side(e-.25,3.5,g-h/f/2,.61,7,"white",u),n.side(e-.05,(7+o)/2,g,h/f+.01,o-7,"stone",u),n.side(e-.17,6.94,g,h/f+.01,.128,"white",li)}n.side(e-.26,9.16,a,-14.88,2.67,s);for(let m of[i-.02,r+.02])for(let g=0;g<3;g++){let x=e+c*(g+.5)/3;n.front(x,o*.5,m,c/3+.01,o,"towerGlass",15192268),n.front(x,6.82,m+(m<i?-.02:.02),c/3+.01,.23,"white",li)}if(s==="centre")for(let m of[-1,1]){for(let g=0;g<14;g++){let x=g/14,p=(g+1)/14,d=o+18*x*x,y=o+18*p*p;n.q(l,(d+y)/2,a+m*h*(x+p)/4,c,0,0,0,y-d,m*h/28,"white",13999226),n.side(e-.015,(o+d)*.5,a+m*h*(x+p)/4,h/28+.03,d-o+.35,"stone",16434595),n.side(t+.015,(o+d)*.5,a+m*h*(x+p)/4,h/28+.03,d-o+.35,"stone",13079666);for(let M of[e,t])n.q(M,(d+y)/2,a+m*h*(x+p)/4,0,y-d,m*h/28,0,-.54,0,"white",16770740)}n.front(l,o+9,a+m*h/2,c,18,"stone",13075046)}}function ad(){let n=[],e=Kh(Xn);function t(r,s,o,a=0,l=0){n.push([r.x,r.z,s,()=>{let c=new Xn;o(c);for(let h=0;h<c.len;h++)c.faces[h][0]-=a,c.faces[h][2]-=l;return r.place(c),c}])}t(Ot,227,gx,0,Le),t(Ot,78,mx,0,Le),t(yt(39,-11.65),98,xx,69.46,135),n.push([89,-503,183,()=>{let r=new Xn;return _x(r),r}]);for(let r of Is.slice(0,3)){let[s,o,a,l]=r;n.push([(s+o)/2,(a+l)/2,209,()=>{let c=new Xn;return vx(c,r),c}])}let i=new Map;return(r,s)=>{let o=e(r,s);for(let[a,l,c,h]of n){if((r-a)**2+(s-l)**2>=c*c){i.delete(h);continue}i.has(h)||i.set(h,h()),o.push(i.get(h))}return o}}var ld=13738088,ci=16768418,on=3094084,Li=11969687;function Fr(n,e,t,i=6,r=!1){n.box(e,.27,t,2.45,.54,2.42,5459278,8548976,4801852),n.box(e,.55,t,2.26,.16,2.23,2506809),n.floor(e,.013,t,5.2,5.4,"shade",16777215,.73),n.box(e,i/2,t,.22,i,.24,5653045,4338482),n.box(e+.126,i*.5,t,.025,i-.6,.07,9859411);for(let s=0;s<3;s++){let o=s*1.047,a=r?6.1:7.2;n.q(e,i-.1,t,a*Math.cos(o),0,a*Math.sin(o),0,r?-3.8:-6.8,0,r?"palm":"tree",16774873)}n.floor(e,.578,t,1.83,1.97,"halo",16757060,.66)}function yx(n,e,t){n.box(e,.35,t,.21,.73,.21,on),n.box(e,2.27,t,.084,4.54,.084,4472385,7430757),n.box(e-.045,2.44,t,.025,4.06,.027,ld),n.box(e+.47,4.52,t,1.11,.1,.18,6903624,13214330),n.box(e+.65,4.45,t,.72,.041,.135,16773073),n.front(e+.69,4.45,t+.08,1.9,1.61,"halo",16757848,.72),n.side(e+.54,4.45,t,1.79,1.66,"halo",16757848,.7),n.floor(e+1,.014,t,5,8,"lit",16750929,.52)}function Mx(n,e,t){for(let i=-2;i<=2;i++)n.box(e+.119*i,.49,t,.101,.076,2.69,8996646,7683114,11891529),i>=0&&n.box(e-.26-i*.027,.626+i*.132,t,.108,.112,2.68,9062190,10048055,12681814);for(let i of[-1,1])n.box(e,.23,t+1.05*i,.47,.46,.095,on);n.floor(e,.024,t,3,4.74,"shade",16777215,.73)}function cd(n,e,t){let i=Gt(e),r=n.len;if(yx(n,1,0),e<391&&Fr(n,10.22,6,4.8+.45*Math.cos(e)),e>-95&&Mx(n,1.35,-4.96),e>-90&&e<387){if(e%72===8||e===-64){n.box(13.3,2.05,0,.34,4.1,.37,11830358,15649946);for(let s=0;s<3;s++)n.box(13.32,.225+s*.16,0,2.91-s*.56,.16,3.11-s*.56,8745577,on,11762511);for(let s=0;s<28;s++){let o=(s+.5)*at/28,a=Math.cos(o),l=Math.sin(o);n.q(13.3+1.72*a,3.74,1.72*l,.81*-l,0,.81*a,3.5*a,.83,3.5*l,"white",s%2?11958091:14069114),n.q(13.3+3.45*a,4.16,3.45*l,.8*-l,0,.8*a,0,-.17,0,"white",ci)}n.floor(13.3,.016,0,8.2,8.2,"lit",16759390,.66),n.front(13.3,2.31,.21,3,.56,"avenue")}if((e===32||e===296||e===-88)&&(n.box(8.15,1.66,-1,.12,3.32,.12,on),n.front(8.15,3,-.92,3.12,.58,"west"),n.front(8.15,3,-1.08,-3.12,.58,"east"),n.front(8.15,2.44,-.92,3.12,.54,"west2"),n.front(8.15,2.44,-1.08,-3.12,.54,"east2")),t){for(let s=0;s<5;s++)n.box(.24,.92,-9+4*s,.072,.18,.72,12289359),n.side(.285,.935,-9+4*s,.61,.119,"print",16702364);n.box(10.32,.47,3.81,.33,.95,.36,7622200),n.box(10.32,.99,3.81,.28,.11,.29,ci),n.front(10.32,.99,3.81,1.7,1.7,"halo",16753479,.56)}}i.place(n,r)}function er(n,e,t,i,r,s,o,a,l=18,c=9,h=!1){for(let f=0;f<c;f++){let u=(f+.5)*Math.PI*(h?1:.5)/c,m=Math.sin(u),g=Math.cos(u),x=1.04*Math.PI*(h?1:.5)/c;for(let p=0;p<l;p++){let d=at*(p+.5)/l,y=Math.sin(d),M=Math.cos(d),v=2*Math.sin(Math.PI/l)*Math.min(1.04,m+x*.51),T=.7+.3*Math.max(-.6,g*.5+m*(.64*M-.5*y)),E=((a>>16)*T<<16)+(((a>>8&255)*T|0)<<8)+((a&255)*T|0);n.q(e+r*m*M,t+s*g,i+o*m*y,-v*r*y,0,v*o*M,r*g*M*x,-s*m*x,o*g*y*x,"white",E)}}}function hd(n){let e=n.len;for(let r=0;r<5;r++)n.floor(0,.03+r*.033,0,5.5-r*.12,5.5-r*.12,"dot",r%2?13803628:4802893);n.floor(0,.18,0,4.52,4.52,"dot",5540240);for(let r=0;r<24;r++){let s=Nt(0,0,at*r/24),o=n.len;n.side(2.48,.123,0,.68,.22,"white",5918023),n.side(2.477,.226,0,.68,.032,"white",16762221),n.side(1,.41,0,.27,.42,"white",5850411),n.front(2.24,.24,0,.51,.47,"halo",16755257,.68),s.place(n,o)}n.floor(0,.63,0,2.02,2.02,"dot",7100740);let t=9859401;function i(r,s,o,a=t){let[l,c,h]=r,[f,u,m]=s,g=f-l,x=u-c,p=m-h,d=Math.hypot(g,x,p),y=Math.hypot(g,x)||1,M=x/y,v=-g/y,T=-v*p/d,E=M*p/d,C=(v*g-M*x)/d;for(let U=0;U<10;U++){let b=U*at/10,S=Math.cos(b),I=Math.sin(b),D=o*.47;n.q((l+f)/2+D*(M*S+T*I),(c+u)/2+D*(v*S+E*I),(h+m)/2+D*C*I,g*1.09,x*1.09,p*1.09,.33*o*(T*S-M*I),.33*o*(E*S-v*I),.33*o*C*S,"white",[7492662,5783852,4404521,4338474,6572335,8409905,11106371,11437906,9531457,a][U])}}for(let r of[-1,1]){let s=[-.04,1.52,.12*r],o=[r*.115,1.24,r*.54],a=[-.04,.73,r*.67];i(s,o,.32),i(o,a,.24),er(n,...o,.16,.16,.17,t,9,6,!0),er(n,0,.704,.708*r,.18,.076,.087,t,9,6,!0)}er(n,0,1.59,0,.18,.24,.295,t,12,7,!0),er(n,0,1.942,0,.183,.412,.33,t,12,9,!0),i([0,2.09,-.28],[0,2.2,.27],.21),i([0,2.2,0],[.05,2.45,-.04],.194),er(n,.06,2.524,-.07,.152,.209,.145,t,12,9,!0),er(n,.015,2.63,-.05,.173,.159,.165,5126186,12,7,!0),i([0,2.2,.24],[-.12,2.05,.57],.164),i([-.12,2.05,.57],[.03,2.24,.898],.125),i([0,2.18,-.225],[.15,2.18,-.55],.173),i([.15,2.18,-.55],[.37,2.39,-.72],.147);for(let[r,s,o,a]of[[.37,2.39,-.72,-1],[.03,2.24,.898,1]]){er(n,r,s,o,.074,.084,.063,t,8,5,!0);for(let l=-2;l<=2;l++)i([r,s,o+l*.022],[r+.04,s+.128-Math.abs(l)*.017,o+l*.044+a*.046],.023)}n.box(2.57,.32,0,.13,.61,1.22,on),n.side(2.641,.476,0,1.2,.214,"plaque"),Kn.place(n,e)}function fd(n){for(let e=0;e<12;e++){n.floor(46.75+e*5.5,.092,-432.5,5.52,12.75,"curtain",7717828);for(let t of[-1,1])n.box(46.75+e*5.5,.12,-432.5+6.5*t,5.51,.24,.57,6902866,on,Li);if(e%2===0)for(let t of[-1,1])Fr(n,46.75+e*5.5,-432.5+t*9.1,8.4,!0)}for(let e of[-1,1])n.box(77+33*e,.12,-432.5,.61,.25,13.2,Li);for(let e=0;e<10;e++){let t=-341-7*e;n.box(3.66,3.1,t,.23,6.2,.29,15194824,Li),n.box(3.66,6.14,t,6.8,.36,7.04,12099467,on,Li),n.q(3.7,6.91,t,6.7,1.24,0,0,0,7.01,"white",8815506),n.floor(3.64,5.93,t,.19,5,"white",ci)}n.side(7.11,5.87,-368,14,1.55,"publicPier");for(let e=0;e<17;e++){let t=-314-e*4.75;n.box(13,2.16,t,7.6,4.32,4.77,8805963,12161657,Li),n.floor(13,4.321,t,7.6,4.755,"stone");for(let i of[9.21,16.79]){n.box(i,4.84,t,.091,1.09,.091,on);for(let r of[4.5,4.91,5.36])n.side(i,r,t,4.79,.054,"white",r>5?ci:on)}}for(let e of[-1,1]){let t=e===1?-404:-300;for(let i=0;i<27;i++){let r=.16*(i+1),s=t+e*(i+.5)*.38;n.floor(13,r,s,7.62,.382,"stone"),n.front(13,r-.08,s-.19*e,7.62,.16,"white",7820359),n.front(13,r-.022,s-.192*e,7.62,.024,"white",ci);for(let o of[9.22,16.78])n.side(o,r*.5,s,.384,r,"white",8742485),i%3===0&&n.box(o,r+.45,s,.085,.93,.087,on)}for(let i of[9.22,16.78])n.q(i,3.18,t+e*5.13,0,4.32,10.26*e,0,-.088,0,"white",ld)}for(let e=-398;e<-262;e+=12)Fr(n,26,e,6.6,!0)}function xo(n,e,t,i,r,s,o="towerGlass",a=16777215){n.box(e,s*.5,t,i,s,r,on,3158084,Li);let l=Math.ceil(s/12),c=Math.ceil(r/17);for(let h=0;h<l;h++)for(let f of[-1,1]){for(let u=0;u<c;u++)n.side(e+f*(i/2+.035),s*(h+.5)/l,t+r*((u+.5)/c-.5),r/c+.012,s/l+.018,o,a);n.front(e,s*(h+.5)/l,t+f*(r/2+.041),i,s/l+.01,o,a)}for(let h=0;h<c+1;h++)n.box(e-i/2-.09,s/2,t+r*(h/c-.5),.21,s,.22,10392464)}function _o(n,e){if(e===0){er(n,168,1,-215,21,21,21,16774889,44,19),n.box(157,6,-239,58,12,18,10382942,11895144,Li),n.box(166,3.5,-145.5,35,7,31,8611938,4407378,Li),n.side(148.47,4,-145.5,-14,1.95,"garden"),n.front(157,9,-229.94,18,2.9,"space"),n.front(168,1.87,-193.91,9.98,1.6,"space");for(let t=0;t<8;t++)Fr(n,130,-199+9*t,5+t%3);for(let t=0;t<7;t++)n.floor(146,.011,-166-t*3.1,17,3.11,"turf"),n.floor(183,.014,-107+t*5,19,5.01,"turf")}else if(e===1)Vh(n);else if(e===2){let t=Gt(311,66),i=n.len;xo(n,0,0,50,72,41,"curtain"),xo(n,5,0,32,46,194,"office",14859154),n.side(-25.18,7,0,-13.6,2.1,"rose");for(let r=0;r<16;r++)n.box(-11.45,115,r*2.82-21,.68,148,.34,13280380,9793363);t.place(n,i)}else{for(let t=0;t<7;t++)Fr(n,100+6*t,-92+t*8,6+t%2);for(let t=0;t<8;t++)Fr(n,146+t*7,-70,5.6,!0)}}function ud(n,e,t){for(let h=0;h<8;h++){let f=e+4*h+2;if(f>Yt+3)break;let u=yt(f),m=n.len,g=$n(f),x=f-g;n.floor(0,.033+h%2*6e-4,0,16.61,4.17,"road",11119017);for(let p of[-8.18,8.18]){n.box(p,.054,0,.26,.08,4.17,11971748,on,10983571);for(let d=0;d<2;d++)n.floor(p-Math.sign(p)*(.37+d*.2),.044,0,.1,4.18,"white",16760098);n.floor(p*.492,.045,0,.119,2.44,"white",14932167)}if(Math.abs(x)>3)for(let p of[-.119,.119])n.floor(p,.045,0,.103,4.04,"white",14076339);else if(x===2||x===-2){for(let p=0;p<23;p++)n.floor(-7.59+.69*p,.056,-x*.49,.37,2.05,"white",16695339);if(n.floor(x>0?4:-4,.053,Math.sign(x)*1.2,7.4,.27,"white",16777215),x>0)for(let p of[-8.45,8.45])n.box(p,1.7,1,.11,3.4,.11,on),n.box(p,2.66,1,.46,1.24,.41,1118234),n.box(p,1.83,1,.36,.48,.41,1447717),n.box(p,1.1,1,.24,.34,.23,16562218),n.front(p,3.8,1,2.57,.78,"street"),n.front(p,3.8,.99,-2.57,.78,"street")}if(t)for(let p of[-7.14,7.14]){n.floor(p,.042,0,.38,.8,"white",1512988);for(let d=-3;d<=3;d++)n.floor(p,.045,d*.094,.39,.04,"white",6906468)}if(h===2||h===6){let p=h===2?1:-1;n.box(p*10.3,4.4,0,.15,8.8,.15,5328728),n.q(p*8.9,8.98,0,2.81*p,-.4,0,0,-.125,0,"white",14205863),n.box(p*7.19,9.19,0,.85,.113,.33,ci),n.front(p*7.19,9.16,0,2.76,2.3,"halo",16560712,.78),n.floor(p*6.55,.064,0,4,15,"lit",16758352,.52)}h===3&&Math.abs(f-39)>13&&Fr(n,-13.1,0,6),u.place(n,m)}let i=e+16,r=n.len,s=i>=-268&&i<=-189,o=i<-289,a=Ol.indexOf(i),l=o?31:s?38:60+Math.abs(Math.sin(i*4))*53;if(a>=0){for(let h=0;h<8;h++){let f=11.5+7*h;n.floor(f,.11,0,7.02,9.65,"road"),n.floor(f,.114,0,3.7,.15,"white",15787219);for(let u of[-1,1])n.floor(f,.092,5.91*u,7.02,2.34,"walk",15918288),n.floor(f,.117,4.62*u,7.06,.13,"white",16761126),n.floor(f,.117,4.38*u,7.06,.09,"white",16761126),h>1&&(n.front(f,2.72,u*6.91,-u*7,5.34,h%3?"glass":"salon2"),n.front(f,5.87,u*6.89,-u*7,1,"white",4997434),n.box(f,5.42,u*6.89,7.04,.1,.57,16765334),n.floor(f,.133,u*5.85,6.23,2.6,"lit",16761948,.68),n.box(f-3.46,2.71,u*6.93,.16,5.47,.17,11239772))}for(let h of[-1,1])xo(n,54,11.5*h,29.5,9,35,"starWindow");for(let h=-5;h<=5;h++)n.box(58.45,.49,h*1.15,.142,.98,.142,on),n.box(58.45,.837,h*1.15,.15,.073,.15,ci);n.side(58.46,1.42,0,-4.01,.69,"street"),n.side(58.47,1.16,0,12,.113,"white",14274754),n.front(28,5.86,6.84,-6.7,.89,"road"+[1,4,2,3][a]);for(let h=-6;h<=6;h++)n.floor(11.89,.125,h*.72,2.7,.34,"white",16762420);n.floor(14,.134,2.31,.29,4.44,"white",15128773),n.side(14,3.52,6,-5.11,.82,"road"+[1,4,2,3][a]),n.box(14,1.76,6,.1,3.54,.1,on)}for(let h of a>=0?[-1,1]:[0]){let f=a>=0?9:32.01;if(xo(n,28,11.5*h,24,f,l,o||s?"starWindow":"towerGlass",s?16773088:12565712),n.side(15.71,3,11.5*h,f,6,"curtain"),n.box(14.99,6,11.5*h,2.1,.5,f,10192747,7890544,Li),a<0)for(let u=0;u<f;u+=4)n.box(14.6,3,11.5*h+u-f/2,.4,6,.4,14007713);n.side(13.92,5.87,11.5*h,f,.095,"white",ci)}let c=[[-415,"heritage"],[-319,"ymca"],[-223,"hotel"],[-95,"hotel2"]].find(h=>Math.abs(h[0]-i)<7);if(c&&n.side(13.86,6.9,0,-14,2.24,c[1]),s||i===-415||i===-383){let h=s;for(let f=0;f<4;f++){let u=-12+8*f,m=h?15127982:15056788;for(let g=0;g<6;g++){let x=9.41+4.03*g;n.side(15.56,x,u,8,4.08,"white",m);for(let p of[-1,1])n.side(15.49,x,u+p*1.89,2.52,3.2,"white",11703410),n.side(15.42,x,u+p*1.89,2.22,2.81,"curtain",g%2?15125412:11320785),n.side(15.39,x,u+p*1.89,.102,2.88,"white",m),n.side(15.37,x+.56,u+p*1.89,2.24,.096,"white",m);if(n.box(15.32,x-1.61,u,1.04,.27,8,m,13610369,16770491),!h||g===2||g===5){n.side(14.79,x-1.37,u,8.02,.037,"white",ci),n.box(14.67,x-1.23,u-3.82,.35,1.09,.35,16244932),n.side(14.51,x-.79,u,8,.086,"white",14928293);for(let p=0;p<12;p++)n.side(14.54,x-1.17,u-3.64+p*.631,.074,.72,"white",11770757)}}n.box(15.01,32.12,u,2.21,.72,8,13806466,16769196),n.box(14.46,32.54,u,2.72,.19,8,16768170,11830626)}if(h&&i===-223){xo(n,38,0,23,34,104,"office",13484465),n.box(12.05,4.73,0,6.29,.35,23,8483681,on,12623203),n.side(8.86,4.73,0,23,.094,"white",ci);for(let f of[-10,-6,6,10])n.box(9.78,2.34,f,.36,4.7,.36,15323051)}}yt(i).place(n,r)}var dd=1843506,Sx=11310501;var bx=(n,e)=>(n%e+e)%e,ph=n=>n%20>=10&&n%20<18;function mh(n,e,t){if(n<-450&&kh(e,n))return"\u5929\u661F\u78BC\u982D \xB7 \u6709\u84CB\u901A\u9053";if(n<-535){let[h,f]=Ft(e,n);if(h<-10&&h>-30&&f>-33&&f<0)return"\u5929\u661F\u78BC\u982D\u51FA\u53E3"}let i=Yh(e,n,t);if(i)return i;let[r,s]=Jn(e,n),[o,a]=Zt(e,n),[l,c]=Ot.inverse(e,n);if(o>8.2&&Ps(e,n)>=0)return Fh[Ps(e,n)];if(Math.abs(o)<21&&a>=qt)return Math.abs(a-39)<13&&o<-9?"\u5C16\u6771\u7AD9":"\u68B3\u58EB\u5DF4\u5229\u9053";if(n<-439){let h=nf(e,n);return h||(n<-550?"\u6D77\u6E2F\u57CE":e<56?"\u5929\u661F\u78BC\u982D":"\u5C16\u6C99\u5480\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9")}return s>=377?"\u674E\u5C0F\u9F8D\u9285\u50CF":Math.abs(c)<81&&l>=-13&&l<70?Math.abs(c)<11&&l>21&&l<61?"K11 MUSEA \xB7 \u4E2D\u5EAD":"K11 MUSEA":s>-52?"\u661F\u5149\u5927\u9053":n<-407?"\u5C16\u6C99\u5480\u9418\u6A13":n<-275?e<8?"\u4E5D\u9F8D\u516C\u773E\u78BC\u982D":e<18?"\u6587\u5316\u4E2D\u5FC3\u89C0\u666F\u53F0":"\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3":e>125?n<-175?"\u9999\u6E2F\u592A\u7A7A\u9928":"\u68B3\u58EB\u5DF4\u5229\u82B1\u5712":"\u9999\u6E2F\u85DD\u8853\u9928"}function gh(n,e,t){let{x:i,z:r}=n;function s(o,a){let l=!1;if(!n.roof&&a<-830){let[c,h]=Ft(o,a);l=h>=bt&&Ft(n.x,n.z)[1]<bt&&Math.abs(c)<7.55}return El(o,a,n.roof||l)?!1:Nr(o,a,n.roof)-Nr(n.x,n.z,n.roof)<.32}return s(i+e,r)&&(n.x=i+e),s(n.x,r+t)&&(n.z=r+t),n.roof=Gl(n.x,n.z,n.roof),Math.hypot(n.x-i,n.z-r)}function wx(n,e){let i=n.len;n.box(36,12,e,4.14,24,4.14,11163970,6830153,5386812);for(let r of[-1,1]){for(let s=0;s<6;s++)n.front(36,s*4+2,e+2.074*r,4.14,4.001,"brick"),n.side(36+2.074*r,s*4+2,e,4.14,4.001,"brick",13215168);n.front(36,2.25,e+2.105*r,1.46,2.41,"white",4662840),n.side(36+2.105*r,2.25,e,1.46,2.41,"white",4662840)}for(let r of[-1,1])for(let s of[-1,1])n.box(36+1.97*r,11.8,e+1.97*s,.42,23.6,.42,15381371,9786455);for(let r of[.7,3.92,16.2,16.8,21.6,23.8])n.box(36,r,e,4.64,.37,4.64,15705961,11297877,16760178);for(let r of[-1,1]){n.front(36,19.14,e+2.1*r,3.28*r,3.28,"clock"),n.side(36+2.1*r,19.14,e,-r*3.28,3.28,"clock");for(let s of[-1,0,1])n.front(36+s*.86,10.41,e+2.09*r,.48,8.24,"white",4399676),n.side(36+2.09*r,10.41,e+s*.86,.48,8.24,"white",5712954)}n.box(36,25.2,e,2.75,2.68,2.75,16765819,15960657);for(let r=0;r<5;r++)n.box(36,26.66+r*.26,e,4.57-.74*r,.28,4.57-.74*r,2503497,1850443);n.front(36,23,e+2.43,10,14,"halo",16746291,.68);for(let r=i;r<n.len;r++){let s=n.faces[r];for(let o=0;o<9;o++)s[o]=(s[o]-(o===0?36:o===2?e:0))*(o%3===1?1.58:1.68)+(o===0?36:o===2?e:0)}n.box(36,47.46,e,.115,7,.115,Sx);for(let r=0;r<8;r++){let s=at*r/8,o=n.len;n.box(0,39,2.88,.36,5,.33,16043158,9987384),n.front(0,39.8,2.91,1.48,2.28,"white",4597557),n.front(0,40.8,2.93,1.55,1.55,"dot",4531251);for(let a of[-1,1])n.box(a*.88,39.89,2.91,.16,3.16,.29,16767916);Nt(36,e,s).place(n,o)}}function Tx(n,e,t){let i=e<-608?80:224;for(let r=0;r<8;r++){let s=e+r*4+2,o=Gt(s),a=n.len;for(let l=0;l<i;l+=8){let c=4*(s>ui?1-l/Zn:1)+.012,h=s<-450?Vr(s+2)-Vr(s-2):0;n.q(l+4,-.003-r%2*7e-4,0,8.01,0,0,h,0,c,l<8?"walk":"stone",l<8?16774121:l<16?12958400:11445937)}if(o.place(n,a),s>=-450&&s<426){let l=n.len;n.box(.15,.08,0,.3,.16,4.01,8745833,4670034,11573637),n.box(.12,.993,0,.121,.093,4.02,9652523,7751987,14124369),n.side(.185,1.024,0,4.02,.018,"white",16768421);for(let c=1;c<=6;c++)n.side(.114,.161+c*.111,0,4.014,.018,"white",7766414);for(let c of[-2,0])n.q(.13,.55,c,.03,.9,0,0,0,.076,"white",11707280),n.box(.09,.55,c,.08,.98,.071,11839894,5260884,16765593),t&&n.box(.14,.21,c,.18,.18,.16,10061188,5722718);t&&s>-100&&(n.floor(.15,1.044,0,.17,.32,"print"),n.floor(.35,.008,0,.89,2.4,"lit",16300641,.42)),n.floor(1.85,.009,0,.05,4.01,"white",12028522),n.floor(6.35,.009,0,.087,4.01,"white",12028522),o.place(n,l)}if(s<-450){let l=n.len,c=Vr(s+2)-Vr(s-2);for(let h of[.36,.69,1.03])n.q(.1,h,0,c,0,4.01,0,-.062,0,"white",8746617);for(let h of[-1,1])n.box(.1+c*h/4,.54,h,.09,1.08,.09,4208456);Nt(o.x,o.z).place(n,l)}}for(let r=Math.ceil((e-8)/24);r*24+8<e+32;r++){let s=r*24+8;s>=-264&&s<420&&cd(n,s,t)}}function pd(){let n=ad(),e=[];function t(r,s,o,a){e.push({x:r,z:s,r:o,make:a})}for(let r=-928;r<427;r+=32){let s=Gt(r+16);t(s.x,s.z,338,(o,a)=>Tx(o,r,a))}for(let r=qt;r<Yt;r+=32){let s=yt(r+16);t(s.x,s.z,178,(o,a)=>ud(o,r,a))}let i=[[36,-432,232,r=>wx(r,uh)],[64,-380,205,fd],[Kn.x,Kn.z,114,hd],[183,-209,186,r=>_o(r,0)],[25,-540,225,r=>_o(r,1)],[332,119,185,r=>_o(r,2)],[135,-63,148,r=>_o(r,3)]];for(let r of i)t(...r);return(r,s,o)=>{let a=n(r,s),[l,c]=Jn(r,s),h=Math.sin(o),f=Math.cos(o);for(let u of e){let m=u.x-r,g=u.z-s,x=m*m+g*g,p=u.r>320,d=p?Math.abs(l):0;if(x>(p?165+Math.min(218,d):u.r)**2){u.b=null;continue}if(p&&Math.abs(c-Jn(u.x,u.z)[1])>259){u.b=null;continue}if(!p&&u.r===178&&x>60**2&&m*h-g*f<-65)continue;let y=x<67**2;(!u.b||y!==u.near&&u.make.length===2)&&(u.b=new Xn,u.make(u.b,y),u.near=y),a.push(u.b)}return a}}function md(n,e,t){let[i,r]=Zt(e.x,e.z);if(!(Math.abs(i)>120))for(let s=-1;s<=1;s++){let o=$n(r)+s*112;if(o<qt||o>Yt)continue;let a=n.len;for(let l of[-8.45,8.45]){let c=ph(t),h=c?16724257:t%20>8&&t%20<10?16759867:2228121,f=c?3.08:t%20>8&&t%20<10?2.66:2.24;for(let u of[-1,1])n.front(l,f,3+.22*u,.32,.32,"dot",h),n.front(l,1.83,3+.22*u,.33,.35,"man"+ +c),n.front(l,f,3+.24*u,1.16,1.16,"halo",h,.83)}yt(o).place(n,a)}}function gd(n,e,t,i){let[,r]=Jn(e.x,e.z);for(let o=-4;o<=3;o++){let a=o*148+14+Math.sin(t*.045+o)*19;if(Math.abs(a-r)>242)continue;let l=Gt(a,(a<-466?-112:-48)-Math.cos(o*2.4)*10),c=n.len,h=-.79+Math.sin(t*1.36+o)*(.1+i*.23);n.box(0,h,0,4.05,1.42,15,6698782,3678260,14783818);for(let f=0;f<6;f++)n.box(0,h-.76+f*.22,0,3.44+f*.16,.22,15.2+f*.5,7027751,f%2?4729378:7485473),n.side(2.23,h-.76+f*.22,0,14.2+f*.63,.045,"white",11172679);n.box(0,h+2.36,-.3,4.11,.27,11,4531491);for(let f=-5;f<=5;f++)n.box(1.94,h+1.56,f,.12,1.69,.109,5779750);for(let f of[-1,1]){n.q(2.02,h+1.17,7.6*f,0,.97,4.42*f,0,-1.19,0,"white",8206369),n.q(2.08,h+1.62,7.6*f,0,1.12,4.52*f,0,-.109,0,"white",16760951);for(let u=0;u<6;u++)n.box(2.08,h+.99+u*.084,(5.5+u*.62)*f,.081,.91,.081,12087354);n.front(1.83,h+2.22,f*5,.49,.69,"dot",16735270),n.front(1.83,h+2.22,f*5,2.43,2.43,"halo",16736802,.86)}n.side(2.24,h-.72,0,19,.08,"white",16769708);for(let f of[-1,1])n.side(f*2.04,h+.39,0,16.1,.17,"white",16759121),n.side(f*2.06,h+.51,0,16.1,.07,"white",16773037),n.box(0,h+.26,f*7.23,4.01,.64,1.54,6370086,9649185);n.box(0,h+1.49,-.3,3.58,1.61,10.4,5712670,7290157,12160595);for(let f=-4;f<=4;f++)n.side(1.803,h+1.43,f,.77,1.14,"white",16766618);for(let f of[-1,0,1]){let u=f===0?19:f===1?14:11,m=f*5;n.box(.08,h+u/2+2,m,.155,u,.151,3416098),n.q(.06,h+u/2+2.08,m+.13,1.36,0,-u*.405,0,-u,0,"sail"),n.side(.42,h+u*.44+2,m,u*.78,u,"halo",15941912,.67);for(let g of[-6,6])n.q(.266,h+u*.5+2.21,(m+g)/2,0,u,m-g,0,0,.033,"white",3942689);for(let g=0;g<6;g++)n.side(.218,h+u*(g+.61)/6+2,m,.38*u,.037,"white",5447706);n.front(0,h+u+2,m,.42,.47,"dot",16768156),n.front(0,h+u+2,m,2,2,"halo",16749898,.85)}n.side(2.2,h-2.05,0,19,3.7,"lit",16402459,.8),l.place(n,c)}let s=bx(t*4+213,1290)-852;for(let o of[s,s>-200?s-645:s+645]){if(Math.abs(r-o)>280)continue;let a=Gt(o,-129),l=n.len,c=.12*Math.sin(t*2.07);n.box(0,c-.38,0,8,2.34,28,1463879,479300,16246978);for(let h=0;h<7;h++)n.box(0,c-1.43+h*.31,0,7.91,.32,28+h*.97,1263679,h===1?8275250:480329);for(let h of[-1,1]){n.box(0,c+1.02,14.54*h,7.13,.74,3.38,15656404,16772542);for(let f=-2;f<3;f++)n.box(3.51,c+2.21,15.67*h+f*.5,.096,1.91,.072,14801599);n.box(0,c+3.46,15*h,7.8,.21,3.57,4359540,1590836),n.box(0,c+4.04,11.63*h,5.13,1.39,4.94,15918795,15262934),n.side(2.59,c+4.14,11.63*h,4.43,.67,"white",3690584),n.box(0,c+5.65,13*h,.117,3.77,.118,dd),n.side(0,c+7.4,13*h*1.03,1.26,.66,"white",16205370)}n.side(4.04,c+.46,0,32,.09,"white",14604977);for(let h=-4;h<=4;h++)n.side(4.13,c+.31,h*3.41,1.06,1.06,"dot",1582123);n.box(0,c+2.09,0,7.8,2.66,29,15722456,15721672),n.box(0,c+3.55,0,8.22,.25,30,1595466),n.box(0,c+4.66,0,2.4,2.36,2.22,dd),n.side(1.23,c+4.76,0,2.27,.94,"white",16118239),n.side(1.25,c+4.76,0,.83,.8,"dot",1470544);for(let h=-9;h<=9;h++)n.side(3.92,c+2.24,h*1.46,1.14,1.55,"white",h%4?3425618:16757077);a.place(n,l)}}var Ex=2*Math.PI;function vo(n,e){let t=0;return{legs:n.map(([r,s,o],a)=>{let[l,c]=n[(a+1)%n.length],h=l-r,f=c-s,u=Math.hypot(h,f),m=u/(o||e),g={x:r,z:s,dx:h,dz:f,belt:o,length:u,time:m,start:t,angle:Math.atan2(h,f)};return t+=m+.86,g}),duration:t}}function Al(n,e){let{legs:t,duration:i}=n.path,r=(e+n.offset)%i;for(let s=0;s<t.length;s++){let o=t[s],a=r-o.start;if(a>=o.time+.86&&s<t.length-1)continue;let l=Math.min(1,a/o.time);if(n.x=o.x+l*o.dx,n.z=o.z+l*o.dz,n.angle=o.angle,n.pose=o.belt?"ride":null,a>=o.time){let h=t[(s+1)%t.length].angle-o.angle,f=(a-o.time)/.86;n.angle+=Math.atan2(Math.sin(h),Math.cos(h))*f*f*(3-2*f),n.pose="turn"}let c=Math.max(1,Math.round(o.length/(1.16*n.s)));n.phase=l*c*Ex,n.reach=o.length/(4*c*n.s);return}}function Ax(){let n=Kt(1956),e=[];function t(o,a,l,c,h=null){let f=e.length+80,u=ho({u:o,d:a,angle:c,pose:l,route:h,s:.92+n()*.12,phase:n()*6,offset:n()*120,speed:.86+n()*.57},f);if(u.look%2===0&&(u.s*=.955),h)if(h.escalator)u.path=s,u.offset=s.duration*h.slot/6;else{let m=[h.low,h.high].map(g=>h.axis==="d"?[o,-g]:[g,-a]);u.path=vo(m,u.speed)}return e.push(u),u}function i(o,a,l,c,h=!1){let f=Math.atan2(l-o,a-c);t(o,a,"photo",f),t(l,c,h?"relax":"model",f+Math.PI),h&&t(l+.61*Math.cos(f),c+.61*Math.sin(f),"model",f+Math.PI+.25)}i(-4.46,-11.6,-3.34,-7.7,!0),i(-4.86,-21.1,-3.6,-17.7,!0),i(4.67,-20.8,3.67,-17.6),i(5.42,-10.9,4.32,-7.3),i(9,-6.56,9.44,-1.62,!0),i(-10,-6,-9,-1.71),i(-1.66,1.6,-2.38,4.1),i(4.16,22,6.39,24.8);for(let[o,a,l]of[[-7.9,-4,2.8],[2.78,-3.6,3.4],[-6.14,-12.6,2.4],[12,-10,3.65],[-9.2,12.6,.27],[7.65,12.74,-.31]])t(o,a,"photo",l);let r=[-7.92,-4.74,-1.31,1.25,2.59,4.7,7.62,-7.04,-4.09,-2.05,1.94,3.26,5.32];for(let[o,a]of r.entries()){let l=t(a,0,null,0,{axis:"d",low:-14,high:Math.abs(a)<2.1?31:14.1});l.offset=o*4.23+1.13}let s=vo([[13,1,.63],[13,-10.82],[15,-10.82,.63],[15,1]],1.12);for(let o=0;o<6;o++)t(13,0,null,0,{escalator:!0,slot:o});for(let o=0;o<80;o++){let a=(o*7%27-13)*.59;t(a,0,null,0,{axis:"d",low:16.32,high:285.1})}for(let o=0;o<32;o++)t((o%2?1:-1)*9.18,19+o*8,"idle",o%2?1.57:-1.57);for(let o of[-5.45,-3.68,-1.57,1.51,3.84,5.91])t(o,0,null,0,{axis:"d",low:280,high:307});i(-41.4,319.5,-45.55,319,!0),i(-39.8,325.5,-44.26,325.7,!0),i(-38.56,315,-43.32,313.88),i(-44.24,335.19,-45.63,340.32),i(-24.1,335.7,-23.89,340,!0),i(-8.69,336.2,-9.42,340);for(let[o,a,l]of[[-44.11,322,-1.53],[-46.78,327,-1.42],[-46,317,-1.68],[-45.8,331.4,-1.24],[-46.46,309,-1.73],[-46,304,-2.37],[-40.1,340.18,-2.93],[-17,340,3.33],[-30,340.6,3.67],[-35.1,340,3.2],[-14,301,-.26]])t(o,a,"photo",l);for(let o=0;o<14;o++)t(0,[305,307,316,318,323,328,336][o%7]+(o<7?-.35:.35),null,0,{axis:"u",low:-36.52,high:15});return e}function xd(){let n=Ax();return(e,t,i)=>{let[r,s]=Ft(t.x,t.z);if(s<-62||Math.abs(r)>100||s>365)return;let o=Math.abs(s-pt),a=Math.sin(t.yaw),l=-Math.cos(t.yaw);for(let c of n){c.path?Al(c,i):(c.x=c.u,c.z=-c.d);let h=c.x,f=-c.z,u=c.angle;[c.x,c.z]=Ut(h,f);let[m,g]=Ut(h+.05*Math.sin(u),f-.05*Math.cos(u));Math.abs(h)<3.32&&(o=Math.min(o,Math.abs(f-pt)));let x=c.x-t.x,p=c.z-t.z,d=x*x+p*p;d>1764||d<.25||x*a+p*l<-.62||f>=bt&&!t.roof&&s>bt||Math.abs(s-f)>36||s>17&&s<283&&f<0||(c.base=No(c.x,c.z,f>=bt),c.angle=Math.atan2(m-c.x,g-c.z),fo(e,c,Math.sqrt(d),Math.atan2(x,-p),i),c.angle=u)}if(Math.abs(s-pt)<44){let c=e.len;for(let[h,f]of[[-6.66,1.95],[0,3.64],[6.66,1.95]]){let u=ct((5.1-(h===0?o:Math.abs(s-pt)))*.34);for(let m of[-1,1])for(let g=0;g<2;g++){let x=f*.5,p=g+.5+u*(1.99-g*.86),d=h+x*m*p,y=-pt+.13+.056*g-.18*(h===0);e.front(d,Ye+1.92,y,x,3.8,"glazing",12837878,.59),e.front(d-m*(x/2-.024),Ye+1.92,y+.015,.052,3.87,"railLight",15517834),e.front(d,Ye+1.37,y+.012,x,.043,"white",16775647,.76)}}Do(e,c)}}}var xh=["\u5629\uFF0C\u500B\u6D77\u666F\u597D\u975A\uFF01","\u5C3E\u73ED\u8239\u8D70\u5497\uFF01","\u5582\uFF0C\u4ECA\u665A\u98DF\u54A9\u597D\uFF1F","\u884C\u6162\u5572\u5566\uFF0C\u7B49\u57CB\u6211\u5440\uFF01","\u5E36\u5497\u906E\u672A\u5440\uFF1F","\u5F71\u5F35\u76F8\u5148\u5566\uFF01","\u771F\u4FC2\u597D\u9B3C\u591A\u4EBA\u3002","\u6709\u5187\u4EBA\u60F3\u98DF\u9B5A\u86CB\u5440\uFF1F","\u524D\u9762\u8F49\u5DE6\u5C31\u4FC2\u78BC\u982D\u5587\u3002","\u4E0B\u4E00\u7AD9\u53BB\u6D77\u6E2F\u57CE\uFF01","\u904E\u5497\u99AC\u8DEF\u5148\u8B1B\u5566\u3002","\u98DF\u7897\u96F2\u541E\u9EB5\u5148\u3002"];function Cx(){let n=Kt(187),e=[];for(let r=0;r<20;r++){let s={x:[2.28,3.45,4.69,5.45,8.83][r%5]+(n()-.5)*.32,dir:r%2?1:-1,s:.86+.16*n(),phase:n()*5,z:(r/20-.5)*102+(n()-.5)*4,style:r%4,speed:.89+n()*.6};e.push(ho(s,r))}Object.assign(e[8],{z:-6.8,x:4.52,dir:-1,style:1,top:16749641}),Object.assign(e[9],{z:-9.6,x:2.16,dir:1,style:0,top:14640752}),e[10].z=46;for(let r of e)r.lane=r.x;let t=[];function i(r,s=0,o=!1,a=.87+n()*.57){let l=t.length;t.push(ho({s:.88+n()*.16,path:vo(r,a),offset:n()*58,base:s,indoor:o},l+24))}for(let r=0;r<6;r++){let s=26+r*5.9;i([Ot.point(s,-8),Ot.point(s,8)],1.8,!0),i([-507,-479].map(o=>Bn.point(Qn(r)+.53,o)),.128,!1,.72+n()*.35)}for(let r=0;r<12;r++){let s=[-2.38,-3.75,-7.76,-9.27][r%4]-.29*Math.floor(r/4);i([jt.point(s,-5.2),jt.point(s,s<-6?30:62)])}for(let r=0;r<9;r++){let s=[-2.67,-4.6,-6.82,-9.56][r%4]-.35*Math.floor(r/4);i([jt.point(-28,s),jt.point(12.6,s)])}for(let r of[4.4,9.45,12.14,14.7])i([jt.point(r>11?-15.3:-20.3,r+1.2),jt.point(-2.2,r)]);for(let r=0;r<12;r++){let s=1.68+r%4*1.04;i([kt.point(s,96-r*3),kt.point(s,14+r%3),kt.point(9,14+r%3),Ut(-8+r%3,-14.3-r%4)])}return{people:e,local:t}}function Rx(n,e,t,i){(!Number.isFinite(n.sAlong)||Math.abs(n.sAlong-t)>51)&&(n.sAlong=t+(i()-.5)*100),n.sAlong+=n.dir*n.speed*e;let r=n.sAlong,s=Gt(r,n.lane);n.x=s.x,n.z=s.z,n.angle=(n.dir<0?Math.PI:0)-s.a,n.phase+=n.speed*e*2*Math.PI/(1.16*n.s)}function _d(){let{people:n,local:e}=Cx(),t=xd(),i=Kt(891),r,s=2,o=-1,a=-1;return(l,c,h,f,u,m)=>{t(l,c,h);let g,x=12;for(let y of e){if(Math.abs(c.z-y.path.legs[0].z)>116)continue;Al(y,h);let M=y.x-c.x,v=y.z-c.z,T=Math.hypot(M,v),E=M*Math.sin(c.yaw)-v*Math.cos(c.yaw);T<.56||T>46||E<-T*.14||(fo(l,y,T,Math.atan2(M,-v),h),T<x&&T>1.3&&E>T*.78&&(!y.indoor||c.x>22&&c.x<61)&&(x=T,g=y))}let[p,d]=Jn(c.x,c.z);for(let y of n){Rx(y,f,d,i);let M=y.x-c.x,v=y.z-c.z,T=Math.hypot(M,v);c.roof||y.sAlong<-451||y.sAlong>418||Math.abs(y.sAlong-404)<4||T<.52||T>51||M*Math.sin(c.yaw)-v*Math.cos(c.yaw)<T*-.14||(fo(l,y,T,Math.atan2(M,-v),h),T<x&&T>1.3&&M*Math.sin(c.yaw)-v*Math.cos(c.yaw)>T*.78&&(x=T,g=y))}if(u&&h>s&&g){r=g,o=h+3.4,s=h+6.5+i()*4;let y=(a+1+Math.floor(i()*(xh.length-1)))%xh.length;a<0&&(y=0),a=y,m(xh[y],g)}else m(null,h<o?r:null)}}function vd(){let n,e,t,i,r,s,o=0,a=!1,l=[],c=0;function h(m,g,x,p,d="sine",y=0){let M=n.createOscillator(),v=n.createGain();if(M.type=d,M.frequency.value=g,v.gain.setValueAtTime(1e-5,m),v.gain.linearRampToValueAtTime(x,m+.004),v.gain.exponentialRampToValueAtTime(1e-5,m+p),M.connect(v),n.createStereoPanner){let T=n.createStereoPanner();T.pan.value=y,v.connect(T).connect(e)}else v.connect(e);M.start(m),M.stop(m+p+.01)}function f(){l=window.speechSynthesis?.getVoices().filter(m=>/^(zh[-_]HK|yue)/i.test(m.lang))||[]}function u(){let m=window.AudioContext||window.webkitAudioContext;if(!m)return;n=new m,e=n.createGain(),e.connect(n.destination),e.gain.value=.68;let g=n.createBuffer(1,n.sampleRate*4,n.sampleRate),x=g.getChannelData(0);for(let d=0;d<x.length;d++)x[d]=Math.random()-.5;let p=n.createBufferSource();p.buffer=g,p.loop=!0,t=n.createGain(),t.gain.value=.04,i=n.createBiquadFilter(),i.type="lowpass",i.frequency.value=1700,p.connect(i).connect(t).connect(e),p.start(),r=n.createOscillator(),r.type="triangle",s=n.createGain(),s.gain.value=0,r.connect(s).connect(e),r.start(),f(),window.speechSynthesis?.addEventListener("voiceschanged",f)}return{get active(){return a},set(m){return m&&!n&&u(),a=m&&!!n,a?(n.resume().catch(()=>{}),o=0):(n?.suspend(),window.speechSynthesis?.cancel()),a},speak(m,g){if(!g||!l.length||!a||!window.SpeechSynthesisUtterance)return;let x=new SpeechSynthesisUtterance(m);x.voice=l[Math.floor(Math.random()*l.length)],x.lang=x.voice.lang,x.volume=.49,x.rate=1.06,window.speechSynthesis.cancel(),window.speechSynthesis.speak(x)},effect(m){a&&h(n.currentTime,m,.16,.24,"triangle")},tick(m,g,x,p,d){if(!a)return;let y=n.currentTime,[M]=Jn(m.x,m.z),[v,T]=Zt(m.x,m.z);r.frequency.setTargetAtTime((d?.bike?83:42)+Math.abs(d?.speed||0)*(d?.bike?10:5),y,.11),s.gain.setTargetAtTime(d?.12:0,y,.05),t.gain.setTargetAtTime(((.068+.03*Math.sin(g*1.38))/(1+Math.max(0,M)*.18)+p.wind*(.065+.026*Math.sin(g*2))+p.rain*.11)*(p.inside?.18:1),y,.21),i.frequency.setTargetAtTime(1300+p.rain*4600+720*Math.sin(g*1.38),y,.16);let E=yt($n(T)+3,v<0?-8.45:8.45),C=E.x-m.x,U=E.z-m.z,b=Math.hypot(C,U);if(b<32&&o<y+.09){let S=ph(g),I=Math.max(o,y),D=.19/(1+b*b*.041),N=ct((C*Math.cos(m.yaw)+U*Math.sin(m.yaw))/(1+b),-.88,.88);h(I,S?1005:872,D,S?.093:.165,"sine",N),h(I,S?2019:1755,D*.44,.055,"sine",N),h(I,2540,D*.19,.026,"triangle",N),o=I+(S?.132:.88)}d||(c+=x),c>.84+m.speed*.12&&(c=0,h(y,86+Math.random()*21,.076,.092,"triangle"))}}}var Xt=1250589,Ix=2572883,Cn=10792367,tr=14037042,_h=16760136;function vh(n,e,t,i,r,s,o=!1){let a=i+.034,l=o?.16:.226;n.box(e,a,t,l*.95,1.52*i,1.58*i,Xt);for(let c of[-1,1]){let h=e+c*l*.52;for(let[f,u,m]of[[0,1,Xt],[1,.66,6580596],[2,.6,2171953],[3,.25,Cn]])n.side(h+c*f*.003,a,t,2*i*u,2*i*u,"dot",m);if(s)for(let f=0;f<6;f++){let u=f*Math.PI/3+r,m=Math.sin(u),g=Math.cos(u);n.q(h+.012*c,a+.34*i*m,t+.34*i*g,0,.42*i*m,.42*i*g,0,-.087*i*g,.087*i*m,"white",Cn)}}if(s)for(let c=0;c<12;c++){let h=c*Math.PI/6;n.q(e,a+Math.cos(h)*i,t+Math.sin(h)*i,l,0,0,0,-Math.sin(h)*i*.55,Math.cos(h)*i*.55,"white",2302762)}}function yd(n,e,t,i,r){n.floor(0,.069,0,3.67,6.82,"shade",16777215,.94),n.box(0,.512,0,1.795,.46,4.76,tr,10427426,15612729),n.box(0,.782,-1.86,1.785,.18,1.095,12525097,tr,16729661),n.box(0,.816,1.78,1.775,.223,1.18,tr,11935021,16468801),n.box(0,.724,0,1.41,.156,3.24,2434613),n.box(0,1.548,.094,1.574,.113,2.01,Cn,14868181,15986403);for(let s of[-1,1]){let o=s===1?1.33:-1.186;n.q(0,1.193,o,1.576,0,0,0,-.636,.496*s,"white",Ix,.8),n.q(0,1.42,o-.186*s,1.52,0,0,0,-.043,.031*s,"white",10464175,.5),n.box(.435*s,.995,.23,.51,.61,.199,3353386,4736330),n.box(.435*s,1.32,.23,.318,.22,.127,13878960),n.box(.43*s,1,.999,.49,.52,.17,5324868);for(let a of[1,-1]){let l=n.len,c=a<0?-1.152:-.024;n.box(0,.716,.55,.067,.456,1.083,tr,s>0?tr:13444400,15480117),n.side(s*.042,1.193,.55,-s*1.013,.54,"white",3163736,.78),n.side(s*.046,1.39,.55,1.01,.052,"white",11389653,.51),n.box(0,.968,.55,.065,.033,1.11,Cn),n.box(0,1.211,1.063,.063,.55,.073,Xt),n.box(s*.051,.864,.867,.032,.038,.181,15656664),a<0&&(n.side(s*.043,.706,.527,.546*s,.283,"cab"),n.box(s*.115,1.025,.081,.22,.103,.145,Xt,5256757)),Nt(s*.883,c,-s*(a<0&&s<0?e:0)*1.16).place(n,l),n.q(s*.782,1.205,o,.05*s,0,0,0,-.64,s*.504,"white",Cn),vh(n,s*.838,a*1.476,.33,t,i)}n.box(0,.383,2.395*s,1.823,.148,.094,12786728,Xt,tr),n.front(0,.525,2.396*s,1.794,.039,"white",Cn),n.front(0,.765,2.414*s,.805,.203,"white",s>0?tr:Xt);for(let a of[-1,1]){let l=s>0?r?16755560:16724281:16774331;n.front(a*.66,.746,s*2.425,.43,.181,"white",l),n.front(a*.81,.747,s*2.431,.099,.137,"white",_h),n.front(a*.66,.746,s*2.437,s>0&&r?2.46:1.1,1.01,"halo",l,.76),n.floor(a*.63,.078,s*3.24,.96,4.7,"lit",l,.64)}n.front(0,.583,2.449*s,.582*s,.128,"taxiplate",s>0?16777215:16777214),n.front(0,1.72,s*.157,.578*s,.21,"taxi")}if(n.box(0,1.695,0,.57,.2,.3,16772029,16760425),i){n.box(0,1.005,-1.05,1.62,.12,.33,1843752,3224635),n.front(.431,1.116,-.828,.392,.392,"dot",Xt),n.front(.431,1.116,-.816,.312,.312,"dot",4079946),n.side(-.297,1.722,0,-.296,.16,"taxi"),n.box(0,.653,2.428,1.78,.034,.023,Cn),n.front(0,.762,2.432,.22,.058,"white",Cn),n.front(0,.862,2.434,1.74,.032,"white",14636635),n.box(0,.326,2.438,1.69,.037,.027,Xt);for(let s of[-1,1])n.box(s*1.01,1.023,-1.03,.16,.125,.212,tr,Xt,13315891),n.front(s*1.01,1.02,-.914,.158,.118,"white",Cn),n.front(s*.661,.731,2.441,.444,.028,"white",8991798),n.front(s*.481,.698,2.441,.118,.046,"white",16771538),n.box(s*.75,.919,1.94,.041,.029,.891,16606558),n.side(s*.902,.38,.015,2.196,.068,"white",Xt)}n.front(0,1.733,.162,1.05,.71,"halo",_h,.32)}function Px(n,e,t,i){n.floor(0,.074,0,1.64,3.38,"shade",16777215,.91),vh(n,0,-.73,.31,e,!0,!0),vh(n,0,.73,.319,e,!0,!0),n.box(0,.445,0,.401,.46,.91,Xt,3357771,Cn),n.box(0,.721,-.23,.48,.329,.58,1128331,1663156,3904463),n.box(0,.812,.337,.412,.171,.731,1776164),n.box(0,.825,.766,.362,.147,.22,1457305,Xt),n.box(0,1.073,-.476,.928,.053,.062,Xt);for(let r of[-1,1])n.q(.122*r,.695,-.601,0,.728,.253,.062,0,0,"white",13605210),n.q(.123*r,.69,-.601,0,.728,.253,0,0,.054,"white",Cn),n.side(.211*r,.494,.01,.374,.361,"dot",6647936),n.box(.21*r,.432,.604,.094,.123,.674,5526622,Cn),n.box(.347*r,1.156,-.484,.026,.17,.032,Xt),n.box(.359*r,1.231,-.485,.135,.076,.065,Xt,Cn),n.front(.149*r,.859,.89,.075,.04,"white",_h),n.q(.217*r,.58,.174,.06,0,0,0,.345,.51,"white",2395903),n.side(.236*r,.746,-.222,.28,.12,"white",15330802);if(n.box(0,.954,-.64,.34,.299,.272,2318783,Xt),n.front(0,.945,-.786,.298,.156,"white",16773577),n.front(0,.804,.902,.258,.07,"white",16720691),n.front(0,.666,.902,.286,.095,"bikeplate"),n.front(0,.794,.917,i?1.99:.87,.84,"halo",16724513,.99),t){n.box(0,1.166,.047,.435,.598,.27,2435633,1646636),n.box(0,1.59,-.05,.318,.322,.346,Xt,1185314,4672085);for(let r of[-1,1])n.side(.163*r,1.59,-.052,.361,.344,"dot",2369848),n.side(.171*r,1.61,-.14,.214,.129,"white",3691370),n.box(.244*r,.813,.056,.13,.171,.484,2369592),n.box(.242*r,.568,-.142,.13,.445,.139,2238519),n.box(.242*r,.373,-.214,.134,.123,.286,Xt),n.q(.275*r,1.237,-.22,.13,0,0,0,-.307,-.512,"white",2633278),n.q(.296*r,1.237,-.22,0,-.113,.074,0,-.307,-.512,"white",2830395);n.front(0,1.293,.19,.367,.049,"white",15838262)}}function yo(n){let e=yt(n?-313:-146,n?6.54:-6.54);return{bike:n,x:e.x,z:e.z,yaw:e.a+(n?Math.PI:0),door:0,target:0,speed:0,spin:0,steer:0}}var gn=[yo(!1),yo(!0)],Mo=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function yh(n){return gn.find(e=>Mo(n,e)<(e.bike?3.6:4.25))}function Md(n,e,t,i,r,s,o){let a=n.bike?19.4:16.7;n.steer+=ct(t-n.steer,-r*4,r*4);let l=i?16:e===0?2.7:e*n.speed<0?8:.54;n.speed+=ct(-n.speed,-l*r,l*r),i||(n.speed=ct(n.speed+e*(n.bike?6.7:5.1)*r,-5,a*(1-.16*s)));let c=n.yaw,[,h]=Zt(n.x,n.z),f=yt(h).a,u=Math.atan2(Math.sin(2*(n.yaw-f)),Math.cos(2*(n.yaw-f)))*.5;Math.abs(t)<.02&&Math.abs(u)<.62&&(n.yaw-=u*r*3.8*ct(Math.abs(n.speed)*.3)),n.yaw+=r*(n.steer*(n.bike?1.74:1.3)*ct(n.speed/4,-1,1)*(1-s*.19)+o*.057*Math.sin(n.z*.19)*n.speed/a);let m=n.x+Math.sin(n.yaw)*n.speed*r,g=n.z-Math.cos(n.yaw)*n.speed*r,x=n.bike?.51:1,p=n.bike?.91:2.13;for(let y of[-p,p]){let[M,v]=Zt(m+Math.sin(n.yaw)*y,g-Math.cos(n.yaw)*y);if(Math.abs(M)>8-x||v<qt+3||v>Yt-5||gn.some(T=>n!==T&&Math.hypot(T.x-m-Math.sin(n.yaw)*y,T.z-g+Math.cos(n.yaw)*y)<(T.bike?1.05:1.85))){n.yaw=c,n.speed=0;return}}let[,d]=Zt(m,g);n.yaw+=yt(d).a-f,n.x=m,n.z=g,n.spin+=n.speed*r/.33}function Sd(n,e,t,i,r){for(let a of gn){if(a.door+=ct(a.target-a.door,-i*2.55,i*2.55),Mo(a,e)>105)continue;let l=n.len;a.bike?Px(n,a.spin,a===t,Math.abs(a.speed)<.5):yd(n,a.door,a.spin,!0,Math.abs(a.speed)<.5),Nt(a.x,a.z,a.yaw).place(n,l)}let[s,o]=Zt(e.x,e.z);if(!(Math.abs(s)>137))for(let a of r){if(Math.abs(a.s-o)>121||Math.abs(s-2.08*a.dir)<2.23&&Math.abs(a.s-o)<(a.bus?7.4:3.98))continue;let l=yt(a.s,a.dir*2.08),c=n.len;a.bus?(dh(n,0,0,1),a.dir===-1&&Nt(0,0,Math.PI).place(n,c)):yd(n,0,a.s/.33,!1,a.stopped),Nt(l.x,l.z,l.a+(a.dir===1?Math.PI:0)).place(n,c)}}var Cl=Array.from({length:20},(n,e)=>({s:qt+e*33,dir:e%2?1:-1,bus:e%5===0}));function bd(n,e,t){let i=t?Zt(t.x,t.z):[1/0,1/0],r=gn.map(s=>Zt(s.x,s.z));t&&r.push(i);for(let s of Cl){let o=($n(s.s)-s.s)*s.dir,a=s.bus?10:6.7,l=r.some(([c,h])=>Math.abs(h-s.s)<a+2&&Math.abs(c-s.dir*2.08)<2.38&&(h-s.s)*s.dir>=0);s.stopped=l||n%20>=8&&o>=a-.25&&o<a||Cl.some(c=>c!==s&&c.dir===s.dir&&(c.s-s.s)*s.dir>0&&(c.s-s.s)*s.dir<(c.bus||s.bus?10.4:6.3)),s.stopped||(s.s+=e*8*s.dir),s.s<qt&&(s.s=Yt),s.s>Yt&&(s.s=qt)}}function Lx(n,e,t=!1){let i=t?.68:2.49;n.save(),t?(P(n,"#103248",0,0,1050,320),n.translate(705,316),n.rotate(-Math.PI/2)):(Je(n,"#102c3e",180,180,178),n.clip(),n.translate(180,180),n.rotate(-e.yaw)),n.scale(i,i),t||n.translate(-e.x,-e.z),n.beginPath(),n.moveTo(470,-931);for(let s=-928;s<=432;s+=4){let o=Gt(s);n.lineTo(o.x,o.z)}n.lineTo(462,225),n.fillStyle="#334354",n.fill(),n.strokeStyle="#80bcbd",n.lineWidth=1.3/i,n.stroke();for(let[s,o]of[[0,16],[0,1.4]]){n.beginPath();for(let a=qt;a<=Yt;a+=3){let l=yt(a,s);n.lineTo(l.x,l.z)}n.strokeStyle=o===16?"#778493":"#cfd4d0",n.lineWidth=o,n.stroke()}for(let s of Io){n.save(),n.translate(s.x,s.z),n.rotate(s.a),P(n,"#778493",8,-6.3,52,12.6);for(let o=1;o<7;o++)P(n,"#d8d4bd",o*8,0,4,.51);n.restore()}for(let[s,o,a,l]of Is)P(n,"#596575",s,a,o-s,l-a);P(n,"#1a7494",44,-439,66,13),P(n,"#84684a",9,-404,8,104);function r(s,o,a,l){let c=[...l.map(h=>Ut(o,h)),...l.slice().reverse().map(h=>Ut(a,h))];n.beginPath();for(let[h,f]of c)n.lineTo(h,f);n.closePath(),n.fillStyle=s,n.fill()}r("#73747a",-18,36,[0,23,103,299]),r("#aa8b65",-11,11,[0,23,103,299]),r("#51817a",-48,21,[299,342]);for(let s=0;s<8;s++)r("#fde5ad",-12,12,[s*1.2,s*1.2+.47]);Je(n,"#627182",168,-215,21),P(n,"#dd9f69",32,-436,8,8),n.save(),n.translate(kt.x,kt.z),n.rotate(kt.a),P(n,"#407a71",-7.8,0,15.6,100);for(let s of kl)P(n,"#407a71",-60,s-7.5,53,15);n.restore(),n.save(),jt.map(n,0),P(n,"#666f7b",0,0,Mn,gi),n.restore(),n.save(),Bn.map(n,0);for(let s=0;s<6;s++)P(n,"#94b19e",Qn(s)-1.25,-519,2.5,42);n.restore(),n.save(),n.translate(Ot.x,Ot.z),n.rotate(Ot.a),P(n,"#836945",18,-80,43,160),P(n,"#cdb38c",13,-8,51,16),n.restore();for(let s of gn)Je(n,s.bike?"#86c7ff":"#f46459",s.x,s.z,3/i);for(let s of[2,3,4,6,7,9,10,14,17]){let[,,o,a]=Ms[s];Je(n,"#1a1d25",o,a,5/i),Je(n,"#ffc85c",o,a,3.6/i)}if(n.restore(),t){let s=function(o,a,l,c,h){let f=705+a*i,u=316-o*i;It(n,"#bdd7e899",1.6,f,u,f+c,u+h),n.textAlign="center",n.fillStyle="white",n.font="bold 24px sans-serif",n.fillText(l,f+c,u+h+(h>0?25:-6))};s(...Ut(2,263),"\u6D77\u904B\u5927\u5EC8",0,-67),s(...kt.point(0,31),"\u5929\u661F\u78BC\u982D",-61,-116),s(37,-432,"\u9418\u6A13",55,-77),s(180,-188,"\u592A\u7A7A\u9928",-65,-77),s(233,88,"K11 MUSEA",-42,-82),s(390,202,"\u674E\u5C0F\u9F8D\u9285\u50CF",98,19),n.fillStyle="#8fbed5",n.font="21px Barlow",n.fillText("VICTORIA   HARBOUR",770,270),n.translate(705+e.z*i,316-e.x*i),n.rotate(e.yaw-Math.PI/2),n.scale(.65,.65)}else{n.translate(180,180);let s=-e.yaw-12*Po,o=144*Math.cos(s),a=144*Math.sin(s);Je(n,"#091328b8",o,a,18),n.fillStyle="#fff",n.font="bold 24px Barlow",n.textAlign="center",n.fillText("N",o,a+8),Pt(n,"#fff7d12e",0,0,-68,-118,68,-118)}Pt(n,"#122032",0,-30,25,25,0,16,-25,25),Pt(n,"#fff",0,-27,22,22,0,12,-22,22),Pt(n,"#ffb534",0,-19,16,16,0,7,-16,16)}function Mh(n,e,t=!1){let i=n.getContext("2d");i.save(),i.clearRect(0,0,n.width,n.height),Lx(i,e,t),i.restore()}var Ee=n=>document.getElementById(n),On=hh(),hi=vd(),Th=["quality","sens","voice","hints","debug"],Pl=new Set,ws=Ee("city"),Sh=Ee("harbour"),sr=Ee("stick"),bh=Ee("stats");function Ed(n){let[,,e,t,i,r,s=!1]=Ms[n];return n===4&&innerWidth<innerHeight&&([e,t]=jt.point(-23,4.4)),n===7&&innerWidth<innerHeight&&([e,t]=Ut(0,-26)),n===17&&innerWidth<innerHeight&&([e,t]=Ut(-14.3,-27.3),i=ln.a+.025),n===0&&innerWidth<innerHeight&&(i=-1.41),{x:e,z:t,yaw:i,pitch:r,roof:s,speed:0,jump:0,vy:0}}var wh=new URLSearchParams(window.location.search).get("start"),re=Ed(wh&&Ms[+wh-1]?+wh-1:0),Ts=!1,Es=!1,rr=null,ir=!1,Oe=null,So=0,bo=[0,0],Di,Ll,wo,Il=!1,Eh=0,qn=0,bs=0,Or,Ss,Rl=0,nr=1,Dx=of(Ee("rain"));function Dl(){try{localStorage.setItem("walk-1",JSON.stringify({...Object.fromEntries(Th.map(n=>[n,Ee(n).type==="checkbox"?Ee(n).checked:Ee(n).value])),time:nt.time,mode:nt.mode,muted:Ts}))}catch{}}try{let n=JSON.parse(localStorage.getItem("walk-1"));if(n){Ts=n.muted,jl(n.time,n.mode);for(let e of Th)Ee(e)[Ee(e).type==="checkbox"?"checked":"value"]=n[e]}}catch{}function Eo(n){let e=hi.set(n);Ee("loud").style.display=e?"":"none",Ee("muted").style.display=e?"none":"",Ee("sound").title=e?"\u975C\u97F3 (M)":"\u958B\u555F\u8072\u97F3 (M)",Ee("sound").setAttribute("aria-label",Ee("sound").title)}function or(){Es||(Es=!0,Ts||Eo(!0))}function As(){Pl.clear(),wo=Ll=Di=null,ir=Il=!1,bo=[0,0],sr.firstElementChild.style.transform="";for(let n of["run","jump"])Ee(n).classList.remove("active")}function Ux(n){As(),!rr&&(n==="places"&&Mh(Ee("route"),re,!0),rr=Ee(n),rr.showModal(),Eo(!1))}function To(){rr&&(rr.close(),rr=null,bs=performance.now(),Es=!0,Eo(!Ts),Dl(),Cs())}function Ao(n){As(),Oe&&(Oe.speed=0),Oe=null,So=0;for(let e of gn)e.target=0,e.door=0;(n===12||n===13)&&(Object.assign(gn[n-12],yo(n===13)),Mo(...gn)<4.5&&Object.assign(gn[13-n],yo(n===12))),Object.assign(re,Ed(n)),Eh=0,Ee("where").textContent=mh(re.z,re.x,re.roof),To(),or(),Cs()}var Nx=[7,17,8,9,4,3,2,11,16,5,14,6,15,0,10,12,13,1];for(let n of Nx){let[e,t]=Ms[n],i=document.createElement("button");i.innerHTML="<b>"+String(n+1).padStart(2,"0")+"</b><span><strong>"+e+"</strong><small>"+t+"</small></span>",i.onclick=()=>Ao(n),Ee("spots").append(i)}for(let[n,e]of Object.entries({go:"places",radar:"places",climate:"weather",gear:"panel",wheels:"garage"}))Ee(n).onclick=()=>Ux(e);for(let n of document.querySelectorAll("dialog"))n.oncancel=e=>{e.preventDefault(),To()},n.onclick=e=>{if(e.target===n){let t=n.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&To()}};for(let n of document.querySelectorAll(".close"))n.onclick=To;Ee("taxi").onclick=()=>Ao(12);Ee("moto").onclick=()=>Ao(13);Ee("reset").onclick=()=>Ao(0);Ee("sound").onclick=()=>{Es=!0,Ts=hi.active,Eo(!Ts),Dl()};Ee("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ee("full").hidden=!0}};document.fullscreenEnabled||(Ee("full").hidden=!0);function Ad(){Ee("clock").textContent=Jl[nt.time],Ee("climate").title=Kl[nt.time]+" \xB7 "+$l[nt.mode]+" (T)";for(let[n,e]of[["times","time"],["modes","mode"]])Array.from(Ee(n).children).forEach((t,i)=>t.setAttribute("aria-pressed",i===nt[e]))}for(let[n,e]of[["times",Kl],["modes",$l]])e.forEach((t,i)=>{let r=document.createElement("button");r.innerHTML=t+(n==="times"?"<small>"+Jl[i]+"</small>":""),r.onclick=()=>{jl(n==="times"?i:nt.time,n==="modes"?i:nt.mode),Ad(),Dl()},Ee(n).append(r)});Ad();var wd="",Td=null,Fx=Ee("run").innerHTML,Ox=Ee("jump").innerHTML;function Cs(){let n=yh(re);n||(gn[0].target=0),document.body.classList.toggle("near",!!n);let e=Oe?Math.abs(Oe.speed)<.7?"\u843D\u8ECA":"\u715E\u8ECA\u505C\u4F4E":n?n.bike?"\u9A0E\u96FB\u55AE\u8ECA":n.target?"\u4E0A\u8ECA":"\u958B\u8ECA\u9580":"";e!==wd&&(wd=e,Ee("use").hidden=!e,Ee("use").innerHTML="<kbd>E</kbd>"+e,Ee("door").hidden=!!Oe||!n?.target),Ee("speed").hidden=!Oe,Ee("wheels").hidden=!!Oe,Td!==!!Oe&&(Td=!!Oe,Ee("run").innerHTML=Oe?"\u6CB9\u9580":Fx,Ee("jump").innerHTML=Oe?"\u715E\u8ECA":Ox,Ee("run").setAttribute("aria-label",Oe?"\u6CB9\u9580":"\u8DD1\u6B65"),Ee("jump").setAttribute("aria-label",Oe?"\u715E\u8ECA":"\u8DF3\u8E8D"),Ee("help").innerHTML=(Oe?[["W S","\u524D\u5F8C"],["A D","\u8F49\u5411"],["Space","\u715E\u8ECA"]]:[["W A S D","\u884C\u8DEF"],["Shift","\u8DD1\u6B65"],["Space","\u8DF3\u8E8D"],["\u62D6\u52D5","\u671B\u56DB\u5468"]]).map(([t,i])=>"<span><kbd>"+t+"</kbd>"+i+"</span>").join(""))}function Cd(){if(or(),Oe){if(Math.abs(Oe.speed)>.7){Oe.speed=0;return}let n=Nt(Oe.x,Oe.z,Oe.yaw);for(let e of[-1,1]){let[t,i]=n.point(1.93*e,0);if(!El(t,i)){re.x=t,re.z=i;break}}re.yaw=Math.atan2(Oe.x-re.x,re.z-Oe.z),re.pitch=-.21,re.speed=0,Oe.target=Oe.bike?0:1,Oe.speed=0,Oe=null,As(),hi.effect(144)}else{let n=yh(re);if(!n)return;!n.bike&&!n.target?(n.target=1,hi.effect(136)):(Oe=n,Oe.target=0,So=0,Object.assign(re,{x:n.x,z:n.z,yaw:n.yaw,pitch:-.245,jump:0,vy:0,roof:!1,speed:0}),As(),hi.effect(78))}Cs()}Ee("use").onclick=Cd;Ee("door").onclick=()=>{gn[0].target=0,hi.effect(98),Cs()};function Rd(){or(),!Oe&&re.jump<.001&&(re.vy=4.86,re.jump=.002,hi.effect(155))}function Bx(n,e){let t=Number(Ee("sens").value)*31e-6;Oe?So+=n*t:re.yaw+=n*t,re.pitch=ct(re.pitch-e*t,Oe?-.48:-1.2,Oe?-.09:1.19)}ws.onpointerdown=n=>{or(),ws.setPointerCapture(n.pointerId),Di={id:n.pointerId,x:n.clientX,y:n.clientY}};ws.onpointermove=n=>{Di?.id===n.pointerId&&(Bx(n.clientX-Di.x,n.clientY-Di.y),Di.x=n.clientX,Di.y=n.clientY)};ws.onlostpointercapture=()=>Di=null;function Id(n){let e=sr.getBoundingClientRect(),t=n.clientX-e.x-e.width/2,i=n.clientY-e.y-e.height/2,r=e.width*.314,s=Math.max(r,Math.hypot(t,i));bo=[t/s,-i/s],sr.firstElementChild.style.transform="translate("+t/s*r+"px,"+i/s*r+"px)"}sr.onpointerdown=n=>{or(),Ll=n.pointerId,sr.setPointerCapture(n.pointerId),Id(n)};sr.onpointermove=n=>{n.pointerId===Ll&&Id(n)};sr.onlostpointercapture=()=>{Ll=null,bo=[0,0],sr.firstElementChild.style.transform=""};for(let n of["run","jump"]){let e=Ee(n);e.onpointerdown=t=>{or(),e.setPointerCapture(t.pointerId),n==="run"?wo=t.pointerId:Oe?Il=!0:Rd(),e.classList.add("active")},e.onlostpointercapture=()=>{n==="run"?wo=null:Il=!1,e.classList.remove("active")}}window.addEventListener("keydown",n=>{if(n.altKey||n.metaKey||n.ctrlKey||n.repeat)return;let e=n.code;if(rr){["KeyP","KeyG","KeyT","KeyV"].includes(e)&&To();return}if((e==="Space"||e.startsWith("Arrow"))&&n.preventDefault(),e==="Space"&&Rd(),e==="KeyE"&&Cd(),e==="KeyR"&&!Oe&&(or(),ir=!ir),["KeyW","KeyS"].includes(e)&&(ir=!1),e==="KeyH"&&(Ee("hud").hidden=!Ee("hud").hidden),/^Digit[0-9]$/.test(e))return Ao((+e[5]+9)%10);let t={KeyM:"sound",KeyG:"go",KeyP:"gear",Escape:"gear",KeyT:"climate",KeyV:"wheels",KeyF:"full"}[e];if(t){Ee(t).click();return}(e.startsWith("Arrow")||["Space","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(e))&&(or(),Pl.add(e))});addEventListener("keyup",n=>Pl.delete(n.code));addEventListener("blur",As);document.addEventListener("visibilitychange",()=>{document.hidden?(As(),Eo(!1),Es=!1):bs=performance.now()});function kx(n){let e=h=>+Pl.has(h),t=e("KeyD")-e("KeyA")+bo[0],i=e("KeyW")-e("KeyS")+bo[1],r=e("ArrowRight")-e("ArrowLeft"),s=e("ArrowUp")-e("ArrowDown");if(Oe)return Md(Oe,ct(i+s+(wo!=null?1:0),-1,1),ct(t+r,-1,1),e("Space")||Il,n,nt.rain,nt.wind),Di||(So*=Math.exp(-n*4.5)),re.x=Oe.x,re.z=Oe.z,re.yaw=Oe.yaw+So,re.speed=Math.abs(Oe.speed),re.speed*n;re.yaw+=r*n*1.69,re.pitch=ct(re.pitch+s*n*1.21,-1.2,1.13),ir&&(i=1);let o=Math.hypot(t,i),a=ir||wo!=null||e("ShiftLeft")||e("ShiftRight");re.speed+=ct((a?6.35:1.82)*Math.min(1,o)-re.speed,-n*26,n*15);let l=0,c=Nr(re.x,re.z,re.roof);if(o>0){let h=Math.sin(re.yaw),f=Math.cos(re.yaw),u=re.speed*n/o,m=(i*h+t*f)*u,g=(-i*f+t*h)*u,x=re.x,p=re.z;l=gh(re,m,g),gn.some(d=>{let[y,M]=Nt(d.x,d.z,d.yaw).inverse(re.x,re.z);return Math.abs(y)<(d.bike?.46:1.14)&&Math.abs(M)<(d.bike?1.26:2.62)&&Mo(d,re)<Math.hypot(d.x-x,d.z-p)})&&(re.x=x,re.z=p,l=0),ir&&l<1e-4&&(ir=!1),Eh+=l*(a?2.8:4.1)}else re.speed=0;return re.jump>0&&(re.vy-=10.4*n,re.jump+=re.vy*n+c-Nr(re.x,re.z,re.roof),re.jump<=0&&(re.jump=re.vy=0,hi.effect(83))),l}var Br=new W;function zx(n,e){let t=Ee("speech");if(n&&(t.textContent=n,hi.speak(n,Ee("voice").checked)),!e){t.hidden=!0;return}Br.set(e.x,1.92*e.s+.18+(e.base||0),e.z).project(On),t.hidden=Br.z>1||Br.z<0||Math.abs(Br.x)>.88||Math.abs(Br.y)>.85||Math.hypot(e.x-re.x,e.z-re.z)>16,t.hidden||(t.style.left=ct(innerWidth*(.5+Br.x*.5),99,innerWidth-99)+"px",t.style.top=(.5-Br.y*.5)*innerHeight+"px")}async function Vx(){let n={};await Promise.all([["faces","visitors.webp"],["shops","boutiques.webp"],["island","skyline.webp"]].map(async([d,y])=>{let M=new Image;M.src=y;try{await M.decode(),n[d]=M}catch{console.warn("Texture fallback",y)}})),Wh(n);let e=nd(ws,Sh,n.island),t=e.name.includes("CPU"),i=e.ocean,r=pd(),s=_d(),o=new Xn(!t),a=!1,l=0,c="";function h(){let d=Ee("quality").value,y=d==="high"?t?18e5:38e5:d==="eco"?62e4:t?131e4:234e4;t&&d==="auto"&&a&&(y=4e5);let M=Math.min(devicePixelRatio,d==="high"?2:1.5,Math.sqrt(y/(innerWidth*innerHeight)))*(d==="auto"&&(!t||a)?nr:1);Ss=Math.round(innerWidth*M),Or=Math.round(innerHeight*M),t&&(Sh.width=Ss,Sh.height=Or),e.resize(Ss,Or),On.aspect=Ss/Or,On.fov=On.aspect<1?77:64,On.updateProjectionMatrix()}function f(){nr=1,h(),Ee("help").hidden=!Ee("hints").checked,bh.hidden=!Ee("debug").checked,Dl()}for(let d of Th)Ee(d).onchange=f;f(),addEventListener("resize",h);let u=-1,m=0,g=0,x=0;Cs();function p(d){if(requestAnimationFrame(p),document.hidden||rr){bs=d;return}let y=Ee("quality").value,M=(d-bs)/1e3;if(M<(y==="eco"?.031:.014))return;bs=d,g++,m+=M;let v=Math.min(.16,M);x+=v;let T=0;for(;x>=1/60;){let b=Zh(re.x,re.z);b&&!Oe&&!re.jump&&gh(re,-Math.sin(ln.a)*b/60,Math.cos(ln.a)*b/60),T+=kx(1/60),qn+=1/60,x-=1/60,bd(qn,1/60,re)}if(sf(re,qn),Oe){let b=Oe.bike?4.76:6.94;On.position.set(re.x-b*Math.sin(re.yaw),Oe.bike?2.42:2.86,re.z+b*Math.cos(re.yaw))}else On.position.set(re.x,1.66+re.jump+Nr(re.x,re.z,re.roof)+(re.jump?0:Math.sin(Eh)*Math.min(.027,T*.82)),re.z);if(On.rotation.set(re.pitch,-re.yaw,0,"YXZ"),On.updateMatrixWorld(),t&&y==="auto"){let b=On.matrixWorld.elements.join();b!==c?(c=b,l=0,!a&&qn>.12&&(a=!0,h())):a&&(l+=v)>.24&&(a=!1,h())}let E=r(re.x,re.z,re.yaw);if(o.clear(),md(o,re,qn),gd(o,re,qn,nt.wind),Sd(o,re,Oe,v,Cl),s(o,re,qn,v,Es&&!Oe,zx),nt.wet>.05)for(let b=-9;b<=9;b++){let[,S]=Zt(re.x,re.z),I=Math.floor(S/6)*6+b*6;if(I<qt||I>Yt)continue;let D=yt(I,5.82*Math.cos(I*5.12));Math.hypot(D.x-re.x,D.z-re.z)>65||(o.floor(D.x,.055,D.z,2.6+Math.cos(I),2.68+Math.sin(I),"wet",9017771,.56*nt.wet),o.floor(D.x,.061,D.z,1.6,3.9,"lit",b%2?16751681:10472957,.65*nt.wet))}hi.tick(re,qn,re.jump?0:T,nt,Oe);let C=performance.now();i(Ss,Or,On.projectionMatrix.elements[5]*Or*.5,re.yaw+.21,re.pitch,qn),ws.style.filter=t?["brightness(1.27) sepia(.15)","brightness(1.36)","none","brightness(.81)"][nt.time]+(nt.rain&&nt.time!==2?" saturate(.78)":""):"";let U=e.draw(On,E,o,y==="high"||y==="auto"&&nr>.84);if(Dx(innerWidth,innerHeight,re.yaw,t),(qn-u>.09||u===-1)&&(u=qn,Mh(Ee("map"),re),Ee("where").textContent=mh(re.z,re.x,re.roof),Ee("km").textContent=Oe?(Oe.speed<0?"R ":"")+Math.round(Math.abs(Oe.speed)*3.6):0,Cs()),m>=1.26){Rl=g/m,bh.hidden||(bh.textContent=e.name+" \xB7 "+Rl.toFixed()+" FPS \xB7 "+(t?(performance.now()-C).toFixed()+" ms":U)+" \xB7 "+Ss+"\xD7"+Or);let b=nr;y==="auto"&&(Rl<27&&(b=Math.max(.65,nr-.085)),Rl>52&&(b=Math.min(1,nr+.05))),b!==nr&&(nr=b,(!t||a)&&h()),g=0,m=0}}bs=performance.now()-21,p(performance.now()),Ee("loader").remove()}Vx().catch(n=>{Ee("loader")&&(Ee("loader").textContent="\u8F09\u5165\u5931\u6557 \xB7 "+n.message),console.error(n)});})();
