(()=>{var Ho=Math.PI/180,ei=534,xi=-296;function Pt(n,e,t=0){let i=Math.cos(t),s=Math.sin(t);function r(l,c){return[n+l*i-c*s,e+l*s+c*i]}function o(l,c){return[(l-n)*i+(c-e)*s,(c-e)*i-(l-n)*s]}function a(l,c=0){for(let h=c;h<l.len;h++){let f=l.faces[h];[f[0],f[2]]=r(f[0],f[2]);for(let d=3;d<7;d+=3){let u=f[d],g=f[d+2];f[d]=i*u-s*g,f[d+2]=s*u+i*g}}}return{x:n,z:e,a:t,point:r,inverse:o,place:a}}var Zh=Pt(36,-432,-12*Ho),cn=Pt(...Zh.point(81,-131),Zh.a),Ht=Pt(...cn.point(-25.7,-4.2),cn.a+49*Ho),vs=n=>Math.max(0,Math.min(34,(n-23)*34/80)),Ft=(n,e)=>cn.point(n+vs(e),-e);function Ot(n,e){let[t,i]=cn.inverse(n,e);return[t-vs(-i),-i]}var ec=[[0,-450],Ht.point(-10,100),Ht.point(-10,0),Ft(-27,23),Ft(-27,103),Ft(-27,344),[23,-960]];function er(n){for(let e=1;e<ec.length;e++){let[t,i]=ec[e-1],[s,r]=ec[e];if(n>=r)return t+(n-i)*(s-t)/(r-i)}return 23}function Bt(n,e=0){let t=Math.max(0,(n-xi)/ei);return n<-450?Pt(er(n)+e,n):Pt(ei-(ei-e)*Math.cos(t),n<=xi?n:xi+(ei-e)*Math.sin(t),-t)}function ti(n,e){return e<=xi?[n-Bt(e).x,e]:[ei-Math.hypot(ei-n,e-xi),xi+ei*Math.atan2(e-xi,ei-n)]}var Vi=-165,Qs=232,Kt=Vi+Qs*1.568,kt=-463;function pt(n,e=0){let t=Math.max(0,(n-Vi)/Qs);return Pt(440-(Qs-e)*Math.cos(t),n<=Vi?n:Vi+(Qs-e)*Math.sin(t),-t)}function $t(n,e){return e<=Vi?[n-208,e]:[Qs-Math.hypot(440-n,e-Vi),Vi+Qs*Math.atan2(e-Vi,440-n)]}var zt=Bt(184,18),ni=Bt(404,5.4),qr=[[57,149,-407,-337,"centre",31],[32,152,-334,-261,"centre",28],[45,115,-238,-123,"art",27],[128,186,-248,-230,"space",16],[148,183,-161,-130,"garden",7]],Kh=[44,110,-439,-426],xs=[-404,-300];function Gn(n){return Math.round((n+415)/112)*112-415}function Jh(n,e){if(n<9.2||n>16.8||e<xs[0]||e>xs[1])return 0;let t=Math.min(e-xs[0],xs[1]-e);return Math.min(4.32,t/.38*.16)}var Go=[-447,-351,-255,-159];function Wo(n){let e=(n-kt-14)/16;if(!Number.isInteger(e)||e<0||n>Kt+3||Math.abs(n-39)<=13)return 0;let t=e%2===0||Math.abs(n-Gn(n))>6,i=n>-189&&Go.every(s=>Math.abs(n-s)>9);return+t+2*i}var $h=["\u5EE3\u6771\u9053","\u4E5D\u9F8D\u516C\u5712\u5F91","\u6F22\u53E3\u9053","\u5F4C\u6566\u9053"],_s=Go.map(n=>pt(n));function ys(n,e){for(let t=0;t<_s.length;t++){let[i,s]=_s[t].inverse(n,e);if(i>=8.22&&i<58&&Math.abs(s)<(i<15?6.7:6.27))return t}return-1}function tc(n,e,t,i){let s=e%2===0,r=["#e7a679","#c08254","#e8aa76","#c68655"][e];n.save(),n.scale(t/112,t/112),i&&(n.beginPath(),n.moveTo(15,1),n.lineTo(97,1),n.lineTo(101,46),n.lineTo(92,82),n.lineTo(70,108),n.lineTo(43,108),n.lineTo(20,82),n.lineTo(11,48),n.closePath(),n.clip()),P(n,r,0,0,112,112),He(n,"#6b2d2040",0,8,23,24,24,66,38,92,53,106,21,101,0,92),He(n,"#72311c55",112,0,90,22,88,67,68,96,52,108,80,108,112,94),He(n,"#ffa47878",51,40,58,40,64,67,58,71,49,69),He(n,"#964324",48,70,63,68,58,73,52,72),st(n,"#ffc38d",2,54,54,53,65);for(let a of[-1,1]){let l=56+a*(s?20:21),c=e<2?49:48;ut(n,"#be593d77",l,66,19,.64),He(n,"#713a2880",l-14,43,l,38,l+13,40,l+8,53,l-12,54),st(n,"#311a15",s?3.1:4.8,l-11*a,c-8,l+a*5,c-(e===3?13:11),l+a*13,c-8),He(n,"#f7d3a6",l-11,c,l-5,c-3,l+6,c-3,l+11,c,l+4,c+3,l-6,c+3),Xe(n,"#311817",l,c,s?4.8:3.8),Xe(n,"#fff5d2",l+1.4,c-1.35,1.31),st(n,"#28171a",2.5,l-12*a,c+1,l,c-3.3,l+a*10,c-2,l+a*14,c-4)}He(n,s?"#96302c":"#742d21",38,80,53,82,58,82,75,79,66,88,54,91,44,87),He(n,"#ffebc5",42,82,56,84,71,81,65,85,51,86),st(n,"#ad6546",1.6,50,94,62,94);let o=["#342022","#211920","#431e18","#19151b"][e];He(n,o,0,0,112,0,112,44,98,56,88,24,76,19,82,31,58,17,46,14,32,25,23,21,11,60,0,49),(e===2||e===3)&&He(n,o,12,5,94,4,35,31,41,24,15,40),Lt(n,10,mt(1992+e)),n.restore()}function jh(){me("cast",64,96,n=>{He(n,"#190f1df0",23,4,40,4,55,23,56,43,43,60,51,92,38,94,30,60,18,88,9,83,18,56,11,30),Xe(n,"#190f1de6",30,12,11)}),me("fringeMask",64,52,n=>{He(n,"#ffebcd",1,40,5,10,21,2,45,6,60,12,63,43,52,27,40,37,44,31,25,33,16,28,6,49),He(n,"#bc9578",1,40,5,10,21,2,14,23,6,49),He(n,"#8d7168",45,6,60,12,63,43,52,27,40,37,44,31,25,33)})}var lp="#ffedc0";function nc(n,e,t,i,s,r,o=lp,a=!1){n.save(),n.shadowBlur=r*.08,n.shadowColor="#f7ad63",n.fillStyle=o,n.font=(a?"700 ":"")+r+'px "Times New Roman", "Noto Serif CJK HK", serif',n.textAlign="center",n.textBaseline="middle",n.fillText(e,t,i,s),n.restore()}function Qh(n){let e=mt(2234);me("hc",1080,120,(i,s,r)=>{P(i,gt(i,r,"#55515a","#252635","#181e2a","#313134"),0,0,s,r);for(let o=0;o<12;o++)P(i,"#ffffff18",o*90,0,1,r);for(let o=0;o<3;o++)i.save(),i.translate(63,61),i.rotate(o*tt/3),i.strokeStyle=["#ff5d36","#ffaf26","#ed3543"][o],i.lineWidth=13,i.beginPath(),i.arc(0,-12,23,.08,Math.PI*1.73),i.stroke(),i.restore();nc(i,"HARBOUR CITY",476,65,675,88,"#fffcee",!0),Fe(i,"#fff9ea","\u6D77\u6E2F\u57CE",932,61,75,214);for(let o of[1,118])P(i,"#dbb981",0,o,s,2)}),me("campaign",768,320,(i,s,r)=>{P(i,gt(i,r,"#0d1126","#392639","#85352c","#e07836"),0,0,s,r),ut(i,"#ff9a47aa",s*.75,245,195),ut(i,"#da3c5d60",154,190,145);for(let o=0;o<75;o++){let a=[],l=o/74;for(let c=-1;c<=s;c+=3)a.push(c,246+(.64-l)*90+Math.sin(c*.008+1.8*l)*57+Math.cos(.013*c-1.3*l)*21);st(i,o%5===0?"#fff4aa99":"#ffad7748",o%4?1:2,...a)}for(let o=0;o<820;o++){let a=e()*s,l=e()*r,c=e()**5;ut(i,"#ffb72c85",a,l,2+11*c),Xe(i,"#fff2d8",a,l,.42+1.28*c)}nc(i,"Ocean Terminal",s/2,135,s*.9,85,"#fff3da"),nc(i,"H O N G   K O N G     \u2022     \u7DAD \u591A \u5229 \u4E9E \u6E2F",s/2,202,550,23)});for(let i=0;i<3;i++)me("salon"+i,900,300,(s,r,o)=>{if(n.shops)s.drawImage(n.shops,0,i*360+2,1080,356,0,0,r,o);else{P(s,gt(s,o,"#212239","#ffa76e","#a96d44"),0,0,r,o);for(let a=0;a<8;a++){let l=a*115;ut(s,"#fff7ce",l+57,70,88),P(s,"#3f3330",l,153,110,124),P(s,"#ffcf87",l,157,110,3)}}});jh();for(let i=0;i<4;i++)me("face"+i,112,112,(s,r)=>tc(s,i,r,!1));let t={hcDeck:"\u2191    \u6D77\u904B\u89C0\u666F\u53F0     OCEAN TERMINAL DECK",hcExit:"\u5929\u661F\u78BC\u982D    STAR FERRY PIER    \u2191",hcLC:"L A N E   C R A W F O R D",hcOT:"\u6D77\u904B\u5927\u5EC8    O C E A N   T E R M I N A L",hcSea:"\u6D77\u904B\u89C0\u666F\u53F0   OCEAN TERMINAL DECK"};for(let[i,s]of Object.entries(t))me(i,576,74,(r,o,a)=>{P(r,gt(r,a,"#393543","#262430","#151923"),0,0,o,a),r.shadowColor="#fdcf8e",r.shadowBlur=5,Fe(r,"#fff7e3",s,o/2,a/2,37,o*.92,"600"),P(r,"#dcaf72",0,a-2,o,2)});me("marble",384,384,(i,s,r)=>{P(i,gt(i,r,"#c7bcb7","#e3d6c8","#d5c6bd","#c7bcb7"),0,0,s,r);for(let o=0;o<150;o++){let a=e()*s,l=e()*r;ut(i,o%2?"#faf5ed2c":"#7c746d14",a,l,e()*65+10);for(let c=0;c<21;c++){let h=a+6+e()*5,f=l-5+e()*8;st(i,o%2?"#f8f8f633":"#725d4f19",.2+e()*1.4,a,l,h,f),a=h,l=f}}for(let o=0;o<4;o++)P(i,"#5b525054",o*96,0,1,r),P(i,"#5b525054",0,o*96,s,1);Lt(i,6,e)}),me("coffer",256,256,(i,s,r)=>{P(i,gt(i,r,"#ab9587","#e4c8af","#ab9587"),0,0,s,r);for(let o=0;o<4;o++)P(i,"#1c181b60",o*64,0,1,r),P(i,"#1c181b60",0,o*64,s,1);for(let o of[32,160])for(let a of[32,160])ut(i,"#ffce87",o,a,61),Xe(i,"#75625c",o,a,8),Xe(i,"#fffff0",o,a,6),ut(i,"#fff9deaa",o,a,21)}),me("inox",128,256,(i,s,r)=>{let o=i.createLinearGradient(0,0,s,0);["#34364b","#a69b97","#ffe9c9","#b5967f","#746869","#424158","#948989","#fff0db","#baa695","#534e55","#2e293c"].forEach((a,l)=>o.addColorStop(l/10,a)),P(i,o,0,0,s,r);for(let a=0;a<r;a++)P(i,a%2?"#ffffff10":"#1a142504",0,a,s,1);Lt(i,9,e)}),me("turf",256,256,(i,s,r)=>{P(i,"#345438",0,0,s,r);for(let o=0;o<14500;o++){let a=e()*s,l=e()*r;st(i,o%2?"#82934e77":"#1a3927aa",1,a,l,a+e()*3-1,l-3)}}),me("glazing",256,128,(i,s,r)=>{P(i,gt(i,r,"#c2efff1a","#c2eeff5f","#3a68839a"),0,0,s,r);for(let o of[0,24,152])He(i,"#dfffff42",o,0,o+17,0,o+70,r,o+53,r)}),me("riser",384,32,(i,s,r)=>{P(i,gt(i,r,"#201f2b","#75666a","#b49782","#6c5854"),0,0,s,r),P(i,"#fff6cf",0,3,s,3);for(let o=0;o<4;o++)P(i,"#4e4048",o*96,0,1,r);Lt(i,11,e)}),me("railLight",64,64,(i,s,r)=>P(i,gt(i,r,"#ffe6a3","#857265","#413441","#fdd78a"),0,0,s,r));for(let i of["roundMask","sleeveMask"])me(i,48,64,(s,r,o)=>{let a=s.createLinearGradient(0,0,r,0);a.addColorStop(0,"#635f77"),a.addColorStop(.6,"#fff3e6"),a.addColorStop(1,"#9f8997"),s.fillStyle=a,s.beginPath(),s.roundRect(0,0,r,o,i==="roundMask"?24:10),s.fill()});for(let i=0;i<4;i++)me("portrait"+i,112,112,(s,r)=>tc(s,i,r,!0));for(let[i,s]of[["skirtMask",[11,0,53,0,64,62,41,64,19,64,0,62]],["torsoMask",[22,0,42,0,59,6,64,13,57,45,59,63,34,64,5,63,7,45,0,13,5,6]]])me(i,64,64,r=>{let o=r.createLinearGradient(0,0,64,0);o.addColorStop(0,"#7a6663"),o.addColorStop(.21,"#ae9279"),o.addColorStop(.22,"#e7c9b4"),o.addColorStop(.58,"#f9e9ce"),o.addColorStop(.83,"#ddbcac"),o.addColorStop(.84,"#a58883"),o.addColorStop(1,"#816160"),He(r,o,...s),r.clip();for(let a=0;a<19;a++){let l=e()*64,c=16+e()*45;He(r,a%2?"#25122930":"#ffecd521",l,c,l+18,c-3,l+12,c+1)}})}var cp=[["2","\u8607\u5C4B"],["7","\u6A02\u5BCC"],["1","\u7AF9\u5712\u90A8"],["6","\u8354\u679D\u89D2"],["1A","\u4E2D\u79C0\u8302\u576A"],["5 \xB7 28","\u5BCC\u5C71  \xB7  \u6A02\u83EF"],["5  8  26","\u5C16\u6771\u7AD9"],["5","\u5BCC\u5C71"]],hp=["GUCCI","CARTIER","DIOR","LOEWE","CHANEL","PRADA"];function ef(){let n=mt(4949),e=(t,i,s="#241e25",r="#fff1c6",o=384,a=80)=>{me(t,o,a,l=>{s&&P(l,s,0,0,o,a),l.shadowColor=r,l.shadowBlur=6,Fe(l,r,i,o/2,a*.5,a*.68,o*.91)})};me("k11",768,130,(t,i,s)=>{P(t,gt(t,s,"#161320","#392831","#191720"),0,0,i,s);for(let r=0;r<i;r+=5)P(t,"#c194631a",r,0,1,s);for(let r of[3,s-4])P(t,"#f5ce8c",0,r,i,2);t.shadowColor="#ffb354",t.shadowBlur=13,t.fillStyle="#fff9db",t.textBaseline="middle",t.textAlign="center",t.font="bold 103px Georgia,serif",t.fillText("K11",139,69,198),t.font="86px Georgia,serif",t.fillText("M U S E A",492,69,465),P(t,"#ffda98",246,25,2,80)}),me("stone",384,384,(t,i,s)=>{for(let r=0;r<8;r++)for(let o=-1;o<4;o++){let a=o*96+r%2*48,l=r*48;P(t,["#a4806b","#998078","#a28a7f","#9d8579"][n()*4|0],a,l,96,48),P(t,"#776672",a,l,96,.95),P(t,"#7c6d73",a,l,1,48),P(t,"#e0d1c3",a,l+1,96,.8)}Lt(t,35,n)}),me("atrium",384,384,(t,i,s)=>{P(t,gt(t,s,"#432938","#a16443","#45283a"),0,0,i,s);for(let r=0;r<i;r+=96)for(let o=0;o<s;o+=96)He(t,"#6e453c",r,o,r+96,o,r+48,o+48),He(t,"#bb895b",r+96,o,r+96,o+96,r+48,o+48),He(t,"#50313a",r,o+96,r+96,o+96,r+48,o+48),st(t,"#dfaa73",2,r,o,r+96,o+96),ut(t,"#ffbb52a0",r+48,o+48,33),Xe(t,"#fffccb",r+48,o+48,5)}),me("vine",512,256,(t,i,s)=>{for(let r=0;r<300;r++){let o=n()*i,a=20+n()**3*187,l=3+n()*6;for(let c=0;c<a;c+=6)o+=n()*5-2.5,Xe(t,["#142f31","#233e31","#35523b","#58743e","#728343"][n()*5|0],o,c,l*n()+2)}}),me("curtain",512,256,(t,i,s)=>{P(t,gt(t,s,"#122132","#52607b","#b2807a","#614858","#313349"),0,0,i,s);for(let r=0;r<4;r++){let o=r*128;if(n()>.35){P(t,"#4f35396e",o+1,8,125,s-14);for(let a=0;a<8;a++)P(t,"#ffb07630",o+a*16,4,9,s-8);P(t,"#ffda96",o+6,22,114,5)}P(t,"#211d2f",o,0,6,s),P(t,"#f9b779",o+6,0,2,s),He(t,"#f6d7bb20",o+35,0,o+76,0,o+126,198,o+126,242)}for(let r of[0,210,251])P(t,"#221f30",0,r,512,5)}),me("boutique",512,256,(t,i,s)=>{P(t,gt(t,s,"#342031","#d1905b","#ffdb9c","#99674e"),0,0,i,s);for(let r=0;r<3;r++){let o=11+r*170;P(t,"#332333",o,19,148,203),P(t,"#59413e",o+5,28,138,193);for(let a=0;a<3;a++){let l=83+a*60;ut(t,"#ffce87bf",o+73,l-24,86,.63);for(let c=0;c<3;c++){let h=o+20+c*40;t.strokeStyle="#653127",t.lineWidth=3,t.beginPath(),t.arc(h+13,l-17,8,Math.PI,tt),t.stroke(),P(t,["#292436","#b44726","#f3bd70","#694344"][n()*4|0],h,l-18,27,19),P(t,"#f6ce78",h+12,l-10,4,4)}P(t,"#fff1bd",o+6,l,136,3)}P(t,"#241d2c",o-9,0,6,256),He(t,"#fff7d921",o,0,o+70,0,o+150,180,o+150,232)}P(t,"#1a1821",0,227,512,29)}),me("towerGlass",384,384,(t,i,s)=>{P(t,gt(t,s,"#272433","#353548","#211d2c"),0,0,i,s);for(let r=0;r<s;r+=48)for(let o=0;o<i;o+=64){P(t,"#141522",o,r,64,32),P(t,n()<.4?"#cf8756":"#454154",o+3,r+5,57,25);for(let a=0;a<5;a++)P(t,"#1b15279a",o+5+a*11,r+5,2,25);P(t,"#d7ab79",o,r+33,64,2),P(t,"#9a7363",o,r+35,64,7)}}),me("office",384,384,(t,i,s)=>{P(t,"#b8a8a4",0,0,i,s);for(let r=0;r<s;r+=64){for(let o=0;o<i;o+=48)P(t,"#19212b",o+2,r+6,46,41),P(t,n()>.59?"#ffc68a":"#425169",o+4,r+9,40,33),P(t,"#363240a0",o+4,r+9,40,n()*24),P(t,"#142536",o+23,r+9,2,34);P(t,"#6c676a",0,r+49,i,8),P(t,"#eee0ca",0,r+57,i,3)}}),me("watsons",512,96,(t,i,s)=>{P(t,"#009ca4",0,0,i,s),Fe(t,"white","watsons",146,44,68,248),Fe(t,"#fff","\u5C48\u81E3\u6C0F",388,46,56,190),He(t,"#fc633e",0,s,0,64,40,s),P(t,"#70fff0",0,s-5,512,5)}),me("mcd",512,96,t=>{P(t,gt(t,96,"#444347","#272530","#28252f"),0,0,512,96),P(t,"#d62229",0,76,512,19),P(t,"#ff5947",0,76,512,3),t.shadowBlur=8,t.shadowColor="#ffdcaa",Fe(t,"#fffdf6","McDonald's",289,40,54,381,"bold")}),me("arches",320,224,(t,i,s)=>{P(t,"#16131a",0,0,i,s);for(let r=0;r<s;r+=8)P(t,"#3d3941",0,r,i,2);ut(t,"#ef8d273f",158,125,116),t.shadowBlur=4,t.shadowColor="#ffa711";for(let[r,o]of[[18,"#c6780d"],[15,"#ffca1e"],[10,"#ffdc3f"]])t.strokeStyle=o,t.lineWidth=r,t.beginPath(),t.moveTo(85,187),t.bezierCurveTo(87,-16,157,-12,159,175),t.bezierCurveTo(163,-12,231,-16,235,187),t.stroke()}),me("beauty",320,96,(t,i,s)=>{P(t,gt(t,s,"#196e72","#418b88","#245758"),0,0,i,s),Fe(t,"#e9ffeb","@cosme",160,33,48,289,"500"),Fe(t,"#e5ffe9","S T O R E",160,76,31,202,"400")}),me("starBanner",128,448,(t,i,s)=>{P(t,gt(t,s,"#2b5c9a","#17326f","#2458bd","#0d2446"),0,0,i,s),t.strokeStyle="#ffefd0",t.lineWidth=2,t.beginPath(),t.arc(64,44,30,0,tt),t.stroke(),Fe(t,"#fff7c8","HKD",64,44,23,52);for(let[r,o]of["\u9999\u6E2F","\u6578\u5B57\u8CC7\u7522","\u4EA4\u6613\u6240","HKD.com"].entries())Fe(t,"#fffdf8",o,64,113+r*35,25,110);for(let r=0;r<7;r++)P(t,"#d4e5ff",14,259+7*r,87+Math.sin(r*3)*15,2);for(let r=0;r<7;r++){let o=93+Math.cos(r*2)*45,a=335+r*13;Xe(t,"#fbc068",o,a,29),Xe(t,"#986336",o,a,26),Xe(t,"#d5954f",o,a,22),Fe(t,"#ffde8d","$",o,a,28)}Lt(t,12,n)}),me("starWindow",384,384,(t,i,s)=>{P(t,"#cbb9a5",0,0,i,s);for(let r=0;r<3;r++)for(let o=0;o<2;o++){let a=o*192,l=r*128;P(t,"#87766d",a,l,192,6),P(t,"#302b31",a+3,l+7,186,92),P(t,gt(t,384,"#6f7789","#384555","#252432","#b39072"),a+7,l+13,177,79),o+r===1&&P(t,"#fbd4919e",a+7,l+13,177,79);for(let c=0;c<3;c++){let h=a+7+c*59;P(t,"#22243242",h,l+13,57,n()*58),P(t,"#252933",h,l+12,3,82),P(t,"#c4bcb1",h+3,l+12,1,82),P(t,"#fff4cb",h+6,l+18+Math.floor(6*n()),33,2)}if(P(t,"#353539",a+6,l+39,178,4),P(t,"#987f74",a+6,l+43,178,1),P(t,"#fae5bf",a,l+97,192,4),P(t,"#9f9086",a+59,l+102,1,26),r===0)for(let c=0;c<3;c++){let h=a+12+c*59;P(t,"#645856",h-1,l+72,45,32),P(t,"#e1d2c0",h,l+72,41,26),Xe(t,"#524849",h+13,l+85,11);for(let f=0;f<9;f++)P(t,"#aba294",h+1,l+74+f*2.5,36,1)}}Lt(t,19,n)}),me("pharmacy",448,224,(t,i,s)=>{P(t,gt(t,s,"#1e1a24","#5d4556","#3e3039"),0,0,i,s);for(let r=0;r<5;r++){let o=8+r*87;P(t,"#fff6cf",o,9,75,4),P(t,r%2?"#f8cacc":"#f5efd9",o,19,76,28),Fe(t,r%2?"#c93d6a":"#205d70",r%2?"\u7F8E\u808C":"\u5065\u5EB7",o+38,34,19,60);for(let a=0;a<5;a++){let l=74+a*28;for(let c=0;c<8;c++){let h=10+n()*13,f=o+9.6*c;P(t,["#56cfc8","#eee3ce","#f69191","#f8fef6","#82a8cc"][n()*5|0],f,l-h,8,h),P(t,"#422e474f",f,l-7,8,4)}P(t,"#f4d49f",o,l,75,3),P(t,"#ad183e",o+15,l,31,6)}P(t,"#232c33",o-6,0,5,s),He(t,"#d6fdff20",o,42,o+33,7,o+74,113,o+74,192)}P(t,"#483d40",0,s-22,i,22),Lt(t,13,n)}),me("rx",128,96,t=>{P(t,"#009ba5",0,0,128,96),P(t,"#fff",23,33,82,30),P(t,"#fff",49,8,30,80)}),e("entry","\u5165\u53E3   ENTRY","#1a2f2c","#fff",192,48),me("diner",512,192,t=>{P(t,gt(t,192,"#2a1e25","#e6ae6d","#894c30","#341f24"),0,0,512,192);for(let i=0;i<4;i++){let s=10+i*126;P(t,"#201724",s-5,10,124,80),P(t,i%2?"#f4ce77":"#b63122",s,15,114,70);for(let r of[0,1,2,3])P(t,"#fff2c3",s+6,25+r*9,34-n()*12,4);Xe(t,"#eda445",s+78,49,28);for(let[r,o]of["#f5ae4a","#7e3c1e","#f7b72f","#79301a","#90a940","#f09b30"].entries())P(t,o,s+48,42+r*6,59,6);P(t,"#f8dda0",s,111,126,7),P(t,"#492e2c",s,118,126,21);for(let r=0;r<3;r++)P(t,"#291f29",s+40*r,121,27,22),P(t,"#31272b",s+6+40*r,143,5,32);P(t,"#271d25",s-10,0,6,192),He(t,"#fff7d91d",s,0,s+49,0,s+115,188,s+76,188)}P(t,"#191924",0,174,512,18)}),me("seven",384,80,(t,i,s)=>{P(t,"white",0,0,i,s);for(let[r,o]of["#ff811b","#118253","#d83926"].entries())P(t,o,0,6+23*r,i,19);P(t,"#fff9ed",103,0,178,80),Fe(t,"#d93728","7",192,32,67),Fe(t,"#007b61","ELEVEN",192,56,25)}),e("arcade","\u2190  \u6D77\u6E2F\u57CE   HARBOUR CITY","#20232b","#fff5d5",448,96),e("star","\u661F \u5149 \u884C   S T A R   H O U S E","#26373f","#ffd99b",512),e("coffee","STARBUCKS   \u661F\u5DF4\u514B","#034d42","#fff1db"),e("cafe","\u5927\u5BB6\u6A02   Caf\xE9 de Coral","#ec7722","#fff8db"),e("mtr","\u5C16\u6771\u7AD9    EAST TSIM SHA TSUI","#1c3752","#fff",512),e("exit","\u68B3\u58EB\u5DF4\u5229\u9053    SALISBURY RD","#292028","#ffe6ae",448),e("harbour","\u661F\u5149\u5927\u9053    AVENUE OF STARS","#292028","#ffe6ae",448),e("art","\u9999\u6E2F\u85DD\u8853\u9928    HKMoA","#453438","#fae2d1"),e("centre","\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3    HKCC","#5d3d38","#ffe8ba");for(let[t,i]of hp.entries())me("brand"+t,256,64,s=>{P(s,"#2b2028",0,0,256,64),s.textAlign="center",s.fillStyle="#fff7d9",s.font="36px Georgia,serif",s.fillText(i.split("").join(" "),128,44,239)});me("kmb",128,128,t=>{Xe(t,"#e3dfca",64,64,63),Xe(t,"#d32026",64,64,59),Xe(t,"#fff7da",64,64,48),Fe(t,"#cf1925","\u4E5D\u5DF4",64,43,34,83),Fe(t,"#c21824","KMB",64,80,31,92)}),me("timetable",128,208,t=>{P(t,"#ffffe9",0,0,128,208),P(t,"#ce1918",0,0,128,22),Fe(t,"white","BUS STOP",64,11,15);for(let i=0;i<5;i++){P(t,"#19406e",4,26+i*36,120,9);for(let s=0;s<4;s++)P(t,"#58616a",7,39+i*36+s*5,97*n()+12,2)}});for(let[t,[i,s]]of cp.entries())me("routeK"+t,256,64,r=>{P(r,"#151518",0,0,256,64),Fe(r,"#ffbf4d",s,78,31,34,138),Fe(r,"#ffba32",i,201,31,46,94)}),me("stop"+t,160,92,r=>{P(r,"#f5f1df",0,0,160,92),Fe(r,"#17243c",i,80,26,45,151),P(r,"#ca2421",0,54,160,38),Fe(r,"#fff",s,80,71,24,154)})}var tt=Math.PI*2,rt=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function mt(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function tr(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d",{willReadFrequently:!0})}var vi=2560,_i=tr(4096,vi),Ms={},Xo=new Uint16Array(4096),ic=[];function me(...n){ic.push(n)}function fp(n,e,t,i){let s=2,r=1/0;for(let a=0;a+e+4<=Xo.length;){let l=-1,c=a+1;for(let h=a;h<a+e+4;h++)Xo[h]>=l&&(l=Xo[h],c=h+1);if(l+2<r&&(r=l+2,s=a+2),!l)break;a=c}if(r+t+2>_i.canvas.height)throw Error("Texture atlas full at "+n);let o=tr(e,t);i(o,e,t),_i.drawImage(o.canvas,s,r);for(let a=1;a<=2;a++)_i.drawImage(o.canvas,0,0,e,1,s,r-a,e,1),_i.drawImage(o.canvas,0,t-1,e,1,s,r+t-1+a,e,1),_i.drawImage(o.canvas,0,0,1,t,s-a,r,1,t),_i.drawImage(o.canvas,e-1,0,1,t,s+e-1+a,r,1,t);Ms[n]={x:s,y:r,w:e,h:t},Xo.fill(r+t+2,s-2,s+e+2)}function P(n,e,t,i,s,r){n.fillStyle=e,n.fillRect(t,i,s,r)}function st(n,e,t,...i){n.strokeStyle=e,n.lineWidth=t,n.beginPath();for(let s=0;s<i.length;s+=2)n.lineTo(i[s],i[s+1]);n.stroke()}function He(n,e,...t){n.fillStyle=e,n.beginPath();for(let i=0;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fill()}function Xe(n,e,t,i,s){n.fillStyle=e,n.beginPath(),n.arc(t,i,s,0,tt),n.fill()}function ut(n,e,t,i,s,r=1){n.save(),n.translate(t,i),n.scale(1,r);let o=n.createRadialGradient(0,0,0,0,0,s);o.addColorStop(0,e),o.addColorStop(1,e.slice(0,7)+"00"),P(n,o,-s,-s,2*s,2*s),n.restore()}function gt(n,e,...t){let i=n.createLinearGradient(0,0,0,e);return t.forEach((s,r)=>i.addColorStop(r/(t.length-1),s)),i}function Fe(n,e,t,i,s,r,o=1e3,a="900"){n.font=a+" "+r+'px "Noto Sans CJK HK","PingFang HK","Microsoft JhengHei",Arial,sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle=e,n.fillText(t,i,s,o)}function Lt(n,e,t){let i=n.canvas.width,s=n.canvas.height,r=n.getImageData(0,0,i,s);for(let o=0;o<r.data.length;o+=4){let a=(t()-.5)*e;for(let l=0;l<3;l++)r.data[o+l]+=a}n.putImageData(r,0,0)}var up=[["\u9F8D\u9CF3\u51B0\u5BA4","DRAGON CAF\xC9","#ff3732","#ffda73"],["\u6E2F\u7063\u9152\u5E97","HOTEL","#00e9e4","#aafff8"],["\u91D1\u57CE\u9152\u5BB6","KAM SHING","#ff317c","#fff19d"],["\u6DF1\u591C\u98DF\u5802","MIDNIGHT","#ff9636","#fffac1"],["\u661F\u5149\u6232\u9662","STAR CINEMA","#7561ff","#ffa1ed"],["\u6D77\u9BAE\u5927\u6392\u6A94","SEAFOOD","#13e18d","#e6ffbe"],["\u6C38\u6A02\u62BC","PAWN","#f72d30","#ffca39"],["\u96F2\u541E\u9EB5\u5BB6","NOODLES","#07befa","#f8fffe"]];function dp(){let n=mt(222);me("walk",512,512,(e,t,i)=>{P(e,"#242334",0,0,t,i);for(let s=0;s<16;s++)for(let r=-1;r<8;r++){let o=r*64+s%2*32,a=s*32;P(e,["#957b72","#846e69","#806765","#88726b","#93796f","#876c62"][n()*6|0],o+1,a+1,63,31),P(e,"#ceaba66a",o+1,a+1,62,1),P(e,"#17172970",o+1,a+31,63,1);for(let l=0;l<7;l++)P(e,"#15142650",o+n()*62,a+n()*32,1+n()*1.6,1)}for(let s=0;s<380;s++)ut(e,s%2?"#16193518":"#eae1fe0e",n()*512,n()*512,4+n()*28);Lt(e,41,n)}),me("road",512,512,(e,t,i)=>{P(e,"#433e41",0,0,t,i);for(let s=0;s<230;s++)P(e,"#17172d17",n()*t,0,1+n()*16,i);for(let s=0;s<5;s++){let r=n()*t,o=n()*i;for(let a=0;a<25;a++){let l=r+n()*10-3,c=o+n()*5;st(e,"#0d101e96",1,r,o,l,c),r=l,o=c}}Lt(e,28,n);for(let s=0;s<4e3;s++)P(e,"#b1b7ce40",n()*t,n()*i,1+n()*1.2,1)});for(let e=0;e<2;e++)me("wall"+e,512,512,(t,i,s)=>{P(t,e?"#282438":"#353248",0,0,i,s);for(let r=0;r<6;r++){let o=r*86;P(t,"#111628",0,o,i,5),P(t,"#6e5661",0,o+5,i,2);for(let a=0;a<5;a++){let l=5+a*103;P(t,"#15172a",l,o+11,89,57),P(t,"#805961",l-1,o+66,92,3);for(let c=0;c<4;c++){let h=l+3+c*21,f=o+14,d=n();P(t,d<.34?["#ffc576","#e89465","#aadeda","#ffe0aa"][n()*4|0]:["#111528","#222840","#434053"][n()*3|0],h,f,19,48),P(t,"#291b3288",h,f,19,n()*33),P(t,"#151529",h,f+16,19,2),n()<.3&&P(t,"#fff8c34e",h+3,f+17,6,31)}if(n()<.5){P(t,"#101124",l+27,o+52,32,23),P(t,"#78717c",l+26,o+51,32,19),Xe(t,"#25273b",l+37,o+61,8);for(let c=0;c<6;c++)P(t,"#282331",l+48,o+54+c*2,8,1)}P(t,"#10172b",l+93,o,4,86)}}Lt(t,10,n)});me("glass",512,256,(e,t,i)=>{P(e,gt(e,i,"#222139","#784155","#38273d","#191929"),0,0,t,i);for(let s=0;s<4;s++){let r=s*128;P(e,"#ffedde",r+8,15,104,5),ut(e,"#ffb76680",r+60,39,110),P(e,"#ffac635a",r+10,51,110,150);for(let o=0;o<4;o++){for(let a=0;a<12;a++){let l=6+n()*15;P(e,["#fcdf8b","#ff6f49","#c26563","#389898","#6a3950"][n()*5|0],r+10+a*9,91+o*31-l,7,l)}P(e,"#381e32",r+7,91+o*31,114,6),P(e,"#ffae5b",r+7,92+o*31,114,2)}P(e,"#141524",r,0,7,i),P(e,"#22213a",r,209,128,47),He(e,"#dfecff14",r+42,0,r+72,0,r+6,192,r+6,116)}P(e,"#141524",0,0,t,8),P(e,"#111329",0,43,t,6),Lt(e,14,n)})}function pp(){up.forEach(([n,e,t,i],s)=>{me("sign"+s,150,444,(r,o,a)=>{P(r,"#100e1e",0,0,o,a),ut(r,t+"60",75,205,102,2.6),r.strokeStyle=t,r.lineWidth=6,r.shadowBlur=13,r.shadowColor=t,r.beginPath(),r.roundRect(6,6,o-12,a-12,s%2?32:7),r.stroke(),r.lineWidth=2,r.strokeStyle=i,r.stroke();let l=n.length;for(let c=0;c<l;c++){let h=16+(c+.5)*(a-84)/l;Fe(r,t,n[c],75,h,Math.min(112,365/l),122),Fe(r,i,n[c],75,h,Math.min(108,351/l),120)}st(r,t,3,16,375,134,375),Fe(r,"#fffadc",e,75,400,26,118)}),me("shop"+s,448,100,(r,o,a)=>{P(r,"#171427",0,0,o,a),P(r,t+"48",2,2,o-4,a-4),r.shadowBlur=8,r.shadowColor=t;for(let l=0;l<2;l++)st(r,t,4,2,4+l*92,o-2,4+l*92);Fe(r,i,n.split("").join(" "),224,37,53,399),Fe(r,"#fff9e3",e.split("").join(" "),224,78,18,384)})}),me("clock",160,160,n=>{Xe(n,"#39202c",80,80,79),Xe(n,"#ffde99",80,80,73),Xe(n,"#fffbbf",80,80,66),n.translate(80,80);for(let e=0;e<12;e++)n.rotate(Math.PI/6),P(n,"#251526",-3,50,6,16);st(n,"#251526",7,-34,-19,0,0,34,-39)}),me("route",256,54,n=>{P(n,"#100e18",0,0,256,54),Fe(n,"#ffad28","\u5C16\u6C99\u5480\u78BC\u982D   6",128,26,37,237)}),me("taxi",128,48,n=>{P(n,"#fff9c9",0,0,128,48),Fe(n,"#eb2226","TAXI",64,25,44,116)}),me("cab",180,92,n=>{Fe(n,"#fffbeb","\u7684 \u58EB",90,26,42,156),Fe(n,"#fffbeb","TAXI",90,70,35)}),me("street",320,112,n=>{P(n,"#f0f1e4",0,0,320,112),P(n,"#152637",4,4,312,104),Fe(n,"#fff","Salisbury Road",160,30,32,300),Fe(n,"#fff","\u68B3 \u58EB \u5DF4 \u5229 \u9053",160,81,37,296)})}function tf(n={}){dp(),pp();let e=mt(785);me("pier",444,96,t=>{P(t,"#124438",0,0,444,96),t.strokeStyle="#e0db94",t.lineWidth=4,t.strokeRect(3,3,438,90),Fe(t,"#fffacd","\u5929 \u661F \u78BC \u982D",222,33,44,395),Fe(t,"#f6f4d5","S T A R   F E R R Y   P I E R",222,71,21,400)}),me("brick",256,256,t=>{P(t,"#633746",0,0,256,256);for(let i=0;i<32;i++)for(let s=-16+i%2*8;s<256;s+=16)P(t,["#a65339","#bc6449","#9c4f41","#b65a3c"][Math.floor(4*e())],s+1,i*8+1,15,7);Lt(t,19,e)}),me("lit",256,256,t=>{for(let i=0;i<256;i++)for(let s=0;s<2;s++){let r=(1-Math.abs(i-128)/128)**2;t.globalAlpha=(.1+.65*e())*r;let o=128+(e()-.5)*30,a=t.createLinearGradient(0,0,256,0);for(let[l,c]of[[0,"#ffffff00"],[.32,"#ffffff44"],[o/256,"#fffffffa"],[.68,"#ffffff44"],[1,"#ffffff00"]])a.addColorStop(l,c);P(t,a,0,i,256,1)}}),me("halo",128,128,t=>{for(let[i,s]of[[64,"35"],[40,"45"],[24,"64"],[12,"bf"],[7,"ff"]])ut(t,"#ffffff"+s,64,64,i)}),me("shade",64,64,t=>ut(t,"#100b24fa",32,32,32)),me("dot",64,64,t=>Xe(t,"#fff",32,32,31)),me("white",4,4,t=>P(t,"#fff",0,0,4,4)),me("tree",384,384,t=>{for(let i=0;i<72;i++){let s=tt*e(),r=Math.sqrt(e()),o=192+Math.cos(s)*130*r,a=183+Math.sin(s)*109*r;st(t,"#241929",7,192,384,188,280,o,a)}for(let i=0;i<130;i++){let s=tt*e(),r=Math.sqrt(e()),o=192+Math.cos(s)*137*r,a=173+Math.sin(s)*115*r,l=a<134?["#929434","#838231","#b5ac47","#657135"]:["#35381e","#49512b","#314225","#4e602a"];for(let c=0;c<145;c++){let h=e()*tt,f=Math.sqrt(e())*46,d=o+Math.sin(h)*f,u=a+Math.cos(h)*f;t.fillStyle=l[e()*4|0],t.beginPath(),t.ellipse(d,u,3+e()*6,2+e()*3,h,0,tt),t.fill()}}}),me("sail",256,320,t=>{for(let i=0;i<8;i++){let s=29+i*35,r=38-Math.sin(i*.44)*29+i*4,o=85+Math.sin(i*.34)*101,a=38-Math.sin((i+1)*.44)*29+(i+1)*4,l=85+Math.sin((i+1)*.34)*101;He(t,i%2?"#ff4221":"#ec291b",r,s,r+o,s-21,a+l,s+15,a,s+35),st(t,"#421724",4,r,s,r+o,s-21),st(t,"#ff9a4c",2,r+6,s+4,r+o-5,s-16);for(let c=0;c<6;c++)st(t,"#aa1e25",1,r+o*c/6,s-21*c/6,a+l*c/6,s+35-21*c/6)}});for(let t=0;t<2;t++)me("man"+t,96,96,i=>{let s=t?"#34ff95":"#ff332d";Xe(i,s,48,48,46),Xe(i,"#081422",48,48,42),Xe(i,s,50,21,8),st(i,s,13,49,31,46,54),st(i,s,8,...t?[25,71,45,50,65,75]:[41,74,44,52,52,52,55,74]),st(i,s,6,...t?[25,52,35,36,49,34,61,46,73,43]:[34,54,34,34,60,34,60,54])});ef(),nf(),Qh(n),mp(),ic.sort((t,i)=>i[2]-t[2]).forEach(t=>fp(...t)),ic.length=0}function mp(){let n={west:"\u9418\u6A13   Clock Tower   \u2191",west2:"\u5929\u661F\u78BC\u982D   Star Ferry   \u2191",east:"\u661F\u5149\u5927\u9053   Avenue of Stars   \u2191",east2:"\u674E\u5C0F\u9F8D\u9285\u50CF   Bruce Lee Statue   \u2191",space:"\u9999\u6E2F\u592A\u7A7A\u9928   SPACE MUSEUM",garden:"\u68B3\u58EB\u5DF4\u5229\u82B1\u5712   SALISBURY GARDEN",avenue:"\u661F \u5149 \u5927 \u9053    AVENUE OF STARS",plaque:"\u674E \u5C0F \u9F8D    BRUCE LEE",publicPier:"\u4E5D \u9F8D \u516C \u773E \u78BC \u982D   KOWLOON PUBLIC PIER",road1:"\u5EE3\u6771\u9053    Canton Road",road2:"\u6F22\u53E3\u9053    Hankow Road",road3:"\u5F4C\u6566\u9053    Nathan Road",road4:"\u4E5D\u9F8D\u516C\u5712\u5F91    Kowloon Park Drive",hotel:"THE   PENINSULA",ymca:"Y M C A",heritage:"1 8 8 1    H E R I T A G E",hotel2:"S H E R A T O N",rose:"ROSEWOOD",taxiplate:"HK  3726",bikeplate:"KT  912",pier2:"\u4E2D\u74B0   CENTRAL     \u2022     \u7063\u4ED4   WAN CHAI",busword:"\u5DF4 \u58EB \u7AD9    BUS STOP",stopline:"\u6162 \u99DB    SLOW",turn:"\u8FF4 \u65CB \u8655    TURN",aos:"\u661F \u5149 \u5927 \u9053",jump:"\u8DF3"};for(let[t,i]of Object.entries(n))me(t,384,64,(s,r,o)=>{t.includes("plate")?(P(s,"#ffc735",0,0,r,o),Fe(s,"#1d1920",i,r/2,o/2,58,r-25)):(P(s,t.startsWith("road")?"#22364b":"#211f27",0,0,r,o),Fe(s,"#ffe6b7",i,r/2,o/2,41,r-18))});let e={0:"VACHERON CONSTANTIN   \xB7   OT288",46:"FANATICS   \xB7   OT247",47:"HAGL\xD6FS   \xB7   OT248"};for(let t=0;t<68;t++)me("ot"+t,246,42,(i,s,r)=>{P(i,"#292327",0,0,s,r);let o=e[t];Fe(i,o?"#fff3cc":"#d2b890",o||"O C E A N    T E R M I N A L",s/2,r/2,o?24:16,s-6)});me("print",80,136,(t,i,s)=>{P(t,gt(t,s,"#b48047","#ffe5a2","#6c4827"),0,0,i,s),Xe(t,"#6a361a",40,65,20);for(let r=0;r<5;r++)t.fillStyle="#5a3418",t.beginPath(),t.ellipse(17+10*r,41+Math.abs(r-2)*5,4,18-Math.abs(r-2)*3,(r-2)*.17,0,tt),t.fill();Fe(t,"#53391c","\u2605   HK   \u2605",40,108,14,76)}),me("wet",256,128,(t,i,s)=>{t.translate(128,64),t.scale(1,.43),t.beginPath();for(let r=0;r<90;r++){let o=r*tt/90,a=104+7*Math.sin(7*o)+10*Math.sin(o*5)+4*Math.cos(13*o);t.lineTo(a*Math.cos(o),a*Math.sin(o))}t.fillStyle="#7885a3",t.fill(),t.lineWidth=3,t.strokeStyle="#cde1ff",t.stroke()}),me("palm",384,256,t=>{for(let i=0;i<24;i++){let s=tt*i/24,r=Math.sin(s),o=Math.cos(s),a=156*r,l=72*o-5,c=h=>[192+a*h,132+l*h-57*Math.sin(h*3.14)];for(let h=0;h<35;h++){let f=h/35,[d,u]=c(f),[g,x]=c(f+.07),m=12+14*Math.sin(f*3.14);He(t,["#213839","#285449","#3f6645","#3a5740"][i%4],d,u,g,x,d+r*m,u+m)}st(t,"#88905c",1.1,...Array.from({length:21},(h,f)=>c(f/20)).flat())}})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bf=0,Dc=1,wf=2;var Uc=1,Tf=2,ai=3,Ei=0,fn=1,gn=2,Ii=0,Cs=1,Nc=2,Fc=3,Oc=4,Ef=5,Ji=100,Af=101,Cf=102,Rf=103,If=104,Pf=200,Lf=201,Df=202,Uf=203,ua=204,da=205,Nf=206,Ff=207,Of=208,Bf=209,kf=210,zf=211,Vf=212,Hf=213,Gf=214,Oa=0,Ba=1,ka=2,Rs=3,za=4,Va=5,Ha=6,Ga=7,Bc=0,Wf=1,Xf=2,Pi=0,qf=1,Yf=2,Zf=3,Kf=4,Jf=5,$f=6,jf=7;var kc=300,Fs=301,Os=302,Wa=303,Xa=304,xo=306,Is=1e3,Ki=1001,pa=1002,mn=1003,Qf=1004;var _o=1005;var En=1006,qa=1007;var ts=1008;var li=1009,zc=1010,Vc=1011,Mr=1012,Ya=1013,ns=1014,Zn=1015,Sr=1016,Za=1017,Ka=1018,br=1020,Hc=35902,Gc=35899,Wc=1021,Xc=1022,kn=1023,gr=1026,wr=1027,Ja=1028,$a=1029,qc=1030,ja=1031;var Qa=1033,vo=33776,yo=33777,Mo=33778,So=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,ll=37809,cl=37810,hl=37811,fl=37812,ul=37813,dl=37814,pl=37815,ml=37816,gl=37817,xl=37818,_l=37819,vl=37820,yl=37821,Ml=36492,Sl=36494,bl=36495,wl=36283,Tl=36284,El=36285,Al=36286;var eo=2300,ma=2301,fa=2302,Ac=2400,Cc=2401,Rc=2402;var eu=3200,tu=3201;var nu=0,iu=1,Li="",wn="srgb",Ps="srgb-linear",to="linear",xt="srgb";var Es=7680;var Ic=519,su=512,ru=513,ou=514,Yc=515,au=516,lu=517,cu=518,hu=519,Pc=35044,Tr=35048;var Zc="300 es",Yn=2e3,no=2001;var Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,ga=180/Math.PI;function bo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function gp(n,e){return(n%e+e)%e}function rc(n,e,t){return(1-t)*n+t*e}function Yr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ht=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==d||c!==u||h!==g){let m=1-a,p=l*d+c*u+h*g+f*x,w=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),S=Math.atan2(A,p*w);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let T=a*w;if(l=l*m+d*T,c=c*m+u*T,h=h*m+g*T,f=f*m+x*T,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-a*u,e[t+2]=c*g+h*u+a*d-l*f,e[t+3]=h*g-a*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new G,sf=new Ci,Ke=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],m=s[3],p=s[6],w=s[1],y=s[4],T=s[7],A=s[2],S=s[5],I=s[8];return r[0]=o*x+a*w+l*A,r[3]=o*m+a*y+l*S,r[6]=o*p+a*T+l*I,r[1]=c*x+h*w+f*A,r[4]=c*m+h*y+f*S,r[7]=c*p+h*T+f*I,r[2]=d*x+u*w+g*A,r[5]=d*m+u*y+g*S,r[8]=d*p+u*T+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=t*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Ke;function Kc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fu(){let n=io("canvas");return n.style.display="block",n}var rf={};function xr(n){n in rf||(rf[n]=!0,console.warn(n))}function uu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var of=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:e,whitePoint:i,transfer:to,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}var lt=xp();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=io("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_p=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,cc=new G,hn=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ki,s=Ki,r=En,o=ts,a=kn,l=li,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=bo(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Is:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Is:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=kc;hn.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,T=(u+1)/2,A=(p+1)/2,S=(h+d)/4,I=(f+x)/4,C=(g+m)/4;return y>T&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=I/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=I/r,s=C/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new hn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends _a{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},so=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Yo.subVectors(this.max,Zr),ir.subVectors(e.a,Zr),sr.subVectors(e.b,Zr),rr.subVectors(e.c,Zr),Hi.subVectors(sr,ir),Gi.subVectors(rr,sr),Ss.subVectors(ir,rr);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-Ss.z,Ss.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,Ss.z,0,-Ss.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-Ss.y,Ss.x,0];return!hc(t,ir,sr,rr,Yo)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,ir,sr,rr,Yo))?!1:(Zo.crossVectors(Hi,Gi),t=[Zo.x,Zo.y,Zo.z],hc(t,ir,sr,rr,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new G,new G,new G,new G,new G,new G,new G,new G],Wn=new G,qo=new si,ir=new G,sr=new G,rr=new G,Hi=new G,Gi=new G,Ss=new G,Zr=new G,Yo=new G,Zo=new G,bs=new G;function hc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yp=new si,Kr=new G,fc=new G,$i=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(fc)),this.expandByPoint(Kr.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new G,uc=new G,Ko=new G,Wi=new G,dc=new G,Jo=new G,pc=new G,ya=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uc.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(uc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ko),a=Wi.dot(this.direction),l=-Wi.dot(Ko),c=Wi.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uc).addScaledVector(Ko,d),u}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){dc.subVectors(t,e),Jo.subVectors(i,e),pc.crossVectors(dc,Jo);let o=this.direction.dot(pc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,e);let l=a*this.direction.dot(Jo.crossVectors(Wi,Jo));if(l<0)return null;let c=a*this.direction.dot(dc.cross(Wi));if(c<0||l+c>o)return null;let h=-a*Wi.dot(pc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class n{constructor(e,t,i,s,r,o,a,l,c,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,d,u,g,x,m)}set(e,t,i,s,r,o,a,l,c,h,f,d,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+u*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,x=c*f;t[0]=d+x*a,t[4]=g*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=u*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,u=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*f,t[8]=g*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,u=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,Sp)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Xi.crossVectors(i,Sn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Xi.crossVectors(i,Sn)),Xi.normalize(),$o.crossVectors(Sn,Xi),s[0]=Xi.x,s[4]=$o.x,s[8]=Sn.x,s[1]=Xi.y,s[5]=$o.y,s[9]=Sn.y,s[2]=Xi.z,s[6]=$o.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],w=i[3],y=i[7],T=i[11],A=i[15],S=s[0],I=s[4],C=s[8],M=s[12],v=s[1],R=s[5],D=s[9],U=s[13],O=s[2],W=s[6],H=s[10],Q=s[14],V=s[3],te=s[7],pe=s[11],ae=s[15];return r[0]=o*S+a*v+l*O+c*V,r[4]=o*I+a*R+l*W+c*te,r[8]=o*C+a*D+l*H+c*pe,r[12]=o*M+a*U+l*Q+c*ae,r[1]=h*S+f*v+d*O+u*V,r[5]=h*I+f*R+d*W+u*te,r[9]=h*C+f*D+d*H+u*pe,r[13]=h*M+f*U+d*Q+u*ae,r[2]=g*S+x*v+m*O+p*V,r[6]=g*I+x*R+m*W+p*te,r[10]=g*C+x*D+m*H+p*pe,r[14]=g*M+x*U+m*Q+p*ae,r[3]=w*S+y*v+T*O+A*V,r[7]=w*I+y*R+T*W+A*te,r[11]=w*C+y*D+T*H+A*pe,r[15]=w*M+y*U+T*Q+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*f-s*c*f-r*a*d+i*c*d+s*a*u-i*l*u)+x*(+t*l*u-t*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+m*(+t*c*f-t*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-t*l*f+t*a*d+s*o*f-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=f*m*c-x*d*c+x*l*u-a*m*u-f*l*p+a*d*p,y=g*d*c-h*m*c-g*l*u+o*m*u+h*l*p-o*d*p,T=h*x*c-g*f*c+g*a*u-o*x*u-h*a*p+o*f*p,A=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,S=t*w+i*y+s*T+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/S;return e[0]=w*I,e[1]=(x*d*r-f*m*r-x*s*u+i*m*u+f*s*p-i*d*p)*I,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*I,e[3]=(f*l*r-a*d*r-f*s*c+i*d*c+a*s*u-i*l*u)*I,e[4]=y*I,e[5]=(h*m*r-g*d*r+g*s*u-t*m*u-h*s*p+t*d*p)*I,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*I,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*u+t*l*u)*I,e[8]=T*I,e[9]=(g*f*r-h*x*r-g*i*u+t*x*u+h*i*p-t*f*p)*I,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*p+t*a*p)*I,e[11]=(h*a*r-o*f*r-h*i*c+t*f*c+o*i*u-t*a*u)*I,e[12]=A*I,e[13]=(h*x*s-g*f*s+g*i*d-t*x*d-h*i*m+t*f*m)*I,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*I,e[15]=(o*f*s-h*a*s+h*i*l-t*f*l-o*i*d+t*a*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,x=o*h,m=o*f,p=a*f,w=l*c,y=l*h,T=l*f,A=i.x,S=i.y,I=i.z;return s[0]=(1-(x+p))*A,s[1]=(u+T)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(u-T)*S,s[5]=(1-(d+p))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(g+y)*I,s[9]=(m-w)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Xn.copy(this);let c=1/r,h=1/o,f=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,t.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===no)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),u=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Yn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===no)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},or=new G,Xn=new Mt,Mp=new G(0,0,0),Sp=new G(1,1,1),Xi=new G,$o=new G,Sn=new G,lf=new Mt,cf=new Ci,ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cf.setFromEuler(this),this.setFromQuaternion(cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bp=0,hf=new G,ar=new Ci,Si=new Mt,jo=new G,Jr=new G,wp=new G,Tp=new Ci,ff=new G(1,0,0),uf=new G(0,1,0),df=new G(0,0,1),pf={type:"added"},Ep={type:"removed"},lr={type:"childadded",child:null},mc={type:"childremoved",child:null},Bn=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new ri,i=new Ci,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ke}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return hf.copy(e).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jo.copy(e):jo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Jr,jo,this.up):Si.lookAt(jo,Jr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Si),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Bn.DEFAULT_UP=new G(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new G,bi=new G,gc=new G,wi=new G,cr=new G,hr=new G,mf=new G,xc=new G,_c=new G,vc=new G,yc=new St,Mc=new St,Sc=new St,Zi=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qn.subVectors(s,t),bi.subVectors(i,t),gc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(bi),l=qn.dot(gc),c=bi.dot(bi),h=bi.dot(gc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return yc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,i),Sc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(Mc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(e,t,i,s){return qn.subVectors(i,t),bi.subVectors(e,t),qn.cross(bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),qn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,i),hr.subVectors(r,i),xc.subVectors(e,i);let l=cr.dot(xc),c=hr.dot(xc);if(l<=0&&c<=0)return t.copy(i);_c.subVectors(e,s);let h=cr.dot(_c),f=hr.dot(_c);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(cr,o);vc.subVectors(e,r);let u=cr.dot(vc),g=hr.dot(vc);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(hr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return mf.subVectors(r,s),a=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(mf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(cr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function bc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var dt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=gp(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=wn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=du[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return lt.workingToColorSpace(Qt.copy(this),e),Math.round(at(Qt.r*255,0,255))*65536+Math.round(at(Qt.g*255,0,255))*256+Math.round(at(Qt.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=wn){lt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Qo);let i=rc(qi.h,Qo.h,t),s=rc(qi.s,Qo.s,t),r=rc(qi.l,Qo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new dt;dt.NAMES=du;var Ap=0,Ls=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=Cs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==da&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oo=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new G,ea=new ht,Cp=0,pn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var ao=class extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var lo=class extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Tn=class extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Rp=0,Fn=new Mt,wc=new Bn,fr=new G,bn=new si,$r=new si,Yt=new G,oi=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kc(e)?lo:ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(bn.min,$r.min),bn.expandByPoint(Yt),Yt.addVectors(bn.max,$r.max),bn.expandByPoint(Yt)):(bn.expandByPoint($r.min),bn.expandByPoint($r.max))}bn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(e,c),Yt.add(fr)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new G,l[C]=new G;let c=new G,h=new G,f=new G,d=new ht,u=new ht,g=new ht,x=new G,m=new G;function p(C,M,v){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,v),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),f.sub(c),u.sub(d),g.sub(d);let R=1/(u.x*g.y-g.x*u.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(R),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(R),a[C].add(x),a[M].add(x),a[v].add(x),l[C].add(m),l[M].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,M=w.length;C<M;++C){let v=w[C],R=v.start,D=v.count;for(let U=R,O=R+D;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new G,T=new G,A=new G,S=new G;function I(C){A.fromBufferAttribute(s,C),S.copy(A);let M=a[C];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),T.crossVectors(S,M);let R=T.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,M=w.length;C<M;++C){let v=w[C],R=v.start,D=v.count;for(let U=R,O=R+D;U<O;U+=3)I(e.getX(U+0)),I(e.getX(U+1)),I(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new pn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gf=new Mt,ws=new ya,ta=new $i,xf=new G,na=new G,ia=new G,sa=new G,Tc=new G,ra=new G,_f=new G,oa=new G,tn=class extends Bn{constructor(e=new oi,t=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Tc.fromBufferAttribute(f,e),o?ra.addScaledVector(Tc,h):ra.addScaledVector(Tc.sub(t),h))}t.add(ra)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(ta.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ta,xf)===null||ws.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(gf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(gf),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let T=w,A=y;T<A;T+=3){let S=a.getX(T),I=a.getX(T+1),C=a.getX(T+2);s=aa(this,p,e,i,c,h,f,S,I,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let w=a.getX(m),y=a.getX(m+1),T=a.getX(m+2);s=aa(this,o,e,i,c,h,f,w,y,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let T=w,A=y;T<A;T+=3){let S=T,I=T+1,C=T+2;s=aa(this,p,e,i,c,h,f,S,I,C),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let w=m,y=m+1,T=m+2;s=aa(this,o,e,i,c,h,f,w,y,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ip(n,e,t,i,s,r,o,a){let l;if(e.side===fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;oa.copy(a),oa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:n}}function aa(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,na),n.getVertexPosition(l,ia),n.getVertexPosition(c,sa);let h=Ip(n,e,t,i,na,ia,sa,_f);if(h){let f=new G;Zi.getBarycoord(_f,na,ia,sa,f),s&&(h.uv=Zi.getInterpolatedAttribute(s,a,l,c,f,new ht)),r&&(h.uv1=Zi.getInterpolatedAttribute(r,a,l,c,f,new ht)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Zi.getNormal(na,ia,sa,d.normal),h.face=d,h.barycoord=f}return h}var vr=class n extends oi{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Tn(c,3)),this.setAttribute("normal",new Tn(h,3)),this.setAttribute("uv",new Tn(f,2));function g(x,m,p,w,y,T,A,S,I,C,M){let v=T/I,R=A/C,D=T/2,U=A/2,O=S/2,W=I+1,H=C+1,Q=0,V=0,te=new G;for(let pe=0;pe<H;pe++){let ae=pe*R-U;for(let fe=0;fe<W;fe++){let nt=fe*v-D;te[x]=nt*w,te[m]=ae*y,te[p]=O,c.push(te.x,te.y,te.z),te[x]=0,te[m]=0,te[p]=S>0?1:-1,h.push(te.x,te.y,te.z),f.push(fe/I),f.push(1-pe/C),Q+=1}}for(let pe=0;pe<C;pe++)for(let ae=0;ae<I;ae++){let fe=d+ae+W*pe,nt=d+ae+W*(pe+1),Ze=d+(ae+1)+W*(pe+1),qe=d+(ae+1)+W*pe;l.push(fe,nt,qe),l.push(nt,Ze,qe),V+=6}a.addGroup(u,V,M),u+=V,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function Pp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Jc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var pu={clone:Bs,merge:sn},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},co=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new G,vf=new ht,yf=new ht,en=class extends co{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,vf,yf),t.subVectors(yf,vf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ur=-90,dr=1,Ma=class extends Bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ur,dr,e,t);s.layers=this.layers,this.add(s);let r=new en(ur,dr,e,t);r.layers=this.layers,this.add(r);let o=new en(ur,dr,e,t);o.layers=this.layers,this.add(o);let a=new en(ur,dr,e,t);a.layers=this.layers,this.add(a);let l=new en(ur,dr,e,t);l.layers=this.layers,this.add(l);let c=new en(ur,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ho=class extends hn{constructor(e=[],t=Fs,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sa=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vr(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Ii});r.uniforms.tEquirect.value=t;let o=new tn(s,r),a=t.minFilter;return t.minFilter===ts&&(t.minFilter=En),new Ma(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},As=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new As,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new As,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new As,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new As;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var fo=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ba=class extends hn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=mn,h=mn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends pn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new Mt,Mf=new Mt,la=[],Sf=new si,Np=new Mt,jr=new tn,Qr=new $i,Ds=class extends tn{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),Sf.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),Qr.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Mf.multiplyMatrices(i,pr),jr.matrixWorld=Mf,jr.raycast(e,la);for(let o=0,a=la.length;o<a;o++){let l=la[o];l.instanceId=r,l.object=this,t.push(l)}la.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(s*this.count),s,this.count,Ja,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ec=new G,Fp=new G,Op=new Ke,ii=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ec.subVectors(i,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ec),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Op.getNormalMatrix(e),s=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new $i,Bp=new ht(.5,.5),ca=new G,uo=class{constructor(e=new ii,t=new ii,i=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],w=r[12],y=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-o,u-h,p-g,A-w).normalize(),s[1].setComponents(c+o,u+h,p+g,A+w).normalize(),s[2].setComponents(c+a,u+f,p+x,A+y).normalize(),s[3].setComponents(c-a,u-f,p-x,A-y).normalize(),i)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,u-d,p-m,A-T).normalize();else if(s[4].setComponents(c-l,u-d,p-m,A-T).normalize(),t===Yn)s[5].setComponents(c+l,u+d,p+m,A+T).normalize();else if(t===no)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=Bp.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Us=class extends hn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends hn{constructor(e,t,i=ns,s,r,o,a=mn,l=mn,c,h=gr,f=1){if(h!==gr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ji=class n extends oi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*d-o;for(let y=0;y<c;y++){let T=y*f-r;g.push(T,-w,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let y=w+c*p,T=w+c*(p+1),A=w+1+c*(p+1),S=w+1+c*p;u.push(y,T,S),u.push(T,A,S)}this.setIndex(u),this.setAttribute("position",new Tn(g,3)),this.setAttribute("normal",new Tn(x,3)),this.setAttribute("uv",new Tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var wa=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ta=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ha(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:r=e,a=2*t-i;break;case Rc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:o=e,l=2*i-t;break;case Rc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-u)*m+(1.5+u)*x+.5*g,T=u*m-u*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+w*o[c+A]+y*o[l+A]+T*o[f+A];return r}},Aa=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Ca=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&kp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[u+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=ma;var Qi=class extends An{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=eo;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};Ra.prototype.ValueTypeName="color";var Ia=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ci.slerpFlat(r,0,o,c-a,o,c,l);return r}},go=class extends An{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends An{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=eo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends An{constructor(e,t,i,s){super(e,t,i,s)}};La.prototype.ValueTypeName="vector";var Da=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mu=new Da,Ua=class{constructor(e){this.manager=e!==void 0?e:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=class extends co{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fa=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $c="\\[\\]\\.:\\/",zp=new RegExp("["+$c+"]","g"),jc="[^"+$c+"]",Vp="[^"+$c.replace("\\.","")+"]",Hp=/((?:WC+[\/:])*)/.source.replace("WC",jc),Gp=/(WCOD+)?/.source.replace("WCOD",Vp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),qp=new RegExp("^"+Hp+Gp+Wp+Xp+"$"),Yp=["material","materials","bones","map"],Lc=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(e){let t=qp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Lc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I2=new Float32Array(1);function Qc(n,e,t,i){let s=Zp(i);switch(t){case Wc:return n*e;case Ja:return n*e/s.components*s.byteLength;case $a:return n*e/s.components*s.byteLength;case qc:return n*e*2/s.components*s.byteLength;case ja:return n*e*2/s.components*s.byteLength;case Xc:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case Qa:return n*e*4/s.components*s.byteLength;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(n,16)*Math.max(e,8)/4;case el:case nl:return Math.max(n,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Sl:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zp(n){switch(n){case li:case zc:return{byteLength:1,components:1};case Mr:case Vc:case Sr:return{byteLength:2,components:1};case Za:case Ka:return{byteLength:2,components:4};case ns:case Ya:case Zn:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ku(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jp(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,K0=`struct PhysicalMaterial {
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
}`,J0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,y1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,b1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:$p,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:e0,alphatest_fragment:t0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:o0,begin_vertex:a0,beginnormal_vertex:l0,bsdfs:c0,iridescence_fragment:h0,bumpmap_pars_fragment:f0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:d0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:x0,color_pars_vertex:_0,color_vertex:v0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:S0,displacementmap_pars_vertex:b0,displacementmap_vertex:w0,emissivemap_fragment:T0,emissivemap_pars_fragment:E0,colorspace_fragment:A0,colorspace_pars_fragment:C0,envmap_fragment:R0,envmap_common_pars_fragment:I0,envmap_pars_fragment:P0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:N0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:k0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:K0,lights_fragment_begin:J0,lights_fragment_maps:$0,lights_fragment_end:j0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:om,metalnessmap_fragment:am,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:fm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:xm,normal_vertex:_m,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:bm,opaque_fragment:wm,packing:Tm,premultiplied_alpha_fragment:Em,project_vertex:Am,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Um,shadowmask_pars_fragment:Nm,skinbase_vertex:Fm,skinning_pars_vertex:Om,skinning_vertex:Bm,skinnormal_vertex:km,specularmap_fragment:zm,specularmap_pars_fragment:Vm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Gm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:Km,background_vert:Jm,background_frag:$m,backgroundCube_vert:jm,backgroundCube_frag:Qm,cube_vert:e1,cube_frag:t1,depth_vert:n1,depth_frag:i1,distanceRGBA_vert:s1,distanceRGBA_frag:r1,equirect_vert:o1,equirect_frag:a1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:h1,meshbasic_frag:f1,meshlambert_vert:u1,meshlambert_frag:d1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:x1,meshphong_vert:_1,meshphong_frag:v1,meshphysical_vert:y1,meshphysical_frag:M1,meshtoon_vert:S1,meshtoon_frag:b1,points_vert:w1,points_frag:T1,shadow_vert:E1,shadow_frag:A1,sprite_vert:C1,sprite_frag:R1},ve={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ci={basic:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new dt(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:sn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:sn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new dt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:sn([ve.points,ve.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:sn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:sn([ve.common,ve.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:sn([ve.sprite,ve.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:sn([ve.common,ve.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:sn([ve.lights,ve.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ci.physical={uniforms:sn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Cl={r:0,b:0,g:0},ks=new ri,I1=new Mt;function P1(n,e,t,i,s,r,o){let a=new dt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(y){let T=y.isScene===!0?y.background:null;return T&&T.isTexture&&(T=(y.backgroundBlurriness>0?t:e).get(T)),T}function x(y){let T=!1,A=g(y);A===null?p(a,l):A&&A.isColor&&(p(A,1),T=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,T){let A=g(T);A&&(A.isCubeTexture||A.mapping===xo)?(h===void 0&&(h=new tn(new vr(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Bs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ks.copy(T.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(ks)),h.material.toneMapped=lt.getTransfer(A.colorSpace)!==xt,(f!==A||d!==A.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new tn(new ji(2,2),new nn({name:"BackgroundMaterial",uniforms:Bs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=lt.getTransfer(A.colorSpace)!==xt,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,T){y.getRGB(Cl,Jc(n)),i.buffers.color.setClear(Cl.r,Cl.g,Cl.b,T,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:w}}function L1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(v,R,D,U,O){let W=!1,H=f(U,D,R);r!==H&&(r=H,c(r.object)),W=u(v,U,D,O),W&&g(v,U,D,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,T(v,R,D,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function f(v,R,D){let U=D.wireframe===!0,O=i[v.id];O===void 0&&(O={},i[v.id]=O);let W=O[R.id];W===void 0&&(W={},O[R.id]=W);let H=W[U];return H===void 0&&(H=d(l()),W[U]=H),H}function d(v){let R=[],D=[],U=[];for(let O=0;O<t;O++)R[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:U,object:v,attributes:{},index:null}}function u(v,R,D,U){let O=r.attributes,W=R.attributes,H=0,Q=D.getAttributes();for(let V in Q)if(Q[V].location>=0){let pe=O[V],ae=W[V];if(ae===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),pe===void 0||pe.attribute!==ae||ae&&pe.data!==ae.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(v,R,D,U){let O={},W=R.attributes,H=0,Q=D.getAttributes();for(let V in Q)if(Q[V].location>=0){let pe=W[V];pe===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor));let ae={};ae.attribute=pe,pe&&pe.data&&(ae.data=pe.data),O[V]=ae,H++}r.attributes=O,r.attributesNum=H,r.index=U}function x(){let v=r.newAttributes;for(let R=0,D=v.length;R<D;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let D=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;D[v]=1,U[v]===0&&(n.enableVertexAttribArray(v),U[v]=1),O[v]!==R&&(n.vertexAttribDivisor(v,R),O[v]=R)}function w(){let v=r.newAttributes,R=r.enabledAttributes;for(let D=0,U=R.length;D<U;D++)R[D]!==v[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function y(v,R,D,U,O,W,H){H===!0?n.vertexAttribIPointer(v,R,D,O,W):n.vertexAttribPointer(v,R,D,U,O,W)}function T(v,R,D,U){x();let O=U.attributes,W=D.getAttributes(),H=R.defaultAttributeValues;for(let Q in W){let V=W[Q];if(V.location>=0){let te=O[Q];if(te===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){let pe=te.normalized,ae=te.itemSize,fe=e.get(te);if(fe===void 0)continue;let nt=fe.buffer,Ze=fe.type,qe=fe.bytesPerElement,J=Ze===n.INT||Ze===n.UNSIGNED_INT||te.gpuType===Ya;if(te.isInterleavedBufferAttribute){let $=te.data,ge=$.stride,Pe=te.offset;if($.isInstancedInterleavedBuffer){for(let ie=0;ie<V.locationSize;ie++)p(V.location+ie,$.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ie=0;ie<V.locationSize;ie++)m(V.location+ie);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let ie=0;ie<V.locationSize;ie++)y(V.location+ie,ae/V.locationSize,Ze,pe,ge*qe,(Pe+ae/V.locationSize*ie)*qe,J)}else{if(te.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)p(V.location+$,te.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let $=0;$<V.locationSize;$++)m(V.location+$);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let $=0;$<V.locationSize;$++)y(V.location+$,ae/V.locationSize,Ze,pe,ae*qe,ae/V.locationSize*$*qe,J)}}else if(H!==void 0){let pe=H[Q];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(V.location,pe);break;case 3:n.vertexAttrib3fv(V.location,pe);break;case 4:n.vertexAttrib4fv(V.location,pe);break;default:n.vertexAttrib1fv(V.location,pe)}}}}w()}function A(){C();for(let v in i){let R=i[v];for(let D in R){let U=R[D];for(let O in U)h(U[O].object),delete U[O];delete R[D]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;let R=i[v.id];for(let D in R){let U=R[D];for(let O in U)h(U[O].object),delete U[O];delete R[D]}delete i[v.id]}function I(v){for(let R in i){let D=i[R];if(D[v.id]===void 0)continue;let U=D[v.id];for(let O in U)h(U[O].object),delete U[O];delete D[v.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function D1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function U1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==kn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==li&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Zn&&!C)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:T,vertexTextures:A,maxSamples:S}}function N1(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ii,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,y=w*4,T=p.clippingState||null;l.value=T,T=h(g,d,y,u);for(let A=0;A!==y;++A)T[A]=t[A];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,T=u;y!==x;++y,T+=4)o.copy(f[y]).applyMatrix4(w,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function F1(n){let e=new WeakMap;function t(o,a){return a===Wa?o.mapping=Fs:a===Xa&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wa||a===Xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sa(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ar=4,gu=[.125,.215,.35,.446,.526,.582],Hs=20,eh=new Na,xu=new dt,th=null,nh=0,ih=0,sh=!1,Vs=(1+Math.sqrt(5))/2,Er=1/Vs,_u=[new G(-Vs,Er,0),new G(Vs,Er,0),new G(-Er,0,Vs),new G(Er,0,Vs),new G(0,Vs,-Er),new G(0,Vs,Er),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],O1=new G,Pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=O1}=r;th=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(th,nh,ih),this._renderer.xr.enabled=sh,e.scissorTest=!1,Rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),th=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Sr,format:kn,colorSpace:Ps,depthBuffer:!1},s=vu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B1(r)),this._blurMaterial=k1(r,e,t)}return s}_compileMaterial(e){let t=new tn(this._lodPlanes[0],e);this._renderer.compile(t,eh)}_sceneToCubeUV(e,t,i,s,r){let l=new en(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(xu),f.toneMapping=Pi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new oo({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new tn(new vr,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(xu),p=!0);for(let y=0;y<6;y++){let T=y%3;T===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):T===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;Rl(s,T*A,y>2?A:0,A,A),f.setRenderTarget(s),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Rl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,eh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_u[(s-r-1)%_u.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new tn(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Hs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Hs;m>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],w=0;for(let I=0;I<Hs;++I){let C=I/x,M=Math.exp(-C*C/2);p.push(M),I===0?w+=M:I<m&&(w+=2*M)}for(let I=0;I<p.length;I++)p[I]=p[I]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let T=this._sizeLods[s],A=3*T*(s>y-Ar?s-y+Ar:0),S=4*(this._cubeSize-T);Rl(t,A,S,3*T,2*T),l.setRenderTarget(t),l.render(f,eh)}};function B1(n){let e=[],t=[],i=[],s=n,r=n-Ar+1+gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Ar?l=gu[o-n+Ar-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*u),y=new Float32Array(m*g*u),T=new Float32Array(p*g*u);for(let S=0;S<u;S++){let I=S%3*2/3-1,C=S>2?0:-1,M=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];w.set(M,x*g*S),y.set(d,m*g*S);let v=[S,S,S,S,S,S];T.set(v,p*g*S)}let A=new oi;A.setAttribute("position",new pn(w,x)),A.setAttribute("uv",new pn(y,m)),A.setAttribute("faceIndex",new pn(T,p)),e.push(A),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vu(n,e,t){let i=new On(n,e,t);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function k1(n,e,t){let i=new Float32Array(Hs),s=new G(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ph(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function yu(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Mu(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ph(){return`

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
	`}function z1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wa||l===Xa,h=l===Fs||l===Os;if(c||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pl(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Pl(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function V1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&xr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function H1(n,e,t,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)e.update(d[u],n.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let w=u.array;x=u.version;for(let y=0,T=w.length;y<T;y+=3){let A=w[y+0],S=w[y+1],I=w[y+2];d.push(A,S,S,I,I,A)}}else if(g!==void 0){let w=g.array;x=g.version;for(let y=0,T=w.length/3-1;y<T;y+=3){let A=y+0,S=y+1,I=y+2;d.push(A,S,S,I,I,A)}}else return;let m=new(Kc(d)?lo:ao)(d,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function G1(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),t.update(u,i,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=u[w]*x[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function W1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function X1(n,e,t){let i=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let M=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let T=a.attributes.position.count*y,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*A*4*f),I=new so(S,T,A,f);I.type=Zn,I.needsUpdate=!0;let C=y*4;for(let v=0;v<f;v++){let R=m[v],D=p[v],U=w[v],O=T*A*4*v;for(let W=0;W<R.count;W++){let H=W*C;u===!0&&(s.fromBufferAttribute(R,W),S[O+H+0]=s.x,S[O+H+1]=s.y,S[O+H+2]=s.z,S[O+H+3]=0),g===!0&&(s.fromBufferAttribute(D,W),S[O+H+4]=s.x,S[O+H+5]=s.y,S[O+H+6]=s.z,S[O+H+7]=0),x===!0&&(s.fromBufferAttribute(U,W),S[O+H+8]=s.x,S[O+H+9]=s.y,S[O+H+10]=s.z,S[O+H+11]=U.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new ht(T,A)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function q1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var zu=new hn,Su=new po(1,1),Vu=new so,Hu=new va,Gu=new ho,bu=[],wu=[],Tu=new Float32Array(16),Eu=new Float32Array(9),Au=new Float32Array(4);function Rr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Dl(n,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function $1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Au.set(i),n.uniformMatrix2fv(this.addr,!1,Au),Wt(t,i)}}function j1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Eu.set(i),n.uniformMatrix3fv(this.addr,!1,Eu),Wt(t,i)}}function Q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Tu.set(i),n.uniformMatrix4fv(this.addr,!1,Tu),Wt(t,i)}}function eg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function sg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function lg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Su.compareFunction=Yc,r=Su):r=zu,t.setTexture2D(e||r,s)}function cg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hu,s)}function hg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gu,s)}function fg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vu,s)}function ug(n){switch(n){case 5126:return Y1;case 35664:return Z1;case 35665:return K1;case 35666:return J1;case 35674:return $1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return fg}}function dg(n,e){n.uniform1fv(this.addr,e)}function pg(n,e){let t=Rr(e,this.size,2);n.uniform2fv(this.addr,t)}function mg(n,e){let t=Rr(e,this.size,3);n.uniform3fv(this.addr,t)}function gg(n,e){let t=Rr(e,this.size,4);n.uniform4fv(this.addr,t)}function xg(n,e){let t=Rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _g(n,e){let t=Rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vg(n,e){let t=Rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yg(n,e){n.uniform1iv(this.addr,e)}function Mg(n,e){n.uniform2iv(this.addr,e)}function Sg(n,e){n.uniform3iv(this.addr,e)}function bg(n,e){n.uniform4iv(this.addr,e)}function wg(n,e){n.uniform1uiv(this.addr,e)}function Tg(n,e){n.uniform2uiv(this.addr,e)}function Eg(n,e){n.uniform3uiv(this.addr,e)}function Ag(n,e){n.uniform4uiv(this.addr,e)}function Cg(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||zu,r[o])}function Rg(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hu,r[o])}function Ig(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gu,r[o])}function Pg(n,e,t){let i=this.cache,s=e.length,r=Dl(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vu,r[o])}function Lg(n){switch(n){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}var oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ug(t.type)}},ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lg(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Cu(n,e){n.seq.push(e),n.map[e.id]=e}function Dg(n,e,t){let i=n.name,s=i.length;for(rh.lastIndex=0;;){let r=rh.exec(i),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cu(t,c===void 0?new oh(a,n,e):new ah(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new lh(a),Cu(t,f)),t=f}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Dg(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ru(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ug=37297,Ng=0;function Fg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Iu=new Ke;function Og(n){lt._getMatrix(Iu,lt.workingColorSpace,n);let e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case to:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Fg(n.getShaderSource(e),a)}else return r}function Bg(n,e){let t=Og(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kg(n,e){let t;switch(e){case qf:t="Linear";break;case Yf:t="Reinhard";break;case Zf:t="Cineon";break;case Kf:t="ACESFilmic";break;case $f:t="AgX";break;case jf:t="Neutral";break;case Jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new G;function zg(){lt.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function Hg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function wo(n){return n!==""}function Lu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Du(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(n){return n.replace(Wg,qg)}var Xg=new Map;function qg(n,e){let t=$e[e];if(t===void 0){let i=Xg.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ch(t)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(Yg,Zg)}function Zg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Kg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Jg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $g(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function jg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Wf:e="ENVMAP_BLENDING_MIX";break;case Xf:e="ENVMAP_BLENDING_ADD";break}return e}function Qg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ex(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Kg(t),c=Jg(t),h=$g(t),f=jg(t),d=Qg(t),u=Vg(t),g=Hg(r),x=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wo).join(`
`),p.length>0&&(p+=`
`)):(m=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),p=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Pi?kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Bg("linearToOutputTexel",t.outputColorSpace),zg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wo).join(`
`)),o=ch(o),o=Lu(o,t),o=Du(o,t),a=ch(a),a=Lu(a,t),a=Du(a,t),o=Uu(o),a=Uu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=w+m+o,T=w+p+a,A=Ru(s,s.VERTEX_SHADER,y),S=Ru(s,s.FRAGMENT_SHADER,T);s.attachShader(x,A),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(A)||"",O=s.getShaderInfoLog(S)||"",W=D.trim(),H=U.trim(),Q=O.trim(),V=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,S);else{let pe=Pu(s,A,"vertex"),ae=Pu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+pe+`
`+ae)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||Q==="")&&(te=!1);te&&(R.diagnostics={runnable:V,programLog:W,vertexShader:{log:H,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(A),s.deleteShader(S),C=new Cr(s,x),M=Gg(s,x)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Ug)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ng++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=S,this}var tx=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fh(e),t.set(e,i)),i}},fh=class{constructor(e){this.id=tx++,this.code=e,this.usedTimes=0}};function nx(n,e,t,i,s,r,o){let a=new ro,l=new hh,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,R,D,U){let O=D.fog,W=U.geometry,H=M.isMeshStandardMaterial?D.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),V=Q&&Q.mapping===xo?Q.image.height:null,te=g[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=pe!==void 0?pe.length:0,fe=0;W.morphAttributes.position!==void 0&&(fe=1),W.morphAttributes.normal!==void 0&&(fe=2),W.morphAttributes.color!==void 0&&(fe=3);let nt,Ze,qe,J;if(te){let et=ci[te];nt=et.vertexShader,Ze=et.fragmentShader}else nt=M.vertexShader,Ze=M.fragmentShader,l.update(M),qe=l.getVertexShaderID(M),J=l.getFragmentShaderID(M);let $=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Pe=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,Oe=!!M.map,Ut=!!M.matcap,L=!!Q,ot=!!M.aoMap,Be=!!M.lightMap,Le=!!M.bumpMap,be=!!M.normalMap,Qe=!!M.displacementMap,Y=!!M.emissiveMap,Ee=!!M.metalnessMap,Ye=!!M.roughnessMap,Ae=M.anisotropy>0,b=M.clearcoat>0,_=M.dispersion>0,F=M.iridescence>0,Z=M.sheen>0,K=M.transmission>0,z=Ae&&!!M.anisotropyMap,Me=b&&!!M.clearcoatMap,oe=b&&!!M.clearcoatNormalMap,ce=b&&!!M.clearcoatRoughnessMap,ye=F&&!!M.iridescenceMap,ne=F&&!!M.iridescenceThicknessMap,de=Z&&!!M.sheenColorMap,De=Z&&!!M.sheenRoughnessMap,xe=!!M.specularMap,he=!!M.specularColorMap,Ce=!!M.specularIntensityMap,N=K&&!!M.transmissionMap,re=K&&!!M.thicknessMap,ue=!!M.gradientMap,_e=!!M.alphaMap,ee=M.alphaTest>0,j=!!M.alphaHash,we=!!M.extensions,Ge=Pi;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let ft={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:nt,fragmentShader:Ze,defines:M.defines,customVertexShaderID:qe,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:ie,batchingColor:ie&&U._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&U.instanceColor!==null,instancingMorph:Pe&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ps,alphaToCoverage:!!M.alphaToCoverage,map:Oe,matcap:Ut,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:V,aoMap:ot,lightMap:Be,bumpMap:Le,normalMap:be,displacementMap:d&&Qe,emissiveMap:Y,normalMapObjectSpace:be&&M.normalMapType===iu,normalMapTangentSpace:be&&M.normalMapType===nu,metalnessMap:Ee,roughnessMap:Ye,anisotropy:Ae,anisotropyMap:z,clearcoat:b,clearcoatMap:Me,clearcoatNormalMap:oe,clearcoatRoughnessMap:ce,dispersion:_,iridescence:F,iridescenceMap:ye,iridescenceThicknessMap:ne,sheen:Z,sheenColorMap:de,sheenRoughnessMap:De,specularMap:xe,specularColorMap:he,specularIntensityMap:Ce,transmission:K,transmissionMap:N,thicknessMap:re,gradientMap:ue,opaque:M.transparent===!1&&M.blending===Cs&&M.alphaToCoverage===!1,alphaMap:_e,alphaTest:ee,alphaHash:j,combine:M.combine,mapUv:Oe&&x(M.map.channel),aoMapUv:ot&&x(M.aoMap.channel),lightMapUv:Be&&x(M.lightMap.channel),bumpMapUv:Le&&x(M.bumpMap.channel),normalMapUv:be&&x(M.normalMap.channel),displacementMapUv:Qe&&x(M.displacementMap.channel),emissiveMapUv:Y&&x(M.emissiveMap.channel),metalnessMapUv:Ee&&x(M.metalnessMap.channel),roughnessMapUv:Ye&&x(M.roughnessMap.channel),anisotropyMapUv:z&&x(M.anisotropyMap.channel),clearcoatMapUv:Me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(M.sheenRoughnessMap.channel),specularMapUv:xe&&x(M.specularMap.channel),specularColorMapUv:he&&x(M.specularColorMap.channel),specularIntensityMapUv:Ce&&x(M.specularIntensityMap.channel),transmissionMapUv:N&&x(M.transmissionMap.channel),thicknessMapUv:re&&x(M.thicknessMap.channel),alphaMapUv:_e&&x(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(be||Ae),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Oe||_e),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:fe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Oe&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===xt,decodeVideoTextureEmissive:Y&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)v.push(R),v.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(w(v,M),y(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function w(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function T(M){let v=g[M.type],R;if(v){let D=ci[v];R=pu.clone(D.uniforms)}else R=M.uniforms;return R}function A(M,v){let R;for(let D=0,U=h.length;D<U;D++){let O=h[D];if(O.cacheKey===v){R=O,++R.usedTimes;break}}return R===void 0&&(R=new ex(n,v,M,r),h.push(R)),R}function S(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function I(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:A,releaseProgram:S,releaseShaderCache:I,programs:h,dispose:C}}function ix(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ou(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):t.push(p)}function l(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||sx),i.length>1&&i.sort(d||Fu),s.length>1&&s.sort(d||Fu)}function h(){for(let f=e,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function rx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ou,n.set(i,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ox(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new dt};break;case"SpotLight":t={position:new G,direction:new G,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function ax(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lx=0;function cx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hx(n){let e=new ox,t=ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Mt,o=new Mt;function a(c){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,w=0,y=0,T=0,A=0,S=0,I=0;c.sort(cx);for(let M=0,v=c.length;M<v;M++){let R=c[M],D=R.color,U=R.intensity,O=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*U,f+=D.g*U,d+=D.b*U;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],U);I++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,V=t.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.directionalShadow[u]=V,i.directionalShadowMap[u]=W,i.directionalShadowMatrix[u]=R.shadow.matrix,w++}i.directional[u]=H,u++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(D).multiplyScalar(U),H.distance=O,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[x]=H;let Q=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,Q.updateMatrices(R),R.castShadow&&S++),i.spotLightMatrix[x]=Q.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=W,T++}x++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(D).multiplyScalar(U),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=H,m++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let Q=R.shadow,V=t.get(R);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=H,g++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(U),H.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==u||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==y||C.numSpotShadows!==T||C.numSpotMaps!==A||C.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=T+A-S,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=I,C.directionalLength=u,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=y,C.numSpotShadows=T,C.numSpotMaps=A,C.numLightProbes=I,i.version=lx++)}function l(c,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let y=c[p];if(y.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(y.isSpotLight){let T=i.spot[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let T=i.rectArea[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Bu(n){let e=new hx(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bu(n),e.set(s,[a])):r>=o.length?(a=new Bu(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`;function px(n,e,t){let i=new uo,s=new ht,r=new ht,o=new St,a=new wa({depthPacking:tu}),l=new Ta,c={},h=t.maxTextureSize,f={[Ei]:fn,[fn]:Ei,[gn]:gn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new oi;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(S,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==ai&&this.type===ai,O=p===ai&&this.type!==ai;for(let W=0,H=S.length;W<H;W++){let Q=S[W],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();if(s.multiply(te),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,V.mapSize.y=r.y)),V.map===null||U===!0||O===!0){let ae=this.type!==ai?{minFilter:mn,magFilter:mn}:{};V.map!==null&&V.map.dispose(),V.map=new On(s.x,s.y,ae),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let pe=V.getViewportCount();for(let ae=0;ae<pe;ae++){let fe=V.getViewport(ae);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),D.viewport(o),V.updateMatrices(Q,ae),i=V.getFrustum(),T(I,C,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===ai&&w(V,C),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,v,R)};function w(S,I){let C=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new On(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(I,null,C,d,x,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(I,null,C,u,x,null)}function y(S,I,C,M){let v=null,R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)v=R;else if(v=C.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let D=v.uuid,U=I.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let W=O[U];W===void 0&&(W=v.clone(),O[U]=W,I.addEventListener("dispose",A)),v=W}if(v.visible=I.visible,v.wireframe=I.wireframe,M===ai?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:f[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=n.properties.get(v);D.light=C}return v}function T(S,I,C,M,v){if(S.visible===!1)return;if(S.layers.test(I.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===ai)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let U=e.update(S),O=S.material;if(Array.isArray(O)){let W=U.groups;for(let H=0,Q=W.length;H<Q;H++){let V=W[H],te=O[V.materialIndex];if(te&&te.visible){let pe=y(S,te,M,v);S.onBeforeShadow(n,S,I,C,U,pe,V),n.renderBufferDirect(C,null,U,pe,S,V),S.onAfterShadow(n,S,I,C,U,pe,V)}}}else if(O.visible){let W=y(S,O,M,v);S.onBeforeShadow(n,S,I,C,U,W,null),n.renderBufferDirect(C,null,U,W,S,null),S.onAfterShadow(n,S,I,C,U,W,null)}}let D=S.children;for(let U=0,O=D.length;U<O;U++)T(D[U],I,C,M,v)}function A(S){S.target.removeEventListener("dispose",A);for(let C in c){let M=c[C],v=S.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var mx={[Oa]:Ba,[ka]:Ha,[za]:Ga,[Rs]:Va,[Ba]:Oa,[Ha]:ka,[Ga]:za,[Va]:Rs};function gx(n,e){function t(){let N=!1,re=new St,ue=null,_e=new St(0,0,0,0);return{setMask:function(ee){ue!==ee&&!N&&(n.colorMask(ee,ee,ee,ee),ue=ee)},setLocked:function(ee){N=ee},setClear:function(ee,j,we,Ge,ft){ft===!0&&(ee*=Ge,j*=Ge,we*=Ge),re.set(ee,j,we,Ge),_e.equals(re)===!1&&(n.clearColor(ee,j,we,Ge),_e.copy(re))},reset:function(){N=!1,ue=null,_e.set(-1,0,0,0)}}}function i(){let N=!1,re=!1,ue=null,_e=null,ee=null;return{setReversed:function(j){if(re!==j){let we=e.get("EXT_clip_control");j?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),re=j;let Ge=ee;ee=null,this.setClear(Ge)}},getReversed:function(){return re},setTest:function(j){j?$(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(j){ue!==j&&!N&&(n.depthMask(j),ue=j)},setFunc:function(j){if(re&&(j=mx[j]),_e!==j){switch(j){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case za:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=j}},setLocked:function(j){N=j},setClear:function(j){ee!==j&&(re&&(j=1-j),n.clearDepth(j),ee=j)},reset:function(){N=!1,ue=null,_e=null,ee=null,re=!1}}}function s(){let N=!1,re=null,ue=null,_e=null,ee=null,j=null,we=null,Ge=null,ft=null;return{setTest:function(et){N||(et?$(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(et){re!==et&&!N&&(n.stencilMask(et),re=et)},setFunc:function(et,qt,vn){(ue!==et||_e!==qt||ee!==vn)&&(n.stencilFunc(et,qt,vn),ue=et,_e=qt,ee=vn)},setOp:function(et,qt,vn){(j!==et||we!==qt||Ge!==vn)&&(n.stencilOp(et,qt,vn),j=et,we=qt,Ge=vn)},setLocked:function(et){N=et},setClear:function(et){ft!==et&&(n.clearStencil(et),ft=et)},reset:function(){N=!1,re=null,ue=null,_e=null,ee=null,j=null,we=null,Ge=null,ft=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,w=null,y=null,T=null,A=null,S=null,I=new dt(0,0,0),C=0,M=!1,v=null,R=null,D=null,U=null,O=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Q>=2);let te=null,pe={},ae=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),nt=new St().fromArray(ae),Ze=new St().fromArray(fe);function qe(N,re,ue,_e){let ee=new Uint8Array(4),j=n.createTexture();n.bindTexture(N,j),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let we=0;we<ue;we++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(re+we,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return j}let J={};J[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Rs),Le(!1),be(Dc),$(n.CULL_FACE),ot(Ii);function $(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function ge(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Pe(N,re){return f[N]!==re?(n.bindFramebuffer(N,re),f[N]=re,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=re),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=re),!0):!1}function ie(N,re){let ue=u,_e=!1;if(N){ue=d.get(re),ue===void 0&&(ue=[],d.set(re,ue));let ee=N.textures;if(ue.length!==ee.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let j=0,we=ee.length;j<we;j++)ue[j]=n.COLOR_ATTACHMENT0+j;ue.length=ee.length,_e=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,_e=!0);_e&&n.drawBuffers(ue)}function Oe(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Ut={[Ji]:n.FUNC_ADD,[Af]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};Ut[Rf]=n.MIN,Ut[If]=n.MAX;let L={[Pf]:n.ZERO,[Lf]:n.ONE,[Df]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[kf]:n.SRC_ALPHA_SATURATE,[Of]:n.DST_COLOR,[Nf]:n.DST_ALPHA,[Uf]:n.ONE_MINUS_SRC_COLOR,[da]:n.ONE_MINUS_SRC_ALPHA,[Bf]:n.ONE_MINUS_DST_COLOR,[Ff]:n.ONE_MINUS_DST_ALPHA,[zf]:n.CONSTANT_COLOR,[Vf]:n.ONE_MINUS_CONSTANT_COLOR,[Hf]:n.CONSTANT_ALPHA,[Gf]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(N,re,ue,_e,ee,j,we,Ge,ft,et){if(N===Ii){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),N!==Ef){if(N!==m||et!==M){if((p!==Ji||T!==Ji)&&(n.blendEquation(n.FUNC_ADD),p=Ji,T=Ji),et)switch(N){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nc:n.blendFunc(n.ONE,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,y=null,A=null,S=null,I.set(0,0,0),C=0,m=N,M=et}return}ee=ee||re,j=j||ue,we=we||_e,(re!==p||ee!==T)&&(n.blendEquationSeparate(Ut[re],Ut[ee]),p=re,T=ee),(ue!==w||_e!==y||j!==A||we!==S)&&(n.blendFuncSeparate(L[ue],L[_e],L[j],L[we]),w=ue,y=_e,A=j,S=we),(Ge.equals(I)===!1||ft!==C)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ft),I.copy(Ge),C=ft),m=N,M=!1}function Be(N,re){N.side===gn?ge(n.CULL_FACE):$(n.CULL_FACE);let ue=N.side===fn;re&&(ue=!ue),Le(ue),N.blending===Cs&&N.transparent===!1?ot(Ii):ot(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let _e=N.stencilWrite;a.setTest(_e),_e&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Y(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(N){v!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),v=N)}function be(N){N!==bf?($(n.CULL_FACE),N!==R&&(N===Dc?n.cullFace(n.BACK):N===wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),R=N}function Qe(N){N!==D&&(H&&n.lineWidth(N),D=N)}function Y(N,re,ue){N?($(n.POLYGON_OFFSET_FILL),(U!==re||O!==ue)&&(n.polygonOffset(re,ue),U=re,O=ue)):ge(n.POLYGON_OFFSET_FILL)}function Ee(N){N?$(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function Ye(N){N===void 0&&(N=n.TEXTURE0+W-1),te!==N&&(n.activeTexture(N),te=N)}function Ae(N,re,ue){ue===void 0&&(te===null?ue=n.TEXTURE0+W-1:ue=te);let _e=pe[ue];_e===void 0&&(_e={type:void 0,texture:void 0},pe[ue]=_e),(_e.type!==N||_e.texture!==re)&&(te!==ue&&(n.activeTexture(ue),te=ue),n.bindTexture(N,re||J[N]),_e.type=N,_e.texture=re)}function b(){let N=pe[te];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function z(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(N){nt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),nt.copy(N))}function De(N){Ze.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Ze.copy(N))}function xe(N,re){let ue=c.get(re);ue===void 0&&(ue=new WeakMap,c.set(re,ue));let _e=ue.get(N);_e===void 0&&(_e=n.getUniformBlockIndex(re,N.name),ue.set(N,_e))}function he(N,re){let _e=c.get(re).get(N);l.get(re)!==_e&&(n.uniformBlockBinding(re,_e,N.__bindingPointIndex),l.set(re,_e))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,pe={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,w=null,y=null,T=null,A=null,S=null,I=new dt(0,0,0),C=0,M=!1,v=null,R=null,D=null,U=null,O=null,nt.set(0,0,n.canvas.width,n.canvas.height),Ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ge,bindFramebuffer:Pe,drawBuffers:ie,useProgram:Oe,setBlending:ot,setMaterial:Be,setFlipSided:Le,setCullFace:be,setLineWidth:Qe,setPolygonOffset:Y,setScissorTest:Ee,activeTexture:Ye,bindTexture:Ae,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:ye,texImage3D:ne,updateUBOMapping:xe,uniformBlockBinding:he,texStorage2D:oe,texStorage3D:ce,texSubImage2D:Z,texSubImage3D:K,compressedTexSubImage2D:z,compressedTexSubImage3D:Me,scissor:de,viewport:De,reset:Ce}}function xx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return u?new OffscreenCanvas(b,_):io("canvas")}function x(b,_,F){let Z=1,K=Ae(b);if((K.width>F||K.height>F)&&(Z=F/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let z=Math.floor(Z*K.width),Me=Math.floor(Z*K.height);f===void 0&&(f=g(z,Me));let oe=_?g(z,Me):f;return oe.width=z,oe.height=Me,oe.getContext("2d").drawImage(b,0,0,z,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+z+"x"+Me+")."),oe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){n.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(b,_,F,Z,K=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let z=_;if(_===n.RED&&(F===n.FLOAT&&(z=n.R32F),F===n.HALF_FLOAT&&(z=n.R16F),F===n.UNSIGNED_BYTE&&(z=n.R8)),_===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.R8UI),F===n.UNSIGNED_SHORT&&(z=n.R16UI),F===n.UNSIGNED_INT&&(z=n.R32UI),F===n.BYTE&&(z=n.R8I),F===n.SHORT&&(z=n.R16I),F===n.INT&&(z=n.R32I)),_===n.RG&&(F===n.FLOAT&&(z=n.RG32F),F===n.HALF_FLOAT&&(z=n.RG16F),F===n.UNSIGNED_BYTE&&(z=n.RG8)),_===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RG8UI),F===n.UNSIGNED_SHORT&&(z=n.RG16UI),F===n.UNSIGNED_INT&&(z=n.RG32UI),F===n.BYTE&&(z=n.RG8I),F===n.SHORT&&(z=n.RG16I),F===n.INT&&(z=n.RG32I)),_===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RGB8UI),F===n.UNSIGNED_SHORT&&(z=n.RGB16UI),F===n.UNSIGNED_INT&&(z=n.RGB32UI),F===n.BYTE&&(z=n.RGB8I),F===n.SHORT&&(z=n.RGB16I),F===n.INT&&(z=n.RGB32I)),_===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),F===n.UNSIGNED_INT&&(z=n.RGBA32UI),F===n.BYTE&&(z=n.RGBA8I),F===n.SHORT&&(z=n.RGBA16I),F===n.INT&&(z=n.RGBA32I)),_===n.RGB&&(F===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),_===n.RGBA){let Me=K?to:lt.getTransfer(Z);F===n.FLOAT&&(z=n.RGBA32F),F===n.HALF_FLOAT&&(z=n.RGBA16F),F===n.UNSIGNED_BYTE&&(z=Me===xt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function T(b,_){let F;return b?_===null||_===ns||_===br?F=n.DEPTH24_STENCIL8:_===Zn?F=n.DEPTH32F_STENCIL8:_===Mr&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ns||_===br?F=n.DEPTH_COMPONENT24:_===Zn?F=n.DEPTH_COMPONENT32F:_===Mr&&(F=n.DEPTH_COMPONENT16),F}function A(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==mn&&b.minFilter!==En?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function S(b){let _=b.target;_.removeEventListener("dispose",S),C(_),_.isVideoTexture&&h.delete(_)}function I(b){let _=b.target;_.removeEventListener("dispose",I),v(_)}function C(b){let _=i.get(b);if(_.__webglInit===void 0)return;let F=b.source,Z=d.get(F);if(Z){let K=Z[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(b),Object.keys(Z).length===0&&d.delete(F)}i.remove(b)}function M(b){let _=i.get(b);n.deleteTexture(_.__webglTexture);let F=b.source,Z=d.get(F);delete Z[_.__cacheKey],o.memory.textures--}function v(b){let _=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let K=0;K<_.__webglFramebuffer[Z].length;K++)n.deleteFramebuffer(_.__webglFramebuffer[Z][K]);else n.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[Z]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=b.textures;for(let Z=0,K=F.length;Z<K;Z++){let z=i.get(F[Z]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),o.memory.textures--),i.remove(F[Z])}i.remove(b)}let R=0;function D(){R=0}function U(){let b=R;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),R+=1,b}function O(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function W(b,_){let F=i.get(b);if(b.isVideoTexture&&Ee(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let Z=b.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,b,_);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+_)}function H(b,_){let F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){J(F,b,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+_)}function Q(b,_){let F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){J(F,b,_);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+_)}function V(b,_){let F=i.get(b);if(b.version>0&&F.__version!==b.version){$(F,b,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+_)}let te={[Is]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[pa]:n.MIRRORED_REPEAT},pe={[mn]:n.NEAREST,[Qf]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[qa]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},ae={[su]:n.NEVER,[hu]:n.ALWAYS,[ru]:n.LESS,[Yc]:n.LEQUAL,[ou]:n.EQUAL,[cu]:n.GEQUAL,[au]:n.GREATER,[lu]:n.NOTEQUAL};function fe(b,_){if(_.type===Zn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===En||_.magFilter===qa||_.magFilter===_o||_.magFilter===ts||_.minFilter===En||_.minFilter===qa||_.minFilter===_o||_.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,te[_.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,te[_.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,te[_.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,pe[_.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===mn||_.minFilter!==_o&&_.minFilter!==ts||_.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function nt(b,_){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",S));let Z=_.source,K=d.get(Z);K===void 0&&(K={},d.set(Z,K));let z=O(_);if(z!==b.__cacheKey){K[z]===void 0&&(K[z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[z].usedTimes++;let Me=K[b.__cacheKey];Me!==void 0&&(K[b.__cacheKey].usedTimes--,Me.usedTimes===0&&M(_)),b.__cacheKey=z,b.__webglTexture=K[z].texture}return F}function Ze(b,_,F){return Math.floor(Math.floor(b/F)/_)}function qe(b,_,F,Z){let z=b.updateRanges;if(z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,F,Z,_.data);else{z.sort((ne,de)=>ne.start-de.start);let Me=0;for(let ne=1;ne<z.length;ne++){let de=z[Me],De=z[ne],xe=de.start+de.count,he=Ze(De.start,_.width,4),Ce=Ze(de.start,_.width,4);De.start<=xe+1&&he===Ce&&Ze(De.start+De.count-1,_.width,4)===he?de.count=Math.max(de.count,De.start+De.count-de.start):(++Me,z[Me]=De)}z.length=Me+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),ce=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ne=0,de=z.length;ne<de;ne++){let De=z[ne],xe=Math.floor(De.start/4),he=Math.ceil(De.count/4),Ce=xe%_.width,N=Math.floor(xe/_.width),re=he,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Ce,N,re,ue,F,Z,_.data)}b.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function J(b,_,F){let Z=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=n.TEXTURE_3D);let K=nt(b,_),z=_.source;t.bindTexture(Z,b.__webglTexture,n.TEXTURE0+F);let Me=i.get(z);if(z.version!==Me.__version||K===!0){t.activeTexture(n.TEXTURE0+F);let oe=lt.getPrimaries(lt.workingColorSpace),ce=_.colorSpace===Li?null:lt.getPrimaries(_.colorSpace),ye=_.colorSpace===Li||oe===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ne=x(_.image,!1,s.maxTextureSize);ne=Ye(_,ne);let de=r.convert(_.format,_.colorSpace),De=r.convert(_.type),xe=y(_.internalFormat,de,De,_.colorSpace,_.isVideoTexture);fe(Z,_);let he,Ce=_.mipmaps,N=_.isVideoTexture!==!0,re=Me.__version===void 0||K===!0,ue=z.dataReady,_e=A(_,ne);if(_.isDepthTexture)xe=T(_.format===wr,_.type),re&&(N?t.texStorage2D(n.TEXTURE_2D,1,xe,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,xe,ne.width,ne.height,0,de,De,null));else if(_.isDataTexture)if(Ce.length>0){N&&re&&t.texStorage2D(n.TEXTURE_2D,_e,xe,Ce[0].width,Ce[0].height);for(let ee=0,j=Ce.length;ee<j;ee++)he=Ce[ee],N?ue&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,De,he.data):t.texImage2D(n.TEXTURE_2D,ee,xe,he.width,he.height,0,de,De,he.data);_.generateMipmaps=!1}else N?(re&&t.texStorage2D(n.TEXTURE_2D,_e,xe,ne.width,ne.height),ue&&qe(_,ne,de,De)):t.texImage2D(n.TEXTURE_2D,0,xe,ne.width,ne.height,0,de,De,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,xe,Ce[0].width,Ce[0].height,ne.depth);for(let ee=0,j=Ce.length;ee<j;ee++)if(he=Ce[ee],_.format!==kn)if(de!==null)if(N){if(ue)if(_.layerUpdates.size>0){let we=Qc(he.width,he.height,_.format,_.type);for(let Ge of _.layerUpdates){let ft=he.data.subarray(Ge*we/he.data.BYTES_PER_ELEMENT,(Ge+1)*we/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ge,he.width,he.height,1,de,ft)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,de,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,xe,he.width,he.height,ne.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,he.width,he.height,ne.depth,de,De,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,xe,he.width,he.height,ne.depth,0,de,De,he.data)}else{N&&re&&t.texStorage2D(n.TEXTURE_2D,_e,xe,Ce[0].width,Ce[0].height);for(let ee=0,j=Ce.length;ee<j;ee++)he=Ce[ee],_.format!==kn?de!==null?N?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ue&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,he.width,he.height,de,De,he.data):t.texImage2D(n.TEXTURE_2D,ee,xe,he.width,he.height,0,de,De,he.data)}else if(_.isDataArrayTexture)if(N){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,xe,ne.width,ne.height,ne.depth),ue)if(_.layerUpdates.size>0){let ee=Qc(ne.width,ne.height,_.format,_.type);for(let j of _.layerUpdates){let we=ne.data.subarray(j*ee/ne.data.BYTES_PER_ELEMENT,(j+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ne.width,ne.height,1,de,De,we)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,De,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,ne.width,ne.height,ne.depth,0,de,De,ne.data);else if(_.isData3DTexture)N?(re&&t.texStorage3D(n.TEXTURE_3D,_e,xe,ne.width,ne.height,ne.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,De,ne.data)):t.texImage3D(n.TEXTURE_3D,0,xe,ne.width,ne.height,ne.depth,0,de,De,ne.data);else if(_.isFramebufferTexture){if(re)if(N)t.texStorage2D(n.TEXTURE_2D,_e,xe,ne.width,ne.height);else{let ee=ne.width,j=ne.height;for(let we=0;we<_e;we++)t.texImage2D(n.TEXTURE_2D,we,xe,ee,j,0,de,De,null),ee>>=1,j>>=1}}else if(Ce.length>0){if(N&&re){let ee=Ae(Ce[0]);t.texStorage2D(n.TEXTURE_2D,_e,xe,ee.width,ee.height)}for(let ee=0,j=Ce.length;ee<j;ee++)he=Ce[ee],N?ue&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,de,De,he):t.texImage2D(n.TEXTURE_2D,ee,xe,de,De,he);_.generateMipmaps=!1}else if(N){if(re){let ee=Ae(ne);t.texStorage2D(n.TEXTURE_2D,_e,xe,ee.width,ee.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,De,ne)}else t.texImage2D(n.TEXTURE_2D,0,xe,de,De,ne);m(_)&&p(Z),Me.__version=z.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function $(b,_,F){if(_.image.length!==6)return;let Z=nt(b,_),K=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+F);let z=i.get(K);if(K.version!==z.__version||Z===!0){t.activeTexture(n.TEXTURE0+F);let Me=lt.getPrimaries(lt.workingColorSpace),oe=_.colorSpace===Li?null:lt.getPrimaries(_.colorSpace),ce=_.colorSpace===Li||Me===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ye=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,de=[];for(let j=0;j<6;j++)!ye&&!ne?de[j]=x(_.image[j],!0,s.maxCubemapSize):de[j]=ne?_.image[j].image:_.image[j],de[j]=Ye(_,de[j]);let De=de[0],xe=r.convert(_.format,_.colorSpace),he=r.convert(_.type),Ce=y(_.internalFormat,xe,he,_.colorSpace),N=_.isVideoTexture!==!0,re=z.__version===void 0||Z===!0,ue=K.dataReady,_e=A(_,De);fe(n.TEXTURE_CUBE_MAP,_);let ee;if(ye){N&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ce,De.width,De.height);for(let j=0;j<6;j++){ee=de[j].mipmaps;for(let we=0;we<ee.length;we++){let Ge=ee[we];_.format!==kn?xe!==null?N?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ge.width,Ge.height,xe,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ce,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,Ge.width,Ge.height,xe,he,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,Ce,Ge.width,Ge.height,0,xe,he,Ge.data)}}}else{if(ee=_.mipmaps,N&&re){ee.length>0&&_e++;let j=Ae(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ce,j.width,j.height)}for(let j=0;j<6;j++)if(ne){N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,de[j].width,de[j].height,xe,he,de[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ce,de[j].width,de[j].height,0,xe,he,de[j].data);for(let we=0;we<ee.length;we++){let ft=ee[we].image[j].image;N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,ft.width,ft.height,xe,he,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ce,ft.width,ft.height,0,xe,he,ft.data)}}else{N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xe,he,de[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ce,xe,he,de[j]);for(let we=0;we<ee.length;we++){let Ge=ee[we];N?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,xe,he,Ge.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,Ce,xe,he,Ge.image[j])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),z.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ge(b,_,F,Z,K,z){let Me=r.convert(F.format,F.colorSpace),oe=r.convert(F.type),ce=y(F.internalFormat,Me,oe,F.colorSpace),ye=i.get(_),ne=i.get(F);if(ne.__renderTarget=_,!ye.__hasExternalTextures){let de=Math.max(1,_.width>>z),De=Math.max(1,_.height>>z);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,z,ce,de,De,_.depth,0,Me,oe,null):t.texImage2D(K,z,ce,de,De,0,Me,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Y(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,K,ne.__webglTexture,0,Qe(_)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,K,ne.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(b,_,F){if(n.bindRenderbuffer(n.RENDERBUFFER,b),_.depthBuffer){let Z=_.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,z=T(_.stencilBuffer,K),Me=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Qe(_);Y(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,z,_.width,_.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,b)}else{let Z=_.textures;for(let K=0;K<Z.length;K++){let z=Z[K],Me=r.convert(z.format,z.colorSpace),oe=r.convert(z.type),ce=y(z.internalFormat,Me,oe,z.colorSpace),ye=Qe(_);F&&Y(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,ce,_.width,_.height):Y(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ce,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);let K=Z.__webglTexture,z=Qe(_);if(_.depthTexture.format===gr)Y(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(_.depthTexture.format===wr)Y(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Oe(b){let _=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let Z=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=Z}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Z=b.texture.mipmaps;Z&&Z.length>0?ie(_.__webglFramebuffer[0],b):ie(_.__webglFramebuffer,b)}else if(F){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=n.createRenderbuffer(),Pe(_.__webglDepthbuffer[Z],b,!1);else{let K=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=_.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,z)}}else{let Z=b.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Pe(_.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(b,_,F){let Z=i.get(b);_!==void 0&&ge(Z.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Oe(b)}function L(b){let _=b.texture,F=i.get(b),Z=i.get(_);b.addEventListener("dispose",I);let K=b.textures,z=b.isWebGLCubeRenderTarget===!0,Me=K.length>1;if(Me||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=_.version,o.memory.textures++),z){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let ce=0;ce<_.mipmaps.length;ce++)F.__webglFramebuffer[oe][ce]=n.createFramebuffer()}else F.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<_.mipmaps.length;oe++)F.__webglFramebuffer[oe]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Me)for(let oe=0,ce=K.length;oe<ce;oe++){let ye=i.get(K[oe]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&Y(b)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oe=0;oe<K.length;oe++){let ce=K[oe];F.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[oe]);let ye=r.convert(ce.format,ce.colorSpace),ne=r.convert(ce.type),de=y(ce.internalFormat,ye,ne,ce.colorSpace,b.isXRRenderTarget===!0),De=Qe(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,de,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,F.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),fe(n.TEXTURE_CUBE_MAP,_);for(let oe=0;oe<6;oe++)if(_.mipmaps&&_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)ge(F.__webglFramebuffer[oe][ce],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else ge(F.__webglFramebuffer[oe],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let oe=0,ce=K.length;oe<ce;oe++){let ye=K[oe],ne=i.get(ye),de=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(de=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),fe(de,ye),ge(F.__webglFramebuffer,b,ye,n.COLOR_ATTACHMENT0+oe,de,0),m(ye)&&p(de)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(oe=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),fe(oe,_),_.mipmaps&&_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)ge(F.__webglFramebuffer[ce],b,_,n.COLOR_ATTACHMENT0,oe,ce);else ge(F.__webglFramebuffer,b,_,n.COLOR_ATTACHMENT0,oe,0);m(_)&&p(oe),t.unbindTexture()}b.depthBuffer&&Oe(b)}function ot(b){let _=b.textures;for(let F=0,Z=_.length;F<Z;F++){let K=_[F];if(m(K)){let z=w(b),Me=i.get(K).__webglTexture;t.bindTexture(z,Me),p(z),t.unbindTexture()}}}let Be=[],Le=[];function be(b){if(b.samples>0){if(Y(b)===!1){let _=b.textures,F=b.width,Z=b.height,K=n.COLOR_BUFFER_BIT,z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(b),oe=_.length>1;if(oe)for(let ye=0;ye<_.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let ce=b.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<_.length;ye++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ne=i.get(_[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,F,Z,0,0,F,Z,K,n.NEAREST),l===!0&&(Be.length=0,Le.length=0,Be.push(n.COLOR_ATTACHMENT0+ye),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Be.push(z),Le.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let ye=0;ye<_.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let ne=i.get(_[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let _=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Qe(b){return Math.min(s.maxSamples,b.samples)}function Y(b){let _=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ee(b){let _=o.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function Ye(b,_){let F=b.colorSpace,Z=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Ps&&F!==Li&&(lt.getTransfer(F)===xt?(Z!==kn||K!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Ae(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Ut,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Y}function _x(n,e){function t(i,s=Li){let r,o=lt.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zc)return n.BYTE;if(i===Vc)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===Sr)return n.HALF_FLOAT;if(i===Wc)return n.ALPHA;if(i===Xc)return n.RGB;if(i===kn)return n.RGBA;if(i===gr)return n.DEPTH_COMPONENT;if(i===wr)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===$a)return n.RED_INTEGER;if(i===qc)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===vo||i===yo||i===Mo||i===So)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===al||i===ll||i===cl||i===hl||i===fl||i===ul||i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ml||i===Sl||i===bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ml)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Tl||i===El||i===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Ai{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new uh,p={},w=t.getContextAttributes(),y=null,T=null,A=[],S=[],I=new ht,C=null,M=new en;M.viewport=new St;let v=new en;v.viewport=new St;let R=[M,v],D=new Fa,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let $=A[J];return $===void 0&&($=new yr,A[J]=$),$.getTargetRaySpace()},this.getControllerGrip=function(J){let $=A[J];return $===void 0&&($=new yr,A[J]=$),$.getGripSpace()},this.getHand=function(J){let $=A[J];return $===void 0&&($=new yr,A[J]=$),$.getHandSpace()};function W(J){let $=S.indexOf(J.inputSource);if($===-1)return;let ge=A[$];ge!==void 0&&(ge.update(J.inputSource,J.frame,c||o),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<A.length;J++){let $=S[J];$!==null&&(S[J]=null,A[J].disconnect($))}U=null,O=null,m.reset();for(let J in p)delete p[J];e.setRenderTarget(y),u=null,d=null,f=null,s=null,T=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Pe=null,ie=null;w.depth&&(ie=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=w.stencil?wr:gr,Pe=w.stencil?br:ns);let Oe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new On(d.textureWidth,d.textureHeight,{format:kn,type:li,depthTexture:new po(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new On(u.framebufferWidth,u.framebufferHeight,{format:kn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let $=0;$<J.removed.length;$++){let ge=J.removed[$],Pe=S.indexOf(ge);Pe>=0&&(S[Pe]=null,A[Pe].disconnect(ge))}for(let $=0;$<J.added.length;$++){let ge=J.added[$],Pe=S.indexOf(ge);if(Pe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=S.length){S.push(ge),Pe=Oe;break}else if(S[Oe]===null){S[Oe]=ge,Pe=Oe;break}if(Pe===-1)break}let ie=A[Pe];ie&&ie.connect(ge)}}let V=new G,te=new G;function pe(J,$,ge){V.setFromMatrixPosition($.matrixWorld),te.setFromMatrixPosition(ge.matrixWorld);let Pe=V.distanceTo(te),ie=$.projectionMatrix.elements,Oe=ge.projectionMatrix.elements,Ut=ie[14]/(ie[10]-1),L=ie[14]/(ie[10]+1),ot=(ie[9]+1)/ie[5],Be=(ie[9]-1)/ie[5],Le=(ie[8]-1)/ie[0],be=(Oe[8]+1)/Oe[0],Qe=Ut*Le,Y=Ut*be,Ee=Pe/(-Le+be),Ye=Ee*-Le;if($.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ye),J.translateZ(Ee),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ie[10]===-1)J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ae=Ut+Ee,b=L+Ee,_=Qe-Ye,F=Y+(Pe-Ye),Z=ot*L/b*Ae,K=Be*L/b*Ae;J.projectionMatrix.makePerspective(_,F,Z,K,Ae,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ae(J,$){$===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices($.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let $=J.near,ge=J.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),D.near=v.near=M.near=$,D.far=v.far=M.far=ge,(U!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,O=D.far),D.layers.mask=J.layers.mask|6,M.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let Pe=J.parent,ie=D.cameras;ae(D,Pe);for(let Oe=0;Oe<ie.length;Oe++)ae(ie[Oe],Pe);ie.length===2?pe(D,M,v):D.projectionMatrix.copy(M.projectionMatrix),fe(J,D,Pe)};function fe(J,$,ge){ge===null?J.matrix.copy($.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply($.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ga*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let nt=null;function Ze(J,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let ge=h.views;u!==null&&(e.setRenderTargetFramebuffer(T,u.framebuffer),e.setRenderTarget(T));let Pe=!1;ge.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let L=0;L<ge.length;L++){let ot=ge[L],Be=null;if(u!==null)Be=u.getViewport(ot);else{let be=f.getViewSubImage(d,ot);Be=be.viewport,L===0&&(e.setRenderTargetTextures(T,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(T))}let Le=R[L];Le===void 0&&(Le=new en,Le.layers.enable(L),Le.viewport=new St,R[L]=Le),Le.matrix.fromArray(ot.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(ot.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Be.x,Be.y,Be.width,Be.height),L===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(Le)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let L=f.getDepthInformation(ge[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(ie&&ie.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let L=0;L<ge.length;L++){let ot=ge[L].camera;if(ot){let Be=p[ot];Be||(Be=new mo,p[ot]=Be);let Le=f.getCameraImage(ot);Be.sourceTexture=Le}}}}for(let ge=0;ge<A.length;ge++){let Pe=S[ge],ie=A[ge];Pe!==null&&ie!==void 0&&ie.update(Pe,$,c||o)}nt&&nt(J,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let qe=new ku;qe.setAnimationLoop(Ze),this.setAnimationLoop=function(J){nt=J},this.dispose=function(){}}},zs=new ri,Mx=new Mt;function Sx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Jc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,y,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),y=w.envMap,T=w.envMapRotation;y&&(m.envMap.value=y,zs.copy(T),zs.x*=-1,zs.y*=-1,zs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(zs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bx(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,y){let T=y.program;i.uniformBlockBinding(w,T)}function c(w,y){let T=s[w.id];T===void 0&&(g(w),T=h(w),s[w.id]=T,w.addEventListener("dispose",m));let A=y.program;i.updateUBOMapping(w,A);let S=e.render.frame;r[w.id]!==S&&(d(w),r[w.id]=S)}function h(w){let y=f();w.__bindingPointIndex=y;let T=n.createBuffer(),A=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,T),T}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let y=s[w.id],T=w.uniforms,A=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,I=T.length;S<I;S++){let C=Array.isArray(T[S])?T[S]:[T[S]];for(let M=0,v=C.length;M<v;M++){let R=C[M];if(u(R,S,M,A)===!0){let D=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],O=0;for(let W=0;W<U.length;W++){let H=U[W],Q=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,D+O,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,y,T,A){let S=w.value,I=y+"_"+T;if(A[I]===void 0)return typeof S=="number"||typeof S=="boolean"?A[I]=S:A[I]=S.clone(),!0;{let C=A[I];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return A[I]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(w){let y=w.uniforms,T=0,A=16;for(let I=0,C=y.length;I<C;I++){let M=Array.isArray(y[I])?y[I]:[y[I]];for(let v=0,R=M.length;v<R;v++){let D=M[v],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,W=U.length;O<W;O++){let H=U[O],Q=x(H),V=T%A,te=V%Q.boundary,pe=V+te;T+=te,pe!==0&&A-pe<Q.storage&&(T+=A-pe),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=T,T+=Q.storage}}}let S=T%A;return S>0&&(T+=A-S),w.__size=T,w.__cache={},this}function x(w){let y={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(y.boundary=4,y.storage=4):w.isVector2?(y.boundary=8,y.storage=8):w.isVector3||w.isColor?(y.boundary=16,y.storage=12):w.isVector4?(y.boundary=16,y.storage=16):w.isMatrix3?(y.boundary=48,y.storage=48):w.isMatrix4?(y.boundary=64,y.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),y}function m(w){let y=w.target;y.removeEventListener("dispose",m);let T=o.indexOf(y.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ll=class{constructor(e={}){let{canvas:t=fu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1;this._outputColorSpace=wn;let S=0,I=0,C=null,M=-1,v=null,R=new St,D=new St,U=null,O=new dt(0),W=0,H=t.width,Q=t.height,V=1,te=null,pe=null,ae=new St(0,0,H,Q),fe=new St(0,0,H,Q),nt=!1,Ze=new uo,qe=!1,J=!1,$=new Mt,ge=new G,Pe=new St,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ut(){return C===null?V:1}let L=i;function ot(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ee,!1),L===null){let B="webgl2";if(L=ot(B,E),L===null)throw ot(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Be,Le,be,Qe,Y,Ee,Ye,Ae,b,_,F,Z,K,z,Me,oe,ce,ye,ne,de,De,xe,he,Ce;function N(){Be=new V1(L),Be.init(),xe=new _x(L,Be),Le=new U1(L,Be,e,xe),be=new gx(L,Be),Le.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),Qe=new W1(L),Y=new ix,Ee=new xx(L,Be,be,Y,Le,xe,Qe),Ye=new F1(T),Ae=new z1(T),b=new Jp(L),he=new L1(L,b),_=new H1(L,b,Qe,he),F=new q1(L,_,b,Qe),ne=new X1(L,Le,Ee),oe=new N1(Y),Z=new nx(T,Ye,Ae,Be,Le,he,oe),K=new Sx(T,Y),z=new rx,Me=new fx(Be),ye=new P1(T,Ye,Ae,be,F,u,l),ce=new px(T,F,Le),Ce=new bx(L,Qe,Le,be),de=new D1(L,Be,Qe),De=new G1(L,Be,Qe),Qe.programs=Z.programs,T.capabilities=Le,T.extensions=Be,T.properties=Y,T.renderLists=z,T.shadowMap=ce,T.state=be,T.info=Qe}N();let re=new dh(T,L);this.xr=re,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,Q,!1))},this.getSize=function(E){return E.set(H,Q)},this.setSize=function(E,B,X=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,Q=B,t.width=Math.floor(E*V),t.height=Math.floor(B*V),X===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(H*V,Q*V).floor()},this.setDrawingBufferSize=function(E,B,X){H=E,Q=B,V=X,t.width=Math.floor(E*X),t.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(ae)},this.setViewport=function(E,B,X,q){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,B,X,q),be.viewport(R.copy(ae).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,B,X,q){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,B,X,q),be.scissor(D.copy(fe).multiplyScalar(V).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(E){be.setScissorTest(nt=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,X=!0){let q=0;if(E){let k=!1;if(C!==null){let le=C.texture.format;k=le===Qa||le===ja||le===$a}if(k){let le=C.texture.type,Se=le===li||le===ns||le===Mr||le===br||le===Za||le===Ka,Ie=ye.getClearColor(),Re=ye.getClearAlpha(),Ve=Ie.r,We=Ie.g,Ne=Ie.b;Se?(g[0]=Ve,g[1]=We,g[2]=Ne,g[3]=Re,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ve,x[1]=We,x[2]=Ne,x[3]=Re,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),ye.dispose(),z.dispose(),Me.dispose(),Y.dispose(),Ye.dispose(),Ae.dispose(),F.dispose(),he.dispose(),Ce.dispose(),Z.dispose(),re.dispose(),re.removeEventListener("sessionstart",vn),re.removeEventListener("sessionend",Wr),zi.stop()};function ue(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Qe.autoReset,B=ce.enabled,X=ce.autoUpdate,q=ce.needsUpdate,k=ce.type;N(),Qe.autoReset=E,ce.enabled=B,ce.autoUpdate=X,ce.needsUpdate=q,ce.type=k}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let B=E.target;B.removeEventListener("dispose",j),we(B)}function we(E){Ge(E),Y.remove(E)}function Ge(E){let B=Y.get(E).programs;B!==void 0&&(B.forEach(function(X){Z.releaseProgram(X)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,q,k,le){B===null&&(B=ie);let Se=k.isMesh&&k.matrixWorld.determinant()<0,Ie=np(E,B,X,q,k);be.setMaterial(q,Se);let Re=X.index,Ve=1;if(q.wireframe===!0){if(Re=_.getWireframeAttribute(X),Re===void 0)return;Ve=2}let We=X.drawRange,Ne=X.attributes.position,it=We.start*Ve,_t=(We.start+We.count)*Ve;le!==null&&(it=Math.max(it,le.start*Ve),_t=Math.min(_t,(le.start+le.count)*Ve)),Re!==null?(it=Math.max(it,0),_t=Math.min(_t,Re.count)):Ne!=null&&(it=Math.max(it,0),_t=Math.min(_t,Ne.count));let Nt=_t-it;if(Nt<0||Nt===1/0)return;he.setup(k,q,Ie,X,Re);let Et,yt=de;if(Re!==null&&(Et=b.get(Re),yt=De,yt.setIndex(Et)),k.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*Ut()),yt.setMode(L.LINES)):yt.setMode(L.TRIANGLES);else if(k.isLine){let ze=q.linewidth;ze===void 0&&(ze=1),be.setLineWidth(ze*Ut()),k.isLineSegments?yt.setMode(L.LINES):k.isLineLoop?yt.setMode(L.LINE_LOOP):yt.setMode(L.LINE_STRIP)}else k.isPoints?yt.setMode(L.POINTS):k.isSprite&&yt.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))yt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ze=k._multiDrawStarts,Rt=k._multiDrawCounts,ct=k._multiDrawCount,yn=Re?b.get(Re).bytesPerElement:1,js=Y.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<ct;Mn++)js.setValue(L,"_gl_DrawID",Mn),yt.render(ze[Mn]/yn,Rt[Mn])}else if(k.isInstancedMesh)yt.renderInstances(it,Nt,k.count);else if(X.isInstancedBufferGeometry){let ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Rt=Math.min(X.instanceCount,ze);yt.renderInstances(it,Nt,Rt)}else yt.render(it,Nt)};function ft(E,B,X){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,Vo(E,B,X),E.side=Ei,E.needsUpdate=!0,Vo(E,B,X),E.side=gn):Vo(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),p=Me.get(X),p.init(B),y.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==X&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let q=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let Ie=le[Se];ft(Ie,X,k),q.add(Ie)}else ft(le,X,k),q.add(le)}),p=y.pop(),q},this.compileAsync=function(E,B,X=null){let q=this.compile(E,B,X);return new Promise(k=>{function le(){if(q.forEach(function(Se){Y.get(Se).currentProgram.isReady()&&q.delete(Se)}),q.size===0){k(E);return}setTimeout(le,10)}Be.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let et=null;function qt(E){et&&et(E)}function vn(){zi.stop()}function Wr(){zi.start()}let zi=new ku;zi.setAnimationLoop(qt),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(E){et=E,re.setAnimationLoop(E),E===null?zi.stop():zi.start()},re.addEventListener("sessionstart",vn),re.addEventListener("sessionend",Wr),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(B),B=re.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,B,C),p=Me.get(E,y.length),p.init(B),y.push(p),$.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ze.setFromProjectionMatrix($,Yn,B.reversedDepth),J=this.localClippingEnabled,qe=oe.init(this.clippingPlanes,J),m=z.get(E,w.length),m.init(),w.push(m),re.enabled===!0&&re.isPresenting===!0){let le=T.xr.getDepthSensingMesh();le!==null&&Ks(le,B,-1/0,T.sortObjects)}Ks(E,B,0,T.sortObjects),m.finish(),T.sortObjects===!0&&m.sort(te,pe),Oe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Oe&&ye.addToRenderList(m,E),this.info.render.frame++,qe===!0&&oe.beginShadows();let X=p.state.shadowsArray;ce.render(X,E,B),qe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){let le=B.cameras;if(k.length>0)for(let Se=0,Ie=le.length;Se<Ie;Se++){let Re=le[Se];zo(q,k,E,Re)}Oe&&ye.render(E);for(let Se=0,Ie=le.length;Se<Ie;Se++){let Re=le[Se];Js(m,E,Re,Re.viewport)}}else k.length>0&&zo(q,k,E,B),Oe&&ye.render(E),Js(m,E,B);C!==null&&I===0&&(Ee.updateMultisampleRenderTarget(C),Ee.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(T,E,B),he.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],qe===!0&&oe.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ks(E,B,X,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ze.intersectsSprite(E)){q&&Pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4($);let Se=F.update(E),Ie=E.material;Ie.visible&&m.push(E,Se,Ie,X,Pe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ze.intersectsObject(E))){let Se=F.update(E),Ie=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pe.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Pe.copy(Se.boundingSphere.center)),Pe.applyMatrix4(E.matrixWorld).applyMatrix4($)),Array.isArray(Ie)){let Re=Se.groups;for(let Ve=0,We=Re.length;Ve<We;Ve++){let Ne=Re[Ve],it=Ie[Ne.materialIndex];it&&it.visible&&m.push(E,Se,it,X,Pe.z,Ne)}}else Ie.visible&&m.push(E,Se,Ie,X,Pe.z,null)}}let le=E.children;for(let Se=0,Ie=le.length;Se<Ie;Se++)Ks(le[Se],B,X,q)}function Js(E,B,X,q){let k=E.opaque,le=E.transmissive,Se=E.transparent;p.setupLightsView(X),qe===!0&&oe.setGlobalState(T.clippingPlanes,X),q&&be.viewport(R.copy(q)),k.length>0&&Qn(k,B,X),le.length>0&&Qn(le,B,X),Se.length>0&&Qn(Se,B,X),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function zo(E,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new On(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Sr:li,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let le=p.state.transmissionRenderTarget[q.id],Se=q.viewport||R;le.setSize(Se.z*T.transmissionResolutionScale,Se.w*T.transmissionResolutionScale);let Ie=T.getRenderTarget(),Re=T.getActiveCubeFace(),Ve=T.getActiveMipmapLevel();T.setRenderTarget(le),T.getClearColor(O),W=T.getClearAlpha(),W<1&&T.setClearColor(16777215,.5),T.clear(),Oe&&ye.render(X);let We=T.toneMapping;T.toneMapping=Pi;let Ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),qe===!0&&oe.setGlobalState(T.clippingPlanes,q),Qn(E,X,q),Ee.updateMultisampleRenderTarget(le),Ee.updateRenderTargetMipmap(le),Be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let _t=0,Nt=B.length;_t<Nt;_t++){let Et=B[_t],yt=Et.object,ze=Et.geometry,Rt=Et.material,ct=Et.group;if(Rt.side===gn&&yt.layers.test(q.layers)){let yn=Rt.side;Rt.side=fn,Rt.needsUpdate=!0,$s(yt,X,q,ze,Rt,ct),Rt.side=yn,Rt.needsUpdate=!0,it=!0}}it===!0&&(Ee.updateMultisampleRenderTarget(le),Ee.updateRenderTargetMipmap(le))}T.setRenderTarget(Ie,Re,Ve),T.setClearColor(O,W),Ne!==void 0&&(q.viewport=Ne),T.toneMapping=We}function Qn(E,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let k=0,le=E.length;k<le;k++){let Se=E[k],Ie=Se.object,Re=Se.geometry,Ve=Se.group,We=Se.material;We.allowOverride===!0&&q!==null&&(We=q),Ie.layers.test(X.layers)&&$s(Ie,B,X,Re,We,Ve)}}function $s(E,B,X,q,k,le){E.onBeforeRender(T,B,X,q,k,le),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(T,B,X,q,E,le),k.transparent===!0&&k.side===gn&&k.forceSinglePass===!1?(k.side=fn,k.needsUpdate=!0,T.renderBufferDirect(X,B,q,k,E,le),k.side=Ei,k.needsUpdate=!0,T.renderBufferDirect(X,B,q,k,E,le),k.side=gn):T.renderBufferDirect(X,B,q,k,E,le),E.onAfterRender(T,B,X,q,k,le)}function Vo(E,B,X){B.isScene!==!0&&(B=ie);let q=Y.get(E),k=p.state.lights,le=p.state.shadowsArray,Se=k.state.version,Ie=Z.getParameters(E,k.state,le,B,X),Re=Z.getProgramCacheKey(Ie),Ve=q.programs;q.environment=E.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(E.isMeshStandardMaterial?Ae:Ye).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",j),Ve=new Map,q.programs=Ve);let We=Ve.get(Re);if(We!==void 0){if(q.currentProgram===We&&q.lightsStateVersion===Se)return Yh(E,Ie),We}else Ie.uniforms=Z.getUniforms(E),E.onBeforeCompile(Ie,T),We=Z.acquireProgram(Ie,Re),Ve.set(Re,We),q.uniforms=Ie.uniforms;let Ne=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=oe.uniform),Yh(E,Ie),q.needsLights=sp(E),q.lightsStateVersion=Se,q.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.directionalShadowMap.value=k.state.directionalShadowMap,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotShadowMap.value=k.state.spotShadowMap,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMap.value=k.state.pointShadowMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=We,q.uniformsList=null,We}function qh(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Yh(E,B){let X=Y.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function np(E,B,X,q,k){B.isScene!==!0&&(B=ie),Ee.resetTextureUnits();let le=B.fog,Se=q.isMeshStandardMaterial?B.environment:null,Ie=C===null?T.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ps,Re=(q.isMeshStandardMaterial?Ae:Ye).get(q.envMap||Se),Ve=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,We=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!X.morphAttributes.position,it=!!X.morphAttributes.normal,_t=!!X.morphAttributes.color,Nt=Pi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Nt=T.toneMapping);let Et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,yt=Et!==void 0?Et.length:0,ze=Y.get(q),Rt=p.state.lights;if(qe===!0&&(J===!0||E!==v)){let ln=E===v&&q.id===M;oe.setState(q,E,ln)}let ct=!1;q.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Rt.state.version||ze.outputColorSpace!==Ie||k.isBatchedMesh&&ze.batching===!1||!k.isBatchedMesh&&ze.batching===!0||k.isBatchedMesh&&ze.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ze.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ze.instancing===!1||!k.isInstancedMesh&&ze.instancing===!0||k.isSkinnedMesh&&ze.skinning===!1||!k.isSkinnedMesh&&ze.skinning===!0||k.isInstancedMesh&&ze.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ze.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ze.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ze.instancingMorph===!1&&k.morphTexture!==null||ze.envMap!==Re||q.fog===!0&&ze.fog!==le||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==oe.numPlanes||ze.numIntersection!==oe.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==We||ze.morphTargets!==Ne||ze.morphNormals!==it||ze.morphColors!==_t||ze.toneMapping!==Nt||ze.morphTargetsCount!==yt)&&(ct=!0):(ct=!0,ze.__version=q.version);let yn=ze.currentProgram;ct===!0&&(yn=Vo(q,B,k));let js=!1,Mn=!1,Xr=!1,It=yn.getUniforms(),Un=ze.uniforms;if(be.useProgram(yn.program)&&(js=!0,Mn=!0,Xr=!0),q.id!==M&&(M=q.id,Mn=!0),js||v!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),It.setValue(L,"projectionMatrix",E.projectionMatrix),It.setValue(L,"viewMatrix",E.matrixWorldInverse);let un=It.map.cameraPosition;un!==void 0&&un.setValue(L,ge.setFromMatrixPosition(E.matrixWorld)),Le.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&It.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Mn=!0,Xr=!0)}if(k.isSkinnedMesh){It.setOptional(L,k,"bindMatrix"),It.setOptional(L,k,"bindMatrixInverse");let ln=k.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),It.setValue(L,"boneTexture",ln.boneTexture,Ee))}k.isBatchedMesh&&(It.setOptional(L,k,"batchingTexture"),It.setValue(L,"batchingTexture",k._matricesTexture,Ee),It.setOptional(L,k,"batchingIdTexture"),It.setValue(L,"batchingIdTexture",k._indirectTexture,Ee),It.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&It.setValue(L,"batchingColorTexture",k._colorsTexture,Ee));let Nn=X.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ne.update(k,X,yn),(Mn||ze.receiveShadow!==k.receiveShadow)&&(ze.receiveShadow=k.receiveShadow,It.setValue(L,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Un.envMap.value=Re,Un.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Un.envMapIntensity.value=B.environmentIntensity),Mn&&(It.setValue(L,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&ip(Un,Xr),le&&q.fog===!0&&K.refreshFogUniforms(Un,le),K.refreshMaterialUniforms(Un,q,V,Q,p.state.transmissionRenderTarget[E.id]),Cr.upload(L,qh(ze),Un,Ee)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cr.upload(L,qh(ze),Un,Ee),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&It.setValue(L,"center",k.center),It.setValue(L,"modelViewMatrix",k.modelViewMatrix),It.setValue(L,"normalMatrix",k.normalMatrix),It.setValue(L,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let ln=q.uniformsGroups;for(let un=0,Ql=ln.length;un<Ql;un++){let gs=ln[un];Ce.update(gs,yn),Ce.bind(gs,yn)}}return yn}function ip(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function sp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,X){let q=Y.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=B,Y.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let X=Y.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let rp=L.createFramebuffer();this.setRenderTarget=function(E,B=0,X=0){C=E,S=B,I=X;let q=!0,k=null,le=!1,Se=!1;if(E){let Re=Y.get(E);if(Re.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Re.__webglFramebuffer===void 0)Ee.setupRenderTarget(E);else if(Re.__hasExternalTextures)Ee.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ne=E.depthTexture;if(Re.__boundDepthTexture!==Ne){if(Ne!==null&&Y.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(E)}}let Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);let We=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[B])?k=We[B][X]:k=We[B],le=!0):E.samples>0&&Ee.useMultisampledRTT(E)===!1?k=Y.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?k=We[X]:k=We,R.copy(E.viewport),D.copy(E.scissor),U=E.scissorTest}else R.copy(ae).multiplyScalar(V).floor(),D.copy(fe).multiplyScalar(V).floor(),U=nt;if(X!==0&&(k=rp),be.bindFramebuffer(L.FRAMEBUFFER,k)&&q&&be.drawBuffers(E,k),be.viewport(R),be.scissor(D),be.setScissorTest(U),le){let Re=Y.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,X)}else if(Se){let Re=B;for(let Ve=0;Ve<E.textures.length;Ve++){let We=Y.get(E.textures[Ve]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ve,We.__webglTexture,X,Re)}}else if(E!==null&&X!==0){let Re=Y.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(E,B,X,q,k,le,Se,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re){be.bindFramebuffer(L.FRAMEBUFFER,Re);try{let Ve=E.textures[Ie],We=Ve.format,Ne=Ve.type;if(!Le.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&X>=0&&X<=E.height-k&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),L.readPixels(B,X,q,k,xe.convert(We),xe.convert(Ne),le))}finally{let Ve=C!==null?Y.get(C).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,q,k,le,Se,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Re=Re[Se]),Re)if(B>=0&&B<=E.width-q&&X>=0&&X<=E.height-k){be.bindFramebuffer(L.FRAMEBUFFER,Re);let Ve=E.textures[Ie],We=Ve.format,Ne=Ve.type;if(!Le.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),L.readPixels(B,X,q,k,xe.convert(We),xe.convert(Ne),0);let _t=C!==null?Y.get(C).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,_t);let Nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await uu(L,Nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,it),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.deleteBuffer(it),L.deleteSync(Nt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,X=0){let q=Math.pow(2,-X),k=Math.floor(E.image.width*q),le=Math.floor(E.image.height*q),Se=B!==null?B.x:0,Ie=B!==null?B.y:0;Ee.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Se,Ie,k,le),be.unbindTexture()};let op=L.createFramebuffer(),ap=L.createFramebuffer();this.copyTextureToTexture=function(E,B,X=null,q=null,k=0,le=null){le===null&&(k!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=k,k=0):le=0);let Se,Ie,Re,Ve,We,Ne,it,_t,Nt,Et=E.isCompressedTexture?E.mipmaps[le]:E.image;if(X!==null)Se=X.max.x-X.min.x,Ie=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ve=X.min.x,We=X.min.y,Ne=X.isBox3?X.min.z:0;else{let Nn=Math.pow(2,-k);Se=Math.floor(Et.width*Nn),Ie=Math.floor(Et.height*Nn),E.isDataArrayTexture?Re=Et.depth:E.isData3DTexture?Re=Math.floor(Et.depth*Nn):Re=1,Ve=0,We=0,Ne=0}q!==null?(it=q.x,_t=q.y,Nt=q.z):(it=0,_t=0,Nt=0);let yt=xe.convert(B.format),ze=xe.convert(B.type),Rt;B.isData3DTexture?(Ee.setTexture3D(B,0),Rt=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ee.setTexture2DArray(B,0),Rt=L.TEXTURE_2D_ARRAY):(Ee.setTexture2D(B,0),Rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),yn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),js=L.getParameter(L.UNPACK_SKIP_PIXELS),Mn=L.getParameter(L.UNPACK_SKIP_ROWS),Xr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Et.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Et.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),L.pixelStorei(L.UNPACK_SKIP_ROWS,We),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne);let It=E.isDataArrayTexture||E.isData3DTexture,Un=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let Nn=Y.get(E),ln=Y.get(B),un=Y.get(Nn.__renderTarget),Ql=Y.get(ln.__renderTarget);be.bindFramebuffer(L.READ_FRAMEBUFFER,un.__webglFramebuffer),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ql.__webglFramebuffer);for(let gs=0;gs<Re;gs++)It&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,k,Ne+gs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Y.get(B).__webglTexture,le,Nt+gs)),L.blitFramebuffer(Ve,We,Se,Ie,it,_t,Se,Ie,L.DEPTH_BUFFER_BIT,L.NEAREST);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Y.has(E)){let Nn=Y.get(E),ln=Y.get(B);be.bindFramebuffer(L.READ_FRAMEBUFFER,op),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,ap);for(let un=0;un<Re;un++)It?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nn.__webglTexture,k,Ne+un):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Nn.__webglTexture,k),Un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ln.__webglTexture,le,Nt+un):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ln.__webglTexture,le),k!==0?L.blitFramebuffer(Ve,We,Se,Ie,it,_t,Se,Ie,L.COLOR_BUFFER_BIT,L.NEAREST):Un?L.copyTexSubImage3D(Rt,le,it,_t,Nt+un,Ve,We,Se,Ie):L.copyTexSubImage2D(Rt,le,it,_t,Ve,We,Se,Ie);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Un?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Rt,le,it,_t,Nt,Se,Ie,Re,yt,ze,Et.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,le,it,_t,Nt,Se,Ie,Re,yt,Et.data):L.texSubImage3D(Rt,le,it,_t,Nt,Se,Ie,Re,yt,ze,Et):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,it,_t,Se,Ie,yt,ze,Et.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,it,_t,Et.width,Et.height,yt,Et.data):L.texSubImage2D(L.TEXTURE_2D,le,it,_t,Se,Ie,yt,ze,Et);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,js),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xr),le===0&&B.generateMipmaps&&L.generateMipmap(Rt),be.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&Ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ee.setTextureCube(E,0):E.isData3DTexture?Ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ee.setTexture2DArray(E,0):Ee.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){S=0,I=0,C=null,be.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var wx={oval:[[0,.02],[.09,.61],[.26,.89],[.5,1],[.74,.89],[.91,.61],[1,.02]],leg:[[0,.01],[.035,.6],[.09,.74],[.47,.89],[.81,1],[.94,.98],[1,.46]],sleeve:[[0,.63],[.05,.8],[.6,.95],[.78,1],[.91,.93],[.98,.56],[1,.02]],coat:[[0,.998],[.035,1],[.22,.976],[.45,.87],[.74,1],[.85,1.04],[.94,.92],[1,.41]],blouse:[[0,1],[.12,1.02],[.42,.76],[.69,.95],[.85,1],[.94,.89],[1,.39]],skirt:[[0,1],[.04,1],[.7,.78],[.89,.73],[1,.63]],boot:[[0,.69],[.12,.97],[.35,1],[.57,.98],[.76,.86,-.12],[.98,.72,-.39],[1,.34,-.38]],head:[[0,.33,.46],[.055,.58,.32],[.19,.78,.15],[.43,.98,.02],[.62,1,0],[.83,.94,-.02],[.97,.73,-.08],[1,.45,-.07]],fringe:[[0,.74,-.21],[.15,.96,-.07],[.43,1,0],[.74,.86,0],[.94,.55,0],[1,.09,0]],case:[[0,.8],[.1,.98],[.2,1],[.85,1],[.97,.91],[1,.67]]};function Tx(n){let e=wx[n],t=n==="head"?12:n==="case"?6:8,i=new oi,s=[],r=[],o=[];for(let a=0;a<e.length;a++){let[l,c,h=0]=e[a];for(let f=0;f<=t;f++){let d=(f/t-.5)*tt,u=Math.cos(d),g=Math.sin(d),x=y=>n==="case"?Math.sign(y)*Math.pow(Math.abs(y),.32):y,m=x(g)*c,p=x(u)*c+h,w=l;if(n==="head"&&(p+=Math.max(u,0)**28*(a===3?.208:a===2?.06:.015)),n==="fringe"&&(w-=(Math.max(0,-u)*.99+.48*(1-u*u)+.15*Math.pow(Math.sin(3*d+.2),2))*(1-l),p+=u*.07*Math.sin(d*3+.4)*(1-l)),s.push(m,w-.5,p),r.push(.5+d*.268,1-l),a&&f){let y=a*(t+1)+f;o.push(y-t-2,y-t-1,y,y-t-2,y,y-1)}}}return i.setAttribute("position",new Tn(s,3)),i.setAttribute("uv",new Tn(r,2)),i.setIndex(o),i.computeVertexNormals(),i}function Yu(n,e,t){let i=new Map,s=new Mt,r=[0,1,2,3].map(a=>{let l=Ms["face"+a];return new St(l.x/4096,l.y/vi,l.w/4096,l.h/vi)}),o=new nn({side:gn,uniforms:{sheet:{value:e},heads:{value:r},weather:t},vertexShader:`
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
 uniform vec4 heads[4],weather;
 void main(){
   vec3 n=normalize(vNormal),v=normalize(vLook),c=paintV.rgb;
   if(paintV.a>=0.){
     vec4 box=heads[int(paintV.a+.1)];
     vec2 st=vec2(.5+(coord.x-.5)*.95,coord.y);
     vec3 face=texture2D(sheet,box.xy+clamp(st,.01,.985)*box.zw).rgb;
     c=mix(c,face,1.-smoothstep(.34,.433,abs(coord.x-.5)));
   }
   vec3 panel=normalize(cross(dFdx(vLook),dFdy(vLook)));
   n=normalize(mix(n,panel,.64));
   float direct=dot(n,normalize(vec3(-.8,.62,-.35)));
   float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
   vec3 amb=weather.x<1.5?vec3(.8,.77,.78):weather.x>2.5?vec3(.55,.47,.58):vec3(.756,.6,.55);
   if(weather.w>.5)amb=vec3(.79,.7,.65);
   c*=amb+vec3(.43,.355,.22)*floor(max(direct,0.)*4.+.28)*.25+.08*n.y;
   if(paintV.a<0.){
    float folds=sin(44.*coord.y+2.*sin(13.*coord.x))+sin(77.*coord.y+sin(33.*coord.x));
    c*=1.+.064*folds;
   }
   c+=rim*vec3(.132,.086,.043)+vec3(.015,.009,.019);
   c=floor(c*51.+.5)/51.;
   gl_FragColor=vec4(mix(c,vec3(.43,.35,.54),min(.45,length(vLook)*.0034)),1.);
 }`});return a=>{for(let[l,c]of i)c.mesh.count=0;for(let[l,c]of a.parts){if(!c.n)continue;let h=i.get(l);if(!h||h.cap<c.n){h&&(n.remove(h.mesh),h.mesh.dispose(),h.mesh.geometry.dispose());let u=2**Math.ceil(Math.log2(Math.max(32,c.n))),g=Tx(l),x=new Ri(new Float32Array(u*4),4).setUsage(Tr);g.setAttribute("paint",x);let m=new Ds(g,o,u);m.frustumCulled=!1,m.instanceMatrix.setUsage(Tr),n.add(m),h={mesh:m,paint:x,cap:u},i.set(l,h)}let{mesh:f,paint:d}=h;f.count=c.n;for(let u=0;u<c.n;u++){let[g,x,m,p,w,y,T,A,S,I,C,M,v,R]=c[u];s.set(p,T,I,g,w,A,C,x,y,S,M,m,0,0,0,1),f.setMatrixAt(u,s),d.setXYZW(u,(v>>16)/255,(v>>8&255)/255,(v&255)/255,R)}f.instanceMatrix.needsUpdate=d.needsUpdate=!0}}}var Xu=[15787725,12139054,1578526,10053446,15062471,14129974,1726295,8922681,4150647,15577742,15588546,2700859],qu=[2168090,3154210,4269602,1577755,2431520],Ex=[15051651,14459e3,13470301,14524533];function Di(n,e){return n.id=e,n.look=(e*7+Math.floor(e/7))%4,n.top=Xu[(e*7+Math.floor(e/5))%Xu.length],n.pants=[3155249,3555932,11770501,2897214,6058634][e%5],n.hair=qu[e%qu.length],n.face=Ex[n.look],n}function is(n,e,t,i,s){let{x:r,z:o,s:a,phase:l,top:c,pants:h,hair:f,face:d,look:u,id:g}=e,x=e.pose==="kneel",m=e.pose==="cheer",p=e.pose==="cook",w=e.pose==="snack",y=(s+(e.delay||0))%5.6,T=m?rt((y-.66)/.66):0,A=T*(1-T)*1.2,S=m?rt(Math.min((y-.33)*2.9,(2.08-y)*2.4)):0,I=e.base||0,C=I+A,M=e.angle??(e.dir>0?0:Math.PI),v=Math.cos(M),R=Math.sin(M),D=u%2===0,U=!x&&!p&&!w&&D&&(e.skirt??g%3!==0),O=t<15,W=t<7.5,H=!e.pose,Q=x||e.pose==="photo",V=e.pose==="model",te=H?Math.sin(l):0,pe=2/Math.PI*Math.asin(te)*(e.reach??.29),ae=(H?.018:.012)*Math.sin(s*1.82+g)+(H?0:.018*Math.sin(g)),fe=x?-.584+ae*.54:H?.026*(1-te*te):ae*.31,nt=1+ae*.24,Ze=D?.186:.221,qe=!x&&!p&&!m&&g%4===1,J=g%4?15524563:3221297,$=(Y,Ee,Ye)=>[r+a*(v*Y+R*Ye),C+Ee*a,o+a*(v*Ye-R*Y)],ge=Math.cos(i),Pe=Math.sin(i);function ie(Y,Ee,Ye,Ae,b,_,F,Z,K=-1,z=null,Me=0){var j;let[oe,ce,ye]=$(Ee,Ye,Ae),ne=Math.cos(M+Me),de=0,De=-Math.sin(M+Me),xe=0,he=_*a,Ce=0;if(z){let[we,Ge,ft]=$(...z);xe=(we-oe)*2,he=(Ge-ce)*2,Ce=(ft-ye)*2;let et=(ne*xe+De*Ce)/Math.max(1e-5,xe*xe+he*he+Ce*Ce);ne-=xe*et,de=-he*et,De-=Ce*et;let qt=Math.hypot(ne,de,De)||1;ne/=qt,de/=qt,De/=qt}if(!n.gpuPeople||t>19){let we=v*ge-R*Pe,Ge=Math.hypot(b*we,F*(R*ge+v*Pe))*a,ft=K>=0&&we>.59,et=ge,qt=0,vn=Pe;if(z){let Qn=xe*ge+Ce*Pe,$s=Math.hypot(he,Qn)||1;et*=he/$s,qt=-Qn/$s,vn*=he/$s}let Wr=Y==="blouse"||Y==="coat",Ks=.43*a*Math.hypot(F*we,b*(R*ge+v*Pe))+(Y==="skirt"?.042:Wr?.024:Y==="fringe"?.038:K>=0?.028:0);if(z&&O){let Qn=Math.hypot(et,qt)||1;et/=Qn,qt/=Qn}let Js=Ge*(z?1.06:1),zo=ft?"portrait"+K:Y==="fringe"?"fringeMask":Y==="skirt"?"skirtMask":Wr?"torsoMask":Y==="case"?"white":z?"sleeveMask":"roundMask";n.q(oe-Pe*Ks,ce,ye+ge*Ks,et*Js,qt*Js,vn*Js,-xe,-he,-Ce,zo,ft?15457998:Z);return}let N=Math.hypot(xe,he,Ce)||1,re=b*a*.5,ue=F*a*.5/N,_e=n.parts.get(Y);_e||(_e=[],_e.n=0,n.parts.set(Y,_e));let ee=_e[j=_e.n++]??(_e[j]=new Float32Array(14));ee[0]=oe,ee[1]=ce,ee[2]=ye,ee[3]=ne*re,ee[4]=de*re,ee[5]=De*re,ee[6]=xe,ee[7]=he,ee[8]=Ce,ee[9]=(de*Ce-De*he)*ue,ee[10]=(De*xe-ne*Ce)*ue,ee[11]=(ne*he-de*xe)*ue,ee[12]=Z,ee[13]=K}function Oe(Y,Ee,Ye,Ae,b,_=Ae){ie(Y,(Ee[0]+Ye[0])/2,(Ee[1]+Ye[1])/2,(Ee[2]+Ye[2])/2,Ae,0,_,b,-1,Ye)}if(n.floor(r,I+.052,o,1.05*a,.82*a,"shade",16777215,.93-A),O){let Y=1.02*a;n.q(r+.31*Y,I+.039,o+.41*Y,.61,0,-.38,.85*Y,0,1.26*Y,"cast",16777215,.48-A*.58)}n.floor(r-.17,I+.048,o+.21,1.54*a,1.89*a,"shade",16777215,.44);let Ut=1.387+fe,L=.909+fe,ot=1.477+fe;if(ie(D?"blouse":"coat",ae,1.148+fe,0,Ze*2,.622,.302*nt,c),ie("oval",0,L-.008,0,D?.355:.35,.219,.246,U?c:h),U&&ie("skirt",0,.73+fe+(m?.056:0),0,.48,m?.423:.542,.37,g%2?c:h),O&&g%4===0&&ie("case",ae,1.004+fe,0,Ze*1.94,.038,.308,5847345),O&&p){ie("case",ae,1.047+fe,.149,.35,.58,.054,1384505);for(let Y of[-1,1])Oe("case",[Y*.131,1.31,.154],[Y*.129,1.45,.081],.038,1582654);ie("case",0,1.697+fe,.01,.231,.065,.279,12987683)}if(x&&O&&(ie("case",.219,1.006+fe,-.03,.119,.213,.31,5978412),Oe("case",[.239,1.123+fe,-.08],[-.12,1.414+fe,-.129],.033,10318934)),O&&m&&D&&(ie("case",ae,.971+fe,0,.36,.075,.294,d),ie("case",ae,.914+fe,0,.37,.058,.308,2693664),ie("case",ae,.916+fe,.157,.083,.055,.017,15843447)),O&&m&&!D)for(let Y=-3;Y<=3;Y++)ie("oval",Y*.027,1.342+fe+Math.abs(Y)*.024,.161,.031,.032,.024,16768920);ie("oval",ae,ot,0,.132,.216,.124,d);let Be=H?ae*10:Math.sin(s*.96+g)*.086;if(ie("head",ae,1.612+fe,.022,.202,.252,.221,d,u,null,Be),ie("fringe",ae,1.735+fe,-.009,.224,.145,.26,f,-1,null,Be),ie("oval",ae,1.64+fe,-.058,.211,.253,.19,f),D?(ie("oval",ae,1.485+fe,-.109,.249,.431,.19,f),g%3===0&&ie("oval",ae,1.742+fe,-.114,.132,.145,.146,f)):g%4===3&&(ie("fringe",ae,1.741+fe,0,.236,.106,.26,c),ie("oval",ae,1.699+fe,.128,.207,.022,.153,c)),O){if(g%7===2&&!m&&!p){for(let Y of[-1,1])ie("case",ae+Y*.042,1.631+fe,.135,.082,.046,.012,2367532);ie("case",ae,1.641+fe,.146,.035,.009,.009,13151350)}ie("oval",ae,ot-.051,0,.204,.054,.182,g%3?c:15720122);for(let Y of[-1,1])ie("oval",ae+Y*.092,1.601+fe,0,.033,.061,.04,d),D&&ie("oval",ae+Y*.1,1.561+fe,.015,.016,.031,.016,16764552),W&&D&&ie("oval",ae+Y*.093,1.56+fe,-.027,.055,.271,.121,f);if(g%5===2)for(let Y=0;Y<5;Y++)ie("oval",ae,1.37+fe-.088*Y,.125,.014,.014,.012,15191955)}if(qe&&(ie("case",0,1.195+fe,-.192,.332,.428,.194,2697266),ie("case",0,1.09+fe,-.29,.27,.18,.075,5064265),O))for(let Y of[-1,1])Oe("case",[.153*Y,1.054+fe,.116],[.139*Y,1.43+fe,.09],.035,3221558,.058);let Le=(s*.151+g*.313)%1,be=x?.88+.12*Math.cos(s*1.8):Q?rt(Math.min((Le-.09)*5,(.93-Le)*6)):V?.5+.5*Math.sin(s*.7+g):0,Qe;for(let Y of[-1,1]){let Ee=(H?.092:.119+.027*Math.sin(g*5))*Y,Ye=Y*(H?pe:e.pose==="ride"||e.pose==="turn"?0:.084*Math.sin(g)),Ae=H?Math.max(0,Y*Math.cos(l))*.127:0,b=[Ee,.082+Ae+(Y>0?A*.44:0),Ye-(Y>0?A*.87:0)],_=[Ee,.48+Ae*.46+fe,U?Ye*.25+.018+Ae*.27:Ye*.48+.041+Ae*.69];if(x?(b[2]=Y>0?.244:-.34,_[1]=Y>0?.518:.099,_[2]=Y>0?.38:.053):m&&Y===(g%2?1:-1)&&(b[1]+=.33*S,b[2]=.114*S,_[1]+=.248*S,_[2]+=.32*S),U?m&&Oe("leg",_,[Ee,.764+fe,0],.143,d,.16):Oe("leg",[Ee,_[1]-.056,_[2]],[.094*Y,L+.035,0],D?.163:.177,h,.187),Oe("leg",b,[Ee,_[1]+.065,_[2]],U?.113:.148,U?d:h,U?.119:.16),ie("boot",Ee,b[1]-.011,b[2]+.055,.127,.137,.272,J),O){ie("oval",Ee,b[1]-.053,b[2]+.055,.134,.051,.285,14800839);let[ce,,ye]=$(...b);n.floor(ce,I+.055,ye,.39,.41,"shade",16777215,.7-A)}let F=Ze*Y+ae,Z=[F,Ut,0],K=[F*1.14,1.101+fe,-Ye*.52-.039],z=[F*1.125,.827+fe,-Ye*.84+.072];if(m){if(K=[Y*(.233+.152*S),1.106+.5*S+fe,.082],z=[Y*(.238+.273*S),.858+1.015*S+fe,.128],S>.94&&O)for(let ce of[-1,1])Oe("sleeve",[z[0]+.016*ce,z[1]+.021,.133],[z[0]+.038*ce,z[1]+.119,.138],.018,d)}else if(p){let ce=Math.sin(s*3+g);K=[Y*.227,1.19,.19],z=[Y*.156+.056*ce,1.118+(Y===1?.063*ce:.05),.428],Y===1&&(Oe("case",z,[.18+.13*ce,.95,.598],.02,9594677),ie("oval",.18+.13*ce,.961,.598,.081,.051,.094,10982260))}else if(w){let ce=rt(.45+Math.sin(g+s*1.8));if(K=[Y*.254,1.089,.099],z=Y===1?[.127,1.202+ce*.29,.339-ce*.106]:[-.083,1.13,.356],Y===1){let ye=[.044,z[1]+.06,z[2]-.054];Oe("case",z,ye,.017,16769714),ie("oval",...ye,.053,.05,.053,16030760)}else ie("case",-.067,1.178,.361,.159,.125,.122,16772311)}else if(Q)K=[F*1.02,1.12+.213*be+fe,.148+.104*be],z=[Y*.055,1.209+.349*be+fe,.312+.139*be],Qe=[0,z[1]+.029,z[2]+.019];else if(e.pose==="relax"&&Y===1)K=[.308,1.139,.022],z=[.177,.94,.102];else if(V&&Y===1&&(K=[.337,1.167+.105*be,.084],z=[.306,1.42+.11*be,.14],O))for(let ce of[-1,1])Oe("sleeve",[.306+ce*.015,z[1]+.026,.14],[.31+ce*.04,z[1]+.11,.14],.018,d);let Me=D?.104:.124,oe=m&&D||x;if(Oe("sleeve",K,[Z[0],Z[1]+.04,Z[2]],Me*1.13,oe?d:c),Oe("leg",z,[K[0],K[1]+(z[1]>K[1]?-.031:.036),K[2]],Me*.877,g%3===1&&!e.pose?c:d),ie("oval",...z,.079,.115,.086,d),!e.pose&&!qe&&Y===1&&g%3===2){let[ce,ye,ne]=z;if(ie("case",ce+.052,ye-.284,ne,.178,.316,.335,g%2?14195023:15260362),O)for(let de of[-1,1])Oe("case",[ce+.05,ye-.136,ne+de*.089],z,.016,5320744)}}if(Qe){let[Y,Ee,Ye]=Qe;if(ie("case",Y,Ee,Ye,.112,.181,.024,1973032),ie("case",Y,Ee,Ye-.015,.086,.153,.005,7575741),ie("case",Y,Ee-.042,Ye-.018,.085,.054,.004,4345205),ie("oval",Y,Ee-.052,Ye-.021,.018,.018,.003,16772554),ie("oval",Y+.018,Ee+.056,Ye+.011,.033,.032,.016,3753810),x?y>.97&&y<1.13:Le>.56&&Le<.583){let[Ae,b,_]=$(Y,Ee+.05,Ye+.039);n.sprite(Ae,b,_,.7,.7,i,"halo",15923967,.84)}}}var Ax=2*Math.PI;function ss(n,e){let t=0;return{legs:n.map(([s,r,o],a)=>{let[l,c]=n[(a+1)%n.length],h=l-s,f=c-r,d=Math.hypot(h,f),u=d/(o||e),g={x:s,z:r,dx:h,dz:f,belt:o,length:d,time:u,start:t,angle:Math.atan2(h,f)};return t+=u+.86,g}),duration:t}}function Ir(n,e){let{legs:t,duration:i}=n.path,s=(e+n.offset)%i;for(let r=0;r<t.length;r++){let o=t[r],a=s-o.start;if(a>=o.time+.86&&r<t.length-1)continue;let l=Math.min(1,a/o.time);if(n.x=o.x+l*o.dx,n.z=o.z+l*o.dz,n.angle=o.angle,n.pose=o.belt?"ride":null,a>=o.time){let h=t[(r+1)%t.length].angle-o.angle,f=(a-o.time)/.86;n.angle+=Math.atan2(Math.sin(h),Math.cos(h))*f*f*(3-2*f),n.pose="turn"}let c=Math.max(1,Math.round(o.length/(1.16*n.s)));n.phase=l*c*Ax,n.reach=o.length/(4*c*n.s);return}}var zn=_s[2],Kn=Pt(...zn.point(20.5+2*6.9,5.64),zn.a+Math.PI),Ul=16373412,Pr=2168349,To=9601400,Zu=12591138,Cx=16764505;function mh(n){let[e,t]=Kn.inverse(n.x,n.z);return Math.abs(e)<3.2&&t>=1.54&&t<6.78&&Math.cos(n.yaw-Kn.a)>.53}var Ku=()=>Kn.point(0,6.36),Ju=[["\u5496\u55B1\u9B5A\u86CB\u6A94","\u6F22\u53E3\u9053 \xB7 \u5275\u4F5C\u5834\u666F",...Kn.point(-.16,5.12),Kn.a+.03,.103],["\u9713\u8679\u8857\u89D2","\u6F22\u53E3\u9053 \xB7 \u5275\u4F5C\u5834\u666F",...zn.point(15.5,-.18),zn.a+1.58,.118]];function $u(n,e){let[t,i]=Kn.inverse(n,e);return Math.abs(t)<3.44&&i>-1.68&&i<1.54}function nf(){me("fishSign",480,114,(n,e,t)=>{P(n,gt(n,t,"#4d0d13","#c0231a","#660e0d"),0,0,e,t);for(let i of[4,9])n.strokeStyle="#ffc456",n.lineWidth=2,n.strokeRect(i,i,e-2*i,t-2*i);n.shadowColor="#ffb42e",n.shadowBlur=8,Fe(n,"#fff2a8","\u6E2F \u5F0F \u5496 \u55B1 \u9B5A \u86CB",e/2,46,51,e-154),Fe(n,"#ffd79a","C U R R Y    F I S H    B A L L S",e/2,87,18,e-72)}),me("menuHK",150,202,(n,e,t)=>{P(n,"#ffe0a0",0,0,e,t),P(n,"#bd1914",3,3,e-6,42),Fe(n,"#ffdfa2","\u5C0F \u98DF",75,25,31,127),["\u9B5A\u86CB   $12","\u71D2\u8CE3   $15","\u725B\u4E38   $18","\u9B5A\u8089   $16"].forEach((i,s)=>Fe(n,"#7e1c19",i,75,66+36*s,24,120))}),me("orb",56,56,n=>{let e=n.createRadialGradient(38,17,1,32,28,30);for(let[t,i]of[[0,"#fff8b8"],[.35,"#ffbc3f"],[.78,"#c76216"],[1,"#692311"]])e.addColorStop(t,i);Xe(n,e,28,28,27)}),me("steam",96,128,n=>{let e=mt(48);for(let t=0;t<21;t++)ut(n,"#ffedda25",40+e()*25+Math.sin(t)*9,e()*93+16,12+e()*14,1.5)}),me("cafeFront",384,224,n=>{let e=mt(645);P(n,gt(n,224,"#332437","#a5654d","#e0a469","#251b29"),0,0,384,224);for(let t=0;t<4;t++){let i=96*t;P(n,"#815845",i+2,37,94,97);for(let s=0;s<3;s++){P(n,"#ffca6f",i+s*30+7,41,25,33);for(let r=0;r<4;r++)P(n,"#b04026",i+s*30+10,48+r*6,14+e()*6,3)}ut(n,"#ffcc66ad",i+45,36,63),P(n,"#ffecae",i+9,23,73,4);for(let s=0;s<2;s++){let r=i+22+s*42;Xe(n,"#38222b",r,95+e()*9,10),He(n,["#2e3440","#5c2e2d","#704938","#3a2b38"][s+t&3],r-8,107,r+9,106,r+19,142,r-16,142),P(n,"#832b20",r-19,128,39,19),P(n,"#f46f30",r-19,128,39,3)}P(n,"#201925",i,0,6,160),He(n,"#fff6d71c",i+57,1,i+81,1,i+37,149,i+14,149)}for(let t of[10,78,145])P(n,"#341c25",0,t,384,5);P(n,"#1b5554",0,155,384,69);for(let t=0;t<384;t+=12)P(n,"#2b7472",t,156,9,66);Lt(n,14,e)}),me("grilleHK",256,168,n=>{P(n,gt(n,168,"#38242c","#ad8876","#423243"),0,0,256,168);for(let e=0;e<28;e++)P(n,"#201723",0,e*6,256,1.7),P(n,"#e2c29473",0,e*6+1.7,256,.93);for(let e of[12,221])P(n,"#ae2126",e,43,19,66),Fe(n,"#ffe690","\u798F",e+9.5,59,16,17);Fe(n,"#50202d","\u4F11  \u606F",122,81,32,116),Lt(n,16,mt(65))}),me("postersHK",264,168,n=>{P(n,"#211423",0,0,264,168);for(let e=0;e<3;e++){let t=e*86+6;P(n,"#af7b4f",t,16,78,122),P(n,["#254e68","#990c1e","#322855"][e],t+3,19,72,116),Xe(n,["#ed9c44","#f7ca74","#f19684"][e],t+39,68,28),Xe(n,"#1f1c2b",t+47,57,14),He(n,"#171825",t+20,109,t+27,73,t+50,63,t+65,109),Fe(n,"#ffdb94",["\u665A\u971E","\u9F8D\u57CE","\u661F\u591C"][e],t+38,103,28,69)}for(let e=8;e<264;e+=10)Xe(n,"#fff1c3",e,7,2.5);Lt(n,18,mt(64))}),me("cabLace",80,48,n=>{P(n,"#e4d5b8",0,0,80,48);for(let e=0;e<10;e++)for(let t=0;t<6;t++)Xe(n,"#756054",e*8+4,t*8+4,2.44),Xe(n,"#eedec7",e*8+4,t*8+4,.92)}),me("banner",134,240,n=>{P(n,"#1e611f",0,0,134,240),P(n,"#f4bd3a",5,4,124,229),Fe(n,"#c42d22","\u9B5A",67,66,91,102),Fe(n,"#c42d22","\u86CB",67,172,91,102)}),me("lampHK",88,128,n=>{n.beginPath(),n.ellipse(44,64,41,54,0,0,tt),n.clip(),P(n,gt(n,128,"#501c0e","#ff3418","#ff9016","#ff3210","#8f180f"),0,0,88,128),ut(n,"#ffe932dc",44,63,38,1.5);for(let e=0;e<17;e++)P(n,"#84261055",0,8+e*7,88,1.4);Fe(n,"#b5170a","\u798F",44,65,43,58)}),me("autumn",328,320,n=>{let e=mt(71);for(let t=0;t<35;t++){let i=e()*tt,s=e()**.53,r=160+Math.cos(i)*121*s,o=139+Math.sin(i)*116*s;st(n,"#392418",4,164,319,148+e()*25,240,r,o);for(let a=0;a<28;a++){let l=r+e()*71-35,c=o+e()*66-33,h=10+e()*9,f=["#623b17","#844415","#c16b12","#d08912","#eba11a","#eebd36"][rt(Math.floor((210-c)/65+e()*3),0,5)];He(n,f,l,c,l+h,c+4,l+.74*h,c+h,l-.28*h,c+.68*h)}}Lt(n,17,e)})}function Rx(n){let e=n.len;n.box(0,.531,.96,6.33,.9,.78,8200469,Pr),n.box(0,.979,.96,6.55,.093,.91,To,Ul,3679009),n.box(0,.126,.42,6.44,.04,2.01,Pr),n.front(0,1.55,-1.21,6.34,3.05,"glass",16028747);for(let i=0;i<21;i++){let s=(i-10)*.314,r=i%2?Zu:Ul;n.front(s,.555,1.354,.317,.742,"white",r),n.q(s,3.25,.586,.319,0,0,0,-.538,2.68,"white",r),n.front(s,2.848,1.932,.319,.28,"white",r)}n.box(0,4.067,.04,6.61,1.33,.28,Pr,To),n.front(0,4.067,.19,6.43,1.27,"fishSign"),n.box(0,2.92,.39,6.63,.087,2.75,6304036,9774870),n.floor(0,2.865,.84,6.39,.104,"white",16772772);for(let i=-3;i<=3;i++){let s=i*.922;n.box(s,2.759,1.41,.087,.218,.089,Pr),n.front(s,2.385,1.41,.531,.702,"lampHK"),n.side(s,2.385,1.29,.218,.64,"lampHK"),n.front(s,2.39,1.48,1.13,1.08,"halo",16733205,.38),n.box(s,2.105,1.41,.107,.054,.097,15112487)}for(let i of[-1,1])n.box(i*3.14,1.54,1.33,.087,2.88,.087,To),n.front(i*2.58,1.677,.57,.657,.895,"menuHK"),n.side(i*3.13,2.57,1.29,1.12*i,2.19,"banner");n.floor(0,.143,2.5,8.4,6,"lit",16742690,.72);let t=mt(213);for(let i=-2;i<=2;i++){let s=i*1.08;n.box(s,1.029,1,.98,.095,.61,To,Ul,7743768);for(let r=0;r<7;r++)for(let o=0;o<4;o++){let a=s+(r-3)*.126,l=1+(o-1.5)*.13,c=1.101+t()*.031,h=[16771738,15050611,16768398,16772577,10279518][i+2];n.front(a,c,l,.139,.132,"orb",h),n.floor(a,c+.043,l-.034,.113,.121,"orb",h)}}for(let i=0;i<4;i++)n.box(-1.58+i*.113,1.167,.763,.092,.222,.099,i%2?Zu:Cx),n.box(-1.58+i*.113,1.304,.763,.041,.071,.048,Ul);Kn.place(n,e)}function ju(n,e){e===2&&Rx(n);let t=_s[e],i=n.len,s=mt(820+e);for(let r of[-1,1])for(let o=0;o<6;o++){let a=20.5+o*6.9,l=(o+(r===1?3:0)+e)%8,c=r*5.21,h=9+s()*2.6;if(e===2&&r===1&&o===2){n.front(a,13.35,6.88,-6.9,17.62,"wall0",11839136);continue}n.box(a,11.4,8.03*r,6.93,22.6,2.07,Pr),n.front(a,13.8,6.88*r,-r*6.9,15.6,"wall"+o%2,16308924);let f=["cafeFront","curtain","cafeFront","grilleHK","postersHK","glass","grilleHK","cafeFront"][l];n.front(a,2.18,r*6.81,-r*6.87,4.19,f,l===5?16761771:16777215),n.box(a-3.41,2.02,r*6.65,.166,3.92,.39,5391178,9860206),n.box(a+1.4,1.883,r*6.603,1.61,3.55,.14,2236714),n.front(a+1.4,1.88,r*6.52,-r*1.49,3.39,"curtain",l%2?10599637:15314052),n.box(a+1.12,1.52,r*6.47,.068,.55,.057,15055989),n.front(a+.26,3.76,r*5.98,-r*3.75,.052,"white",16773018),n.box(a,1.04,r*6.51,6.84,.065,.15,12097396),n.front(a,4.97,r*6.75,-r*6.79,1.45,"shop"+l),n.box(a,3.87,r*6.03,6.94,.17,1.73,6435379,12342593,7026486),n.front(a,3.81,r*5.14,-r*6.91,.22,"white",15051600),n.box(a,h,c,.29,6.71,2.29,Pr);for(let u of[-1,1])n.side(a+.16*u,h,c,2.18*u,6.52,"sign"+l);for(let u of[7,11])n.box(a,u,6.33*r,.17,.153,1.65,To);let d=[16726104,2883558,16524658,16745528,4605695,1755820,16724772,4901631][l];if(n.floor(a,.151,r*4.76,5.8,6.33,"lit",d,.48),l!==1&&l!==6&&l!==4)for(let u=0;u<3;u++)n.front(a-2.15+u*2.15,3.35,r*5.44,-r*.46,.74,"lampHK");(l===0||l===3||l===7)&&n.front(a-1.35,1.72,r*6.38,-r*.72,.98,"menuHK")}for(let r=0;r<7;r++){let o=22.5+r*4.94;n.floor(o,.119,0,4.95,8.7,"road",12555150);for(let a of[-1,1])n.floor(o,.12,5.36*a,4.96,1.96,"walk",16758930)}for(let r=0;r<5;r++){let o=66+7*r;n.side(o,13+4*r,0,-15,26+8*r,"wall"+r%2),n.side(o-.05,6,0,-12,2,"shop"+(r+e+2)%8)}t.place(n,i)}function Qu(){let n=[],e=mt(993);function t(i,s,r,o,a,l){let[c,h]=i.point(s,r),f=Di({x:c,z:h,base:.12,s:.97+e()*.067,pose:a,angle:l-i.a,phase:e()*6},o);return n.push(f),f}for(let i=-1;i<=1;i++){let s=t(Kn,1.48*i,.4,711+2*i,"cook",0);Object.assign(s,{look:3,top:i?11939875:14891552,hair:2167575})}for(let i of[-1,1])for(let s=0;s<6;s++)t(Kn,i*(2.15+e()*1.91),2+s*.61,731+s+(i+1)*5,s%3?"snack":"photo",-i*2.4);for(let i=0;i<25;i++){let s=-1.65-e()*2.42,r=t(zn,0,0,770+i,null,0);r.path=ss([zn.point(17,i%2?2.42:s),zn.point(26,s),zn.point(39,s),zn.point(56,i%2?2.42:s),zn.point(39,s),zn.point(26,s)],.81+e()*.55),r.offset=i*2.467}for(let i=0;i<37;i++){let s=-436+i*15.7,r=i%2?11.34:-11.3,o=t(zn,0,0,805+i,null,0);o.path=ss([pt(s,r).point(0,0),pt(s+14,r).point(0,0)],.85+e()*.51),o.offset=e()*44}return(i,s,r)=>{let[o,a]=Kn.inverse(s.x,s.z);if(Math.abs(o)<45&&Math.abs(a)<41)for(let l=0;l<13;l++){let c=(r*.64+.263*l)%1,[h,f]=Kn.point((l%5-2)*1.07+Math.sin(r+l)*.089,.94);i.sprite(h,1.19+c*.938,f,.41+.25*c,.6+.4*c,s.yaw,"steam",16771276,.36*Math.sin(c*Math.PI))}for(let l of n){l.path&&Ir(l,r);let c=l.x-s.x,h=l.z-s.z,f=Math.hypot(c,h);f<.51||f>34||c*Math.sin(s.yaw)-h*Math.cos(s.yaw)<-.4||is(i,l,f,Math.atan2(c,-h),r)}}}var ed=["\u5929\u661F\u78BC\u982D\u51FA\u53E3","\u6D77\u904B\u5927\u5EC8 \xB7 \u5927\u6A13\u68AF\u65C1",...Ft(-15.1,-28.1),cn.a-.035,.182],xh=[22,73];function td(n,e){let[t,i]=Ht.inverse(n,e);return i<-.34||i>100.34||t>7.6?!1:t<-3.61||Math.abs(t-6.71)<.55&&Math.abs(i-2.5-Math.round((i-2.5)/5)*5)<.56||i>32&&i<43&&t<.6||i>81&&i<92&&t<.6}function nd(n,e){let[t,i]=Ht.inverse(n,e);return i>-.5&&i<101&&t<9.2&&t>-10}var Cn=1201220,Lr=2586468,Dr=997433,Ui=15918796,Eo=16183773,gh=16768920;function id(n,e,t,i,s,r,o){for(let a of[-1,1]){n.q(e+a*i/4,r+o/2,t,a*i/2,-o,0,0,0,s,"white",a>0?3374696:2316111),n.box(e+a*i/2,r,t,.17,.23,s,Cn);for(let l of[-1,1])n.q(e+a*i/4,r+o/2,t+l*s/2,a*i/2,-o,0,0,-.17,0,"white",Eo)}n.box(e,r+o,t,.24,.18,s,Dr)}function Ix(n,e){let t=n.len,i=Pt(...Ht.point(-7,e),Ht.a-Math.PI/2);n.box(0,-.55,26.5,15.6,1.1,53,6117721,5590607,9669237),n.box(0,2.92,26,14.4,.49,52,Eo,Cn),n.box(0,5.94,26,14.2,.31,52,Ui);for(let s of[-1,1])for(let r=0;r<=12;r++){let o=r*4.2;n.box(s*6.53,3,o,.29,6,.33,Ui),n.box(s*7.71,-.78,o,.34,2.44,.44,Dr),r<12&&(n.side(s*6.42,4.54,o+2.1,4.18,2.44,"glass",10409666),n.side(s*6.6,3.57,o+2.1,4.2,.89,"white",Lr),n.side(s*6.6,5.85,o+2.1,4.2,.14,"white",Cn))}id(n,0,26,15,53,6.12,1.84),n.front(0,4.24,52.1,13.8,3.32,"curtain"),n.front(0,4.41,52.13,9.3,1.9,"pier"),i.place(n,t)}function sd(n){let e=n.len;n.box(0,3.57,50,15.8,.48,100.2,Eo,Ui,Lr),n.box(0,6.96,50,16.1,.33,100.3,Lr,Cn),n.box(-6.15,1.75,50,4.3,3.5,100,Cn,Dr),n.floor(1,.024,50,16.8,100,"stone",12564645),n.floor(3.1,.036,50,.3,99.5,"white",13018469);for(let t=0;t<20;t++){let i=2.5+5*t;n.box(6.71,1.72,i,.46,3.48,.46,Ui,Eo),n.box(6.71,.33,i,.53,.66,.54,Lr),n.box(6.71,3.14,i,.77,.46,.75,Cn),n.side(-3.97,1.81,i,4.95,3.12,"glass",8434863),n.side(-3.92,.46,i,-4.98,.9,"white",Lr),n.side(-3.93,2.94,i,-4.98,.64,"white",Cn),n.floor(1.4,3.3,i,.15,3.44,"white",gh),n.floor(1,.039,i,8.9,5,"lit",16766611,.45);for(let s of[-1,1]){n.side(7.48*s,5.42,i,4.96,3.28,"white",Ui);for(let r=-1;r<=1;r++)n.side(7.51*s,5.5,i+r*1.47,1.29,1.94,"white",Dr),n.side(7.54*s,5.5,i+r*1.47,1.17,1.78,"glass",9752262),n.side(7.58*s,5.83,i+r*1.47,1.25,.07,"white",Ui);n.box(s*7.65,5.43,i+2.5,.45,3.26,.29,Ui)}t%2===0&&n.box(8.27,3.71,i,.034,.055,2.93,gh)}for(let t of[0,100]){n.front(0,5.39,t,15.22,3.3,"white",Ui);for(let i=-3;i<=3;i++)n.front(i*2,5.47,t+(t?.03:-.03),1.66,1.88,"glass",9882058);n.front(1,3.64,t+(t?.09:-.09),t?9:-9,1.78,"pier")}for(let[t,i]of[[8,13],[34,9],[63,13],[90,9]])n.box(8.04,3.87,t,.46,1.88,i+.22,Cn,Dr),n.side(8.31,3.87,t,i,1.77,i===13?"pier":"pier2"),n.floor(8,2.918,t,1,i-.32,"white",gh);for(let t of[37.5,86.5])n.box(-1.92,1.51,t,4.43,3,11,Cn),n.side(.32,1.55,t,-10.95,1.7,"glazing",10277850),n.side(.42,2.73,t,9.3,.76,"pier2");for(let t of[3.55,4.22,6.67,7.08])n.box(7.98,t,50,.54,.12,100.22,t<4?Cn:Lr);id(n,0,50,16.72,101,7.19,1.96);for(let t=0;t<25;t++)for(let i of[-1,1])n.q(i*4.18,8.194,t*4.16,8.36*i,-1.96,0,0,0,.098,"white",Cn);n.box(0,6.94,7,3.65,4.35,8.5,Cn,Ui),n.box(0,9.21,7,4.07,.27,8.8,Cn);for(let t=0;t<4;t++)n.side(1.85,8.48,4+t*2,1.74,.87,"white",Dr);n.box(0,11.8,7,.088,5.1,.088,Eo),Ht.place(n,e);for(let t of xh)Ix(n,t)}var Je=3.84,bt=8.64;function Nl(n,e=0){for(let t=e;t<n.len;t++){let i=n.faces[t],s=-i[2];i[0]+=vs(s);for(let r=3;r<=6;r+=3){let o=i[r+2];if(!o)continue;let a=vs(s-o/2),l=vs(s+o/2);i[r]+=a-l,i[0]+=(a+l)*.5-vs(s)}}cn.place(n,e)}var Gs=9.6,vt=15,Rn=287,Ct=299,hi=342,_h=[[-25,312],[-25,332],[-5,312],[-5,332],[12,312],[12,332]],Fl=[[-15.6,-1.66],[18,-8],[-9,30],[9,30],[-9,62],[9,62]],od=[["\u6D77\u6E2F\u57CE","\u6D77\u904B\u5927\u5EC8 \xB7 \u6B63\u9580\u5927\u6A13\u68AF",...Ft(0,-20.4),cn.a,.255],["\u6D77\u6E2F\u57CE\u4E2D\u5EAD","\u6D77\u904B\u5927\u5EC8 \xB7 \u8CFC\u7269\u9577\u5ECA",...Ft(0,21),cn.a+Math.atan(34/80),.105],["\u6D77\u904B\u89C0\u666F\u53F0","\u5929\u53F0\u82B1\u5712 \xB7 \u7DAD\u6E2F\u5168\u666F",...Ft(-36.65,320.8),cn.a-1.26,-.036,!0]];function vh(n,e,t){let[i,s]=Ot(n,e);return s>=Ct&&s<=hi&&i>=-48&&i<=21&&(i>=-18||t===!0)}function Ol(n,e,t){let[i,s]=Ot(n,e);return s<0||s>hi?0:s>=Ct?vh(n,e,t)?bt:0:i<-18||i>36?0:s<Gs?rd(s,24):s>=Rn?Je+rd(s-Rn,30):Je}function rd(n,e){let t=Math.min(e,n/.4),i=Math.floor(t),s=Math.min(1,(t-i)*1.35);return(i+s*s*(3-2*s))*.16}function yh(n,e,t=!1){let[i,s]=Ot(n,e),r=Math.abs(i);if(t)return s<Ct?!(s>Rn&&r<7.55):s>hi-.45||i<-47.55||i>20.55||s<Ct+.45&&r>=7.55?!0:_h.some(([o,a])=>Math.abs(i-o)<1.57&&Math.abs(s-a)<.98);if(s<-12||s>hi+.34)return!1;if(Fl.some(([o,a])=>(i-o)**2+(s-a)**2<1.32))return!0;if(s<-.33||i<-18.33||i>36.33)return!1;if(s>=Ct)return i<21.35;if(s<vt){if(i<=-11.6||i>=15.62||s<Gs+.3&&(Math.abs(r-6)<.34||Math.abs(i-12)<.36||Math.abs(i-14)<.34)||s>=Gs&&i>=11.6&&s>13||(r-10.2)**2+(s-10.85)**2<1.12)return!0}else if(r>=10.58)return!0;return Math.abs(s-vt)<.38&&r>3.32&&(r<5.04||r>8.3)||s>Rn-.34&&r>=7.55}function ad(n,e,t){let[i,s]=Ot(n,e);return t?"\u6D77\u904B\u89C0\u666F\u53F0":s<-26||s>=Ct||i<-18||i>36?"":s<0?"\u6D77\u904B\u5927\u5EC8 \xB7 \u524D\u5730":s<vt?"\u6D77\u6E2F\u57CE \xB7 \u5927\u6A13\u68AF":s<Rn?"\u6D77\u6E2F\u57CE \xB7 \u6D77\u904B\u5927\u5EC8":"\u6D77\u904B\u89C0\u666F\u53F0 \xB7 \u5929\u53F0\u68AF\u7D1A"}function ld(n,e){let[t,i]=Ot(n,e);return i<0||i>Gs?0:Math.abs(t-13)<.69?-.63:Math.abs(t-15)<.69?.63:0}var rn=16113606,Xt=13014368,Dt=16772541,Tt=2631479,Bl=1513513,Vn=[-1,1],Ur=11523563;function Nr(n){let e=(a,l,c,h,f,...d)=>n.front(a,l,-c,h,f,...d),t=(a,l,c,h,f,...d)=>n.side(a,l,-c,h,f,...d),i=(a,l,c,h,f,...d)=>n.floor(a,l,-c,h,f,...d),s=(a,l,c,h,f,d,...u)=>n.box(a,l,-c,h,f,d,...u);function r(a,l,c,h,f,d="inox",u=16777215,g=16){for(let x=0;x<g;x++){let m=(x+.5)*tt/g,p=Math.cos(m),w=Math.sin(m),y=2*h*Math.sin(Math.PI/g),T=h*Math.cos(Math.PI/g);n.q(a+T*p,l,-c+T*w,-w*y,0,p*y,0,-f,0,d,u)}}function o(a,l,c){i(a,c+.025,l,2.7,2.7,"shade",16777215,.83),r(a,c+.41,l,.68,.82,"white",7299419,12),r(a,c+.77,l,.69,.1,"railLight",rn,12);for(let h=0;h<4;h++){let f=tt*h/8;n.q(a,c+1.49,-l,1.94*Math.cos(f),0,1.94*Math.sin(f),0,-1.89,0,"tree",12582827)}i(a,c+.015,l,2.57,2.57,"lit",16764016,.65)}return{face:e,side:t,slab:i,box:s,tube:r,pot:o}}function cd(n,e,t,i,s,r){let{slab:o,face:a,side:l,box:c}=Nr(n),h=i*.4,f=i*.16,d=r?[-12,-6,6,12,14,16]:[-8,8];for(let u=0;u<i;u++){let g=t+u*.4,x=e+(u+1)*.16;for(let m=-s/2;m<s/2;m+=4)o(m+2,x,g+.2,4.003,.401,"marble",r?13483441:11974592),a(m+2,x-.08,g,4.003,.16,"riser",r?16178121:14019839);o(0,x+.002,g+.045,s,.027,"white",7756869),r&&(o(14,x+.004,g+.2,4,.401,"white",4078920),a(14,x-.08,g-.006,4,.16,"white",2368563),o(14,x+.007,g+.024,4,.046,"white",15452276))}for(let u of d){let g=u,x=-t-h/2,m=r&&u>=12;for(let[p,w,y]of[[.98,.083,m?Bl:Dt],[.17,.075,Tt],[.89,.04,Xt]])n.q(g,e+p+f/2,x,0,f,-h,0,-w,0,"railLight",y),n.q(g,e+p+f/2+w/2,x,0,f,-h,w,0,0,"white",y);n.q(g,e+.53+f/2,x,0,f,-h,0,-.74,0,"glazing",Ur,.55);for(let p=0;p<=i;p+=3)c(u,e+.53+p*.16,t+p*.4,.065,.99,.068,Xt,Tt,rn)}if(r){for(let u of[13,15])c(u,.15,-.22,1.94,.3,.42,Tt),a(u,.21,-.436,1.76,.062,"white",u===13?6815639:16742233);l(-12,1.92,4.8,9.6,3.84,"white",Tt)}}function Px(n){let{face:e,side:t,slab:i,box:s,tube:r,pot:o}=Nr(n);for(let a=-3;a<0;a++)for(let l=-2;l<3;l++)i(4+l*8,.024,a*8+4,8.005,8.005,"marble",8155774);for(let a of[-12,-6,6,12,16]){i(a,.033,-12,.13,24,"white",13016697);for(let l=-1;l>-24;l-=4)i(a,.038,l,.24,.36,"white",Dt),i(a,.042,l,1.72,2.3,"halo",16760429,.51)}for(let[a,l]of Fl)l<0&&o(a,l,0);for(let a of[-11,-5,5,11]){i(a,.038,-2.2,6.89,8.1,"halo",16757333,.46);for(let l=1;l<24;l+=3){let c=.16*l-.055,h=.4*(l-1)-.06;e(a,c,h,.72,.44,"halo",16763261,.65)}}cd(n,0,0,24,24,!0),i(2,Je,(Gs+vt)/2,28,vt-Gs+.02,"marble");for(let a of Vn){let l=a*10.2;r(l,6.66,10.85,.68,5.77);for(let c of[4,4.24,9.1,9.29])r(l,c,10.85,.73,.097,"railLight",rn);i(l,Je+.011,10.85,3.52,3.52,"shade",16777215,.72),e(l,7.14,10.1,.19,3.35,"white",16768165,.28)}for(let a=-2;a<=2;a++)i(a*6,9.67,9.7,6.005,10.72,"coffer"),i(a*6,9.64,9.7,.052,10.74,"white",Dt);s(0,10.94,9.73,30,2.5,10.72,Tt,6447209,Bl),e(0,10.98,4.352,20.8,2.31,"hc");for(let a of[9.7,12.17])e(0,a,4.34,30,.107,"railLight",Dt);for(let a=-7;a<=7;a++)Math.abs(a)>=6&&e(2*a,10.93,4.334,.063,2.33,"white",12625800);for(let a of Vn){e(10*a,16.51,10.01,10.15,8.64,"curtain",13098239);for(let l=0;l<7;l++)s(a*(6.43+l*1.36),16.45,9.89,.127,8.46,.3,rn,Tt);for(let l of[12.27,16.33,20.46])e(a*10,l,9.7,10.33,.112,"white",Dt);t(14.93*a,16.52,15.08,10.13,8.62,"curtain")}s(0,15.7,8.02,16.8,7.24,3.85,Bl,Tt),e(0,15.7,6.074,16.36,6.82,"campaign");for(let a of[12.21,19.17])e(0,a,6.062,16.65,.052,"white",Xt);for(let[a,l,c]of[[-15,6,"hcOT"],[26,20,"hcLC"]]){s(a,9.28,7.48,l,18.56,15,Tt,5722201,rn);for(let d=0;d<Math.ceil(l/9);d++){let u=Math.ceil(l/9),g=a-l/2+(d+.5)*l/u;e(g,2.55,-.05,l/u,5.11,"salon"+(d?0:2)),e(g,12.93,-.06,l/u,11.26,"curtain",11184842)}e(a,6.14,-.07,l,2.21,"white",2236714),e(a,6.14,-.09,Math.min(l*.97,13),Math.min(1.67,l/7.78),c);let h=a<0?-11.99:15.99,f=a<0?1:-1;for(let d=0;d<3;d++){let u=3.08+d*6.2;t(h,u,7.47,15,6.2,d===0?"salon1":"curtain",d===0?12296086:11247786);for(let g=0;g<=6;g++)t(h+f*.04,u,g*2.49,.11,6.2,"inox",14336419),t(h+f*.051,u,g*2.49,.026,6.18,"white",Dt);t(h+f*.06,u+2.97,7.5,15,.23,"railLight",Xt)}t(h+f*.08,5.83,6.3,12.43,.82,"white",Tt),t(h+f*.09,5.84,6.3,f*6.56,.82,"hcOT");for(let d=a-l/2;d<=a+l/2+.01;d+=2)s(d,12.92,-.16,.108,11.48,.19,Xt,Tt),s(d,2.56,-.16,.069,5.12,.12,Xt,Tt),e(d,12.9,-.267,.04,11.22,"white",Dt);for(let d of[5.14,7.21,18.49])e(a,d,-.29,l,.068,"white",Dt);i(a,.047,-2,l,6,"lit",16756060,.73)}e(-14.97,6.75,14.92,6,5.83,"curtain"),e(14.8,6.75,14.92,7.6,5.83,"curtain");for(let a of Vn){e(a*4.18,Je+1.97,vt,.97,3.94,"glazing",Ur,.69),e(a*9.98,Je+1.97,vt,2.71,3.94,"glazing",Ur,.69);for(let l of[3.68,4.69,8.64,10.95])s(a*l,Je+1.96,vt,.14,3.92,.19,Xt,Tt);i(a*6.66,Je+.02,vt,3.88,1.66,"white",4341063)}i(0,Je+.02,vt,7.33,1.66,"white",4341063),e(0,Je+4.78,vt,22,1.93,"curtain"),e(0,Je+4.69,vt-.08,8.82,1.16,"hcOT"),s(0,Je+3.89,vt,22,.14,.42,Xt,Tt);for(let a of[-9,0,9])i(a,Je+.01,12.1,6,5.45,"lit",Dt,.52)}function Lx(n,e,t){let{face:i,side:s,slab:r,box:o}=Nr(n);for(let a of Vn){let l=a<0?-18:36;for(let c=e;c<t;c++){let h=5+c*10;s(l-.035*a,4,h,10.02,8,"curtain",11713992),s(l,12.8,h,10.02,9.65,"curtain",11322849),o(l+.2*a,8.66,h-4.85,.44,17.32,.31,Tt,10918021),s(l+.44*a,8.78,h-4.85,.07,16.9,"white",16767665),s(l+.46*a,5.4,h,10,.82,"white",2237233),c%3===2&&s(l+.48*a,5.4,h,a*6.62,.79,"hcOT")}for(let c of[5.01,8.03,13.11,17.51])o(l+a*.32,c,5*(t+e),.98,.26,(t-e)*10,Tt,7826791),s(l+a*.82,c-.03,5*(t+e),(t-e)*10,.053,"white",Dt);{if(t<29)continue;let c=a<0?-14.5:23.5;i(c,9.38,287,a<0?-7:-25,18.76,"curtain"),a>0&&i(28,7.25,287,-16,14.5,"curtain")}}if(!e)for(let[a,l,c,h]of[[23,21,19,54],[12,47,24,32],[-7,33,18,25]]){let f=Math.ceil(h/12);for(let d=0;d<f;d++){let u=17+(d+.5)*12;for(let g of Vn)i(a,u,l+g*8,c,12.01,"office",12104379),s(a+g*c/2,u,l,16,12.01,"towerGlass",12432573)}o(a,17+12*f,l,c+.6,.38,16.6,Xt,Tt);for(let d=-2;d<=2;d++)i(a+d*c*.245,17+6*f,l-8.04,.11,f*12,"white",13544832)}for(let a=e;a<t;a++)r(9,17.66,a*10+5,54,10.004,"white",Tt);if(!(t<29))for(let a of Vn){let l=a<0?-13:22;i(l,8.67,Rn,a<0?10:28,17.34,"curtain"),o(a*9.47,6.24,293,2.92,4.8,12,Tt,6181462,rn),s(a*8,6.22,293,12,4.8,"white",6576215),s(a*8,8.57,293,12,.062,"white",Dt)}}function Dx(n,e,t=!1){let{slab:i,face:s,tube:r}=Nr(n),o=t?1.43:2.47;r(0,14.9,e,o,.24,"railLight",Xt,28),i(0,14.83,e,o*2,o*2,"dot",Dt);for(let a=0;a<46;a++){let l=a*tt/23,c=a<23?o:o*.63,h=Math.cos(l)*c,f=e+Math.sin(l)*c,d=11.46+Math.sin(l*2+.4)*.96-(a<23?0:1.4)+(t?1.12:0);s(h,(d+14.9)/2,f,.018,14.9-d,"white",Xt);for(let u=0;u<3;u++){let g=d+.34*u;n.q(h,g,-f,.123,.11,0,.075,-.32,0,"railLight",u===0?Dt:rn),u||s(h,g,f,1.31,1.36,"halo",16758622,.71)}}i(0,Je+.021,e,9,10,"lit",16766593,.46)}function Ux(n,e,t){let{slab:i,side:s,box:r,face:o,pot:a,tube:l}=Nr(n);for(let c=e;c<t;c++){let h=vt+4+c*8;for(let f of[-8,0,8])i(f,Je,h,8.006,8.006,"marble"),i(f,15.41,h,8.01,8.01,"coffer");for(let f of Vn){let d=(c+(f>0?2:0))%3,u=f*11;s(f*11.63,Je+1.78,h,-f*8,3.57,"salon"+d);for(let m of Vn)o(u+f*.33,Je+1.77,h+3.98*m,.77,3.58,"white",6509398),s(u,Je+1.82,h+m*1.9,.039,3.64,"white",8480583),s(u-.024*f,Je+1.83,h+m*1.99,3.97,3.63,"glazing",13884671,.21);s(u,Je+.09,h,8,.18,"railLight",Xt);let g=(c+(f<0?3:0))%6;s(u,Je+4.1,h,8,1.04,"white",2826280),s(u-.032*f,Je+4.1,h,-f*4.16,1.04,"ot"+(f<0?33-c:34+c)),r(u,Je+4.84,h-3.97,.49,9.68,.21,9335893,rn),s(u-.258*f,Je+4.55,h-3.97,.065,8.83,"white",Dt),s(u,Je+8.02,h,-f*8,6.71,"salon"+(d+2)%3,12630730);let x=7.42+.42*Math.cos(c*1.18);r(f*(11+x)/2,Je+4.92,h,11-x,.66,8,11178622,rn),i(f*(11+x)/2,Je+4.58,h,11-x,8,"coffer");for(let m of[4.62,5.17,6.31])s(f*(x-.01),Je+m,h,8.02,.066,"white",m===6.31?Xt:Dt);s(f*x,Je+5.76,h,8,1.07,"glazing",12445692,.62);for(let m=-2;m<2;m++)s(f*(x-.02),Je+5.76,h+2*m,.049,1.08,"white",Xt);i(f*8.3,Je+.013,h,5.6,7.93,"lit",16770746,.59);for(let m of[4.8,5.06,10.1])i(f*m,Je+.007,h,m===4.8?.133:.045,8.002,"white",8938809);i(f*5.8,15.36,h,1.3,8,"white",4403258);for(let m of[-1,1])i(f*5.8+.62*m,15.32,h,.089,8.01,"white",Dt)}}for(let[c,h]of Fl)h>0&&a(c,h,Je);for(let c=e;c<t;c+=3)Dx(n,vt+10+c*8,c%2===0);for(let c of[vt+e*8+6]){for(let h of[-3.37,3.37])r(h,11.8,c,.033,7.3,.033,Xt);o(0,8.26,c-.07,7.6,.98,"hcDeck"),o(0,8.26,c+.07,-7.6,.98,"hcExit")}if(e||(o(0,12.56,vt+.04,-22,5.74,"curtain"),o(0,9.57,vt+.08,-22,3.68,"white",8413775),o(0,8.58,vt+.13,-8.56,1.09,"hcExit")),!(t<34)){o(0,13.59,Rn,22,3.69,"white",12428682),o(0,12.62,Rn-.05,11.2,1.44,"hcSea");for(let c of Vn)o(9.51*c,7.81,Rn-.1,3.1,7.97,"curtain"),l(c*8.45,7.88,Rn-.53,.35,8.1)}}function Nx(n){let{slab:e,face:t,side:i,box:s}=Nr(n);cd(n,Je,Rn,30,16,!1);let r=(Ct+hi)*.5,o=hi-Ct;s(-13.5,bt-.47,r,69,.93,o,11970722,9930116,rn);for(let a=0;a<9;a++)for(let l=0;l<5;l++)e(-48+(a+.5)*69/9,bt,Ct+(l+.5)*o/5,69/9+.004,o/5+.004,"marble",12168885);for(let a=0;a<3;a++){let l=-13.5+2*a,c=69-4*a,h=bt-.71-a*3.49;i(l-c/2-.015,h,r,o-2*a,.132,"white",Dt),a!==0&&(a===1?s(l,h-.27,r,c,.58,o-2*a,13942691,11444640,rn):s(-40,h-.27,r,8,.58,o-2*a,13942691,11444640,rn),i(l-c/2+2,h+1.46,r,o-2*a-3,2.94,"curtain"))}for(let a of Vn){let l=r+a*o/2,c=a<0?0:-13.5;for(let[f,d]of a<0?[[-28,40],[14.5,13]]:[[c,69]]){for(let u=0,g=Math.ceil(d/2.6);u<g;u++){let x=f-d/2+(u+.5)*d/g;t(x,bt+.55,l,d/g-.015,1.1,"glazing",Ur,.45),s(x-d/g*.5,bt+.55,l,.045,1.1,.061,Tt,Xt)}for(let u of[.07,1.12])s(f,bt+u,l,d,.056,.081,Xt,Tt,rn)}let h=-13.5+a*34.5;for(let f=0;f<18;f++)i(h,bt+.55,Ct+(f+.5)*o/18,o/18-.016,1.1,"glazing",Ur,.44),s(h,bt+.55,Ct+f*o/18,.056,1.11,.05,Tt,Tt,rn);for(let f of[.08,1.12])s(h,bt+f,r,.074,.065,o,Xt,Tt,rn);for(let f=0;f<5;f++){let d=r+a*10.5;e(-23+8*f,bt+.012,d,8,8,"turf");for(let u of[-1,1])e(-23+8*f,bt+.016,d+4*u,8,.07,"white",Dt)}}for(let[a,l]of _h){s(a,bt+.235,l,2.52,.47,1.29,5783353,5784897,11895126);for(let c=-2;c<=2;c++)e(a,bt+.473,l+.24*c,2.51,.02,"white",Tt);t(a,bt+.31,l-.651,2.49,.057,"white",Dt),e(a,bt+.025,l-.58,4,2.86,"lit",16759906,.63)}for(let a=0;a<10;a++){let l=-46+a*7;e(l,bt+.026,hi-1.6,.16,.32,"white",Dt),e(l,bt+.028,hi-1.6,2.8,3.86,"lit",16763269,.65)}for(let a=0;a<5;a++){let l=Ct+(a+.5)*o/5;i(-18,2.44,l,o/5+.01,4.9,"curtain"),e(-23,3.85,l,10,o/5+.01,"coffer"),e(-23,.025,l,7,o/5,"lit",Dt,.41)}s(1.5,2.17,r,39,4.34,o,6905962,2433328,rn);for(let a=-15;a<=18;a+=6)t(a,2.18,hi+.02,-6,4.36,"curtain");for(let a of Vn){i(a*7.98,9.44,293,12.02,1.52,"glazing",Ur,.58),i(a*7.96,10.22,293,12,.088,"railLight",Dt);for(let l=0;l<5;l++)i(a*7.95,9.42,287+3*l,.053,1.56,"white",Xt)}t(0,12.63,Rn+.04,-10.13,1.31,"hcExit");for(let a of Vn)s(a*8.73,bt+2.45,Ct-1.4,1.46,4.9,2.8,Tt,8545367),t(a*8.72,bt+2.45,Ct+.04,.073,4.74,"white",Dt);s(0,bt+4.76,Ct-3.98,18.93,1.62,8,Bl,Tt),t(0,bt+4.76,Ct+.05,-12.47,1.4,"hc"),e(0,bt+3.94,Ct-3.98,18.95,8,"coffer")}function hd(n){let e=[[Px,-132,61],[Nx,166,442]],t=new Map;for(let i=0;i<34;i+=6){let s=Math.min(i+6,34);e.push([r=>Ux(r,i,s),vt+i*8-96,vt+s*8+96,!0])}for(let i=0;i<29;i+=6){let s=Math.min(i+6,29);e.push([r=>Lx(r,i,s),i*10-163,s*10+163])}return(i,s)=>{let[r,o]=Ot(i,s),a=[];for(let[l,c,h,f]of e){if(o<c||o>h||f&&Math.abs(r)>31){t.delete(l);continue}if(!t.has(l)){let d=new n;l(d),Nl(d),t.set(l,d)}a.push(t.get(l))}return a}}function fd(n,e,t,i=1,s=0,r=0){let o=t*Math.PI/180,a=Math.cos(o)*i,l=Math.sin(o)*i,c=(u,g)=>[n+a*(u-s)-l*(g-r),e+l*(u-s)+a*(g-r)];function h(u,g){return[s+((u-n)*a+(g-e)*l)/(i*i),r+((g-e)*a-(u-n)*l)/(i*i)]}function f(u,g){for(let x=g;x<u.len;x++){let m=u.faces[x];[m[0],m[2]]=c(m[0],m[2]);for(let p of[3,6]){let w=m[p],y=m[p+2];m[p]=w*a-y*l,m[p+2]=w*l+y*a}}}function d(u,g){u.translate(n,e-g),u.rotate(o),u.scale(i,i),u.translate(-s,-r)}return{point:c,inverse:h,place:f,map:d,radians:o}}var on=fd(108.4,-540,-11.4),Jn=fd(71,-493,-43,1.04,28,-496),fi=n=>12.6+n*5.9,Mh=[[0,-500],[1,-488],[3,-505],[4,-491],[5,-511]],ud=["\u661F\u5149\u884C","\u9EA5\u7576\u52DE \xB7 \u5C48\u81E3\u6C0F",...on.point(-18.6,1.9),71.9*Math.PI/180,14.82*Math.PI/180],dd=["\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9","\u5929\u661F\u78BC\u982D \xB7 \u5019\u8ECA\u6708\u53F0",...Jn.point(25,-459),Jn.radians+.09,.085],Ni=64.8,In=48,Sh=[-23,-17,-11,-5,1,7,13],bh=[[-5.7,17.3],[-6.3,47.6],[-6.3,59.2]];function pd(n,e){let[t,i]=Jn.inverse(n,e);if(Math.abs(i+496)<24.5){for(let s=0;s<6;s++)if(Math.abs(t-fi(s))<1.18)return .123}return 0}function md(n,e){let[t,i]=on.inverse(n,e);if(i>-.33&&i<Ni+.33&&t>-.32&&t<In+.32||t>-1.65&&t<=-.32&&i>2.95&&i<17.38||t>13.64&&t<18.5&&i>-36.4&&i<.33||bh.some(([o,a])=>(t-o)**2+(i-a)**2<1.2)||Math.abs(t+.83)<.46&&Math.abs(i+1.69)<.46||Math.abs(i+8.32)<.49&&Sh.some(o=>Math.abs(t-o)<.48)||Math.abs(i+11.28)<.37&&t>-16.3&&t<9.3)return!0;let[s,r]=Jn.inverse(n,e);if(Math.abs(r+496)>25)return!1;for(let o=0;o<6;o++){let a=s-fi(o);if(Math.abs(a)<.47&&Math.abs(r+476)<.47||Math.abs(a+.75)<.49&&r>=-518.5&&r<=-477.5&&Math.abs(r-Math.round((r+478)/8)*8+478)<.5||Math.abs(a+.35)<.69&&Math.abs(r+497)<1.92)return!0}return Mh.some(([o,a])=>Math.abs(s-fi(o)-2.94)<1.66&&Math.abs(r-a)<6.43)}function gd(n,e){let[t,i]=on.inverse(n,e);if(i>=-12&&i<Ni+2&&t>=(i<30?-24:-6.7)&&t<In+3.2)return"\u661F\u5149\u884C";if(i<-12&&t>-24&&i>-36)return"\u6D77\u904B\u5927\u5EC8 \xB7 \u524D\u5730";let[s,r]=Jn.inverse(n,e);return s>2&&s<53&&r>-532&&r<-454?"\u5C16\u6C99\u5480\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9":""}var Fr=13745323,Hn=7693416,$n=11050386,ui=3486267,Fi=16772044,wh=[-1,1];function xd(n){let e=n.len;n.box(In/2,24.1,Ni/2,In,48.2,Ni,Hn,12429720,Fr);for(let t=0;t<6;t++){let i=5.4+t*10.8;for(let s=0;s<4;s++)n.side(-.035,12.4+s*10.18,i,-10.8,10.19,"starWindow",s%2?14603473:15721945)}for(let t=0;t<=12;t++){let i=.26+t*(Ni-.52)/12;n.box(-.18,27.75,i,.35,40.6,.53,Hn,Fr),n.side(-.362,27.7,i,.033,40.58,"white",Fi)}for(let t of wh){let i=t<0?-.03:Ni+.03;for(let s=0;s<4;s++)n.front(In/2,12.4+s*10.18,i,t*In,10.19,"starWindow",12630971);for(let s=0;s<2;s++)n.front(In/2,1.8+s*3.6,i,t*In,3.61,"curtain",9220294);n.front(In/2,4.42,i+t*.025,t*In,.96,"star")}n.box(-1.56,7.15,33.37,3.28,1.02,62.86,Hn,Fr,$n),n.side(-3.22,6.74,33.37,62.85,.078,"white",Hn);for(let t=0;t<22;t++){let i=2+t*2.94;n.side(-3.23,7.14,i,.023,.99,"white",$n),n.floor(-1.72,6.627,i,3.01,.048,"white",Hn),n.floor(-2.28,6.61,i+1.3,.65,.65,"white",ui),n.floor(-2.28,6.6,i+1.3,.43,.43,"white",Fi),n.floor(-2.28,6.57,i+1.3,2.29,2.29,"halo",16764036,.65),n.floor(-1.54,.037,i,6.5,5.9,"lit",16761731,.6)}n.box(-.34,10.73,1.4,.7,21.46,2.8,Hn,$n),n.side(-.71,13.48,1.4,-2.78,11.35,"starBanner"),n.side(-.72,5.38,1.4,-2.8,4.9,"white",3843486),n.side(-.74,4.25,1.4,-2.8,1.12,"beauty"),n.side(-.73,1.56,1.4,-2.8,3.19,"pharmacy",8766126),n.side(-.77,1.56,1.4,-2.8,3.19,"glazing",6272424,.73);for(let t=0;t<4;t++)n.box(-.78,1.55,.12+.86*t,.09,3.1,.048,ui);for(let t=0;t<3;t++)n.box(-.85,1.5*t+.09,1.4,.14,.09,2.79,$n);n.box(-.81,3.18,1.4,.22,.29,2.8,ui),n.side(-.97,3.16,1.4,2.74,.02,"white",Fi),n.box(-.82,4.93,.05,.28,1.8,3.97,ui,$n),n.side(-.98,4.93,.05,3.89,1.71,"white",2368304),n.side(-1,4.99,.05,-3.77,.87,"arcade"),n.side(-1,4.31,.05,-3.82,.5,"star"),n.box(-.83,2.03,-1.69,.24,4.06,.24,Hn,$n),n.floor(-.85,.03,2.1,6.2,9.1,"shade",16777215,.6),n.side(-.49,10.11,8.29,-4.24,.81,"star");for(let t=0;t<12;t++)n.side(-.44,7.97,2.7+t*5.4,7.9,2.73,"halo",16759655,.27);n.side(-.03,1.83,5.93,-5.85,3.5,"diner",9861494);for(let t of[3.51,8.35]){n.box(-.79,3.33,t,1.58,6.66,.78,Hn,12161139);for(let i=1;i<31;i++)n.side(-1.596,.21*i,t,.78,.016,"white",8214853)}n.side(-1.11,5.23,5.94,-4.46,2.88,"arches"),n.box(-1.39,3.53,5.94,.77,1.01,4.99,1579037),n.floor(-1.88,.052,5.94,5.7,6.91,"halo",16748873,.21),n.side(-1.791,3.52,5.94,-5,1.02,"mcd"),n.floor(-1,3,5.95,1.87,4.45,"white",10885412),n.side(-.14,1.75,5.94,4.09,2.66,"glazing",6772323,.46);for(let t of[4.15,5.18,6.83,7.81])n.box(-.2,1.78,t,.1,2.55,.085,ui);n.box(-.21,2.79,5.96,.11,.124,3.73,ui),n.side(-.29,1.66,4.61,-.88,.96,"arches"),n.side(-.3,.96,4.61,.88,.4,"white",2499114);for(let t=0;t<3;t++)n.box(-1.24+.46*t,.083+.166*t,5.94,.46,.166,4.07,Hn,7430229,11441793),n.side(-1.48+.46*t,.164+t*.166,5.94,4.07,.017,"white",Fi);n.box(-.72,1.05,7.39,.19,1.44,.75,ui),n.side(-.83,1.12,7.39,-.7,1.07,"diner"),n.floor(-1.68,.042,5.94,4.42,5.54,"lit",16744246,.68);for(let[t,i,s]of[["watsons",8.74,17.04],["cafe",17.04,24.1],["seven",24.1,33],["coffee",33,43],["star",43,54],["beauty",54,64.8]]){let r=s-i,o=(i+s)/2,a=t==="watsons",l=a?38041:t==="cafe"?14179106:2112320;n.side(-.12,5.16,o,-r,2.83,"curtain",7049871),n.side(-.44,1.61,o,-r,3.22,a?"pharmacy":"glass");for(let c of wh)n.box(-.66,3.32,o+c*(r/2-.14),1.32,6.62,.28,Hn,$n),n.box(-.63,1.56,o+c*1.06,.4,3.12,.083,ui,Fi),n.box(-.63,1.56,o+c*.12,.12,3.12,.042,ui),n.box(-.84,1.32,o+c*.2,.068,.62,.048,Fi);n.side(-.518,1.57,o,-2.09,3.14,"glazing",3616825,.72),n.box(-.62,3.62,o,1.27,1,r-.29,ui,l),n.side(-1.27,3.63,o-(a?.85:0),-Math.min(a?4.95:5.39,r-.64),.91,t),n.side(-1.28,3.147,o,r-.29,.046,"white",a?16738131:Fi),n.floor(-1,.033,o,3.6,r,"lit",a?6291450:16767633,.54),a&&(n.front(-1.51,3.69,i+.43,-.84,.94,"rx"),n.side(-.56,5.41,s-1.65,-6.76,1.95,"beauty"),n.side(-.58,2.93,s-2.07,3.6,.041,"white",15663096))}for(let[t,i]of bh){n.box(t,.31,i,1.58,.62,1.58,Hn,$n,Fr),n.box(t,2.49,i,.34,4.73,.32,4535864);for(let s=0;s<5;s++){let r=s*Math.PI/5;n.q(t,6.6,i,10.34*Math.cos(r),0,10.34*Math.sin(r),0,-9.89,0,"tree",13369262)}n.floor(t,.044,i,7.12,8.7,"shade",16777215,.84)}for(let t=0;t<6;t++){let i=4.6+t*10;n.floor(-8,.024,i,15.94,9.97,"stone",t%2?12692650:11971764),n.floor(-14.31,.028,i,.13,10,"white",12166811);for(let s=0;s<8;s++)n.floor(-14.29,.029,i+s*1.27-4.3,.32,.48,"white",6577249);n.floor(-.83,.032,i,6,12,"shade",16777215,.52),n.floor(-4,.039,i,7,12,"lit",16762006,.34)}Fx(n),on.place(n,e)}function Fx(n){n.box(-5,3.67,-8.32,38,.22,4.38,Hn,9352624,8033428);for(let t of wh)n.front(-5,3.69,-8.32+t*2.21,38,.33,"white",16770753);for(let t of Sh)n.box(t,1.82,-8.32,.23,3.63,.23,10991281,7507343),n.box(t,.35,-8.32,.47,.7,.47,6907240,$n),n.box(t,3.42,-8.32,.21,.23,4.23,7239541),n.box(t-1,3.52,-8.32+.92,1.92,.068,.16,16774358),n.floor(t,3.47,-8.32+.92,5.44,2.1,"halo",16767652,.54),n.floor(t,.031,-8.32,6,4.5,"lit",12244188,.34);for(let t=0;t<=14;t++)n.box(-16+t*1.78,.53,-11.28,.08,1.06,.08,$n);for(let t of[.17,.56,1.07])n.box(-3.54,t,-11.28,25,.069,.074,10202036,Fi);for(let t=0;t<7;t++)for(let i=0;i<2;i++)n.floor(-25+6*t,.018,-3.63-6*i,6.01,6.01,"stone",i?13025219:12105151);for(let t of[-.63,-5.65,-11.8])n.floor(-7,.023,t,42,.088,"white",13877412);n.box(16,4.93,-18,4,9.86,36,9669505,Fr),n.side(13.96,3.8,-18,36,6.4,"white",2708313);for(let t=0;t<6;t++){let i=-3-6*t;n.side(13.92,2.01,i,-5.87,3.7,"glass",9941693),n.side(13.92,5.59,i,-5.87,3.26,"glazing",7331285,.47)}for(let t=0;t<=48;t++){let i=-t*.75;n.side(13.87,5.56,i,.082,3.39,"white",14411724),n.box(13.85,8.62,i,.61,2.36,.14,10327431,16772567)}for(let t of[3.9,7.36,9.84])n.box(13.62,t,-18,1.09,.24,36,$n,Fr);for(let t=0;t<17;t++){let i=-1.1-2.1*t;n.side(14.49,11.13,i,.038,2.78,"white",Fi),n.q(14.5,12.07,i+.45,0,-.16,.91,0,-.57,0,"white",t%2?12462651:16008761)}n.side(13.03,3.97,-5,-7.56,1,"hc")}var je={time:2,mode:0,wind:.06,rain:0,wet:0,inside:!1,t:0},Th=["07:30","13:00","18:35","21:00"],Eh=["\u6E05\u6668","\u65E5\u7167","\u9EC3\u660F","\u591C\u665A"],Ah=["\u5929\u6674","\u843D\u96E8","\u5F37\u98A8","\u6A6B\u98A8\u6A6B\u96E8"];function kl(n,e){Object.assign(je,{time:n,mode:e,wind:[.05,.24,1,1][e],rain:[0,.74,0,1][e],wet:[0,.98,.14,1][e]})}function _d(n,e){let[t,i]=zt.inverse(n.x,n.z),[s,r]=Ot(n.x,n.z),[o,a]=Ht.inverse(n.x,n.z);je.inside=Math.abs(i)<11&&t>15&&t<65||s>-18&&s<36&&r>5&&r<299||Math.abs(o)<7.5&&a>0&&a<100,je.t=e}function vd(n){let e=n.getContext("2d"),t=mt(961),i=!1,s=Array.from({length:610},()=>[t(),t(),.3+t()*.7]);return(r,o,a,l)=>{let{wind:c,rain:h,inside:f,t:d}=je;if(f||!h&&c<.5){i&&e.clearRect(0,0,n.width,n.height),i=!1;return}i=!0,(n.width!==r||n.height!==o)&&(n.width=r,n.height=o),e.clearRect(0,0,r,o);let u=(.98*Math.sin(a+.85)+.16)*c,g=1+.27*Math.sin(d*2.56)+.19*Math.sin(d*1.17);if(h){e.strokeStyle="#deeaff66",e.lineWidth=.95,e.beginPath();let x=rt(Math.round(r*o/(l?3800:2300)*h),92,560);for(let m=0;m<x;m++){let[p,w,y]=s[m],T=d*y,A=(p+T*u*.86+1e3)%1*(r+120)-60,S=(w+T*1.83)%1*(o+90)-45;e.moveTo(A,S),e.lineTo(A+u*y*g*26,S+18*y)}e.stroke(),e.fillStyle="#94aacc13",e.fillRect(0,0,r,o)}if(c>.5)for(let x=0;x<33;x++){let[m,p,w]=s[x],y=(m+d*w*.5*(Math.sign(u)||1)+1e3)%1*r,T=o*(p+.068*Math.sin(x+d*4.3));e.fillStyle=x%2?"#c59644b8":"#8e9545b8",e.beginPath(),e.ellipse(y,T,8*w,2.9*w,d*4+x,0,6.29),e.fill()}}}var Pn=6144,wt=1024,yd=Pn/tt,zl=n=>Pn*.5+yd*n,Ox=[["#ffcd82","#ffb680","#ffa68b","#ba93ab","#648bc6","#2258a4","#203479"],["#bcd0df","#99c2e5","#79ade5","#4d90e2","#1f6ed0","#0d4aa3","#173571"],["#ffac39","#ff771c","#ee511e","#bf3341","#742b66","#2a256c","#101349"],["#fa604a","#d54062","#a12965","#761f64","#361c61","#191650","#0b0e30"]],Ch=["#ffd371","#ffb02e","#ff6550","#ff2681","#00deef","#f0ddca","#b543ff","#ff8041"];function Rh(n){let e=tr(Pn,wt),t=mt(93456),i=n<2,s=n===3,r=n===2,o=e.createLinearGradient(0,wt,0,0);Ox[n].forEach((u,g)=>o.addColorStop([0,.105,.215,.34,.48,.69,1][g],u)),P(e,o,0,0,Pn,wt);let a=zl([-2.41,-2.69,-1.375,-1.09][n]),l=wt-[181,577,178,420][n];s?(ut(e,"#ffe6a969",a,l,99),Xe(e,"#ffe7b9",a,l,17)):(ut(e,i?"#fffbc791":"#ff8d16ed",a,l,n===1?396:716,.5),ut(e,r?"#ffbf223d":"#fff9c5ba",a,l,158,.92),Xe(e,r?"#ffca45":n?"#fffff4":"#fff3bd",a,l,r?43:28));for(let u=0;u<42;u++){let g=t()*Pn,x=wt-125-t()*532,m=60+t()*730;for(let p=0;p<10;p++){let w=g+t()*m*.76,y=x+t()*10+u%4*2,T=m*(.14+t()*.26);He(e,i?"#fffded15":s?"#3920481c":"#ffa25412",w,y+1,w+.23*T,y-3,w+T,y-1,w+.51*T,y+3)}}if(s)for(let u=0;u<501;u++)P(e,"#f4e8ce65",t()*Pn,100+t()*491,1,1);for(let u=0;u<3;u++){let g=0;for(let x=0;x<Pn;x+=3){let m=(x-Pn*.5)/yd,p=Math.exp(-((m+1.55)**2)*5.8);g=g*.905+(t()-.52)*5.6;let w=93+p*82+23*Math.sin(x/161+u)+15*Math.cos(x/65+u*2)+6*Math.cos(x/24)+g-u*27;P(e,(i?["#879eb9","#667e99","#526576"]:s?["#872654","#5c254e","#42213d"]:["#cb5444","#a83f43","#763943"])[u],x,wt-w,3,w),!i&&t()<.44&&P(e,"#ffb56882",x,wt-w+4+t()*30,2,1.5)}}let c=u=>u[Math.floor(t()*u.length)];function h(u,g,x,m,p=0){let w=u+g,y=wt-x,T=u+g*.5,A=m===2,S=m===0,C=c(i?["#475767","#68747a","#806e5e","#55555e","#575d65"]:s?["#1b1a2a","#20152b","#2c203f","#252038","#181827"]:["#382131","#472631","#4b2c35","#332633","#52303a"]),M=i?"#23334477":"#160f2377",v=c(["#ffd08d","#ffb24d","#ffe3ac","#ff973d","#e9e0a4"]),R=g>43?5:4,D=c(Ch);e.globalAlpha=1,P(e,C,u,y,g,x),P(e,M,u,y,g*.26,x),P(e,i?"#eddac481":"#ffac623d",w-g*.13,y,g*.13,x),P(e,i?"#364456":"#231b29",u,y,g,3);for(let U=y+5;U<wt-2;U+=R){let O=t()<.13;for(let W=u+2;W<w-1;W+=R){let H=O||t()<(s?.48:.29);!i&&!H||(e.globalAlpha=.38+t()*.55,P(e,i?H?"#a9bfcd":"#273444":v,W,U,R-1.75,R*.51))}e.globalAlpha=1,(U-y-5)%(R*6)===0&&P(e,"#13122770",u,U-1,g,1)}if(S){P(e,i?"#94acc471":s?"#89144348":"#ea604062",u,y,g,x);return}if(p===1){for(let U=0;U<6;U++)P(e,C,u+U*4,y-4*U,g-8*U,6),P(e,i?"#cce0eb":"#ffe9b9",u+4*U,y-U*4,g-8*U,1);for(let U=2;U<g;U+=5){let O=y-4*Math.min(5,Math.floor(Math.min(U,g-U)/4));P(e,i?"#9ebccc":"#c9dde2a1",u+U,O,1.7,wt-O),P(e,i?"#d3dddf":"#fff3bd",u+U,O,2.4,41)}for(let U=1;U<=3;U++)P(e,"#1d2034",u,y+U*x/4,g,4)}else if(p===2){He(e,C,u,y,w,y-36,w,y+1);let U=i?"#dfebfa":"#fff5d8";for(let O of[w-1,w-8])st(e,U,1.55,O,y-32,O,y-70);st(e,U,2,u,wt,u,y,w,y-36,w,wt);for(let O=0;O<4;O++){let W=y+x*O/4;st(e,U,2.3,u,W,w,W+x/4),st(e,U,1.9,w,W,u,W+x/4)}}else if(p===3){He(e,C,u,y,T,y-34,w,y),st(e,"#ffdf96",2.1,u,wt,u,y,T,y-34,w,y,w,wt),st(e,"#fff1b6",1.6,T,y-35,T,y-75);for(let U=0;U<4;U++)P(e,Ch[U],T-2,y-41-6*U,4,5);for(let U=0;U<4;U++)P(e,"#f7c285",u,y+45*U,g,1.6)}else g>25&&t()<.4&&(P(e,C,u+g*.15,y-6,g*.6,6),P(e,C,T,y-18,1,16),P(e,"#ff574a",T-1,y-20,3,2)),!i&&g>23&&t()<(A?.64:.38)&&(P(e,D,u+1,y+1,g-2,2),!A&&t()<.45&&P(e,D,u+g*.24,y+2,1.4,x*.92),g>30&&t()<.72&&(P(e,"#221721",u+2,y+3,g-4,14),Fe(e,D,c(["\u9999\u6E2F","\u4E5D\u9F8D","\u4E2D\u74B0","\u661F\u5149","H K","\u7DAD\u6E2F"]),T,y+9,10,g-5)),ut(e,D+"66",T,y+4,g*.84,.56));!i&&p&&ut(e,p===3?"#ff9b443e":"#fffbc829",T,y,g*1.25)}for(let u=0;u<2;u++)for(let g=-26;g<Pn;){let x=12+t()**1.2*39,m=30+t()**1.5*(u===0?96:115);Math.abs(g-a)<96&&(m*=.73),h(g,x,m,u),g+=x*(.78+.3*t())}for(let[u,g,x,m]of[[-2.34,58,222,3],[-1.91,54,168,0],[-1.69,48,136,0],[-1.53,48,195,2],[-1.38,52,139,0],[-1.08,45,166,0],[-.909,42,169,0],[-.815,64,303,1],[-.657,44,177,0],[-.465,53,148,0],[1.08,78,313,0]])h(zl(u)-g/2,g,x,1,m);for(let u=-3;u<Pn;){let g=13+47*t();h(u,g,14+t()*44,2),u+=g*.95}let f=zl(-2.17);for(let u=0;u<3;u++){let g=f+u*43,x=wt-30-u*3;He(e,"#212236",g-39,wt,g-39,x,g-15,x-19,g+29,x-31,g+61,x-29,g+25,x-14,g+25,wt),st(e,i?"#b8bcc0":"#ffc676",3,g-39,x,g-15,x-19,g+29,x-31,g+61,x-29);for(let m=0;m<11;m++)P(e,i?"#60808e":"#ffbf61",g-33+m*5,wt-23,3,18)}let d=zl(-1.026);for(let u=0;u<24;u++){let g=u/24*tt,x=d+25*Math.sin(g),m=wt-33-26*Math.cos(g);st(e,"#eda594bb",1,d,wt-33,x,m),Xe(e,i?"#9b3d44":"#ff4a35",x,m,2.31)}for(let u=0;u<Pn;u+=4){let g=c(Ch);P(e,i?"#b2b3aa":"#ffe39f",u,wt-6,4,2),P(e,i?"#7c7770":g,u,wt-5-t()*7,3,2),!i&&t()<.36&&ut(e,g+"99",u,wt-6,11)}r&&ut(e,"#f65f173f",a,wt-110,545,.58),P(e,i?"#375067":"#1e1628",0,wt-2,Pn,2);for(let u=0;u<90;u++)e.globalAlpha=1-u/90,e.drawImage(e.canvas,Pn-1-u,0,1,wt,u,0,1,wt);return e.globalAlpha=1,Lt(e,5,mt(56)),e.canvas}var Oi=6144,Vl=1024,Md=Oi/tt,Bx=n=>Oi/2+n*Md;function Sd(){let n=mt(412),e=tr(512,512);for(let s=0;s<3200;s++){let r=n()*512,o=n()*512,a=n()*22+1;for(let l of[r,r-512])He(e,n()<.31?"#ffebce42":"#150d285e",l,o,l+a/2,o-1-n()*2,l+a,o,l+.6*a,o+2)}let t=2,i=Rh(2);return{sky:i,wave:e.canvas,change(s){return s===t?!1:(t=s,i.getContext("2d").drawImage(Rh(s),0,0),!0)}}}var bd=`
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
 float row=d*473.;
 vec2 tex=vec2((u+angles.x)*.4/(.19+1.8*d),log(d+.028)*.71);
 vec4 wave=texture2D(ripples,tex+vec2(-.031,.042)*time);
 float h=sin(row*2.74+time*1.42+sin(54.*u+row*.4-time))*0.58+sin(row*.95-time*3.21)*.33+.64*(wave.a-.22);
 float swing=sin(row*1.24+time*2.+u*13.)+sin(row*3.76-time*2.);
 float v=d*max(.018,.63+h*.82);
 vec3 reflected=skyline(u+swing*(.001+.021*d)+wave.a*.009,v);
 vec3 base=mix(vec3(.138,.11,.23),vec3(.058,.049,.118),min(1.,2.8*d));
 if(weather.x<1.5)base=mix(vec3(.19,.38,.48),vec3(.06,.19,.26),min(1.,d*1.6));
 float brightness=max(reflected.r,max(reflected.g,reflected.b));
 float strength=.62/(1.+2.85*d)+.47*smoothstep(.56,.96,brightness);
 vec3 col=mix(base,reflected,min(.95,strength));
 col=mix(col,wave.rgb,wave.a*.52);
 col+=vec3(.105,.064,.044)*max(0.,h-.59);
 gl_FragColor=vec4(col,1.);
}`;function wd(n,{sky:e,wave:t},i){let s=new Uint32Array(e.getContext("2d").getImageData(0,0,Oi,Vl).data.buffer),r=new Uint32Array(t.getContext("2d").getImageData(0,0,512,512).data.buffer),o,a,l,c,h,f,d,u="",g,x;return(m,p,w,y,T,A,S)=>{i.changed&&(s=new Uint32Array(e.getContext("2d").getImageData(0,0,Oi,Vl).data.buffer),u=""),A*=1+i.wind*1.7;let I=Math.round(p*.5+Math.tan(T)*w);if((!o||o.width!==m||o.height!==p)&&(o=n.createImageData(m,p),a=new Uint32Array(o.data.buffer),l=a.slice(),c=new Int32Array(m),h=new Float32Array(m),u="",f=Float32Array.from(h,(C,M)=>Math.sin(54*M/m)),d=Float32Array.from(h,(C,M)=>Math.cos(54*M/m))),u!==y||g!==I||x!==i.rain){x=i.rain,u=y,g=I;for(let C=0;C<m;C++){let M=(C+.5-m*.5)/w;c[C]=(Bx(y+Math.atan(M*Math.cos(T)))%Oi+Oi)%Oi|0,h[C]=Md/(w*Math.sqrt(1+M*M))}for(let C=0;C<Math.min(p,I);C++)for(let M=0,v=C*m;M<m;M++){let R=Math.max(0,Vl-1-((I-C)*h[M]|0)),D=s[R*Oi+c[M]];if(i.rain){let U=i.rain*.51,O=1-U;D=4278190080|(D>>16&255)*O+135*U<<16|(D>>8&255)*O+115*U<<8|(D&255)*O+108*U}l[v+M]=D}}a.set(l);for(let C=Math.max(I,0);C<p;C++){let M=S[2*C],v=S[2*C+1];if(M>=v)continue;let R=(C-I)/w,D=R*473,U=(Math.sin(D*1.24+A*2)+Math.sin(D*3.76-A*2))*(.001+.021*R)*m,O=(Math.log(R+.028)*363+3600+A*19&511)*512,W=512/(m*(.33+R*2)),H=i.time<2?[29,72,93]:[21,17,43],Q=.62/(1+2.85*R),V=y*120-A*13+M*W,te=Math.sin(D*.95-A*3.21)*.33,pe=Math.sin(D*.4-A),ae=Math.cos(D*.4-A),fe=Math.sin(D*2.74+A*1.42),nt=Math.cos(D*2.74+A*1.42);for(let Ze=M,qe=C*m;Ze<v;Ze++,V+=W){let J=r[O+(V&511)],$=(J>>>24)*.00212,ge=1-$,Pe=f[Ze]*ae+d[Ze]*pe,ie=Pe*Pe,Oe=(fe*(1-ie*(.5-.04*ie))+nt*Pe*(1-ie*.16))*.58+te+1.19*$-.14,Ut=Math.max(0,Math.min(m-1,Ze+U+5*$|0)),L=Math.max(0,Vl-1-((C-I)*h[Ze]*Math.max(.018,.63+Oe*.82)|0)),ot=s[L*Oi+c[Ut]],Be=ot&255,Le=ot>>8&255,be=ot>>16&255,Qe=Math.min(.95,Q+.47*rt((Math.max(Be,Le,be)-143)/101)),Y=(J&255)*$+ge*(Be*Qe+H[0]*(1-Qe)),Ee=(J>>8&255)*$+ge*(Le*Qe+H[1]*(1-Qe)),Ye=(J>>16&255)*$+ge*(be*Qe+H[2]*(1-Qe));a[qe+Ze]=4278190080|Ye<<16|Ee<<8|Y}}n.putImageData(o,0,0)}}var jn=class{constructor(e=!1){this.faces=[],this.len=0,this.gpuPeople=e,this.parts=new Map}clear(){this.len=0;for(let e of this.parts.values())e.n=0}q(e,t,i,s,r,o,a,l,c,h="white",f=16777215,d=1){var g,x;let u=(g=this.faces)[x=this.len++]??(g[x]=new Array(14));u[0]=e,u[1]=t,u[2]=i,u[3]=s,u[4]=r,u[5]=o,u[6]=a,u[7]=l,u[8]=c,u[9]=Ms[h],u[10]=f>>16,u[11]=f>>8&255,u[12]=f&255,u[13]=d}front(e,t,i,s,r,...o){this.q(e,t,i,s,0,0,0,-r,0,...o)}side(e,t,i,s,r,...o){this.q(e,t,i,0,0,-s,0,-r,0,...o)}floor(e,t,i,s,r,...o){this.q(e,t,i,s,0,0,0,0,r,...o)}box(e,t,i,s,r,o,a,l=a,c=a){this.front(e,t,i+o*.5,s,r,"white",a),this.front(e,t,i-o*.5,s,r,"white",a),this.side(e-s*.5,t,i,o,r,"white",l),this.side(e+s*.5,t,i,o,r,"white",l),this.floor(e,t+r*.5,i,s,o,"white",c),this.floor(e,t-r*.5,i,s,o,"white",l)}sprite(e,t,i,s,r,o,...a){this.q(e,t,i,s*Math.cos(o),0,s*Math.sin(o),0,-r,0,...a)}};function Ih(){let n=new en(64,1,.055,280);return n.rotation.order="YXZ",n}function Td(n,e){let t=Sd(),i=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!i){let M=wd(e.getContext("2d",{alpha:!1}),t,je),v=kx(n);return{...v,ocean(R,D,U,O,W,H){je.changed=t.change(je.time),M(R,D,U,O,W,H,v.spans())}}}e.hidden=!0;let s=new Ll({canvas:n,context:i,alpha:!0,antialias:!0});s.setClearColor(0,0),s.setPixelRatio(1);let r=new fo,o=new Us(_i.canvas);o.flipY=!1,o.anisotropy=Math.min(4,s.capabilities.getMaxAnisotropy());let a=new Us(t.sky),l=new Us(t.wave);for(let M of[a,l])M.flipY=!1,M.wrapS=Is,M.generateMipmaps=!1,M.minFilter=En;l.wrapT=Is;let c={value:new St},h={weather:c,panorama:{value:a},ripples:{value:l},frame:{value:new St},angles:{value:new ht}},f=Yu(r,o,c),d=new tn(new ji(2,2),new nn({uniforms:h,vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:bd,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=1,r.add(d);let u=Ih(),g=new On(2,2),x={value:null},m={value:-100},p={value:0},w={value:new ht},y=new ji,T=[0,1].map(M=>new nn({uniforms:{sheet:{value:o},polish:x,plane:m,pass:p,display:w,weather:c,clock:h.frame},transparent:!!M,depthWrite:!M,side:gn,forceSinglePass:!0,vertexShader:`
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
  bool foliage=(sheetRect.z>.09&&abs(sheetRect.w-.15)<.001)||(abs(sheetRect.z-.07983)<.0002&&abs(sheetRect.w-.12461)<.0002);
  if(weather.z>.45 && foliage && world.y>2. && world.y<10.)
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
  if(col.a < ${M?"0.012":"0.42"})discard;
  bool outside=weather.w<.5;
  bool day=weather.x<1.5;
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  vec3 sun=normalize(day?vec3(-.55,.87,-.33):vec3(-.89,.39,-.38));
  float exposure=dot(n,sun)*.5+.5;
  float lit=floor(exposure*4.+.24)/4.;
  vec3 key=day?vec3(.44,.37,.29):vec3(.39,.253,.136);
  vec3 ambient=day?vec3(.78,.78,.85):weather.x>2.5?vec3(.44,.48,.66):vec3(.69,.56,.64);
  float bright=max(col.r,max(col.g,col.b));
  float emission=smoothstep(.67,.98,bright)*.83;
  vec3 base=col.rgb;
  vec3 illumination=ambient+key*lit;
  if(!outside)illumination=vec3(.85,.77,.74)+vec3(.25,.19,.08)*lit;
  if(weather.x<.5)illumination*=vec3(1.07,.96,.88);
  col.rgb=base*mix(illumination,vec3(1.12,1.06,1.01),emission);
  col.rgb+=vec3(.019,.012,.017);
  if(outside)col.rgb=mix(col.rgb,vec3(.23,.28,.38),weather.y*.21);
  vec3 fog=day?vec3(.54,.64,.75):weather.x>2.5?vec3(.36,.13,.3):vec3(.66,.325,.26);
  col.rgb=mix(col.rgb,fog,min(.93,depth*(.0034+weather.y*.002)+smoothstep(78.,174.,depth)*.52));
  col.rgb=floor(col.rgb*55.+.5)/55.;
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
   if(plane<.01||abs(plane-.119)<.001)amount=(.18+.28*puddle)*w+.048;
   col.rgb=mix(col.rgb,c.rgb,amount*c.a);
  }
  gl_FragColor=col;
 }`})),A=new Map,S=new Mt;function I(M){for(let v of M)v&&(r.remove(v),v.geometry.dispose(),v.dispose())}function C(M,v){let R=A.get(M);if(!(R&&!v)){R||(R=[],A.set(M,R));for(let D=0;D<2;D++){let U=0;for(let Q=0;Q<M.len;Q++)+(M.faces[Q][13]<1)===D&&U++;let O=R[D];if(!U){O&&(O.count=0);continue}if(!O||U>O.instanceMatrix.count){O&&I([O]);let Q=v?2**Math.ceil(Math.log2(U)):U,V=y.clone();for(let te of["sheetRect","tint"])V.setAttribute(te,new Ri(new Float32Array(Q*4),4));O=R[D]=new Ds(V,T[D],Q),O.frustumCulled=!v,v&&O.instanceMatrix.setUsage(Tr),r.add(O)}O.count=U;let W=O.geometry.attributes,H=0;for(let Q=0;Q<M.len;Q++){let V=M.faces[Q];if(+(V[13]<1)!==D)continue;let te=V[9];S.set(V[3],-V[6],0,V[0],V[4],-V[7],0,V[1],V[5],-V[8],0,V[2],0,0,0,1),O.setMatrixAt(H,S),te===Ms.white?W.sheetRect.setXYZW(H,(te.x+2)/4096,(te.y+2)/vi,0,0):W.sheetRect.setXYZW(H,(te.x+.5)/4096,(te.y+.5)/vi,(te.w-1)/4096,(te.h-1)/vi),W.tint.setXYZW(H++,V[10]/255,V[11]/255,V[12]/255,V[13])}O.instanceMatrix.needsUpdate=W.sheetRect.needsUpdate=W.tint.needsUpdate=!0,v||O.computeBoundingSphere()}}}return{name:"Three.js \xB7 WebGL 2",ocean(M,v,R,D,U,O){t.change(je.time)&&(a.needsUpdate=!0),c.value.set(je.time,je.rain,je.wind,+je.inside),h.frame.value.set(M,v,R,O),h.angles.value.set(D,U)},resize(M,v){s.setSize(M,v,!1),w.value.set(M,v);let R=Math.min(.42,516/Math.max(M,v));g.setSize(Math.max(1,Math.round(R*M)),Math.max(1,Math.round(R*v)))},draw(M,v,R,D){for(let[te,pe]of A)te!==R&&!v.includes(te)&&(I(pe),A.delete(te));for(let te of v)C(te,!1);C(R,!0),f(R);let{x:U,y:O,z:W}=M.position,[H,Q]=Ot(U,W),V=0;return m.value=-100,D&&Q>=-25&&Q<343&&(H>-18&&H<36&&Q<.05&&(m.value=.024),H>-18&&H<36&&Q>9.57&&Q<287.04&&(m.value=Je),O>bt+1&&Q>=299&&(m.value=bt)),D&&je.wet>.3&&!je.inside&&m.value<0&&(m.value=ys(U,W)>=0?.119:.001),m.value>0&&(u.copy(M),u.position.y=2*m.value-O,u.rotation.x*=-1,p.value=1,x.value=null,d.visible=!1,s.setRenderTarget(g),s.render(r,u),V=s.info.render.calls,s.setRenderTarget(null),p.value=0,x.value=g.texture,d.visible=!0),s.render(r,M),s.info.render.calls+V+" draws"}}}function kx(n){let e=n.getContext("2d"),t=_i.getImageData(0,0,4096,vi).data,i,s,r,o,a,l,c,h,f=[],d,u=new Mt,g=.055,x=Array.from({length:10},()=>new Float64Array(5)),m,p,w,y;function T(S){let I=S[9],C=u.elements,M=S[3]*C[0]+S[4]*C[4]+S[5]*C[8],v=S[3]*C[1]+S[4]*C[5]+S[5]*C[9],R=-(S[3]*C[2]+S[4]*C[6]+S[5]*C[10]),D=S[6]*C[0]+S[7]*C[4]+S[8]*C[8],U=S[6]*C[1]+S[7]*C[5]+S[8]*C[9],O=-(S[6]*C[2]+S[7]*C[6]+S[8]*C[10]),W=-(S[0]*C[2]+S[1]*C[6]+S[2]*C[10]+C[14]),H=W+(Math.abs(R)+Math.abs(O))*.5;if(H<g)return;let Q=S[0]*C[0]+S[1]*C[4]+S[2]*C[8]+C[12],V=S[0]*C[1]+S[1]*C[5]+S[2]*C[9]+C[13];if((Math.abs(Q)-(Math.abs(M)+Math.abs(D))*.5)*d>H*i*.5||(Math.abs(V)-(Math.abs(v)+Math.abs(U))*.5)*d>H*s*.5)return;for(let Ae=0;Ae<4;Ae++){let b=Ae===1||Ae===2?.5:-.5,_=Ae>1?.5:-.5,F=x[Ae];F[0]=Q+M*b+D*_,F[1]=V+v*b+U*_,F[2]=W+R*b+O*_,F[3]=I.x+.5+(I.w-1)*(b+.5),F[4]=I.y+.5+(I.h-1)*(_+.5)}let te=4;for(let Ae=0;Ae<4;Ae++){let b=x[(Ae+3)%4],_=x[Ae];if(b[2]<g!=_[2]<g){let F=(g-b[2])/(_[2]-b[2]),Z=x[te++];for(let K=0;K<5;K++)Z[K]=b[K]+(_[K]-b[K])*F}_[2]>=g&&x[te++].set(_)}if(te<7)return;let pe=s,ae=0,fe=i,nt=0;for(let Ae=4;Ae<te;Ae++){let b=x[Ae],_=1/b[2];b[0]=b[0]*d*_+i*.5,b[1]=s*.5-b[1]*d*_,b[2]=_,b[3]*=_,b[4]*=_,pe=Math.min(pe,b[1]),ae=Math.max(ae,b[1]),fe=Math.min(fe,b[0]),nt=Math.max(nt,b[0])}if(nt<0||fe>=i||ae<0||pe>=s)return;pe=Math.max(0,Math.ceil(pe-.5)),ae=Math.min(s,Math.ceil(ae-.5));let Ze=0;for(let Ae=4;Ae<te;Ae++){let b=x[Ae],_=x[Ae+1===te?4:Ae+1];Ze+=b[0]*_[1]-_[0]*b[1]}if(Math.abs(Ze)<.22)return;w++;for(let Ae=4;Ae<te;Ae++){let b=x[Ae],_=x[Ae+1===te?4:Ae+1],F=b[1]>_[1]==Ze>0?m:p;if(b[1]>_[1]){let Me=b;b=_,_=Me}let Z=Math.max(pe,Math.ceil(b[1]-.5)),K=Math.min(ae,Math.ceil(_[1]-.5));if(Z>=K)continue;let z=1/(_[1]-b[1]);for(let Me=Z;Me<K;Me++){let oe=(Me+.5-b[1])*z,ce=Me*4;F[ce]=b[0]+(_[0]-b[0])*oe,F[ce+1]=b[2]+(_[2]-b[2])*oe,F[ce+2]=b[3]+(_[3]-b[3])*oe,F[ce+3]=b[4]+(_[4]-b[4])*oe}}let qe=Math.min(.9,Math.max(0,W*(.0034+.002*je.rain))+Math.max(0,(W-78)*.0055)),J=S[13],$=I===Ms.white,ge=je.time===3,Pe=je.time<2,ie=je.inside,Oe=Pe?138:ge?91:164,Ut=Pe?159:ge?34:82,L=Pe?195:ge?81:72,ot=S[4]*S[8]-S[5]*S[7],Be=S[5]*S[6]-S[3]*S[8],Le=S[3]*S[7]-S[4]*S[6],be=Math.abs((ot*.79-Be*.54+Le*.29)/Math.sqrt(ot*ot+Be*Be+Le*Le+1e-8)),Qe=$&&Math.max(S[10],S[11],S[12])<221?.74+be*.32:1,Y=S[10]*(1-qe)/255*Qe,Ee=S[11]*(1-qe)/255*Qe,Ye=S[12]*(1-qe)/255*Qe;for(let Ae=pe;Ae<ae;Ae++){let b=Ae*4,_=m[b],F=p[b],Z=Math.max(0,Math.ceil(_-.5)),K=Math.min(i,Math.ceil(F-.5));if(K<=Z)continue;let z=1/(F-_),Me=(p[b+1]-m[b+1])*z,oe=(p[b+2]-m[b+2])*z,ce=(p[b+3]-m[b+3])*z,ye=Z+.5-_,ne=m[b+1]+ye*Me,de=m[b+2]+ye*oe,De=m[b+3]+ye*ce;for(let xe=Ae*i+Z,he=Ae*i+K;xe<he;xe++,ne+=Me,de+=oe,De+=ce){if(a[xe]>ne)continue;let Ce=4*xe,N=$?0:((De/ne|0)*4096+(de/ne|0))*4,re=$?J:t[N+3]*J/255;if(re<.012)continue;let ue=($?255:t[N])*Y+qe*Oe,_e=($?255:t[N+1])*Ee+qe*Ut,ee=($?255:t[N+2])*Ye+qe*L;if(J===1){if(re<.42)continue;a[xe]=ne,o[Ce]=ue,o[Ce+1]=_e,o[Ce+2]=ee,o[Ce+3]=255}else{let j=o[Ce+3]*(1-re)/255,we=j+re;o[Ce]=(ue*re+o[Ce]*j)/we,o[Ce+1]=(_e*re+o[Ce+1]*j)/we,o[Ce+2]=(ee*re+o[Ce+2]*j)/we,o[Ce+3]=255*we}}}}function A(S,I){for(let C=0;C<S.len;C++){let M=S.faces[C];M[13]<1===I&&T(M)}}return{name:"Three.js \xB7 CPU",spans:()=>y,resize(S,I){y=new Int32Array(I*2),i=n.width=S,s=n.height=I,r=e.createImageData(i,s),o=r.data,a=new Float32Array(i*s),l=a.slice(),c=o.slice(),m=new Float64Array(s*4),p=m.slice(),h=""},draw(S,I,C){u.copy(S.matrixWorldInverse),d=s*.5*S.projectionMatrix.elements[5];let M=u.elements.join(",")+" "+je.time+" "+je.mode;if(w=0,h!==M||f.length!==I.length||I.some((v,R)=>v!==f[R])){h=M,f=I.slice(),o.fill(0),a.fill(0);for(let v of I)A(v,!1);for(let v of I)A(v,!0);for(let v=0;v<s;v++){let R=0,D=i,U=i*v;for(;R<D&&a[U+R];)R++;for(;D>R&&a[U+D-1];)D--;y[2*v]=R,y[2*v+1]=D}l.set(a),c.set(o)}else o.set(c),a.set(l);return A(C,!1),A(C,!0),e.putImageData(r,0,0),"CPU"}}}var Ue=144,zx=-496,Lh=-432,rs=1.8,os=.35,Ro=12,Or=[["\u661F\u5149\u5927\u9053","\u7DAD\u6E2F\u6D77\u6FF1",...Bt(71.11,5.95).point(0,0),-1.78,-.158],["\u5C16\u6771\u7AD9","\u5DF4\u58EB\u7AD9",...pt(51,-14).point(0,0),pt(51).a+.28,.08],["\u5C16\u6C99\u5480\u9418\u6A13","\u4E5D\u5EE3\u9435\u8DEF \xB7 \u6C34\u6C60",116,-432.5,-1.565,.249],dd,ud,["\u9999\u6E2F\u592A\u7A7A\u9928","\u68B3\u58EB\u5DF4\u5229\u9053",190,-173,-.51,.18],["K11 MUSEA","\u6D77\u65C1\u5165\u53E3 \xB7 \u4E2D\u5EAD",...zt.point(-11,14),zt.a+1.09,.2],...od,["\u674E\u5C0F\u9F8D\u9285\u50CF","\u661F\u5149\u5927\u9053\u6771\u7AEF",...ni.point(6.1,-2.7),ni.a-1.99,.014],["\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3","\u89C0\u666F\u53F0 \xB7 \u6D77\u65C1\u6A13\u68AF",13,-348,-1.87,.02],["\u7684\u58EB","\u68B3\u58EB\u5DF4\u5229\u9053 \xB7 \u958B\u8ECA\u9580",...pt(-146,-10.38).point(0,0),pt(-146).a+1.48,-.17],["\u96FB\u55AE\u8ECA","\u68B3\u58EB\u5DF4\u5229\u9053 \xB7 \u9A0E\u8ECA",...pt(-313,9.66).point(0,0),pt(-313).a-1.43,-.19],["\u9999\u6E2F\u85DD\u8853\u9928","\u6D77\u65C1\u5EE3\u5834",24,-210,1.99,.21],["K11 MUSEA \u4E2D\u5EAD","\u5730\u4E0B \xB7 \u91D1\u8272\u540A\u98FE",...zt.point(26,0),zt.a+1.58,.21],["\u4E5D\u9F8D\u516C\u773E\u78BC\u982D","\u6C34\u908A\u9577\u5ECA",4.6,-365,-1.35,-.04],ed,...Ju],Bi=8675916,Hl=3023152,Io=15655107,di=16768394,as=13605468,Co=3224646;function Vx(n,e){if(n>=22&&n<=61&&Math.abs(e-Ue)<=11)return rs;if(Math.abs(e-Ue)>7.8)return 0;let t=Math.min(n-13,66-n);if(t<=0)return 0;if(t>=Ro*os)return rs;let i=Math.floor(t/os),s=rt((t/os-i)*1.6);return(i+s*s*(3-2*s))*rs/Ro}var Ph=(n,e,t)=>Math.abs(n-e)<t;function Hx(n,e){let t=Math.abs(e-Ue);return!!(t<80.32&&(n>21.68&&n<61.32&&(t>10.59||(Ph(n,22,.42)||Ph(n,61,.42))&&t>3.76)||(n>12.68&&n<21.7||n>61.28&&n<66.32)&&t>7.42&&t<11.36||n>61&&n<64.4&&Ph(t,11.55,.92)||n>18.04&&n<21.75&&t>10.85))}function Ws(n,e,t=!1){if(e<-542&&Ot(n,e)[1]>=0)return Ol(n,e,t);if(e<-448)return pd(n,e);if(e<-270)return Jh(n,e);let[i,s]=zt.inverse(n,e);return Vx(i,s+Ue)}function Gl(n,e,t=!1){if(t)return yh(n,e,!0);if(e<-450){if(td(n,e))return!0;if(e<-542){let[c,h]=Ot(n,e);if(h>342||h>6&&c>36||yh(n,e))return!0}}let[i,s]=ti(n,e),[r,o]=$t(n,e);if(r>8.1&&e>-461&&e<-138&&ys(n,e)>=0)return $u(n,e);if(i<.57||s>425||s<-925||r>15.2||n>436||e<-462&&n>179||e<-433&&md(n,e)||e>=-409&&e<=-259&&Math.abs(n-26)<1.5&&Math.abs(e+398-Math.round((e+398)/12)*12)<1.5||Math.abs(n-130)<1.5&&e>-201&&e<-134.49&&Math.abs(e+199-Math.round((e+199)/9)*9)<1.49||Math.abs(Math.abs(e+432.5)-9.1)<1.47&&n>45&&n<103.24&&Math.abs(n-46.75-Math.round((n-46.75)/11)*11)<1.47||Math.abs(e-Lh)<4.08&&Math.abs(n-36)<4.08)return!0;for(let[c,h,f,d]of[...qr,Kh])if(n>c-.3&&n<h+.3&&e>f-.3&&e<d+.3)return!0;if(Math.hypot(n-168,e+215)<21.2||e>xs[0]&&e<xs[1]&&n>8.66&&n<17.34&&(n<9.64||n>16.36)||Math.hypot(n-ni.x,e-ni.z)<2.74)return!0;if(Math.abs(s-311)<44){let[c,h]=Bt(311,66).inverse(n,e);if(Math.abs(c)<25.6&&Math.abs(h)<36.38)return!0}if(o>kt&&o<Kt){let c=o-kt,h=c-32*Math.floor(c/32),f=kt+14+16*Math.round((o-kt-14)/16);if(Math.abs(o-f)<1.56){let d=Wo(f);if(d&1&&Math.abs(r+13.1)<1.48||d&2&&Math.abs(r-12.99)<1.48)return!0}if(Math.abs(r-10.3)<.38&&Math.abs(h-10)<.45||Math.abs(r+10.3)<.38&&Math.abs(h-26)<.45||Math.abs(r-14.6)<.5&&Math.abs((c+2)%4-2)<.5)return!0}if(r<-9.3&&r>-13.5&&Math.abs(o-39)<6&&(Math.abs(r+12.7)<.45||Math.abs(o-39)<2&&Math.abs(r+11.6)<.74)||Math.abs(r)<9.5&&o>kt&&o<Kt&&Math.abs(o-Gn(o)-3)<.44&&Math.abs(Math.abs(r)-8.45)<.42)return!0;if(s>-265&&s<419){let c=Math.round((s-8)/24),h=s-(c*24+8);if(Math.abs(h)<.45&&Math.abs(i-1)<.44||Math.abs(h-6)<1.7&&Math.abs(i-10.2)<1.6&&c<16||Math.abs(h+5)<1.76&&i<2.05&&s>-100)return!0}let[a,l]=zt.inverse(n,e);return Math.abs(l)>12&&Math.abs(l)<80.35&&a>18.05&&a<=21.78?!0:Hx(a,l+Ue)}function Ed(n,e,t,i,s,r,o,a){n.q((e+s)/2,(t+r)/2,i,s-e,r-t,0,0,-o,0,"white",a),n.q((e+s)/2,(t+r)/2+o/2,i,s-e,r-t,0,0,0,o,"white",a)}function Ad(n,e){let t=e?13:66,i=e?1:-1,s=Ro*os,r=e?22:61;for(let a=0;a<Ro;a++){let l=t+i*a*os,c=rs/Ro,h=c*(a+1);n.floor(l+os*i*.5,h,Ue,os+.002,15.6,"white",a%2?13349536:12757912),n.side(l,h-c*.5,Ue,15.6,c,"white",6967113),n.side(l-i*.004,h-.032,Ue,15.6,.029,"white",di),n.floor(l+os*i*.8,h+.003,Ue,.018,15.55,"white",Bi)}let o=t+i*s;n.floor((o+r)/2,rs,Ue,Math.abs(r-o)+.01,15.6,"stone",14796465);for(let a of[-1,1]){let l=Ue+a*7.62;Ed(n,t,.96,l,o,rs+.96,.079,as),Ed(n,t,.48,l,o,rs+.48,.044,as);for(let f=0;f<=4;f++)n.box(t+i*s*(f/4),.51+rs*f/4,l,.047,1.02,.047,as);let c=(t+r)*.5,h=Math.abs(t-r);n.box(c,1.02,Ue+a*9.43,h,2.04,3.26,8150603,6179135,11372652),n.box(c,2.14,Ue+a*9.43,h-.18,.32,3.1,2704181,2638648,4681528),n.front(c,1.64,Ue+a*7.782,h,1.25,"vine"),n.side(t-.012*i,1.81,Ue+a*9.43,3.26,.09,"white",di),n.side(t-.018*i,1.47,Ue+a*9.43,3.28,1.41,"vine");for(let f=0;f<7;f++){let d=f%3,u=c+(f/6-.5)*(h-1.2),g=Ue+a*(9+Math.sin(f));n.front(u,2.6+d*.12,g,1.86,1.5+d*.2,"tree"),n.side(u,2.6+d*.12,g,1.6,1.72,"tree")}}}function Ao(n,e,t,i,s,r,o,a,l,c=0){let h=.5*(e+t),f=.5*(i+s);n.q(h,r,f,t-e,0,s-i,0,-o,0,a,l),c&&n.q(h+c/2,r-o*.5,f,t-e,0,s-i,c,0,0,"white",Hl)}function Gx(n){for(let e=-80;e<80;e+=4){let t=Ue+e;for(let i=0;i<5;i++){let s=l=>19.25+1.68*Math.cos(l*.103+i*.76)+.95*Math.cos(l*.058-i*.4)+i*.6,r=s(e),o=s(e+4),a=9+i*5.24;Ao(n,r,o,t,t+4,a+2.62,5.27,"curtain",i%2?16770013:14339034),Ao(n,r-1.09,o-1.09,t,t+4,a+.44,.88,"white",i%2?12620649:11631447,4.8),Ao(n,r-1.105,o-1.105,t,t+4,a+.068,.069,"white",16768158),Ao(n,r-1.13,o-1.13,t,t+4,a+.68,.047,"white",16437123),Math.cos(e*.18+i*1.36)>.02&&Ao(n,r-1.15,o-1.15,t,t+4,a+.24,1.55,"vine",16773070)}Math.abs(e+2)>12&&(n.side(18.7,4.97,t+2,4.015,8.23,"curtain"),n.side(18.68,2.48,t+2,4.01,4.96,"boutique",15189947),n.side(18.63,5.66,t+2,4.02,1.42,"white",Hl),n.side(18.52,7.47,t+2,4.04,1.94,"vine"),e%12===0&&Math.abs(e+6)>12&&e<72&&(n.side(18.49,5.69,t+6,-7.85,1.24,"k11"),n.box(18.39,4,t,.46,8,.61,Bi,11570289,as),n.side(18.145,4.1,t,.08,7.6,"white",di)))}n.box(42,35.43,Ue,41,.89,160,Bi,13737585);for(let e of[-1,1]){for(let t=0;t<4;t++)n.front(41.4,4.4+8.8*t,Ue+80*e,39.5,8.81,"curtain");n.front(20.17,4.5,Ue+80*e,3.05,9,"white",Bi);for(let t=0;t<4;t++){let i=Ue+e*(19.99+t*16);n.side(61,4.58,i,16.02,9.2,"curtain"),n.side(61,21.95,i,16.04,25.6,"towerGlass")}n.side(61,16.44,Ue+e*78,4.01,33,"curtain")}n.side(61,22.04,Ue,24.2,26.08,"towerGlass");for(let[e,t,i]of[[Ue+44,110,48],[Ue-25,83,62],[Ue-63,218,29]]){let s=Math.ceil((t-35)/16);for(let r=0;r<s;r++){let o=43+r*16;for(let a of[-1,1])n.side(42+a*13,o,e,i,16.05,"towerGlass"),n.front(42,o,e+a*i*.5,26,16.05,"towerGlass")}for(let r=0;r<=4;r++)n.side(28.93,35+8*s,e+i*(r/4-.5),.21,16*s,"white",13546137)}}function Cd(n,e){let t=e?22:61,i=e?-1:1;for(let r of[-1,1]){n.side(t,3.66,Ue+8*r,8,3.83,"curtain"),n.side(t,.91,Ue+9.88*r,4.25,1.82,"white",Bi);for(let o=0;o<=4;o++){let a=Ue+r*(4+o*2);n.box(t,4.12,a,.36,4.78,.11,as),n.box(t,2.66,a,.62,1.78,.063,Io)}n.box(t+i*1.5,4.38,Ue+r*11.55,3.12,8.76,1.18,7032896,4337453),n.side(t+i*3.08,5.09,Ue+r*11.55,1.26,7.16,"vine")}n.side(t,7.27,Ue,24,3.46,"curtain"),n.box(t,5.68,Ue,.57,.19,22,as),n.side(t+i*.35,5.66,Ue,21.95,.056,"white",di);let s=e?6.92:3.3;n.box(t+i*s/2,8.26,Ue,s,1.74,25.7,7819328,Hl,Bi);for(let r=-1;r<=1;r++)n.floor(t+i*s/2,7.382,Ue+r*8.54,s,8.58,"atrium");n.side(t+i*(s+.01),7.5,Ue,25.72,.14,"white",di),n.side(t+i*(s+.03),8.38,Ue,i*14.8,2.48,"k11");for(let r of[Ue-6,Ue,Ue+6])n.floor(t+i*3.24,1.817,r,6.85,5.5,"lit",16762478,.62)}function Wx(n){let e=(i,s)=>[41.5+3.7*Math.cos(i)*Math.sin(s),8.8+3.7*Math.cos(s),Ue+3.7*Math.sin(i)*Math.sin(s)];function t(i,s,r,o){let[a,l,c]=i,[h,f,d]=s;for(let u of[[0,r,0],[r,0,r*.4]])n.q((a+h)/2,(l+f)/2,(c+d)/2,h-a,f-l,d-c,...u,"white",o)}for(let i=0;i<12;i++)for(let s=0;s<12;s++){let r=i*tt/12,o=Math.PI*s/12,a=Math.PI/12;for(let l of[-1,1])t(e(r+l*o,o),e(r+l*(o+a),o+a),.097,l>0?16766571:14060600);s%3===0&&t(e(r,o),e(r+tt/12,o),.12,16772265)}n.box(41.5,14.8,Ue,.036,5.21,.036,as);for(let i=0;i<12;i++){let s=41.5+2.4*Math.sin(i*23),r=Ue+2.1*Math.cos(i*34),o=8.68+Math.cos(i*17)*1.42;n.box(s,o,r,.19,.29,.19,16774562),n.side(s,o,r,2.4,2.4,"halo",16758064,.85)}n.floor(41.5,1.825,Ue,9.2,9.2,"shade",16777215,.56)}function Xx(n){for(let e=0;e<6;e++){let t=25.25+e*6.5;for(let i of[-1,1]){let s=Ue+i*11;n.front(t,4.01,s,6.52,4.42,"boutique"),e%3===1&&n.front(t,6.74,s,-i*6.5,1.1,"k11"),n.front(t,12.3,s,6.52,10.5,"curtain",14794658),n.box(t-3.15,9.6,s,.29,15.64,.44,Bi),n.box(t,7.52,s-i*.7,6.52,.51,1.57,Bi,Hl,Io),n.front(t,7.34,s-1.55*i,6.5,.065,"white",di),n.front(t,7.22,s-1.58*i,6.5,1,"vine"),n.front(t,8.45,s-1.44*i,6.5,.82,"white",10804970,.3),n.front(t,8.92,s-1.44*i,6.5,.09,"white",as),n.floor(t,1.819,Ue+7.75*i,6.55,6.45,"lit",16764790,.61)}for(let i=-1;i<=1;i++)n.floor(t,1.8,Ue+7.34*i,6.52,7.35,"stone",16772828),n.floor(t,17.64,Ue+7.34*i,6.53,7.36,"atrium")}for(let e of[-1,1]){let t=41.5+19.5*e;n.side(t-e*.09,12.6,Ue,22.1,10.1,"curtain"),n.side(t-e*.32,6.42,Ue,-e*6.86,1.05,e===1?"exit":"harbour");for(let i of[-1,1])n.floor(41.5,1.812,Ue+i*(4.27+.09*e),39,.068,"white",Bi)}Wx(n)}function qx(n){Gx(n),Ad(n,!0),Ad(n,!1),Cd(n,!0),Cd(n,!1)}function Rd(n,e,t,i){n.box(e,1.45,t,.076,2.9,.076,11675175);for(let s of[-1,1])n.front(e,2.84,t+.06*s,s*.68,.68,"kmb"),n.front(e,2.21,t+.061*s,s*.79,.46,"stop"+i),n.front(e,1.38,t+.063*s,s*.56,.93,"timetable")}function Yx(n){n.box(69.46,2.79,135,2.87,.19,9.14,7479078,11676459,14135970);for(let e=-1;e<=1;e++)n.box(68.4,1.38,135+4.39*e,.11,2.76,.12,Co),n.side(68.438,1.41,135+e*3,2.98,2.23,"white",9428708,.26);n.side(68.01,2.83,135,-8.3,.91,"mtr"),n.front(69.44,2.77,139.63,2.64,.56,"stop6"),n.box(69.32,.49,135,.54,.135,3.43,Co,Co,Io);for(let e of[-1,1])n.box(69.32,.23,135+e*1.42,.42,.46,.12,Co);n.box(69.6,2.66,135,.13,.055,8.7,di),n.side(68.33,1.43,132.95,-1.23,1.98,"timetable"),Rd(n,70.8,140.31,6);for(let e=0;e<10;e++)n.floor(71.18,.033,131+e,.37,.61,"white",16763962)}function Dh(n,e,t,i){let s=i!==1&&i!==4,r=s?13180968:12821867,o=s?10756646:11240020;n.floor(e,.021,t,4.31,14.7,"shade",16777215,.94),n.box(e,2.38,t,2.52,4.06,11.99,r,o,15655367);for(let a of[-1,1]){let l=e+1.27*a;for(let c of[1.55,3.46]){n.side(l,c,t,11.89,1.36,"white",1251368);for(let h=0;h<7;h++){let f=t-5.1+h*1.69;n.side(l+a*.018,c,f,1.57,1.17,"white",h%3?3358799:5064016),n.side(l+a*.023,c+.47,f,1.38,.041,"white",16767895);for(let d of[-1,1])n.side(l+a*.024,c-.29,f+d*.32,.36,.44,"white",2237751)}}n.side(l+a*.04,2.51,t,12,.49,"white",r),n.side(l+a*.045,2.53,t+1.25,6.72,.43,"white",16635793);for(let c of[-4.26,-2.85,3.57])n.side(l+a*.055,.64,t+c,1.29,1.28,"dot",1053218),n.side(l+a*.06,.64,t+c,.74,.73,"dot",12695730),n.side(l+a*.065,.64,t+c,.41,.4,"dot",5394785);for(let c of[1.54,3.47])n.front(e,c,t+6.007*a,2.43,1.47,"white",1054759),n.front(e,c,t+6.02*a,2.31,1.25,"white",2306114),n.front(e,c+.46,t+6.032*a,2.15,.04,"white",16766869);n.front(e,2.52,t+a*6.034,a*2.41,.6,"routeK"+(i===5?7:i));for(let c of[-1,1])n.front(e+c*.89,.62,t+6.04*a,.39,.17,"white",a>0?16773569:16197156),n.front(e+c*.89,.62,t+6.05*a,1.61,1.48,"halo",a>0?16762453:16722210,.86);n.front(e,.56,t+6.038*a,.56,.14,"white",a>0?Io:di)}for(let a of[t+5.06,t+.71]){n.side(e-1.333,1.38,a,1.28,2.2,"white",1316643);for(let l of[-1,1])n.side(e-1.34,1.41,a+l*.301,.511,1.93,"white",3490389)}}function Zx(n){let e=n.len;for(let t=-3;t<3;t++)for(let i=0;i<4;i++)n.floor(13.75+9.5*i,.016,zx+9*t+4.5,9.505,9.005,"road");for(let t=0;t<6;t++){let i=fi(t);n.box(i,.063,-496,2.36,.12,49,8419695,13352604,9470080),n.floor(i+1.04,.135,-496,.16,48,"white",16638101),n.box(i,3.17,-498,2.97,.19,41.6,2320212,2450260,5542008);for(let s of[-1,1])n.side(i+1.503*s,3.14,-498,41.63,.25,"white",11392704),n.q(i+s*.79,3.48,-498,1.68*s,-.55,0,0,0,41.64,"white",s<0?3899487:2647118);for(let s=0;s<=5;s++){let r=-478-s*8;n.box(i-.75,1.64,r,.19,3.12,.18,15064510,12234387),n.q(i-.06,2.77,r,1.48,.69,0,0,-.09,0,"white",Io),n.box(i,3.05,r-2.8,.11,.047,2.25,16773037),n.floor(i+.18,.131,r,2.01,6,"lit",16763776,.45)}n.front(i,2.97,-477.07,2.35,.57,"routeK"+t),Rd(n,i,-476,t),n.box(i-.35,.5,-497,.56,.19,3.05,4415831);for(let s of[-1,1])n.box(i-.35,.29,-497+s*1.21,.47,.4,.07,Co);for(let s=0;s<10;s++)n.floor(i+4.78,.029,-474.2-s*4.7,.094,2.85,"white",16770220),n.floor(i+.5,.139,-476.9-s*.78,.69,.074,"white",16174927)}for(let t=0;t<47;t++)n.floor(9.64+t*.79,.036,-469,.393,3.82,"white",16768131);for(let[t,i]of Mh)Dh(n,fi(t)+2.94,i,t);Jn.place(n,e),xd(n)}function Kx(n,[e,t,i,s,r,o]){let a=(i+s)/2,l=(e+t)/2,c=t-e,h=s-i,f=Math.ceil(h/12),d=r==="art"?9208457:13012078;n.box(l,o/2,a,c,o,h,6706528,3418434,12165524);for(let u=0;u<f;u++){let g=i+h*(u+.5)/f;n.side(e-.04,3.43,g,h/f+.01,6.8,"curtain"),n.side(e-.25,3.5,g-h/f/2,.61,7,"white",d),n.side(e-.05,(7+o)/2,g,h/f+.01,o-7,"stone",d),n.side(e-.17,6.94,g,h/f+.01,.128,"white",di)}n.side(e-.26,9.16,a,-14.88,2.67,r);for(let u of[i-.02,s+.02])for(let g=0;g<3;g++){let x=e+c*(g+.5)/3;n.front(x,o*.5,u,c/3+.01,o,"towerGlass",15192268),n.front(x,6.82,u+(u<i?-.02:.02),c/3+.01,.23,"white",di)}if(r==="centre")for(let u of[-1,1]){for(let g=0;g<14;g++){let x=g/14,m=(g+1)/14,p=o+18*x*x,w=o+18*m*m;n.q(l,(p+w)/2,a+u*h*(x+m)/4,c,0,0,0,w-p,u*h/28,"white",13999226),n.side(e-.015,(o+p)*.5,a+u*h*(x+m)/4,h/28+.03,p-o+.35,"stone",16434595),n.side(t+.015,(o+p)*.5,a+u*h*(x+m)/4,h/28+.03,p-o+.35,"stone",13079666);for(let y of[e,t])n.q(y,(p+w)/2,a+u*h*(x+m)/4,0,w-p,u*h/28,0,-.54,0,"white",16770740)}n.front(l,o+9,a+u*h/2,c,18,"stone",13075046)}}function Id(){let n=[],e=hd(jn);function t(s,r,o,a=0,l=0){n.push([s.x,s.z,r,()=>{let c=new jn;o(c);for(let h=0;h<c.len;h++)c.faces[h][0]-=a,c.faces[h][2]-=l;return s.place(c),c}])}t(zt,227,qx,0,Ue),t(zt,78,Xx,0,Ue),t(pt(39,-11.65),98,Yx,69.46,135),n.push([89,-503,183,()=>{let s=new jn;return Zx(s),s}]);for(let s of qr.slice(0,3)){let[r,o,a,l]=s;n.push([(r+o)/2,(a+l)/2,209,()=>{let c=new jn;return Kx(c,s),c}])}let i=new Map;return(s,r)=>{let o=e(s,r);for(let[a,l,c,h]of n){if((s-a)**2+(r-l)**2>=c*c){i.delete(h);continue}i.has(h)||i.set(h,h()),o.push(i.get(h))}return o}}function Pd(n,e,t,i){let s=n.len,o=.33*(1-rt(Math.min(t,6-t)*2.7))**2+.005*Math.sin(i),a=(t-.45)/2.53,l=rt(a%1),c=Math.sin(Math.PI*rt((l-.11)*1.41))**2,h=-.024,f=-.148-o+.005*Math.sin(4*t),d=-.418,u=12284229,g=10047794,x=15589565;function m(S,I,C,M,v){let R=I[0]-S[0],D=I[1]-S[1],U=I[2]-S[2],O=Math.hypot(R,D,U),W=Math.hypot(R,U)||1,H=[-U/W,0,R/W],Q=[-R*D/(W*O),W/O,-U*D/(W*O)],V=S[0]+R/2,te=S[1]+D/2,pe=S[2]+U/2;for(let ae=0;ae<6;ae++){let fe=(ae+.5)*tt/6,nt=Math.cos(fe),Ze=Math.sin(fe),qe=$=>.433*(C*nt*H[$]+M*Ze*Q[$]),J=$=>.5*(-C*Ze*H[$]+M*nt*Q[$]);n.q(V+qe(0),te+qe(1),pe+qe(2),J(0),J(1),J(2),R,D,U,"white",v)}}function p(S,I,C){n.q(S,I,C,.043,0,0,0,-.041,.012,"orb",16762978);for(let M=0;M<4;M++)n.front(S+.011*Math.cos(M*1.8),I+.008*Math.sin(M*2.3),C+.008,.004,.0016,"white",M%2?16772523:9131057)}n.box(h,f-.014,d,.156,.013,.105,15382645,12749920,12411426);for(let S of[-1,1])n.q(h,f,d+S*.056,.168,0,0,0,.032,S*.012,"white",16241816),n.front(h,f+.013,d+S*.063,.17,.005,"white",16772554),n.q(h+S*.079,f,d,S*.01,.032,0,0,0,.122,"white",13935466);for(let S=0;S<7-Math.max(0,Math.floor(a+.45));S++)p(h+(S%3-1)*.046+(S===6?.042:0),f+(S===6?.029:.01),d+(S%2?.024:-.024)+(S===6?.024:0));m([-.206,f-.15,-.19],[-.111,f-.044,-.343],.088,.077,x),m([-.118,f-.049,-.334],[-.084,f-.027,-.419],.081,.059,u);for(let S=0;S<4;S++)m([-.102,f-.021,d+.041-S*.02],[-.054,f-.028,d+.031-S*.02],.018,.023,g);m([-.119,f-.019,-.365],[-.095,f+.017,-.387],.027,.022,u);let w=[.032-.035*c,f+.067-.021*c,-.432+.32*c],y=[.103-.025*c,f+.013-.005*c,-.361+.268*c],T=[y[0]+.036,y[1]-.054,y[2]+.035];m([.205,f-.14,-.171],T,.077,.074,x),m(T,[y[0]+.012,y[1]-.023,y[2]+.021],.065,.059,u),m([y[0]+.025,y[1]-.032,y[2]+.035],y,.073,.064,u);for(let S=0;S<4;S++){let I=y[1]+.009-S*.014;m([y[0]+.027,I,y[2]+.017],[y[0]-.017,I+.01,y[2]-.006],.019,.018,S===0?u:g)}m([y[0]+.021,y[1]-.012,y[2]+.01],w,.004,.004,16765581),m([y[0]-.015,y[1]-.006,y[2]+.024],[y[0]-.007,y[1]+.028,y[2]],.026,.024,u),(l<.47||l>.9)&&p(...w);let A=e.matrixWorld.elements;for(let S=s;S<n.len;S++){let I=n.faces[S];for(let C=0;C<9;C+=3){let M=I[C],v=I[C+1],R=I[C+2];for(let D=0;D<3;D++)I[C+D]=M*A[D]+v*A[D+4]+R*A[D+8]+(C?0:A[D+12])}}}var Ld=13738088,pi=16768418,an=3094084,ki=11969687;function cs(n,e,t,i=6,s=!1,r=!1){n.box(e,.27,t,2.45,.54,2.42,5459278,8548976,4801852),n.box(e,.55,t,2.26,.16,2.23,2506809),n.floor(e,.013,t,5.2,5.4,"shade",16777215,.73),n.box(e,i/2,t,.22,i,.24,5653045,4338482),n.box(e+.126,i*.5,t,.025,i-.6,.07,9859411);for(let o=0;o<3;o++){let a=o*1.047,l=s?6.1:7.2;n.q(e,i-.1,t,l*Math.cos(a),0,l*Math.sin(a),0,s?-3.8:-6.8,0,s?"palm":r?"autumn":"tree",16774873)}n.floor(e,.578,t,1.83,1.97,"halo",16757060,.66),n.floor(e+1,.041,t+1.27,7.2,6.9,"shade",16777215,.8)}function Jx(n,e,t){n.box(e,.35,t,.21,.73,.21,an),n.box(e,2.27,t,.084,4.54,.084,4472385,7430757),n.box(e-.045,2.44,t,.025,4.06,.027,Ld),n.box(e+.47,4.52,t,1.11,.1,.18,6903624,13214330),n.box(e+.65,4.45,t,.72,.041,.135,16773073),n.front(e+.69,4.45,t+.08,1.9,1.61,"halo",16757848,.72),n.side(e+.54,4.45,t,1.79,1.66,"halo",16757848,.7),n.floor(e+1,.014,t,5,8,"lit",16750929,.52)}function $x(n,e,t){for(let i=-2;i<=2;i++)n.box(e+.119*i,.49,t,.101,.076,2.69,8996646,7683114,11891529),i>=0&&n.box(e-.26-i*.027,.626+i*.132,t,.108,.112,2.68,9062190,10048055,12681814);for(let i of[-1,1])n.box(e,.23,t+1.05*i,.47,.46,.095,an);n.floor(e,.024,t,3,4.74,"shade",16777215,.73)}function Dd(n,e,t){let i=Bt(e),s=n.len;if(Jx(n,1,0),e<391&&cs(n,10.22,6,4.8+.45*Math.cos(e)),e>-95&&$x(n,1.35,-4.96),e>-90&&e<387){if(e%72===8||e===-64){n.box(13.3,2.05,0,.34,4.1,.37,11830358,15649946);for(let r=0;r<3;r++)n.box(13.32,.225+r*.16,0,2.91-r*.56,.16,3.11-r*.56,8745577,an,11762511);for(let r=0;r<28;r++){let o=(r+.5)*tt/28,a=Math.cos(o),l=Math.sin(o);n.q(13.3+1.72*a,3.74,1.72*l,.81*-l,0,.81*a,3.5*a,.83,3.5*l,"white",r%2?11958091:14069114),n.q(13.3+3.45*a,4.16,3.45*l,.8*-l,0,.8*a,0,-.17,0,"white",pi)}n.floor(13.3,.016,0,8.2,8.2,"lit",16759390,.66),n.front(13.3,2.31,.21,3,.56,"avenue")}if((e===32||e===296||e===-88)&&(n.box(8.15,1.66,-1,.12,3.32,.12,an),n.front(8.15,3,-.92,3.12,.58,"west"),n.front(8.15,3,-1.08,-3.12,.58,"east"),n.front(8.15,2.44,-.92,3.12,.54,"west2"),n.front(8.15,2.44,-1.08,-3.12,.54,"east2")),t){for(let r=0;r<5;r++)n.box(.24,.92,-9+4*r,.072,.18,.72,12289359),n.side(.285,.935,-9+4*r,.61,.119,"print",16702364);n.box(10.32,.47,3.81,.33,.95,.36,7622200),n.box(10.32,.99,3.81,.28,.11,.29,pi),n.front(10.32,.99,3.81,1.7,1.7,"halo",16753479,.56)}}i.place(n,s)}function ls(n,e,t,i,s,r,o,a,l=18,c=9,h=!1){for(let f=0;f<c;f++){let d=(f+.5)*Math.PI*(h?1:.5)/c,u=Math.sin(d),g=Math.cos(d),x=1.04*Math.PI*(h?1:.5)/c;for(let m=0;m<l;m++){let p=tt*(m+.5)/l,w=Math.sin(p),y=Math.cos(p),T=2*Math.sin(Math.PI/l)*Math.min(1.04,u+x*.51),A=.7+.3*Math.max(-.6,g*.5+u*(.64*y-.5*w)),S=((a>>16)*A<<16)+(((a>>8&255)*A|0)<<8)+((a&255)*A|0);n.q(e+s*u*y,t+r*g,i+o*u*w,-T*s*w,0,T*o*y,s*g*y*x,-r*u*x,o*g*w*x,"white",S)}}}function Ud(n){let e=n.len;for(let s=0;s<5;s++)n.floor(0,.03+s*.033,0,5.5-s*.12,5.5-s*.12,"dot",s%2?13803628:4802893);n.floor(0,.18,0,4.52,4.52,"dot",5540240);for(let s=0;s<24;s++){let r=Pt(0,0,tt*s/24),o=n.len;n.side(2.48,.123,0,.68,.22,"white",5918023),n.side(2.477,.226,0,.68,.032,"white",16762221),n.side(1,.41,0,.27,.42,"white",5850411),n.front(2.24,.24,0,.51,.47,"halo",16755257,.68),r.place(n,o)}n.floor(0,.63,0,2.02,2.02,"dot",7100740);let t=9859401;function i(s,r,o,a=t){let[l,c,h]=s,[f,d,u]=r,g=f-l,x=d-c,m=u-h,p=Math.hypot(g,x,m),w=Math.hypot(g,x)||1,y=x/w,T=-g/w,A=-T*m/p,S=y*m/p,I=(T*g-y*x)/p;for(let C=0;C<10;C++){let M=C*tt/10,v=Math.cos(M),R=Math.sin(M),D=o*.47;n.q((l+f)/2+D*(y*v+A*R),(c+d)/2+D*(T*v+S*R),(h+u)/2+D*I*R,g*1.09,x*1.09,m*1.09,.33*o*(A*v-y*R),.33*o*(S*v-T*R),.33*o*I*v,"white",[7492662,5783852,4404521,4338474,6572335,8409905,11106371,11437906,9531457,a][C])}}for(let s of[-1,1]){let r=[-.04,1.52,.12*s],o=[s*.115,1.24,s*.54],a=[-.04,.73,s*.67];i(r,o,.32),i(o,a,.24),ls(n,...o,.16,.16,.17,t,9,6,!0),ls(n,0,.704,.708*s,.18,.076,.087,t,9,6,!0)}ls(n,0,1.59,0,.18,.24,.295,t,12,7,!0),ls(n,0,1.942,0,.183,.412,.33,t,12,9,!0),i([0,2.09,-.28],[0,2.2,.27],.21),i([0,2.2,0],[.05,2.45,-.04],.194),ls(n,.06,2.524,-.07,.152,.209,.145,t,12,9,!0),ls(n,.015,2.63,-.05,.173,.159,.165,5126186,12,7,!0),i([0,2.2,.24],[-.12,2.05,.57],.164),i([-.12,2.05,.57],[.03,2.24,.898],.125),i([0,2.18,-.225],[.15,2.18,-.55],.173),i([.15,2.18,-.55],[.37,2.39,-.72],.147);for(let[s,r,o,a]of[[.37,2.39,-.72,-1],[.03,2.24,.898,1]]){ls(n,s,r,o,.074,.084,.063,t,8,5,!0);for(let l=-2;l<=2;l++)i([s,r,o+l*.022],[s+.04,r+.128-Math.abs(l)*.017,o+l*.044+a*.046],.023)}n.box(2.57,.32,0,.13,.61,1.22,an),n.side(2.641,.476,0,1.2,.214,"plaque"),ni.place(n,e)}function Nd(n){for(let e=0;e<12;e++){n.floor(46.75+e*5.5,.092,-432.5,5.52,12.75,"curtain",7717828);for(let t of[-1,1])n.box(46.75+e*5.5,.12,-432.5+6.5*t,5.51,.24,.57,6902866,an,ki);if(e%2===0)for(let t of[-1,1])cs(n,46.75+e*5.5,-432.5+t*9.1,8.4,!0)}for(let e of[-1,1])n.box(77+33*e,.12,-432.5,.61,.25,13.2,ki);for(let e=0;e<10;e++){let t=-341-7*e;n.box(3.66,3.1,t,.23,6.2,.29,15194824,ki),n.box(3.66,6.14,t,6.8,.36,7.04,12099467,an,ki),n.q(3.7,6.91,t,6.7,1.24,0,0,0,7.01,"white",8815506),n.floor(3.64,5.93,t,.19,5,"white",pi)}n.side(7.11,5.87,-368,14,1.55,"publicPier");for(let e=0;e<17;e++){let t=-314-e*4.75;n.box(13,2.16,t,7.6,4.32,4.77,8805963,12161657,ki),n.floor(13,4.321,t,7.6,4.755,"stone");for(let i of[9.21,16.79]){n.box(i,4.84,t,.091,1.09,.091,an);for(let s of[4.5,4.91,5.36])n.side(i,s,t,4.79,.054,"white",s>5?pi:an)}}for(let e of[-1,1]){let t=e===1?-404:-300;for(let i=0;i<27;i++){let s=.16*(i+1),r=t+e*(i+.5)*.38;n.floor(13,s,r,7.62,.382,"stone"),n.front(13,s-.08,r-.19*e,7.62,.16,"white",7820359),n.front(13,s-.022,r-.192*e,7.62,.024,"white",pi);for(let o of[9.22,16.78])n.side(o,s*.5,r,.384,s,"white",8742485),i%3===0&&n.box(o,s+.45,r,.085,.93,.087,an)}for(let i of[9.22,16.78])n.q(i,3.18,t+e*5.13,0,4.32,10.26*e,0,-.088,0,"white",Ld)}for(let e=-398;e<-262;e+=12)cs(n,26,e,6.6,!0)}function Po(n,e,t,i,s,r,o="towerGlass",a=16777215){n.box(e,r*.5,t,i,r,s,an,3158084,ki);let l=Math.ceil(r/12),c=Math.ceil(s/17);for(let h=0;h<l;h++)for(let f of[-1,1]){for(let d=0;d<c;d++)n.side(e+f*(i/2+.035),r*(h+.5)/l,t+s*((d+.5)/c-.5),s/c+.012,r/l+.018,o,a);n.front(e,r*(h+.5)/l,t+f*(s/2+.041),i,r/l+.01,o,a)}for(let h=0;h<c+1;h++)n.box(e-i/2-.09,r/2,t+s*(h/c-.5),.21,r,.22,10392464)}function Lo(n,e){if(e===0){ls(n,168,1,-215,21,21,21,16774889,44,19),n.box(157,6,-239,58,12,18,10382942,11895144,ki),n.box(166,3.5,-145.5,35,7,31,8611938,4407378,ki),n.side(148.47,4,-145.5,-14,1.95,"garden"),n.front(157,9,-229.94,18,2.9,"space"),n.front(168,1.87,-193.91,9.98,1.6,"space");for(let t=0;t<8;t++)cs(n,130,-199+9*t,5+t%3);for(let t=0;t<7;t++)n.floor(146,.011,-166-t*3.1,17,3.11,"turf"),n.floor(183,.014,-107+t*5,19,5.01,"turf")}else if(e===1)sd(n);else if(e===2){let t=Bt(311,66),i=n.len;Po(n,0,0,50,72,41,"curtain"),Po(n,5,0,32,46,194,"office",14859154),n.side(-25.18,7,0,-13.6,2.1,"rose");for(let s=0;s<16;s++)n.box(-11.45,115,s*2.82-21,.68,148,.34,13280380,9793363);t.place(n,i)}else{for(let t=0;t<7;t++)cs(n,100+6*t,-92+t*8,6+t%2);for(let t=0;t<8;t++)cs(n,146+t*7,-70,5.6,!0)}}function Fd(n,e,t){for(let h=0;h<8;h++){let f=e+4*h+2;if(f>Kt+3)break;let d=pt(f),u=n.len,g=Gn(f),x=f-g;n.floor(0,.033+h%2*6e-4,0,16.61,4.17,"road",11119017);for(let p of[-8.18,8.18]){n.box(p,.054,0,.26,.08,4.17,11971748,an,10983571);for(let w=0;w<2;w++)n.floor(p-Math.sign(p)*(.37+w*.2),.044,0,.1,4.18,"white",16760098);n.floor(p*.492,.045,0,.119,2.44,"white",14932167)}if(Math.abs(x)>3)for(let p of[-.119,.119])n.floor(p,.045,0,.103,4.04,"white",14076339);else if(x===2||x===-2){for(let p=0;p<23;p++)n.floor(-7.59+.69*p,.056,-x*.49,.37,2.05,"white",16695339);if(n.floor(x>0?4:-4,.053,Math.sign(x)*1.2,7.4,.27,"white",16777215),x>0)for(let p of[-8.45,8.45])n.box(p,1.7,1,.11,3.4,.11,an),n.box(p,2.66,1,.46,1.24,.41,1118234),n.box(p,1.83,1,.36,.48,.41,1447717),n.box(p,1.1,1,.24,.34,.23,16562218),n.front(p,3.8,1,2.57,.78,"street"),n.front(p,3.8,.99,-2.57,.78,"street")}if(t)for(let p of[-7.14,7.14]){n.floor(p,.042,0,.38,.8,"white",1512988);for(let w=-3;w<=3;w++)n.floor(p,.045,w*.094,.39,.04,"white",6906468)}if(h===2||h===6){let p=h===2?1:-1;n.box(p*10.3,4.4,0,.15,8.8,.15,5328728),n.q(p*8.9,8.98,0,2.81*p,-.4,0,0,-.125,0,"white",14205863),n.box(p*7.19,9.19,0,.85,.113,.33,pi),n.front(p*7.19,9.16,0,2.76,2.3,"halo",16560712,.78),n.floor(p*6.55,.064,0,4,15,"lit",16758352,.52)}let m=Wo(f);m&1&&cs(n,-13.1,0,6.4,!1,!0),m&2&&cs(n,12.99,0,6.7,!1,!0),d.place(n,u)}let i=e+16,s=n.len,r=i>=-268&&i<=-189,o=i<-289,a=Go.indexOf(i),l=o?31:r?38:60+Math.abs(Math.sin(i*4))*53;if(a>=0){for(let h=0;h<8;h++){let f=11.5+7*h;n.floor(f,.11,0,7.02,9.65,"road"),n.floor(f,.114,0,3.7,.15,"white",15787219);for(let d of[-1,1])n.floor(f,.092,5.91*d,7.02,2.34,"walk",15918288),n.floor(f,.117,4.62*d,7.06,.13,"white",16761126),n.floor(f,.117,4.38*d,7.06,.09,"white",16761126),h>1&&!(a===2&&d>0&&(h===3||h===4))&&(n.front(f,2.72,d*6.91,-d*7,5.34,h%3?"glass":"salon2"),n.front(f,5.87,d*6.89,-d*7,1,"white",4997434),n.box(f,5.42,d*6.89,7.04,.1,.57,16765334),n.floor(f,.133,d*5.85,6.23,2.6,"lit",16761948,.68),n.box(f-3.46,2.71,d*6.93,.16,5.47,.17,11239772))}for(let h of[-1,1])Po(n,54,11.5*h,29.5,9,35,"starWindow");for(let h=-5;h<=5;h++)n.box(58.45,.49,h*1.15,.142,.98,.142,an),n.box(58.45,.837,h*1.15,.15,.073,.15,pi);n.side(58.46,1.42,0,-4.01,.69,"street"),n.side(58.47,1.16,0,12,.113,"white",14274754),n.front(20.5,6.31,6.73,-5.14,.81,"road"+[1,4,2,3][a]);for(let h=-6;h<=6;h++)n.floor(11.89,.125,h*.72,2.7,.34,"white",16762420);n.floor(14,.134,2.31,.29,4.44,"white",15128773),n.side(14,3.52,6,-5.11,.82,"road"+[1,4,2,3][a]),n.box(14,1.76,6,.1,3.54,.1,an)}for(let h of a>=0?[-1,1]:[0]){let f=a>=0?9:32.01;if(Po(n,28,11.5*h,24,f,l,o||r?"starWindow":"towerGlass",r?16773088:12565712),n.side(15.71,3,11.5*h,f,6,"curtain"),n.box(14.99,6,11.5*h,2.1,.5,f,10192747,7890544,ki),a<0)for(let d=0;d<f;d+=4)n.box(14.6,3,11.5*h+d-f/2,.4,6,.4,14007713);n.side(13.92,5.87,11.5*h,f,.095,"white",pi)}let c=[[-415,"heritage"],[-319,"ymca"],[-223,"hotel"],[-95,"hotel2"]].find(h=>Math.abs(h[0]-i)<7);if(c&&n.side(13.86,6.9,0,-14,2.24,c[1]),r||i===-415||i===-383){let h=r;for(let f=0;f<4;f++){let d=-12+8*f,u=h?15127982:15056788;for(let g=0;g<6;g++){let x=9.41+4.03*g;n.side(15.56,x,d,8,4.08,"white",u);for(let m of[-1,1])n.side(15.49,x,d+m*1.89,2.52,3.2,"white",11703410),n.side(15.42,x,d+m*1.89,2.22,2.81,"curtain",g%2?15125412:11320785),n.side(15.39,x,d+m*1.89,.102,2.88,"white",u),n.side(15.37,x+.56,d+m*1.89,2.24,.096,"white",u);if(n.box(15.32,x-1.61,d,1.04,.27,8,u,13610369,16770491),!h||g===2||g===5){n.side(14.79,x-1.37,d,8.02,.037,"white",pi),n.box(14.67,x-1.23,d-3.82,.35,1.09,.35,16244932),n.side(14.51,x-.79,d,8,.086,"white",14928293);for(let m=0;m<12;m++)n.side(14.54,x-1.17,d-3.64+m*.631,.074,.72,"white",11770757)}}n.box(15.01,32.12,d,2.21,.72,8,13806466,16769196),n.box(14.46,32.54,d,2.72,.19,8,16768170,11830626)}if(h&&i===-223){Po(n,38,0,23,34,104,"office",13484465),n.box(12.05,4.73,0,6.29,.35,23,8483681,an,12623203),n.side(8.86,4.73,0,23,.094,"white",pi);for(let f of[-10,-6,6,10])n.box(9.78,2.34,f,.36,4.7,.36,15323051)}}pt(i).place(n,s),a>=0&&ju(n,a)}var Od=1843506,jx=11310501;var Qx=(n,e)=>(n%e+e)%e,Uh=n=>n%20>=10&&n%20<18;function Nh(n,e,t){if(n<-450&&nd(e,n))return"\u5929\u661F\u78BC\u982D \xB7 \u6709\u84CB\u901A\u9053";if(n<-535){let[h,f]=Ot(e,n);if(h<-10&&h>-30&&f>-33&&f<0)return"\u5929\u661F\u78BC\u982D\u51FA\u53E3"}let i=ad(e,n,t);if(i)return i;let[s,r]=ti(e,n),[o,a]=$t(e,n),[l,c]=zt.inverse(e,n);if(o>8.2&&ys(e,n)>=0)return $h[ys(e,n)];if(Math.abs(o)<21&&a>=kt)return Math.abs(a-39)<13&&o<-9?"\u5C16\u6771\u7AD9":"\u68B3\u58EB\u5DF4\u5229\u9053";if(n<-439){let h=gd(e,n);return h||(n<-550?"\u6D77\u6E2F\u57CE":e<56?"\u5929\u661F\u78BC\u982D":"\u5C16\u6C99\u5480\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9")}return r>=377?"\u674E\u5C0F\u9F8D\u9285\u50CF":Math.abs(c)<81&&l>=-13&&l<70?Math.abs(c)<11&&l>21&&l<61?"K11 MUSEA \xB7 \u4E2D\u5EAD":"K11 MUSEA":r>-52?"\u661F\u5149\u5927\u9053":n<-407?"\u5C16\u6C99\u5480\u9418\u6A13":n<-275?e<8?"\u4E5D\u9F8D\u516C\u773E\u78BC\u982D":e<18?"\u6587\u5316\u4E2D\u5FC3\u89C0\u666F\u53F0":"\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3":e>125?n<-175?"\u9999\u6E2F\u592A\u7A7A\u9928":"\u68B3\u58EB\u5DF4\u5229\u82B1\u5712":"\u9999\u6E2F\u85DD\u8853\u9928"}function Fh(n,e,t){let{x:i,z:s}=n;function r(o,a){let l=!1;if(!n.roof&&a<-830){let[c,h]=Ot(o,a);l=h>=Ct&&Ot(n.x,n.z)[1]<Ct&&Math.abs(c)<7.55}return Gl(o,a,n.roof||l)?!1:Ws(o,a,n.roof)-Ws(n.x,n.z,n.roof)<.32}return r(i+e,s)&&(n.x=i+e),r(n.x,s+t)&&(n.z=s+t),n.roof=vh(n.x,n.z,n.roof),Math.hypot(n.x-i,n.z-s)}function e2(n,e){let i=n.len;n.box(36,12,e,4.14,24,4.14,11163970,6830153,5386812);for(let s of[-1,1]){for(let r=0;r<6;r++)n.front(36,r*4+2,e+2.074*s,4.14,4.001,"brick"),n.side(36+2.074*s,r*4+2,e,4.14,4.001,"brick",13215168);n.front(36,2.25,e+2.105*s,1.46,2.41,"white",4662840),n.side(36+2.105*s,2.25,e,1.46,2.41,"white",4662840)}for(let s of[-1,1])for(let r of[-1,1])n.box(36+1.97*s,11.8,e+1.97*r,.42,23.6,.42,15381371,9786455);for(let s of[.7,3.92,16.2,16.8,21.6,23.8])n.box(36,s,e,4.64,.37,4.64,15705961,11297877,16760178);for(let s of[-1,1]){n.front(36,19.14,e+2.1*s,3.28*s,3.28,"clock"),n.side(36+2.1*s,19.14,e,-s*3.28,3.28,"clock");for(let r of[-1,0,1])n.front(36+r*.86,10.41,e+2.09*s,.48,8.24,"white",4399676),n.side(36+2.09*s,10.41,e+r*.86,.48,8.24,"white",5712954)}n.box(36,25.2,e,2.75,2.68,2.75,16765819,15960657);for(let s=0;s<5;s++)n.box(36,26.66+s*.26,e,4.57-.74*s,.28,4.57-.74*s,2503497,1850443);n.front(36,23,e+2.43,10,14,"halo",16746291,.68);for(let s=i;s<n.len;s++){let r=n.faces[s];for(let o=0;o<9;o++)r[o]=(r[o]-(o===0?36:o===2?e:0))*(o%3===1?1.58:1.68)+(o===0?36:o===2?e:0)}n.box(36,47.46,e,.115,7,.115,jx);for(let s=0;s<8;s++){let r=tt*s/8,o=n.len;n.box(0,39,2.88,.36,5,.33,16043158,9987384),n.front(0,39.8,2.91,1.48,2.28,"white",4597557),n.front(0,40.8,2.93,1.55,1.55,"dot",4531251);for(let a of[-1,1])n.box(a*.88,39.89,2.91,.16,3.16,.29,16767916);Pt(36,e,r).place(n,o)}}function t2(n,e,t){let i=e<-608?80:224;for(let s=0;s<8;s++){let r=e+s*4+2,o=Bt(r),a=n.len;for(let l=0;l<i;l+=8){let c=4*(r>xi?1-l/ei:1)+.012,h=r<-450?er(r+2)-er(r-2):0;n.q(l+4,-.003-s%2*7e-4,0,8.01,0,0,h,0,c,l<8?"walk":"stone",l<8?16774121:l<16?12958400:11445937)}if(o.place(n,a),r>=-450&&r<426){let l=n.len;n.box(.15,.08,0,.3,.16,4.01,8745833,4670034,11573637),n.box(.12,.993,0,.121,.093,4.02,9652523,7751987,14124369),n.side(.185,1.024,0,4.02,.018,"white",16768421);for(let c=1;c<=6;c++)n.side(.114,.161+c*.111,0,4.014,.018,"white",7766414);for(let c of[-2,0])n.q(.13,.55,c,.03,.9,0,0,0,.076,"white",11707280),n.box(.09,.55,c,.08,.98,.071,11839894,5260884,16765593),t&&n.box(.14,.21,c,.18,.18,.16,10061188,5722718);t&&r>-100&&(n.floor(.15,1.044,0,.17,.32,"print"),n.floor(.35,.008,0,.89,2.4,"lit",16300641,.42)),n.floor(1.85,.009,0,.05,4.01,"white",12028522),n.floor(6.35,.009,0,.087,4.01,"white",12028522),o.place(n,l)}if(r<-450){let l=n.len,c=er(r+2)-er(r-2);for(let h of[.36,.69,1.03])n.q(.1,h,0,c,0,4.01,0,-.062,0,"white",8746617);for(let h of[-1,1])n.box(.1+c*h/4,.54,h,.09,1.08,.09,4208456);Pt(o.x,o.z).place(n,l)}}for(let s=Math.ceil((e-8)/24);s*24+8<e+32;s++){let r=s*24+8;r>=-264&&r<420&&Dd(n,r,t)}}function Bd(){let n=Id(),e=[];function t(s,r,o,a){e.push({x:s,z:r,r:o,make:a})}for(let s=-928;s<427;s+=32){let r=Bt(s+16);t(r.x,r.z,338,(o,a)=>t2(o,s,a))}for(let s=kt;s<Kt;s+=32){let r=pt(s+16);t(r.x,r.z,178,(o,a)=>Fd(o,s,a))}let i=[[36,-432,232,s=>e2(s,Lh)],[64,-380,205,Nd],[ni.x,ni.z,114,Ud],[183,-209,186,s=>Lo(s,0)],[25,-540,225,s=>Lo(s,1)],[332,119,185,s=>Lo(s,2)],[135,-63,148,s=>Lo(s,3)]];for(let s of i)t(...s);return(s,r,o)=>{let a=n(s,r),[l,c]=ti(s,r),h=Math.sin(o),f=Math.cos(o);for(let d of e){let u=d.x-s,g=d.z-r,x=u*u+g*g,m=d.r>320,p=m?Math.abs(l):0;if(x>(m?165+Math.min(218,p):d.r)**2){d.b=null;continue}if(m&&Math.abs(c-ti(d.x,d.z)[1])>259){d.b=null;continue}if(!m&&d.r===178&&x>60**2&&u*h-g*f<-65)continue;let w=x<67**2;(!d.b||w!==d.near&&d.make.length===2)&&(d.b=new jn,d.make(d.b,w),d.near=w),a.push(d.b)}return a}}function kd(n,e,t){let[i,s]=$t(e.x,e.z);if(!(Math.abs(i)>120))for(let r=-1;r<=1;r++){let o=Gn(s)+r*112;if(o<kt||o>Kt)continue;let a=n.len;for(let l of[-8.45,8.45]){let c=Uh(t),h=c?16724257:t%20>8&&t%20<10?16759867:2228121,f=c?3.08:t%20>8&&t%20<10?2.66:2.24;for(let d of[-1,1])n.front(l,f,3+.22*d,.32,.32,"dot",h),n.front(l,1.83,3+.22*d,.33,.35,"man"+ +c),n.front(l,f,3+.24*d,1.16,1.16,"halo",h,.83)}pt(o).place(n,a)}}function zd(n,e,t,i){let[,s]=ti(e.x,e.z);for(let o=-4;o<=3;o++){let a=o*148+14+Math.sin(t*.045+o)*19;if(Math.abs(a-s)>242)continue;let l=Bt(a,(a<-466?-112:-48)-Math.cos(o*2.4)*10),c=n.len,h=-.79+Math.sin(t*1.36+o)*(.1+i*.23);n.box(0,h,0,4.05,1.42,15,6698782,3678260,14783818);for(let f=0;f<6;f++)n.box(0,h-.76+f*.22,0,3.44+f*.16,.22,15.2+f*.5,7027751,f%2?4729378:7485473),n.side(2.23,h-.76+f*.22,0,14.2+f*.63,.045,"white",11172679);n.box(0,h+2.36,-.3,4.11,.27,11,4531491);for(let f=-5;f<=5;f++)n.box(1.94,h+1.56,f,.12,1.69,.109,5779750);for(let f of[-1,1]){n.q(2.02,h+1.17,7.6*f,0,.97,4.42*f,0,-1.19,0,"white",8206369),n.q(2.08,h+1.62,7.6*f,0,1.12,4.52*f,0,-.109,0,"white",16760951);for(let d=0;d<6;d++)n.box(2.08,h+.99+d*.084,(5.5+d*.62)*f,.081,.91,.081,12087354);n.front(1.83,h+2.22,f*5,.49,.69,"dot",16735270),n.front(1.83,h+2.22,f*5,2.43,2.43,"halo",16736802,.86)}n.side(2.24,h-.72,0,19,.08,"white",16769708);for(let f of[-1,1])n.side(f*2.04,h+.39,0,16.1,.17,"white",16759121),n.side(f*2.06,h+.51,0,16.1,.07,"white",16773037),n.box(0,h+.26,f*7.23,4.01,.64,1.54,6370086,9649185);n.box(0,h+1.49,-.3,3.58,1.61,10.4,5712670,7290157,12160595);for(let f=-4;f<=4;f++)n.side(1.803,h+1.43,f,.77,1.14,"white",16766618);for(let f of[-1,0,1]){let d=f===0?19:f===1?14:11,u=f*5;n.box(.08,h+d/2+2,u,.155,d,.151,3416098),n.q(.06,h+d/2+2.08,u+.13,1.36,0,-d*.405,0,-d,0,"sail"),n.side(.42,h+d*.44+2,u,d*.78,d,"halo",15941912,.67);for(let g of[-6,6])n.q(.266,h+d*.5+2.21,(u+g)/2,0,d,u-g,0,0,.033,"white",3942689);for(let g=0;g<6;g++)n.side(.218,h+d*(g+.61)/6+2,u,.38*d,.037,"white",5447706);n.front(0,h+d+2,u,.42,.47,"dot",16768156),n.front(0,h+d+2,u,2,2,"halo",16749898,.85)}n.side(2.2,h-2.05,0,19,3.7,"lit",16402459,.8),l.place(n,c)}let r=Qx(t*4+213,1290)-852;for(let o of[r,r>-200?r-645:r+645]){if(Math.abs(s-o)>280)continue;let a=Bt(o,-129),l=n.len,c=.12*Math.sin(t*2.07);n.box(0,c-.38,0,8,2.34,28,1463879,479300,16246978);for(let h=0;h<7;h++)n.box(0,c-1.43+h*.31,0,7.91,.32,28+h*.97,1263679,h===1?8275250:480329);for(let h of[-1,1]){n.box(0,c+1.02,14.54*h,7.13,.74,3.38,15656404,16772542);for(let f=-2;f<3;f++)n.box(3.51,c+2.21,15.67*h+f*.5,.096,1.91,.072,14801599);n.box(0,c+3.46,15*h,7.8,.21,3.57,4359540,1590836),n.box(0,c+4.04,11.63*h,5.13,1.39,4.94,15918795,15262934),n.side(2.59,c+4.14,11.63*h,4.43,.67,"white",3690584),n.box(0,c+5.65,13*h,.117,3.77,.118,Od),n.side(0,c+7.4,13*h*1.03,1.26,.66,"white",16205370)}n.side(4.04,c+.46,0,32,.09,"white",14604977);for(let h=-4;h<=4;h++)n.side(4.13,c+.31,h*3.41,1.06,1.06,"dot",1582123);n.box(0,c+2.09,0,7.8,2.66,29,15722456,15721672),n.box(0,c+3.55,0,8.22,.25,30,1595466),n.box(0,c+4.66,0,2.4,2.36,2.22,Od),n.side(1.23,c+4.76,0,2.27,.94,"white",16118239),n.side(1.25,c+4.76,0,.83,.8,"dot",1470544);for(let h=-9;h<=9;h++)n.side(3.92,c+2.24,h*1.46,1.14,1.55,"white",h%4?3425618:16757077);a.place(n,l)}}function n2(){let n=mt(1956),e=[];function t(o,a,l,c,h=null){let f=e.length+80,d=Di({u:o,d:a,angle:c,pose:l,route:h,s:.92+n()*.12,phase:n()*6,offset:n()*120,speed:.86+n()*.57},f);if(d.look%2===0&&(d.s*=.955),h)if(h.escalator)d.path=r,d.offset=r.duration*h.slot/6;else{let u=[h.low,h.high].map(g=>h.axis==="d"?[o,-g]:[g,-a]);d.path=ss(u,d.speed)}return e.push(d),d}function i(o,a,l,c,h=!1){let f=Math.atan2(l-o,a-c);t(o,a,"photo",f),t(l,c,h?"relax":"model",f+Math.PI),h&&t(l+.61*Math.cos(f),c+.61*Math.sin(f),"model",f+Math.PI+.25)}i(-4.46,-11.6,-3.34,-7.7,!0),i(-4.86,-21.1,-3.6,-17.7,!0),i(4.67,-20.8,3.67,-17.6),i(5.42,-10.9,4.32,-7.3),i(9,-6.56,9.44,-1.62,!0),i(-10,-6,-9,-1.71),i(-1.66,1.6,-2.38,4.1),i(4.16,22,6.39,24.8);for(let[o,a,l]of[[-7.9,-4,2.8],[2.78,-3.6,3.4],[-6.14,-12.6,2.4],[12,-10,3.65],[-9.2,12.6,.27],[7.65,12.74,-.31]])t(o,a,"photo",l);let s=[-7.92,-4.74,-1.31,1.25,2.59,4.7,7.62,-7.04,-4.09,-2.05,1.94,3.26,5.32];for(let[o,a]of s.entries()){let l=t(a,0,null,0,{axis:"d",low:-14,high:Math.abs(a)<2.1?31:14.1});l.offset=o*4.23+1.13}let r=ss([[13,1,.63],[13,-10.82],[15,-10.82,.63],[15,1]],1.12);for(let o=0;o<6;o++)t(13,0,null,0,{escalator:!0,slot:o});for(let o=0;o<80;o++){let a=(o*7%27-13)*.59;t(a,0,null,0,{axis:"d",low:16.32,high:285.1})}for(let o=0;o<32;o++)t((o%2?1:-1)*9.18,19+o*8,"idle",o%2?1.57:-1.57);for(let o of[-5.45,-3.68,-1.57,1.51,3.84,5.91])t(o,0,null,0,{axis:"d",low:280,high:307});i(-41.4,319.5,-45.55,319,!0),i(-39.8,325.5,-44.26,325.7,!0),i(-38.56,315,-43.32,313.88),i(-44.24,335.19,-45.63,340.32),i(-24.1,335.7,-23.89,340,!0),i(-8.69,336.2,-9.42,340);for(let[o,a,l]of[[-44.11,322,-1.53],[-46.78,327,-1.42],[-46,317,-1.68],[-45.8,331.4,-1.24],[-46.46,309,-1.73],[-46,304,-2.37],[-40.1,340.18,-2.93],[-17,340,3.33],[-30,340.6,3.67],[-35.1,340,3.2],[-14,301,-.26]])t(o,a,"photo",l);for(let o=0;o<14;o++)t(0,[305,307,316,318,323,328,336][o%7]+(o<7?-.35:.35),null,0,{axis:"u",low:-36.52,high:15});return e}function Vd(){let n=n2();return(e,t,i)=>{let[s,r]=Ot(t.x,t.z);if(r<-62||Math.abs(s)>100||r>365)return;let o=Math.abs(r-vt),a=Math.sin(t.yaw),l=-Math.cos(t.yaw);for(let c of n){c.path?Ir(c,i):(c.x=c.u,c.z=-c.d);let h=c.x,f=-c.z,d=c.angle;[c.x,c.z]=Ft(h,f);let[u,g]=Ft(h+.05*Math.sin(d),f-.05*Math.cos(d));Math.abs(h)<3.32&&(o=Math.min(o,Math.abs(f-vt)));let x=c.x-t.x,m=c.z-t.z,p=x*x+m*m;p>1764||p<.25||x*a+m*l<-.62||f>=Ct&&!t.roof&&r>Ct||Math.abs(r-f)>36||r>17&&r<283&&f<0||(c.base=Ol(c.x,c.z,f>=Ct),c.angle=Math.atan2(u-c.x,g-c.z),is(e,c,Math.sqrt(p),Math.atan2(x,-m),i),c.angle=d)}if(Math.abs(r-vt)<44){let c=e.len;for(let[h,f]of[[-6.66,1.95],[0,3.64],[6.66,1.95]]){let d=rt((5.1-(h===0?o:Math.abs(r-vt)))*.34);for(let u of[-1,1])for(let g=0;g<2;g++){let x=f*.5,m=g+.5+d*(1.99-g*.86),p=h+x*u*m,w=-vt+.13+.056*g-.18*(h===0);e.front(p,Je+1.92,w,x,3.8,"glazing",12837878,.59),e.front(p-u*(x/2-.024),Je+1.92,w+.015,.052,3.87,"railLight",15517834),e.front(p,Je+1.37,w+.012,x,.043,"white",16775647,.76)}}Nl(e,c)}}}var Oh=["\u5629\uFF0C\u500B\u6D77\u666F\u597D\u975A\uFF01","\u5C3E\u73ED\u8239\u8D70\u5497\uFF01","\u5582\uFF0C\u4ECA\u665A\u98DF\u54A9\u597D\uFF1F","\u884C\u6162\u5572\u5566\uFF0C\u7B49\u57CB\u6211\u5440\uFF01","\u5E36\u5497\u906E\u672A\u5440\uFF1F","\u5F71\u5F35\u76F8\u5148\u5566\uFF01","\u771F\u4FC2\u597D\u9B3C\u591A\u4EBA\u3002","\u6709\u5187\u4EBA\u60F3\u98DF\u9B5A\u86CB\u5440\uFF1F","\u524D\u9762\u8F49\u5DE6\u5C31\u4FC2\u78BC\u982D\u5587\u3002","\u4E0B\u4E00\u7AD9\u53BB\u6D77\u6E2F\u57CE\uFF01","\u904E\u5497\u99AC\u8DEF\u5148\u8B1B\u5566\u3002","\u98DF\u7897\u96F2\u541E\u9EB5\u5148\u3002"];function i2(){let n=mt(187),e=[];for(let s=0;s<36;s++){let r={x:[2.28,3.45,4.69,5.45,8.83][s%5]+(n()-.5)*.32,dir:s%2?1:-1,s:.86+.16*n(),phase:n()*5,z:(s/36-.5)*102+(n()-.5)*4,style:s%4,speed:.89+n()*.6};e.push(Di(r,s))}Object.assign(e[8],{z:-6.8,x:4.52,dir:-1,style:1,top:16749641}),Object.assign(e[9],{z:-9.6,x:2.16,dir:1,style:0,top:14640752}),e[10].z=46;for(let s of e)s.lane=s.x;let t=[];function i(s,r=0,o=!1,a=.87+n()*.57){let l=t.length;t.push(Di({s:.88+n()*.16,path:ss(s,a),offset:n()*58,base:r,indoor:o},l+24))}for(let s=0;s<6;s++){let r=26+s*5.9;i([zt.point(r,-8),zt.point(r,8)],1.8,!0),i([-507,-479].map(o=>Jn.point(fi(s)+.53,o)),.128,!1,.72+n()*.35)}for(let s=0;s<12;s++){let r=[-2.38,-3.75,-7.76,-9.27][s%4]-.29*Math.floor(s/4);i([on.point(r,-5.2),on.point(r,r<-6?30:62)])}for(let s=0;s<9;s++){let r=[-2.67,-4.6,-6.82,-9.56][s%4]-.35*Math.floor(s/4);i([on.point(-28,r),on.point(12.6,r)])}for(let s of[4.4,9.45,12.14,14.7])i([on.point(s>11?-15.3:-20.3,s+1.2),on.point(-2.2,s)]);for(let s=0;s<12;s++){let r=1.68+s%4*1.04;i([Ht.point(r,96-s*3),Ht.point(r,14+s%3),Ht.point(9,14+s%3),Ft(-8+s%3,-14.3-s%4)])}return{people:e,local:t}}function s2(n,e,t,i){(!Number.isFinite(n.sAlong)||Math.abs(n.sAlong-t)>51)&&(n.sAlong=t+(i()-.5)*100),n.sAlong+=n.dir*n.speed*e;let s=n.sAlong,r=s-69,o=rt((15-Math.abs(r))/10),a=Math.max(0,7.11-n.lane*.52),l=Bt(s,n.lane+a*o*o*(3-2*o));n.x=l.x,n.z=l.z,n.angle=(n.dir<0?Math.PI:0)-l.a+Math.atan(-Math.sign(r)*.6*a*o*(1-o)),n.phase+=n.speed*e*2*Math.PI/(1.16*n.s)}function Hd(){let n=Qu(),{people:e,local:t}=i2(),i=Vd(),s=mt(891),r=[],o=(f,d,u,g,x,m,p,w=1.03,y=!1)=>{let T=Bt(f,d),A=317+r.length,S=Di({x:T.x,z:T.z,s:g%2?.997:.93,phase:0,pose:u,angle:w-T.a,delay:p},A);Object.assign(S,{look:g,top:x,pants:m,skirt:y,face:[15314049,13012061,14984048,12416328][g]}),r.push(S)};o(68.27,2.385,"cheer",3,1973027,10915954,.04),o(69.05,1.98,"cheer",0,15811434,3422801,0,1.02,!0),o(69.83,1.575,"cheer",2,16115919,2833493,.09,.91),o(69.7,4.38,"kneel",0,2695218,3817828,0,-1.765),o(65.2,2.22,"relax",0,14063960,2634059,0,-2.2),o(65.86,1.91,"photo",1,15259569,5653339,0,1.34),o(72.53,1.74,"photo",0,11490118,2302772,0,-2.14),o(73.39,2.14,"relax",3,16044682,3027771,0,.28),o(70.75,3.28,"snack",1,9577517,3617080,0,1.46),o(63.29,1.6,"photo",3,12157762,3487562,0,-1.64);for(let f=-282;f<394;f+=19){if(Math.abs(f-69)<15||Math.abs((f-8)%24)<1.3)continue;let d=r.length;for(let u=0;u<2;u++){let g=Di({pose:u?"relax":d%3?"photo":"snack",s:.86+s()*.16,phase:s(),angle:-1.59+.32*u,delay:0},400+d+u),x=Bt(f+u*.93,2.04+.21*u);Object.assign(g,{x:x.x,z:x.z,angle:g.angle-x.a}),r.push(g)}}let a,l=2,c=-1,h=-1;return(f,d,u,g,x,m)=>{i(f,d,u),d.x>128&&n(f,d,u);let p,w=12;for(let A of r){let S=A.x-d.x,I=A.z-d.z,C=Math.hypot(S,I);C<.62||C>46||S*Math.sin(d.yaw)-I*Math.cos(d.yaw)<-C*.12||is(f,A,C,Math.atan2(S,-I),u)}for(let A of t){if(Math.abs(d.z-A.path.legs[0].z)>116)continue;Ir(A,u);let S=A.x-d.x,I=A.z-d.z,C=Math.hypot(S,I),M=S*Math.sin(d.yaw)-I*Math.cos(d.yaw);C<.56||C>46||M<-C*.14||(is(f,A,C,Math.atan2(S,-I),u),C<w&&C>1.3&&M>C*.78&&(!A.indoor||d.x>22&&d.x<61)&&(w=C,p=A))}let[y,T]=ti(d.x,d.z);for(let A of e){s2(A,g,T,s);let S=A.x-d.x,I=A.z-d.z,C=Math.hypot(S,I);d.roof||A.sAlong<-451||A.sAlong>418||Math.abs(A.sAlong-404)<4||C<.52||C>51||S*Math.sin(d.yaw)-I*Math.cos(d.yaw)<C*-.14||(is(f,A,C,Math.atan2(S,-I),u),C<w&&C>1.3&&S*Math.sin(d.yaw)-I*Math.cos(d.yaw)>C*.78&&(w=C,p=A))}if(x&&u>l&&p){a=p,c=u+3.4,l=u+6.5+s()*4;let A=(h+1+Math.floor(s()*(Oh.length-1)))%Oh.length;h<0&&(A=0),h=A,m(Oh[A],p)}else m(null,u<c?a:null)}}function Gd(){let n,e,t,i,s,r,o=0,a=!1,l=[],c=0;function h(u,g,x,m,p="sine",w=0){let y=n.createOscillator(),T=n.createGain();if(y.type=p,y.frequency.value=g,T.gain.setValueAtTime(1e-5,u),T.gain.linearRampToValueAtTime(x,u+.004),T.gain.exponentialRampToValueAtTime(1e-5,u+m),y.connect(T),n.createStereoPanner){let A=n.createStereoPanner();A.pan.value=w,T.connect(A).connect(e)}else T.connect(e);y.start(u),y.stop(u+m+.01)}function f(){l=window.speechSynthesis?.getVoices().filter(u=>/^(zh[-_]HK|yue)/i.test(u.lang))||[]}function d(){let u=window.AudioContext||window.webkitAudioContext;if(!u)return;n=new u,e=n.createGain(),e.connect(n.destination),e.gain.value=.68;let g=n.createBuffer(1,n.sampleRate*4,n.sampleRate),x=g.getChannelData(0);for(let p=0;p<x.length;p++)x[p]=Math.random()-.5;let m=n.createBufferSource();m.buffer=g,m.loop=!0,t=n.createGain(),t.gain.value=.04,i=n.createBiquadFilter(),i.type="lowpass",i.frequency.value=1700,m.connect(i).connect(t).connect(e),m.start(),s=n.createOscillator(),s.type="triangle",r=n.createGain(),r.gain.value=0,s.connect(r).connect(e),s.start(),f(),window.speechSynthesis?.addEventListener("voiceschanged",f)}return{get active(){return a},set(u){return u&&!n&&d(),a=u&&!!n,a?(n.resume().catch(()=>{}),o=0):(n?.suspend(),window.speechSynthesis?.cancel()),a},speak(u,g){if(!g||!l.length||!a||!window.SpeechSynthesisUtterance)return;let x=new SpeechSynthesisUtterance(u);x.voice=l[Math.floor(Math.random()*l.length)],x.lang=x.voice.lang,x.volume=.49,x.rate=1.06,window.speechSynthesis.cancel(),window.speechSynthesis.speak(x)},effect(u){a&&h(n.currentTime,u,.16,.24,"triangle")},tick(u,g,x,m,p){if(!a)return;let w=n.currentTime,[y]=ti(u.x,u.z),[T,A]=$t(u.x,u.z);s.frequency.setTargetAtTime((p?.bike?83:42)+Math.abs(p?.speed||0)*(p?.bike?10:5),w,.11),r.gain.setTargetAtTime(p?.12:0,w,.05),t.gain.setTargetAtTime(((.068+.03*Math.sin(g*1.38))/(1+Math.max(0,y)*.18)+m.wind*(.065+.026*Math.sin(g*2))+m.rain*.11)*(m.inside?.18:1),w,.21),i.frequency.setTargetAtTime(1300+m.rain*4600+720*Math.sin(g*1.38),w,.16);let S=pt(Gn(A)+3,T<0?-8.45:8.45),I=S.x-u.x,C=S.z-u.z,M=Math.hypot(I,C);if(M<32&&o<w+.09){let v=Uh(g),R=Math.max(o,w),D=.19/(1+M*M*.041),U=rt((I*Math.cos(u.yaw)+C*Math.sin(u.yaw))/(1+M),-.88,.88);h(R,v?1005:872,D,v?.093:.165,"sine",U),h(R,v?2019:1755,D*.44,.055,"sine",U),h(R,2540,D*.19,.026,"triangle",U),o=R+(v?.132:.88)}p||(c+=x),c>.84+u.speed*.12&&(c=0,h(w,86+Math.random()*21,.076,.092,"triangle"))}}}var Zt=1250589,r2=2572883,Ln=10792367,hs=14037042,Bh=16760136;function kh(n,e,t,i,s,r,o=!1){let a=i+.034,l=o?.16:.226;n.box(e,a,t,l*.95,1.52*i,1.58*i,Zt);for(let c of[-1,1]){let h=e+c*l*.52;for(let[f,d,u]of[[0,1,Zt],[1,.66,6580596],[2,.6,2171953],[3,.25,Ln]])n.side(h+c*f*.003,a,t,2*i*d,2*i*d,"dot",u);if(r)for(let f=0;f<6;f++){let d=f*Math.PI/3+s,u=Math.sin(d),g=Math.cos(d);n.q(h+.012*c,a+.34*i*u,t+.34*i*g,0,.42*i*u,.42*i*g,0,-.087*i*g,.087*i*u,"white",Ln)}}if(r)for(let c=0;c<12;c++){let h=c*Math.PI/6;n.q(e,a+Math.cos(h)*i,t+Math.sin(h)*i,l,0,0,0,-Math.sin(h)*i*.55,Math.cos(h)*i*.55,"white",2302762)}}function Wd(n,e,t,i,s){n.floor(0,.069,0,3.67,6.82,"shade",16777215,.94),n.box(0,.512,0,1.795,.46,4.76,hs,10427426,15612729),n.box(0,.782,-1.86,1.785,.18,1.095,12525097,hs,16729661),n.box(0,.816,1.78,1.775,.223,1.18,hs,11935021,16468801),n.box(0,.724,0,1.41,.156,3.24,2434613),n.box(0,1.548,.094,1.574,.113,2.01,Ln,14868181,15986403);for(let r of[-1,1]){let o=r===1?1.33:-1.186;n.q(0,1.193,o,1.576,0,0,0,-.636,.496*r,"white",r2,r>0&&i?.53:.78),n.q(0,1.42,o-.186*r,1.52,0,0,0,-.043,.031*r,"white",10464175,.5),n.box(.435*r,.995,.23,.51,.61,.199,3353386,4736330),n.box(.435*r,1.32,.23,.318,.22,.127,13878960),n.box(.43*r,1,.999,.49,.52,.17,5324868);for(let a of[1,-1]){let l=n.len,c=a<0?-1.152:-.024;n.box(0,.716,.55,.067,.456,1.083,hs,r>0?hs:13444400,15480117),n.side(r*.042,1.193,.55,-r*1.013,.54,"white",3163736,.78),n.side(r*.046,1.39,.55,1.01,.052,"white",11389653,.51),n.box(0,.968,.55,.065,.033,1.11,Ln),n.box(0,1.211,1.063,.063,.55,.073,Zt),n.box(r*.051,.864,.867,.032,.038,.181,15656664),a<0&&(n.side(r*.043,.706,.527,.546*r,.283,"cab"),n.box(r*.115,1.025,.081,.22,.103,.145,Zt,5256757)),Pt(r*.883,c,-r*(a<0&&r<0?e:0)*1.16).place(n,l),n.q(r*.782,1.205,o,.05*r,0,0,0,-.64,r*.504,"white",Ln),kh(n,r*.838,a*1.476,.33,t,i)}n.box(0,.383,2.395*r,1.823,.148,.094,12786728,Zt,hs),n.front(0,.525,2.396*r,1.794,.039,"white",Ln),n.front(0,.765,2.414*r,.805,.203,"white",r>0?hs:Zt);for(let a of[-1,1]){let l=r>0?s?16755560:16724281:16774331;n.front(a*.66,.746,r*2.425,.43,.181,"white",l),n.front(a*.81,.747,r*2.431,.099,.137,"white",Bh),n.front(a*.66,.746,r*2.437,r>0&&s?2.46:1.1,1.01,"halo",l,.76),n.floor(a*.63,.078,r*3.24,.96,4.7,"lit",l,.64)}n.front(0,.583,2.449*r,.582*r,.128,"taxiplate",r>0?16777215:16777214),n.front(0,1.72,r*.157,.578*r,.21,"taxi")}if(n.box(0,1.695,0,.57,.2,.3,16772029,16760425),i){for(let r of[-1,1])n.box(r*.432,1.267,1.042,.349,.232,.144,3483186,3483186),n.front(.432*r,1.271,1.117,.337,.208,"cabLace"),n.front(.432*r,1.13,1.118,.442,.12,"cabLace"),n.front(.432*r,1.036,1.119,.454,.07,"white",3483185),n.q(r*.77,1.194,1.343,.104,0,0,0,-.634,.496,"white",14013643);for(let r=0;r<6;r++)n.front(0,1.359-.063*r,1.216+.049*r,1.45,.009,"white",10385238,.44);n.box(0,.978,1.543,.366,.041,.072,s?16734279:10164017),n.box(0,1.005,-1.05,1.62,.12,.33,1843752,3224635),n.front(.431,1.116,-.828,.392,.392,"dot",Zt),n.front(.431,1.116,-.816,.312,.312,"dot",4079946),n.side(-.297,1.722,0,-.296,.16,"taxi"),n.box(0,.653,2.428,1.78,.034,.023,Ln),n.front(0,.762,2.432,.22,.058,"white",Ln),n.front(0,.862,2.434,1.74,.032,"white",14636635),n.box(0,.326,2.438,1.69,.037,.027,Zt);for(let r of[-1,1])n.box(r*1.01,1.023,-1.03,.16,.125,.212,hs,Zt,13315891),n.front(r*1.01,1.02,-.914,.158,.118,"white",Ln),n.front(r*.661,.731,2.441,.444,.028,"white",8991798),n.front(r*.481,.698,2.441,.118,.046,"white",16771538),n.box(r*.75,.919,1.94,.041,.029,.891,16606558),n.side(r*.902,.38,.015,2.196,.068,"white",Zt)}n.front(0,1.733,.162,1.05,.71,"halo",Bh,.32)}function o2(n,e,t,i){n.floor(0,.074,0,1.64,3.38,"shade",16777215,.91),kh(n,0,-.73,.31,e,!0,!0),kh(n,0,.73,.319,e,!0,!0),n.box(0,.445,0,.401,.46,.91,Zt,3357771,Ln),n.box(0,.721,-.23,.48,.329,.58,1128331,1663156,3904463),n.box(0,.812,.337,.412,.171,.731,1776164),n.box(0,.825,.766,.362,.147,.22,1457305,Zt),n.box(0,1.073,-.476,.928,.053,.062,Zt);for(let s of[-1,1])n.q(.122*s,.695,-.601,0,.728,.253,.062,0,0,"white",13605210),n.q(.123*s,.69,-.601,0,.728,.253,0,0,.054,"white",Ln),n.side(.211*s,.494,.01,.374,.361,"dot",6647936),n.box(.21*s,.432,.604,.094,.123,.674,5526622,Ln),n.box(.347*s,1.156,-.484,.026,.17,.032,Zt),n.box(.359*s,1.231,-.485,.135,.076,.065,Zt,Ln),n.front(.149*s,.859,.89,.075,.04,"white",Bh),n.q(.217*s,.58,.174,.06,0,0,0,.345,.51,"white",2395903),n.side(.236*s,.746,-.222,.28,.12,"white",15330802);if(n.box(0,.954,-.64,.34,.299,.272,2318783,Zt),n.front(0,.945,-.786,.298,.156,"white",16773577),n.front(0,.804,.902,.258,.07,"white",16720691),n.front(0,.666,.902,.286,.095,"bikeplate"),n.front(0,.794,.917,i?1.99:.87,.84,"halo",16724513,.99),t){n.box(0,1.166,.047,.435,.598,.27,2435633,1646636),n.box(0,1.59,-.05,.318,.322,.346,Zt,1185314,4672085);for(let s of[-1,1])n.side(.163*s,1.59,-.052,.361,.344,"dot",2369848),n.side(.171*s,1.61,-.14,.214,.129,"white",3691370),n.box(.244*s,.813,.056,.13,.171,.484,2369592),n.box(.242*s,.568,-.142,.13,.445,.139,2238519),n.box(.242*s,.373,-.214,.134,.123,.286,Zt),n.q(.275*s,1.237,-.22,.13,0,0,0,-.307,-.512,"white",2633278),n.q(.296*s,1.237,-.22,0,-.113,.074,0,-.307,-.512,"white",2830395);n.front(0,1.293,.19,.367,.049,"white",15838262)}}function Do(n){let e=pt(n?-313:-146,n?6.54:-6.54);return{bike:n,x:e.x,z:e.z,yaw:e.a+(n?Math.PI:0),door:0,target:0,speed:0,spin:0,steer:0}}var xn=[Do(!1),Do(!0)],Uo=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function zh(n){return xn.find(e=>Uo(n,e)<(e.bike?3.6:4.25))}function Xd(n,e,t,i,s,r,o){let a=n.bike?19.4:16.7;n.steer+=rt(t-n.steer,-s*4,s*4);let l=i?16:e===0?2.7:e*n.speed<0?8:.54;n.speed+=rt(-n.speed,-l*s,l*s),i||(n.speed=rt(n.speed+e*(n.bike?6.7:5.1)*s,-5,a*(1-.16*r)));let c=n.yaw,[,h]=$t(n.x,n.z),f=pt(h).a,d=Math.atan2(Math.sin(2*(n.yaw-f)),Math.cos(2*(n.yaw-f)))*.5;Math.abs(t)<.02&&Math.abs(d)<.62&&(n.yaw-=d*s*3.8*rt(Math.abs(n.speed)*.3)),n.yaw+=s*(n.steer*(n.bike?1.74:1.3)*rt(n.speed/4,-1,1)*(1-r*.19)+o*.057*Math.sin(n.z*.19)*n.speed/a);let u=n.x+Math.sin(n.yaw)*n.speed*s,g=n.z-Math.cos(n.yaw)*n.speed*s,x=n.bike?.51:1,m=n.bike?.91:2.13;for(let w of[-m,m]){let[y,T]=$t(u+Math.sin(n.yaw)*w,g-Math.cos(n.yaw)*w);if(Math.abs(y)>8-x||T<kt+3||T>Kt-5||xn.some(A=>n!==A&&Math.hypot(A.x-u-Math.sin(n.yaw)*w,A.z-g+Math.cos(n.yaw)*w)<(A.bike?1.05:1.85))){n.yaw=c,n.speed=0;return}}let[,p]=$t(u,g);n.yaw+=pt(p).a-f,n.x=u,n.z=g,n.spin+=n.speed*s/.33}function qd(n,e,t,i,s){for(let a of xn){if(a.door+=rt(a.target-a.door,-i*2.55,i*2.55),Uo(a,e)>105)continue;let l=n.len;a.bike?o2(n,a.spin,a===t,Math.abs(a.speed)<.5):Wd(n,a.door,a.spin,!0,Math.abs(a.speed)<.5),Pt(a.x,a.z,a.yaw).place(n,l)}let[r,o]=$t(e.x,e.z);if(!(Math.abs(r)>137))for(let a of s){if(Math.abs(a.s-o)>121||Math.abs(r-2.08*a.dir)<2.23&&Math.abs(a.s-o)<(a.bus?7.4:3.98))continue;let l=pt(a.s,a.dir*2.08),c=n.len;a.bus?(Dh(n,0,0,1),a.dir===-1&&Pt(0,0,Math.PI).place(n,c)):Wd(n,0,a.s/.33,!1,a.stopped),Pt(l.x,l.z,l.a+(a.dir===1?Math.PI:0)).place(n,c)}}var Wl=Array.from({length:20},(n,e)=>({s:kt+e*33,dir:e%2?1:-1,bus:e%5===0}));function Yd(n,e,t){let i=t?$t(t.x,t.z):[1/0,1/0],s=xn.map(r=>$t(r.x,r.z));t&&s.push(i);for(let r of Wl){let o=(Gn(r.s)-r.s)*r.dir,a=r.bus?10:6.7,l=s.some(([c,h])=>Math.abs(h-r.s)<a+2&&Math.abs(c-r.dir*2.08)<2.38&&(h-r.s)*r.dir>=0);r.stopped=l||n%20>=8&&o>=a-.25&&o<a||Wl.some(c=>c!==r&&c.dir===r.dir&&(c.s-r.s)*r.dir>0&&(c.s-r.s)*r.dir<(c.bus||r.bus?10.4:6.3)),r.stopped||(r.s+=e*8*r.dir),r.s<kt&&(r.s=Kt),r.s>Kt&&(r.s=kt)}}function a2(n,e,t=!1){let i=t?.68:2.49;n.save(),t?(P(n,"#103248",0,0,1050,320),n.translate(705,316),n.rotate(-Math.PI/2)):(Xe(n,"#102c3e",180,180,178),n.clip(),n.translate(180,180),n.rotate(-e.yaw)),n.scale(i,i),t||n.translate(-e.x,-e.z),n.beginPath(),n.moveTo(470,-931);for(let r=-928;r<=432;r+=4){let o=Bt(r);n.lineTo(o.x,o.z)}n.lineTo(462,225),n.fillStyle="#334354",n.fill(),n.strokeStyle="#80bcbd",n.lineWidth=1.3/i,n.stroke();for(let[r,o]of[[0,16],[0,1.4]]){n.beginPath();for(let a=kt;a<=Kt;a+=3){let l=pt(a,r);n.lineTo(l.x,l.z)}n.strokeStyle=o===16?"#778493":"#cfd4d0",n.lineWidth=o,n.stroke()}for(let r of _s){n.save(),n.translate(r.x,r.z),n.rotate(r.a),P(n,"#778493",8,-6.3,52,12.6);for(let o=1;o<7;o++)P(n,"#d8d4bd",o*8,0,4,.51);n.restore()}for(let[r,o,a,l]of qr)P(n,"#596575",r,a,o-r,l-a);P(n,"#1a7494",44,-439,66,13),P(n,"#84684a",9,-404,8,104);function s(r,o,a,l){let c=[...l.map(h=>Ft(o,h)),...l.slice().reverse().map(h=>Ft(a,h))];n.beginPath();for(let[h,f]of c)n.lineTo(h,f);n.closePath(),n.fillStyle=r,n.fill()}s("#73747a",-18,36,[0,23,103,299]),s("#aa8b65",-11,11,[0,23,103,299]),s("#51817a",-48,21,[299,342]);for(let r=0;r<8;r++)s("#fde5ad",-12,12,[r*1.2,r*1.2+.47]);Xe(n,"#627182",168,-215,21),P(n,"#dd9f69",32,-436,8,8),n.save(),n.translate(Ht.x,Ht.z),n.rotate(Ht.a),P(n,"#407a71",-7.8,0,15.6,100);for(let r of xh)P(n,"#407a71",-60,r-7.5,53,15);n.restore(),n.save(),on.map(n,0),P(n,"#666f7b",0,0,In,Ni),n.restore(),n.save(),Jn.map(n,0);for(let r=0;r<6;r++)P(n,"#94b19e",fi(r)-1.25,-519,2.5,42);n.restore(),n.save(),n.translate(zt.x,zt.z),n.rotate(zt.a),P(n,"#836945",18,-80,43,160),P(n,"#cdb38c",13,-8,51,16),n.restore();for(let r of xn)Xe(n,r.bike?"#86c7ff":"#f46459",r.x,r.z,3/i);for(let r of[2,3,4,6,7,9,10,14,17,18,19]){let[,,o,a]=Or[r];Xe(n,"#1a1d25",o,a,5/i),Xe(n,"#ffc85c",o,a,3.6/i)}if(n.restore(),t){let r=function(o,a,l,c,h){let f=705+a*i,d=316-o*i;st(n,"#bdd7e899",1.6,f,d,f+c,d+h),n.textAlign="center",n.fillStyle="white",n.font="bold 24px sans-serif",n.fillText(l,f+c,d+h+(h>0?25:-6))};r(...Ft(2,263),"\u6D77\u904B\u5927\u5EC8",0,-67),r(...Ht.point(0,31),"\u5929\u661F\u78BC\u982D",-61,-116),r(37,-432,"\u9418\u6A13",55,-77),r(180,-188,"\u592A\u7A7A\u9928",-65,-77),r(233,88,"K11 MUSEA",-42,-82),r(390,202,"\u674E\u5C0F\u9F8D\u9285\u50CF",98,19),n.fillStyle="#8fbed5",n.font="21px Barlow",n.fillText("VICTORIA   HARBOUR",770,270),n.translate(705+e.z*i,316-e.x*i),n.rotate(e.yaw-Math.PI/2),n.scale(.65,.65)}else{n.translate(180,180);let r=-e.yaw-12*Ho,o=144*Math.cos(r),a=144*Math.sin(r);Xe(n,"#091328b8",o,a,18),n.fillStyle="#fff",n.font="bold 24px Barlow",n.textAlign="center",n.fillText("N",o,a+8),He(n,"#fff7d12e",0,0,-68,-118,68,-118)}He(n,"#122032",0,-30,25,25,0,16,-25,25),He(n,"#fff",0,-27,22,22,0,12,-22,22),He(n,"#ffb534",0,-19,16,16,0,7,-16,16)}function Vh(n,e,t=!1){let i=n.getContext("2d");i.save(),i.clearRect(0,0,n.width,n.height),a2(i,e,t),i.restore()}var Te=n=>document.getElementById(n),Dn=Ih(),gi=Gd(),Wh=["quality","sens","voice","hints","debug"],Kl=new Set,Ys=Te("city"),Hh=Te("harbour"),ps=Te("stick"),ql=Te("stats");function $d(n){let[,,e,t,i,s,r=!1]=Or[n];return n===4&&innerWidth<innerHeight&&([e,t]=on.point(-23,4.4)),n===7&&innerWidth<innerHeight&&([e,t]=Ft(0,-26)),n===17&&innerWidth<innerHeight&&([e,t]=Ft(-14.3,-27.3),i=cn.a+.025),n===18&&innerWidth<innerHeight&&([e,t]=Ku(),i-=.03,s=.101),{x:e,z:t,yaw:i,pitch:s,roof:r,speed:0,jump:0,vy:0}}var Xh=new URLSearchParams(window.location.search),Gh=Xh.get("start"),se=$d(Gh&&Or[+Gh-1]?+Gh-1:0),kr=!1,zr=!1,ds=null,us=!1,ke=null,No=0,Fo=[0,0],_n,Jl,Oo,Yl=!1,Zl=0,Jt=0,Br=0,fs,Xs,Xl=0,mi=1,l2=vd(Te("rain"));function $l(){try{localStorage.setItem("walk-1",JSON.stringify({...Object.fromEntries(Wh.map(n=>[n,Te(n).type==="checkbox"?Te(n).checked:Te(n).value])),time:je.time,mode:je.mode,muted:kr}))}catch{}}try{let n=JSON.parse(localStorage.getItem("walk-1"));if(n){kr=n.muted,kl(n.time,n.mode);for(let e of Wh)Te(e)[Te(e).type==="checkbox"?"checked":"value"]=n[e]}}catch{}var Zd=["morning","day","sunset","night"].indexOf(Xh.get("time"));Zd>=0&&kl(Zd,je.mode);function Bo(n){let e=gi.set(n);Te("loud").style.display=e?"":"none",Te("muted").style.display=e?"none":"",Te("sound").title=e?"\u975C\u97F3 (M)":"\u958B\u555F\u8072\u97F3 (M)",Te("sound").setAttribute("aria-label",Te("sound").title)}function ms(){zr||(zr=!0,kr||Bo(!0))}function Vr(){Kl.clear(),Oo=Jl=_n=null,us=Yl=!1,Fo=[0,0],ps.firstElementChild.style.transform="";for(let n of["run","jump"])Te(n).classList.remove("active")}function c2(n){Vr(),!ds&&(n==="places"&&Vh(Te("route"),se,!0),ds=Te(n),ds.showModal(),Bo(!1))}function Hr(){ds&&(ds.close(),ds=null,Br=performance.now(),zr=!0,Bo(!kr),$l(),Zs())}function ko(n){Gr=-1/0,Vr(),ke&&(ke.speed=0),ke=null,No=0;for(let e of xn)e.target=0,e.door=0;(n===12||n===13)&&(Object.assign(xn[n-12],Do(n===13)),Uo(...xn)<4.5&&Object.assign(xn[13-n],Do(n===12))),Object.assign(se,$d(n)),Zl=0,Te("where").textContent=Nh(se.z,se.x,se.roof),Hr(),ms(),Zs()}var h2=[0,18,19,7,17,8,9,4,3,2,11,16,5,14,6,15,10,12,13,1];for(let n of h2){let[e,t]=Or[n],i=document.createElement("button");i.innerHTML="<b>"+String(n+1).padStart(2,"0")+"</b><span><strong>"+e+"</strong><small>"+t+"</small></span>",i.onclick=()=>ko(n),Te("spots").append(i)}for(let[n,e]of Object.entries({go:"places",radar:"places",climate:"weather",gear:"panel",wheels:"garage"}))Te(n).onclick=()=>c2(e);for(let n of document.querySelectorAll("dialog"))n.oncancel=e=>{e.preventDefault(),Hr()},n.onclick=e=>{if(e.target===n){let t=n.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Hr()}};for(let n of document.querySelectorAll(".close"))n.onclick=Hr;Te("taxi").onclick=()=>ko(12);Te("moto").onclick=()=>ko(13);Te("reset").onclick=()=>ko(0);Te("sound").onclick=()=>{zr=!0,kr=gi.active,Bo(!kr),$l()};Te("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Te("full").hidden=!0}};document.fullscreenEnabled||(Te("full").hidden=!0);function jd(){Te("clock").textContent=Th[je.time],Te("climate").title=Eh[je.time]+" \xB7 "+Ah[je.mode]+" (T)";for(let[n,e]of[["times","time"],["modes","mode"]])Array.from(Te(n).children).forEach((t,i)=>t.setAttribute("aria-pressed",i===je[e]))}for(let[n,e]of[["times",Eh],["modes",Ah]])e.forEach((t,i)=>{let s=document.createElement("button");s.innerHTML=t+(n==="times"?"<small>"+Th[i]+"</small>":""),s.onclick=()=>{kl(n==="times"?i:je.time,n==="modes"?i:je.mode),jd(),$l()},Te(n).append(s)});jd();var Kd="",Jd=null,Gr=-1/0,f2=Te("run").innerHTML,u2=Te("jump").innerHTML;function Zs(){let n=zh(se);n||(xn[0].target=0),document.body.classList.toggle("near",!!n);let e=ke?Math.abs(ke.speed)<.7?"\u843D\u8ECA":"\u715E\u8ECA\u505C\u4F4E":n?n.bike?"\u9A0E\u96FB\u55AE\u8ECA":n.target?"\u4E0A\u8ECA":"\u958B\u8ECA\u9580":mh(se)&&Jt-Gr>6?"\u98DF\u9B5A\u86CB":"";e!==Kd&&(Kd=e,Te("use").hidden=!e,Te("use").innerHTML="<kbd>E</kbd>"+e,Te("door").hidden=!!ke||!n?.target),Te("speed").hidden=!ke,Te("wheels").hidden=!!ke,Jd!==!!ke&&(Jd=!!ke,Te("run").innerHTML=ke?"\u6CB9\u9580":f2,Te("jump").innerHTML=ke?"\u715E\u8ECA":u2,Te("run").setAttribute("aria-label",ke?"\u6CB9\u9580":"\u8DD1\u6B65"),Te("jump").setAttribute("aria-label",ke?"\u715E\u8ECA":"\u8DF3\u8E8D"),Te("help").innerHTML=(ke?[["W S","\u524D\u5F8C"],["A D","\u8F49\u5411"],["Space","\u715E\u8ECA"]]:[["W A S D","\u884C\u8DEF"],["Shift","\u8DD1\u6B65"],["Space","\u8DF3\u8E8D"],["\u62D6\u52D5","\u671B\u56DB\u5468"]]).map(([t,i])=>"<span><kbd>"+t+"</kbd>"+i+"</span>").join(""))}function Qd(){if(ms(),ke){if(Math.abs(ke.speed)>.7){ke.speed=0;return}let n=Pt(ke.x,ke.z,ke.yaw);for(let e of[-1,1]){let[t,i]=n.point(1.93*e,0);if(!Gl(t,i)){se.x=t,se.z=i;break}}se.yaw=Math.atan2(ke.x-se.x,se.z-ke.z),se.pitch=-.21,se.speed=0,ke.target=ke.bike?0:1,ke.speed=0,ke=null,Vr(),gi.effect(144)}else{if(mh(se)){Jt-Gr>6&&(Gr=Jt),Zs();return}let n=zh(se);if(!n)return;!n.bike&&!n.target?(n.target=1,gi.effect(136)):(ke=n,ke.target=0,No=0,Object.assign(se,{x:n.x,z:n.z,yaw:n.yaw,pitch:-.245,jump:0,vy:0,roof:!1,speed:0}),Vr(),gi.effect(78))}Zs()}Te("use").onclick=Qd;Te("door").onclick=()=>{xn[0].target=0,gi.effect(98),Zs()};function ep(){ms(),!ke&&se.jump<.001&&(se.vy=4.86,se.jump=.002,gi.effect(155))}function d2(n,e){let t=Number(Te("sens").value)*31e-6;ke?No+=n*t:se.yaw+=n*t,se.pitch=rt(se.pitch-e*t,ke?-.48:-1.2,ke?-.09:1.19)}function jl(n){Te("hud").hidden=n,ql.hidden=n||!Te("debug").checked}Te("clean").onclick=()=>{Hr(),jl(!0)};Ys.onpointerdown=n=>{ms(),Ys.setPointerCapture(n.pointerId),_n={id:n.pointerId,x:n.clientX,y:n.clientY,travel:0}};Ys.onpointerup=n=>{_n?.id===n.pointerId&&_n.travel<7&&Te("hud").hidden&&jl(!1)};Ys.onpointermove=n=>{_n?.id===n.pointerId&&(_n.travel+=Math.hypot(n.clientX-_n.x,n.clientY-_n.y),d2(n.clientX-_n.x,n.clientY-_n.y),_n.x=n.clientX,_n.y=n.clientY)};Ys.onlostpointercapture=()=>_n=null;function tp(n){let e=ps.getBoundingClientRect(),t=n.clientX-e.x-e.width/2,i=n.clientY-e.y-e.height/2,s=e.width*.314,r=Math.max(s,Math.hypot(t,i));Fo=[t/r,-i/r],ps.firstElementChild.style.transform="translate("+t/r*s+"px,"+i/r*s+"px)"}ps.onpointerdown=n=>{ms(),Jl=n.pointerId,ps.setPointerCapture(n.pointerId),tp(n)};ps.onpointermove=n=>{n.pointerId===Jl&&tp(n)};ps.onlostpointercapture=()=>{Jl=null,Fo=[0,0],ps.firstElementChild.style.transform=""};for(let n of["run","jump"]){let e=Te(n);e.onpointerdown=t=>{ms(),e.setPointerCapture(t.pointerId),n==="run"?Oo=t.pointerId:ke?Yl=!0:ep(),e.classList.add("active")},e.onlostpointercapture=()=>{n==="run"?Oo=null:Yl=!1,e.classList.remove("active")}}window.addEventListener("keydown",n=>{if(n.altKey||n.metaKey||n.ctrlKey||n.repeat)return;let e=n.code;if(ds){["KeyP","KeyG","KeyT","KeyV"].includes(e)&&Hr();return}if((e==="Space"||e.startsWith("Arrow"))&&n.preventDefault(),e==="Space"&&ep(),e==="KeyE"&&Qd(),e==="KeyR"&&!ke&&(ms(),us=!us),["KeyW","KeyS"].includes(e)&&(us=!1),e==="KeyH"&&jl(!Te("hud").hidden),/^Digit[0-9]$/.test(e))return ko((+e[5]+9)%10);let t={KeyM:"sound",KeyG:"go",KeyP:"gear",Escape:"gear",KeyT:"climate",KeyV:"wheels",KeyF:"full"}[e];if(t){Te(t).click();return}(e.startsWith("Arrow")||["Space","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(e))&&(ms(),Kl.add(e))});addEventListener("keyup",n=>Kl.delete(n.code));addEventListener("blur",Vr);document.addEventListener("visibilitychange",()=>{document.hidden?(Vr(),Bo(!1),zr=!1):Br=performance.now()});function p2(n){let e=h=>+Kl.has(h),t=e("KeyD")-e("KeyA")+Fo[0],i=e("KeyW")-e("KeyS")+Fo[1],s=e("ArrowRight")-e("ArrowLeft"),r=e("ArrowUp")-e("ArrowDown");if(ke)return Xd(ke,rt(i+r+(Oo!=null?1:0),-1,1),rt(t+s,-1,1),e("Space")||Yl,n,je.rain,je.wind),_n||(No*=Math.exp(-n*4.5)),se.x=ke.x,se.z=ke.z,se.yaw=ke.yaw+No,se.speed=Math.abs(ke.speed),se.speed*n;se.yaw+=s*n*1.69,se.pitch=rt(se.pitch+r*n*1.21,-1.2,1.13),us&&(i=1);let o=Math.hypot(t,i),a=us||Oo!=null||e("ShiftLeft")||e("ShiftRight");se.speed+=rt((a?6.35:1.82)*Math.min(1,o)-se.speed,-n*26,n*15);let l=0,c=Ws(se.x,se.z,se.roof);if(o>0){let h=Math.sin(se.yaw),f=Math.cos(se.yaw),d=se.speed*n/o,u=(i*h+t*f)*d,g=(-i*f+t*h)*d,x=se.x,m=se.z;l=Fh(se,u,g),xn.some(p=>{let[w,y]=Pt(p.x,p.z,p.yaw).inverse(se.x,se.z);return Math.abs(w)<(p.bike?.46:1.14)&&Math.abs(y)<(p.bike?1.26:2.62)&&Uo(p,se)<Math.hypot(p.x-x,p.z-m)})&&(se.x=x,se.z=m,l=0),us&&l<1e-4&&(us=!1),Zl+=l*(a?2.8:4.1)}else se.speed=0;return se.jump>0&&(se.vy-=10.4*n,se.jump+=se.vy*n+c-Ws(se.x,se.z,se.roof),se.jump<=0&&(se.jump=se.vy=0,gi.effect(83))),l}var qs=new G;function m2(n,e){let t=Te("speech");if(n&&(t.textContent=n,gi.speak(n,Te("voice").checked)),!e){t.hidden=!0;return}qs.set(e.x,1.92*e.s+.18+(e.base||0),e.z).project(Dn),t.hidden=qs.z>1||qs.z<0||Math.abs(qs.x)>.88||Math.abs(qs.y)>.85||Math.hypot(e.x-se.x,e.z-se.z)>16,t.hidden||(t.style.left=rt(innerWidth*(.5+qs.x*.5),99,innerWidth-99)+"px",t.style.top=(.5-qs.y*.5)*innerHeight+"px")}async function g2(){let n={};await Promise.all([["shops","boutiques.webp"]].map(async([p,w])=>{let y=new Image;y.src=w;try{await y.decode(),n[p]=y}catch{console.warn("Texture fallback",w)}})),tf(n);let e=Td(Ys,Hh),t=e.name.includes("CPU"),i=e.ocean,s=Bd(),r=Hd(),o=new jn(!t),a=!1,l=0,c="";function h(){let p=Te("quality").value,w=p==="high"?t?18e5:38e5:p==="eco"?62e4:t?131e4:234e4;t&&p==="auto"&&a&&(w=4e5);let y=Math.min(devicePixelRatio,p==="high"?2:1.5,Math.sqrt(w/(innerWidth*innerHeight)))*(p==="auto"?t&&!a?Math.max(.79,mi):mi:1);Xs=Math.round(innerWidth*y),fs=Math.round(innerHeight*y),t&&(Hh.width=Xs,Hh.height=fs),e.resize(Xs,fs),Dn.aspect=Xs/fs,Dn.fov=Dn.aspect<1?77:64,Dn.updateProjectionMatrix()}function f(){mi=1,h(),Te("help").hidden=!Te("hints").checked,ql.hidden=Te("hud").hidden||!Te("debug").checked,$l()}for(let p of Wh)Te(p).onchange=f;f(),addEventListener("resize",h),Xh.get("view")==="clean"&&jl(!0);let d=-1,u=0,g=0,x=0;Zs();function m(p){if(requestAnimationFrame(m),document.hidden||ds){Br=p;return}let w=Te("quality").value,y=(p-Br)/1e3;if(y<(w==="eco"?.031:.014))return;Br=p,g++,u+=y;let T=Math.min(.16,y);x+=T;let A=0;for(;x>=1/60;){let v=ld(se.x,se.z);v&&!ke&&!se.jump&&Fh(se,-Math.sin(cn.a)*v/60,Math.cos(cn.a)*v/60),A+=p2(1/60),Jt+=1/60,x-=1/60,Yd(Jt,1/60,se)}if(_d(se,Jt),ke){let v=ke.bike?4.76:6.94;Dn.position.set(se.x-v*Math.sin(se.yaw),ke.bike?2.42:2.86,se.z+v*Math.cos(se.yaw))}else Dn.position.set(se.x,1.66+se.jump+Ws(se.x,se.z,se.roof)+(se.jump?0:Math.sin(Zl)*Math.min(.027,A*.82)),se.z);if(Dn.rotation.set(se.pitch,-se.yaw,0,"YXZ"),Dn.updateMatrixWorld(),t&&w==="auto"){let v=Dn.matrixWorld.elements.join();v!==c?(c=v,l=0,!a&&Jt>.12&&(a=!0,h())):a&&(l+=T)>.24&&(a=!1,h())}let S=s(se.x,se.z,se.yaw);if(o.clear(),kd(o,se,Jt),zd(o,se,Jt,je.wind),qd(o,se,ke,T,Wl),r(o,se,Jt,T,zr&&!ke,m2),!ke&&Jt-Gr<6&&Pd(o,Dn,Jt-Gr,Zl),je.wet>.05)for(let v=-9;v<=9;v++){let[,R]=$t(se.x,se.z),D=Math.floor(R/6)*6+v*6;if(D<kt||D>Kt)continue;let U=pt(D,5.82*Math.cos(D*5.12));Math.hypot(U.x-se.x,U.z-se.z)>65||(o.floor(U.x,.055,U.z,2.6+Math.cos(D),2.68+Math.sin(D),"wet",9017771,.56*je.wet),o.floor(U.x,.061,U.z,1.6,3.9,"lit",v%2?16751681:10472957,.65*je.wet))}gi.tick(se,Jt,se.jump?0:A,je,ke);let I=performance.now(),C=Dn.projectionMatrix.elements[5]*fs*.5;t||i(Xs,fs,C,se.yaw+.21,se.pitch,Jt),Ys.style.filter=t?["brightness(1.1) sepia(.19)","brightness(1.13) saturate(1.12)","brightness(.91) sepia(.15) saturate(1.26)","brightness(.81) saturate(1.29)"][je.time]+(je.rain?" saturate(.78)":""):"";let M=e.draw(Dn,S,o,w==="high"||w==="auto"&&mi>.84);if(t&&i(Xs,fs,C,se.yaw+.21,se.pitch,Jt),l2(innerWidth,innerHeight,se.yaw,t),(Jt-d>.09||d===-1)&&(d=Jt,Vh(Te("map"),se),Te("where").textContent=Nh(se.z,se.x,se.roof),Te("km").textContent=ke?(ke.speed<0?"R ":"")+Math.round(Math.abs(ke.speed)*3.6):0,Zs()),u>=1.26){Xl=g/u,ql.hidden||(ql.textContent=e.name+" \xB7 "+Xl.toFixed()+" FPS \xB7 "+(t?(performance.now()-I).toFixed()+" ms":M)+" \xB7 "+Xs+"\xD7"+fs);let v=mi;if(w==="auto"&&(Xl<27&&(v=Math.max(.65,mi-.085)),Xl>52&&(v=Math.min(1,mi+.05))),v!==mi){let R=!t||a||Math.max(.79,mi)!==Math.max(.79,v);mi=v,R&&h()}g=0,u=0}}Br=performance.now()-21,m(performance.now()),Te("loader").remove()}g2().catch(n=>{Te("loader")&&(Te("loader").textContent="\u8F09\u5165\u5931\u6557 \xB7 "+n.message),console.error(n)});})();
