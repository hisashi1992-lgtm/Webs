(()=>{var hu="#ffedc0";function Ka(i,e,t,n,s,r,a=hu,o=!1){i.save(),i.shadowBlur=r*.08,i.shadowColor="#f7ad63",i.fillStyle=a,i.font=(o?"700 ":"")+r+'px "Times New Roman", "Noto Serif CJK HK", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e,t,n,s),i.restore()}function Ec(i){let e=Jt(2234);Pe("hc",1080,120,(n,s,r)=>{D(n,zt(n,r,"#55515a","#252635","#181e2a","#313134"),0,0,s,r);for(let a=0;a<12;a++)D(n,"#ffffff18",a*90,0,1,r);for(let a=0;a<3;a++)n.save(),n.translate(63,61),n.rotate(a*gt/3),n.strokeStyle=["#ff5d36","#ffaf26","#ed3543"][a],n.lineWidth=13,n.beginPath(),n.arc(0,-12,23,.08,Math.PI*1.73),n.stroke(),n.restore();Ka(n,"HARBOUR CITY",476,65,675,88,"#fffcee",!0),nt(n,"#fff9ea","\u6D77\u6E2F\u57CE",932,61,75,214);for(let a of[1,118])D(n,"#dbb981",0,a,s,2)}),Pe("campaign",768,320,(n,s,r)=>{D(n,zt(n,r,"#0d1126","#392639","#85352c","#e07836"),0,0,s,r),Ct(n,"#ff9a47aa",s*.75,245,195),Ct(n,"#da3c5d60",154,190,145);for(let a=0;a<75;a++){let o=[],l=a/74;for(let c=-1;c<=s;c+=3)o.push(c,246+(.64-l)*90+Math.sin(c*.008+1.8*l)*57+Math.cos(.013*c-1.3*l)*21);Mt(n,a%5===0?"#fff4aa99":"#ffad7748",a%4?1:2,...o)}for(let a=0;a<820;a++){let o=e()*s,l=e()*r,c=e()**5;Ct(n,"#ffb72c85",o,l,2+11*c),Je(n,"#fff2d8",o,l,.42+1.28*c)}Ka(n,"Ocean Terminal",s/2,135,s*.9,85,"#fff3da"),Ka(n,"H O N G   K O N G     \u2022     \u7DAD \u591A \u5229 \u4E9E \u6E2F",s/2,202,550,23)});for(let n=0;n<3;n++)Pe("salon"+n,900,300,(s,r,a)=>{if(i.shops)s.drawImage(i.shops,0,n*360+2,1080,356,0,0,r,a);else{D(s,zt(s,a,"#212239","#ffa76e","#a96d44"),0,0,r,a);for(let o=0;o<8;o++){let l=o*115;Ct(s,"#fff7ce",l+57,70,88),D(s,"#3f3330",l,153,110,124),D(s,"#ffcf87",l,157,110,3)}}});for(let n=0;n<4;n++)Pe("face"+n,224,224,(s,r,a)=>{if(i.faces)s.drawImage(i.faces,n%2*320,(n>>1)*320,320,320,0,0,r,a);else{D(s,"#ebb18a",0,0,r,a);for(let o of[-1,1])Je(s,"#422021",112+36*o,90,6);Mt(s,"#a95346",4,90,169,111,174,135,169)}});let t={hcDeck:"\u2191    \u6D77\u904B\u89C0\u666F\u53F0     OCEAN TERMINAL DECK",hcExit:"\u5929\u661F\u78BC\u982D    STAR FERRY PIER    \u2191",hcLC:"L A N E   C R A W F O R D",hcOT:"\u6D77\u904B\u5927\u5EC8    O C E A N   T E R M I N A L",hcSea:"\u6D77\u904B\u89C0\u666F\u53F0   OCEAN TERMINAL DECK"};for(let[n,s]of Object.entries(t))Pe(n,576,74,(r,a,o)=>{D(r,zt(r,o,"#393543","#262430","#151923"),0,0,a,o),r.shadowColor="#fdcf8e",r.shadowBlur=5,nt(r,"#fff7e3",s,a/2,o/2,37,a*.92,"600"),D(r,"#dcaf72",0,o-2,a,2)});Pe("marble",384,384,(n,s,r)=>{D(n,zt(n,r,"#c7bcb7","#e3d6c8","#d5c6bd","#c7bcb7"),0,0,s,r);for(let a=0;a<150;a++){let o=e()*s,l=e()*r;Ct(n,a%2?"#faf5ed2c":"#7c746d14",o,l,e()*65+10);for(let c=0;c<21;c++){let h=o+6+e()*5,f=l-5+e()*8;Mt(n,a%2?"#f8f8f633":"#725d4f19",.2+e()*1.4,o,l,h,f),o=h,l=f}}for(let a=0;a<4;a++)D(n,"#5b525054",a*96,0,1,r),D(n,"#5b525054",0,a*96,s,1);an(n,6,e)}),Pe("coffer",256,256,(n,s,r)=>{D(n,zt(n,r,"#ab9587","#e4c8af","#ab9587"),0,0,s,r);for(let a=0;a<4;a++)D(n,"#1c181b60",a*64,0,1,r),D(n,"#1c181b60",0,a*64,s,1);for(let a of[32,160])for(let o of[32,160])Ct(n,"#ffce87",a,o,61),Je(n,"#75625c",a,o,8),Je(n,"#fffff0",a,o,6),Ct(n,"#fff9deaa",a,o,21)}),Pe("inox",128,256,(n,s,r)=>{let a=n.createLinearGradient(0,0,s,0);["#34364b","#a69b97","#ffe9c9","#b5967f","#746869","#424158","#948989","#fff0db","#baa695","#534e55","#2e293c"].forEach((o,l)=>a.addColorStop(l/10,o)),D(n,a,0,0,s,r);for(let o=0;o<r;o++)D(n,o%2?"#ffffff10":"#1a142504",0,o,s,1);an(n,9,e)}),Pe("turf",256,256,(n,s,r)=>{D(n,"#345438",0,0,s,r);for(let a=0;a<14500;a++){let o=e()*s,l=e()*r;Mt(n,a%2?"#82934e77":"#1a3927aa",1,o,l,o+e()*3-1,l-3)}}),Pe("glazing",256,128,(n,s,r)=>{D(n,zt(n,r,"#c2efff1a","#c2eeff5f","#3a68839a"),0,0,s,r);for(let a of[0,24,152])Rt(n,"#dfffff42",a,0,a+17,0,a+70,r,a+53,r)}),Pe("riser",384,32,(n,s,r)=>{D(n,zt(n,r,"#201f2b","#75666a","#b49782","#6c5854"),0,0,s,r),D(n,"#fff6cf",0,3,s,3);for(let a=0;a<4;a++)D(n,"#4e4048",a*96,0,1,r);an(n,11,e)}),Pe("railLight",64,64,(n,s,r)=>D(n,zt(n,r,"#ffe6a3","#857265","#413441","#fdd78a"),0,0,s,r));for(let n of["roundMask","sleeveMask"])Pe(n,48,64,(s,r,a)=>{let o=s.createLinearGradient(0,0,r,0);o.addColorStop(0,"#635f77"),o.addColorStop(.6,"#fff3e6"),o.addColorStop(1,"#9f8997"),s.fillStyle=o,s.beginPath(),s.roundRect(0,0,r,a,n==="roundMask"?24:10),s.fill()});for(let n=0;n<4;n++)Pe("portrait"+n,112,112,(s,r,a)=>{s.beginPath(),s.ellipse(56,56,46,55,0,0,gt),s.clip(),i.faces?s.drawImage(i.faces,n%2*320,(n>>1)*320,320,320,0,0,r,a):D(s,"#dda476",0,0,r,a)});for(let[n,s]of[["skirtMask",[11,0,53,0,64,62,41,64,19,64,0,62]],["torsoMask",[22,0,42,0,59,6,64,13,57,45,59,63,34,64,5,63,7,45,0,13,5,6]]])Pe(n,64,64,r=>{let a=r.createLinearGradient(0,0,64,0);a.addColorStop(0,"#897483"),a.addColorStop(.53,"#ffeee1"),a.addColorStop(1,"#b5a8b4"),Rt(r,a,...s)})}var fu=[["2","\u8607\u5C4B"],["7","\u6A02\u5BCC"],["1","\u7AF9\u5712\u90A8"],["6","\u8354\u679D\u89D2"],["1A","\u4E2D\u79C0\u8302\u576A"],["5 \xB7 28","\u5BCC\u5C71  \xB7  \u6A02\u83EF"],["5  8  26","\u5C16\u6771\u7AD9"],["5","\u5BCC\u5C71"]],uu=["GUCCI","CARTIER","DIOR","LOEWE","CHANEL","PRADA"];function Ac(){let i=Jt(4949),e=(t,n,s="#241e25",r="#fff1c6",a=384,o=80)=>{Pe(t,a,o,l=>{s&&D(l,s,0,0,a,o),l.shadowColor=r,l.shadowBlur=6,nt(l,r,n,a/2,o*.5,o*.68,a*.91)})};Pe("k11",768,130,(t,n,s)=>{D(t,zt(t,s,"#161320","#392831","#191720"),0,0,n,s);for(let r=0;r<n;r+=5)D(t,"#c194631a",r,0,1,s);for(let r of[3,s-4])D(t,"#f5ce8c",0,r,n,2);t.shadowColor="#ffb354",t.shadowBlur=13,t.fillStyle="#fff9db",t.textBaseline="middle",t.textAlign="center",t.font="bold 103px Georgia,serif",t.fillText("K11",139,69,198),t.font="86px Georgia,serif",t.fillText("M U S E A",492,69,465),D(t,"#ffda98",246,25,2,80)}),Pe("stone",384,384,(t,n,s)=>{for(let r=0;r<8;r++)for(let a=-1;a<4;a++){let o=a*96+r%2*48,l=r*48;D(t,["#b2a098","#ac9a91","#b09c93","#ac9990"][i()*4|0],o,l,96,48),D(t,"#776672",o,l,96,.95),D(t,"#7c6d73",o,l,1,48),D(t,"#e0d1c3",o,l+1,96,.8)}an(t,16,i)}),Pe("atrium",384,384,(t,n,s)=>{D(t,zt(t,s,"#432938","#a16443","#45283a"),0,0,n,s);for(let r=0;r<n;r+=96)for(let a=0;a<s;a+=96)Rt(t,"#6e453c",r,a,r+96,a,r+48,a+48),Rt(t,"#bb895b",r+96,a,r+96,a+96,r+48,a+48),Rt(t,"#50313a",r,a+96,r+96,a+96,r+48,a+48),Mt(t,"#dfaa73",2,r,a,r+96,a+96),Ct(t,"#ffbb52a0",r+48,a+48,33),Je(t,"#fffccb",r+48,a+48,5)}),Pe("vine",512,256,(t,n,s)=>{for(let r=0;r<300;r++){let a=i()*n,o=20+i()**3*187,l=3+i()*6;for(let c=0;c<o;c+=6)a+=i()*5-2.5,Je(t,["#142f31","#233e31","#35523b","#58743e","#728343"][i()*5|0],a,c,l*i()+2)}}),Pe("curtain",512,256,(t,n,s)=>{D(t,zt(t,s,"#122132","#52607b","#b2807a","#614858","#313349"),0,0,n,s);for(let r=0;r<4;r++){let a=r*128;if(i()>.35){D(t,"#4f35396e",a+1,8,125,s-14);for(let o=0;o<8;o++)D(t,"#ffb07630",a+o*16,4,9,s-8);D(t,"#ffda96",a+6,22,114,5)}D(t,"#211d2f",a,0,6,s),D(t,"#f9b779",a+6,0,2,s),Rt(t,"#f6d7bb20",a+35,0,a+76,0,a+126,198,a+126,242)}for(let r of[0,210,251])D(t,"#221f30",0,r,512,5)}),Pe("boutique",512,256,(t,n,s)=>{D(t,zt(t,s,"#342031","#d1905b","#ffdb9c","#99674e"),0,0,n,s);for(let r=0;r<3;r++){let a=11+r*170;D(t,"#332333",a,19,148,203),D(t,"#59413e",a+5,28,138,193);for(let o=0;o<3;o++){let l=83+o*60;Ct(t,"#ffce87bf",a+73,l-24,86,.63);for(let c=0;c<3;c++){let h=a+20+c*40;t.strokeStyle="#653127",t.lineWidth=3,t.beginPath(),t.arc(h+13,l-17,8,Math.PI,gt),t.stroke(),D(t,["#292436","#b44726","#f3bd70","#694344"][i()*4|0],h,l-18,27,19),D(t,"#f6ce78",h+12,l-10,4,4)}D(t,"#fff1bd",a+6,l,136,3)}D(t,"#241d2c",a-9,0,6,256),Rt(t,"#fff7d921",a,0,a+70,0,a+150,180,a+150,232)}D(t,"#1a1821",0,227,512,29)}),Pe("towerGlass",384,384,(t,n,s)=>{D(t,zt(t,s,"#272433","#353548","#211d2c"),0,0,n,s);for(let r=0;r<s;r+=48)for(let a=0;a<n;a+=64){D(t,"#141522",a,r,64,32),D(t,i()<.4?"#cf8756":"#454154",a+3,r+5,57,25);for(let o=0;o<5;o++)D(t,"#1b15279a",a+5+o*11,r+5,2,25);D(t,"#d7ab79",a,r+33,64,2),D(t,"#9a7363",a,r+35,64,7)}}),Pe("office",384,384,(t,n,s)=>{D(t,"#b8a8a4",0,0,n,s);for(let r=0;r<s;r+=64){for(let a=0;a<n;a+=48)D(t,"#19212b",a+2,r+6,46,41),D(t,i()>.59?"#ffc68a":"#425169",a+4,r+9,40,33),D(t,"#363240a0",a+4,r+9,40,i()*24),D(t,"#142536",a+23,r+9,2,34);D(t,"#6c676a",0,r+49,n,8),D(t,"#eee0ca",0,r+57,n,3)}}),Pe("watsons",512,96,(t,n,s)=>{D(t,"#009ca4",0,0,n,s),nt(t,"white","watsons",146,44,68,248),nt(t,"#fff","\u5C48\u81E3\u6C0F",388,46,56,190),Rt(t,"#fc633e",0,s,0,64,40,s),D(t,"#70fff0",0,s-5,512,5)}),Pe("mcd",512,96,(t,n,s)=>{D(t,"#2e2020",0,0,n,s),D(t,"#cf1920",0,0,99,s),t.lineWidth=10,t.strokeStyle="#ffcf24",t.beginPath(),t.moveTo(15,78),t.bezierCurveTo(18,-8,48,-8,49,72),t.bezierCurveTo(52,-8,80,-8,83,78),t.stroke(),nt(t,"#fff8ee","McDonald's",303,46,61,375,"bold")}),Pe("rx",128,96,t=>{D(t,"#009ba5",0,0,128,96),D(t,"#fff",23,33,82,30),D(t,"#fff",49,8,30,80)}),e("entry","\u5165\u53E3   ENTRY","#1a2f2c","#fff",192,48),Pe("diner",512,192,t=>{D(t,zt(t,192,"#2a1e25","#e6ae6d","#894c30","#341f24"),0,0,512,192);for(let n=0;n<4;n++){let s=10+n*126;D(t,"#201724",s-5,10,124,80),D(t,n%2?"#f4ce77":"#b63122",s,15,114,70);for(let r of[0,1,2,3])D(t,"#fff2c3",s+6,25+r*9,34-i()*12,4);Je(t,"#eda445",s+78,49,28);for(let[r,a]of["#f5ae4a","#7e3c1e","#f7b72f","#79301a","#90a940","#f09b30"].entries())D(t,a,s+48,42+r*6,59,6);D(t,"#f8dda0",s,111,126,7),D(t,"#492e2c",s,118,126,21);for(let r=0;r<3;r++)D(t,"#291f29",s+40*r,121,27,22),D(t,"#31272b",s+6+40*r,143,5,32);D(t,"#271d25",s-10,0,6,192),Rt(t,"#fff7d91d",s,0,s+49,0,s+115,188,s+76,188)}D(t,"#191924",0,174,512,18)}),Pe("seven",384,80,(t,n,s)=>{D(t,"white",0,0,n,s);for(let[r,a]of["#ff811b","#118253","#d83926"].entries())D(t,a,0,6+23*r,n,19);D(t,"#fff9ed",103,0,178,80),nt(t,"#d93728","7",192,32,67),nt(t,"#007b61","ELEVEN",192,56,25)}),e("star","\u661F \u5149 \u884C   S T A R   H O U S E","#26373f","#ffd99b",512),e("coffee","STARBUCKS   \u661F\u5DF4\u514B","#034d42","#fff1db"),e("cafe","\u5927\u5BB6\u6A02   Caf\xE9 de Coral","#ec7722","#fff8db"),e("mtr","\u5C16\u6771\u7AD9    EAST TSIM SHA TSUI","#1c3752","#fff",512),e("exit","\u68B3\u58EB\u5DF4\u5229\u9053    SALISBURY RD","#292028","#ffe6ae",448),e("harbour","\u661F\u5149\u5927\u9053    AVENUE OF STARS","#292028","#ffe6ae",448),e("art","\u9999\u6E2F\u85DD\u8853\u9928    HKMoA","#453438","#fae2d1"),e("centre","\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3    HKCC","#5d3d38","#ffe8ba");for(let[t,n]of uu.entries())Pe("brand"+t,256,64,s=>{D(s,"#2b2028",0,0,256,64),s.textAlign="center",s.fillStyle="#fff7d9",s.font="36px Georgia,serif",s.fillText(n.split("").join(" "),128,44,239)});Pe("kmb",128,128,t=>{Je(t,"#e3dfca",64,64,63),Je(t,"#d32026",64,64,59),Je(t,"#fff7da",64,64,48),nt(t,"#cf1925","\u4E5D\u5DF4",64,43,34,83),nt(t,"#c21824","KMB",64,80,31,92)}),Pe("timetable",128,208,t=>{D(t,"#ffffe9",0,0,128,208),D(t,"#ce1918",0,0,128,22),nt(t,"white","BUS STOP",64,11,15);for(let n=0;n<5;n++){D(t,"#19406e",4,26+n*36,120,9);for(let s=0;s<4;s++)D(t,"#58616a",7,39+n*36+s*5,97*i()+12,2)}});for(let[t,[n,s]]of fu.entries())Pe("routeK"+t,256,64,r=>{D(r,"#151518",0,0,256,64),nt(r,"#ffbf4d",s,78,31,34,138),nt(r,"#ffba32",n,201,31,46,94)}),Pe("stop"+t,160,92,r=>{D(r,"#f5f1df",0,0,160,92),nt(r,"#17243c",n,80,26,45,151),D(r,"#ca2421",0,54,160,38),nt(r,"#fff",s,80,71,24,154)})}var gt=Math.PI*2,ft=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));function Jt(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Pi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{willReadFrequently:!0})}var Wn=2048,In=Pi(4096,Wn),Li={},Gn=2,oi=2,zr=0,$a=[];function Pe(...i){$a.push(i)}function du(i,e,t,n){if(Gn+e+2>In.canvas.width&&(Gn=2,oi+=zr+4,zr=0),oi+t+2>In.canvas.height)throw Error("Texture atlas full at "+i);let s=Pi(e,t);n(s,e,t),In.drawImage(s.canvas,Gn,oi);for(let r=1;r<=2;r++)In.drawImage(s.canvas,0,0,e,1,Gn,oi-r,e,1),In.drawImage(s.canvas,0,t-1,e,1,Gn,oi+t-1+r,e,1),In.drawImage(s.canvas,0,0,1,t,Gn-r,oi,1,t),In.drawImage(s.canvas,e-1,0,1,t,Gn+e-1+r,oi,1,t);Li[i]={x:Gn,y:oi,w:e,h:t},Gn+=e+4,zr=Math.max(t,zr)}function D(i,e,t,n,s,r){i.fillStyle=e,i.fillRect(t,n,s,r)}function Mt(i,e,t,...n){i.strokeStyle=e,i.lineWidth=t,i.beginPath();for(let s=0;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function Rt(i,e,...t){i.fillStyle=e,i.beginPath();for(let n=0;n<t.length;n+=2)i.lineTo(t[n],t[n+1]);i.closePath(),i.fill()}function Je(i,e,t,n,s){i.fillStyle=e,i.beginPath(),i.arc(t,n,s,0,gt),i.fill()}function Ct(i,e,t,n,s,r=1){i.save(),i.translate(t,n),i.scale(1,r);let a=i.createRadialGradient(0,0,0,0,0,s);a.addColorStop(0,e),a.addColorStop(1,e.slice(0,7)+"00"),D(i,a,-s,-s,2*s,2*s),i.restore()}function zt(i,e,...t){let n=i.createLinearGradient(0,0,0,e);return t.forEach((s,r)=>n.addColorStop(r/(t.length-1),s)),n}function nt(i,e,t,n,s,r,a=1e3,o="900"){i.font=o+" "+r+'px "Noto Sans CJK HK","PingFang HK","Microsoft JhengHei",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=e,i.fillText(t,n,s,a)}function an(i,e,t){let n=i.canvas.width,s=i.canvas.height,r=i.getImageData(0,0,n,s);for(let a=0;a<r.data.length;a+=4){let o=(t()-.5)*e;for(let l=0;l<3;l++)r.data[a+l]+=o}i.putImageData(r,0,0)}var ja=[["\u9F8D\u9CF3\u51B0\u5BA4","DRAGON CAF\xC9","#ff3732","#ffda73"],["\u6E2F\u7063\u9152\u5E97","HOTEL","#00e9e4","#aafff8"],["\u91D1\u57CE\u9152\u5BB6","KAM SHING","#ff317c","#fff19d"],["\u6DF1\u591C\u98DF\u5802","MIDNIGHT","#ff9636","#fffac1"],["\u661F\u5149\u6232\u9662","STAR CINEMA","#7561ff","#ffa1ed"],["\u6D77\u9BAE\u5927\u6392\u6A94","SEAFOOD","#13e18d","#e6ffbe"],["\u6C38\u6A02\u62BC","PAWN","#f72d30","#ffca39"],["\u96F2\u541E\u9EB5\u5BB6","NOODLES","#07befa","#f8fffe"]];function pu(){let i=Jt(222);Pe("walk",512,512,(e,t,n)=>{D(e,"#242334",0,0,t,n);for(let s=0;s<16;s++)for(let r=-1;r<8;r++){let a=r*64+s%2*32,o=s*32;D(e,["#545064","#534c5f","#4e4b5e","#434559","#4e4857","#5d5565"][i()*6|0],a+1,o+1,63,31),D(e,"#ceaba66a",a+1,o+1,62,1),D(e,"#17172970",a+1,o+31,63,1);for(let l=0;l<7;l++)D(e,"#15142650",a+i()*62,o+i()*32,1+i()*1.6,1)}for(let s=0;s<380;s++)Ct(e,s%2?"#16193518":"#eae1fe0e",i()*512,i()*512,4+i()*28);an(e,23,i)}),Pe("road",512,512,(e,t,n)=>{D(e,"#24273a",0,0,t,n);for(let s=0;s<230;s++)D(e,"#17172d17",i()*t,0,1+i()*16,n);for(let s=0;s<5;s++){let r=i()*t,a=i()*n;for(let o=0;o<25;o++){let l=r+i()*10-3,c=a+i()*5;Mt(e,"#0d101e96",1,r,a,l,c),r=l,a=c}}an(e,28,i);for(let s=0;s<4e3;s++)D(e,"#b1b7ce40",i()*t,i()*n,1+i()*1.2,1)});for(let e=0;e<2;e++)Pe("wall"+e,512,512,(t,n,s)=>{D(t,e?"#282438":"#353248",0,0,n,s);for(let r=0;r<6;r++){let a=r*86;D(t,"#111628",0,a,n,5),D(t,"#6e5661",0,a+5,n,2);for(let o=0;o<5;o++){let l=5+o*103;D(t,"#15172a",l,a+11,89,57),D(t,"#805961",l-1,a+66,92,3);for(let c=0;c<4;c++){let h=l+3+c*21,f=a+14,d=i();D(t,d<.34?["#ffc576","#e89465","#aadeda","#ffe0aa"][i()*4|0]:["#111528","#222840","#434053"][i()*3|0],h,f,19,48),D(t,"#291b3288",h,f,19,i()*33),D(t,"#151529",h,f+16,19,2),i()<.3&&D(t,"#fff8c34e",h+3,f+17,6,31)}if(i()<.5){D(t,"#101124",l+27,a+52,32,23),D(t,"#78717c",l+26,a+51,32,19),Je(t,"#25273b",l+37,a+61,8);for(let c=0;c<6;c++)D(t,"#282331",l+48,a+54+c*2,8,1)}D(t,"#10172b",l+93,a,4,86)}}an(t,10,i)});Pe("glass",512,256,(e,t,n)=>{D(e,zt(e,n,"#222139","#784155","#38273d","#191929"),0,0,t,n);for(let s=0;s<4;s++){let r=s*128;D(e,"#ffedde",r+8,15,104,5),Ct(e,"#ffb76680",r+60,39,110),D(e,"#ffac635a",r+10,51,110,150);for(let a=0;a<4;a++){for(let o=0;o<12;o++){let l=6+i()*15;D(e,["#fcdf8b","#ff6f49","#c26563","#389898","#6a3950"][i()*5|0],r+10+o*9,91+a*31-l,7,l)}D(e,"#381e32",r+7,91+a*31,114,6),D(e,"#ffae5b",r+7,92+a*31,114,2)}D(e,"#141524",r,0,7,n),D(e,"#22213a",r,209,128,47),Rt(e,"#dfecff14",r+42,0,r+72,0,r+6,192,r+6,116)}D(e,"#141524",0,0,t,8),D(e,"#111329",0,43,t,6),an(e,14,i)})}function mu(){ja.forEach(([i,e,t,n],s)=>{Pe("sign"+s,150,444,(r,a,o)=>{D(r,"#100e1e",0,0,a,o),Ct(r,t+"60",75,205,102,2.6),r.strokeStyle=t,r.lineWidth=6,r.shadowBlur=13,r.shadowColor=t,r.beginPath(),r.roundRect(6,6,a-12,o-12,s%2?32:7),r.stroke(),r.lineWidth=2,r.strokeStyle=n,r.stroke();let l=i.length;for(let c=0;c<l;c++){let h=16+(c+.5)*(o-84)/l;nt(r,t,i[c],75,h,Math.min(112,365/l),122),nt(r,n,i[c],75,h,Math.min(108,351/l),120)}Mt(r,t,3,16,375,134,375),nt(r,"#fffadc",e,75,400,26,118)}),Pe("shop"+s,448,100,(r,a,o)=>{D(r,"#171427",0,0,a,o),D(r,t+"48",2,2,a-4,o-4),r.shadowBlur=8,r.shadowColor=t;for(let l=0;l<2;l++)Mt(r,t,4,2,4+l*92,a-2,4+l*92);nt(r,n,i.split("").join(" "),224,37,53,399),nt(r,"#fff9e3",e.split("").join(" "),224,78,18,384)})}),Pe("clock",160,160,i=>{Je(i,"#39202c",80,80,79),Je(i,"#ffde99",80,80,73),Je(i,"#fffbbf",80,80,66),i.translate(80,80);for(let e=0;e<12;e++)i.rotate(Math.PI/6),D(i,"#251526",-3,50,6,16);Mt(i,"#251526",7,-34,-19,0,0,34,-39)}),Pe("route",256,54,i=>{D(i,"#100e18",0,0,256,54),nt(i,"#ffad28","\u5C16\u6C99\u5480\u78BC\u982D   6",128,26,37,237)}),Pe("taxi",128,48,i=>{D(i,"#fff9c9",0,0,128,48),nt(i,"#eb2226","TAXI",64,25,44,116)}),Pe("cab",180,92,i=>{nt(i,"#fffbeb","\u7684 \u58EB",90,26,42,156),nt(i,"#fffbeb","TAXI",90,70,35)}),Pe("street",320,112,i=>{D(i,"#f0f1e4",0,0,320,112),D(i,"#152637",4,4,312,104),nt(i,"#fff","Salisbury Road",160,30,32,300),nt(i,"#fff","\u68B3 \u58EB \u5DF4 \u5229 \u9053",160,81,37,296)})}function Cc(i={}){pu(),mu();let e=Jt(785);Pe("pier",444,96,t=>{D(t,"#124438",0,0,444,96),t.strokeStyle="#e0db94",t.lineWidth=4,t.strokeRect(3,3,438,90),nt(t,"#fffacd","\u5929 \u661F \u78BC \u982D",222,33,44,395),nt(t,"#f6f4d5","S T A R   F E R R Y   P I E R",222,71,21,400)}),Pe("brick",256,256,t=>{D(t,"#633746",0,0,256,256);for(let n=0;n<32;n++)for(let s=-16+n%2*8;s<256;s+=16)D(t,["#a65339","#bc6449","#9c4f41","#b65a3c"][Math.floor(4*e())],s+1,n*8+1,15,7);an(t,19,e)}),Pe("lit",256,256,t=>{for(let n=0;n<256;n++)for(let s=0;s<2;s++){let r=(1-Math.abs(n-128)/128)**2;t.globalAlpha=(.1+.65*e())*r;let a=128+(e()-.5)*30,o=t.createLinearGradient(0,0,256,0);for(let[l,c]of[[0,"#ffffff00"],[.32,"#ffffff44"],[a/256,"#fffffffa"],[.68,"#ffffff44"],[1,"#ffffff00"]])o.addColorStop(l,c);D(t,o,0,n,256,1)}}),Pe("halo",128,128,t=>{for(let[n,s]of[[64,"35"],[40,"45"],[24,"64"],[12,"bf"],[7,"ff"]])Ct(t,"#ffffff"+s,64,64,n)}),Pe("shade",64,64,t=>Ct(t,"#100b24fa",32,32,32)),Pe("dot",64,64,t=>Je(t,"#fff",32,32,31)),Pe("white",4,4,t=>D(t,"#fff",0,0,4,4)),Pe("tree",384,384,t=>{for(let n=0;n<72;n++){let s=gt*e(),r=Math.sqrt(e()),a=192+Math.cos(s)*130*r,o=183+Math.sin(s)*109*r;Mt(t,"#241929",7,192,384,188,280,a,o)}for(let n=0;n<130;n++){let s=gt*e(),r=Math.sqrt(e()),a=192+Math.cos(s)*137*r,o=173+Math.sin(s)*115*r,l=o<134?["#314654","#39595a","#637156","#38494c"]:["#132536","#182237","#22323c","#293b43"];for(let c=0;c<145;c++){let h=e()*gt,f=Math.sqrt(e())*46,d=a+Math.sin(h)*f,u=o+Math.cos(h)*f;t.fillStyle=l[e()*4|0],t.beginPath(),t.ellipse(d,u,3+e()*6,2+e()*3,h,0,gt),t.fill()}}}),Pe("sail",256,320,t=>{for(let n=0;n<8;n++){let s=29+n*35,r=38-Math.sin(n*.44)*29+n*4,a=85+Math.sin(n*.34)*101,o=38-Math.sin((n+1)*.44)*29+(n+1)*4,l=85+Math.sin((n+1)*.34)*101;Rt(t,n%2?"#ff4221":"#ec291b",r,s,r+a,s-21,o+l,s+15,o,s+35),Mt(t,"#421724",4,r,s,r+a,s-21),Mt(t,"#ff9a4c",2,r+6,s+4,r+a-5,s-16);for(let c=0;c<6;c++)Mt(t,"#aa1e25",1,r+a*c/6,s-21*c/6,o+l*c/6,s+35-21*c/6)}});for(let t=0;t<2;t++)Pe("man"+t,96,96,n=>{let s=t?"#34ff95":"#ff332d";Je(n,s,48,48,46),Je(n,"#081422",48,48,42),Je(n,s,50,21,8),Mt(n,s,13,49,31,46,54),Mt(n,s,8,...t?[25,71,45,50,65,75]:[41,74,44,52,52,52,55,74]),Mt(n,s,6,...t?[25,52,35,36,49,34,61,46,73,43]:[34,54,34,34,60,34,60,54])});Ac(),Ec(i),$a.sort((t,n)=>n[2]-t[2]).forEach(t=>du(...t)),$a.length=0}var Qa=[[-25,104],[-25,124],[-5,104],[-5,124],[12,104],[12,124]],kr=[[-14,-8],[18,-8],[-9,30],[9,30],[-9,62],[9,62]],cs=[["\u6D77\u6E2F\u57CE","\u6D77\u904B\u5927\u5EC8 \xB7 \u6B63\u9580\u5927\u6A13\u68AF",28,-554+17.6,0,.26],["\u6D77\u6E2F\u57CE\u4E2D\u5EAD","\u6D77\u904B\u5927\u5EC8 \xB7 \u8CFC\u7269\u9577\u5ECA",28,-577,.018,.105],["\u6D77\u904B\u89C0\u666F\u53F0","\u5929\u53F0\u82B1\u5712 \xB7 \u7DAD\u6E2F\u5168\u666F",28-36.65,-554-112.8,-1.26,-.036,!0]];function hs(i,e,t){let n=-554-e;return n>=91&&n<=134&&i>=-20&&i<=49&&(i>=10||t===!0)}function Vr(i,e,t){let n=-554-e;return n<0||n>134?0:n>=91?hs(i,e,t)?8.64:0:i<10||i>64?0:n<9.6?Rc(n,24):n>=79?3.84+Rc(n-79,30):3.84}function Rc(i,e){let t=Math.min(e,i/.4),n=Math.floor(t),s=Math.min(1,(t-n)*1.35);return(n+s*s*(3-2*s))*.16}function Ic(i,e,t=!1){let n=i-28,s=-554-e,r=Math.abs(n);if(t)return s<91?!(s>79&&r<7.55):s>134-.45||n<-47.55||n>20.55||s<91+.45&&r>=7.55?!0:Qa.some(([a,o])=>Math.abs(n-a)<1.57&&Math.abs(s-o)<.98);if(s<-12||s>134+.34)return!1;if(kr.some(([a,o])=>(n-a)**2+(s-o)**2<1.32))return!0;if(s<-.33||i<9.67||i>64.33)return!1;if(s>=91)return n<21.35;if(s<15){if(n<=-11.6||n>=15.62||s<9.6+.3&&(Math.abs(r-6)<.34||Math.abs(n-12)<.36||Math.abs(n-14)<.34)||s>=9.6&&n>=11.6&&s>13||(r-10.2)**2+(s-10.85)**2<1.12)return!0}else if(r>=10.58)return!0;return Math.abs(s-15)<.38&&r>3.32&&(r<5.04||r>8.3)||s>79-.34&&r>=7.55}function Pc(i,e,t){let n=-554-e;return t?"\u6D77\u904B\u89C0\u666F\u53F0":n<-26||n>=91||i<10||i>64?"":n<0?"\u6D77\u904B\u5927\u5EC8 \xB7 \u524D\u5730":n<15?"\u6D77\u6E2F\u57CE \xB7 \u5927\u6A13\u68AF":n<79?"\u6D77\u6E2F\u57CE \xB7 \u6D77\u904B\u5927\u5EC8":"\u6D77\u904B\u89C0\u666F\u53F0 \xB7 \u5929\u53F0\u68AF\u7D1A"}function Lc(i,e){let t=i-28,n=-554-e;return n<0||n>9.6?0:Math.abs(t-13)<.69?-.63:Math.abs(t-15)<.69?.63:0}var Vt=16113606,Ft=13014368,St=16772541,dt=2631479,Hr=1513513,xn=[-1,1],fs=11523563;function us(i){let e=(o,l,c,h,f,...d)=>i.front(28+o,l,-554-c,h,f,...d),t=(o,l,c,h,f,...d)=>i.side(28+o,l,-554-c,h,f,...d),n=(o,l,c,h,f,...d)=>i.floor(28+o,l,-554-c,h,f,...d),s=(o,l,c,h,f,d,...u)=>i.box(28+o,l,-554-c,h,f,d,...u);function r(o,l,c,h,f,d="inox",u=16777215,g=16){for(let x=0;x<g;x++){let m=(x+.5)*gt/g,p=Math.cos(m),w=Math.sin(m),v=2*h*Math.sin(Math.PI/g),y=h*Math.cos(Math.PI/g);i.q(28+o+y*p,l,-554-c+y*w,-w*v,0,p*v,0,-f,0,d,u)}}function a(o,l,c){n(o,c+.025,l,2.7,2.7,"shade",16777215,.83),r(o,c+.41,l,.68,.82,"white",7299419,12),r(o,c+.77,l,.69,.1,"railLight",Vt,12);for(let h=0;h<4;h++){let f=gt*h/8;i.q(28+o,c+1.49,-554-l,1.94*Math.cos(f),0,1.94*Math.sin(f),0,-1.89,0,"tree",12582827)}n(o,c+.015,l,2.57,2.57,"lit",16764016,.65)}return{face:e,side:t,slab:n,box:s,tube:r,pot:a}}function Oc(i,e,t,n,s,r){let{slab:a,face:o,side:l,box:c}=us(i),h=n*.4,f=n*.16,d=r?[-12,-6,6,12,14,16]:[-8,8];for(let u=0;u<n;u++){let g=t+u*.4,x=e+(u+1)*.16;for(let m=-s/2;m<s/2;m+=4)a(m+2,x,g+.2,4.003,.401,"marble",r?13483441:11974592),o(m+2,x-.08,g,4.003,.16,"riser",r?16178121:14019839);a(0,x+.002,g+.045,s,.027,"white",7756869),r&&(a(14,x+.004,g+.2,4,.401,"white",4078920),o(14,x-.08,g-.006,4,.16,"white",2368563),a(14,x+.007,g+.024,4,.046,"white",15452276))}for(let u of d){let g=28+u,x=-554-t-h/2,m=r&&u>=12;for(let[p,w,v]of[[.98,.083,m?Hr:St],[.17,.075,dt],[.89,.04,Ft]])i.q(g,e+p+f/2,x,0,f,-h,0,-w,0,"railLight",v),i.q(g,e+p+f/2+w/2,x,0,f,-h,w,0,0,"white",v);i.q(g,e+.53+f/2,x,0,f,-h,0,-.74,0,"glazing",fs,.55);for(let p=0;p<=n;p+=3)c(u,e+.53+p*.16,t+p*.4,.065,.99,.068,Ft,dt,Vt)}if(r){for(let u of[13,15])c(u,.15,-.22,1.94,.3,.42,dt),o(u,.21,-.436,1.76,.062,"white",u===13?6815639:16742233);l(-12,1.92,4.8,9.6,3.84,"white",dt)}}function Uc(i){let{face:e,side:t,slab:n,box:s,tube:r,pot:a}=us(i);for(let o=-3;o<0;o++)for(let l=-2;l<3;l++)n(4+l*8,.024,o*8+4,8.005,8.005,"marble",8155774);for(let o of[-12,-6,6,12,16]){n(o,.033,-12,.13,24,"white",13016697);for(let l=-1;l>-24;l-=4)n(o,.038,l,.24,.36,"white",St),n(o,.042,l,1.72,2.3,"halo",16760429,.51)}for(let[o,l]of kr)l<0&&a(o,l,0);for(let o of[-11,-5,5,11]){n(o,.038,-2.2,6.89,8.1,"halo",16757333,.46);for(let l=1;l<24;l+=3){let c=.16*l-.055,h=.4*(l-1)-.06;e(o,c,h,.72,.44,"halo",16763261,.65)}}Oc(i,0,0,24,24,!0),n(2,3.84,(9.6+15)/2,28,15-9.6+.02,"marble");for(let o of xn){let l=o*10.2;r(l,6.66,10.85,.68,5.77);for(let c of[4,4.24,9.1,9.29])r(l,c,10.85,.73,.097,"railLight",Vt);n(l,3.84+.011,10.85,3.52,3.52,"shade",16777215,.72),e(l,7.14,10.1,.19,3.35,"white",16768165,.28)}for(let o=-2;o<=2;o++)n(o*6,9.67,9.7,6.005,10.72,"coffer"),n(o*6,9.64,9.7,.052,10.74,"white",St);s(0,10.94,9.73,30,2.5,10.72,dt,6447209,Hr),e(0,10.98,4.352,20.8,2.31,"hc");for(let o of[9.7,12.17])e(0,o,4.34,30,.107,"railLight",St);for(let o=-7;o<=7;o++)Math.abs(o)>=6&&e(2*o,10.93,4.334,.063,2.33,"white",12625800);for(let o of xn){e(10*o,16.51,10.01,10.15,8.64,"curtain",13098239);for(let l=0;l<7;l++)s(o*(6.43+l*1.36),16.45,9.89,.127,8.46,.3,Vt,dt);for(let l of[12.27,16.33,20.46])e(o*10,l,9.7,10.33,.112,"white",St);t(14.93*o,16.52,15.08,10.13,8.62,"curtain")}s(0,15.7,8.02,16.8,7.24,3.85,Hr,dt),e(0,15.7,6.074,16.36,6.82,"campaign");for(let o of[12.21,19.17])e(0,o,6.062,16.65,.052,"white",Ft);for(let[o,l,c]of[[-15,6,"hcOT"],[26,20,"hcLC"]]){s(o,9.28,7.48,l,18.56,15,dt,5722201,Vt);for(let d=0;d<Math.ceil(l/9);d++){let u=Math.ceil(l/9),g=o-l/2+(d+.5)*l/u;e(g,2.55,-.05,l/u,5.11,"salon"+(d?0:2)),e(g,12.93,-.06,l/u,11.26,"curtain",11184842)}e(o,6.14,-.07,l,2.21,"white",2236714),e(o,6.14,-.09,Math.min(l*.97,13),Math.min(1.67,l/7.78),c);let h=o<0?-11.99:15.99,f=o<0?1:-1;for(let d=0;d<3;d++){let u=3.08+d*6.2;t(h,u,7.47,15,6.2,d===0?"salon1":"curtain",d===0?12296086:11247786);for(let g=0;g<=6;g++)t(h+f*.04,u,g*2.49,.11,6.2,"inox",14336419),t(h+f*.051,u,g*2.49,.026,6.18,"white",St);t(h+f*.06,u+2.97,7.5,15,.23,"railLight",Ft)}t(h+f*.08,5.83,6.3,12.43,.82,"white",dt),t(h+f*.09,5.84,6.3,f*6.56,.82,"hcOT");for(let d=o-l/2;d<=o+l/2+.01;d+=2)s(d,12.92,-.16,.108,11.48,.19,Ft,dt),s(d,2.56,-.16,.069,5.12,.12,Ft,dt),e(d,12.9,-.267,.04,11.22,"white",St);for(let d of[5.14,7.21,18.49])e(o,d,-.29,l,.068,"white",St);n(o,.047,-2,l,6,"lit",16756060,.73)}e(-14.97,6.75,14.92,6,5.83,"curtain"),e(14.8,6.75,14.92,7.6,5.83,"curtain");for(let o of xn){e(o*4.18,3.84+1.97,15,.97,3.94,"glazing",fs,.69),e(o*9.98,3.84+1.97,15,2.71,3.94,"glazing",fs,.69);for(let l of[3.68,4.69,8.64,10.95])s(o*l,3.84+1.96,15,.14,3.92,.19,Ft,dt);n(o*6.66,3.84+.02,15,3.88,1.66,"white",4341063)}n(0,3.84+.02,15,7.33,1.66,"white",4341063),e(0,3.84+4.78,15,22,1.93,"curtain"),e(0,3.84+4.69,15-.08,8.82,1.16,"hcOT"),s(0,3.84+3.89,15,22,.14,.42,Ft,dt);for(let o of[-9,0,9])n(o,3.84+.01,12.1,6,5.45,"lit",St,.52)}function gu(i){let{face:e,side:t,slab:n,box:s}=us(i);for(let r of xn){let a=r<0?-18:36;for(let o=0;o<8;o++){let l=5+o*10;t(a-.035*r,4,l,10.02,8,"curtain",11713992),t(a,12.8,l,10.02,9.65,"curtain",11322849),s(a+.2*r,8.66,l-4.85,.44,17.32,.31,dt,10918021),t(a+.44*r,8.78,l-4.85,.07,16.9,"white",16767665),t(a+.46*r,5.4,l,10,.82,"white",2237233),o%3===2&&t(a+.48*r,5.4,l,r*6.62,.79,"hcOT")}for(let o of[5.01,8.03,13.11,17.51])s(a+r*.32,o,40,.98,.26,80,dt,7826791),t(a+r*.82,o-.03,40,80,.053,"white",St);{let o=r<0?-14.5:23.5;e(o,9.38,80,r<0?-7:-25,18.76,"curtain"),r>0&&e(28,7.25,80,-16,14.5,"curtain")}}for(let[r,a,o,l]of[[23,21,19,54],[12,47,24,32],[-7,33,18,25]]){let c=Math.ceil(l/12);for(let h=0;h<c;h++){let f=17+(h+.5)*12;for(let d of xn)e(r,f,a+d*8,o,12.01,"office",12104379),t(r+d*o/2,f,a,16,12.01,"towerGlass",12432573)}s(r,17+12*c,a,o+.6,.38,16.6,Ft,dt);for(let h=-2;h<=2;h++)e(r+h*o*.245,17+6*c,a-8.04,.11,c*12,"white",13544832)}n(9,17.66,47.5,54,65,"white",dt);for(let r of xn){let a=r<0?-13:22;e(a,8.67,79,r<0?10:28,17.34,"curtain"),s(r*9.47,6.24,85,2.92,4.8,12,dt,6181462,Vt),t(r*8,6.22,85,12,4.8,"white",6576215),t(r*8,8.57,85,12,.062,"white",St)}}function xu(i,e,t=!1){let{slab:n,face:s,tube:r}=us(i),a=t?1.43:2.47;r(0,14.9,e,a,.24,"railLight",Ft,28),n(0,14.83,e,a*2,a*2,"dot",St);for(let o=0;o<46;o++){let l=o*gt/23,c=o<23?a:a*.63,h=Math.cos(l)*c,f=e+Math.sin(l)*c,d=11.46+Math.sin(l*2+.4)*.96-(o<23?0:1.4)+(t?1.12:0);s(h,(d+14.9)/2,f,.018,14.9-d,"white",Ft);for(let u=0;u<3;u++){let g=d+.34*u;i.q(28+h,g,-554-f,.123,.11,0,.075,-.32,0,"railLight",u===0?St:Vt),u||s(h,g,f,1.31,1.36,"halo",16758622,.71)}}n(0,3.84+.021,e,9,10,"lit",16766593,.46)}function Nc(i){let{slab:e,side:t,box:n,face:s,pot:r,tube:a}=us(i);for(let o=0;o<8;o++){let l=19+o*8;for(let c of[-8,0,8])e(c,3.84,l,8.006,8.006,"marble"),e(c,15.41,l,8.01,8.01,"coffer");for(let c of xn){let h=(o+(c>0?2:0))%3,f=c*11;t(c*11.63,3.84+1.78,l,-c*8,3.57,"salon"+h);for(let g of xn)s(f+c*.33,3.84+1.77,l+3.98*g,.77,3.58,"white",6509398),t(f,3.84+1.82,l+g*1.9,.039,3.64,"white",8480583),t(f-.024*c,3.84+1.83,l+g*1.99,3.97,3.63,"glazing",13884671,.21);t(f,3.84+.09,l,8,.18,"railLight",Ft);let d=(o+(c<0?3:0))%6;t(f,3.84+4.1,l,8,1.04,"white",2826280),t(f-.032*c,3.84+4.1,l,-c*4.16,1.04,"brand"+d),n(f,3.84+4.84,l-3.97,.49,9.68,.21,9335893,Vt),t(f-.258*c,3.84+4.55,l-3.97,.065,8.83,"white",St),t(f,3.84+8.02,l,-c*8,6.71,"salon"+(h+2)%3,12630730);let u=7.42+.42*Math.cos(o*1.18);n(c*(11+u)/2,3.84+4.92,l,11-u,.66,8,11178622,Vt),e(c*(11+u)/2,3.84+4.58,l,11-u,8,"coffer");for(let g of[4.62,5.17,6.31])t(c*(u-.01),3.84+g,l,8.02,.066,"white",g===6.31?Ft:St);t(c*u,3.84+5.76,l,8,1.07,"glazing",12445692,.62);for(let g=-2;g<2;g++)t(c*(u-.02),3.84+5.76,l+2*g,.049,1.08,"white",Ft);e(c*8.3,3.84+.013,l,5.6,7.93,"lit",16770746,.59);for(let g of[4.8,5.06,10.1])e(c*g,3.84+.007,l,g===4.8?.133:.045,8.002,"white",8938809);e(c*5.8,15.36,l,1.3,8,"white",4403258);for(let g of[-1,1])e(c*5.8+.62*g,15.32,l,.089,8.01,"white",St)}}for(let[o,l]of kr)l>0&&r(o,l,3.84);for(let o of[31,47,63])xu(i,o,o!==47);for(let o of[21,71]){for(let l of[-3.37,3.37])n(l,11.8,o,.033,7.3,.033,Ft);s(0,8.26,o-.07,7.6,.98,"hcDeck"),s(0,8.26,o+.07,-7.6,.98,"hcExit")}s(0,12.56,15+.04,-22,5.74,"curtain"),s(0,9.57,15+.08,-22,3.68,"white",8413775),s(0,8.58,15+.13,-8.56,1.09,"hcExit"),s(0,13.59,79,22,3.69,"white",12428682),s(0,12.62,79-.05,11.2,1.44,"hcSea");for(let o of xn)s(9.51*o,7.81,79-.1,3.1,7.97,"curtain"),a(o*8.45,7.88,79-.53,.35,8.1)}function Fc(i){let{slab:e,face:t,side:n,box:s}=us(i);Oc(i,3.84,79,30,16,!1);let r=225*.5,a=43;s(-13.5,8.64-.47,r,69,.93,a,11970722,9930116,Vt);for(let o=0;o<9;o++)for(let l=0;l<5;l++)e(-48+(o+.5)*69/9,8.64,91+(l+.5)*a/5,69/9+.004,a/5+.004,"marble",12168885);for(let o=0;o<3;o++){let l=-13.5+2*o,c=69-4*o,h=8.64-.71-o*3.49;n(l-c/2-.015,h,r,a-2*o,.132,"white",St),o!==0&&(o===1?s(l,h-.27,r,c,.58,a-2*o,13942691,11444640,Vt):s(-40,h-.27,r,8,.58,a-2*o,13942691,11444640,Vt),n(l-c/2+2,h+1.46,r,a-2*o-3,2.94,"curtain"))}for(let o of xn){let l=r+o*a/2,c=o<0?0:-13.5;for(let[f,d]of o<0?[[-28,40],[14.5,13]]:[[c,69]]){for(let u=0,g=Math.ceil(d/2.6);u<g;u++){let x=f-d/2+(u+.5)*d/g;t(x,8.64+.55,l,d/g-.015,1.1,"glazing",fs,.45),s(x-d/g*.5,8.64+.55,l,.045,1.1,.061,dt,Ft)}for(let u of[.07,1.12])s(f,8.64+u,l,d,.056,.081,Ft,dt,Vt)}let h=-13.5+o*34.5;for(let f=0;f<18;f++)n(h,8.64+.55,91+(f+.5)*a/18,a/18-.016,1.1,"glazing",fs,.44),s(h,8.64+.55,91+f*a/18,.056,1.11,.05,dt,dt,Vt);for(let f of[.08,1.12])s(h,8.64+f,r,.074,.065,a,Ft,dt,Vt);for(let f=0;f<5;f++){let d=r+o*10.5;e(-23+8*f,8.64+.012,d,8,8,"turf");for(let u of[-1,1])e(-23+8*f,8.64+.016,d+4*u,8,.07,"white",St)}}for(let[o,l]of Qa){s(o,8.64+.235,l,2.52,.47,1.29,5783353,5784897,11895126);for(let c=-2;c<=2;c++)e(o,8.64+.473,l+.24*c,2.51,.02,"white",dt);t(o,8.64+.31,l-.651,2.49,.057,"white",St),e(o,8.64+.025,l-.58,4,2.86,"lit",16759906,.63)}for(let o=0;o<10;o++){let l=-46+o*7;e(l,8.64+.026,134-1.6,.16,.32,"white",St),e(l,8.64+.028,134-1.6,2.8,3.86,"lit",16763269,.65)}for(let o=0;o<5;o++){let l=91+(o+.5)*a/5;n(-18,2.44,l,a/5+.01,4.9,"curtain"),e(-23,3.85,l,10,a/5+.01,"coffer"),e(-23,.025,l,7,a/5,"lit",St,.41)}s(1.5,2.17,r,39,4.34,a,6905962,2433328,Vt);for(let o=-15;o<=18;o+=6)t(o,2.18,134+.02,-6,4.36,"curtain");for(let o of xn){n(o*7.98,9.44,85,12.02,1.52,"glazing",fs,.58),n(o*7.96,10.22,85,12,.088,"railLight",St);for(let l=0;l<5;l++)n(o*7.95,9.42,79+3*l,.053,1.56,"white",Ft)}t(0,12.63,79+.04,-10.13,1.31,"hcExit");for(let o of xn)s(o*8.73,8.64+2.45,91-1.4,1.46,4.9,2.8,dt,8545367),t(o*8.72,8.64+2.45,91+.04,.073,4.74,"white",St);s(0,8.64+4.76,91-3.98,18.93,1.62,8,Hr,dt),t(0,8.64+4.76,91+.05,-12.47,1.4,"hc"),e(0,8.64+3.94,91-3.98,18.95,8,"coffer")}function Bc(i){let e=[[Uc,-135,99],[gu,-100,205],[Nc,-28,136],[Fc,-25,226]],t=new Map;return(n,s)=>{let r=-554-s,a=[];for(let[o,l,c]of e){if(r<l||r>c||(o===Nc||o===Fc&&r<37||o===Uc&&r>51)&&n<8){t.delete(o);continue}if(!t.has(o)){let h=new i;o(h),t.set(o,h)}a.push(t.get(o))}return a}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var sh=0,Rl=1,rh=2;var Il=1,oh=2,Nn=3,$n=0,$t=1,sn=2,ti=0,ki=1,Pl=2,Ll=3,Dl=4,ah=5,gi=100,lh=101,ch=102,hh=103,fh=104,uh=200,dh=201,ph=202,mh=203,co=204,ho=205,gh=206,xh=207,_h=208,vh=209,yh=210,Mh=211,Sh=212,bh=213,wh=214,No=0,Fo=1,Oo=2,Vi=3,Bo=4,zo=5,ko=6,Vo=7,Ul=0,Th=1,Eh=2,ni=0,Ah=1,Ch=2,Rh=3,Ih=4,Ph=5,Lh=6,Dh=7;var Nl=300,Zi=301,Ji=302,Ho=303,Go=304,mr=306,Hi=1e3,mi=1001,fo=1002,nn=1003,Uh=1004;var gr=1005;var un=1006,Wo=1007;var Mi=1008;var Fn=1009,Fl=1010,Ol=1011,Ls=1012,Xo=1013,Si=1014,En=1015,Ds=1016,qo=1017,Yo=1018,Us=1020,Bl=35902,zl=35899,kl=1021,Vl=1022,Mn=1023,As=1026,Ns=1027,Zo=1028,Jo=1029,Hl=1030,Ko=1031;var $o=1033,xr=33776,_r=33777,vr=33778,yr=33779,jo=35840,Qo=35841,ea=35842,ta=35843,na=36196,ia=37492,sa=37496,ra=37808,oa=37809,aa=37810,la=37811,ca=37812,ha=37813,fa=37814,ua=37815,da=37816,pa=37817,ma=37818,ga=37819,xa=37820,_a=37821,va=36492,ya=36494,Ma=36495,Sa=36283,ba=36284,wa=36285,Ta=36286;var Qs=2300,uo=2301,lo=2302,bl=2400,wl=2401,Tl=2402;var Nh=3200,Fh=3201;var Oh=0,Bh=1,ii="",hn="srgb",Gi="srgb-linear",er="linear",lt="srgb";var Bi=7680;var El=519,zh=512,kh=513,Vh=514,Gl=515,Hh=516,Gh=517,Wh=518,Xh=519,Al=35044,Fs=35048;var Wl="300 es",Tn=2e3,tr=2001;var jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,po=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function tl(i,e,t){return(1-t)*i+t*e}function qs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==d||c!==u||h!==g){let m=1-o,p=l*d+c*u+h*g+f*x,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),I=Math.atan2(T,p*w);m=Math.sin(m*I)/T,o=Math.sin(o*I)/T}let y=o*w;if(l=l*m+d*y,c=c*m+u*y,h=h*m+g*y,f=f*m+x*y,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-o*u,e[t+2]=c*g+h*u+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new G,zc=new Qn,We=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],w=s[1],v=s[4],y=s[7],T=s[2],I=s[5],R=s[8];return r[0]=a*x+o*w+l*T,r[3]=a*m+o*v+l*I,r[6]=a*p+o*y+l*R,r[1]=c*x+h*w+f*T,r[4]=c*m+h*v+f*I,r[7]=c*p+h*y+f*R,r[2]=d*x+u*w+g*T,r[5]=d*m+u*v+g*I,r[8]=d*p+u*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(il.makeScale(e,t)),this}rotate(e){return this.premultiply(il.makeRotation(-e)),this}translate(e,t){return this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},il=new We;function Xl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qh(){let i=nr("canvas");return i.style.display="block",i}var kc={};function Cs(i){i in kc||(kc[i]=!0,console.warn(i))}function Yh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:er,toXYZ:Vc,fromXYZ:Hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Vc,fromXYZ:Hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var et=vu();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ds===void 0&&(ds=nr("canvas")),ds.width=e.width,ds.height=e.height;let s=ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yu=0,Rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sl(s[a].image)):r.push(sl(s[a]))}else r=sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mu=0,rl=new G,Kt=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=un,a=Mi,o=Mn,l=Fn,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Mr(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Nl;Kt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(u+1)/2,T=(p+1)/2,I=(h+d)/4,R=(f+x)/4,U=(g+m)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=I/n,r=R/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=U/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=U/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Wr.subVectors(this.max,Ys),ps.subVectors(e.a,Ys),ms.subVectors(e.b,Ys),gs.subVectors(e.c,Ys),li.subVectors(ms,ps),ci.subVectors(gs,ms),Ui.subVectors(ps,gs);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ui.z,Ui.y,li.z,0,-li.x,ci.z,0,-ci.x,Ui.z,0,-Ui.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ui.y,Ui.x,0];return!ol(t,ps,ms,gs,Wr)||(t=[1,0,0,0,1,0,0,0,1],!ol(t,ps,ms,gs,Wr))?!1:(Xr.crossVectors(li,ci),t=[Xr.x,Xr.y,Xr.z],ol(t,ps,ms,gs,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new G,new G,new G,new G,new G,new G,new G,new G],Sn=new G,Gr=new Ln,ps=new G,ms=new G,gs=new G,li=new G,ci=new G,Ui=new G,Ys=new G,Wr=new G,Xr=new G,Ni=new G;function ol(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);let o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=e.dot(Ni),c=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Su=new Ln,Zs=new G,al=new G,xi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Su.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(al)),this.expandByPoint(Zs.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qn=new G,ll=new G,qr=new G,hi=new G,cl=new G,Yr=new G,hl=new G,_o=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ll.copy(e).add(t).multiplyScalar(.5),qr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qr),o=hi.dot(this.direction),l=-hi.dot(qr),c=hi.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ll).addScaledVector(qr,d),u}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){cl.subVectors(t,e),Yr.subVectors(n,e),hl.crossVectors(cl,Yr);let a=this.direction.dot(hl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);let l=o*this.direction.dot(Yr.crossVectors(hi,Yr));if(l<0)return null;let c=o*this.direction.dot(cl.cross(hi));if(c<0||l+c>a)return null;let h=-o*hi.dot(hl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,x=c*f;t[0]=d+x*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,x=c*f;t[0]=d-x*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,g=o*h,x=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bu,e,wu)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),fi.crossVectors(n,ln),fi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),fi.crossVectors(n,ln)),fi.normalize(),Zr.crossVectors(ln,fi),s[0]=fi.x,s[4]=Zr.x,s[8]=ln.x,s[1]=fi.y,s[5]=Zr.y,s[9]=ln.y,s[2]=fi.z,s[6]=Zr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],v=n[7],y=n[11],T=n[15],I=s[0],R=s[4],U=s[8],b=s[12],M=s[1],A=s[5],L=s[9],B=s[13],k=s[2],Y=s[6],q=s[10],j=s[14],F=s[3],ie=s[7],ee=s[11],_e=s[15];return r[0]=a*I+o*M+l*k+c*F,r[4]=a*R+o*A+l*Y+c*ie,r[8]=a*U+o*L+l*q+c*ee,r[12]=a*b+o*B+l*j+c*_e,r[1]=h*I+f*M+d*k+u*F,r[5]=h*R+f*A+d*Y+u*ie,r[9]=h*U+f*L+d*q+u*ee,r[13]=h*b+f*B+d*j+u*_e,r[2]=g*I+x*M+m*k+p*F,r[6]=g*R+x*A+m*Y+p*ie,r[10]=g*U+x*L+m*q+p*ee,r[14]=g*b+x*B+m*j+p*_e,r[3]=w*I+v*M+y*k+T*F,r[7]=w*R+v*A+y*Y+T*ie,r[11]=w*U+v*L+y*q+T*ee,r[15]=w*b+v*B+y*j+T*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*f-s*c*f-r*o*d+n*c*d+s*o*u-n*l*u)+x*(+t*l*u-t*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+m*(+t*c*f-t*o*u-r*a*f+n*a*u+r*o*h-n*c*h)+p*(-s*o*h-t*l*f+t*o*d+s*a*f-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],w=f*m*c-x*d*c+x*l*u-o*m*u-f*l*p+o*d*p,v=g*d*c-h*m*c-g*l*u+a*m*u+h*l*p-a*d*p,y=h*x*c-g*f*c+g*o*u-a*x*u-h*o*p+a*f*p,T=g*f*l-h*x*l-g*o*d+a*x*d+h*o*m-a*f*m,I=t*w+n*v+s*y+r*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return e[0]=w*R,e[1]=(x*d*r-f*m*r-x*s*u+n*m*u+f*s*p-n*d*p)*R,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*R,e[3]=(f*l*r-o*d*r-f*s*c+n*d*c+o*s*u-n*l*u)*R,e[4]=v*R,e[5]=(h*m*r-g*d*r+g*s*u-t*m*u-h*s*p+t*d*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*u+t*l*u)*R,e[8]=y*R,e[9]=(g*f*r-h*x*r-g*n*u+t*x*u+h*n*p-t*f*p)*R,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*p+t*o*p)*R,e[11]=(h*o*r-a*f*r-h*n*c+t*f*c+a*n*u-t*o*u)*R,e[12]=T*R,e[13]=(h*x*s-g*f*s+g*n*d-t*x*d-h*n*m+t*f*m)*R,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*R,e[15]=(a*f*s-h*o*s+h*n*l-t*f*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,x=a*h,m=a*f,p=o*f,w=l*c,v=l*h,y=l*f,T=n.x,I=n.y,R=n.z;return s[0]=(1-(x+p))*T,s[1]=(u+y)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(u-y)*I,s[5]=(1-(d+p))*I,s[6]=(m+w)*I,s[7]=0,s[8]=(g+v)*R,s[9]=(m-w)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let c=1/r,h=1/a,f=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,t.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Tn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===tr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Tn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===tr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new G,bn=new ut,bu=new G(0,0,0),wu=new G(1,1,1),fi=new G,Zr=new G,ln=new G,Gc=new ut,Wc=new Qn,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tu=0,Xc=new G,_s=new Qn,Yn=new ut,Jr=new G,Js=new G,Eu=new G,Au=new Qn,qc=new G(1,0,0),Yc=new G(0,1,0),Zc=new G(0,0,1),Jc={type:"added"},Cu={type:"removed"},vs={type:"childadded",child:null},fl={type:"childremoved",child:null},yn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Dn,n=new Qn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new We}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Js,Jr,this.up):Yn.lookAt(Jr,Js,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(Yn),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jc),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cu),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jc),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,Eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new G(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new G,Zn=new G,ul=new G,Jn=new G,ys=new G,Ms=new G,Kc=new G,dl=new G,pl=new G,ml=new G,gl=new pt,xl=new pt,_l=new pt,pi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wn.subVectors(s,t),Zn.subVectors(n,t),ul.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(Zn),l=wn.dot(ul),c=Zn.dot(Zn),h=Zn.dot(ul),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return gl.setScalar(0),xl.setScalar(0),_l.setScalar(0),gl.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gl,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),Zn.subVectors(e,t),wn.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,n),Ms.subVectors(r,n),dl.subVectors(e,n);let l=ys.dot(dl),c=Ms.dot(dl);if(l<=0&&c<=0)return t.copy(n);pl.subVectors(e,s);let h=ys.dot(pl),f=Ms.dot(pl);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ys,a);ml.subVectors(e,r);let u=ys.dot(ml),g=Ms.dot(ml);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ms,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Kc.subVectors(r,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(Kc,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(ys,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=_u(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vl(a,r,e+1/3),this.g=vl(a,r,e),this.b=vl(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return et.workingToColorSpace(Gt.copy(this),e),Math.round(Ke(Gt.r*255,0,255))*65536+Math.round(Ke(Gt.g*255,0,255))*256+Math.round(Ke(Gt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=hn){et.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Kr);let n=tl(ui.h,Kr.h,t),s=tl(ui.s,Kr.s,t),r=tl(ui.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new rt;rt.NAMES=Zh;var Ru=0,Wi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=ki,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rr=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new G,$r=new it,Iu=0,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qs(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qs(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qs(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Al&&(e.usage=this.usage),e}};var or=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var fn=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pu=0,_n=new ut,yl=new yn,Ss=new G,cn=new Ln,Ks=new Ln,kt=new G,Un=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xl(e)?ar:or)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(cn.min,Ks.min),cn.expandByPoint(kt),kt.addVectors(cn.max,Ks.max),cn.expandByPoint(kt)):(cn.expandByPoint(Ks.min),cn.expandByPoint(Ks.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kt.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(e,c),kt.add(Ss)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new G,l[U]=new G;let c=new G,h=new G,f=new G,d=new it,u=new it,g=new it,x=new G,m=new G;function p(U,b,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(d),g.sub(d);let A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(A),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(A),o[U].add(x),o[b].add(x),o[M].add(x),l[U].add(m),l[b].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,b=w.length;U<b;++U){let M=w[U],A=M.start,L=M.count;for(let B=A,k=A+L;B<k;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new G,y=new G,T=new G,I=new G;function R(U){T.fromBufferAttribute(s,U),I.copy(T);let b=o[U];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(I,b);let A=y.dot(l[U])<0?-1:1;a.setXYZW(U,v.x,v.y,v.z,A)}for(let U=0,b=w.length;U<b;++U){let M=w[U],A=M.start,L=M.count;for(let B=A,k=A+L;B<k;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new tn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new ut,Fi=new _o,jr=new xi,jc=new G,Qr=new G,eo=new G,to=new G,Ml=new G,no=new G,Qc=new G,io=new G,Xt=class extends yn{constructor(e=new Un,t=new rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){no.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Ml.fromBufferAttribute(f,e),a?no.addScaledVector(Ml,h):no.addScaledVector(Ml.sub(t),h))}t.add(no)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(jr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(jr,jc)===null||Fi.origin.distanceToSquared(jc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Fi.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,u.start),v=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,T=v;y<T;y+=3){let I=o.getX(y),R=o.getX(y+1),U=o.getX(y+2);s=so(this,p,e,n,c,h,f,I,R,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let w=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);s=so(this,a,e,n,c,h,f,w,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],w=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,T=v;y<T;y+=3){let I=y,R=y+1,U=y+2;s=so(this,p,e,n,c,h,f,I,R,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let w=m,v=m+1,y=m+2;s=so(this,a,e,n,c,h,f,w,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lu(i,e,t,n,s,r,a,o){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$n,o),l===null)return null;io.copy(o),io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(io);return c<t.near||c>t.far?null:{distance:c,point:io.clone(),object:i}}function so(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Qr),i.getVertexPosition(l,eo),i.getVertexPosition(c,to);let h=Lu(i,e,t,n,Qr,eo,to,Qc);if(h){let f=new G;pi.getBarycoord(Qc,Qr,eo,to,f),s&&(h.uv=pi.getInterpolatedAttribute(s,o,l,c,f,new it)),r&&(h.uv1=pi.getInterpolatedAttribute(r,o,l,c,f,new it)),a&&(h.normal=pi.getInterpolatedAttribute(a,o,l,c,f,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};pi.getNormal(Qr,eo,to,d.normal),h.face=d,h.barycoord=f}return h}var Is=class i extends Un{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(f,2));function g(x,m,p,w,v,y,T,I,R,U,b){let M=y/R,A=T/U,L=y/2,B=T/2,k=I/2,Y=R+1,q=U+1,j=0,F=0,ie=new G;for(let ee=0;ee<q;ee++){let _e=ee*A-B;for(let Ge=0;Ge<Y;Ge++){let je=Ge*M-L;ie[x]=je*w,ie[m]=_e*v,ie[p]=k,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[p]=I>0?1:-1,h.push(ie.x,ie.y,ie.z),f.push(Ge/R),f.push(1-ee/U),j+=1}}for(let ee=0;ee<U;ee++)for(let _e=0;_e<R;_e++){let Ge=d+_e+Y*ee,je=d+_e+Y*(ee+1),$e=d+(_e+1)+Y*(ee+1),Ze=d+(_e+1)+Y*ee;l.push(Ge,je,Ze),l.push(je,$e,Ze),F+=6}o.addGroup(u,F,b),u+=F,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Du(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ql(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Jh={clone:Ki,merge:Yt},Uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uu,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},lr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new G,eh=new it,th=new it,Wt=class extends lr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,eh,th),t.subVectors(th,eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(el*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,ws=1,vo=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(bs,ws,e,t);s.layers=this.layers,this.add(s);let r=new Wt(bs,ws,e,t);r.layers=this.layers,this.add(r);let a=new Wt(bs,ws,e,t);a.layers=this.layers,this.add(a);let o=new Wt(bs,ws,e,t);o.layers=this.layers,this.add(o);let l=new Wt(bs,ws,e,t);l.layers=this.layers,this.add(l);let c=new Wt(bs,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cr=class extends Kt{constructor(e=[],t=Zi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:ti});r.uniforms.tEquirect.value=t;let a=new Xt(s,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=un),new vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zi=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fu={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var hr=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Mo=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,h=nn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new ut,nh=new ut,ro=[],ih=new Ln,Ou=new ut,$s=new Xt,js=new xi,Xi=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ou)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ih.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),js.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),e.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),nh.multiplyMatrices(n,Ts),$s.matrixWorld=nh,$s.raycast(e,ro);for(let a=0,o=ro.length;a<o;a++){let l=ro[a];l.instanceId=r,l.object=this,t.push(l)}ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,Zo,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new G,Bu=new G,zu=new We,Pn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sl.subVectors(n,t).cross(Bu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zu.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new xi,ku=new it(.5,.5),oo=new G,fr=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],w=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,p-g,T-w).normalize(),s[1].setComponents(c+a,u+h,p+g,T+w).normalize(),s[2].setComponents(c+o,u+f,p+x,T+v).normalize(),s[3].setComponents(c-o,u-f,p-x,T-v).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,p-m,T-y).normalize();else if(s[4].setComponents(c-l,u-d,p-m,T-y).normalize(),t===Tn)s[5].setComponents(c+l,u+d,p+m,T+y).normalize();else if(t===tr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=ku.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qi=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ur=class extends Kt{constructor(e,t,n=Si,s,r,a,o=nn,l=nn,c,h=As,f=1){if(h!==As&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _i=class i extends Un{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*d-a;for(let v=0;v<c;v++){let y=v*f-r;g.push(y,-w,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let v=w+c*p,y=w+c*(p+1),T=w+1+c*(p+1),I=w+1+c*p;u.push(v,y,I),u.push(y,T,I)}this.setIndex(u),this.setAttribute("position",new fn(g,3)),this.setAttribute("normal",new fn(x,3)),this.setAttribute("uv",new fn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var So=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bo=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ao(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:r=e,o=2*t-n;break;case Tl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wl:a=e,l=2*n-t;break;case Tl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-u)*m+(1.5+u)*x+.5*g,y=u*m-u*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+w*a[c+T]+v*a[l+T]+y*a[f+T];return r}},To=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Eo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=uo;var vi=class extends dn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Qs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="color";var Co=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="number";var Ro=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends dn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Qs;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kh=new Po,Lo=class{constructor(e){this.manager=e!==void 0?e:Kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Do=class extends lr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Uo=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yl="\\[\\]\\.:\\/",Hu=new RegExp("["+Yl+"]","g"),Zl="[^"+Yl+"]",Gu="[^"+Yl.replace("\\.","")+"]",Wu=/((?:WC+[\/:])*)/.source.replace("WC",Zl),Xu=/(WCOD+)?/.source.replace("WCOD",Gu),qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),Yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),Zu=new RegExp("^"+Wu+Xu+qu+Yu+"$"),Ju=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hu,"")}static parseTrackName(e){let t=Zu.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ju.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Cl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);function Jl(i,e,t,n){let s=Ku(n);switch(t){case kl:return i*e;case Zo:return i*e/s.components*s.byteLength;case Jo:return i*e/s.components*s.byteLength;case Hl:return i*e*2/s.components*s.byteLength;case Ko:return i*e*2/s.components*s.byteLength;case Vl:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case $o:return i*e*4/s.components*s.byteLength;case xr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:case ta:return Math.max(i,16)*Math.max(e,8)/4;case jo:case ea:return Math.max(i,8)*Math.max(e,8)/2;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case aa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case la:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _a:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case va:case ya:case Ma:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ku(i){switch(i){case Fn:case Fl:return{byteLength:1,components:1};case Ls:case Ol:case Ds:return{byteLength:2,components:1};case qo:case Yo:return{byteLength:2,components:4};case Si:case Xo:case En:return{byteLength:4,components:1};case Bl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ju(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ud=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kd=`PhysicalMaterial material;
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
#endif`,$d=`struct PhysicalMaterial {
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
}`,jd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Op=`float getShadowMask() {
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
}`,Bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Qu,alphahash_pars_fragment:ed,alphamap_fragment:td,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:od,batching_pars_vertex:ad,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:fd,iridescence_fragment:ud,bumpmap_pars_fragment:dd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:xd,color_fragment:_d,color_pars_fragment:vd,color_pars_vertex:yd,color_vertex:Md,common:Sd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:wd,displacementmap_pars_vertex:Td,displacementmap_vertex:Ed,emissivemap_fragment:Ad,emissivemap_pars_fragment:Cd,colorspace_fragment:Rd,colorspace_pars_fragment:Id,envmap_fragment:Pd,envmap_common_pars_fragment:Ld,envmap_pars_fragment:Dd,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:Xd,envmap_vertex:Nd,fog_vertex:Fd,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:zd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:Zd,lights_phong_pars_fragment:Jd,lights_physical_fragment:Kd,lights_physical_pars_fragment:$d,lights_fragment_begin:jd,lights_fragment_maps:Qd,lights_fragment_end:ep,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:sp,map_fragment:rp,map_pars_fragment:op,map_particle_fragment:ap,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:hp,morphinstance_vertex:fp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:xp,normal_pars_fragment:_p,normal_pars_vertex:vp,normal_vertex:yp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Tp,opaque_fragment:Ep,packing:Ap,premultiplied_alpha_fragment:Cp,project_vertex:Rp,dithering_fragment:Ip,dithering_pars_fragment:Pp,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Np,shadowmap_vertex:Fp,shadowmask_pars_fragment:Op,skinbase_vertex:Bp,skinning_pars_vertex:zp,skinning_vertex:kp,skinnormal_vertex:Vp,specularmap_fragment:Hp,specularmap_pars_fragment:Gp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Yp,uv_pars_fragment:Zp,uv_pars_vertex:Jp,uv_vertex:Kp,worldpos_vertex:$p,background_vert:jp,background_frag:Qp,backgroundCube_vert:em,backgroundCube_frag:tm,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distanceRGBA_vert:om,distanceRGBA_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:fm,meshbasic_vert:um,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:vm,meshphong_vert:ym,meshphong_frag:Mm,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:wm,meshtoon_frag:Tm,points_vert:Em,points_frag:Am,shadow_vert:Cm,shadow_frag:Rm,sprite_vert:Im,sprite_frag:Pm},ue={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},On={basic:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Yt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Yt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Yt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Yt([ue.points,ue.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Yt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Yt([ue.common,ue.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Yt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Yt([ue.sprite,ue.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Yt([ue.common,ue.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Yt([ue.lights,ue.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};On.physical={uniforms:Yt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Ea={r:0,b:0,g:0},$i=new Dn,Lm=new ut;function Dm(i,e,t,n,s,r,a){let o=new rt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,T=g(v);T===null?p(o,l):T&&T.isColor&&(p(T,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===mr)?(h===void 0&&(h=new Xt(new Is(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Ki(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler($i)),h.material.toneMapped=et.getTransfer(T.colorSpace)!==lt,(f!==T||d!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Xt(new _i(2,2),new qt({name:"BackgroundMaterial",uniforms:Ki(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(T.colorSpace)!==lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Ea,ql(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,y,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m,dispose:w}}function Um(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,A,L,B,k){let Y=!1,q=f(B,L,A);r!==q&&(r=q,c(r.object)),Y=u(M,B,L,k),Y&&g(M,B,L,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(M,A,L,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,A,L){let B=L.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let Y=k[A.id];Y===void 0&&(Y={},k[A.id]=Y);let q=Y[B];return q===void 0&&(q=d(l()),Y[B]=q),q}function d(M){let A=[],L=[],B=[];for(let k=0;k<t;k++)A[k]=0,L[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:B,object:M,attributes:{},index:null}}function u(M,A,L,B){let k=r.attributes,Y=A.attributes,q=0,j=L.getAttributes();for(let F in j)if(j[F].location>=0){let ee=k[F],_e=Y[F];if(_e===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),ee===void 0||ee.attribute!==_e||_e&&ee.data!==_e.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(M,A,L,B){let k={},Y=A.attributes,q=0,j=L.getAttributes();for(let F in j)if(j[F].location>=0){let ee=Y[F];ee===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor));let _e={};_e.attribute=ee,ee&&ee.data&&(_e.data=ee.data),k[F]=_e,q++}r.attributes=k,r.attributesNum=q,r.index=B}function x(){let M=r.newAttributes;for(let A=0,L=M.length;A<L;A++)M[A]=0}function m(M){p(M,0)}function p(M,A){let L=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;L[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),k[M]!==A&&(i.vertexAttribDivisor(M,A),k[M]=A)}function w(){let M=r.newAttributes,A=r.enabledAttributes;for(let L=0,B=A.length;L<B;L++)A[L]!==M[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function v(M,A,L,B,k,Y,q){q===!0?i.vertexAttribIPointer(M,A,L,k,Y):i.vertexAttribPointer(M,A,L,B,k,Y)}function y(M,A,L,B){x();let k=B.attributes,Y=L.getAttributes(),q=A.defaultAttributeValues;for(let j in Y){let F=Y[j];if(F.location>=0){let ie=k[j];if(ie===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){let ee=ie.normalized,_e=ie.itemSize,Ge=e.get(ie);if(Ge===void 0)continue;let je=Ge.buffer,$e=Ge.type,Ze=Ge.bytesPerElement,Z=$e===i.INT||$e===i.UNSIGNED_INT||ie.gpuType===Xo;if(ie.isInterleavedBufferAttribute){let ne=ie.data,xe=ne.stride,se=ie.offset;if(ne.isInstancedInterleavedBuffer){for(let Q=0;Q<F.locationSize;Q++)p(F.location+Q,ne.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Q=0;Q<F.locationSize;Q++)m(F.location+Q);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Q=0;Q<F.locationSize;Q++)v(F.location+Q,_e/F.locationSize,$e,ee,xe*Ze,(se+_e/F.locationSize*Q)*Ze,Z)}else{if(ie.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)p(F.location+ne,ie.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ne=0;ne<F.locationSize;ne++)m(F.location+ne);i.bindBuffer(i.ARRAY_BUFFER,je);for(let ne=0;ne<F.locationSize;ne++)v(F.location+ne,_e/F.locationSize,$e,ee,_e*Ze,_e/F.locationSize*ne*Ze,Z)}}else if(q!==void 0){let ee=q[j];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(F.location,ee);break;case 3:i.vertexAttrib3fv(F.location,ee);break;case 4:i.vertexAttrib4fv(F.location,ee);break;default:i.vertexAttrib1fv(F.location,ee)}}}}w()}function T(){U();for(let M in n){let A=n[M];for(let L in A){let B=A[L];for(let k in B)h(B[k].object),delete B[k];delete A[L]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let L in A){let B=A[L];for(let k in B)h(B[k].object),delete B[k];delete A[L]}delete n[M.id]}function R(M){for(let A in n){let L=n[A];if(L[M.id]===void 0)continue;let B=L[M.id];for(let k in B)h(B[k].object),delete B[k];delete L[M.id]}}function U(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Nm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let U=R===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!U)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:I}}function Om(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,v=w*4,y=p.clippingState||null;l.value=y,y=h(g,d,v,u);for(let T=0;T!==v;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=u;v!==x;++v,y+=4)a.copy(f[v]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Bm(i){let e=new WeakMap;function t(a,o){return o===Ho?a.mapping=Zi:o===Go&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ho||o===Go)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new yo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bs=4,$h=[.125,.215,.35,.446,.526,.582],es=20,Kl=new Do,jh=new rt,$l=null,jl=0,Ql=0,ec=!1,Qi=(1+Math.sqrt(5))/2,Os=1/Qi,Qh=[new G(-Qi,Os,0),new G(Qi,Os,0),new G(-Os,0,Qi),new G(Os,0,Qi),new G(0,Qi,-Os),new G(0,Qi,Os),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],zm=new G,Ra=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zm}=r;$l=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($l,jl,Ql),this._renderer.xr.enabled=ec,e.scissorTest=!1,Aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$l=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Ds,format:Mn,colorSpace:Gi,depthBuffer:!1},s=ef(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Vm(r,e,t)}return s}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,n,s,r){let l=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(jh),f.toneMapping=ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new rr({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new Xt(new Is,x),p=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,p=!0):(x.color.copy(jh),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;Aa(s,y*T,v>2?T:0,T,T),f.setRenderTarget(s),p&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Zi||e.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Aa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Kl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qh[(s-r-1)%Qh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xt(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*es-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],w=0;for(let R=0;R<es;++R){let U=R/x,b=Math.exp(-U*U/2);p.push(b),R===0?w+=b:R<m&&(w+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[s],T=3*y*(s>v-Bs?s-v+Bs:0),I=4*(this._cubeSize-y);Aa(t,T,I,3*y,2*y),l.setRenderTarget(t),l.render(f,Kl)}};function km(i){let e=[],t=[],n=[],s=i,r=i-Bs+1+$h.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Bs?l=$h[a-i+Bs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*u),v=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let I=0;I<u;I++){let R=I%3*2/3-1,U=I>2?0:-1,b=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];w.set(b,x*g*I),v.set(d,m*g*I);let M=[I,I,I,I,I,I];y.set(M,p*g*I)}let T=new Un;T.setAttribute("position",new tn(w,x)),T.setAttribute("uv",new tn(v,m)),T.setAttribute("faceIndex",new tn(y,p)),e.push(T),s>Bs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ef(i,e,t){let n=new vn(i,e,t);return n.texture.mapping=mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Aa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vm(i,e,t){let n=new Float32Array(es),s=new G(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function tf(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function nf(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function Hm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ho||l===Go,h=l===Zi||l===Ji;if(c||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ra(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Ra(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Gm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,e,t,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let w=u.array;x=u.version;for(let v=0,y=w.length;v<y;v+=3){let T=w[v+0],I=w[v+1],R=w[v+2];d.push(T,I,I,R,R,T)}}else if(g!==void 0){let w=g.array;x=g.version;for(let v=0,y=w.length/3-1;v<y;v+=3){let T=v+0,I=v+1,R=v+2;d.push(T,I,I,R,R,T)}}else return;let m=new(Xl(d)?ar:or)(d,1);m.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Xm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*a,g),t.update(u,n,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,n,1)}function f(d,u,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=u[w]*x[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function qm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],v=0;u===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=o.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*T*4*f),R=new ir(I,y,T,f);R.type=En,R.needsUpdate=!0;let U=v*4;for(let M=0;M<f;M++){let A=m[M],L=p[M],B=w[M],k=y*T*4*M;for(let Y=0;Y<A.count;Y++){let q=Y*U;u===!0&&(s.fromBufferAttribute(A,Y),I[k+q+0]=s.x,I[k+q+1]=s.y,I[k+q+2]=s.z,I[k+q+3]=0),g===!0&&(s.fromBufferAttribute(L,Y),I[k+q+4]=s.x,I[k+q+5]=s.y,I[k+q+6]=s.z,I[k+q+7]=0),x===!0&&(s.fromBufferAttribute(B,Y),I[k+q+8]=s.x,I[k+q+9]=s.y,I[k+q+10]=s.z,I[k+q+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new it(y,T)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Zm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Sf=new Kt,sf=new ur(1,1),bf=new ir,wf=new xo,Tf=new cr,rf=[],of=[],af=new Float32Array(16),lf=new Float32Array(9),cf=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rf[s];if(r===void 0&&(r=new Float32Array(s),rf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pa(i,e){let t=of[e];t===void 0&&(t=new Int32Array(e),of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;cf.set(n),i.uniformMatrix2fv(this.addr,!1,cf),Bt(t,n)}}function e0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;lf.set(n),i.uniformMatrix3fv(this.addr,!1,lf),Bt(t,n)}}function t0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;af.set(n),i.uniformMatrix4fv(this.addr,!1,af),Bt(t,n)}}function n0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function o0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sf.compareFunction=Gl,r=sf):r=Sf,t.setTexture2D(e||r,s)}function f0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wf,s)}function u0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Tf,s)}function d0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bf,s)}function p0(i){switch(i){case 5126:return Jm;case 35664:return Km;case 35665:return $m;case 35666:return jm;case 35674:return Qm;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return o0;case 36294:return a0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}function m0(i,e){i.uniform1fv(this.addr,e)}function g0(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function x0(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function _0(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function v0(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y0(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M0(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S0(i,e){i.uniform1iv(this.addr,e)}function b0(i,e){i.uniform2iv(this.addr,e)}function w0(i,e){i.uniform3iv(this.addr,e)}function T0(i,e){i.uniform4iv(this.addr,e)}function E0(i,e){i.uniform1uiv(this.addr,e)}function A0(i,e){i.uniform2uiv(this.addr,e)}function C0(i,e){i.uniform3uiv(this.addr,e)}function R0(i,e){i.uniform4uiv(this.addr,e)}function I0(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Sf,r[a])}function P0(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wf,r[a])}function L0(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Tf,r[a])}function D0(i,e,t){let n=this.cache,s=e.length,r=Pa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bf,r[a])}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return x0;case 35666:return _0;case 35674:return v0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return w0;case 35669:case 35673:return T0;case 5125:return E0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p0(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U0(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function hf(i,e){i.seq.push(e),i.map[e.id]=e}function N0(i,e,t){let n=i.name,s=n.length;for(tc.lastIndex=0;;){let r=tc.exec(n),a=tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hf(t,c===void 0?new nc(o,i,e):new ic(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new sc(o),hf(t,f)),t=f}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);N0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ff(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F0=37297,O0=0;function B0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var uf=new We;function z0(i){et._getMatrix(uf,et.workingColorSpace,i);let e=`mat3( ${uf.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case er:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function df(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+B0(i.getShaderSource(e),o)}else return r}function k0(i,e){let t=z0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V0(i,e){let t;switch(e){case Ah:t="Linear";break;case Ch:t="Reinhard";break;case Rh:t="Cineon";break;case Ih:t="ACESFilmic";break;case Lh:t="AgX";break;case Dh:t="Neutral";break;case Ph:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ca=new G;function H0(){et.getLuminanceCoefficients(Ca);let i=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function W0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sr(i){return i!==""}function pf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(q0,Z0)}var Y0=new Map;function Z0(i,e){let t=Xe[e];if(t===void 0){let n=Y0.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gf(i){return i.replace(J0,K0)}function K0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Il?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===oh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function j0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:e="ENVMAP_TYPE_CUBE";break;case mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:e="ENVMAP_MODE_REFRACTION";break}return e}function eg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ul:e="ENVMAP_BLENDING_MULTIPLY";break;case Th:e="ENVMAP_BLENDING_MIX";break;case Eh:e="ENVMAP_BLENDING_ADD";break}return e}function tg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ng(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$0(t),c=j0(t),h=Q0(t),f=eg(t),d=tg(t),u=G0(t),g=W0(r),x=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(m=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ni?V0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,k0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),a=rc(a),a=pf(a,t),a=mf(a,t),o=rc(o),o=pf(o,t),o=mf(o,t),a=gf(a),o=gf(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+m+a,y=w+p+o,T=ff(s,s.VERTEX_SHADER,v),I=ff(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(I)||"",Y=L.trim(),q=B.trim(),j=k.trim(),F=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,I);else{let ee=df(s,T,"vertex"),_e=df(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Y+`
`+ee+`
`+_e)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||j==="")&&(ie=!1);ie&&(A.diagnostics={runnable:F,programLog:Y,vertexShader:{log:q,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(I),U=new zs(s,x),b=X0(s,x)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,F0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=I,this}var ig=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ac(e),t.set(e,n)),n}},ac=class{constructor(e){this.id=ig++,this.code=e,this.usedTimes=0}};function sg(i,e,t,n,s,r,a){let o=new sr,l=new oc,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,A,L,B){let k=L.fog,Y=B.geometry,q=b.isMeshStandardMaterial?L.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),F=j&&j.mapping===mr?j.image.height:null,ie=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let ee=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_e=ee!==void 0?ee.length:0,Ge=0;Y.morphAttributes.position!==void 0&&(Ge=1),Y.morphAttributes.normal!==void 0&&(Ge=2),Y.morphAttributes.color!==void 0&&(Ge=3);let je,$e,Ze,Z;if(ie){let at=On[ie];je=at.vertexShader,$e=at.fragmentShader}else je=b.vertexShader,$e=b.fragmentShader,l.update(b),Ze=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let ne=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),se=B.isInstancedMesh===!0,Q=B.isBatchedMesh===!0,K=!!b.map,ye=!!b.matcap,C=!!j,He=!!b.aoMap,be=!!b.lightMap,Ie=!!b.bumpMap,he=!!b.normalMap,Oe=!!b.displacementMap,pe=!!b.emissiveMap,De=!!b.metalnessMap,Qe=!!b.roughnessMap,st=b.anisotropy>0,E=b.clearcoat>0,_=b.dispersion>0,z=b.iridescence>0,V=b.sheen>0,J=b.transmission>0,H=st&&!!b.anisotropyMap,Ae=E&&!!b.clearcoatMap,le=E&&!!b.clearcoatNormalMap,Me=E&&!!b.clearcoatRoughnessMap,ge=z&&!!b.iridescenceMap,te=z&&!!b.iridescenceThicknessMap,de=V&&!!b.sheenColorMap,Ue=V&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,fe=!!b.specularColorMap,ze=!!b.specularIntensityMap,P=J&&!!b.transmissionMap,oe=J&&!!b.thicknessMap,ce=!!b.gradientMap,we=!!b.alphaMap,re=b.alphaTest>0,$=!!b.alphaHash,Te=!!b.extensions,Ve=ni;b.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let ot={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:je,fragmentShader:$e,defines:b.defines,customVertexShaderID:Ze,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Q,batchingColor:Q&&B._colorsTexture!==null,instancing:se,instancingColor:se&&B.instanceColor!==null,instancingMorph:se&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Gi,alphaToCoverage:!!b.alphaToCoverage,map:K,matcap:ye,envMap:C,envMapMode:C&&j.mapping,envMapCubeUVHeight:F,aoMap:He,lightMap:be,bumpMap:Ie,normalMap:he,displacementMap:d&&Oe,emissiveMap:pe,normalMapObjectSpace:he&&b.normalMapType===Bh,normalMapTangentSpace:he&&b.normalMapType===Oh,metalnessMap:De,roughnessMap:Qe,anisotropy:st,anisotropyMap:H,clearcoat:E,clearcoatMap:Ae,clearcoatNormalMap:le,clearcoatRoughnessMap:Me,dispersion:_,iridescence:z,iridescenceMap:ge,iridescenceThicknessMap:te,sheen:V,sheenColorMap:de,sheenRoughnessMap:Ue,specularMap:Ce,specularColorMap:fe,specularIntensityMap:ze,transmission:J,transmissionMap:P,thicknessMap:oe,gradientMap:ce,opaque:b.transparent===!1&&b.blending===ki&&b.alphaToCoverage===!1,alphaMap:we,alphaTest:re,alphaHash:$,combine:b.combine,mapUv:K&&x(b.map.channel),aoMapUv:He&&x(b.aoMap.channel),lightMapUv:be&&x(b.lightMap.channel),bumpMapUv:Ie&&x(b.bumpMap.channel),normalMapUv:he&&x(b.normalMap.channel),displacementMapUv:Oe&&x(b.displacementMap.channel),emissiveMapUv:pe&&x(b.emissiveMap.channel),metalnessMapUv:De&&x(b.metalnessMap.channel),roughnessMapUv:Qe&&x(b.roughnessMap.channel),anisotropyMapUv:H&&x(b.anisotropyMap.channel),clearcoatMapUv:Ae&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(b.sheenRoughnessMap.channel),specularMapUv:Ce&&x(b.specularMap.channel),specularColorMapUv:fe&&x(b.specularColorMap.channel),specularIntensityMapUv:ze&&x(b.specularIntensityMap.channel),transmissionMapUv:P&&x(b.transmissionMap.channel),thicknessMapUv:oe&&x(b.thicknessMap.channel),alphaMapUv:we&&x(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(he||st),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(K||we),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xe,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:K&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===lt,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===sn,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Te&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&b.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)M.push(A),M.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(w(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],A;if(M){let L=On[M];A=Jh.clone(L.uniforms)}else A=b.uniforms;return A}function T(b,M){let A;for(let L=0,B=h.length;L<B;L++){let k=h[L];if(k.cacheKey===M){A=k,++A.usedTimes;break}}return A===void 0&&(A=new ng(i,M,b,r),h.push(A)),A}function I(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:I,releaseShaderCache:R,programs:h,dispose:U}}function rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,u,g,x,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function o(f,d,u,g,x,m){let p=a(f,d,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function l(f,d,u,g,x,m){let p=a(f,d,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||og),n.length>1&&n.sort(d||_f),s.length>1&&s.sort(d||_f)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ag(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vf,i.set(n,[a])):s>=r.length?(a=new vf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new rt};break;case"SpotLight":t={position:new G,direction:new G,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hg=0;function fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ug(i){let e=new lg,t=cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new ut,a=new ut;function o(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,w=0,v=0,y=0,T=0,I=0,R=0;c.sort(fg);for(let b=0,M=c.length;b<M;b++){let A=c[b],L=A.color,B=A.intensity,k=A.distance,Y=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*B,f+=L.g*B,d+=L.b*B;else if(A.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(A.sh.coefficients[q],B);R++}else if(A.isDirectionalLight){let q=e.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let j=A.shadow,F=t.get(A);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,n.directionalShadow[u]=F,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=A.shadow.matrix,w++}n.directional[u]=q,u++}else if(A.isSpotLight){let q=e.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(L).multiplyScalar(B),q.distance=k,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,n.spot[x]=q;let j=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,j.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[x]=j.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=Y,y++}x++}else if(A.isRectAreaLight){let q=e.get(A);q.color.copy(L).multiplyScalar(B),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=q,m++}else if(A.isPointLight){let q=e.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){let j=A.shadow,F=t.get(A);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=q,g++}else if(A.isHemisphereLight){let q=e.get(A);q.skyColor.copy(A.color).multiplyScalar(B),q.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==u||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==w||U.numPointShadows!==v||U.numSpotShadows!==y||U.numSpotMaps!==T||U.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,U.directionalLength=u,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=w,U.numPointShadows=v,U.numSpotShadows=y,U.numSpotMaps=T,U.numLightProbes=R,n.version=hg++)}function l(c,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function yf(i){let e=new ug(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function dg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yf(i),e.set(s,[o])):r>=a.length?(o=new yf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`;function gg(i,e,t){let n=new fr,s=new it,r=new it,a=new pt,o=new So({depthPacking:Fh}),l=new bo,c={},h=t.maxTextureSize,f={[$n]:$t,[$t]:$n,[sn]:sn},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Un;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let p=this.type;this.render=function(I,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ti),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=p!==Nn&&this.type===Nn,k=p===Nn&&this.type!==Nn;for(let Y=0,q=I.length;Y<q;Y++){let j=I[Y],F=j.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let ie=F.getFrameExtents();if(s.multiply(ie),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,F.mapSize.y=r.y)),F.map===null||B===!0||k===!0){let _e=this.type!==Nn?{minFilter:nn,magFilter:nn}:{};F.map!==null&&F.map.dispose(),F.map=new vn(s.x,s.y,_e),F.map.texture.name=j.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let ee=F.getViewportCount();for(let _e=0;_e<ee;_e++){let Ge=F.getViewport(_e);a.set(r.x*Ge.x,r.y*Ge.y,r.x*Ge.z,r.y*Ge.w),L.viewport(a),F.updateMatrices(j,_e),n=F.getFrustum(),y(R,U,F.camera,j,this.type)}F.isPointLightShadow!==!0&&this.type===Nn&&w(F,U),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,A)};function w(I,R){let U=e.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new vn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,x,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(R,null,U,u,x,null)}function v(I,R,U,b){let M=null,A=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(A!==void 0)M=A;else if(M=U.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let L=M.uuid,B=R.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let Y=k[B];Y===void 0&&(Y=M.clone(),k[B]=Y,R.addEventListener("dispose",T)),M=Y}if(M.visible=R.visible,M.wireframe=R.wireframe,b===Nn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=U}return M}function y(I,R,U,b,M){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Nn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);let B=e.update(I),k=I.material;if(Array.isArray(k)){let Y=B.groups;for(let q=0,j=Y.length;q<j;q++){let F=Y[q],ie=k[F.materialIndex];if(ie&&ie.visible){let ee=v(I,ie,b,M);I.onBeforeShadow(i,I,R,U,B,ee,F),i.renderBufferDirect(U,null,B,ee,I,F),I.onAfterShadow(i,I,R,U,B,ee,F)}}}else if(k.visible){let Y=v(I,k,b,M);I.onBeforeShadow(i,I,R,U,B,Y,null),i.renderBufferDirect(U,null,B,Y,I,null),I.onAfterShadow(i,I,R,U,B,Y,null)}}let L=I.children;for(let B=0,k=L.length;B<k;B++)y(L[B],R,U,b,M)}function T(I){I.target.removeEventListener("dispose",T);for(let U in c){let b=c[U],M=I.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var xg={[No]:Fo,[Oo]:ko,[Bo]:Vo,[Vi]:zo,[Fo]:No,[ko]:Oo,[Vo]:Bo,[zo]:Vi};function _g(i,e){function t(){let P=!1,oe=new pt,ce=null,we=new pt(0,0,0,0);return{setMask:function(re){ce!==re&&!P&&(i.colorMask(re,re,re,re),ce=re)},setLocked:function(re){P=re},setClear:function(re,$,Te,Ve,ot){ot===!0&&(re*=Ve,$*=Ve,Te*=Ve),oe.set(re,$,Te,Ve),we.equals(oe)===!1&&(i.clearColor(re,$,Te,Ve),we.copy(oe))},reset:function(){P=!1,ce=null,we.set(-1,0,0,0)}}}function n(){let P=!1,oe=!1,ce=null,we=null,re=null;return{setReversed:function($){if(oe!==$){let Te=e.get("EXT_clip_control");$?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),oe=$;let Ve=re;re=null,this.setClear(Ve)}},getReversed:function(){return oe},setTest:function($){$?ne(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function($){ce!==$&&!P&&(i.depthMask($),ce=$)},setFunc:function($){if(oe&&($=xg[$]),we!==$){switch($){case No:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=$}},setLocked:function($){P=$},setClear:function($){re!==$&&(oe&&($=1-$),i.clearDepth($),re=$)},reset:function(){P=!1,ce=null,we=null,re=null,oe=!1}}}function s(){let P=!1,oe=null,ce=null,we=null,re=null,$=null,Te=null,Ve=null,ot=null;return{setTest:function(at){P||(at?ne(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(at){oe!==at&&!P&&(i.stencilMask(at),oe=at)},setFunc:function(at,Hn,Rn){(ce!==at||we!==Hn||re!==Rn)&&(i.stencilFunc(at,Hn,Rn),ce=at,we=Hn,re=Rn)},setOp:function(at,Hn,Rn){($!==at||Te!==Hn||Ve!==Rn)&&(i.stencilOp(at,Hn,Rn),$=at,Te=Hn,Ve=Rn)},setLocked:function(at){P=at},setClear:function(at){ot!==at&&(i.clearStencil(at),ot=at)},reset:function(){P=!1,oe=null,ce=null,we=null,re=null,$=null,Te=null,Ve=null,ot=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,w=null,v=null,y=null,T=null,I=null,R=new rt(0,0,0),U=0,b=!1,M=null,A=null,L=null,B=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=j>=2);let ie=null,ee={},_e=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),je=new pt().fromArray(_e),$e=new pt().fromArray(Ge);function Ze(P,oe,ce,we){let re=new Uint8Array(4),$=i.createTexture();i.bindTexture(P,$),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<ce;Te++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D(oe+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return $}let Z={};Z[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(Vi),Ie(!1),he(Rl),ne(i.CULL_FACE),He(ti);function ne(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function xe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function se(P,oe){return f[P]!==oe?(i.bindFramebuffer(P,oe),f[P]=oe,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=oe),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Q(P,oe){let ce=u,we=!1;if(P){ce=d.get(oe),ce===void 0&&(ce=[],d.set(oe,ce));let re=P.textures;if(ce.length!==re.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Te=re.length;$<Te;$++)ce[$]=i.COLOR_ATTACHMENT0+$;ce.length=re.length,we=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,we=!0);we&&i.drawBuffers(ce)}function K(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let ye={[gi]:i.FUNC_ADD,[lh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};ye[hh]=i.MIN,ye[fh]=i.MAX;let C={[uh]:i.ZERO,[dh]:i.ONE,[ph]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[yh]:i.SRC_ALPHA_SATURATE,[_h]:i.DST_COLOR,[gh]:i.DST_ALPHA,[mh]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[xh]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[bh]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function He(P,oe,ce,we,re,$,Te,Ve,ot,at){if(P===ti){x===!0&&(xe(i.BLEND),x=!1);return}if(x===!1&&(ne(i.BLEND),x=!0),P!==ah){if(P!==m||at!==b){if((p!==gi||y!==gi)&&(i.blendEquation(i.FUNC_ADD),p=gi,y=gi),at)switch(P){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,v=null,T=null,I=null,R.set(0,0,0),U=0,m=P,b=at}return}re=re||oe,$=$||ce,Te=Te||we,(oe!==p||re!==y)&&(i.blendEquationSeparate(ye[oe],ye[re]),p=oe,y=re),(ce!==w||we!==v||$!==T||Te!==I)&&(i.blendFuncSeparate(C[ce],C[we],C[$],C[Te]),w=ce,v=we,T=$,I=Te),(Ve.equals(R)===!1||ot!==U)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ot),R.copy(Ve),U=ot),m=P,b=!1}function be(P,oe){P.side===sn?xe(i.CULL_FACE):ne(i.CULL_FACE);let ce=P.side===$t;oe&&(ce=!ce),Ie(ce),P.blending===ki&&P.transparent===!1?He(ti):He(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let we=P.stencilWrite;o.setTest(we),we&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),pe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function he(P){P!==sh?(ne(i.CULL_FACE),P!==A&&(P===Rl?i.cullFace(i.BACK):P===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),A=P}function Oe(P){P!==L&&(q&&i.lineWidth(P),L=P)}function pe(P,oe,ce){P?(ne(i.POLYGON_OFFSET_FILL),(B!==oe||k!==ce)&&(i.polygonOffset(oe,ce),B=oe,k=ce)):xe(i.POLYGON_OFFSET_FILL)}function De(P){P?ne(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function Qe(P){P===void 0&&(P=i.TEXTURE0+Y-1),ie!==P&&(i.activeTexture(P),ie=P)}function st(P,oe,ce){ce===void 0&&(ie===null?ce=i.TEXTURE0+Y-1:ce=ie);let we=ee[ce];we===void 0&&(we={type:void 0,texture:void 0},ee[ce]=we),(we.type!==P||we.texture!==oe)&&(ie!==ce&&(i.activeTexture(ce),ie=ce),i.bindTexture(P,oe||Z[P]),we.type=P,we.texture=oe)}function E(){let P=ee[ie];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function V(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ge(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(P){je.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),je.copy(P))}function Ue(P){$e.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),$e.copy(P))}function Ce(P,oe){let ce=c.get(oe);ce===void 0&&(ce=new WeakMap,c.set(oe,ce));let we=ce.get(P);we===void 0&&(we=i.getUniformBlockIndex(oe,P.name),ce.set(P,we))}function fe(P,oe){let we=c.get(oe).get(P);l.get(oe)!==we&&(i.uniformBlockBinding(oe,we,P.__bindingPointIndex),l.set(oe,we))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,ee={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,w=null,v=null,y=null,T=null,I=null,R=new rt(0,0,0),U=0,b=!1,M=null,A=null,L=null,B=null,k=null,je.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:xe,bindFramebuffer:se,drawBuffers:Q,useProgram:K,setBlending:He,setMaterial:be,setFlipSided:Ie,setCullFace:he,setLineWidth:Oe,setPolygonOffset:pe,setScissorTest:De,activeTexture:Qe,bindTexture:st,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:ge,texImage3D:te,updateUBOMapping:Ce,uniformBlockBinding:fe,texStorage2D:le,texStorage3D:Me,texSubImage2D:V,texSubImage3D:J,compressedTexSubImage2D:H,compressedTexSubImage3D:Ae,scissor:de,viewport:Ue,reset:ze}}function vg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return u?new OffscreenCanvas(E,_):nr("canvas")}function x(E,_,z){let V=1,J=st(E);if((J.width>z||J.height>z)&&(V=z/Math.max(J.width,J.height)),V<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let H=Math.floor(V*J.width),Ae=Math.floor(V*J.height);f===void 0&&(f=g(H,Ae));let le=_?g(H,Ae):f;return le.width=H,le.height=Ae,le.getContext("2d").drawImage(E,0,0,H,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+Ae+")."),le}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,_,z,V,J=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let H=_;if(_===i.RED&&(z===i.FLOAT&&(H=i.R32F),z===i.HALF_FLOAT&&(H=i.R16F),z===i.UNSIGNED_BYTE&&(H=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(H=i.R8UI),z===i.UNSIGNED_SHORT&&(H=i.R16UI),z===i.UNSIGNED_INT&&(H=i.R32UI),z===i.BYTE&&(H=i.R8I),z===i.SHORT&&(H=i.R16I),z===i.INT&&(H=i.R32I)),_===i.RG&&(z===i.FLOAT&&(H=i.RG32F),z===i.HALF_FLOAT&&(H=i.RG16F),z===i.UNSIGNED_BYTE&&(H=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(H=i.RG8UI),z===i.UNSIGNED_SHORT&&(H=i.RG16UI),z===i.UNSIGNED_INT&&(H=i.RG32UI),z===i.BYTE&&(H=i.RG8I),z===i.SHORT&&(H=i.RG16I),z===i.INT&&(H=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(H=i.RGB8UI),z===i.UNSIGNED_SHORT&&(H=i.RGB16UI),z===i.UNSIGNED_INT&&(H=i.RGB32UI),z===i.BYTE&&(H=i.RGB8I),z===i.SHORT&&(H=i.RGB16I),z===i.INT&&(H=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),z===i.UNSIGNED_INT&&(H=i.RGBA32UI),z===i.BYTE&&(H=i.RGBA8I),z===i.SHORT&&(H=i.RGBA16I),z===i.INT&&(H=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),_===i.RGBA){let Ae=J?er:et.getTransfer(V);z===i.FLOAT&&(H=i.RGBA32F),z===i.HALF_FLOAT&&(H=i.RGBA16F),z===i.UNSIGNED_BYTE&&(H=Ae===lt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(E,_){let z;return E?_===null||_===Si||_===Us?z=i.DEPTH24_STENCIL8:_===En?z=i.DEPTH32F_STENCIL8:_===Ls&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Si||_===Us?z=i.DEPTH_COMPONENT24:_===En?z=i.DEPTH_COMPONENT32F:_===Ls&&(z=i.DEPTH_COMPONENT16),z}function T(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==nn&&E.minFilter!==un?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function I(E){let _=E.target;_.removeEventListener("dispose",I),U(_),_.isVideoTexture&&h.delete(_)}function R(E){let _=E.target;_.removeEventListener("dispose",R),M(_)}function U(E){let _=n.get(E);if(_.__webglInit===void 0)return;let z=E.source,V=d.get(z);if(V){let J=V[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(E),Object.keys(V).length===0&&d.delete(z)}n.remove(E)}function b(E){let _=n.get(E);i.deleteTexture(_.__webglTexture);let z=E.source,V=d.get(z);delete V[_.__cacheKey],a.memory.textures--}function M(E){let _=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let J=0;J<_.__webglFramebuffer[V].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[V][J]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=E.textures;for(let V=0,J=z.length;V<J;V++){let H=n.get(z[V]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),a.memory.textures--),n.remove(z[V])}n.remove(E)}let A=0;function L(){A=0}function B(){let E=A;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),A+=1,E}function k(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Y(E,_){let z=n.get(E);if(E.isVideoTexture&&De(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let V=E.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,E,_);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function q(E,_){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Z(z,E,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function j(E,_){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){Z(z,E,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function F(E,_){let z=n.get(E);if(E.version>0&&z.__version!==E.version){ne(z,E,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let ie={[Hi]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},ee={[nn]:i.NEAREST,[Uh]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},_e={[zh]:i.NEVER,[Xh]:i.ALWAYS,[kh]:i.LESS,[Gl]:i.LEQUAL,[Vh]:i.EQUAL,[Wh]:i.GEQUAL,[Hh]:i.GREATER,[Gh]:i.NOTEQUAL};function Ge(E,_){if(_.type===En&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===un||_.magFilter===Wo||_.magFilter===gr||_.magFilter===Mi||_.minFilter===un||_.minFilter===Wo||_.minFilter===gr||_.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ie[_.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ie[_.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ie[_.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ee[_.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ee[_.minFilter]),_.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,_e[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===nn||_.minFilter!==gr&&_.minFilter!==Mi||_.type===En&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function je(E,_){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",I));let V=_.source,J=d.get(V);J===void 0&&(J={},d.set(V,J));let H=k(_);if(H!==E.__cacheKey){J[H]===void 0&&(J[H]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[H].usedTimes++;let Ae=J[E.__cacheKey];Ae!==void 0&&(J[E.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(_)),E.__cacheKey=H,E.__webglTexture=J[H].texture}return z}function $e(E,_,z){return Math.floor(Math.floor(E/z)/_)}function Ze(E,_,z,V){let H=E.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,V,_.data);else{H.sort((te,de)=>te.start-de.start);let Ae=0;for(let te=1;te<H.length;te++){let de=H[Ae],Ue=H[te],Ce=de.start+de.count,fe=$e(Ue.start,_.width,4),ze=$e(de.start,_.width,4);Ue.start<=Ce+1&&fe===ze&&$e(Ue.start+Ue.count-1,_.width,4)===fe?de.count=Math.max(de.count,Ue.start+Ue.count-de.start):(++Ae,H[Ae]=Ue)}H.length=Ae+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let te=0,de=H.length;te<de;te++){let Ue=H[te],Ce=Math.floor(Ue.start/4),fe=Math.ceil(Ue.count/4),ze=Ce%_.width,P=Math.floor(Ce/_.width),oe=fe,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,ze,P,oe,ce,z,V,_.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function Z(E,_,z){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);let J=je(E,_),H=_.source;t.bindTexture(V,E.__webglTexture,i.TEXTURE0+z);let Ae=n.get(H);if(H.version!==Ae.__version||J===!0){t.activeTexture(i.TEXTURE0+z);let le=et.getPrimaries(et.workingColorSpace),Me=_.colorSpace===ii?null:et.getPrimaries(_.colorSpace),ge=_.colorSpace===ii||le===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let te=x(_.image,!1,s.maxTextureSize);te=Qe(_,te);let de=r.convert(_.format,_.colorSpace),Ue=r.convert(_.type),Ce=v(_.internalFormat,de,Ue,_.colorSpace,_.isVideoTexture);Ge(V,_);let fe,ze=_.mipmaps,P=_.isVideoTexture!==!0,oe=Ae.__version===void 0||J===!0,ce=H.dataReady,we=T(_,te);if(_.isDepthTexture)Ce=y(_.format===Ns,_.type),oe&&(P?t.texStorage2D(i.TEXTURE_2D,1,Ce,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,de,Ue,null));else if(_.isDataTexture)if(ze.length>0){P&&oe&&t.texStorage2D(i.TEXTURE_2D,we,Ce,ze[0].width,ze[0].height);for(let re=0,$=ze.length;re<$;re++)fe=ze[re],P?ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,fe.width,fe.height,de,Ue,fe.data):t.texImage2D(i.TEXTURE_2D,re,Ce,fe.width,fe.height,0,de,Ue,fe.data);_.generateMipmaps=!1}else P?(oe&&t.texStorage2D(i.TEXTURE_2D,we,Ce,te.width,te.height),ce&&Ze(_,te,de,Ue)):t.texImage2D(i.TEXTURE_2D,0,Ce,te.width,te.height,0,de,Ue,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ce,ze[0].width,ze[0].height,te.depth);for(let re=0,$=ze.length;re<$;re++)if(fe=ze[re],_.format!==Mn)if(de!==null)if(P){if(ce)if(_.layerUpdates.size>0){let Te=Jl(fe.width,fe.height,_.format,_.type);for(let Ve of _.layerUpdates){let ot=fe.data.subarray(Ve*Te/fe.data.BYTES_PER_ELEMENT,(Ve+1)*Te/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Ve,fe.width,fe.height,1,de,ot)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,fe.width,fe.height,te.depth,de,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Ce,fe.width,fe.height,te.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,fe.width,fe.height,te.depth,de,Ue,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Ce,fe.width,fe.height,te.depth,0,de,Ue,fe.data)}else{P&&oe&&t.texStorage2D(i.TEXTURE_2D,we,Ce,ze[0].width,ze[0].height);for(let re=0,$=ze.length;re<$;re++)fe=ze[re],_.format!==Mn?de!==null?P?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,fe.width,fe.height,de,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Ce,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,fe.width,fe.height,de,Ue,fe.data):t.texImage2D(i.TEXTURE_2D,re,Ce,fe.width,fe.height,0,de,Ue,fe.data)}else if(_.isDataArrayTexture)if(P){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Ce,te.width,te.height,te.depth),ce)if(_.layerUpdates.size>0){let re=Jl(te.width,te.height,_.format,_.type);for(let $ of _.layerUpdates){let Te=te.data.subarray($*re/te.data.BYTES_PER_ELEMENT,($+1)*re/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,te.width,te.height,1,de,Ue,Te)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,Ue,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,te.width,te.height,te.depth,0,de,Ue,te.data);else if(_.isData3DTexture)P?(oe&&t.texStorage3D(i.TEXTURE_3D,we,Ce,te.width,te.height,te.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,Ue,te.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,te.width,te.height,te.depth,0,de,Ue,te.data);else if(_.isFramebufferTexture){if(oe)if(P)t.texStorage2D(i.TEXTURE_2D,we,Ce,te.width,te.height);else{let re=te.width,$=te.height;for(let Te=0;Te<we;Te++)t.texImage2D(i.TEXTURE_2D,Te,Ce,re,$,0,de,Ue,null),re>>=1,$>>=1}}else if(ze.length>0){if(P&&oe){let re=st(ze[0]);t.texStorage2D(i.TEXTURE_2D,we,Ce,re.width,re.height)}for(let re=0,$=ze.length;re<$;re++)fe=ze[re],P?ce&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,de,Ue,fe):t.texImage2D(i.TEXTURE_2D,re,Ce,de,Ue,fe);_.generateMipmaps=!1}else if(P){if(oe){let re=st(te);t.texStorage2D(i.TEXTURE_2D,we,Ce,re.width,re.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ue,te)}else t.texImage2D(i.TEXTURE_2D,0,Ce,de,Ue,te);m(_)&&p(V),Ae.__version=H.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ne(E,_,z){if(_.image.length!==6)return;let V=je(E,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let H=n.get(J);if(J.version!==H.__version||V===!0){t.activeTexture(i.TEXTURE0+z);let Ae=et.getPrimaries(et.workingColorSpace),le=_.colorSpace===ii?null:et.getPrimaries(_.colorSpace),Me=_.colorSpace===ii||Ae===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ge=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!ge&&!te?de[$]=x(_.image[$],!0,s.maxCubemapSize):de[$]=te?_.image[$].image:_.image[$],de[$]=Qe(_,de[$]);let Ue=de[0],Ce=r.convert(_.format,_.colorSpace),fe=r.convert(_.type),ze=v(_.internalFormat,Ce,fe,_.colorSpace),P=_.isVideoTexture!==!0,oe=H.__version===void 0||V===!0,ce=J.dataReady,we=T(_,Ue);Ge(i.TEXTURE_CUBE_MAP,_);let re;if(ge){P&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ze,Ue.width,Ue.height);for(let $=0;$<6;$++){re=de[$].mipmaps;for(let Te=0;Te<re.length;Te++){let Ve=re[Te];_.format!==Mn?Ce!==null?P?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,0,0,Ve.width,Ve.height,Ce,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,ze,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,0,0,Ve.width,Ve.height,Ce,fe,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te,ze,Ve.width,Ve.height,0,Ce,fe,Ve.data)}}}else{if(re=_.mipmaps,P&&oe){re.length>0&&we++;let $=st(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ze,$.width,$.height)}for(let $=0;$<6;$++)if(te){P?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,Ce,fe,de[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,de[$].width,de[$].height,0,Ce,fe,de[$].data);for(let Te=0;Te<re.length;Te++){let ot=re[Te].image[$].image;P?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,0,0,ot.width,ot.height,Ce,fe,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,ze,ot.width,ot.height,0,Ce,fe,ot.data)}}else{P?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce,fe,de[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,Ce,fe,de[$]);for(let Te=0;Te<re.length;Te++){let Ve=re[Te];P?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,0,0,Ce,fe,Ve.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Te+1,ze,Ce,fe,Ve.image[$])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),H.__version=J.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function xe(E,_,z,V,J,H){let Ae=r.convert(z.format,z.colorSpace),le=r.convert(z.type),Me=v(z.internalFormat,Ae,le,z.colorSpace),ge=n.get(_),te=n.get(z);if(te.__renderTarget=_,!ge.__hasExternalTextures){let de=Math.max(1,_.width>>H),Ue=Math.max(1,_.height>>H);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,H,Me,de,Ue,_.depth,0,Ae,le,null):t.texImage2D(J,H,Me,de,Ue,0,Ae,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,J,te.__webglTexture,0,Oe(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,J,te.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(E,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),_.depthBuffer){let V=_.depthTexture,J=V&&V.isDepthTexture?V.type:null,H=y(_.stencilBuffer,J),Ae=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Oe(_);pe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,H,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,H,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,H,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,E)}else{let V=_.textures;for(let J=0;J<V.length;J++){let H=V[J],Ae=r.convert(H.format,H.colorSpace),le=r.convert(H.type),Me=v(H.internalFormat,Ae,le,H.colorSpace),ge=Oe(_);z&&pe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,Me,_.width,_.height):pe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,Me,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Me,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(_.depthTexture);V.__renderTarget=_,(!V.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let J=V.__webglTexture,H=Oe(_);if(_.depthTexture.format===As)pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Ns)pe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function K(E){let _=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let V=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",J)};V.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=V}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let V=E.texture.mipmaps;V&&V.length>0?Q(_.__webglFramebuffer[0],E):Q(_.__webglFramebuffer,E)}else if(z){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),se(_.__webglDepthbuffer[V],E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}else{let V=E.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),se(_.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(E,_,z){let V=n.get(E);_!==void 0&&xe(V.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&K(E)}function C(E){let _=E.texture,z=n.get(E),V=n.get(_);E.addEventListener("dispose",R);let J=E.textures,H=E.isWebGLCubeRenderTarget===!0,Ae=J.length>1;if(Ae||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,a.memory.textures++),H){z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[le]=[];for(let Me=0;Me<_.mipmaps.length;Me++)z.__webglFramebuffer[le][Me]=i.createFramebuffer()}else z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let le=0;le<_.mipmaps.length;le++)z.__webglFramebuffer[le]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let le=0,Me=J.length;le<Me;le++){let ge=n.get(J[le]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&pe(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){let Me=J[le];z.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[le]);let ge=r.convert(Me.format,Me.colorSpace),te=r.convert(Me.type),de=v(Me.internalFormat,ge,te,Me.colorSpace,E.isXRRenderTarget===!0),Ue=Oe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,de,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,z.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),se(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,_);for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)xe(z.__webglFramebuffer[le][Me],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me);else xe(z.__webglFramebuffer[le],E,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let le=0,Me=J.length;le<Me;le++){let ge=J[le],te=n.get(ge),de=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(de=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),Ge(de,ge),xe(z.__webglFramebuffer,E,ge,i.COLOR_ATTACHMENT0+le,de,0),m(ge)&&p(de)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,V.__webglTexture),Ge(le,_),_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)xe(z.__webglFramebuffer[Me],E,_,i.COLOR_ATTACHMENT0,le,Me);else xe(z.__webglFramebuffer,E,_,i.COLOR_ATTACHMENT0,le,0);m(_)&&p(le),t.unbindTexture()}E.depthBuffer&&K(E)}function He(E){let _=E.textures;for(let z=0,V=_.length;z<V;z++){let J=_[z];if(m(J)){let H=w(E),Ae=n.get(J).__webglTexture;t.bindTexture(H,Ae),p(H),t.unbindTexture()}}}let be=[],Ie=[];function he(E){if(E.samples>0){if(pe(E)===!1){let _=E.textures,z=E.width,V=E.height,J=i.COLOR_BUFFER_BIT,H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(E),le=_.length>1;if(le)for(let ge=0;ge<_.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Me=E.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ge=0;ge<_.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);let te=n.get(_[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,z,V,0,0,z,V,J,i.NEAREST),l===!0&&(be.length=0,Ie.length=0,be.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.resolveDepthBuffer===!1&&(be.push(H),Ie.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let ge=0;ge<_.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);let te=n.get(_[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let _=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Oe(E){return Math.min(s.maxSamples,E.samples)}function pe(E){let _=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function De(E){let _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Qe(E,_){let z=E.colorSpace,V=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==Gi&&z!==ii&&(et.getTransfer(z)===lt?(V!==Mn||J!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function st(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=F,this.rebindTextures=ye,this.setupRenderTarget=C,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=pe}function yg(i,e){function t(n,s=ii){let r,a=et.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Ds)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===Vl)return i.RGB;if(n===Mn)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Zo)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Hl)return i.RG;if(n===Ko)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===xr||n===_r||n===vr||n===yr)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Qo||n===ea||n===ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===fa||n===ua||n===da||n===pa||n===ma||n===ga||n===xa||n===_a)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===aa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===va||n===ya||n===Ma)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===va)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sa||n===ba||n===wa||n===Ta)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:Mg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new lc,p={},w=t.getContextAttributes(),v=null,y=null,T=[],I=[],R=new it,U=null,b=new Wt;b.viewport=new pt;let M=new Wt;M.viewport=new pt;let A=[b,M],L=new Uo,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=T[Z];return ne===void 0&&(ne=new Ps,T[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=T[Z];return ne===void 0&&(ne=new Ps,T[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=T[Z];return ne===void 0&&(ne=new Ps,T[Z]=ne),ne.getHandSpace()};function Y(Z){let ne=I.indexOf(Z.inputSource);if(ne===-1)return;let xe=T[ne];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,c||a),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<T.length;Z++){let ne=I[Z];ne!==null&&(I[Z]=null,T[Z].disconnect(ne))}B=null,k=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(v),u=null,d=null,f=null,s=null,y=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",q),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,se=null,Q=null;w.depth&&(Q=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=w.stencil?Ns:As,se=w.stencil?Us:Si);let K={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(K),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new vn(d.textureWidth,d.textureHeight,{format:Mn,type:Fn,depthTexture:new ur(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new vn(u.framebufferWidth,u.framebufferHeight,{format:Mn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let ne=0;ne<Z.removed.length;ne++){let xe=Z.removed[ne],se=I.indexOf(xe);se>=0&&(I[se]=null,T[se].disconnect(xe))}for(let ne=0;ne<Z.added.length;ne++){let xe=Z.added[ne],se=I.indexOf(xe);if(se===-1){for(let K=0;K<T.length;K++)if(K>=I.length){I.push(xe),se=K;break}else if(I[K]===null){I[K]=xe,se=K;break}if(se===-1)break}let Q=T[se];Q&&Q.connect(xe)}}let F=new G,ie=new G;function ee(Z,ne,xe){F.setFromMatrixPosition(ne.matrixWorld),ie.setFromMatrixPosition(xe.matrixWorld);let se=F.distanceTo(ie),Q=ne.projectionMatrix.elements,K=xe.projectionMatrix.elements,ye=Q[14]/(Q[10]-1),C=Q[14]/(Q[10]+1),He=(Q[9]+1)/Q[5],be=(Q[9]-1)/Q[5],Ie=(Q[8]-1)/Q[0],he=(K[8]+1)/K[0],Oe=ye*Ie,pe=ye*he,De=se/(-Ie+he),Qe=De*-Ie;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Qe),Z.translateZ(De),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Q[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let st=ye+De,E=C+De,_=Oe-Qe,z=pe+(se-Qe),V=He*C/E*st,J=be*C/E*st;Z.projectionMatrix.makePerspective(_,z,V,J,st,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function _e(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,xe=Z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),L.near=M.near=b.near=ne,L.far=M.far=b.far=xe,(B!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,k=L.far),L.layers.mask=Z.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let se=Z.parent,Q=L.cameras;_e(L,se);for(let K=0;K<Q.length;K++)_e(Q[K],se);Q.length===2?ee(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),Ge(Z,L,se)};function Ge(Z,ne,xe){xe===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=po*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let je=null;function $e(Z,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){let xe=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let se=!1;xe.length!==L.cameras.length&&(L.cameras.length=0,se=!0);for(let C=0;C<xe.length;C++){let He=xe[C],be=null;if(u!==null)be=u.getViewport(He);else{let he=f.getViewSubImage(d,He);be=he.viewport,C===0&&(e.setRenderTargetTextures(y,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(y))}let Ie=A[C];Ie===void 0&&(Ie=new Wt,Ie.layers.enable(C),Ie.viewport=new pt,A[C]=Ie),Ie.matrix.fromArray(He.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(He.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(be.x,be.y,be.width,be.height),C===0&&(L.matrix.copy(Ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),se===!0&&L.cameras.push(Ie)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let C=f.getDepthInformation(xe[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Q&&Q.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let C=0;C<xe.length;C++){let He=xe[C].camera;if(He){let be=p[He];be||(be=new dr,p[He]=be);let Ie=f.getCameraImage(He);be.sourceTexture=Ie}}}}for(let xe=0;xe<T.length;xe++){let se=I[xe],Q=T[xe];se!==null&&Q!==void 0&&Q.update(se,ne,c||a)}je&&je(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Ze=new Mf;Ze.setAnimationLoop($e),this.setAnimationLoop=function(Z){je=Z},this.dispose=function(){}}},ji=new Dn,bg=new ut;function wg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ql(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),v=w.envMap,y=w.envMapRotation;v&&(m.envMap.value=v,ji.copy(y),ji.x*=-1,ji.y*=-1,ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(ji)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let y=v.program;n.uniformBlockBinding(w,y)}function c(w,v){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(w,T);let I=e.render.frame;r[w.id]!==I&&(d(w),r[w.id]=I)}function h(w){let v=f();w.__bindingPointIndex=v;let y=i.createBuffer(),T=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=s[w.id],y=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let I=0,R=y.length;I<R;I++){let U=Array.isArray(y[I])?y[I]:[y[I]];for(let b=0,M=U.length;b<M;b++){let A=U[b];if(u(A,I,b,T)===!0){let L=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],k=0;for(let Y=0;Y<B.length;Y++){let q=B[Y],j=x(q);typeof q=="number"||typeof q=="boolean"?(A.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,L+k,A.__data)):q.isMatrix3?(A.__data[0]=q.elements[0],A.__data[1]=q.elements[1],A.__data[2]=q.elements[2],A.__data[3]=0,A.__data[4]=q.elements[3],A.__data[5]=q.elements[4],A.__data[6]=q.elements[5],A.__data[7]=0,A.__data[8]=q.elements[6],A.__data[9]=q.elements[7],A.__data[10]=q.elements[8],A.__data[11]=0):(q.toArray(A.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,v,y,T){let I=w.value,R=v+"_"+y;if(T[R]===void 0)return typeof I=="number"||typeof I=="boolean"?T[R]=I:T[R]=I.clone(),!0;{let U=T[R];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return T[R]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function g(w){let v=w.uniforms,y=0,T=16;for(let R=0,U=v.length;R<U;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,A=b.length;M<A;M++){let L=b[M],B=Array.isArray(L.value)?L.value:[L.value];for(let k=0,Y=B.length;k<Y;k++){let q=B[k],j=x(q),F=y%T,ie=F%j.boundary,ee=F+ie;y+=ie,ee!==0&&T-ee<j.storage&&(y+=T-ee),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=j.storage}}}let I=y%T;return I>0&&(y+=T-I),w.__size=y,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ia=class{constructor(e={}){let{canvas:t=qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=hn;let I=0,R=0,U=null,b=-1,M=null,A=new pt,L=new pt,B=null,k=new rt(0),Y=0,q=t.width,j=t.height,F=1,ie=null,ee=null,_e=new pt(0,0,q,j),Ge=new pt(0,0,q,j),je=!1,$e=new fr,Ze=!1,Z=!1,ne=new ut,xe=new G,se=new pt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ye(){return U===null?F:1}let C=n;function He(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",re,!1),C===null){let N="webgl2";if(C=He(N,S),C===null)throw He(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let be,Ie,he,Oe,pe,De,Qe,st,E,_,z,V,J,H,Ae,le,Me,ge,te,de,Ue,Ce,fe,ze;function P(){be=new Gm(C),be.init(),Ce=new yg(C,be),Ie=new Fm(C,be,e,Ce),he=new _g(C,be),Ie.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Oe=new qm(C),pe=new rg,De=new vg(C,be,he,pe,Ie,Ce,Oe),Qe=new Bm(y),st=new Hm(y),E=new ju(C),fe=new Um(C,E),_=new Wm(C,E,Oe,fe),z=new Zm(C,_,E,Oe),te=new Ym(C,Ie,De),le=new Om(pe),V=new sg(y,Qe,st,be,Ie,fe,le),J=new wg(y,pe),H=new ag,Ae=new dg(be),ge=new Dm(y,Qe,st,he,z,u,l),Me=new gg(y,z,Ie),ze=new Tg(C,Oe,Ie,he),de=new Nm(C,be,Oe),Ue=new Xm(C,be,Oe),Oe.programs=V.programs,y.capabilities=Ie,y.extensions=be,y.properties=pe,y.renderLists=H,y.shadowMap=Me,y.state=he,y.info=Oe}P();let oe=new cc(y,C);this.xr=oe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(S){S!==void 0&&(F=S,this.setSize(q,j,!1))},this.getSize=function(S){return S.set(q,j)},this.setSize=function(S,N,W=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,j=N,t.width=Math.floor(S*F),t.height=Math.floor(N*F),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(q*F,j*F).floor()},this.setDrawingBufferSize=function(S,N,W){q=S,j=N,F=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,N,W,X){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,N,W,X),he.viewport(A.copy(_e).multiplyScalar(F).round())},this.getScissor=function(S){return S.copy(Ge)},this.setScissor=function(S,N,W,X){S.isVector4?Ge.set(S.x,S.y,S.z,S.w):Ge.set(S,N,W,X),he.scissor(L.copy(Ge).multiplyScalar(F).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(S){he.setScissorTest(je=S)},this.setOpaqueSort=function(S){ie=S},this.setTransparentSort=function(S){ee=S},this.getClearColor=function(S){return S.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let X=0;if(S){let O=!1;if(U!==null){let ae=U.texture.format;O=ae===$o||ae===Ko||ae===Jo}if(O){let ae=U.texture.type,me=ae===Fn||ae===Si||ae===Ls||ae===Us||ae===qo||ae===Yo,Re=ge.getClearColor(),Se=ge.getClearAlpha(),Be=Re.r,ke=Re.g,Ne=Re.b;me?(g[0]=Be,g[1]=ke,g[2]=Ne,g[3]=Se,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Be,x[1]=ke,x[2]=Ne,x[3]=Se,C.clearBufferiv(C.COLOR,0,x))}else X|=C.COLOR_BUFFER_BIT}N&&(X|=C.DEPTH_BUFFER_BIT),W&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",re,!1),ge.dispose(),H.dispose(),Ae.dispose(),pe.dispose(),Qe.dispose(),st.dispose(),z.dispose(),fe.dispose(),ze.dispose(),V.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Rn),oe.removeEventListener("sessionend",yc),Ri.stop()};function ce(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=Oe.autoReset,N=Me.enabled,W=Me.autoUpdate,X=Me.needsUpdate,O=Me.type;P(),Oe.autoReset=S,Me.enabled=N,Me.autoUpdate=W,Me.needsUpdate=X,Me.type=O}function re(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $(S){let N=S.target;N.removeEventListener("dispose",$),Te(N)}function Te(S){Ve(S),pe.remove(S)}function Ve(S){let N=pe.get(S).programs;N!==void 0&&(N.forEach(function(W){V.releaseProgram(W)}),S.isShaderMaterial&&V.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,X,O,ae){N===null&&(N=Q);let me=O.isMesh&&O.matrixWorld.determinant()<0,Re=su(S,N,W,X,O);he.setMaterial(X,me);let Se=W.index,Be=1;if(X.wireframe===!0){if(Se=_.getWireframeAttribute(W),Se===void 0)return;Be=2}let ke=W.drawRange,Ne=W.attributes.position,Ye=ke.start*Be,ct=(ke.start+ke.count)*Be;ae!==null&&(Ye=Math.max(Ye,ae.start*Be),ct=Math.min(ct,(ae.start+ae.count)*Be)),Se!==null?(Ye=Math.max(Ye,0),ct=Math.min(ct,Se.count)):Ne!=null&&(Ye=Math.max(Ye,0),ct=Math.min(ct,Ne.count));let Et=ct-Ye;if(Et<0||Et===1/0)return;fe.setup(O,X,Re,W,Se);let mt,ht=de;if(Se!==null&&(mt=E.get(Se),ht=Ue,ht.setIndex(mt)),O.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*ye()),ht.setMode(C.LINES)):ht.setMode(C.TRIANGLES);else if(O.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),he.setLineWidth(Fe*ye()),O.isLineSegments?ht.setMode(C.LINES):O.isLineLoop?ht.setMode(C.LINE_LOOP):ht.setMode(C.LINE_STRIP)}else O.isPoints?ht.setMode(C.POINTS):O.isSprite&&ht.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Fe=O._multiDrawStarts,vt=O._multiDrawCounts,tt=O._multiDrawCount,rn=Se?E.get(Se).bytesPerElement:1,ls=pe.get(X).currentProgram.getUniforms();for(let on=0;on<tt;on++)ls.setValue(C,"_gl_DrawID",on),ht.render(Fe[on]/rn,vt[on])}else if(O.isInstancedMesh)ht.renderInstances(Ye,Et,O.count);else if(W.isInstancedBufferGeometry){let Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,vt=Math.min(W.instanceCount,Fe);ht.renderInstances(Ye,Et,vt)}else ht.render(Ye,Et)};function ot(S,N,W){S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=$t,S.needsUpdate=!0,Br(S,N,W),S.side=$n,S.needsUpdate=!0,Br(S,N,W),S.side=sn):Br(S,N,W)}this.compile=function(S,N,W=null){W===null&&(W=S),p=Ae.get(W),p.init(N),v.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==W&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ae=O.material;if(ae)if(Array.isArray(ae))for(let me=0;me<ae.length;me++){let Re=ae[me];ot(Re,W,O),X.add(Re)}else ot(ae,W,O),X.add(ae)}),p=v.pop(),X},this.compileAsync=function(S,N,W=null){let X=this.compile(S,N,W);return new Promise(O=>{function ae(){if(X.forEach(function(me){pe.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){O(S);return}setTimeout(ae,10)}be.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let at=null;function Hn(S){at&&at(S)}function Rn(){Ri.stop()}function yc(){Ri.start()}let Ri=new Mf;Ri.setAnimationLoop(Hn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(S){at=S,oe.setAnimationLoop(S),S===null?Ri.stop():Ri.start()},oe.addEventListener("sessionstart",Rn),oe.addEventListener("sessionend",yc),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,U),p=Ae.get(S,v.length),p.init(N),v.push(p),ne.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$e.setFromProjectionMatrix(ne,Tn,N.reversedDepth),Z=this.localClippingEnabled,Ze=le.init(this.clippingPlanes,Z),m=H.get(S,w.length),m.init(),w.push(m),oe.enabled===!0&&oe.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&Za(ae,N,-1/0,y.sortObjects)}Za(S,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,ee),K=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,K&&ge.addToRenderList(m,S),this.info.render.frame++,Ze===!0&&le.beginShadows();let W=p.state.shadowsArray;Me.render(W,S,N),Ze===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ae=N.cameras;if(O.length>0)for(let me=0,Re=ae.length;me<Re;me++){let Se=ae[me];Sc(X,O,S,Se)}K&&ge.render(S);for(let me=0,Re=ae.length;me<Re;me++){let Se=ae[me];Mc(m,S,Se,Se.viewport)}}else O.length>0&&Sc(X,O,S,N),K&&ge.render(S),Mc(m,S,N);U!==null&&R===0&&(De.updateMultisampleRenderTarget(U),De.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(y,S,N),fe.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],Ze===!0&&le.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Za(S,N,W,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$e.intersectsSprite(S)){X&&se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let me=z.update(S),Re=S.material;Re.visible&&m.push(S,me,Re,W,se.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$e.intersectsObject(S))){let me=z.update(S),Re=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),se.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),se.copy(me.boundingSphere.center)),se.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray(Re)){let Se=me.groups;for(let Be=0,ke=Se.length;Be<ke;Be++){let Ne=Se[Be],Ye=Re[Ne.materialIndex];Ye&&Ye.visible&&m.push(S,me,Ye,W,se.z,Ne)}}else Re.visible&&m.push(S,me,Re,W,se.z,null)}}let ae=S.children;for(let me=0,Re=ae.length;me<Re;me++)Za(ae[me],N,W,X)}function Mc(S,N,W,X){let O=S.opaque,ae=S.transmissive,me=S.transparent;p.setupLightsView(W),Ze===!0&&le.setGlobalState(y.clippingPlanes,W),X&&he.viewport(A.copy(X)),O.length>0&&Or(O,N,W),ae.length>0&&Or(ae,N,W),me.length>0&&Or(me,N,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Sc(S,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Ds:Fn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let ae=p.state.transmissionRenderTarget[X.id],me=X.viewport||A;ae.setSize(me.z*y.transmissionResolutionScale,me.w*y.transmissionResolutionScale);let Re=y.getRenderTarget(),Se=y.getActiveCubeFace(),Be=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(k),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),K&&ge.render(W);let ke=y.toneMapping;y.toneMapping=ni;let Ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Ze===!0&&le.setGlobalState(y.clippingPlanes,X),Or(S,W,X),De.updateMultisampleRenderTarget(ae),De.updateRenderTargetMipmap(ae),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ct=0,Et=N.length;ct<Et;ct++){let mt=N[ct],ht=mt.object,Fe=mt.geometry,vt=mt.material,tt=mt.group;if(vt.side===sn&&ht.layers.test(X.layers)){let rn=vt.side;vt.side=$t,vt.needsUpdate=!0,bc(ht,W,X,Fe,vt,tt),vt.side=rn,vt.needsUpdate=!0,Ye=!0}}Ye===!0&&(De.updateMultisampleRenderTarget(ae),De.updateRenderTargetMipmap(ae))}y.setRenderTarget(Re,Se,Be),y.setClearColor(k,Y),Ne!==void 0&&(X.viewport=Ne),y.toneMapping=ke}function Or(S,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ae=S.length;O<ae;O++){let me=S[O],Re=me.object,Se=me.geometry,Be=me.group,ke=me.material;ke.allowOverride===!0&&X!==null&&(ke=X),Re.layers.test(W.layers)&&bc(Re,N,W,Se,ke,Be)}}function bc(S,N,W,X,O,ae){S.onBeforeRender(y,N,W,X,O,ae),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(y,N,W,X,S,ae),O.transparent===!0&&O.side===sn&&O.forceSinglePass===!1?(O.side=$t,O.needsUpdate=!0,y.renderBufferDirect(W,N,X,O,S,ae),O.side=$n,O.needsUpdate=!0,y.renderBufferDirect(W,N,X,O,S,ae),O.side=sn):y.renderBufferDirect(W,N,X,O,S,ae),S.onAfterRender(y,N,W,X,O,ae)}function Br(S,N,W){N.isScene!==!0&&(N=Q);let X=pe.get(S),O=p.state.lights,ae=p.state.shadowsArray,me=O.state.version,Re=V.getParameters(S,O.state,ae,N,W),Se=V.getProgramCacheKey(Re),Be=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?st:Qe).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Be===void 0&&(S.addEventListener("dispose",$),Be=new Map,X.programs=Be);let ke=Be.get(Se);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===me)return Tc(S,Re),ke}else Re.uniforms=V.getUniforms(S),S.onBeforeCompile(Re,y),ke=V.acquireProgram(Re,Se),Be.set(Se,ke),X.uniforms=Re.uniforms;let Ne=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=le.uniform),Tc(S,Re),X.needsLights=ou(S),X.lightsStateVersion=me,X.needsLights&&(Ne.ambientLightColor.value=O.state.ambient,Ne.lightProbe.value=O.state.probe,Ne.directionalLights.value=O.state.directional,Ne.directionalLightShadows.value=O.state.directionalShadow,Ne.spotLights.value=O.state.spot,Ne.spotLightShadows.value=O.state.spotShadow,Ne.rectAreaLights.value=O.state.rectArea,Ne.ltc_1.value=O.state.rectAreaLTC1,Ne.ltc_2.value=O.state.rectAreaLTC2,Ne.pointLights.value=O.state.point,Ne.pointLightShadows.value=O.state.pointShadow,Ne.hemisphereLights.value=O.state.hemi,Ne.directionalShadowMap.value=O.state.directionalShadowMap,Ne.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ne.spotShadowMap.value=O.state.spotShadowMap,Ne.spotLightMatrix.value=O.state.spotLightMatrix,Ne.spotLightMap.value=O.state.spotLightMap,Ne.pointShadowMap.value=O.state.pointShadowMap,Ne.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function wc(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=zs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Tc(S,N){let W=pe.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function su(S,N,W,X,O){N.isScene!==!0&&(N=Q),De.resetTextureUnits();let ae=N.fog,me=X.isMeshStandardMaterial?N.environment:null,Re=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Gi,Se=(X.isMeshStandardMaterial?st:Qe).get(X.envMap||me),Be=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ne=!!W.morphAttributes.position,Ye=!!W.morphAttributes.normal,ct=!!W.morphAttributes.color,Et=ni;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Et=y.toneMapping);let mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=mt!==void 0?mt.length:0,Fe=pe.get(X),vt=p.state.lights;if(Ze===!0&&(Z===!0||S!==M)){let Zt=S===M&&X.id===b;le.setState(X,S,Zt)}let tt=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==vt.state.version||Fe.outputColorSpace!==Re||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==Se||X.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==Be||Fe.vertexTangents!==ke||Fe.morphTargets!==Ne||Fe.morphNormals!==Ye||Fe.morphColors!==ct||Fe.toneMapping!==Et||Fe.morphTargetsCount!==ht)&&(tt=!0):(tt=!0,Fe.__version=X.version);let rn=Fe.currentProgram;tt===!0&&(rn=Br(X,N,O));let ls=!1,on=!1,Xs=!1,yt=rn.getUniforms(),mn=Fe.uniforms;if(he.useProgram(rn.program)&&(ls=!0,on=!0,Xs=!0),X.id!==b&&(b=X.id,on=!0),ls||M!==S){he.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),yt.setValue(C,"projectionMatrix",S.projectionMatrix),yt.setValue(C,"viewMatrix",S.matrixWorldInverse);let Qt=yt.map.cameraPosition;Qt!==void 0&&Qt.setValue(C,xe.setFromMatrixPosition(S.matrixWorld)),Ie.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&yt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,on=!0,Xs=!0)}if(O.isSkinnedMesh){yt.setOptional(C,O,"bindMatrix"),yt.setOptional(C,O,"bindMatrixInverse");let Zt=O.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),yt.setValue(C,"boneTexture",Zt.boneTexture,De))}O.isBatchedMesh&&(yt.setOptional(C,O,"batchingTexture"),yt.setValue(C,"batchingTexture",O._matricesTexture,De),yt.setOptional(C,O,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",O._indirectTexture,De),yt.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",O._colorsTexture,De));let gn=W.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&te.update(O,W,rn),(on||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,yt.setValue(C,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(mn.envMap.value=Se,mn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),on&&(yt.setValue(C,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&ru(mn,Xs),ae&&X.fog===!0&&J.refreshFogUniforms(mn,ae),J.refreshMaterialUniforms(mn,X,F,j,p.state.transmissionRenderTarget[S.id]),zs.upload(C,wc(Fe),mn,De)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zs.upload(C,wc(Fe),mn,De),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&yt.setValue(C,"center",O.center),yt.setValue(C,"modelViewMatrix",O.modelViewMatrix),yt.setValue(C,"normalMatrix",O.normalMatrix),yt.setValue(C,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Zt=X.uniformsGroups;for(let Qt=0,Ja=Zt.length;Qt<Ja;Qt++){let Ii=Zt[Qt];ze.update(Ii,rn),ze.bind(Ii,rn)}}return rn}function ru(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ou(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,N,W){let X=pe.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),pe.get(S.texture).__webglTexture=N,pe.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=pe.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let au=C.createFramebuffer();this.setRenderTarget=function(S,N=0,W=0){U=S,I=N,R=W;let X=!0,O=null,ae=!1,me=!1;if(S){let Se=pe.get(S);if(Se.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)De.setupRenderTarget(S);else if(Se.__hasExternalTextures)De.rebindTextures(S,pe.get(S.texture).__webglTexture,pe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ne=S.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&pe.has(Ne)&&(S.width!==Ne.image.width||S.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(S)}}let Be=S.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(me=!0);let ke=pe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?O=ke[N][W]:O=ke[N],ae=!0):S.samples>0&&De.useMultisampledRTT(S)===!1?O=pe.get(S).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[W]:O=ke,A.copy(S.viewport),L.copy(S.scissor),B=S.scissorTest}else A.copy(_e).multiplyScalar(F).floor(),L.copy(Ge).multiplyScalar(F).floor(),B=je;if(W!==0&&(O=au),he.bindFramebuffer(C.FRAMEBUFFER,O)&&X&&he.drawBuffers(S,O),he.viewport(A),he.scissor(L),he.setScissorTest(B),ae){let Se=pe.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,W)}else if(me){let Se=N;for(let Be=0;Be<S.textures.length;Be++){let ke=pe.get(S.textures[Be]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Be,ke.__webglTexture,W,Se)}}else if(S!==null&&W!==0){let Se=pe.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(S,N,W,X,O,ae,me,Re=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){he.bindFramebuffer(C.FRAMEBUFFER,Se);try{let Be=S.textures[Re],ke=Be.format,Ne=Be.type;if(!Ie.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&W>=0&&W<=S.height-O&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),C.readPixels(N,W,X,O,Ce.convert(ke),Ce.convert(Ne),ae))}finally{let Be=U!==null?pe.get(U).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,X,O,ae,me,Re=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=pe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se)if(N>=0&&N<=S.width-X&&W>=0&&W<=S.height-O){he.bindFramebuffer(C.FRAMEBUFFER,Se);let Be=S.textures[Re],ke=Be.format,Ne=Be.type;if(!Ie.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ye),C.bufferData(C.PIXEL_PACK_BUFFER,ae.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),C.readPixels(N,W,X,O,Ce.convert(ke),Ce.convert(Ne),0);let ct=U!==null?pe.get(U).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,ct);let Et=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Yh(C,Et,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ye),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ae),C.deleteBuffer(Ye),C.deleteSync(Et),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let X=Math.pow(2,-W),O=Math.floor(S.image.width*X),ae=Math.floor(S.image.height*X),me=N!==null?N.x:0,Re=N!==null?N.y:0;De.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,me,Re,O,ae),he.unbindTexture()};let lu=C.createFramebuffer(),cu=C.createFramebuffer();this.copyTextureToTexture=function(S,N,W=null,X=null,O=0,ae=null){ae===null&&(O!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=O,O=0):ae=0);let me,Re,Se,Be,ke,Ne,Ye,ct,Et,mt=S.isCompressedTexture?S.mipmaps[ae]:S.image;if(W!==null)me=W.max.x-W.min.x,Re=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,ke=W.min.y,Ne=W.isBox3?W.min.z:0;else{let gn=Math.pow(2,-O);me=Math.floor(mt.width*gn),Re=Math.floor(mt.height*gn),S.isDataArrayTexture?Se=mt.depth:S.isData3DTexture?Se=Math.floor(mt.depth*gn):Se=1,Be=0,ke=0,Ne=0}X!==null?(Ye=X.x,ct=X.y,Et=X.z):(Ye=0,ct=0,Et=0);let ht=Ce.convert(N.format),Fe=Ce.convert(N.type),vt;N.isData3DTexture?(De.setTexture3D(N,0),vt=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(De.setTexture2DArray(N,0),vt=C.TEXTURE_2D_ARRAY):(De.setTexture2D(N,0),vt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let tt=C.getParameter(C.UNPACK_ROW_LENGTH),rn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),ls=C.getParameter(C.UNPACK_SKIP_PIXELS),on=C.getParameter(C.UNPACK_SKIP_ROWS),Xs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Be),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ne);let yt=S.isDataArrayTexture||S.isData3DTexture,mn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let gn=pe.get(S),Zt=pe.get(N),Qt=pe.get(gn.__renderTarget),Ja=pe.get(Zt.__renderTarget);he.bindFramebuffer(C.READ_FRAMEBUFFER,Qt.__webglFramebuffer),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ja.__webglFramebuffer);for(let Ii=0;Ii<Se;Ii++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(S).__webglTexture,O,Ne+Ii),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(N).__webglTexture,ae,Et+Ii)),C.blitFramebuffer(Be,ke,me,Re,Ye,ct,me,Re,C.DEPTH_BUFFER_BIT,C.NEAREST);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||pe.has(S)){let gn=pe.get(S),Zt=pe.get(N);he.bindFramebuffer(C.READ_FRAMEBUFFER,lu),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,cu);for(let Qt=0;Qt<Se;Qt++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,gn.__webglTexture,O,Ne+Qt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gn.__webglTexture,O),mn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Zt.__webglTexture,ae,Et+Qt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Zt.__webglTexture,ae),O!==0?C.blitFramebuffer(Be,ke,me,Re,Ye,ct,me,Re,C.COLOR_BUFFER_BIT,C.NEAREST):mn?C.copyTexSubImage3D(vt,ae,Ye,ct,Et+Qt,Be,ke,me,Re):C.copyTexSubImage2D(vt,ae,Ye,ct,Be,ke,me,Re);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else mn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(vt,ae,Ye,ct,Et,me,Re,Se,ht,Fe,mt.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(vt,ae,Ye,ct,Et,me,Re,Se,ht,mt.data):C.texSubImage3D(vt,ae,Ye,ct,Et,me,Re,Se,ht,Fe,mt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ae,Ye,ct,me,Re,ht,Fe,mt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ae,Ye,ct,mt.width,mt.height,ht,mt.data):C.texSubImage2D(C.TEXTURE_2D,ae,Ye,ct,me,Re,ht,Fe,mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,tt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ls),C.pixelStorei(C.UNPACK_SKIP_ROWS,on),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xs),ae===0&&N.generateMipmaps&&C.generateMipmap(vt),he.unbindTexture()},this.initRenderTarget=function(S){pe.get(S).__webglFramebuffer===void 0&&De.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?De.setTextureCube(S,0):S.isData3DTexture?De.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?De.setTexture2DArray(S,0):De.setTexture2D(S,0),he.unbindTexture()},this.resetState=function(){I=0,R=0,U=null,he.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Eg={oval:[[0,.02],[.09,.61],[.26,.89],[.5,1],[.74,.89],[.91,.61],[1,.02]],leg:[[0,.01],[.035,.6],[.09,.74],[.47,.89],[.81,1],[.94,.98],[1,.46]],sleeve:[[0,.63],[.05,.8],[.6,.95],[.78,1],[.91,.93],[.98,.56],[1,.02]],coat:[[0,.998],[.035,1],[.22,.976],[.45,.87],[.74,1],[.85,1.04],[.94,.92],[1,.41]],blouse:[[0,1],[.12,1.02],[.42,.76],[.69,.95],[.85,1],[.94,.89],[1,.39]],skirt:[[0,1],[.04,1],[.7,.78],[.89,.73],[1,.63]],boot:[[0,.69],[.12,.97],[.35,1],[.57,.98],[.76,.86,-.12],[.98,.72,-.39],[1,.34,-.38]],head:[[0,.33,.46],[.055,.58,.32],[.19,.78,.15],[.43,.98,.02],[.62,1,0],[.83,.94,-.02],[.97,.73,-.08],[1,.45,-.07]],fringe:[[0,.74,-.21],[.15,.96,-.07],[.43,1,0],[.74,.86,0],[.94,.55,0],[1,.09,0]],case:[[0,.8],[.1,.98],[.2,1],[.85,1],[.97,.91],[1,.67]]};function Ag(i){let e=Eg[i],t=i==="head"?24:i==="case"?8:12,n=new Un,s=[],r=[],a=[];for(let o=0;o<e.length;o++){let[l,c,h=0]=e[o];for(let f=0;f<=t;f++){let d=(f/t-.5)*gt,u=Math.cos(d),g=Math.sin(d),x=v=>i==="case"?Math.sign(v)*Math.pow(Math.abs(v),.32):v,m=x(g)*c,p=x(u)*c+h,w=l;if(i==="head"&&(p+=Math.max(u,0)**28*(o===3?.208:o===2?.06:.015)),i==="fringe"&&(w-=(Math.max(0,-u)*.99+.48*(1-u*u)+.15*Math.pow(Math.sin(3*d+.2),2))*(1-l),p+=u*.07*Math.sin(d*3+.4)*(1-l)),s.push(m,w-.5,p),r.push(.5+d*.278,1-l),o&&f){let v=o*(t+1)+f;a.push(v-t-2,v-t-1,v,v-t-2,v,v-1)}}}return n.setAttribute("position",new fn(s,3)),n.setAttribute("uv",new fn(r,2)),n.setIndex(a),n.computeVertexNormals(),n}function Rf(i,e){let t=new Map,n=new ut,s=[0,1,2,3].map(a=>{let o=Li["face"+a];return new pt(o.x/4096,o.y/Wn,o.w/4096,o.h/Wn)}),r=new qt({side:sn,uniforms:{sheet:{value:e},heads:{value:s}},vertexShader:`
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
 }`});return a=>{for(let[o,l]of t)l.mesh.count=0;for(let[o,l]of a.parts){if(!l.n)continue;let c=t.get(o);if(!c||c.cap<l.n){c&&(i.remove(c.mesh),c.mesh.dispose(),c.mesh.geometry.dispose());let d=2**Math.ceil(Math.log2(Math.max(32,l.n))),u=Ag(o),g=new ei(new Float32Array(d*4),4).setUsage(Fs);u.setAttribute("paint",g);let x=new Xi(u,r,d);x.frustumCulled=!1,x.instanceMatrix.setUsage(Fs),i.add(x),c={mesh:x,paint:g,cap:d},t.set(o,c)}let{mesh:h,paint:f}=c;h.count=l.n;for(let d=0;d<l.n;d++){let[u,g,x,m,p,w,v,y,T,I,R,U,b,M]=l[d];n.set(m,v,I,u,p,y,R,g,w,T,U,x,0,0,0,1),h.setMatrixAt(d,n),f.setXYZW(d,(b>>16)/255,(b>>8&255)/255,(b&255)/255,M)}h.instanceMatrix.needsUpdate=f.needsUpdate=!0}}}var Af=[15721166,12866627,2106679,9464920,12834783,14921308,2254438,6694970,4740472,15779244,15722719,3556160],Cf=[2168090,3154210,4269602,1577755,2431520],Cg=[15051651,14459e3,13470301,14524533];function La(i,e){return i.id=e,i.look=(e*7+Math.floor(e/7))%4,i.top=Af[(e*7+Math.floor(e/5))%Af.length],i.pants=[3155249,3555932,11770501,2897214,6058634][e%5],i.hair=Cf[e%Cf.length],i.face=Cg[i.look],i}function br(i,e,t,n,s){let{x:r,z:a,s:o,phase:l,top:c,pants:h,hair:f,face:d,look:u,id:g}=e,x=e.base||0,m=e.angle??(e.dir>0?0:Math.PI),p=Math.cos(m),w=Math.sin(m),v=u%2===0,y=v&&g%3!==0,T=t<15,I=t<7.5,R=!e.pose,U=e.pose==="photo",b=e.pose==="model",M=R?Math.sin(l):0,A=(R?.018:.012)*Math.sin(s*1.82+g)+(R?0:.018*Math.sin(g)),L=R?.028*Math.abs(M):A*.31,B=1+A*.24,k=v?.192:.226,Y=g%4===1,q=g%4?15524563:3221297,j=(se,Q,K)=>[r+o*(p*se+w*K),x+Q*o,a+o*(p*K-w*se)],F=Math.cos(n),ie=Math.sin(n);function ee(se,Q,K,ye,C,He,be,Ie,he=-1,Oe=null,pe=0){var de;let[De,Qe,st]=j(Q,K,ye),E=Math.cos(m+pe),_=0,z=-Math.sin(m+pe),V=0,J=He*o,H=0;if(Oe){let[Ue,Ce,fe]=j(...Oe);V=(Ue-De)*2,J=(Ce-Qe)*2,H=(fe-st)*2;let ze=(E*V+z*H)/Math.max(1e-5,V*V+J*J+H*H);E-=V*ze,_=-J*ze,z-=H*ze;let P=Math.hypot(E,_,z)||1;E/=P,_/=P,z/=P}if(!i.gpuPeople||t>21){let Ue=p*F-w*ie,Ce=Math.hypot(C*Ue,be*(w*F+p*ie))*o,fe=he>=0&&Ue>.59,ze=F,P=0,oe=ie;if(Oe){let Ve=V*F+H*ie,ot=Math.hypot(J,Ve)||1;ze*=J/ot,P=-Ve/ot,oe*=J/ot}let ce=se==="blouse"||se==="coat",re=.43*o*Math.hypot(be*Ue,C*(w*F+p*ie))+(se==="skirt"?.042:ce?.024:se==="fringe"?.037:0),$=Ce*(Oe?1.06:1),Te=fe?"portrait"+he:se==="skirt"?"skirtMask":ce?"torsoMask":se==="case"?"white":Oe?"sleeveMask":"roundMask";i.q(De-ie*re,Qe,st+F*re,ze*$,P*$,oe*$,-V,-J,-H,Te,fe?15457998:Ie);return}let Ae=Math.hypot(V,J,H)||1,le=C*o*.5,Me=be*o*.5/Ae,ge=i.parts.get(se);ge||(ge=[],ge.n=0,i.parts.set(se,ge));let te=ge[de=ge.n++]??(ge[de]=new Float32Array(14));te[0]=De,te[1]=Qe,te[2]=st,te[3]=E*le,te[4]=_*le,te[5]=z*le,te[6]=V,te[7]=J,te[8]=H,te[9]=(_*H-z*J)*Me,te[10]=(z*V-E*H)*Me,te[11]=(E*J-_*V)*Me,te[12]=Ie,te[13]=he}function _e(se,Q,K,ye,C,He=ye){ee(se,(Q[0]+K[0])/2,(Q[1]+K[1])/2,(Q[2]+K[2])/2,ye,0,He,C,-1,K)}i.floor(r,x+.052,a,1.18*o,1.05*o,"shade",16777215,.93),i.floor(r-.17,x+.048,a+.21,1.54*o,1.89*o,"shade",16777215,.44);let Ge=1.387+L,je=.909+L,$e=1.477+L;ee(v?"blouse":"coat",A,1.148+L,0,k*2,.622,.302*B,c),ee("oval",0,je-.008,0,v?.355:.35,.219,.246,y?c:h),y&&ee("skirt",0,.73+L,0,.536,.542,.398,g%2?c:h),T&&g%4===0&&ee("case",A,1.004+L,0,k*1.94,.038,.308,5847345),ee("oval",A,$e,0,.132,.216,.124,d);let Ze=R?A*10:Math.sin(s*.96+g)*.086;if(ee("head",A,1.609+L,.022,.175,.224,.204,d,u,null,Ze),ee("fringe",A,1.725+L,-.009,.209,.134,.25,f,-1,null,Ze),ee("oval",A,1.637+L,-.058,.203,.246,.184,f),v?(ee("oval",A,1.471+L,-.109,.237,.426,.163,f),g%3===0&&ee("oval",A,1.742+L,-.114,.132,.145,.146,f)):g%4===3&&(ee("fringe",A,1.741+L,0,.236,.106,.26,c),ee("oval",A,1.699+L,.128,.207,.022,.153,c)),T){if(g%7===2){for(let se of[-1,1])ee("case",A+se*.042,1.631+L,.116,.082,.046,.012,2367532);ee("case",A,1.641+L,.127,.035,.009,.009,13151350)}ee("oval",A,$e-.051,0,.204,.054,.182,g%3?c:15720122);for(let se of[-1,1])ee("oval",A+se*.092,1.601+L,0,.033,.061,.04,d),v&&ee("oval",A+se*.1,1.561+L,.015,.016,.031,.016,16764552),I&&v&&ee("oval",A+se*.093,1.56+L,-.027,.055,.271,.121,f);if(g%5===2)for(let se=0;se<5;se++)ee("oval",A,1.37+L-.088*se,.125,.014,.014,.012,15191955)}if(Y&&(ee("case",0,1.195+L,-.192,.332,.428,.194,2697266),ee("case",0,1.09+L,-.29,.27,.18,.075,5064265),T))for(let se of[-1,1])_e("case",[.153*se,1.054+L,.116],[.139*se,1.43+L,.09],.035,3221558,.058);let Z=(s*.151+g*.313)%1,ne=U?ft(Math.min((Z-.09)*5,(.93-Z)*6)):b?.5+.5*Math.sin(s*.7+g):0,xe;for(let se of[-1,1]){let Q=(R?.092:.119+.027*Math.sin(g*5))*se,K=se*M*(y?.208:.294)+(R?0:.084*Math.sin(g)*se),ye=R?Math.max(0,se*Math.cos(l))*.127:0,C=[Q,.082+ye,K],He=[Q,.48+ye*.46+L,y?K*.25+.018+ye*.27:K*.48+.041+ye*.69];if(y||_e("leg",[Q,He[1]-.056,He[2]],[.094*se,je+.035,0],v?.163:.177,h,.187),_e("leg",C,[Q,He[1]+.065,He[2]],y?.113:.148,y?d:h,y?.119:.16),ee("boot",Q,.071+ye,K+.055,.127,.137,.272,q),T){ee("oval",Q,.029+ye,K+.055,.134,.051,.285,14800839);let[De,,Qe]=j(...C);i.floor(De,x+.055,Qe,.39,.41,"shade",16777215,.7)}let be=k*se+A,Ie=[be,Ge,0],he=[be*1.14,1.101+L,-K*.52-.039],Oe=[be*1.125,.827+L,-K*.84+.072];if(U)he=[be*1.02,1.12+.213*ne,.148+.104*ne],Oe=[se*.055,1.209+.349*ne,.312+.139*ne],xe=[0,Oe[1]+.029,Oe[2]+.019];else if(e.pose==="relax"&&se===1)he=[.308,1.139,.022],Oe=[.177,.94,.102];else if(b&&se===1&&(he=[.337,1.167+.105*ne,.084],Oe=[.306,1.42+.11*ne,.14],T))for(let De of[-1,1])_e("sleeve",[.306+De*.015,Oe[1]+.026,.14],[.31+De*.04,Oe[1]+.11,.14],.018,d);let pe=v?.104:.124;if(_e("sleeve",he,[Ie[0],Ie[1]+.04,Ie[2]],pe*1.13,c),_e("leg",Oe,[he[0],he[1]+.036,he[2]],pe*.877,g%3===1?c:d),ee("oval",...Oe,.079,.115,.086,d),!U&&!b&&!Y&&se===1&&g%3===2){let[De,Qe,st]=Oe;if(ee("case",De+.052,Qe-.284,st,.178,.316,.335,g%2?14195023:15260362),T)for(let E of[-1,1])_e("case",[De+.05,Qe-.136,st+E*.089],Oe,.016,5320744)}}if(xe){let[se,Q,K]=xe;if(ee("case",se,Q,K,.097,.175,.024,1973032),ee("case",se,Q,K-.015,.086,.153,.005,7575741),ee("case",se,Q-.042,K-.018,.085,.054,.004,4345205),ee("oval",se,Q-.052,K-.021,.018,.018,.003,16772554),ee("oval",se+.018,Q+.056,K+.011,.033,.032,.016,3753810),Z>.56&&Z<.583){let[ye,C,He]=j(se,Q+.05,K+.039);i.sprite(ye,C,He,.7,.7,n,"halo",15923967,.84)}}}var Nt=6144,Ut=1024,If=Nt/gt,Da=i=>Nt/2+i*If;function Rg(i){let e=Pi(Nt,Ut),t=Jt(127),n=e.createLinearGradient(0,Ut,0,0);for(let[u,g]of[[0,"#ff9d66"],[.095,"#fc7e79"],[.18,"#ba6896"],[.3,"#6859a2"],[.48,"#283e82"],[.72,"#112450"],[1,"#101637"]])n.addColorStop(u,g);D(e,n,0,0,Nt,Ut);let s=Da(-.455);Ct(e,"#ffb563d6",s,Ut-76,550,.52),Ct(e,"#ffde8de3",s,Ut-90,210,.7),Je(e,"#fff5c2",s,Ut-137,39);for(let u=0;u<1450;u++)Je(e,"#fffdf0"+(t()>.85?"c9":"66"),t()*Nt,t()*(Ut-292),t()**3*1.35+.22);let r=Array.from({length:65536},()=>t()),a=u=>u*u*(3-2*u);function o(u,g){let x=u|0,m=g|0,p=a(u-x),w=a(g-m),v=(x&255)+((m&255)<<8),y=(x+1&255)+((m&255)<<8);return(1-w)*(r[v]*(1-p)+r[y]*p)+w*(r[v+256&65535]*(1-p)+r[y+256&65535]*p)}let l=Pi(Nt/2,Ut/2),c=l.createImageData(Nt/2,Ut/2);for(let u=50;u<Ut/2;u++)for(let g=0;g<Nt/2;g++){let x=g/145,m=u/36+.45*Math.sin(g/134)+.13*Math.sin(g/41),p=o(x,m)*.52+o(x*2,m*2)*.24+o(x*4,m*4)*.13+o(x*8,m*9)*.07+o(x*16,m*19)*.04,w=(u*Nt/2+g)*4,v=ft(1-(p-.53)*8)*ft((u-280)/165);c.data[w]=55+v*204,c.data[w+1]=48+v*97,c.data[w+2]=102+v*42,c.data[w+3]=ft((p-.49)*6)*ft((u-100)/190)*ft((512-u)/90)*195}l.putImageData(c,0,0),e.drawImage(l.canvas,0,0,Nt,Ut);for(let u=0;u<3;u++){let g=["#a66385","#6f507a","#433963"][u],x=0;for(let m=0;m<Nt;m+=2){x=x*.94+(t()-.5)*6;let p=Ut-(.73+.3*Math.cos(m/136))*(114+43*Math.sin(m/110)+31*Math.cos(m/47)-u*28)+x;D(e,g,m,p,2,Ut-p),u==2&&t()<.52&&D(e,"#ffbe7a",m,p+t()*60,1.35,1.13)}}let h=["#ffe89d","#d9edfc","#ffbb65","#b3dbff","#ff7556","#fbfcff"],f=["#ff2355","#71e4ff","#ffb63c","#2b91ff","#d76eff","#6cffcd"];function d(u,g,x,m=0,p=!1){let w=Ut-3,v=w-x,y=u+g,T=f[t()*f.length|0],I=p?"#453557":["#131e40","#241f41","#182745","#1d213d","#252944"][t()*5|0];D(e,I,u,v,g,x),D(e,"#688add33",u,v,g*.29,x),D(e,"#13123488",u,v,g,3);let R=m?4:3+(t()*3|0),U=m?4:3+(t()*3|0),b=h[t()*h.length|0];for(let A=v+5;A<w;A+=R){let L=t()<.19;for(let B=u+2;B<y-2;B+=U)!L&&t()<.53||(e.globalAlpha=(p?.42:.9)*(.4+.6*t()),D(e,t()<.38?h[t()*h.length|0]:b,B,A,U*.56,R*.44));e.globalAlpha=1}if(!m){g>20&&t()<.35&&(D(e,I,u+g*.2,v-6,g*.59,7),D(e,I,u+g*.36,v-19,2,18),Je(e,"#ff392b",u+g*.36+1,v-20,1.6)),!p&&g>20&&t()<.45&&(e.shadowBlur=6,e.shadowColor=T,D(e,T,u,v+1,g,2.5),t()<.52&&D(e,T,u+1,v,2,x),g>=30&&(D(e,"#190f34",u+1,v+6,g-2,13),nt(e,T,["\u9999\u6E2F","\u7063\u4ED4","HK","\u4E2D\u74B0","\u6D77\u6E2F","\u5149\u83EF"][t()*6|0],u+g/2,v+13,11,g-3)),e.shadowBlur=0);return}let M=(A,L,...B)=>{e.shadowColor=A,e.shadowBlur=7,Mt(e,A,L,...B),e.shadowBlur=0};if(m===1){for(let A=0;A<6;A++)D(e,"#223155",u+A*3,v-5*A,g-A*6,8),D(e,"#bbfaff",u+A*3,v-5*A,g-A*6,1.5);for(let A=3;A<g;A+=5){let L=v-5*Math.min(5,Math.floor(Math.min(A,g-A)/3));M("#98dfff",1.6,u+A,w,u+A,L),M("#f2ffff",2.5,u+A,L+61,u+A,L-1)}for(let A=0;A<4;A++)M("#bdffff",2,u,v+66*A+3,y,v+66*A+3)}else if(m===2){Rt(e,"#222640",u,v,y,v-g*.77,y,v+1);for(let L of[0,6])M("#d9eeff",1.7,y-L,v,y-L,v-g*.77-39);let A=x/4;for(let L=0;L<4;L++){let B=v+A*L;M("#b8eeff",2.5,u,B,y,B+A),M("#defcff",2.5,y,B,u,B+A)}M("#d7fcff",2.5,u,w,u,v,y,v-g*.77,y,w)}else{for(let A=0;A<x;A+=9)D(e,"#81e8ff69",u,v+A,g,2);M("#ffe898",3,u,w,u,v,u+g/2,v-34,y,v,y,w),M("#fff6ba",2,u+g/2,v-70,u+g/2,v-22)}}for(let u=0;u<2;u++)for(let g=0;g<Nt;){let x=9+t()*36,m=24+t()**2*(u?96:124);d(g,x,m,0,!u),g+=x*(.77+t()*.5)}for(let[u,g,x,m]of[[-.656,57,263,1],[-.285,47,165,2],[-1.23,53,190,3],[-1.9,67,189,1],[-2.42,48,147,2],[.52,50,186,3],[-.84,45,149,0],[-.56,40,137,0],[-.19,38,98,0]])d(Da(u)-g/2,g,x,m);for(let u=0;u<Nt;){let g=16+t()*48;d(u,g,9+t()*37),u+=g*.94}for(let u=0;u<Nt;u+=2){let g=t()<.65?"#ffdb86":f[t()*6|0];D(e,g,u,Ut-4-t()*4,2,2),t()<.18&&Ct(e,g+"90",u,Ut-6,10)}if(D(e,"#17192e",0,Ut-3,Nt,3),an(e,6,t),i){let x=Pi(2360,561);x.drawImage(i,0,0,i.width,i.height*.875,0,0,2360,561),x.globalCompositeOperation="destination-in";for(let[m,p]of[[2360,0],[0,561]]){let w=x.createLinearGradient(0,0,m,p);w.addColorStop(0,"transparent"),w.addColorStop(m?.084:.32,"#fff"),m&&(w.addColorStop(.914,"#fff"),w.addColorStop(1,"transparent")),D(x,w,0,0,2360,561)}e.drawImage(x.canvas,Math.round(Da(-1.43)-2360/2),Ut-561)}return e.canvas}function Pf(i){let e=Jt(412),t=Pi(512,512);for(let n=0;n<3200;n++){let s=e()*512,r=e()*512,a=e()*22+1;for(let o of[s,s-512])Rt(t,e()<.35?"#c6ecff55":"#080e2d88",o,r,o+a/2,r-1-e()*2,o+a,r,o+.6*a,r+2)}return{sky:Rg(i),wave:t.canvas}}var Lf=`
uniform sampler2D panorama;
uniform sampler2D ripples;
uniform vec4 frame;
uniform vec2 angles;
const float TAU = 6.2831853;
vec3 skyline(float u,float height){
 float a=atan(u*cos(angles.y));
 return texture2D(panorama,vec2(fract(.5+(angles.x+a)/TAU),clamp(.999-height*.95493/sqrt(1.+u*u),.001,.999))).rgb;
}
void main(){
 float time=frame.w, f=frame.z;
 float u=(gl_FragCoord.x-.5*frame.x)/f;
 float d=(.5*frame.y-gl_FragCoord.y)/f-tan(angles.y);
 if(d<0.){gl_FragColor=vec4(skyline(u,-d),1.);return;}
 float row=d*f;
 float a=sin(row*1.79+time*1.84)+sin(row*.71-time*2.73);
 float reflectHeight=d*(.45+.39*sin(row*3.19+time*.93));
 vec3 reflected=skyline(u+a*(.001+.047*d),reflectHeight);
 vec3 water=mix(vec3(.082,.172,.34),vec3(.026,.072,.157),clamp(d*1.32,0.,1.));
 vec3 col=mix(water,reflected,.86/(1.+2.44*d));
 vec2 pos=vec2((u+angles.x)*1.13/(.36+2.7*d),log(d+.032)*.45);
 vec4 wave=texture2D(ripples,pos+vec2(-.017,.029)*time);
 vec4 wave2=texture2D(ripples,pos*vec2(1.6,2.3)+vec2(.006,-.018)*time);
 col=mix(col,wave.rgb,wave.a*.84);
 col=mix(col,wave2.rgb,wave2.a*.5);
 gl_FragColor=vec4(col,1.);
}`;function Df(i,{sky:e,wave:t}){let n=new Uint32Array(e.getContext("2d").getImageData(0,0,Nt,Ut).data.buffer),s=new Uint32Array(t.getContext("2d").getImageData(0,0,512,512).data.buffer),r,a,o,l,c,h="",f;return(d,u,g,x,m,p)=>{let w=Math.round(u*.5+Math.tan(m)*g);if((!r||r.width!==d||r.height!==u)&&(r=i.createImageData(d,u),a=new Uint32Array(r.data.buffer),o=a.slice(),l=new Int32Array(d),c=new Float32Array(d),h=""),h!==x||f!==w){h=x,f=w;for(let v=0;v<d;v++){let y=(v+.5-d*.5)/g;l[v]=(Da(x+Math.atan(y*Math.cos(m)))%Nt+Nt)%Nt|0,c[v]=If/(g*Math.sqrt(1+y*y))}for(let v=0;v<Math.min(u,w);v++)for(let y=0,T=v*d;y<d;y++){let I=Math.max(0,Ut-1-((w-v)*c[y]|0));o[T+y]=n[I*Nt+l[y]]}}a.set(o);for(let v=Math.max(w,0);v<u;v++){let y=v-w,T=y/g,I=(Math.sin(y*1.79+p*1.84)+Math.sin(y*.71-p*2.73))*(1+T*42)|0,R=Math.max(0,w-1-(y*(.45+.39*Math.sin(y*3.19+p*.93))|0))*d,U=ft(.86/(1+2.44*T)),b=(Math.log(T+.032)*218+800+p*16&511)*512,M=512/(d*(.29+T*1.97)),A=x*120-p*10;for(let L=0,B=v*d;L<d;L++,A+=M){let k=L+I,Y=w>0?o[R+Math.max(0,Math.min(d-1,k))]:4281606673,q=s[b+(A&511)],j=(q>>>24)*.0031,F=1-j,ie=(q&255)*j+F*((Y&255)*U+11*(1-U)),ee=(q>>8&255)*j+F*((Y>>8&255)*U+38*(1-U)),_e=(q>>16&255)*j+F*((Y>>16&255)*U+76*(1-U));a[B+L]=4278190080|_e<<16|ee<<8|ie}}i.putImageData(r,0,0)}}var An=class{constructor(e=!1){this.faces=[],this.len=0,this.gpuPeople=e,this.parts=new Map}clear(){this.len=0;for(let e of this.parts.values())e.n=0}q(e,t,n,s,r,a,o,l,c,h="white",f=16777215,d=1){var g,x;let u=(g=this.faces)[x=this.len++]??(g[x]=new Array(14));u[0]=e,u[1]=t,u[2]=n,u[3]=s,u[4]=r,u[5]=a,u[6]=o,u[7]=l,u[8]=c,u[9]=Li[h],u[10]=f>>16,u[11]=f>>8&255,u[12]=f&255,u[13]=d}front(e,t,n,s,r,...a){this.q(e,t,n,s,0,0,0,-r,0,...a)}side(e,t,n,s,r,...a){this.q(e,t,n,0,0,-s,0,-r,0,...a)}floor(e,t,n,s,r,...a){this.q(e,t,n,s,0,0,0,0,r,...a)}box(e,t,n,s,r,a,o,l=o,c=o){this.front(e,t,n+a*.5,s,r,"white",o),this.front(e,t,n-a*.5,s,r,"white",o),this.side(e-s*.5,t,n,a,r,"white",l),this.side(e+s*.5,t,n,a,r,"white",l),this.floor(e,t+r*.5,n,s,a,"white",c),this.floor(e,t-r*.5,n,s,a,"white",l)}sprite(e,t,n,s,r,a,...o){this.q(e,t,n,s*Math.cos(a),0,s*Math.sin(a),0,-r,0,...o)}};function fc(){let i=new Wt(64,1,.055,280);return i.rotation.order="YXZ",i}function Uf(i,e,t){let n=Pf(t),s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)return{...Ig(i),ocean:Df(e.getContext("2d",{alpha:!1}),n)};e.hidden=!0;let r=new Ia({canvas:i,context:s,alpha:!0,antialias:!0});r.setClearColor(0,0),r.setPixelRatio(1);let a=new hr,o=new qi(In.canvas);o.flipY=!1,o.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy());let l=Rf(a,o),c=new qi(n.sky),h=new qi(n.wave);for(let b of[c,h])b.flipY=!1,b.wrapS=Hi,b.generateMipmaps=!1,b.minFilter=un;h.wrapT=Hi;let f={panorama:{value:c},ripples:{value:h},frame:{value:new pt},angles:{value:new it}},d=new Xt(new _i(2,2),new qt({uniforms:f,vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Lf,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=1,a.add(d);let u=fc(),g=new vn(2,2),x={value:null},m={value:-100},p={value:0},w={value:new it},v=new _i,y=[0,1].map(b=>new qt({uniforms:{sheet:{value:o},polish:x,plane:m,pass:p,display:w},transparent:!!b,depthWrite:!b,side:sn,forceSinglePass:!0,vertexShader:`
 attribute vec4 sheetRect;
 attribute vec4 tint;
 varying vec2 vUV;
 varying vec4 vTint;
 varying float depth;
 varying vec3 world;
 void main(){
  vUV=sheetRect.xy+vec2(uv.x,1.-uv.y)*sheetRect.zw;
  vTint=tint;
  world=(instanceMatrix*vec4(position,1.)).xyz;
  vec4 pos=modelViewMatrix*vec4(world,1.);
  depth=-pos.z;
  gl_Position=projectionMatrix*pos;
 }`,fragmentShader:`
 uniform sampler2D sheet,polish;
 uniform float plane,pass;
 uniform vec2 display;
 varying vec2 vUV;
 varying vec4 vTint;
 varying float depth;
 varying vec3 world;
 void main(){
  if(pass>.5&&world.y<plane+.04)discard;
  vec4 col=texture2D(sheet,vUV)*vTint;
  if(col.a < ${b?"0.012":"0.42"})discard;
  col.rgb=mix(col.rgb,vec3(.43,.35,.54),min(.92,depth*.0034+smoothstep(104.,144.,depth)*.4));
  if(plane>-.5&&pass<.5&&abs(world.y-plane)<.0025&&vTint.w>.99){
   vec2 uv=gl_FragCoord.xy/display;
   uv.y=1.-uv.y;
   vec2 sm=vec2(.0019,.005);
   vec4 c=texture2D(polish,uv)*.4;
   c+=.15*(texture2D(polish,uv+sm)+texture2D(polish,uv-sm)+texture2D(polish,uv+vec2(sm.x,-sm.y))+texture2D(polish,uv+vec2(-sm.x,sm.y)));
   float amount=(plane<1.? .24:plane>6.? .145:.31)*smoothstep(.0,3.,depth);
   col.rgb=mix(col.rgb,c.rgb,amount*c.a);
  }
  gl_FragColor=col;
 }`})),T=new Map,I=new ut;function R(b){for(let M of b)M&&(a.remove(M),M.geometry.dispose(),M.dispose())}function U(b,M){let A=T.get(b);if(!(A&&!M)){A||(A=[],T.set(b,A));for(let L=0;L<2;L++){let B=0;for(let j=0;j<b.len;j++)+(b.faces[j][13]<1)===L&&B++;let k=A[L];if(!B){k&&(k.count=0);continue}if(!k||B>k.instanceMatrix.count){k&&R([k]);let j=M?2**Math.ceil(Math.log2(B)):B,F=v.clone();for(let ie of["sheetRect","tint"])F.setAttribute(ie,new ei(new Float32Array(j*4),4));k=A[L]=new Xi(F,y[L],j),k.frustumCulled=!M,M&&k.instanceMatrix.setUsage(Fs),a.add(k)}k.count=B;let Y=k.geometry.attributes,q=0;for(let j=0;j<b.len;j++){let F=b.faces[j];if(+(F[13]<1)!==L)continue;let ie=F[9];I.set(F[3],-F[6],0,F[0],F[4],-F[7],0,F[1],F[5],-F[8],0,F[2],0,0,0,1),k.setMatrixAt(q,I),ie===Li.white?Y.sheetRect.setXYZW(q,(ie.x+2)/4096,(ie.y+2)/Wn,0,0):Y.sheetRect.setXYZW(q,(ie.x+.5)/4096,(ie.y+.5)/Wn,(ie.w-1)/4096,(ie.h-1)/Wn),Y.tint.setXYZW(q++,F[10]/255,F[11]/255,F[12]/255,F[13])}k.instanceMatrix.needsUpdate=Y.sheetRect.needsUpdate=Y.tint.needsUpdate=!0,M||k.computeBoundingSphere()}}}return{name:"Three.js \xB7 WebGL 2",ocean(b,M,A,L,B,k){f.frame.value.set(b,M,A,k),f.angles.value.set(L,B)},resize(b,M){r.setSize(b,M,!1),w.value.set(b,M);let A=Math.min(.42,516/Math.max(b,M));g.setSize(Math.max(1,Math.round(A*b)),Math.max(1,Math.round(A*M)))},draw(b,M,A,L){for(let[F,ie]of T)F!==A&&!M.includes(F)&&(R(ie),T.delete(F));for(let F of M)U(F,!1);U(A,!0),l(A);let{x:B,y:k,z:Y}=b.position,q=-554-Y,j=0;return m.value=-100,L&&q>=-25&&q<135&&(B>10&&B<64&&q<.05&&(m.value=.024),B>10&&B<64&&q>9.57&&q<79.04&&(m.value=3.84),k>8.64+1&&q>=91&&(m.value=8.64)),m.value>0&&(u.copy(b),u.position.y=2*m.value-k,u.rotation.x*=-1,p.value=1,x.value=null,d.visible=!1,r.setRenderTarget(g),r.render(a,u),j=r.info.render.calls,r.setRenderTarget(null),p.value=0,x.value=g.texture,d.visible=!0),r.render(a,b),r.info.render.calls+j+" draws"}}}function Ig(i){let e=i.getContext("2d"),t=In.getImageData(0,0,4096,Wn).data,n,s,r,a,o,l,c,h,f=[],d,u=new ut,g=.055,x=Array.from({length:10},()=>new Float64Array(5)),m,p,w;function v(T){let I=T[9],R=u.elements,U=T[3]*R[0]+T[4]*R[4]+T[5]*R[8],b=T[3]*R[1]+T[4]*R[5]+T[5]*R[9],M=-(T[3]*R[2]+T[4]*R[6]+T[5]*R[10]),A=T[6]*R[0]+T[7]*R[4]+T[8]*R[8],L=T[6]*R[1]+T[7]*R[5]+T[8]*R[9],B=-(T[6]*R[2]+T[7]*R[6]+T[8]*R[10]),k=-(T[0]*R[2]+T[1]*R[6]+T[2]*R[10]+R[14]),Y=k+(Math.abs(M)+Math.abs(B))*.5;if(Y<g)return;let q=T[0]*R[0]+T[1]*R[4]+T[2]*R[8]+R[12],j=T[0]*R[1]+T[1]*R[5]+T[2]*R[9]+R[13];if((Math.abs(q)-(Math.abs(U)+Math.abs(A))*.5)*d>Y*n*.5||(Math.abs(j)-(Math.abs(b)+Math.abs(L))*.5)*d>Y*s*.5)return;for(let Q=0;Q<4;Q++){let K=Q===1||Q===2?.5:-.5,ye=Q>1?.5:-.5,C=x[Q];C[0]=q+U*K+A*ye,C[1]=j+b*K+L*ye,C[2]=k+M*K+B*ye,C[3]=I.x+.5+(I.w-1)*(K+.5),C[4]=I.y+.5+(I.h-1)*(ye+.5)}let F=4;for(let Q=0;Q<4;Q++){let K=x[(Q+3)%4],ye=x[Q];if(K[2]<g!=ye[2]<g){let C=(g-K[2])/(ye[2]-K[2]),He=x[F++];for(let be=0;be<5;be++)He[be]=K[be]+(ye[be]-K[be])*C}ye[2]>=g&&x[F++].set(ye)}if(F<7)return;let ie=s,ee=0,_e=n,Ge=0;for(let Q=4;Q<F;Q++){let K=x[Q],ye=1/K[2];K[0]=K[0]*d*ye+n*.5,K[1]=s*.5-K[1]*d*ye,K[2]=ye,K[3]*=ye,K[4]*=ye,ie=Math.min(ie,K[1]),ee=Math.max(ee,K[1]),_e=Math.min(_e,K[0]),Ge=Math.max(Ge,K[0])}if(Ge<0||_e>=n||ee<0||ie>=s)return;ie=Math.max(0,Math.ceil(ie-.5)),ee=Math.min(s,Math.ceil(ee-.5));let je=0;for(let Q=4;Q<F;Q++){let K=x[Q],ye=x[Q+1===F?4:Q+1];je+=K[0]*ye[1]-ye[0]*K[1]}if(Math.abs(je)<.22)return;w++;for(let Q=4;Q<F;Q++){let K=x[Q],ye=x[Q+1===F?4:Q+1],C=K[1]>ye[1]==je>0?m:p;if(K[1]>ye[1]){let he=K;K=ye,ye=he}let He=Math.max(ie,Math.ceil(K[1]-.5)),be=Math.min(ee,Math.ceil(ye[1]-.5));if(He>=be)continue;let Ie=1/(ye[1]-K[1]);for(let he=He;he<be;he++){let Oe=(he+.5-K[1])*Ie,pe=he*4;C[pe]=K[0]+(ye[0]-K[0])*Oe,C[pe+1]=K[2]+(ye[2]-K[2])*Oe,C[pe+2]=K[3]+(ye[3]-K[3])*Oe,C[pe+3]=K[4]+(ye[4]-K[4])*Oe}}let $e=Math.min(.9,Math.max(0,k*.0034)+Math.max(0,(k-104)*.01)),Ze=T[10]*(1-$e)/255,Z=T[11]*(1-$e)/255,ne=T[12]*(1-$e)/255,xe=T[13],se=I===Li.white;for(let Q=ie;Q<ee;Q++){let K=Q*4,ye=m[K],C=p[K],He=Math.max(0,Math.ceil(ye-.5)),be=Math.min(n,Math.ceil(C-.5));if(be<=He)continue;let Ie=1/(C-ye),he=(p[K+1]-m[K+1])*Ie,Oe=(p[K+2]-m[K+2])*Ie,pe=(p[K+3]-m[K+3])*Ie,De=He+.5-ye,Qe=m[K+1]+De*he,st=m[K+2]+De*Oe,E=m[K+3]+De*pe;for(let _=Q*n+He,z=Q*n+be;_<z;_++,Qe+=he,st+=Oe,E+=pe){if(o[_]>Qe)continue;let V=4*_,J=se?0:((E/Qe|0)*4096+(st/Qe|0))*4,H=se?xe:t[J+3]*xe/255;if(H<.012)continue;let Ae=(se?255:t[J])*Ze+$e*110,le=(se?255:t[J+1])*Z+$e*89,Me=(se?255:t[J+2])*ne+$e*137;if(xe===1){if(H<.42)continue;o[_]=Qe,a[V]=Ae,a[V+1]=le,a[V+2]=Me,a[V+3]=255}else{let ge=a[V+3]*(1-H)/255,te=ge+H;a[V]=(Ae*H+a[V]*ge)/te,a[V+1]=(le*H+a[V+1]*ge)/te,a[V+2]=(Me*H+a[V+2]*ge)/te,a[V+3]=255*te}}}}function y(T,I){for(let R=0;R<T.len;R++){let U=T.faces[R];U[13]<1===I&&v(U)}}return{name:"Three.js \xB7 CPU",resize(T,I){n=i.width=T,s=i.height=I,r=e.createImageData(n,s),a=r.data,o=new Float32Array(n*s),l=o.slice(),c=a.slice(),m=new Float64Array(s*4),p=m.slice(),h=""},draw(T,I,R){u.copy(T.matrixWorldInverse),d=s*.5*T.projectionMatrix.elements[5];let U=u.elements.join(",");if(w=0,h!==U||f.length!==I.length||I.some((b,M)=>b!==f[M])){h=U,f=I.slice(),a.fill(0),o.fill(0);for(let b of I)y(b,!1);for(let b of I)y(b,!0);l.set(o),c.set(a)}else a.set(c),o.set(l);return y(R,!1),y(R,!0),e.putImageData(r,0,0),"CPU"}}}var Ee=144,wt=-496,zn=-432,jt=64,bi=1.8,wi=.35,Tr=12,Er=[["K11 MUSEA","\u661F\u5149\u5927\u9053 \xB7 \u6D77\u65C1\u5165\u53E3",3.08,157.3,.966,.16],["\u5C16\u6771\u7AD9","\u68B3\u58EB\u5DF4\u5229\u9053 \xB7 \u5DF4\u58EB\u7AD9",66.92,146.3,.39,.058],["\u5C16\u6C99\u5480\u9418\u6A13","\u6587\u5316\u4E2D\u5FC3 \xB7 \u6D77\u65C1\u5EE3\u5834",3,-392,.236,.325],["\u5929\u661F\u78BC\u982D","\u5DF4\u58EB\u7E3D\u7AD9 \xB7 \u5019\u8ECA\u6708\u53F0",10,-456,.52,.08],["\u661F\u5149\u884C","\u5C48\u81E3\u6C0F \xB7 \u9EA5\u7576\u52DE",42.42,-491.86,1.571,.157],["\u9713\u8679\u8857\u666F","\u68B3\u58EB\u5DF4\u5229\u9053",67,-.45,0,.04],["K11 MUSEA \u4E2D\u5EAD","\u5730\u4E0B \xB7 \u91D1\u8272\u540A\u98FE",25.65,145.7,1.458,.238],...cs],si=8675916,Ua=3023152,ns=15655107,Cn=16768394,Ti=13605468,ts=3224646,Bn=i=>12.6+i*5.9,Bf=[[0,-500],[1,-488],[3,-505],[4,-491],[5,-511]],Na=[[24,61,-80,32,"art",20],[27,62,-240,-108,"centre",24],[25,63,-386,-266,"centre",18]];function zf(i,e,t=!1){if(e<=-554)return Vr(i,e,t);if(i>=22&&i<=61&&Math.abs(e-Ee)<=11)return bi;if(bt(e,wt,24.5)){for(let a=0;a<6;a++)if(bt(i,Bn(a),1.18))return .123}if(Math.abs(e-Ee)>7.8)return 0;let n=Math.min(i-13,66-i);if(n<=0)return 0;if(n>=Tr*wi)return bi;let s=Math.floor(n/wi),r=ft((n/wi-s)*1.6);return(s+r*r*(3-2*r))*bi/Tr}var bt=(i,e,t)=>Math.abs(i-e)<t;function Ar(i,e,t=!1){if(e<-540&&Ic(i,e,t))return!0;let n=Math.abs(e-Ee);if(n<80.32&&(i>21.68&&i<61.32&&(n>10.59||(bt(i,22,.42)||bt(i,61,.42))&&n>3.76)||(i>12.68&&i<21.7||i>61.28&&i<66.32)&&n>7.42&&n<11.36||i>61&&i<64.4&&bt(n,11.55,.92)||i>18.04&&i<21.75&&n>10.85||bt(i,69.5,1.73)&&bt(e,135,4.8)&&(bt(i,68.4,.41)||bt(i,69.3,.55)&&bt(e,135,2.04))||bt(i,70.8,.44)&&bt(e,140.31,.42))||bt(e,zn,3.9)&&bt(i,16,3.85))return!0;if(bt(e,wt,47.35)){if(i>56.67&&i<68.3)return!0;for(let s=0;s<6;s++){let r=i-Bn(s);if(bt(r,0,.39)&&bt(e,-476,.39)||bt(r,-.75,.42)&&e>=-518.44&&e<=-477.55&&bt(e,Math.round((e+478)/8)*8-478,.43)||bt(r,-.35,.61)&&bt(e,-497,1.89))return!0}for(let[s,r]of Bf)if(bt(i,Bn(s)+2.94,1.56)&&bt(e,r,6.34))return!0}for(let[s,r,a,o]of Na)if(i>s-.32&&i<r+.32&&e>a-.32&&e<o+.32)return!0;return!1}function Nf(i,e,t,n,s,r,a,o){i.q((e+s)/2,(t+r)/2,n,s-e,r-t,0,0,-a,0,"white",o),i.q((e+s)/2,(t+r)/2+a/2,n,s-e,r-t,0,0,0,a,"white",o)}function Ff(i,e){let t=e?13:66,n=e?1:-1,s=Tr*wi,r=e?22:61;for(let o=0;o<Tr;o++){let l=t+n*o*wi,c=bi/Tr,h=c*(o+1);i.floor(l+wi*n*.5,h,Ee,wi+.002,15.6,"white",o%2?13349536:12757912),i.side(l,h-c*.5,Ee,15.6,c,"white",6967113),i.side(l-n*.004,h-.032,Ee,15.6,.029,"white",Cn),i.floor(l+wi*n*.8,h+.003,Ee,.018,15.55,"white",si)}let a=t+n*s;i.floor((a+r)/2,bi,Ee,Math.abs(r-a)+.01,15.6,"stone",14796465);for(let o of[-1,1]){let l=Ee+o*7.62;Nf(i,t,.96,l,a,bi+.96,.079,Ti),Nf(i,t,.48,l,a,bi+.48,.044,Ti);for(let f=0;f<=4;f++)i.box(t+n*s*(f/4),.51+bi*f/4,l,.047,1.02,.047,Ti);let c=(t+r)*.5,h=Math.abs(t-r);i.box(c,1.02,Ee+o*9.43,h,2.04,3.26,8150603,6179135,11372652),i.box(c,2.14,Ee+o*9.43,h-.18,.32,3.1,2704181,2638648,4681528),i.front(c,1.64,Ee+o*7.782,h,1.25,"vine"),i.side(t-.012*n,1.81,Ee+o*9.43,3.26,.09,"white",Cn),i.side(t-.018*n,1.47,Ee+o*9.43,3.28,1.41,"vine");for(let f=0;f<7;f++){let d=f%3,u=c+(f/6-.5)*(h-1.2),g=Ee+o*(9+Math.sin(f));i.front(u,2.6+d*.12,g,1.86,1.5+d*.2,"tree"),i.side(u,2.6+d*.12,g,1.6,1.72,"tree")}}}function wr(i,e,t,n,s,r,a,o,l,c=0){let h=.5*(e+t),f=.5*(n+s);i.q(h,r,f,t-e,0,s-n,0,-a,0,o,l),c&&i.q(h+c/2,r-a*.5,f,t-e,0,s-n,c,0,0,"white",Ua)}function Pg(i){for(let e=-80;e<80;e+=4){let t=Ee+e;for(let n=0;n<5;n++){let s=l=>19.25+1.68*Math.cos(l*.103+n*.76)+.95*Math.cos(l*.058-n*.4)+n*.6,r=s(e),a=s(e+4),o=9+n*5.24;wr(i,r,a,t,t+4,o+2.62,5.27,"curtain",n%2?16770013:14339034),wr(i,r-1.09,a-1.09,t,t+4,o+.44,.88,"white",n%2?12620649:11631447,4.8),wr(i,r-1.105,a-1.105,t,t+4,o+.068,.069,"white",16768158),wr(i,r-1.13,a-1.13,t,t+4,o+.68,.047,"white",16437123),Math.cos(e*.18+n*1.36)>.02&&wr(i,r-1.15,a-1.15,t,t+4,o+.24,1.55,"vine",16773070)}Math.abs(e+2)>12&&(i.side(18.7,4.97,t+2,4.015,8.23,"curtain"),i.side(18.68,2.48,t+2,4.01,4.96,"boutique",15189947),i.side(18.63,5.66,t+2,4.02,1.42,"white",Ua),i.side(18.52,7.47,t+2,4.04,1.94,"vine"),e%12===0&&Math.abs(e+6)>12&&e<72&&(i.side(18.49,5.69,t+6,-7.85,1.24,"brand"+(e/12+6)%6),i.box(18.39,4,t,.46,8,.61,si,11570289,Ti),i.side(18.145,4.1,t,.08,7.6,"white",Cn)))}i.box(42,35.43,Ee,41,.89,160,si,13737585);for(let e of[-1,1]){for(let t=0;t<4;t++)i.front(41.4,4.4+8.8*t,Ee+80*e,39.5,8.81,"curtain");i.front(20.17,4.5,Ee+80*e,3.05,9,"white",si);for(let t=0;t<4;t++){let n=Ee+e*(19.99+t*16);i.side(61,4.58,n,16.02,9.2,"curtain"),i.side(61,21.95,n,16.04,25.6,"towerGlass")}i.side(61,16.44,Ee+e*78,4.01,33,"curtain")}i.side(61,22.04,Ee,24.2,26.08,"towerGlass");for(let[e,t,n]of[[Ee+44,110,48],[Ee-25,83,62],[Ee-63,218,29]]){let s=Math.ceil((t-35)/16);for(let r=0;r<s;r++){let a=43+r*16;for(let o of[-1,1])i.side(42+o*13,a,e,n,16.05,"towerGlass"),i.front(42,a,e+o*n*.5,26,16.05,"towerGlass")}for(let r=0;r<=4;r++)i.side(28.93,35+8*s,e+n*(r/4-.5),.21,16*s,"white",13546137)}}function Of(i,e){let t=e?22:61,n=e?-1:1;for(let r of[-1,1]){i.side(t,3.66,Ee+8*r,8,3.83,"curtain"),i.side(t,.91,Ee+9.88*r,4.25,1.82,"white",si);for(let a=0;a<=4;a++){let o=Ee+r*(4+a*2);i.box(t,4.12,o,.36,4.78,.11,Ti),i.box(t,2.66,o,.62,1.78,.063,ns)}i.box(t+n*1.5,4.38,Ee+r*11.55,3.12,8.76,1.18,7032896,4337453),i.side(t+n*3.08,5.09,Ee+r*11.55,1.26,7.16,"vine")}i.side(t,7.27,Ee,24,3.46,"curtain"),i.box(t,5.68,Ee,.57,.19,22,Ti),i.side(t+n*.35,5.66,Ee,21.95,.056,"white",Cn);let s=e?6.92:3.3;i.box(t+n*s/2,8.26,Ee,s,1.74,25.7,7819328,Ua,si);for(let r=-1;r<=1;r++)i.floor(t+n*s/2,7.382,Ee+r*8.54,s,8.58,"atrium");i.side(t+n*(s+.01),7.5,Ee,25.72,.14,"white",Cn),i.side(t+n*(s+.03),8.38,Ee,n*14.8,2.48,"k11");for(let r of[Ee-6,Ee,Ee+6])i.floor(t+n*3.24,1.817,r,6.85,5.5,"lit",16762478,.62)}function Lg(i){let e=(n,s)=>[41.5+3.7*Math.cos(n)*Math.sin(s),8.8+3.7*Math.cos(s),Ee+3.7*Math.sin(n)*Math.sin(s)];function t(n,s,r,a){let[o,l,c]=n,[h,f,d]=s;for(let u of[[0,r,0],[r,0,r*.4]])i.q((o+h)/2,(l+f)/2,(c+d)/2,h-o,f-l,d-c,...u,"white",a)}for(let n=0;n<12;n++)for(let s=0;s<12;s++){let r=n*gt/12,a=Math.PI*s/12,o=Math.PI/12;for(let l of[-1,1])t(e(r+l*a,a),e(r+l*(a+o),a+o),.097,l>0?16766571:14060600);s%3===0&&t(e(r,a),e(r+gt/12,a),.12,16772265)}i.box(41.5,14.8,Ee,.036,5.21,.036,Ti);for(let n=0;n<12;n++){let s=41.5+2.4*Math.sin(n*23),r=Ee+2.1*Math.cos(n*34),a=8.68+Math.cos(n*17)*1.42;i.box(s,a,r,.19,.29,.19,16774562),i.side(s,a,r,2.4,2.4,"halo",16758064,.85)}i.floor(41.5,1.825,Ee,9.2,9.2,"shade",16777215,.56)}function Dg(i){for(let e=0;e<6;e++){let t=25.25+e*6.5;for(let n of[-1,1]){let s=Ee+n*11;i.front(t,4.01,s,6.52,4.42,"boutique"),i.front(t,6.74,s,-n*6.5,1.1,"brand"+(n>0?5-e:e)%6),i.front(t,12.3,s,6.52,10.5,"curtain",14794658),i.box(t-3.15,9.6,s,.29,15.64,.44,si),i.box(t,7.52,s-n*.7,6.52,.51,1.57,si,Ua,ns),i.front(t,7.34,s-1.55*n,6.5,.065,"white",Cn),i.front(t,7.22,s-1.58*n,6.5,1,"vine"),i.front(t,8.45,s-1.44*n,6.5,.82,"white",10804970,.3),i.front(t,8.92,s-1.44*n,6.5,.09,"white",Ti),i.floor(t,1.819,Ee+7.75*n,6.55,6.45,"lit",16764790,.61)}for(let n=-1;n<=1;n++)i.floor(t,1.8,Ee+7.34*n,6.52,7.35,"stone",16772828),i.floor(t,17.64,Ee+7.34*n,6.53,7.36,"atrium")}for(let e of[-1,1]){let t=41.5+19.5*e;i.side(t-e*.09,12.6,Ee,22.1,10.1,"curtain"),i.side(t-e*.32,6.42,Ee,-e*6.86,1.05,e===1?"exit":"harbour");for(let n of[-1,1])i.floor(41.5,1.812,Ee+n*(4.27+.09*e),39,.068,"white",si)}Lg(i)}function Ug(i){Pg(i),Ff(i,!0),Ff(i,!1),Of(i,!0),Of(i,!1)}function kf(i,e,t,n){i.box(e,1.45,t,.076,2.9,.076,11675175);for(let s of[-1,1])i.front(e,2.84,t+.06*s,s*.68,.68,"kmb"),i.front(e,2.21,t+.061*s,s*.79,.46,"stop"+n),i.front(e,1.38,t+.063*s,s*.56,.93,"timetable")}function Ng(i){i.box(69.46,2.79,135,2.87,.19,9.14,7479078,11676459,14135970);for(let e=-1;e<=1;e++)i.box(68.4,1.38,135+4.39*e,.11,2.76,.12,ts),i.side(68.438,1.41,135+e*3,2.98,2.23,"white",9428708,.26);i.side(68.01,2.83,135,-8.3,.91,"mtr"),i.front(69.44,2.77,139.63,2.64,.56,"stop6"),i.box(69.32,.49,135,.54,.135,3.43,ts,ts,ns);for(let e of[-1,1])i.box(69.32,.23,135+e*1.42,.42,.46,.12,ts);i.box(69.6,2.66,135,.13,.055,8.7,Cn),i.side(68.33,1.43,132.95,-1.23,1.98,"timetable"),kf(i,70.8,140.31,6);for(let e=0;e<10;e++)i.floor(71.18,.033,131+e,.37,.61,"white",16763962)}function Fg(i,e,t,n){let s=n!==1&&n!==4,r=s?13180968:12821867,a=s?10756646:11240020;i.floor(e,.021,t,4.31,14.7,"shade",16777215,.94),i.box(e,2.38,t,2.52,4.06,11.99,r,a,15655367);for(let o of[-1,1]){let l=e+1.27*o;for(let c of[1.55,3.46]){i.side(l,c,t,11.89,1.36,"white",1251368);for(let h=0;h<7;h++){let f=t-5.1+h*1.69;i.side(l+o*.018,c,f,1.57,1.17,"white",h%3?3358799:5064016),i.side(l+o*.023,c+.47,f,1.38,.041,"white",16767895);for(let d of[-1,1])i.side(l+o*.024,c-.29,f+d*.32,.36,.44,"white",2237751)}}i.side(l+o*.04,2.51,t,12,.49,"white",r),i.side(l+o*.045,2.53,t+1.25,6.72,.43,"white",16635793);for(let c of[-4.26,-2.85,3.57])i.side(l+o*.055,.64,t+c,1.29,1.28,"dot",1053218),i.side(l+o*.06,.64,t+c,.74,.73,"dot",12695730),i.side(l+o*.065,.64,t+c,.41,.4,"dot",5394785);for(let c of[1.54,3.47])i.front(e,c,t+6.007*o,2.43,1.47,"white",1054759),i.front(e,c,t+6.02*o,2.31,1.25,"white",2306114),i.front(e,c+.46,t+6.032*o,2.15,.04,"white",16766869);i.front(e,2.52,t+o*6.034,o*2.41,.6,"routeK"+(n===5?7:n));for(let c of[-1,1])i.front(e+c*.89,.62,t+6.04*o,.39,.17,"white",o>0?16773569:16197156),i.front(e+c*.89,.62,t+6.05*o,1.61,1.48,"halo",o>0?16762453:16722210,.86);i.front(e,.56,t+6.038*o,.56,.14,"white",o>0?ns:Cn)}for(let o of[t+5.06,t+.71]){i.side(e-1.333,1.38,o,1.28,2.2,"white",1316643);for(let l of[-1,1])i.side(e-1.34,1.41,o+l*.301,.511,1.93,"white",3490389)}}function Og(i){for(let e=-5;e<5;e++)for(let t=0;t<4;t++)i.floor(13.75+9.5*t,.016,wt+8*e+4,9.505,8.005,"road");for(let e=0;e<6;e++){let t=Bn(e);i.box(t,.063,-496,2.36,.12,49,8419695,13352604,9470080),i.floor(t+1.04,.135,-496,.16,48,"white",16638101),i.box(t,3.17,-498,2.97,.19,41.6,2320212,2450260,5542008);for(let n of[-1,1])i.side(t+1.503*n,3.14,-498,41.63,.25,"white",11392704),i.q(t+n*.79,3.48,-498,1.68*n,-.55,0,0,0,41.64,"white",n<0?3899487:2647118);for(let n=0;n<=5;n++){let s=-478-n*8;i.box(t-.75,1.64,s,.19,3.12,.18,15064510,12234387),i.q(t-.06,2.77,s,1.48,.69,0,0,-.09,0,"white",ns),i.box(t,3.05,s-2.8,.11,.047,2.25,16773037),i.floor(t+.18,.131,s,2.01,6,"lit",16763776,.45)}i.front(t,2.97,-477.07,2.35,.57,"routeK"+e),kf(i,t,-476,e),i.box(t-.35,.5,-497,.56,.19,3.05,4415831);for(let n of[-1,1])i.box(t-.35,.29,-497+n*1.21,.47,.4,.07,ts);for(let n=0;n<10;n++)i.floor(t+4.78,.029,-474.2-n*4.7,.094,2.85,"white",16770220),i.floor(t+.5,.139,-476.9-n*.78,.69,.074,"white",16174927)}for(let e=0;e<47;e++)i.floor(9.64+e*.79,.036,-469,.393,3.82,"white",16768131);for(let[e,t]of Bf)Fg(i,Bn(e)+2.94,t,e);i.box(62.5,24.1,wt,11,48.2,94,7826030,4207678,8876649);for(let e=0;e<6;e++){let t=wt-40+e*16;for(let n=0;n<2;n++)i.side(56.956,17.2+20.6*n,t,16.01,20.65,"office");i.box(56.62,26.76,t,.54,41.66,.69,7693403,14995114),i.side(56.34,26.74,t,.12,41.7,"white",16767649)}i.box(55.91,5.25,wt,2.32,.91,94,7496036,6506311,4011332),i.side(54.71,5.28,wt,94,.12,"white",Cn),i.side(54.69,7.65,wt+3.86,-17.51,2.72,"star");for(let e of[-1,1])for(let t=0;t<3;t++){let n=wt+47.06*e;i.front(62.47,8.1+t*16,n,11.07,16,"office"),i.front(62.47,5.25+t*16,n+e*.04,11.09,.29,"white",16768658)}for(let[e,t,n]of[["seven",34,12],["watsons",14,20],["mcd",-6,18],["coffee",-23,15],["cafe",-38,14]]){let s=wt+t,r=e==="watsons"?39845:e==="mcd"?3022880:e==="coffee"?216386:e==="cafe"?15496994:16777215;i.side(56.92,4,s,n,1.58,"white",r);let a=e==="mcd"?2.48:e==="watsons"?-2.48:0;i.side(56.91,4,s+a,-Math.min(n-1,9.56),1.58,e),e==="watsons"&&i.side(56.9,3.99,s+n*.3,-1.64,1.18,"rx");for(let o of[-1,1])i.side(56.93,1.625,s+o*n/4,-n*.5,3.26,e==="mcd"?"diner":"glass",e==="watsons"?10289151:16777215),i.box(56.77,1.68,s+o*n*.49,.27,3.36,.26,ts),i.box(56.66,1.46,s+o*1.02,.14,2.92,.078,ns);i.side(56.64,1.51,s,2.03,3,"white",2106676,.63),i.box(56.61,1.51,s,.07,3.03,.05,ts);for(let o of[-1,1])i.box(56.53,1.12,s+.15*o,.05,.64,.05,ns);i.side(56.55,2.69,s,-1.93,.53,"entry"),i.floor(54.83,.024,s,5.2,n,"lit",e==="mcd"?16733491:e==="watsons"?5963758:16764280,.68)}}function Bg(i,[e,t,n,s,r,a]){let o=(n+s)/2,l=(e+t)/2,c=t-e,h=s-n,f=Math.ceil(h/12),d=r==="art"?9208457:13012078;i.box(l,a/2,o,c,a,h,6706528,3418434,12165524);for(let u=0;u<f;u++){let g=n+h*(u+.5)/f;i.side(e-.04,3.43,g,h/f+.01,6.8,"curtain"),i.side(e-.25,3.5,g-h/f/2,.61,7,"white",d),i.side(e-.05,(7+a)/2,g,h/f+.01,a-7,"stone",d),i.side(e-.17,6.94,g,h/f+.01,.128,"white",Cn)}i.side(e-.26,9.16,o,-14.88,2.67,r);for(let u of[n-.02,s+.02])for(let g=0;g<3;g++){let x=e+c*(g+.5)/3;i.front(x,a*.5,u,c/3+.01,a,"towerGlass",15192268),i.front(x,6.82,u+(u<n?-.02:.02),c/3+.01,.23,"white",Cn)}if(r==="centre")for(let u of[-1,1])i.q(l,a+4.89,o+u*h/4,c,0,0,0,9.8,u*h/2,"white",13075046),i.q(e-.13,a+4.8,o+u*h/4,0,9.8,u*h/2,0,-.28,0,"white",16761226)}function Vf(){let i=[[Ee,208,Ug],[Ee,51,Dg],[Ee-7,76,Ng],[wt,157,Og]];for(let n of Na){let[,,s,r]=n;i.push([(s+r)/2,(r-s)/2+132,a=>Bg(a,n)])}let e=new Map,t=Bc(An);return(n,s)=>{let r=t(n,s);for(let[a,o,l]of i){if(Math.abs(s-a)>=o){e.delete(l);continue}if(!e.has(l)){let c=new An;l(c),e.set(l,c)}r.push(e.get(l))}return r}}var Tt=1843506,Hf=11310501,zg=16759655,Vs=(i,e)=>(i%e+e)%e,Fa=[-735,255],is=i=>Math.round((i+11)/64)*64-11,Ir=i=>i%20>=10&&i%20<18;function Gf(i,e=2,t=!1){let n=Pc(e,i,t);return n||(e>=70?"\u68B3\u58EB\u5DF4\u5229\u9053":Math.abs(i-Ee)<80?e>61?"\u5C16\u6771\u7AD9":e>21.5?"K11 MUSEA \xB7 \u4E2D\u5EAD":e>12?"K11 MUSEA \xB7 \u6D77\u65C1\u5165\u53E3":"\u661F\u5149\u5927\u9053 \xB7 K11 MUSEA":Math.abs(i-wt)<48?e>=42.3?"\u661F\u5149\u884C":e>8?"\u5C16\u6C99\u5480\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9":"\u5929\u661F\u78BC\u982D":Math.abs(i-zn)<43?"\u5C16\u6C99\u5480\u9418\u6A13":i>0?"\u661F\u5149\u5927\u9053":i>-95?"\u9999\u6E2F\u85DD\u8853\u9928":i>-400?"\u6587\u5316\u4E2D\u5FC3\u6D77\u65C1":i<-550?"\u6D77\u6E2F\u57CE":"\u5C16\u6C99\u5480\u6D77\u65C1")}function Wf(i,e,t){i.box(e,.27,t,.23,.54,.23,Tt,3158085,7365237),i.box(e,2.35,t,.105,4.7,.105,Tt,4339275),i.front(e-.024,2.38,t+.058,.022,4.56,"white",9925225);for(let[n,s]of[[.58,.19],[3.8,.15],[4.45,.24],[4.56,.17]])i.box(e,n,t,s,.07,s,11432001,8542279);for(let n of[-1,1]){i.q(e+n*.36,4.51,t,.79*n,.34,0,0,-.075,0,"white",Tt),i.q(e+n*.36,4.26,t,.75*n,.73,0,0,-.058,0,"white",Tt);let s=e+n*.77;i.box(s,4.71,t,.49,.068,.49,Tt),i.box(s,4.46,t,.26,.415,.26,16772539,16765321,16770472),i.box(s,4.19,t,.32,.055,.32,Tt),i.front(s,4.445,t+.135,.196,.375,"white",16772540);for(let r of[-1,1])i.front(s+r*.134,4.48,t+.139,.019,.47,"white",8210994);i.front(s,4.46,t+.16,2.65,2.65,"halo",16748592,.95),i.side(s,4.46,t,2.45,2.45,"halo",16750388,.7)}i.floor(e+.8,.018,t,4.8,12,"lit",16755799,.69)}function kg(i,e,t,n,s){let r=Vs(-e-2,8),a=parseInt(ja[r][2].slice(1),16),o=17.7;e===-2&&(r=0);let l=2+Math.floor(n()*4),c=8;i.side(o,1.49,t,c,3,"glass"),i.side(o-.02,3.55,t,-c,1.18,"shop"+r);for(let m=0;m<l;m++)i.side(o+.1,10.2+m*12,t,8,12,"wall"+Math.abs(e)%2);let h=4.2+l*12;i.front(o+8.1,h*.5,t+4,16,h,"white",2104884),i.front(o+8.1,h*.5,t-4,16,h,"white",2696508),i.box(o-.61,2.91,t,1.28,.13,7.95,3745850,4727863,Tt),i.side(o-1.27,2.87,t,7.99,.063,"white",a);let f=o-2.55-n()*.9,d=t-.55,u=7.6+r%3*1.1,g=6.6+r%2*.9,x=2.45;(r===0||e===-2)&&(f=13.65,u=6.91,d=t-2.86),i.box(f,u,d,x+.08,g+.1,.24,2038061,6501188),i.front(f,u,d+.128,x,g,"sign"+r),i.front(f,u,d-.128,-x,g,"sign"+r),i.front(f,u,d+.15,x*2.7,g*1.6,"halo",a,.41);for(let m of[-1,1])i.box((f+o)*.5,u+m*g*.4,d,o-f,.11,.13,Tt);if(i.floor(13.3,.019,t,7,14,"lit",a,.89),i.floor(16,.02,t,3.2,8,"lit",16757851,.7),!!s){i.box(o-.06,1.43,t+3.85,.36,2.87,.3,Tt,4994628),i.side(o-1.33,2.75,t,7.7,.09,"white",16769183),i.side(o-.13,1.73,t-1.85,-1.1,2.04,"sign"+Vs(r+3,8));for(let m=0;m<4;m++)i.side(o-.06,1.4,t+m*2-3,.075,2.8,"white",1052447),r%3===0&&(i.side(o-1.22,2.45,t+m*2-3,.41,.58,"dot",16730148),i.front(o-1.22,2.45,t+m*2-3,.41,.58,"dot",16733991),i.side(o-1.3,2.45,t+m*2-3,1.6,1.6,"halo",16732712,.9));for(let m=0;m<3;m++)i.box(o-.24,4.19+m*3.92,t,.55,.13,7.9,Tt,6901858,6243925),i.side(o-.53,4.27+m*3.92,t,7.9,.038,"white",15764842);i.box(o-.91,.53,t+2.9,.7,1.06,1.1,2303287,4533049),i.side(o-1.28,.55,t+2.9,-1,.94,"shop"+r)}}function Vg(i,e,t){i.box(e,1.7,t,.09,3.4,.09,6709621,4670038),i.box(e,2.66,t,.46,1.3,.4,790814);for(let n=0;n<3;n++)i.front(e,3.08-n*.42,t+.21,.34,.34,"dot",2697277),i.box(e,3.28-n*.42,t+.21,.42,.05,.32,Tt);i.box(e,1.1,t,.21,.33,.22,16100135,16759594),i.box(e,1.83,t,.31,.48,.4,1513511)}function Hg(i,e){i.box(1.28,.48,e,.59,.09,2.4,7419974,8864047,13599059);for(let t=0;t<3;t++)i.box(.98,.62+t*.13,e,.055,.105,2.41,7747116,10703170,13341531);for(let t of[1,-1])i.box(1.27,.24,e+t,.51,.5,.085,Tt),i.box(.95,.66,e+t,.1,.6,.08,Tt);i.floor(1.27,.023,e,2.6,4.5,"shade",16777215,.9)}var Rr=[-496,-624],Cr=i=>Rr.some(e=>Math.abs(e-i)<15.64);function Gg(i,e){for(let t=0;t<3;t++)for(let n=0;n<8;n++)i.floor(-1.8-t*3.6,0,e-14+4*n,3.61,4.01,"walk",15522510);for(let t of[-1,1]){i.front(-5.4,-.8,e+16*t,10.82,1.61,"white",2237237);for(let n of[.28,.59,.96])i.front(-5.4,n,e+t*16,10.8,.066,"white",Tt);for(let n=1;n<=6;n++)i.box(-1.79*n,.5,e+t*16,.1,1,.1,Tt);Wf(i,-10.46,e+15.7*t)}for(let t of[.28,.59,.96])i.side(-10.7,t,e,32,.074,"white",Tt);for(let t=-7;t<=7;t++)i.box(-10.7,.5,e+t*2,.112,1,.112,Tt);if(i.side(-10.78,-.8,e,32,1.61,"white",2302520),e===wt){i.box(-5.56,3.43,e,9.47,.56,21.3,2446409,2246208,4752513);for(let t=0;t<4;t++)i.box(-5.56,3.82+t*.21,e,9.51-1.29*t,.22,21.1-1.28*t,5339244,3297884);for(let t of[-1,1]){for(let n=-2;n<=2;n++)i.box(-5.54+t*3.88,1.61,e+n*4.9,.27,3.23,.29,12374217,7636099),i.front(-5.54+t*3.88,2.7,e+n*4.9+.26,.35,.4,"dot",16767863),i.front(-5.54+t*3.88,2.7,e+n*4.9+.32,2,2,"halo",16749117,.74);i.front(-5.56,3.41,e+t*10.73,t*6.16,1.3,"pier"),i.side(-.71,3.41,e,6.16,1.3,"pier")}i.floor(-5.54,.022,e,10,21,"lit",16760433,.58)}else{for(let t of[-1,1])for(let n of[-1,1]){let s=-5+t*3.4,r=e+n*7;i.box(s,.48,r,1.65,.96,1.65,6373461,3418948,2179391),i.front(s,3.21,r,5,5,"tree"),i.side(s,3.21,r,5,5,"tree")}for(let t=0;t<3;t++)i.box(-5.35,.16+t*.295,e,6-t*1.42,.33,6-t*1.42,5980765,4666705,15114095);for(let t=0;t<17;t++){let n=t*gt/17,s=-5.35+Math.cos(n)*1.74,r=e+Math.sin(n)*1.74,a=.98+2*Math.cos(n)**2;i.box(s,.84+a*.5,r,.13,a,.13,16760414,16736567,16772502),i.front(s,.85+a,r,1.88,1.88,"halo",16736537,.9)}}}function Wg(i,e){let t=new An,n=i*32,s=n+16,r=Jt(i*193+102);for(let l of[1.875,5.625,16.1+jt])for(let c=0;c<8;c++)t.floor(l,0,n+2+c*4,l>16?3.21:3.753,4.005,"walk",l>16?13021647:14015226);for(let l=0;l<8;l++)for(let c=0;c<4;c++){let h=11.5+l*8,f=n+4+c*8;h>25&&h<57&&f>64&&f<224||t.floor(h,0,f,8.009,8.009,"stone",l<2?12234938:10984876)}let a=t.len;for(let l=0;l<4;l++)t.floor(11,.001,n+l*8+4,7.01,8.012,"road"),t.floor(11,.009,n+l*8+4,.126,3.65,"white",15195601);for(let l of[7.53,14.47]){t.floor(l,.005,s,.14,32,"white",11968673);for(let c=0;c<2;c++)t.floor(l+(l<10?1:-1)*(.26+c*.16),.007,s,.092,32,"white",16757302)}for(let l=a;l<t.len;l++)t.faces[l][0]+=jt;if(Rr.includes(s))Gg(t,s);else{t.floor(.21,.008,s,.39,32,"white",7762314),t.side(.035,.083,s,32,.165,"white",Tt);for(let l=0;l<3;l++){let c=[.26,.57,.96][l];t.side(.113,c,s,32,l===2?.079:.038,"white",2236987),t.floor(.1,c+.027,s,.068,32,"white",13732965),t.side(.114,c+.031,s,32,.014,"white",15316087)}for(let l=0;l<16;l++){let c=n+2*l;t.box(.1,.5,c,.105,1,.105,Tt,3749961,Hf),e&&t.box(.1,.135,c,.18,.27,.18,Tt)}}let o=t.len;for(let l=0;l<4;l++)kg(t,i*4+l,n+l*8+4,r,e);for(let l=o;l<t.len;l++)t.faces[l][0]+=jt;for(let l=0;l<2;l++){let c=n+l*16+10;(n<64||n>=224||l===0&&i!==4)&&Wf(t,.52,c);let h=n+l*16+2;h<-640&&h>-694||Math.abs(h-Ee)<76||Math.abs(h-wt)<48||Math.abs(h-zn)<40||(t.box(6.73,.29,h,1.12,.58,2.83,4670035,3749191,6120034),t.box(6.73,1.79,h,.23,3.1,.27,2760490,3285299),t.front(6.73,4.53,h,5.65,5.1,"tree"),t.side(6.73,4.53,h,5.4,5.1,"tree"),e&&(t.q(6.73,4.41,h,3.6,0,3.6,0,-4.88,0,"tree",15713469),t.floor(6.2,.025,h,5,8,"shade",16777215,.75)))}if(Rr.includes(s)||Hg(t,n+5),Vs(i,2)===1){let l=t.len,c=n+21;for(let h=0;h<10;h++)t.floor(8.115+h*.64,.021,c,.34,3.7,"white",16760126);for(let h of[1,-1])t.floor(11+h*1.73,.025,c+h*3,3.34,.23,"white",16048574);for(let h of[7.12,14.88])Vg(t,h,c+2.13);if(t.box(6.95,3.86,c+2.13,.071,1.12,.08,11049115),t.front(6.76,4.12,c+2.23,1.92,.66,"street"),e)for(let h of[7.09,14.91])for(let f=0;f<6;f++)t.floor(h,.016,c-1.45+f*.52,.62,.42,"white",14128693);for(let h=l;h<t.len;h++)t.faces[h][0]+=jt}return t}function Xg(i,e){let n=i.len;i.box(16,12,e,4.14,24,4.14,11163970,6830153,5386812);for(let s of[-1,1]){for(let r=0;r<6;r++)i.front(16,r*4+2,e+2.074*s,4.14,4.001,"brick"),i.side(16+2.074*s,r*4+2,e,4.14,4.001,"brick",13215168);i.front(16,2.25,e+2.105*s,1.46,2.41,"white",4662840),i.side(16+2.105*s,2.25,e,1.46,2.41,"white",4662840)}for(let s of[-1,1])for(let r of[-1,1])i.box(16+1.97*s,11.8,e+1.97*r,.42,23.6,.42,15381371,9786455);for(let s of[.7,3.92,16.2,16.8,21.6,23.8])i.box(16,s,e,4.64,.37,4.64,15705961,11297877,16760178);for(let s of[-1,1]){i.front(16,19.14,e+2.1*s,3.28*s,3.28,"clock"),i.side(16+2.1*s,19.14,e,-s*3.28,3.28,"clock");for(let r of[-1,0,1])i.front(16+r*.86,10.41,e+2.09*s,.48,8.24,"white",4399676),i.side(16+2.09*s,10.41,e+r*.86,.48,8.24,"white",5712954)}i.box(16,25.2,e,3.49,2.68,3.49,16765819,15960657);for(let s=0;s<5;s++)i.box(16,26.66+s*.26,e,4.57-.74*s,.28,4.57-.74*s,2503497,1850443);i.box(16,29,e,.083,4,.083,Hf),i.front(16,23,e+2.43,10,14,"halo",16746291,.68);for(let s=n;s<i.len;s++){let r=i.faces[s];for(let a=0;a<9;a++)r[a]=(r[a]-(a===0?16:a===2?e:0))*1.42+(a===0?16:a===2?e:0)}}function Xf(){let i=new Map,e=new An,t=new An,n=Vf();Xg(e,zn);for(let s of[-737,257])t.box(40,.56,s,80,1.12,.5,Tt),t.front(9,3,s,20,7,"tree");return(s,r,a)=>{let o=Math.floor(r/32),l=n(s,r);for(let c=o-4;c<=o+4;c++){if(c<-23||c>7)continue;let h=(c+.5)*32-r,f=Math.abs(o-c)<=1;if(Math.abs(h)>138||!f&&-h*Math.cos(a)<-35)continue;let d=c+"_"+f;i.has(d)||i.set(d,Wg(c,f)),l.push(i.get(d))}for(let c of i.keys())Math.abs(parseInt(c)-o)>5&&i.delete(c);return Math.abs(r-zn)<157&&l.push(e),(r>120||r<-605)&&l.push(t),l}}function qf(i,e,t,n){let s=i.len,r=Ir(t),a=t%20>=8&&t%20<10;for(let o=-1;o<=1;o++){let l=is(e)+o*64+2.13;for(let c of[7.12,14.88]){let h=r?3.08:a?2.66:2.24,f=r?16724e3:a?16759078:1900429;for(let d of[-1,1])i.front(c,h,l+.215*d,.34,.34,"dot",f),i.front(c,1.83,l+.21*d,.33,.35,"man"+ +r);i.sprite(c,h,l,.96,.96,n,"halo",f,.94),i.side(c+(c<10?.166:-.166),1.83,l,.36,.4,"man"+ +r),i.floor(c,.03,l,1.55,4,"lit",f,.82)}}for(let o=s;o<i.len;o++)i.faces[o][0]+=jt}function Yf(i,e,t){for(let n=-1;n<=1;n++){let s=Math.round((e+48)/175)+n,r=-25.5+Math.sin(t*.054+s)*5,a=s*175-48+Math.sin(t*.057+s)*7,o=.18*Math.sin(1.62*t+s)-.84;i.box(r,o,a,12,1.23,3.34,4529709,2104876,16756576),i.front(r,o+.29,a+1.72,12,.11,"white",zg),i.box(r+.6,o+1.22,a,7.6,1.5,2.9,6697256,Tt);for(let l=-3;l<=3;l++)i.front(r+.5+l,o+1.24,a+1.46,.82,.8,"white",16762472);for(let l of[-1,0,1]){let c=l===0?10.5:l===1?7.5:6,h=r+l*4;i.box(h-1,o+c*.5+1.5,a,.112,c,.12,Tt),i.front(h,o+c*.5+1.72,a+.04,c*.56,c,"sail"),i.front(h,o+c*.5+1.75,a+.07,c,c,"halo",16721163,.52)}i.front(r,o-1.99,a+.4,14,3,"lit",16470828,.73)}for(let n=-1;n<=1;n++){let s=e-Vs(t*2.16+e+110,300)+150-n*300,r=-66,a=.16*Math.sin(t*1.8)-.5;i.box(r,a,s,7,2.37,26,1070934,1140053,16244671),i.box(r,a+2.39,s,6.75,2.51,24,16375466,16375486),i.box(r,a+3.77,s,7.57,.25,26,2442047),i.box(r,a+4.27,s,2,1.9,2,2435129);for(let o=-7;o<=7;o++)i.side(r+3.39,a+2.61,s+o*1.51,1.19,1.38,"white",o%3?16760153:3683392)}}function Zf(){let i=Array.from({length:36},(e,t)=>({z:t%2?t*32-735:t*32-730,dir:t%2?-1:1,bus:t%5===0}));return(e,t,n,s)=>{for(let r of i){let{dir:a,bus:o}=r,l=jt+(a===1?12.65:9.34),c=o?10:4.47,h=(is(r.z)-r.z)*a,f=3.63+c/2,d=s*7.2;n%20>=8&&h>=f-.001&&(d=Math.min(d,Math.max(0,h-f))),r.z+=a*d,r.z>328&&(r.z-=1152),r.z<-824&&(r.z+=1152);let u=r.z;if(Math.abs(u-t)>91)continue;let g=o?2.5:1.79;if(e.floor(l,.031,u,g*1.85,c*1.36,"shade",16777215,.98),o){e.box(l,2.21,u,g,3.92,c,12004904,11545636,16568709);for(let x of[-1,1]){e.side(l+x*1.26,1.99,u,10,.29,"white",16762730);for(let m=0;m<6;m++)for(let p of[1.49,3.19])e.side(l+x*1.26,p,u+m*1.5-3.75,1.36,1.01,"white",m%2?2237495:4733256);e.front(l,3.19,u+x*5.01,2.31,1.32,"white",2104626),e.front(l,1.52,u+x*5.01,2.31,1.35,"white",1381931)}e.front(l,2.19,u+a*5.04,a*2.25,.48,"route")}else{e.box(l,.57,u,g,.63,c,13509156,11869477,15940145),e.box(l,1.12,u-.05,1.62,.57,2.54,2238265,2039858),e.box(l,1.44,u-.05,1.69,.1,2.65,14999250,13155794,16444644);for(let x of[-1,1])e.side(l+x*.904,.614,u,.66*x,.33,"cab"),e.side(l+x*.816,1.14,u,.1,.55,"white",14538189),e.front(l,1.583,u+x*.17,.55*x,.2,"taxi")}for(let x of[-1,1]){for(let m of[-1,1])e.side(l+x*(g*.5+.02),.33,u+m*c*.31,.68,.68,"dot",1315878);for(let m of[-1,1]){let p=m===a?16773046:16720396,w=l+x*g*.35,v=u+m*(c/2+.04);e.front(w,.61,v,.34,.175,"white",p),e.front(w,.61,v+m*.025,1.53,1.42,"halo",p,.88),e.floor(w,.04,v+1.04*m,.95,4.1,"lit",p,.78)}}e.front(l,.45,u+c*.5+.06,.47,.17,"white",a===1?16774875:16761910)}}}function uc(i,e,t){let n=i.x,s=i.z;function r(l,c){if(i.roof)return Ar(l,c,!0);if(s>-645&&c<=-645&&Math.abs(l-28)<7.55)return!1;if(l<.48&&!Cr(c))return!0;if(l<.48){if(Math.abs(c-wt)<11&&Math.abs(Math.abs(l+5.54)-3.88)<.42&&Math.abs(c-wt-Math.round((c-wt)/4.9)*4.9)<.43)return!0;for(let d of[-624])if(Math.abs(c-d)<3.32&&Math.abs(l+5.35)<3.32||Math.abs(Math.abs(c-d)-7)<1.14&&Math.abs(Math.abs(l+5)-3.4)<1.14)return!0}if(Ar(l,c))return!0;let h=Math.round((c-2)/16)*16+2;if(!(h<-640&&h>-694)&&Math.abs(l-6.73)<.81&&Math.abs(c-h)<1.74&&Math.abs(h-Ee)>=76&&Math.abs(h-wt)>=48&&Math.abs(h-zn)>=40)return!0;let f=Math.round((c-10)/16)*16+10;return l>.12&&l<.9&&Math.abs(c-f)<.4&&(f<64||f>=224||Vs(f,32)===10&&Math.floor(f/32)!==4)||l<1.93&&Math.abs(Vs(c+11,32)-16)<1.54&&!Cr(c)||Math.abs(c-is(c)-2.13)<.46&&(Math.abs(l-jt-7.12)<.5||Math.abs(l-jt-14.88)<.5)}let a=ft(n+e,i.roof?-20:Cr(s)?-10.11:.48,jt+15.95),o=ft(s+t,...Fa);return r(a,s)||(i.x=a),r(i.x,o)||(i.z=o),i.roof=hs(i.x,i.z,i.roof),Math.hypot(i.x-n,i.z-s)}function Jf(){let i=Jt(1956),e=[];function t(s,r,a,o,l=null){let c=e.length+80,h=La({u:s,d:r,angle:o,pose:a,route:l,s:.92+i()*.12,phase:i()*6,offset:i()*120,speed:.86+i()*.57},c);return h.look%2===0&&(h.s*=.955),e.push(h),h}function n(s,r,a,o,l=!1){let c=Math.atan2(a-s,r-o);t(s,r,"photo",c),t(a,o,l?"relax":"model",c+Math.PI),l&&t(a+.61*Math.cos(c),o+.61*Math.sin(c),"model",c+Math.PI+.25)}n(-4.46,-11.6,-3.34,-7.7,!0),n(-4.86,-21.1,-3.6,-17.7,!0),n(4.67,-20.8,3.67,-17.6),n(5.42,-10.9,4.32,-7.3),n(9,-6.56,9.44,-1.62,!0),n(-10,-6,-9,-1.71),n(-1.66,1.6,-2.38,4.1),n(4.16,22,6.39,24.8);for(let[s,r,a]of[[-7.9,-4,2.8],[2.78,-3.6,3.4],[-6.14,-12.6,2.4],[12,-10,3.65],[-9.2,12.6,.27],[7.65,12.74,-.31]])t(s,r,"photo",a);for(let s=0;s<13;s++){let r=[-7.46,-4.79,-1.31,1.25,2.59,4.7,7.62][s%7],a=t(r,0,null,0,{axis:"d",low:-14,high:s%7===2||s%7===3?31:14.1});a.offset=s*4.23+1.13}for(let s=0;s<6;s++)t(s%2?15:13,0,null,s%2?0:Math.PI,{escalator:!0,offset:Math.floor(s/2)*3.57});for(let s=0;s<27;s++){let r=[-7.2,-5.94,-3.27,-1.31,1.38,3.11,6,7.33][s%8];t(r,0,null,0,{axis:"d",low:16.32,high:77.1})}for(let s=0;s<7;s++)t((s%2?1:-1)*9.18,19+s*8,"idle",s%2?1.57:-1.57);for(let s of[-5.45,-3.68,-1.57,1.51,3.84,5.91])t(s,0,null,0,{axis:"d",low:72,high:99});n(-41.4,111.5,-45.55,111,!0),n(-39.8,117.5,-44.26,117.7,!0),n(-38.56,107,-43.32,105.88),n(-44.24,127.19,-45.63,132.32),n(-24.1,127.7,-23.89,132,!0),n(-8.69,128.2,-9.42,132);for(let[s,r,a]of[[-44.11,114,-1.53],[-46.78,119,-1.42],[-46,109,-1.68],[-45.8,123.4,-1.24],[-46.46,101,-1.73],[-46,96,-2.37],[-40.1,132.18,-2.93],[-17,132,3.33],[-30,132.6,3.67],[-35.1,132,3.2],[-14,93,-.26]])t(s,r,"photo",a);for(let s=0;s<14;s++)t(0,[97,99,108,110,115,120,128][s%7],null,0,{axis:"u",low:-36.52,high:15});return(s,r,a,o)=>{let l=-554-r.z;if(l<-62||l>172)return;let c=Math.abs(l-15),h=Math.sin(r.yaw),f=-Math.cos(r.yaw);for(let d of e){let{u,d:g,route:x}=d;if(x)if(x.escalator){let v=(a*.63+x.offset)%10.71-.48;g=u===13?v:9.71-v}else{let v=x.high-x.low,y=(d.offset+a*d.speed)%(2*v),T=x.low+Math.min(y,2*v),I=Math.PI*(ft((y-v+.47)/.94)+ft((y-2*v+.47)/.94)+ft((y+.47)/.94)-1);x.axis==="d"?(g=T,d.angle=Math.PI+I):(u=T,d.angle=Math.PI*.5+I),d.phase=a*d.speed*5.16+d.id}Math.abs(u)<3.32&&(c=Math.min(c,Math.abs(g-15))),d.x=28+u,d.z=-554-g;let m=d.x-r.x,p=d.z-r.z,w=m*m+p*p;w>1764||w<.25||m*h+p*f<-.62||g>=91&&!r.roof&&l>91||Math.abs(l-g)>36||l>17&&l<75&&g<0||(d.base=Vr(d.x,d.z,g>=91),br(s,d,Math.sqrt(w),r.yaw,a))}if(Math.abs(l-15)<44)for(let[d,u]of[[-6.66,1.95],[0,3.64],[6.66,1.95]]){let g=ft((5.1-(d===0?c:Math.abs(l-15)))*.34);for(let x of[-1,1])for(let m=0;m<2;m++){let p=u*.5,w=m+.5+g*(1.99-m*.86),v=28+d+p*x*w,y=-569+.13+.056*m-.18*(d===0);s.front(v,3.84+1.92,y,p,3.8,"glazing",12837878,.59),s.front(v-x*(p/2-.024),3.84+1.92,y+.015,.052,3.87,"railLight",15517834),s.front(v,3.84+1.37,y+.012,p,.043,"white",16775647,.76)}}}}var dc=["\u5629\uFF0C\u500B\u6D77\u666F\u597D\u649A\u975A\uFF01","\u4EC6\u8857\uFF0C\u5C3E\u73ED\u8239\u8D70\u5497\uFF01","\u5582\uFF0C\u4ECA\u665A\u98DF\u54A9\u597D\uFF1F","\u884C\u6162\u5572\u5566\uFF0C\u7B49\u57CB\u6211\u5440\uFF01","\u5C4C\uFF0C\u53C8\u843D\u96E8\uFF1F","\u5F71\u5F35\u76F8\u5148\u5566\uFF01","\u771F\u4FC2\u597D\u9B3C\u591A\u4EBA\u3002","\u6709\u5187\u4EBA\u60F3\u98DF\u9B5A\u86CB\u5440\uFF1F","\u524D\u9762\u8F49\u5DE6\u5C31\u4FC2\u78BC\u982D\u5587\u3002","\u75F4\u7DDA\uFF0C\u67B6\u8ECA\u5481\u649A\u5FEB\uFF01","\u904E\u5497\u99AC\u8DEF\u5148\u8B1B\u5566\u3002","\u98DF\u7897\u96F2\u541E\u9EB5\u5148\u3002"];function Kf(){let i=Jt(187),e=[];for(let l=0;l<20;l++){let c={x:[2.28,3.45,4.69,5.45,9.6][l%5]+(i()-.5)*.32,dir:l%2?1:-1,s:.86+.16*i(),phase:i()*5,z:(l/20-.5)*102+(i()-.5)*4,style:l%4,speed:.89+i()*.6};e.push(La(c,l))}Object.assign(e[8],{z:-6.8,x:4.52,dir:-1,style:1,top:16749641}),Object.assign(e[9],{z:-9.6,x:2.16,dir:1,style:0,top:14640752}),e[10].z=46;let t=[],n=Jf();for(let l=0;l<17;l++){let c=l<6,h=l>=6&&l<12;t.push({...e[l],x:c?26+l*5.9:h?Bn(l-6)+.53:50+l%3*2.31,center:c?Ee:h?-490:wt,span:c?8:h?9:31,offset:i()*53,base:c?1.8:h?.128:0,speed:h?.28:1.08,indoor:c})}let s,r=2,a=-1,o=-1;return(l,c,h,f,d,u)=>{n(l,c,h,f);let g,x=12;for(let m of t){if(Math.abs(c.z-m.center)>74)continue;let w=(h*m.speed+m.offset)%(4*m.span);m.z=m.center-m.span+Math.min(w,4*m.span-w),m.dir=w<2*m.span?1:-1,m.phase+=f*m.speed*4.8;let v=m.x-c.x,y=m.z-c.z,T=Math.hypot(v,y),I=v*Math.sin(c.yaw)-y*Math.cos(c.yaw);T<.56||T>46||I<-T*.14||m.indoor&&(c.x<11||c.x>67)||(br(l,m,T,c.yaw,h),T<x&&T>1.3&&I>T*.78&&(!m.indoor||c.x>22&&c.x<61)&&(x=T,g=m))}for(let m of e){m.z+=f*m.dir*m.speed,m.phase+=f*m.speed*4.84,Math.abs(m.z-c.z)>53&&(m.z=Math.abs(m.z-c.z)>100?c.z+(i()-.5)*98:c.z-Math.sign(m.z-c.z)*(48+i()*5),m.dir=i()>.5?1:-1);let p=m.x-c.x,w=m.z-c.z,v=Math.hypot(p,w);c.roof||c.x>10&&c.z<-568&&c.z>-645||v<.52||v>51||p*Math.sin(c.yaw)-w*Math.cos(c.yaw)<v*-.14||(br(l,m,v,c.yaw,h),v<x&&v>1.3&&p*Math.sin(c.yaw)-w*Math.cos(c.yaw)>v*.78&&(x=v,g=m))}if(d&&h>r&&g){s=g,a=h+3.4,r=h+6.5+i()*4;let m=(o+1+Math.floor(i()*(dc.length-1)))%dc.length;o<0&&(m=0),o=m,u(dc[m],g)}else u(null,h<a?s:null)}}function $f(){let i,e,t,n,s=0,r=!1,a=[],o=0;function l(f,d,u,g,x="sine",m=0){let p=i.createOscillator(),w=i.createGain();if(p.type=x,p.frequency.value=d,w.gain.setValueAtTime(1e-5,f),w.gain.linearRampToValueAtTime(u,f+.004),w.gain.exponentialRampToValueAtTime(1e-5,f+g),p.connect(w),i.createStereoPanner){let v=i.createStereoPanner();v.pan.value=m,w.connect(v).connect(e)}else w.connect(e);p.start(f),p.stop(f+g+.01)}function c(){a=window.speechSynthesis?.getVoices().filter(f=>/^(zh[-_]HK|yue)/i.test(f.lang))||[]}function h(){let f=window.AudioContext||window.webkitAudioContext;if(!f)return;i=new f,e=i.createGain(),e.connect(i.destination),e.gain.value=.68;let d=i.createBuffer(1,i.sampleRate*4,i.sampleRate),u=d.getChannelData(0);for(let x=0;x<u.length;x++)u[x]=Math.random()-.5;let g=i.createBufferSource();g.buffer=d,g.loop=!0,t=i.createGain(),t.gain.value=.04,n=i.createBiquadFilter(),n.type="lowpass",n.frequency.value=1700,g.connect(n).connect(t).connect(e),g.start(),c(),window.speechSynthesis?.addEventListener("voiceschanged",c)}return{get active(){return r},set(f){return f&&!i&&h(),r=f&&!!i,r?(i.resume().catch(()=>{}),s=0):(i?.suspend(),window.speechSynthesis?.cancel()),r},speak(f,d){if(!d||!a.length||!r||!window.SpeechSynthesisUtterance)return;let u=new SpeechSynthesisUtterance(f);u.voice=a[Math.floor(Math.random()*a.length)],u.lang=u.voice.lang,u.volume=.49,u.rate=1.06,window.speechSynthesis.cancel(),window.speechSynthesis.speak(u)},tick(f,d,u){if(!r)return;let g=i.currentTime;t.gain.setTargetAtTime((.076+.032*Math.sin(d*1.38)+.012*Math.sin(d*3.4))/(1+Math.max(0,f.x)*.181),g,.21),n.frequency.setTargetAtTime(1300+720*Math.sin(d*1.38),g,.16);let x=jt+(f.x>jt+11?14.88:7.12)-f.x,m=is(f.z)-f.z+2.13,p=Math.hypot(x,m);if(p<32&&s<g+.09){let w=Ir(d),v=Math.max(s,g),y=.19/(1+p*p*.041),T=ft((x*Math.cos(f.yaw)+m*Math.sin(f.yaw))/(1+p),-.88,.88);l(v,w?1005:872,y,w?.093:.165,"sine",T),l(v,w?2019:1755,y*.44,.055,"sine",T),l(v,2540,y*.19,.026,"triangle",T),s=v+(w?.132:.88)}o+=u,o>.84+f.speed*.12&&(o=0,l(g,86+Math.random()*21,.076,.092,"triangle"))}}}var Le=i=>document.getElementById(i);function _c(i){let[,,e,t,n,s,r=!1]=i,a=i===cs[0]?ft(11.5*innerHeight/innerWidth-17.6,0,8):0;return{x:e,z:t+a,yaw:n,pitch:s-a*.007,roof:r,speed:0}}var Oa=new URLSearchParams(window.location.search).get("start"),Qf=_c(cs[0]),qg={...Qf},Vn=fc(),Nr=$f(),vc=["quality","sens","voice","hints","debug"],Ha=new Set,ka=Le("panel"),Ai=!1,Pr=!1,Lr=!1,eu=!1,Ga=!1,pn=0,Gs=0,Ba=0,za=0,pc=0,Hs,ss,kn=1,Wa=0,ve=Qf,Dr=Le("city"),mc=Le("harbour"),Ci=Le("stick"),gc=Le("stats"),tu="vh-night-position-2",nu="vh-night-controls-1";function ri(){try{localStorage.setItem(tu,JSON.stringify({x:ve.x,z:ve.z,yaw:ve.yaw,pitch:ve.pitch,roof:ve.roof})),localStorage.setItem(nu,JSON.stringify(Object.fromEntries([...vc.map(i=>[i,Le(i).type==="checkbox"?Le(i).checked:Le(i).value]),["muted",Lr]])))}catch{}}try{let i=JSON.parse(localStorage.getItem(tu)),e=JSON.parse(localStorage.getItem(nu));if(!Oa&&i&&(!i.roof||hs(i.x,i.z,!0))&&i.z>=Fa[0]&&i.z<=Fa[1]&&i.x>=(i.roof&&hs(i.x,i.z,!0)?-20:Cr(i.z)?-10.11:.48)&&i.x<=jt+15.95&&!Ar(i.x,i.z,i.roof)&&isFinite(i.yaw)&&Math.abs(i.pitch)<1.4&&Object.assign(ve,i),Oa&&Er[(+Oa+9)%10]&&Object.assign(ve,_c(Er[(+Oa+9)%10])),e){Lr=e.muted;for(let t of vc)e[t]!=null&&(Le(t)[Le(t).type==="checkbox"?"checked":"value"]=e[t])}}catch{}var Ur=[0,0],Ei,Xa,qa,jf=Array.from({length:20},()=>Le("ticks").appendChild(document.createElement("span")));function Fr(i){let e=Nr.set(i);Le("muted").style.display=e?"none":"",Le("loud").style.display=e?"":"none",Le("sound").title=e?"\u975C\u97F3 (M)":"\u958B\u555F\u8072\u97F3 (M)",Le("sound").setAttribute("aria-label",Le("sound").title)}function Ws(){Pr||(Pr=!0,Lr||Fr(!0))}function Ya(){Ai=!1,Ha.clear(),Ei=null,qa=Xa=null,Ur=[0,0],Ci.firstElementChild.style.transform="",Le("run").classList.remove("active")}var os=Le("places");function xc(i){Ya(),Object.assign(ve,_c(Er[i])),Wa=0,os.open?as():ri(),Ws()}Er.forEach(([i,e],t)=>{let n=document.createElement("button");n.innerHTML="<b>"+(t===9?"0":String(t+1).padStart(2,"0"))+"</b><span><strong>"+i+"</strong><small>"+e+"</small></span>",n.onclick=()=>xc(t),Le("spots").appendChild(n)});Le("go").onclick=Le("radar").onclick=()=>Va(os);Le("back").onclick=as;os.oncancel=i=>{i.preventDefault(),as()};function Va(i=ka){Ya(),eu=Nr.active,Fr(!1),Ga=!0,ri(),i.showModal()}function as(){os.open&&os.close(),ka.open&&ka.close(),Ga=!1,eu&&Fr(!0),ri(),Gs=performance.now()}Le("sound").onclick=()=>{Pr=!0,Lr=Nr.active,Fr(!Lr),ri()};Le("gear").onclick=()=>Va();Le("close").onclick=Le("resume").onclick=as;ka.oncancel=i=>{i.preventDefault(),as()};Le("reset").onclick=()=>{Object.assign(ve,qg),Wa=0,as()};Le("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Le("full").hidden=!0}};document.fullscreenEnabled||(Le("full").hidden=!0);document.addEventListener("fullscreenchange",()=>{Le("full").title=document.fullscreenElement?"\u96E2\u958B\u5168\u87A2\u5E55":"\u5168\u87A2\u5E55"});function Yg(i,e){let t=Number(Le("sens").value)*27e-6;ve.yaw+=i*t,ve.pitch=ft(ve.pitch-e*t,-1.2,1.13)}Dr.onpointerdown=i=>{Ws(),Dr.setPointerCapture(i.pointerId),Ei={id:i.pointerId,x:i.clientX,y:i.clientY}};Dr.onpointermove=i=>{Ei?.id===i.pointerId&&(Yg(i.clientX-Ei.x,i.clientY-Ei.y),Ei.x=i.clientX,Ei.y=i.clientY)};Dr.onlostpointercapture=()=>Ei=null;function iu(i){let e=Ci.getBoundingClientRect(),t=i.clientX-e.x-e.width/2,n=i.clientY-e.y-e.height/2,s=e.width*.314,r=Math.max(s,Math.hypot(t,n));Ur=[t/r,-n/r],Ci.firstElementChild.style.transform="translate("+t/r*s+"px,"+n/r*s+"px)"}Ci.onpointerdown=i=>{Ws(),Xa=i.pointerId,Ci.setPointerCapture(i.pointerId),iu(i)};Ci.onpointermove=i=>{i.pointerId===Xa&&iu(i)};Ci.onlostpointercapture=()=>{Xa=null,Ur=[0,0],Ci.firstElementChild.style.transform=""};Le("run").onpointerdown=i=>{Ws(),Le("run").setPointerCapture(i.pointerId),qa=i.pointerId,Le("run").classList.add("active")};Le("run").onlostpointercapture=()=>{qa=null,Le("run").classList.remove("active")};window.addEventListener("keydown",i=>{if(i.altKey||i.metaKey||i.ctrlKey||i.repeat)return;if(Ga){i.code==="KeyP"||i.code==="KeyG"?as():os.open&&/^Digit[0-9]$/.test(i.code)&&xc((+i.code[5]+9)%10);return}if(i.code==="KeyG"){Va(os);return}if(/^Digit[0-9]$/.test(i.code)){xc((+i.code[5]+9)%10);return}let e=i.code;if(e==="KeyP"||e==="Escape"){Va();return}e==="KeyR"&&(Ws(),Ai=!Ai),["KeyW","KeyS"].includes(e)&&(Ai=!1),e==="KeyM"&&Le("sound").click(),e==="KeyF"&&Le("full").click(),e==="KeyH"&&(Le("hud").hidden=!Le("hud").hidden),(e.startsWith("Arrow")||["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(e))&&(Ws(),i.preventDefault(),Ha.add(e))});window.addEventListener("keyup",i=>Ha.delete(i.code));window.addEventListener("blur",()=>{Ya(),ri()});window.addEventListener("pagehide",ri);document.addEventListener("visibilitychange",()=>{document.hidden?(Ya(),ri(),Fr(!1),Pr=!1):Gs=performance.now()});function Zg(i){let e=g=>+Ha.has(g);ve.yaw+=(e("ArrowRight")-e("ArrowLeft"))*i*1.69,ve.pitch=ft(ve.pitch+(e("ArrowUp")-e("ArrowDown"))*i*1.21,-1.2,1.13);let t=e("KeyD")-e("KeyA")+Ur[0],n=e("KeyW")-e("KeyS")+Ur[1];Ai&&(n=1);let s=Math.hypot(t,n),r=Ai||qa!=null||e("ShiftLeft")||e("ShiftRight"),a=(r?40/3.6:2.16)*Math.min(1,s);if(ve.speed+=ft(a-ve.speed,-i*26,i*15),s===0)return ve.speed=0,0;let o=Math.sin(ve.yaw),l=Math.cos(ve.yaw),c=ve.speed*i/s,h=(n*o+t*l)*c,f=(-n*l+t*o)*c,d=Math.ceil(Math.hypot(h,f)/.2),u=0;for(let g=0;g<d;g++)u+=uc(ve,h/d,f/d);return Ai&&u<1e-4&&(Ai=!1),Wa+=u*(r?2.4:3.9),u}var Jg=Le("map").getContext("2d");function Kg(){let i=Jg;i.clearRect(0,0,360,360),i.save(),i.translate(180,180),Je(i,"#0d1624cf",0,0,178),i.strokeStyle="#ffffff88",i.lineWidth=2,i.stroke(),i.beginPath(),i.arc(0,0,169,0,gt),i.clip(),i.rotate(-ve.yaw+.14),i.scale(3.42,3.42),i.translate(-ve.x,0),D(i,"#14495e",-100,-100,100,200);for(let o=0;o<3;o++)Mt(i,"#25758a",.65,-4-o*6,-100,-4-o*6,100);D(i,"#59626c",0,-100,150,200),Mt(i,"#a3c5c5",.85,0,-100,0,100),D(i,"#7e8891",1,-100,9,200),D(i,"#354050",81,-100,66,200),D(i,"#b4b6b9",71.5,-100,7,200);for(let[o,l,c,h]of Na)D(i,"#2d3844",o,c-ve.z,l-o,h-c);let e=Ee-ve.z,t=wt-ve.z;D(i,"#2b3542",19,e-80,42,160),D(i,"#9f8a76",13,e-7.8,53,15.6),D(i,"#7e705f",22,e-11,39,22);for(let o=0;o<5;o++)for(let l of[13,62])D(i,"#efd29f",l+o*.85,e-7.8,.4,15.6);D(i,"#60cdc3",68,e-13,3,9),D(i,"#323747",57,t-47,11,94);for(let o=0;o<6;o++)D(i,"#94c4ad",Bn(o)-1,t-23,2.2,43),Je(i,"#ffbf5c",Bn(o),t+20,1.14);D(i,"#dfba77",12.5,zn-ve.z-3.5,7,7);for(let[o,l]of[[21,e],[69,e-9],[14,t+20],[55,t+2],[16,zn-ve.z]])Je(i,"#142639",o,l,3),Je(i,"#ffc44f",o,l,1.78);let n=is(ve.z)-ve.z;for(let o=-1;o<=1;o++)Je(i,Ir(pn)?"#57fec4":"#fd8952",71,n+o*64,1.29);for(let o of Rr){let l=o-ve.z;Math.abs(l)<62&&(D(i,"#747884",-10.8,l-16,12,32),Je(i,"#19263a",-5.35,l,3.15),Je(i,"#ffc247",-5.35,l,2.4))}let s=-554-ve.z;D(i,"#373644",10,s-91,54,91),D(i,"#b89566",17,s-79,22,64),D(i,"#728a77",-20,s-134,69,43);for(let[o,l,c]of[[0,24,12],[79,30,8]]){D(i,"#846a56",28-c,s-o-.4*l,2*c,l*.4);for(let h=0;h<l;h+=3)D(i,"#ffe4ab",28-c,s-o-.4*h,2*c,.45)}for(let[,,o,l]of cs)Je(i,"#1d2335",o,l-ve.z,3),Je(i,"#ffbf56",o,l-ve.z,1.9);i.restore(),i.save(),i.translate(180,180),i.rotate(.14),Rt(i,"#ffffff38",0,0,-53,-83,53,-83),Rt(i,"#fff9df",0,-29,-22,23,0,15,22,23),Rt(i,"#ff6824",0,-20,-14,16,0,10,14,16),i.restore();let r=180+145*Math.cos(.14-ve.yaw),a=180+145*Math.sin(.14-ve.yaw);Je(i,"#0e162ad9",r,a,19),i.fillStyle="white",i.textAlign="center",i.textBaseline="middle",i.font="bold 24px Barlow,Arial",i.fillText("N",r,a)}var rs=new G;function $g(i,e){let t=Le("speech");if(i&&(t.textContent=i,Nr.speak(i,Le("voice").checked)),!e){t.hidden=!0;return}rs.set(e.x,1.92*e.s+.18+(e.base||0),e.z).project(Vn),t.hidden=rs.z>1||rs.z<0||Math.abs(rs.x)>.88||Math.abs(rs.y)>.85||Math.hypot(e.x-ve.x,e.z-ve.z)>16,t.hidden||(t.style.left=ft(innerWidth*(.5+rs.x*.5),99,innerWidth-99)+"px",t.style.top=(.5-rs.y*.5)*innerHeight+"px")}async function jg(){let i={};await Promise.all([["faces","visitors.webp"],["shops","boutiques.webp"],["island","skyline.webp"]].map(async([w,v])=>{let y=new Image;y.src=v;try{await y.decode(),i[w]=y}catch{console.warn("Texture fallback",v)}})),Cc(i);let e=Uf(Dr,mc,i.island),t=e.name.includes("CPU"),n=e.ocean,s=Xf(),r=Zf(),a=Kf(),o=new An(!t),l=!1,c=0,h="";function f(){let w=Le("quality").value,v=w==="high"?t?18e5:38e5:w==="eco"?62e4:t?131e4:234e4;t&&w==="auto"&&l&&(v=4e5);let y=Math.min(devicePixelRatio,w==="high"?2:1.5,Math.sqrt(v/(innerWidth*innerHeight)))*(w==="auto"&&(!t||l)?kn:1);Hs=Math.round(innerWidth*y),ss=Math.round(innerHeight*y),t&&(mc.width=Hs,mc.height=ss),e.resize(Hs,ss),Vn.aspect=Hs/ss,Vn.fov=Vn.aspect<1?77:64,Vn.updateProjectionMatrix()}function d(){kn=1,f(),Le("help").hidden=!Le("hints").checked,gc.hidden=!Le("debug").checked,ri()}for(let w of vc)Le(w).onchange=d;d(),addEventListener("resize",f);let u=-1,g=-1,x=0,m=0;function p(w){if(requestAnimationFrame(p),Ga||document.hidden){Gs=w;return}let v=(w-Gs)*.001;if(v<(Le("quality").value==="eco"?.031:.015))return;Gs=w;let y=Math.min(.15,v);pn+=y,Ba+=v,pc++;let T=Lc(ve.x,ve.z);T&&uc(ve,0,T*y);let I=Zg(y),R=Math.min(40,Math.round(I/y*3.6));if(Vn.position.set(ve.x,1.66+zf(ve.x,ve.z,ve.roof)+Math.sin(Wa)*Math.min(.029,I*.75),ve.z),Vn.rotation.set(ve.pitch,-ve.yaw,0,"YXZ"),Vn.updateMatrixWorld(),t&&Le("quality").value==="auto"){let B=[ve.x,ve.z,ve.pitch,ve.yaw].join(",");h!==B?(h=B,c=0,!l&&pn>.12&&(l=!0,f())):l&&(c+=y)>.21&&(l=!1,f())}let U=s(ve.x,ve.z,ve.yaw);o.clear(),qf(o,ve.z,pn,ve.yaw),Yf(o,ve.z,pn),r(o,ve.z,pn,y),a(o,ve,pn,y,Pr,$g),Nr.tick(ve,pn,I);let b=performance.now();n(Hs,ss,Vn.projectionMatrix.elements[5]*ss*.5,ve.yaw,ve.pitch,pn);let M=Le("quality").value,A=e.draw(Vn,U,o,M==="high"||M==="auto"&&kn>.84),L=performance.now()-b;if(R!==u){Le("km").textContent=R;for(let B=0;B<jf.length;B++)jf[B].classList.toggle("on",B===0||R>B*2);u=R}if(pn-g>.065&&(Kg(),g=pn,Le("where").textContent=Gf(ve.z,ve.x,ve.roof)),pn-x>4&&(x=pn,ri()),Ba>=1.3){if(za=pc/Ba,gc.hidden||(gc.textContent=e.name+" \xB7 "+za.toFixed()+" FPS \xB7 "+U.length+" \u5340 \xB7 "+(t?L.toFixed()+" ms":A)+" \xB7 "+Hs+"\xD7"+ss),m++>0&&Le("quality").value==="auto"){let B=kn;za<25&&kn>.67&&(!t||l)&&(B=Math.max(.67,kn-.09)),za>(t?29:51)&&kn<1&&!l&&(B=Math.min(1,kn+.05)),B!==kn&&(kn=B,(!t||l)&&f())}Ba=0,pc=0}}Gs=performance.now()-18,p(performance.now()),Le("loader").remove()}jg().catch(i=>{Le("loader").textContent="\u8F09\u5165\u5931\u6557 \xB7 "+i.message,console.error(i)});})();
