(()=>{var Ru="#ffedc0";function ll(i,t,e,n,s,r,o=Ru,a=!1){i.save(),i.shadowBlur=r*.08,i.shadowColor="#f7ad63",i.fillStyle=o,i.font=(a?"700 ":"")+r+'px "Times New Roman", "Noto Serif CJK HK", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(t,e,n,s),i.restore()}function Vc(i){let t=ke(2234);Rt("hc",1080,120,(n,s,r)=>{P(n,be(n,r,"#55515a","#252635","#181e2a","#313134"),0,0,s,r);for(let o=0;o<12;o++)P(n,"#ffffff18",o*90,0,1,r);for(let o=0;o<3;o++)n.save(),n.translate(63,61),n.rotate(o*pe/3),n.strokeStyle=["#ff5d36","#ffaf26","#ed3543"][o],n.lineWidth=13,n.beginPath(),n.arc(0,-12,23,.08,Math.PI*1.73),n.stroke(),n.restore();ll(n,"HARBOUR CITY",476,65,675,88,"#fffcee",!0),Yt(n,"#fff9ea","\u6D77\u6E2F\u57CE",932,61,75,214);for(let o of[1,118])P(n,"#dbb981",0,o,s,2)}),Rt("campaign",768,320,(n,s,r)=>{P(n,be(n,r,"#0d1126","#392639","#85352c","#e07836"),0,0,s,r),Re(n,"#ff9a47aa",s*.75,245,195),Re(n,"#da3c5d60",154,190,145);for(let o=0;o<75;o++){let a=[],l=o/74;for(let c=-1;c<=s;c+=3)a.push(c,246+(.64-l)*90+Math.sin(c*.008+1.8*l)*57+Math.cos(.013*c-1.3*l)*21);we(n,o%5===0?"#fff4aa99":"#ffad7748",o%4?1:2,...a)}for(let o=0;o<820;o++){let a=t()*s,l=t()*r,c=t()**5;Re(n,"#ffb72c85",a,l,2+11*c),qt(n,"#fff2d8",a,l,.42+1.28*c)}ll(n,"Ocean Terminal",s/2,135,s*.9,85,"#fff3da"),ll(n,"H O N G   K O N G     \u2022     \u7DAD \u591A \u5229 \u4E9E \u6E2F",s/2,202,550,23)});for(let n=0;n<3;n++)Rt("salon"+n,900,300,(s,r,o)=>{if(i.shops)s.drawImage(i.shops,0,n*360+2,1080,356,0,0,r,o);else{P(s,be(s,o,"#212239","#ffa76e","#a96d44"),0,0,r,o);for(let a=0;a<8;a++){let l=a*115;Re(s,"#fff7ce",l+57,70,88),P(s,"#3f3330",l,153,110,124),P(s,"#ffcf87",l,157,110,3)}}});for(let n=0;n<4;n++)Rt("face"+n,224,224,(s,r,o)=>{if(i.faces)s.drawImage(i.faces,n%2*320,(n>>1)*320,320,320,0,0,r,o);else{P(s,"#ebb18a",0,0,r,o);for(let a of[-1,1])qt(s,"#422021",112+36*a,90,6);we(s,"#a95346",4,90,169,111,174,135,169)}});let e={hcDeck:"\u2191    \u6D77\u904B\u89C0\u666F\u53F0     OCEAN TERMINAL DECK",hcExit:"\u5929\u661F\u78BC\u982D    STAR FERRY PIER    \u2191",hcLC:"L A N E   C R A W F O R D",hcOT:"\u6D77\u904B\u5927\u5EC8    O C E A N   T E R M I N A L",hcSea:"\u6D77\u904B\u89C0\u666F\u53F0   OCEAN TERMINAL DECK"};for(let[n,s]of Object.entries(e))Rt(n,576,74,(r,o,a)=>{P(r,be(r,a,"#393543","#262430","#151923"),0,0,o,a),r.shadowColor="#fdcf8e",r.shadowBlur=5,Yt(r,"#fff7e3",s,o/2,a/2,37,o*.92,"600"),P(r,"#dcaf72",0,a-2,o,2)});Rt("marble",384,384,(n,s,r)=>{P(n,be(n,r,"#c7bcb7","#e3d6c8","#d5c6bd","#c7bcb7"),0,0,s,r);for(let o=0;o<150;o++){let a=t()*s,l=t()*r;Re(n,o%2?"#faf5ed2c":"#7c746d14",a,l,t()*65+10);for(let c=0;c<21;c++){let h=a+6+t()*5,f=l-5+t()*8;we(n,o%2?"#f8f8f633":"#725d4f19",.2+t()*1.4,a,l,h,f),a=h,l=f}}for(let o=0;o<4;o++)P(n,"#5b525054",o*96,0,1,r),P(n,"#5b525054",0,o*96,s,1);ze(n,6,t)}),Rt("coffer",256,256,(n,s,r)=>{P(n,be(n,r,"#ab9587","#e4c8af","#ab9587"),0,0,s,r);for(let o=0;o<4;o++)P(n,"#1c181b60",o*64,0,1,r),P(n,"#1c181b60",0,o*64,s,1);for(let o of[32,160])for(let a of[32,160])Re(n,"#ffce87",o,a,61),qt(n,"#75625c",o,a,8),qt(n,"#fffff0",o,a,6),Re(n,"#fff9deaa",o,a,21)}),Rt("inox",128,256,(n,s,r)=>{let o=n.createLinearGradient(0,0,s,0);["#34364b","#a69b97","#ffe9c9","#b5967f","#746869","#424158","#948989","#fff0db","#baa695","#534e55","#2e293c"].forEach((a,l)=>o.addColorStop(l/10,a)),P(n,o,0,0,s,r);for(let a=0;a<r;a++)P(n,a%2?"#ffffff10":"#1a142504",0,a,s,1);ze(n,9,t)}),Rt("turf",256,256,(n,s,r)=>{P(n,"#345438",0,0,s,r);for(let o=0;o<14500;o++){let a=t()*s,l=t()*r;we(n,o%2?"#82934e77":"#1a3927aa",1,a,l,a+t()*3-1,l-3)}}),Rt("glazing",256,128,(n,s,r)=>{P(n,be(n,r,"#c2efff1a","#c2eeff5f","#3a68839a"),0,0,s,r);for(let o of[0,24,152])Ie(n,"#dfffff42",o,0,o+17,0,o+70,r,o+53,r)}),Rt("riser",384,32,(n,s,r)=>{P(n,be(n,r,"#201f2b","#75666a","#b49782","#6c5854"),0,0,s,r),P(n,"#fff6cf",0,3,s,3);for(let o=0;o<4;o++)P(n,"#4e4048",o*96,0,1,r);ze(n,11,t)}),Rt("railLight",64,64,(n,s,r)=>P(n,be(n,r,"#ffe6a3","#857265","#413441","#fdd78a"),0,0,s,r));for(let n of["roundMask","sleeveMask"])Rt(n,48,64,(s,r,o)=>{let a=s.createLinearGradient(0,0,r,0);a.addColorStop(0,"#635f77"),a.addColorStop(.6,"#fff3e6"),a.addColorStop(1,"#9f8997"),s.fillStyle=a,s.beginPath(),s.roundRect(0,0,r,o,n==="roundMask"?24:10),s.fill()});for(let n=0;n<4;n++)Rt("portrait"+n,112,112,(s,r,o)=>{s.beginPath(),s.ellipse(56,56,46,55,0,0,pe),s.clip(),i.faces?s.drawImage(i.faces,n%2*320,(n>>1)*320,320,320,0,0,r,o):P(s,"#dda476",0,0,r,o)});for(let[n,s]of[["skirtMask",[11,0,53,0,64,62,41,64,19,64,0,62]],["torsoMask",[22,0,42,0,59,6,64,13,57,45,59,63,34,64,5,63,7,45,0,13,5,6]]])Rt(n,64,64,r=>{let o=r.createLinearGradient(0,0,64,0);o.addColorStop(0,"#897483"),o.addColorStop(.53,"#ffeee1"),o.addColorStop(1,"#b5a8b4"),Ie(r,o,...s)})}var Iu=[["2","\u8607\u5C4B"],["7","\u6A02\u5BCC"],["1","\u7AF9\u5712\u90A8"],["6","\u8354\u679D\u89D2"],["1A","\u4E2D\u79C0\u8302\u576A"],["5 \xB7 28","\u5BCC\u5C71  \xB7  \u6A02\u83EF"],["5  8  26","\u5C16\u6771\u7AD9"],["5","\u5BCC\u5C71"]],Pu=["GUCCI","CARTIER","DIOR","LOEWE","CHANEL","PRADA"];function Hc(){let i=ke(4949),t=(e,n,s="#241e25",r="#fff1c6",o=384,a=80)=>{Rt(e,o,a,l=>{s&&P(l,s,0,0,o,a),l.shadowColor=r,l.shadowBlur=6,Yt(l,r,n,o/2,a*.5,a*.68,o*.91)})};Rt("k11",768,130,(e,n,s)=>{P(e,be(e,s,"#161320","#392831","#191720"),0,0,n,s);for(let r=0;r<n;r+=5)P(e,"#c194631a",r,0,1,s);for(let r of[3,s-4])P(e,"#f5ce8c",0,r,n,2);e.shadowColor="#ffb354",e.shadowBlur=13,e.fillStyle="#fff9db",e.textBaseline="middle",e.textAlign="center",e.font="bold 103px Georgia,serif",e.fillText("K11",139,69,198),e.font="86px Georgia,serif",e.fillText("M U S E A",492,69,465),P(e,"#ffda98",246,25,2,80)}),Rt("stone",384,384,(e,n,s)=>{for(let r=0;r<8;r++)for(let o=-1;o<4;o++){let a=o*96+r%2*48,l=r*48;P(e,["#b2a098","#ac9a91","#b09c93","#ac9990"][i()*4|0],a,l,96,48),P(e,"#776672",a,l,96,.95),P(e,"#7c6d73",a,l,1,48),P(e,"#e0d1c3",a,l+1,96,.8)}ze(e,16,i)}),Rt("atrium",384,384,(e,n,s)=>{P(e,be(e,s,"#432938","#a16443","#45283a"),0,0,n,s);for(let r=0;r<n;r+=96)for(let o=0;o<s;o+=96)Ie(e,"#6e453c",r,o,r+96,o,r+48,o+48),Ie(e,"#bb895b",r+96,o,r+96,o+96,r+48,o+48),Ie(e,"#50313a",r,o+96,r+96,o+96,r+48,o+48),we(e,"#dfaa73",2,r,o,r+96,o+96),Re(e,"#ffbb52a0",r+48,o+48,33),qt(e,"#fffccb",r+48,o+48,5)}),Rt("vine",512,256,(e,n,s)=>{for(let r=0;r<300;r++){let o=i()*n,a=20+i()**3*187,l=3+i()*6;for(let c=0;c<a;c+=6)o+=i()*5-2.5,qt(e,["#142f31","#233e31","#35523b","#58743e","#728343"][i()*5|0],o,c,l*i()+2)}}),Rt("curtain",512,256,(e,n,s)=>{P(e,be(e,s,"#122132","#52607b","#b2807a","#614858","#313349"),0,0,n,s);for(let r=0;r<4;r++){let o=r*128;if(i()>.35){P(e,"#4f35396e",o+1,8,125,s-14);for(let a=0;a<8;a++)P(e,"#ffb07630",o+a*16,4,9,s-8);P(e,"#ffda96",o+6,22,114,5)}P(e,"#211d2f",o,0,6,s),P(e,"#f9b779",o+6,0,2,s),Ie(e,"#f6d7bb20",o+35,0,o+76,0,o+126,198,o+126,242)}for(let r of[0,210,251])P(e,"#221f30",0,r,512,5)}),Rt("boutique",512,256,(e,n,s)=>{P(e,be(e,s,"#342031","#d1905b","#ffdb9c","#99674e"),0,0,n,s);for(let r=0;r<3;r++){let o=11+r*170;P(e,"#332333",o,19,148,203),P(e,"#59413e",o+5,28,138,193);for(let a=0;a<3;a++){let l=83+a*60;Re(e,"#ffce87bf",o+73,l-24,86,.63);for(let c=0;c<3;c++){let h=o+20+c*40;e.strokeStyle="#653127",e.lineWidth=3,e.beginPath(),e.arc(h+13,l-17,8,Math.PI,pe),e.stroke(),P(e,["#292436","#b44726","#f3bd70","#694344"][i()*4|0],h,l-18,27,19),P(e,"#f6ce78",h+12,l-10,4,4)}P(e,"#fff1bd",o+6,l,136,3)}P(e,"#241d2c",o-9,0,6,256),Ie(e,"#fff7d921",o,0,o+70,0,o+150,180,o+150,232)}P(e,"#1a1821",0,227,512,29)}),Rt("towerGlass",384,384,(e,n,s)=>{P(e,be(e,s,"#272433","#353548","#211d2c"),0,0,n,s);for(let r=0;r<s;r+=48)for(let o=0;o<n;o+=64){P(e,"#141522",o,r,64,32),P(e,i()<.4?"#cf8756":"#454154",o+3,r+5,57,25);for(let a=0;a<5;a++)P(e,"#1b15279a",o+5+a*11,r+5,2,25);P(e,"#d7ab79",o,r+33,64,2),P(e,"#9a7363",o,r+35,64,7)}}),Rt("office",384,384,(e,n,s)=>{P(e,"#b8a8a4",0,0,n,s);for(let r=0;r<s;r+=64){for(let o=0;o<n;o+=48)P(e,"#19212b",o+2,r+6,46,41),P(e,i()>.59?"#ffc68a":"#425169",o+4,r+9,40,33),P(e,"#363240a0",o+4,r+9,40,i()*24),P(e,"#142536",o+23,r+9,2,34);P(e,"#6c676a",0,r+49,n,8),P(e,"#eee0ca",0,r+57,n,3)}}),Rt("watsons",512,96,(e,n,s)=>{P(e,"#009ca4",0,0,n,s),Yt(e,"white","watsons",146,44,68,248),Yt(e,"#fff","\u5C48\u81E3\u6C0F",388,46,56,190),Ie(e,"#fc633e",0,s,0,64,40,s),P(e,"#70fff0",0,s-5,512,5)}),Rt("mcd",512,96,e=>{P(e,be(e,96,"#444347","#272530","#28252f"),0,0,512,96),P(e,"#d62229",0,76,512,19),P(e,"#ff5947",0,76,512,3),e.shadowBlur=8,e.shadowColor="#ffdcaa",Yt(e,"#fffdf6","McDonald's",289,40,54,381,"bold")}),Rt("arches",320,224,(e,n,s)=>{P(e,"#16131a",0,0,n,s);for(let r=0;r<s;r+=8)P(e,"#3d3941",0,r,n,2);Re(e,"#ef8d273f",158,125,116),e.shadowBlur=4,e.shadowColor="#ffa711";for(let[r,o]of[[18,"#c6780d"],[15,"#ffca1e"],[10,"#ffdc3f"]])e.strokeStyle=o,e.lineWidth=r,e.beginPath(),e.moveTo(85,187),e.bezierCurveTo(87,-16,157,-12,159,175),e.bezierCurveTo(163,-12,231,-16,235,187),e.stroke()}),Rt("beauty",320,96,(e,n,s)=>{P(e,be(e,s,"#196e72","#418b88","#245758"),0,0,n,s),Yt(e,"#e9ffeb","@cosme",160,33,48,289,"500"),Yt(e,"#e5ffe9","S T O R E",160,76,31,202,"400")}),Rt("starBanner",128,448,(e,n,s)=>{P(e,be(e,s,"#2b5c9a","#17326f","#2458bd","#0d2446"),0,0,n,s),e.strokeStyle="#ffefd0",e.lineWidth=2,e.beginPath(),e.arc(64,44,30,0,pe),e.stroke(),Yt(e,"#fff7c8","HKD",64,44,23,52);for(let[r,o]of["\u9999\u6E2F","\u6578\u5B57\u8CC7\u7522","\u4EA4\u6613\u6240","HKD.com"].entries())Yt(e,"#fffdf8",o,64,113+r*35,25,110);for(let r=0;r<7;r++)P(e,"#d4e5ff",14,259+7*r,87+Math.sin(r*3)*15,2);for(let r=0;r<7;r++){let o=93+Math.cos(r*2)*45,a=335+r*13;qt(e,"#fbc068",o,a,29),qt(e,"#986336",o,a,26),qt(e,"#d5954f",o,a,22),Yt(e,"#ffde8d","$",o,a,28)}ze(e,12,i)}),Rt("starWindow",384,384,(e,n,s)=>{P(e,"#cbb9a5",0,0,n,s);for(let r=0;r<3;r++)for(let o=0;o<2;o++){let a=o*192,l=r*128;P(e,"#87766d",a,l,192,6),P(e,"#302b31",a+3,l+7,186,92),P(e,be(e,384,"#6f7789","#384555","#252432","#b39072"),a+7,l+13,177,79),o+r===1&&P(e,"#fbd4919e",a+7,l+13,177,79);for(let c=0;c<3;c++){let h=a+7+c*59;P(e,"#22243242",h,l+13,57,i()*58),P(e,"#252933",h,l+12,3,82),P(e,"#c4bcb1",h+3,l+12,1,82),P(e,"#fff4cb",h+6,l+18+Math.floor(6*i()),33,2)}if(P(e,"#353539",a+6,l+39,178,4),P(e,"#987f74",a+6,l+43,178,1),P(e,"#fae5bf",a,l+97,192,4),P(e,"#9f9086",a+59,l+102,1,26),r===0)for(let c=0;c<3;c++){let h=a+12+c*59;P(e,"#645856",h-1,l+72,45,32),P(e,"#e1d2c0",h,l+72,41,26),qt(e,"#524849",h+13,l+85,11);for(let f=0;f<9;f++)P(e,"#aba294",h+1,l+74+f*2.5,36,1)}}ze(e,19,i)}),Rt("pharmacy",448,224,(e,n,s)=>{P(e,be(e,s,"#1e1a24","#5d4556","#3e3039"),0,0,n,s);for(let r=0;r<5;r++){let o=8+r*87;P(e,"#fff6cf",o,9,75,4),P(e,r%2?"#f8cacc":"#f5efd9",o,19,76,28),Yt(e,r%2?"#c93d6a":"#205d70",r%2?"\u7F8E\u808C":"\u5065\u5EB7",o+38,34,19,60);for(let a=0;a<5;a++){let l=74+a*28;for(let c=0;c<8;c++){let h=10+i()*13,f=o+9.6*c;P(e,["#56cfc8","#eee3ce","#f69191","#f8fef6","#82a8cc"][i()*5|0],f,l-h,8,h),P(e,"#422e474f",f,l-7,8,4)}P(e,"#f4d49f",o,l,75,3),P(e,"#ad183e",o+15,l,31,6)}P(e,"#232c33",o-6,0,5,s),Ie(e,"#d6fdff20",o,42,o+33,7,o+74,113,o+74,192)}P(e,"#483d40",0,s-22,n,22),ze(e,13,i)}),Rt("rx",128,96,e=>{P(e,"#009ba5",0,0,128,96),P(e,"#fff",23,33,82,30),P(e,"#fff",49,8,30,80)}),t("entry","\u5165\u53E3   ENTRY","#1a2f2c","#fff",192,48),Rt("diner",512,192,e=>{P(e,be(e,192,"#2a1e25","#e6ae6d","#894c30","#341f24"),0,0,512,192);for(let n=0;n<4;n++){let s=10+n*126;P(e,"#201724",s-5,10,124,80),P(e,n%2?"#f4ce77":"#b63122",s,15,114,70);for(let r of[0,1,2,3])P(e,"#fff2c3",s+6,25+r*9,34-i()*12,4);qt(e,"#eda445",s+78,49,28);for(let[r,o]of["#f5ae4a","#7e3c1e","#f7b72f","#79301a","#90a940","#f09b30"].entries())P(e,o,s+48,42+r*6,59,6);P(e,"#f8dda0",s,111,126,7),P(e,"#492e2c",s,118,126,21);for(let r=0;r<3;r++)P(e,"#291f29",s+40*r,121,27,22),P(e,"#31272b",s+6+40*r,143,5,32);P(e,"#271d25",s-10,0,6,192),Ie(e,"#fff7d91d",s,0,s+49,0,s+115,188,s+76,188)}P(e,"#191924",0,174,512,18)}),Rt("seven",384,80,(e,n,s)=>{P(e,"white",0,0,n,s);for(let[r,o]of["#ff811b","#118253","#d83926"].entries())P(e,o,0,6+23*r,n,19);P(e,"#fff9ed",103,0,178,80),Yt(e,"#d93728","7",192,32,67),Yt(e,"#007b61","ELEVEN",192,56,25)}),t("arcade","\u2190  \u6D77\u6E2F\u57CE   HARBOUR CITY","#20232b","#fff5d5",448,96),t("star","\u661F \u5149 \u884C   S T A R   H O U S E","#26373f","#ffd99b",512),t("coffee","STARBUCKS   \u661F\u5DF4\u514B","#034d42","#fff1db"),t("cafe","\u5927\u5BB6\u6A02   Caf\xE9 de Coral","#ec7722","#fff8db"),t("mtr","\u5C16\u6771\u7AD9    EAST TSIM SHA TSUI","#1c3752","#fff",512),t("exit","\u68B3\u58EB\u5DF4\u5229\u9053    SALISBURY RD","#292028","#ffe6ae",448),t("harbour","\u661F\u5149\u5927\u9053    AVENUE OF STARS","#292028","#ffe6ae",448),t("art","\u9999\u6E2F\u85DD\u8853\u9928    HKMoA","#453438","#fae2d1"),t("centre","\u9999\u6E2F\u6587\u5316\u4E2D\u5FC3    HKCC","#5d3d38","#ffe8ba");for(let[e,n]of Pu.entries())Rt("brand"+e,256,64,s=>{P(s,"#2b2028",0,0,256,64),s.textAlign="center",s.fillStyle="#fff7d9",s.font="36px Georgia,serif",s.fillText(n.split("").join(" "),128,44,239)});Rt("kmb",128,128,e=>{qt(e,"#e3dfca",64,64,63),qt(e,"#d32026",64,64,59),qt(e,"#fff7da",64,64,48),Yt(e,"#cf1925","\u4E5D\u5DF4",64,43,34,83),Yt(e,"#c21824","KMB",64,80,31,92)}),Rt("timetable",128,208,e=>{P(e,"#ffffe9",0,0,128,208),P(e,"#ce1918",0,0,128,22),Yt(e,"white","BUS STOP",64,11,15);for(let n=0;n<5;n++){P(e,"#19406e",4,26+n*36,120,9);for(let s=0;s<4;s++)P(e,"#58616a",7,39+n*36+s*5,97*i()+12,2)}});for(let[e,[n,s]]of Iu.entries())Rt("routeK"+e,256,64,r=>{P(r,"#151518",0,0,256,64),Yt(r,"#ffbf4d",s,78,31,34,138),Yt(r,"#ffba32",n,201,31,46,94)}),Rt("stop"+e,160,92,r=>{P(r,"#f5f1df",0,0,160,92),Yt(r,"#17243c",n,80,26,45,151),P(r,"#ca2421",0,54,160,38),Yt(r,"#fff",s,80,71,24,154)})}var pe=Math.PI*2,_e=(i,t=0,e=1)=>Math.max(t,Math.min(e,i));function ke(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Oi(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d",{willReadFrequently:!0})}var Jn=2048,Zn=Oi(4096,Jn),Bi={},Jr=new Uint16Array(4096),cl=[];function Rt(...i){cl.push(i)}function Lu(i,t,e,n){let s=2,r=1/0;for(let a=0;a+t+4<=Jr.length;){let l=-1,c=a+1;for(let h=a;h<a+t+4;h++)Jr[h]>=l&&(l=Jr[h],c=h+1);if(l+2<r&&(r=l+2,s=a+2),!l)break;a=c}if(r+e+2>Zn.canvas.height)throw Error("Texture atlas full at "+i);let o=Oi(t,e);n(o,t,e),Zn.drawImage(o.canvas,s,r);for(let a=1;a<=2;a++)Zn.drawImage(o.canvas,0,0,t,1,s,r-a,t,1),Zn.drawImage(o.canvas,0,e-1,t,1,s,r+e-1+a,t,1),Zn.drawImage(o.canvas,0,0,1,e,s-a,r,1,e),Zn.drawImage(o.canvas,t-1,0,1,e,s+t-1+a,r,1,e);Bi[i]={x:s,y:r,w:t,h:e},Jr.fill(r+e+2,s-2,s+t+2)}function P(i,t,e,n,s,r){i.fillStyle=t,i.fillRect(e,n,s,r)}function we(i,t,e,...n){i.strokeStyle=t,i.lineWidth=e,i.beginPath();for(let s=0;s<n.length;s+=2)i.lineTo(n[s],n[s+1]);i.stroke()}function Ie(i,t,...e){i.fillStyle=t,i.beginPath();for(let n=0;n<e.length;n+=2)i.lineTo(e[n],e[n+1]);i.closePath(),i.fill()}function qt(i,t,e,n,s){i.fillStyle=t,i.beginPath(),i.arc(e,n,s,0,pe),i.fill()}function Re(i,t,e,n,s,r=1){i.save(),i.translate(e,n),i.scale(1,r);let o=i.createRadialGradient(0,0,0,0,0,s);o.addColorStop(0,t),o.addColorStop(1,t.slice(0,7)+"00"),P(i,o,-s,-s,2*s,2*s),i.restore()}function be(i,t,...e){let n=i.createLinearGradient(0,0,0,t);return e.forEach((s,r)=>n.addColorStop(r/(e.length-1),s)),n}function Yt(i,t,e,n,s,r,o=1e3,a="900"){i.font=a+" "+r+'px "Noto Sans CJK HK","PingFang HK","Microsoft JhengHei",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle=t,i.fillText(e,n,s,o)}function ze(i,t,e){let n=i.canvas.width,s=i.canvas.height,r=i.getImageData(0,0,n,s);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*t;for(let l=0;l<3;l++)r.data[o+l]+=a}i.putImageData(r,0,0)}var hl=[["\u9F8D\u9CF3\u51B0\u5BA4","DRAGON CAF\xC9","#ff3732","#ffda73"],["\u6E2F\u7063\u9152\u5E97","HOTEL","#00e9e4","#aafff8"],["\u91D1\u57CE\u9152\u5BB6","KAM SHING","#ff317c","#fff19d"],["\u6DF1\u591C\u98DF\u5802","MIDNIGHT","#ff9636","#fffac1"],["\u661F\u5149\u6232\u9662","STAR CINEMA","#7561ff","#ffa1ed"],["\u6D77\u9BAE\u5927\u6392\u6A94","SEAFOOD","#13e18d","#e6ffbe"],["\u6C38\u6A02\u62BC","PAWN","#f72d30","#ffca39"],["\u96F2\u541E\u9EB5\u5BB6","NOODLES","#07befa","#f8fffe"]];function Du(){let i=ke(222);Rt("walk",512,512,(t,e,n)=>{P(t,"#242334",0,0,e,n);for(let s=0;s<16;s++)for(let r=-1;r<8;r++){let o=r*64+s%2*32,a=s*32;P(t,["#545064","#534c5f","#4e4b5e","#434559","#4e4857","#5d5565"][i()*6|0],o+1,a+1,63,31),P(t,"#ceaba66a",o+1,a+1,62,1),P(t,"#17172970",o+1,a+31,63,1);for(let l=0;l<7;l++)P(t,"#15142650",o+i()*62,a+i()*32,1+i()*1.6,1)}for(let s=0;s<380;s++)Re(t,s%2?"#16193518":"#eae1fe0e",i()*512,i()*512,4+i()*28);ze(t,23,i)}),Rt("road",512,512,(t,e,n)=>{P(t,"#24273a",0,0,e,n);for(let s=0;s<230;s++)P(t,"#17172d17",i()*e,0,1+i()*16,n);for(let s=0;s<5;s++){let r=i()*e,o=i()*n;for(let a=0;a<25;a++){let l=r+i()*10-3,c=o+i()*5;we(t,"#0d101e96",1,r,o,l,c),r=l,o=c}}ze(t,28,i);for(let s=0;s<4e3;s++)P(t,"#b1b7ce40",i()*e,i()*n,1+i()*1.2,1)});for(let t=0;t<2;t++)Rt("wall"+t,512,512,(e,n,s)=>{P(e,t?"#282438":"#353248",0,0,n,s);for(let r=0;r<6;r++){let o=r*86;P(e,"#111628",0,o,n,5),P(e,"#6e5661",0,o+5,n,2);for(let a=0;a<5;a++){let l=5+a*103;P(e,"#15172a",l,o+11,89,57),P(e,"#805961",l-1,o+66,92,3);for(let c=0;c<4;c++){let h=l+3+c*21,f=o+14,d=i();P(e,d<.34?["#ffc576","#e89465","#aadeda","#ffe0aa"][i()*4|0]:["#111528","#222840","#434053"][i()*3|0],h,f,19,48),P(e,"#291b3288",h,f,19,i()*33),P(e,"#151529",h,f+16,19,2),i()<.3&&P(e,"#fff8c34e",h+3,f+17,6,31)}if(i()<.5){P(e,"#101124",l+27,o+52,32,23),P(e,"#78717c",l+26,o+51,32,19),qt(e,"#25273b",l+37,o+61,8);for(let c=0;c<6;c++)P(e,"#282331",l+48,o+54+c*2,8,1)}P(e,"#10172b",l+93,o,4,86)}}ze(e,10,i)});Rt("glass",512,256,(t,e,n)=>{P(t,be(t,n,"#222139","#784155","#38273d","#191929"),0,0,e,n);for(let s=0;s<4;s++){let r=s*128;P(t,"#ffedde",r+8,15,104,5),Re(t,"#ffb76680",r+60,39,110),P(t,"#ffac635a",r+10,51,110,150);for(let o=0;o<4;o++){for(let a=0;a<12;a++){let l=6+i()*15;P(t,["#fcdf8b","#ff6f49","#c26563","#389898","#6a3950"][i()*5|0],r+10+a*9,91+o*31-l,7,l)}P(t,"#381e32",r+7,91+o*31,114,6),P(t,"#ffae5b",r+7,92+o*31,114,2)}P(t,"#141524",r,0,7,n),P(t,"#22213a",r,209,128,47),Ie(t,"#dfecff14",r+42,0,r+72,0,r+6,192,r+6,116)}P(t,"#141524",0,0,e,8),P(t,"#111329",0,43,e,6),ze(t,14,i)})}function Uu(){hl.forEach(([i,t,e,n],s)=>{Rt("sign"+s,150,444,(r,o,a)=>{P(r,"#100e1e",0,0,o,a),Re(r,e+"60",75,205,102,2.6),r.strokeStyle=e,r.lineWidth=6,r.shadowBlur=13,r.shadowColor=e,r.beginPath(),r.roundRect(6,6,o-12,a-12,s%2?32:7),r.stroke(),r.lineWidth=2,r.strokeStyle=n,r.stroke();let l=i.length;for(let c=0;c<l;c++){let h=16+(c+.5)*(a-84)/l;Yt(r,e,i[c],75,h,Math.min(112,365/l),122),Yt(r,n,i[c],75,h,Math.min(108,351/l),120)}we(r,e,3,16,375,134,375),Yt(r,"#fffadc",t,75,400,26,118)}),Rt("shop"+s,448,100,(r,o,a)=>{P(r,"#171427",0,0,o,a),P(r,e+"48",2,2,o-4,a-4),r.shadowBlur=8,r.shadowColor=e;for(let l=0;l<2;l++)we(r,e,4,2,4+l*92,o-2,4+l*92);Yt(r,n,i.split("").join(" "),224,37,53,399),Yt(r,"#fff9e3",t.split("").join(" "),224,78,18,384)})}),Rt("clock",160,160,i=>{qt(i,"#39202c",80,80,79),qt(i,"#ffde99",80,80,73),qt(i,"#fffbbf",80,80,66),i.translate(80,80);for(let t=0;t<12;t++)i.rotate(Math.PI/6),P(i,"#251526",-3,50,6,16);we(i,"#251526",7,-34,-19,0,0,34,-39)}),Rt("route",256,54,i=>{P(i,"#100e18",0,0,256,54),Yt(i,"#ffad28","\u5C16\u6C99\u5480\u78BC\u982D   6",128,26,37,237)}),Rt("taxi",128,48,i=>{P(i,"#fff9c9",0,0,128,48),Yt(i,"#eb2226","TAXI",64,25,44,116)}),Rt("cab",180,92,i=>{Yt(i,"#fffbeb","\u7684 \u58EB",90,26,42,156),Yt(i,"#fffbeb","TAXI",90,70,35)}),Rt("street",320,112,i=>{P(i,"#f0f1e4",0,0,320,112),P(i,"#152637",4,4,312,104),Yt(i,"#fff","Salisbury Road",160,30,32,300),Yt(i,"#fff","\u68B3 \u58EB \u5DF4 \u5229 \u9053",160,81,37,296)})}function Gc(i={}){Du(),Uu();let t=ke(785);Rt("pier",444,96,e=>{P(e,"#124438",0,0,444,96),e.strokeStyle="#e0db94",e.lineWidth=4,e.strokeRect(3,3,438,90),Yt(e,"#fffacd","\u5929 \u661F \u78BC \u982D",222,33,44,395),Yt(e,"#f6f4d5","S T A R   F E R R Y   P I E R",222,71,21,400)}),Rt("brick",256,256,e=>{P(e,"#633746",0,0,256,256);for(let n=0;n<32;n++)for(let s=-16+n%2*8;s<256;s+=16)P(e,["#a65339","#bc6449","#9c4f41","#b65a3c"][Math.floor(4*t())],s+1,n*8+1,15,7);ze(e,19,t)}),Rt("lit",256,256,e=>{for(let n=0;n<256;n++)for(let s=0;s<2;s++){let r=(1-Math.abs(n-128)/128)**2;e.globalAlpha=(.1+.65*t())*r;let o=128+(t()-.5)*30,a=e.createLinearGradient(0,0,256,0);for(let[l,c]of[[0,"#ffffff00"],[.32,"#ffffff44"],[o/256,"#fffffffa"],[.68,"#ffffff44"],[1,"#ffffff00"]])a.addColorStop(l,c);P(e,a,0,n,256,1)}}),Rt("halo",128,128,e=>{for(let[n,s]of[[64,"35"],[40,"45"],[24,"64"],[12,"bf"],[7,"ff"]])Re(e,"#ffffff"+s,64,64,n)}),Rt("shade",64,64,e=>Re(e,"#100b24fa",32,32,32)),Rt("dot",64,64,e=>qt(e,"#fff",32,32,31)),Rt("white",4,4,e=>P(e,"#fff",0,0,4,4)),Rt("tree",384,384,e=>{for(let n=0;n<72;n++){let s=pe*t(),r=Math.sqrt(t()),o=192+Math.cos(s)*130*r,a=183+Math.sin(s)*109*r;we(e,"#241929",7,192,384,188,280,o,a)}for(let n=0;n<130;n++){let s=pe*t(),r=Math.sqrt(t()),o=192+Math.cos(s)*137*r,a=173+Math.sin(s)*115*r,l=a<134?["#314654","#39595a","#637156","#38494c"]:["#132536","#182237","#22323c","#293b43"];for(let c=0;c<145;c++){let h=t()*pe,f=Math.sqrt(t())*46,d=o+Math.sin(h)*f,u=a+Math.cos(h)*f;e.fillStyle=l[t()*4|0],e.beginPath(),e.ellipse(d,u,3+t()*6,2+t()*3,h,0,pe),e.fill()}}}),Rt("sail",256,320,e=>{for(let n=0;n<8;n++){let s=29+n*35,r=38-Math.sin(n*.44)*29+n*4,o=85+Math.sin(n*.34)*101,a=38-Math.sin((n+1)*.44)*29+(n+1)*4,l=85+Math.sin((n+1)*.34)*101;Ie(e,n%2?"#ff4221":"#ec291b",r,s,r+o,s-21,a+l,s+15,a,s+35),we(e,"#421724",4,r,s,r+o,s-21),we(e,"#ff9a4c",2,r+6,s+4,r+o-5,s-16);for(let c=0;c<6;c++)we(e,"#aa1e25",1,r+o*c/6,s-21*c/6,a+l*c/6,s+35-21*c/6)}});for(let e=0;e<2;e++)Rt("man"+e,96,96,n=>{let s=e?"#34ff95":"#ff332d";qt(n,s,48,48,46),qt(n,"#081422",48,48,42),qt(n,s,50,21,8),we(n,s,13,49,31,46,54),we(n,s,8,...e?[25,71,45,50,65,75]:[41,74,44,52,52,52,55,74]),we(n,s,6,...e?[25,52,35,36,49,34,61,46,73,43]:[34,54,34,34,60,34,60,54])});Hc(),Vc(i),cl.sort((e,n)=>n[2]-e[2]).forEach(e=>Lu(...e)),cl.length=0}var fl=[[-25,104],[-25,124],[-5,104],[-5,124],[12,104],[12,124]],Kr=[[-14,-8],[18,-8],[-9,30],[9,30],[-9,62],[9,62]],ps=[["\u6D77\u6E2F\u57CE","\u6D77\u904B\u5927\u5EC8 \xB7 \u6B63\u9580\u5927\u6A13\u68AF",28,-554+17.6,0,.26],["\u6D77\u6E2F\u57CE\u4E2D\u5EAD","\u6D77\u904B\u5927\u5EC8 \xB7 \u8CFC\u7269\u9577\u5ECA",28,-577,.018,.105],["\u6D77\u904B\u89C0\u666F\u53F0","\u5929\u53F0\u82B1\u5712 \xB7 \u7DAD\u6E2F\u5168\u666F",28-36.65,-554-112.8,-1.26,-.036,!0]];function ms(i,t,e){let n=-554-t;return n>=91&&n<=134&&i>=-20&&i<=49&&(i>=10||e===!0)}function $r(i,t,e){let n=-554-t;return n<0||n>134?0:n>=91?ms(i,t,e)?8.64:0:i<10||i>64?0:n<9.6?Wc(n,24):n>=79?3.84+Wc(n-79,30):3.84}function Wc(i,t){let e=Math.min(t,i/.4),n=Math.floor(e),s=Math.min(1,(e-n)*1.35);return(n+s*s*(3-2*s))*.16}function Xc(i,t,e=!1){let n=i-28,s=-554-t,r=Math.abs(n);if(e)return s<91?!(s>79&&r<7.55):s>134-.45||n<-47.55||n>20.55||s<91+.45&&r>=7.55?!0:fl.some(([o,a])=>Math.abs(n-o)<1.57&&Math.abs(s-a)<.98);if(s<-12||s>134+.34)return!1;if(Kr.some(([o,a])=>(n-o)**2+(s-a)**2<1.32))return!0;if(s<-.33||i<9.67||i>64.33)return!1;if(s>=91)return n<21.35;if(s<15){if(n<=-11.6||n>=15.62||s<9.6+.3&&(Math.abs(r-6)<.34||Math.abs(n-12)<.36||Math.abs(n-14)<.34)||s>=9.6&&n>=11.6&&s>13||(r-10.2)**2+(s-10.85)**2<1.12)return!0}else if(r>=10.58)return!0;return Math.abs(s-15)<.38&&r>3.32&&(r<5.04||r>8.3)||s>79-.34&&r>=7.55}function qc(i,t,e){let n=-554-t;return e?"\u6D77\u904B\u89C0\u666F\u53F0":n<-26||n>=91||i<10||i>64?"":n<0?"\u6D77\u904B\u5927\u5EC8 \xB7 \u524D\u5730":n<15?"\u6D77\u6E2F\u57CE \xB7 \u5927\u6A13\u68AF":n<79?"\u6D77\u6E2F\u57CE \xB7 \u6D77\u904B\u5927\u5EC8":"\u6D77\u904B\u89C0\u666F\u53F0 \xB7 \u5929\u53F0\u68AF\u7D1A"}function Yc(i,t){let e=i-28,n=-554-t;return n<0||n>9.6?0:Math.abs(e-13)<.69?-.63:Math.abs(e-15)<.69?.63:0}var Ve=16113606,Ne=13014368,Te=16772541,me=2631479,jr=1513513,vn=[-1,1],gs=11523563;function xs(i){let t=(a,l,c,h,f,...d)=>i.front(28+a,l,-554-c,h,f,...d),e=(a,l,c,h,f,...d)=>i.side(28+a,l,-554-c,h,f,...d),n=(a,l,c,h,f,...d)=>i.floor(28+a,l,-554-c,h,f,...d),s=(a,l,c,h,f,d,...u)=>i.box(28+a,l,-554-c,h,f,d,...u);function r(a,l,c,h,f,d="inox",u=16777215,g=16){for(let x=0;x<g;x++){let m=(x+.5)*pe/g,p=Math.cos(m),w=Math.sin(m),v=2*h*Math.sin(Math.PI/g),y=h*Math.cos(Math.PI/g);i.q(28+a+y*p,l,-554-c+y*w,-w*v,0,p*v,0,-f,0,d,u)}}function o(a,l,c){n(a,c+.025,l,2.7,2.7,"shade",16777215,.83),r(a,c+.41,l,.68,.82,"white",7299419,12),r(a,c+.77,l,.69,.1,"railLight",Ve,12);for(let h=0;h<4;h++){let f=pe*h/8;i.q(28+a,c+1.49,-554-l,1.94*Math.cos(f),0,1.94*Math.sin(f),0,-1.89,0,"tree",12582827)}n(a,c+.015,l,2.57,2.57,"lit",16764016,.65)}return{face:t,side:e,slab:n,box:s,tube:r,pot:o}}function jc(i,t,e,n,s,r){let{slab:o,face:a,side:l,box:c}=xs(i),h=n*.4,f=n*.16,d=r?[-12,-6,6,12,14,16]:[-8,8];for(let u=0;u<n;u++){let g=e+u*.4,x=t+(u+1)*.16;for(let m=-s/2;m<s/2;m+=4)o(m+2,x,g+.2,4.003,.401,"marble",r?13483441:11974592),a(m+2,x-.08,g,4.003,.16,"riser",r?16178121:14019839);o(0,x+.002,g+.045,s,.027,"white",7756869),r&&(o(14,x+.004,g+.2,4,.401,"white",4078920),a(14,x-.08,g-.006,4,.16,"white",2368563),o(14,x+.007,g+.024,4,.046,"white",15452276))}for(let u of d){let g=28+u,x=-554-e-h/2,m=r&&u>=12;for(let[p,w,v]of[[.98,.083,m?jr:Te],[.17,.075,me],[.89,.04,Ne]])i.q(g,t+p+f/2,x,0,f,-h,0,-w,0,"railLight",v),i.q(g,t+p+f/2+w/2,x,0,f,-h,w,0,0,"white",v);i.q(g,t+.53+f/2,x,0,f,-h,0,-.74,0,"glazing",gs,.55);for(let p=0;p<=n;p+=3)c(u,t+.53+p*.16,e+p*.4,.065,.99,.068,Ne,me,Ve)}if(r){for(let u of[13,15])c(u,.15,-.22,1.94,.3,.42,me),a(u,.21,-.436,1.76,.062,"white",u===13?6815639:16742233);l(-12,1.92,4.8,9.6,3.84,"white",me)}}function Jc(i){let{face:t,side:e,slab:n,box:s,tube:r,pot:o}=xs(i);for(let a=-3;a<0;a++)for(let l=-2;l<3;l++)n(4+l*8,.024,a*8+4,8.005,8.005,"marble",8155774);for(let a of[-12,-6,6,12,16]){n(a,.033,-12,.13,24,"white",13016697);for(let l=-1;l>-24;l-=4)n(a,.038,l,.24,.36,"white",Te),n(a,.042,l,1.72,2.3,"halo",16760429,.51)}for(let[a,l]of Kr)l<0&&o(a,l,0);for(let a of[-11,-5,5,11]){n(a,.038,-2.2,6.89,8.1,"halo",16757333,.46);for(let l=1;l<24;l+=3){let c=.16*l-.055,h=.4*(l-1)-.06;t(a,c,h,.72,.44,"halo",16763261,.65)}}jc(i,0,0,24,24,!0),n(2,3.84,(9.6+15)/2,28,15-9.6+.02,"marble");for(let a of vn){let l=a*10.2;r(l,6.66,10.85,.68,5.77);for(let c of[4,4.24,9.1,9.29])r(l,c,10.85,.73,.097,"railLight",Ve);n(l,3.84+.011,10.85,3.52,3.52,"shade",16777215,.72),t(l,7.14,10.1,.19,3.35,"white",16768165,.28)}for(let a=-2;a<=2;a++)n(a*6,9.67,9.7,6.005,10.72,"coffer"),n(a*6,9.64,9.7,.052,10.74,"white",Te);s(0,10.94,9.73,30,2.5,10.72,me,6447209,jr),t(0,10.98,4.352,20.8,2.31,"hc");for(let a of[9.7,12.17])t(0,a,4.34,30,.107,"railLight",Te);for(let a=-7;a<=7;a++)Math.abs(a)>=6&&t(2*a,10.93,4.334,.063,2.33,"white",12625800);for(let a of vn){t(10*a,16.51,10.01,10.15,8.64,"curtain",13098239);for(let l=0;l<7;l++)s(a*(6.43+l*1.36),16.45,9.89,.127,8.46,.3,Ve,me);for(let l of[12.27,16.33,20.46])t(a*10,l,9.7,10.33,.112,"white",Te);e(14.93*a,16.52,15.08,10.13,8.62,"curtain")}s(0,15.7,8.02,16.8,7.24,3.85,jr,me),t(0,15.7,6.074,16.36,6.82,"campaign");for(let a of[12.21,19.17])t(0,a,6.062,16.65,.052,"white",Ne);for(let[a,l,c]of[[-15,6,"hcOT"],[26,20,"hcLC"]]){s(a,9.28,7.48,l,18.56,15,me,5722201,Ve);for(let d=0;d<Math.ceil(l/9);d++){let u=Math.ceil(l/9),g=a-l/2+(d+.5)*l/u;t(g,2.55,-.05,l/u,5.11,"salon"+(d?0:2)),t(g,12.93,-.06,l/u,11.26,"curtain",11184842)}t(a,6.14,-.07,l,2.21,"white",2236714),t(a,6.14,-.09,Math.min(l*.97,13),Math.min(1.67,l/7.78),c);let h=a<0?-11.99:15.99,f=a<0?1:-1;for(let d=0;d<3;d++){let u=3.08+d*6.2;e(h,u,7.47,15,6.2,d===0?"salon1":"curtain",d===0?12296086:11247786);for(let g=0;g<=6;g++)e(h+f*.04,u,g*2.49,.11,6.2,"inox",14336419),e(h+f*.051,u,g*2.49,.026,6.18,"white",Te);e(h+f*.06,u+2.97,7.5,15,.23,"railLight",Ne)}e(h+f*.08,5.83,6.3,12.43,.82,"white",me),e(h+f*.09,5.84,6.3,f*6.56,.82,"hcOT");for(let d=a-l/2;d<=a+l/2+.01;d+=2)s(d,12.92,-.16,.108,11.48,.19,Ne,me),s(d,2.56,-.16,.069,5.12,.12,Ne,me),t(d,12.9,-.267,.04,11.22,"white",Te);for(let d of[5.14,7.21,18.49])t(a,d,-.29,l,.068,"white",Te);n(a,.047,-2,l,6,"lit",16756060,.73)}t(-14.97,6.75,14.92,6,5.83,"curtain"),t(14.8,6.75,14.92,7.6,5.83,"curtain");for(let a of vn){t(a*4.18,3.84+1.97,15,.97,3.94,"glazing",gs,.69),t(a*9.98,3.84+1.97,15,2.71,3.94,"glazing",gs,.69);for(let l of[3.68,4.69,8.64,10.95])s(a*l,3.84+1.96,15,.14,3.92,.19,Ne,me);n(a*6.66,3.84+.02,15,3.88,1.66,"white",4341063)}n(0,3.84+.02,15,7.33,1.66,"white",4341063),t(0,3.84+4.78,15,22,1.93,"curtain"),t(0,3.84+4.69,15-.08,8.82,1.16,"hcOT"),s(0,3.84+3.89,15,22,.14,.42,Ne,me);for(let a of[-9,0,9])n(a,3.84+.01,12.1,6,5.45,"lit",Te,.52)}function Nu(i){let{face:t,side:e,slab:n,box:s}=xs(i);for(let r of vn){let o=r<0?-18:36;for(let a=0;a<8;a++){let l=5+a*10;e(o-.035*r,4,l,10.02,8,"curtain",11713992),e(o,12.8,l,10.02,9.65,"curtain",11322849),s(o+.2*r,8.66,l-4.85,.44,17.32,.31,me,10918021),e(o+.44*r,8.78,l-4.85,.07,16.9,"white",16767665),e(o+.46*r,5.4,l,10,.82,"white",2237233),a%3===2&&e(o+.48*r,5.4,l,r*6.62,.79,"hcOT")}for(let a of[5.01,8.03,13.11,17.51])s(o+r*.32,a,40,.98,.26,80,me,7826791),e(o+r*.82,a-.03,40,80,.053,"white",Te);{let a=r<0?-14.5:23.5;t(a,9.38,80,r<0?-7:-25,18.76,"curtain"),r>0&&t(28,7.25,80,-16,14.5,"curtain")}}for(let[r,o,a,l]of[[23,21,19,54],[12,47,24,32],[-7,33,18,25]]){let c=Math.ceil(l/12);for(let h=0;h<c;h++){let f=17+(h+.5)*12;for(let d of vn)t(r,f,o+d*8,a,12.01,"office",12104379),e(r+d*a/2,f,o,16,12.01,"towerGlass",12432573)}s(r,17+12*c,o,a+.6,.38,16.6,Ne,me);for(let h=-2;h<=2;h++)t(r+h*a*.245,17+6*c,o-8.04,.11,c*12,"white",13544832)}n(9,17.66,47.5,54,65,"white",me);for(let r of vn){let o=r<0?-13:22;t(o,8.67,79,r<0?10:28,17.34,"curtain"),s(r*9.47,6.24,85,2.92,4.8,12,me,6181462,Ve),e(r*8,6.22,85,12,4.8,"white",6576215),e(r*8,8.57,85,12,.062,"white",Te)}}function Fu(i,t,e=!1){let{slab:n,face:s,tube:r}=xs(i),o=e?1.43:2.47;r(0,14.9,t,o,.24,"railLight",Ne,28),n(0,14.83,t,o*2,o*2,"dot",Te);for(let a=0;a<46;a++){let l=a*pe/23,c=a<23?o:o*.63,h=Math.cos(l)*c,f=t+Math.sin(l)*c,d=11.46+Math.sin(l*2+.4)*.96-(a<23?0:1.4)+(e?1.12:0);s(h,(d+14.9)/2,f,.018,14.9-d,"white",Ne);for(let u=0;u<3;u++){let g=d+.34*u;i.q(28+h,g,-554-f,.123,.11,0,.075,-.32,0,"railLight",u===0?Te:Ve),u||s(h,g,f,1.31,1.36,"halo",16758622,.71)}}n(0,3.84+.021,t,9,10,"lit",16766593,.46)}function Kc(i){let{slab:t,side:e,box:n,face:s,pot:r,tube:o}=xs(i);for(let a=0;a<8;a++){let l=19+a*8;for(let c of[-8,0,8])t(c,3.84,l,8.006,8.006,"marble"),t(c,15.41,l,8.01,8.01,"coffer");for(let c of vn){let h=(a+(c>0?2:0))%3,f=c*11;e(c*11.63,3.84+1.78,l,-c*8,3.57,"salon"+h);for(let g of vn)s(f+c*.33,3.84+1.77,l+3.98*g,.77,3.58,"white",6509398),e(f,3.84+1.82,l+g*1.9,.039,3.64,"white",8480583),e(f-.024*c,3.84+1.83,l+g*1.99,3.97,3.63,"glazing",13884671,.21);e(f,3.84+.09,l,8,.18,"railLight",Ne);let d=(a+(c<0?3:0))%6;e(f,3.84+4.1,l,8,1.04,"white",2826280),e(f-.032*c,3.84+4.1,l,-c*4.16,1.04,"brand"+d),n(f,3.84+4.84,l-3.97,.49,9.68,.21,9335893,Ve),e(f-.258*c,3.84+4.55,l-3.97,.065,8.83,"white",Te),e(f,3.84+8.02,l,-c*8,6.71,"salon"+(h+2)%3,12630730);let u=7.42+.42*Math.cos(a*1.18);n(c*(11+u)/2,3.84+4.92,l,11-u,.66,8,11178622,Ve),t(c*(11+u)/2,3.84+4.58,l,11-u,8,"coffer");for(let g of[4.62,5.17,6.31])e(c*(u-.01),3.84+g,l,8.02,.066,"white",g===6.31?Ne:Te);e(c*u,3.84+5.76,l,8,1.07,"glazing",12445692,.62);for(let g=-2;g<2;g++)e(c*(u-.02),3.84+5.76,l+2*g,.049,1.08,"white",Ne);t(c*8.3,3.84+.013,l,5.6,7.93,"lit",16770746,.59);for(let g of[4.8,5.06,10.1])t(c*g,3.84+.007,l,g===4.8?.133:.045,8.002,"white",8938809);t(c*5.8,15.36,l,1.3,8,"white",4403258);for(let g of[-1,1])t(c*5.8+.62*g,15.32,l,.089,8.01,"white",Te)}}for(let[a,l]of Kr)l>0&&r(a,l,3.84);for(let a of[31,47,63])Fu(i,a,a!==47);for(let a of[21,71]){for(let l of[-3.37,3.37])n(l,11.8,a,.033,7.3,.033,Ne);s(0,8.26,a-.07,7.6,.98,"hcDeck"),s(0,8.26,a+.07,-7.6,.98,"hcExit")}s(0,12.56,15+.04,-22,5.74,"curtain"),s(0,9.57,15+.08,-22,3.68,"white",8413775),s(0,8.58,15+.13,-8.56,1.09,"hcExit"),s(0,13.59,79,22,3.69,"white",12428682),s(0,12.62,79-.05,11.2,1.44,"hcSea");for(let a of vn)s(9.51*a,7.81,79-.1,3.1,7.97,"curtain"),o(a*8.45,7.88,79-.53,.35,8.1)}function $c(i){let{slab:t,face:e,side:n,box:s}=xs(i);jc(i,3.84,79,30,16,!1);let r=225*.5,o=43;s(-13.5,8.64-.47,r,69,.93,o,11970722,9930116,Ve);for(let a=0;a<9;a++)for(let l=0;l<5;l++)t(-48+(a+.5)*69/9,8.64,91+(l+.5)*o/5,69/9+.004,o/5+.004,"marble",12168885);for(let a=0;a<3;a++){let l=-13.5+2*a,c=69-4*a,h=8.64-.71-a*3.49;n(l-c/2-.015,h,r,o-2*a,.132,"white",Te),a!==0&&(a===1?s(l,h-.27,r,c,.58,o-2*a,13942691,11444640,Ve):s(-40,h-.27,r,8,.58,o-2*a,13942691,11444640,Ve),n(l-c/2+2,h+1.46,r,o-2*a-3,2.94,"curtain"))}for(let a of vn){let l=r+a*o/2,c=a<0?0:-13.5;for(let[f,d]of a<0?[[-28,40],[14.5,13]]:[[c,69]]){for(let u=0,g=Math.ceil(d/2.6);u<g;u++){let x=f-d/2+(u+.5)*d/g;e(x,8.64+.55,l,d/g-.015,1.1,"glazing",gs,.45),s(x-d/g*.5,8.64+.55,l,.045,1.1,.061,me,Ne)}for(let u of[.07,1.12])s(f,8.64+u,l,d,.056,.081,Ne,me,Ve)}let h=-13.5+a*34.5;for(let f=0;f<18;f++)n(h,8.64+.55,91+(f+.5)*o/18,o/18-.016,1.1,"glazing",gs,.44),s(h,8.64+.55,91+f*o/18,.056,1.11,.05,me,me,Ve);for(let f of[.08,1.12])s(h,8.64+f,r,.074,.065,o,Ne,me,Ve);for(let f=0;f<5;f++){let d=r+a*10.5;t(-23+8*f,8.64+.012,d,8,8,"turf");for(let u of[-1,1])t(-23+8*f,8.64+.016,d+4*u,8,.07,"white",Te)}}for(let[a,l]of fl){s(a,8.64+.235,l,2.52,.47,1.29,5783353,5784897,11895126);for(let c=-2;c<=2;c++)t(a,8.64+.473,l+.24*c,2.51,.02,"white",me);e(a,8.64+.31,l-.651,2.49,.057,"white",Te),t(a,8.64+.025,l-.58,4,2.86,"lit",16759906,.63)}for(let a=0;a<10;a++){let l=-46+a*7;t(l,8.64+.026,134-1.6,.16,.32,"white",Te),t(l,8.64+.028,134-1.6,2.8,3.86,"lit",16763269,.65)}for(let a=0;a<5;a++){let l=91+(a+.5)*o/5;n(-18,2.44,l,o/5+.01,4.9,"curtain"),t(-23,3.85,l,10,o/5+.01,"coffer"),t(-23,.025,l,7,o/5,"lit",Te,.41)}s(1.5,2.17,r,39,4.34,o,6905962,2433328,Ve);for(let a=-15;a<=18;a+=6)e(a,2.18,134+.02,-6,4.36,"curtain");for(let a of vn){n(a*7.98,9.44,85,12.02,1.52,"glazing",gs,.58),n(a*7.96,10.22,85,12,.088,"railLight",Te);for(let l=0;l<5;l++)n(a*7.95,9.42,79+3*l,.053,1.56,"white",Ne)}e(0,12.63,79+.04,-10.13,1.31,"hcExit");for(let a of vn)s(a*8.73,8.64+2.45,91-1.4,1.46,4.9,2.8,me,8545367),e(a*8.72,8.64+2.45,91+.04,.073,4.74,"white",Te);s(0,8.64+4.76,91-3.98,18.93,1.62,8,jr,me),e(0,8.64+4.76,91+.05,-12.47,1.4,"hc"),t(0,8.64+3.94,91-3.98,18.95,8,"coffer")}function Qc(i){let t=[[Jc,-135,99],[Nu,-100,205],[Kc,-28,136],[$c,-25,226]],e=new Map;return(n,s)=>{let r=-554-s,o=[];for(let[a,l,c]of t){if(r<l||r>c||(a===Kc||a===$c&&r<37||a===Jc&&r>51)&&n<8){e.delete(a);continue}if(!e.has(a)){let h=new i;a(h),e.set(a,h)}o.push(e.get(a))}return o}}function th(i,t,e,n=1,s=0,r=0){let o=e*Math.PI/180,a=Math.cos(o)*n,l=Math.sin(o)*n,c=(u,g)=>[i+a*(u-s)-l*(g-r),t+l*(u-s)+a*(g-r)];function h(u,g){return[s+((u-i)*a+(g-t)*l)/(n*n),r+((g-t)*a-(u-i)*l)/(n*n)]}function f(u,g){for(let x=g;x<u.len;x++){let m=u.faces[x];[m[0],m[2]]=c(m[0],m[2]);for(let p of[3,6]){let w=m[p],v=m[p+2];m[p]=w*a-v*l,m[p+2]=w*l+v*a}}}function d(u,g){u.translate(i,t-g),u.rotate(o),u.scale(n,n),u.translate(-s,-r)}return{point:c,inverse:h,place:f,map:d,radians:o}}var Ke=th(50,-510,-11.4),Tn=th(27.4,-475,-47,.83,28,-496),En=i=>12.6+i*5.9,ul=[[0,-500],[1,-488],[3,-505],[4,-491],[5,-511]],_s=["\u661F\u5149\u884C","\u9EA5\u7576\u52DE \xB7 \u5C48\u81E3\u6C0F",...Ke.point(-18.6,1.9),83.9*Math.PI/180,14.82*Math.PI/180],eh=["\u5929\u661F\u78BC\u982D","\u5DF4\u58EB\u7E3D\u7AD9 \xB7 \u5019\u8ECA\u6708\u53F0",...Tn.point(25,-459),Tn.radians+.09,.085],Kn=64.8,cn=8.4,dl=[-23,-17,-11,-5,1,7,13],pl=[[-5.7,17.3],[-6.3,47.6],[-6.3,59.2]];function nh(i,t){let[e,n]=Tn.inverse(i,t);if(Math.abs(n+496)<24.5){for(let s=0;s<6;s++)if(Math.abs(e-En(s))<1.18)return .123}return 0}function ih(i,t){let[e,n]=Ke.inverse(i,t);if(n>-.33&&n<Kn+.33&&e>-.32&&e<cn+.32||e>-1.65&&e<=-.32&&n>2.95&&n<17.38||e>13.64&&e<18.5&&n>-36.4&&n<.33||pl.some(([o,a])=>(e-o)**2+(n-a)**2<1.2)||Math.abs(e+.83)<.46&&Math.abs(n+1.69)<.46||Math.abs(n+8.32)<.49&&dl.some(o=>Math.abs(e-o)<.48)||Math.abs(n+11.28)<.37&&e>-16.3&&e<9.3)return!0;let[s,r]=Tn.inverse(i,t);if(Math.abs(r+496)>25)return!1;for(let o=0;o<6;o++){let a=s-En(o);if(Math.abs(a)<.47&&Math.abs(r+476)<.47||Math.abs(a+.75)<.49&&r>=-518.5&&r<=-477.5&&Math.abs(r-Math.round((r+478)/8)*8+478)<.5||Math.abs(a+.35)<.69&&Math.abs(r+497)<1.92)return!0}return ul.some(([o,a])=>Math.abs(s-En(o)-2.94)<1.66&&Math.abs(r-a)<6.43)}function sh(i,t){let[e,n]=Ke.inverse(i,t);if(n>=-12&&n<Kn+2&&e>=(n<30?-24:-6.7)&&e<cn+3.2)return"\u661F\u5149\u884C";if(n<-12&&e>-24&&n>-36)return"\u6D77\u904B\u5927\u5EC8 \xB7 \u524D\u5730";let[s,r]=Tn.inverse(i,t);return s>2&&s<53&&r>-532&&r<-454?"\u5C16\u6C99\u5480\u78BC\u982D\u5DF4\u58EB\u7E3D\u7AD9":""}var vs=13745323,yn=7693416,An=11050386,Nn=3486267,$n=16772044,Qr=[-1,1];function rh(i){let t=i.len;i.box(cn/2,24.1,Kn/2,cn,48.2,Kn,yn,12429720,vs);for(let e=0;e<6;e++){let n=5.4+e*10.8;for(let s=0;s<4;s++)i.side(-.035,12.4+s*10.18,n,-10.8,10.19,"starWindow",s%2?14603473:15721945)}for(let e=0;e<=12;e++){let n=.26+e*(Kn-.52)/12;i.box(-.18,27.75,n,.35,40.6,.53,yn,vs),i.side(-.362,27.7,n,.033,40.58,"white",$n)}for(let e of Qr){let n=e<0?-.03:Kn+.03;for(let s=0;s<4;s++)i.front(cn/2,12.4+s*10.18,n,e*cn,10.19,"starWindow",12630971);for(let s=0;s<2;s++)i.front(cn/2,1.8+s*3.6,n,e*cn,3.61,"curtain",9220294);i.front(cn/2,4.42,n+e*.025,e*cn,.96,"star")}i.box(-1.56,7.15,33.37,3.28,1.02,62.86,yn,vs,An),i.side(-3.22,6.74,33.37,62.85,.078,"white",yn);for(let e=0;e<22;e++){let n=2+e*2.94;i.side(-3.23,7.14,n,.023,.99,"white",An),i.floor(-1.72,6.627,n,3.01,.048,"white",yn),i.floor(-2.28,6.61,n+1.3,.65,.65,"white",Nn),i.floor(-2.28,6.6,n+1.3,.43,.43,"white",$n),i.floor(-2.28,6.57,n+1.3,2.29,2.29,"halo",16764036,.65),i.floor(-1.54,.037,n,6.5,5.9,"lit",16761731,.6)}i.box(-.34,10.73,1.4,.7,21.46,2.8,yn,An),i.side(-.71,13.48,1.4,-2.78,11.35,"starBanner"),i.side(-.72,5.38,1.4,-2.8,4.9,"white",3843486),i.side(-.74,4.25,1.4,-2.8,1.12,"beauty"),i.side(-.73,1.56,1.4,-2.8,3.19,"pharmacy",8766126),i.side(-.77,1.56,1.4,-2.8,3.19,"glazing",6272424,.73);for(let e=0;e<4;e++)i.box(-.78,1.55,.12+.86*e,.09,3.1,.048,Nn);for(let e=0;e<3;e++)i.box(-.85,1.5*e+.09,1.4,.14,.09,2.79,An);i.box(-.81,3.18,1.4,.22,.29,2.8,Nn),i.side(-.97,3.16,1.4,2.74,.02,"white",$n),i.box(-.82,4.93,.05,.28,1.8,3.97,Nn,An),i.side(-.98,4.93,.05,3.89,1.71,"white",2368304),i.side(-1,4.99,.05,-3.77,.87,"arcade"),i.side(-1,4.31,.05,-3.82,.5,"star"),i.box(-.83,2.03,-1.69,.24,4.06,.24,yn,An),i.floor(-.85,.03,2.1,6.2,9.1,"shade",16777215,.6),i.side(-.49,10.11,8.29,-4.24,.81,"star");for(let e=0;e<12;e++)i.side(-.44,7.97,2.7+e*5.4,7.9,2.73,"halo",16759655,.27);i.side(-.03,1.83,5.93,-5.85,3.5,"diner",9861494);for(let e of[3.51,8.35]){i.box(-.79,3.33,e,1.58,6.66,.78,yn,12161139);for(let n=1;n<31;n++)i.side(-1.596,.21*n,e,.78,.016,"white",8214853)}i.side(-1.11,5.23,5.94,-4.46,2.88,"arches"),i.box(-1.39,3.53,5.94,.77,1.01,4.99,1579037),i.floor(-1.88,.052,5.94,5.7,6.91,"halo",16748873,.21),i.side(-1.791,3.52,5.94,-5,1.02,"mcd"),i.floor(-1,3,5.95,1.87,4.45,"white",10885412),i.side(-.14,1.75,5.94,4.09,2.66,"glazing",6772323,.46);for(let e of[4.15,5.18,6.83,7.81])i.box(-.2,1.78,e,.1,2.55,.085,Nn);i.box(-.21,2.79,5.96,.11,.124,3.73,Nn),i.side(-.29,1.66,4.61,-.88,.96,"arches"),i.side(-.3,.96,4.61,.88,.4,"white",2499114);for(let e=0;e<3;e++)i.box(-1.24+.46*e,.083+.166*e,5.94,.46,.166,4.07,yn,7430229,11441793),i.side(-1.48+.46*e,.164+e*.166,5.94,4.07,.017,"white",$n);i.box(-.72,1.05,7.39,.19,1.44,.75,Nn),i.side(-.83,1.12,7.39,-.7,1.07,"diner"),i.floor(-1.68,.042,5.94,4.42,5.54,"lit",16744246,.68);for(let[e,n,s]of[["watsons",8.74,17.04],["cafe",17.04,24.1],["seven",24.1,33],["coffee",33,43],["star",43,54],["beauty",54,64.8]]){let r=s-n,o=(n+s)/2,a=e==="watsons",l=a?38041:e==="cafe"?14179106:2112320;i.side(-.12,5.16,o,-r,2.83,"curtain",7049871),i.side(-.44,1.61,o,-r,3.22,a?"pharmacy":"glass");for(let c of Qr)i.box(-.66,3.32,o+c*(r/2-.14),1.32,6.62,.28,yn,An),i.box(-.63,1.56,o+c*1.06,.4,3.12,.083,Nn,$n),i.box(-.63,1.56,o+c*.12,.12,3.12,.042,Nn),i.box(-.84,1.32,o+c*.2,.068,.62,.048,$n);i.side(-.518,1.57,o,-2.09,3.14,"glazing",3616825,.72),i.box(-.62,3.62,o,1.27,1,r-.29,Nn,l),i.side(-1.27,3.63,o-(a?.85:0),-Math.min(a?4.95:5.39,r-.64),.91,e),i.side(-1.28,3.147,o,r-.29,.046,"white",a?16738131:$n),i.floor(-1,.033,o,3.6,r,"lit",a?6291450:16767633,.54),a&&(i.front(-1.51,3.69,n+.43,-.84,.94,"rx"),i.side(-.56,5.41,s-1.65,-6.76,1.95,"beauty"),i.side(-.58,2.93,s-2.07,3.6,.041,"white",15663096))}for(let[e,n]of pl){i.box(e,.31,n,1.58,.62,1.58,yn,An,vs),i.box(e,2.49,n,.34,4.73,.32,4535864);for(let s=0;s<5;s++){let r=s*Math.PI/5;i.q(e,6.6,n,10.34*Math.cos(r),0,10.34*Math.sin(r),0,-9.89,0,"tree",13369262)}i.floor(e,.044,n,7.12,8.7,"shade",16777215,.84)}for(let e=0;e<6;e++){let n=4.6+e*10;i.floor(-8,.024,n,15.94,9.97,"stone",e%2?12692650:11971764),i.floor(-14.31,.028,n,.13,10,"white",12166811);for(let s=0;s<8;s++)i.floor(-14.29,.029,n+s*1.27-4.3,.32,.48,"white",6577249);i.floor(-.83,.032,n,6,12,"shade",16777215,.52),i.floor(-4,.039,n,7,12,"lit",16762006,.34)}Ou(i),Ke.place(i,t),Bu(i)}function Ou(i){i.box(-5,3.67,-8.32,38,.22,4.38,yn,9352624,8033428);for(let e of Qr)i.front(-5,3.69,-8.32+e*2.21,38,.33,"white",16770753);for(let e of dl)i.box(e,1.82,-8.32,.23,3.63,.23,10991281,7507343),i.box(e,.35,-8.32,.47,.7,.47,6907240,An),i.box(e,3.42,-8.32,.21,.23,4.23,7239541),i.box(e-1,3.52,-8.32+.92,1.92,.068,.16,16774358),i.floor(e,3.47,-8.32+.92,5.44,2.1,"halo",16767652,.54),i.floor(e,.031,-8.32,6,4.5,"lit",12244188,.34);for(let e=0;e<=14;e++)i.box(-16+e*1.78,.53,-11.28,.08,1.06,.08,An);for(let e of[.17,.56,1.07])i.box(-3.54,e,-11.28,25,.069,.074,10202036,$n);for(let e=0;e<7;e++)for(let n=0;n<2;n++)i.floor(-25+6*e,.018,-3.63-6*n,6.01,6.01,"stone",n?13025219:12105151);for(let e of[-.63,-5.65,-11.8])i.floor(-7,.023,e,42,.088,"white",13877412);i.box(16,4.93,-18,4,9.86,36,9669505,vs),i.side(13.96,3.8,-18,36,6.4,"white",2708313);for(let e=0;e<6;e++){let n=-3-6*e;i.side(13.92,2.01,n,-5.87,3.7,"glass",9941693),i.side(13.92,5.59,n,-5.87,3.26,"glazing",7331285,.47)}for(let e=0;e<=48;e++){let n=-e*.75;i.side(13.87,5.56,n,.082,3.39,"white",14411724),i.box(13.85,8.62,n,.61,2.36,.14,10327431,16772567)}for(let e of[3.9,7.36,9.84])i.box(13.62,e,-18,1.09,.24,36,An,vs);for(let e=0;e<17;e++){let n=-1.1-2.1*e;i.side(14.49,11.13,n,.038,2.78,"white",$n),i.q(14.5,12.07,n+.45,0,-.16,.91,0,-.57,0,"white",e%2?12462651:16008761)}i.side(13.03,3.97,-5,-7.56,1,"hc")}function Bu(i){i.box(119,18,-572,6.8,36,6.45,4805741,3621982);for(let n=0;n<5;n++){let s=3.6+7.15*n;i.side(119-3.42,s,-572,6.44,7.16,"towerGlass",11721204),i.front(119,s,-572+3.24,6.78,7.16,"towerGlass",9743560),i.box(119,7.14+n*7.15,-572,6.93,.11,6.53,8952493,10009291)}for(let n of Qr)i.box(119-3.44,18.15,-572+3.19*n,.095,36.3,.08,10865884),i.box(119+3.37*n,18.15,-572+3.27,.095,36.3,.08,13292484);i.box(119,35.99,-572,6.81,.14,6.51,14936555),i.side(119-3.55,35.78,-572,9.78,2.43,"halo",7855615,.72)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Th=0,Wl=1,Eh=2;var Xl=1,Ah=2,kn=3,si=0,je=1,rn=2,li=0,qi=1,ql=2,Yl=3,Zl=4,Ch=5,Si=100,Rh=101,Ih=102,Ph=103,Lh=104,Dh=200,Uh=201,Nh=202,Fh=203,Mo=204,So=205,Oh=206,Bh=207,zh=208,kh=209,Vh=210,Hh=211,Gh=212,Wh=213,Xh=214,qo=0,Yo=1,Zo=2,Yi=3,Jo=4,Ko=5,$o=6,jo=7,Jl=0,qh=1,Yh=2,ci=0,Zh=1,Jh=2,Kh=3,$h=4,jh=5,Qh=6,tf=7;var Kl=300,ts=301,es=302,Qo=303,ta=304,Sr=306,Zi=1e3,Mi=1001,bo=1002,sn=1003,ef=1004;var br=1005;var pn=1006,ea=1007;var Ai=1008;var Vn=1009,$l=1010,jl=1011,zs=1012,na=1013,Ci=1014,Ln=1015,ks=1016,ia=1017,sa=1018,Vs=1020,Ql=35902,tc=35899,ec=1021,nc=1022,wn=1023,Us=1026,Hs=1027,ra=1028,oa=1029,ic=1030,aa=1031;var la=1033,wr=33776,Tr=33777,Er=33778,Ar=33779,ca=35840,ha=35841,fa=35842,ua=35843,da=36196,pa=37492,ma=37496,ga=37808,xa=37809,_a=37810,va=37811,ya=37812,Ma=37813,Sa=37814,ba=37815,wa=37816,Ta=37817,Ea=37818,Aa=37819,Ca=37820,Ra=37821,Ia=36492,Pa=36494,La=36495,Da=36283,Ua=36284,Na=36285,Fa=36286;var or=2300,wo=2301,yo=2302,Bl=2400,zl=2401,kl=2402;var nf=3200,sf=3201;var rf=0,of=1,hi="",un="srgb",Ji="srgb-linear",ar="linear",le="srgb";var Wi=7680;var Vl=519,af=512,lf=513,cf=514,sc=515,hf=516,ff=517,uf=518,df=519,Hl=35044,Gs=35048;var rc="300 es",Pn=2e3,lr=2001;var ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,To=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function zu(i,t){return(i%t+t)%t}function gl(i,t,e){return(1-e)*i+e*t}function Qs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var re=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==g){let m=1-a,p=l*d+c*u+h*g+f*x,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),I=Math.atan2(E,p*w);m=Math.sin(m*I)/E,a=Math.sin(a*I)/E}let y=a*w;if(l=l*m+d*y,c=c*m+u*y,h=h*m+g*y,f=f*m+x*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-a*u,t[e+2]=c*g+h*u+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new V,oh=new oi,Wt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],w=s[1],v=s[4],y=s[7],E=s[2],I=s[5],R=s[8];return r[0]=o*x+a*w+l*E,r[3]=o*m+a*v+l*I,r[6]=o*p+a*y+l*R,r[1]=c*x+h*w+f*E,r[4]=c*m+h*v+f*I,r[7]=c*p+h*y+f*R,r[2]=d*x+u*w+g*E,r[5]=d*m+u*v+g*I,r[8]=d*p+u*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=e*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_l=new Wt;function oc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=cr("canvas");return i.style.display="block",i}var ah={};function Ns(i){i in ah||(ah[i]=!0,console.warn(i))}function mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ku(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:le,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var ne=ku();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=cr("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vu=0,Fs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hu=0,yl=new V,$e=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=pn,o=Ai,a=wn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Cr(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Kl;$e.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(u+1)/2,E=(p+1)/2,I=(h+d)/4,R=(f+x)/4,N=(g+m)/4;return v>y&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=I/n,r=R/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=N/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=N/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(f-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ao=class extends ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new $e(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),eo.subVectors(this.max,tr),Ms.subVectors(t.a,tr),Ss.subVectors(t.b,tr),bs.subVectors(t.c,tr),pi.subVectors(Ss,Ms),mi.subVectors(bs,Ss),ki.subVectors(Ms,bs);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-ki.z,ki.y,pi.z,0,-pi.x,mi.z,0,-mi.x,ki.z,0,-ki.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-ki.y,ki.x,0];return!Ml(e,Ms,Ss,bs,eo)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,Ms,Ss,bs,eo))?!1:(no.crossVectors(pi,mi),e=[no.x,no.y,no.z],Ml(e,Ms,Ss,bs,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new V,new V,new V,new V,new V,new V,new V,new V],Cn=new V,to=new On,Ms=new V,Ss=new V,bs=new V,pi=new V,mi=new V,ki=new V,tr=new V,eo=new V,no=new V,Vi=new V;function Ml(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gu=new On,er=new V,Sl=new V,bi=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Sl)),this.expandByPoint(er.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qn=new V,bl=new V,io=new V,gi=new V,wl=new V,so=new V,Tl=new V,Ro=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bl.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(bl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=gi.dot(this.direction),l=-gi.dot(io),c=gi.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bl).addScaledVector(io,d),u}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){wl.subVectors(e,t),so.subVectors(n,t),Tl.crossVectors(wl,so);let o=this.direction.dot(Tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let l=a*this.direction.dot(so.crossVectors(gi,so));if(l<0)return null;let c=a*this.direction.dot(wl.cross(gi));if(c<0||l+c>o)return null;let h=-a*gi.dot(Tl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,u,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wu,t,Xu)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),xi.crossVectors(n,hn),xi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),xi.crossVectors(n,hn)),xi.normalize(),ro.crossVectors(hn,xi),s[0]=xi.x,s[4]=ro.x,s[8]=hn.x,s[1]=xi.y,s[5]=ro.y,s[9]=hn.y,s[2]=xi.z,s[6]=ro.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],v=n[7],y=n[11],E=n[15],I=s[0],R=s[4],N=s[8],b=s[12],M=s[1],C=s[5],D=s[9],U=s[13],H=s[2],Z=s[6],q=s[10],Q=s[14],O=s[3],et=s[7],ht=s[11],st=s[15];return r[0]=o*I+a*M+l*H+c*O,r[4]=o*R+a*C+l*Z+c*et,r[8]=o*N+a*D+l*q+c*ht,r[12]=o*b+a*U+l*Q+c*st,r[1]=h*I+f*M+d*H+u*O,r[5]=h*R+f*C+d*Z+u*et,r[9]=h*N+f*D+d*q+u*ht,r[13]=h*b+f*U+d*Q+u*st,r[2]=g*I+x*M+m*H+p*O,r[6]=g*R+x*C+m*Z+p*et,r[10]=g*N+x*D+m*q+p*ht,r[14]=g*b+x*U+m*Q+p*st,r[3]=w*I+v*M+y*H+E*O,r[7]=w*R+v*C+y*Z+E*et,r[11]=w*N+v*D+y*q+E*ht,r[15]=w*b+v*U+y*Q+E*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*u-n*l*u)+x*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+m*(+e*c*f-e*a*u-r*o*f+n*o*u+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],w=f*m*c-x*d*c+x*l*u-a*m*u-f*l*p+a*d*p,v=g*d*c-h*m*c-g*l*u+o*m*u+h*l*p-o*d*p,y=h*x*c-g*f*c+g*a*u-o*x*u-h*a*p+o*f*p,E=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,I=e*w+n*v+s*y+r*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return t[0]=w*R,t[1]=(x*d*r-f*m*r-x*s*u+n*m*u+f*s*p-n*d*p)*R,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*u-n*l*u)*R,t[4]=v*R,t[5]=(h*m*r-g*d*r+g*s*u-e*m*u-h*s*p+e*d*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*u+e*l*u)*R,t[8]=y*R,t[9]=(g*f*r-h*x*r-g*n*u+e*x*u+h*n*p-e*f*p)*R,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*u-e*a*u)*R,t[12]=E*R,t[13]=(h*x*s-g*f*s+g*n*d-e*x*d-h*n*m+e*f*m)*R,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*R,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,x=o*h,m=o*f,p=a*f,w=l*c,v=l*h,y=l*f,E=n.x,I=n.y,R=n.z;return s[0]=(1-(x+p))*E,s[1]=(u+y)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(u-y)*I,s[5]=(1-(d+p))*I,s[6]=(m+w)*I,s[7]=0,s[8]=(g+v)*R,s[9]=(m-w)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let c=1/r,h=1/o,f=1/a;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Pn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===lr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Pn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===lr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new V,Rn=new de,Wu=new V(0,0,0),Xu=new V(1,1,1),xi=new V,ro=new V,hn=new V,hh=new de,fh=new oi,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qu=0,uh=new V,Ts=new oi,ti=new de,oo=new V,nr=new V,Yu=new V,Zu=new oi,dh=new V(1,0,0),ph=new V(0,1,0),mh=new V(0,0,1),gh={type:"added"},Ju={type:"removed"},Es={type:"childadded",child:null},El={type:"childremoved",child:null},bn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Bn,n=new oi,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Wt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return uh.copy(t).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(nr,oo,this.up):ti.lookAt(oo,nr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ti),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};bn.DEFAULT_UP=new V(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new V,ei=new V,Al=new V,ni=new V,As=new V,Cs=new V,xh=new V,Cl=new V,Rl=new V,Il=new V,Pl=new ge,Ll=new ge,Dl=new ge,yi=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ei.subVectors(n,e),Al.subVectors(t,e);let o=In.dot(In),a=In.dot(ei),l=In.dot(Al),c=ei.dot(ei),h=ei.dot(Al),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pl.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Pl.fromBufferAttribute(t,e),Ll.fromBufferAttribute(t,n),Dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ei.subVectors(t,e),In.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),Cs.subVectors(r,n),Cl.subVectors(t,n);let l=As.dot(Cl),c=Cs.dot(Cl);if(l<=0&&c<=0)return e.copy(n);Rl.subVectors(t,s);let h=As.dot(Rl),f=Cs.dot(Rl);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(As,o);Il.subVectors(t,r);let u=As.dot(Il),g=Cs.dot(Il);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Cs,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return xh.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(xh,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(As,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=zu(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ne.workingToColorSpace(Ge.copy(this),t),Math.round(jt(Ge.r*255,0,255))*65536+Math.round(jt(Ge.g*255,0,255))*256+Math.round(jt(Ge.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=un){ne.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(ao);let n=gl(_i.h,ao.h,e),s=gl(_i.s,ao.s,e),r=gl(_i.l,ao.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new oe;oe.NAMES=gf;var Ku=0,Ki=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=qi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=So,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new V,lo=new re,$u=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hl&&(t.usage=this.usage),t}};var dr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var dn=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ju=0,Mn=new de,Nl=new bn,Rs=new V,fn=new On,ir=new On,Be=new V,zn=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oc(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(fn.min,ir.min),fn.expandByPoint(Be),Be.addVectors(fn.max,ir.max),fn.expandByPoint(Be)):(fn.expandByPoint(ir.min),fn.expandByPoint(ir.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),Be.add(Rs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new V,l[N]=new V;let c=new V,h=new V,f=new V,d=new re,u=new re,g=new re,x=new V,m=new V;function p(N,b,M){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,N),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(d),g.sub(d);let C=1/(u.x*g.y-g.x*u.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(C),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(C),a[N].add(x),a[b].add(x),a[M].add(x),l[N].add(m),l[b].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,b=w.length;N<b;++N){let M=w[N],C=M.start,D=M.count;for(let U=C,H=C+D;U<H;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let v=new V,y=new V,E=new V,I=new V;function R(N){E.fromBufferAttribute(s,N),I.copy(E);let b=a[N];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(I,b);let C=y.dot(l[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,C)}for(let N=0,b=w.length;N<b;++N){let M=w[N],C=M.start,D=M.count;for(let U=C,H=C+D;U<H;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new nn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new de,Hi=new Ro,co=new bi,vh=new V,ho=new V,fo=new V,uo=new V,Fl=new V,po=new V,yh=new V,mo=new V,Xe=class extends bn{constructor(t=new zn,e=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Fl.fromBufferAttribute(f,t),o?po.addScaledVector(Fl,h):po.addScaledVector(Fl.sub(e),h))}e.add(po)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(co.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(co,vh)===null||Hi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(_h),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,E=v;y<E;y+=3){let I=a.getX(y),R=a.getX(y+1),N=a.getX(y+2);s=go(this,p,t,n,c,h,f,I,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let w=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=go(this,o,t,n,c,h,f,w,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],w=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,E=v;y<E;y+=3){let I=y,R=y+1,N=y+2;s=go(this,p,t,n,c,h,f,I,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let w=m,v=m+1,y=m+2;s=go(this,o,t,n,c,h,f,w,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qu(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===si,a),l===null)return null;mo.copy(a),mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ho),i.getVertexPosition(l,fo),i.getVertexPosition(c,uo);let h=Qu(i,t,e,n,ho,fo,uo,yh);if(h){let f=new V;yi.getBarycoord(yh,ho,fo,uo,f),s&&(h.uv=yi.getInterpolatedAttribute(s,a,l,c,f,new re)),r&&(h.uv1=yi.getInterpolatedAttribute(r,a,l,c,f,new re)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,l,c,f,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};yi.getNormal(ho,fo,uo,d.normal),h.face=d,h.barycoord=f}return h}var Os=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dn(c,3)),this.setAttribute("normal",new dn(h,3)),this.setAttribute("uv",new dn(f,2));function g(x,m,p,w,v,y,E,I,R,N,b){let M=y/R,C=E/N,D=y/2,U=E/2,H=I/2,Z=R+1,q=N+1,Q=0,O=0,et=new V;for(let ht=0;ht<q;ht++){let st=ht*C-U;for(let Ot=0;Ot<Z;Ot++){let ie=Ot*M-D;et[x]=ie*w,et[m]=st*v,et[p]=H,c.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[p]=I>0?1:-1,h.push(et.x,et.y,et.z),f.push(Ot/R),f.push(1-ht/N),Q+=1}}for(let ht=0;ht<N;ht++)for(let st=0;st<R;st++){let Ot=d+st+Z*ht,ie=d+st+Z*(ht+1),Qt=d+(st+1)+Z*(ht+1),$t=d+(st+1)+Z*ht;l.push(Ot,ie,$t),l.push(ie,Qt,$t),O+=6}a.addGroup(u,O,b),u+=O,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function td(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ac(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var xf={clone:ns,merge:Ye},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mr=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new V,Mh=new re,Sh=new re,We=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,Sh),e.subVectors(Sh,Mh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ps=1,Io=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Is,Ps,t,e);s.layers=this.layers,this.add(s);let r=new We(Is,Ps,t,e);r.layers=this.layers,this.add(r);let o=new We(Is,Ps,t,e);o.layers=this.layers,this.add(o);let a=new We(Is,Ps,t,e);a.layers=this.layers,this.add(a);let l=new We(Is,Ps,t,e);l.layers=this.layers,this.add(l);let c=new We(Is,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gr=class extends $e{constructor(t=[],e=ts,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Po=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Os(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:li});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=pn),new Io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Xi=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(id)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var xr=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lo=class extends $e{constructor(t=null,e=1,n=1,s,r,o,a,l,c=sn,h=sn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new de,bh=new de,xo=[],wh=new On,sd=new de,sr=new Xe,rr=new bi,$i=class extends Xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),wh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),rr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),t.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),bh.multiplyMatrices(n,Ls),sr.matrixWorld=bh,sr.raycast(t,xo);for(let o=0,a=xo.length;o<a;o++){let l=xo[o];l.instanceId=r,l.object=this,e.push(l)}xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,ra,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ol=new V,rd=new V,od=new Wt,Fn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ol.subVectors(n,e).cross(rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||od.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new bi,ad=new re(.5,.5),_o=new V,_r=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],w=r[12],v=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,p-g,E-w).normalize(),s[1].setComponents(c+o,u+h,p+g,E+w).normalize(),s[2].setComponents(c+a,u+f,p+x,E+v).normalize(),s[3].setComponents(c-a,u-f,p-x,E-v).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,p-m,E-y).normalize();else if(s[4].setComponents(c-l,u-d,p-m,E-y).normalize(),e===Pn)s[5].setComponents(c+l,u+d,p+m,E+y).normalize();else if(e===lr)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=ad.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ji=class extends $e{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vr=class extends $e{constructor(t,e,n=Ci,s,r,o,a=sn,l=sn,c,h=Us,f=1){if(h!==Us&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wi=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*d-o;for(let v=0;v<c;v++){let y=v*f-r;g.push(y,-w,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let v=w+c*p,y=w+c*(p+1),E=w+1+c*(p+1),I=w+1+c*p;u.push(v,y,I),u.push(y,E,I)}this.setIndex(u),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Do=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zl:r=t,a=2*e-n;break;case kl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zl:o=t,l=2*n-e;break;case kl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-u)*m+(1.5+u)*x+.5*g,y=u*m-u*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+w*o[c+E]+v*o[l+E]+y*o[f+E];return r}},Fo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Oo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vo(e,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vo(t.times,Array),values:vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ld(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=wo;var Ti=class extends mn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=or;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="color";var zo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};zo.prototype.ValueTypeName="number";var ko=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)oi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends mn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=or;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Vo.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_f=new Ho,Go=class{constructor(t){this.manager=t!==void 0?t:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wo=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xo=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var lc="\\[\\]\\.:\\/",cd=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",hd="[^"+lc.replace("\\.","")+"]",fd=/((?:WC+[\/:])*)/.source.replace("WC",cc),ud=/(WCOD+)?/.source.replace("WCOD",hd),dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),md=new RegExp("^"+fd+ud+dd+pd+"$"),gd=["material","materials","bones","map"],Gl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cd,"")}static parseTrackName(t){let e=md.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Gl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B1=new Float32Array(1);function hc(i,t,e,n){let s=xd(n);switch(e){case ec:return i*t;case ra:return i*t/s.components*s.byteLength;case oa:return i*t/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case aa:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case la:return i*t*4/s.components*s.byteLength;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:case ua:return Math.max(i,16)*Math.max(t,8)/4;case ca:case fa:return Math.max(i,8)*Math.max(t,8)/2;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Da:case Ua:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Na:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xd(i){switch(i){case Vn:case $l:return{byteLength:1,components:1};case zs:case jl:case ks:return{byteLength:2,components:1};case ia:case sa:return{byteLength:2,components:4};case Ci:case na:case Ln:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cd=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ud=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gd=`#define PI 3.141592653589793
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xd=`vec3 transformedNormal = objectNormal;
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
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",$d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,_p=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Cm=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:yd,alphahash_pars_fragment:Md,alphamap_fragment:Sd,alphamap_pars_fragment:bd,alphatest_fragment:wd,alphatest_pars_fragment:Td,aomap_fragment:Ed,aomap_pars_fragment:Ad,batching_pars_vertex:Cd,batching_vertex:Rd,begin_vertex:Id,beginnormal_vertex:Pd,bsdfs:Ld,iridescence_fragment:Dd,bumpmap_pars_fragment:Ud,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Fd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:Bd,color_fragment:zd,color_pars_fragment:kd,color_pars_vertex:Vd,color_vertex:Hd,common:Gd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:qd,displacementmap_vertex:Yd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:Kd,colorspace_pars_fragment:$d,envmap_fragment:jd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:tp,envmap_pars_vertex:ep,envmap_physical_pars_fragment:up,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:op,gradientmap_pars_fragment:ap,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:fp,lights_toon_fragment:dp,lights_toon_pars_fragment:pp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:xp,lights_physical_pars_fragment:_p,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Tp,map_fragment:Ep,map_pars_fragment:Ap,map_particle_fragment:Cp,map_particle_pars_fragment:Rp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Up,morphtarget_pars_vertex:Np,morphtarget_vertex:Fp,normal_fragment_begin:Op,normal_fragment_maps:Bp,normal_pars_fragment:zp,normal_pars_vertex:kp,normal_vertex:Vp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:qp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:Kp,dithering_fragment:$p,dithering_pars_fragment:jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:tm,shadowmap_pars_fragment:em,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:om,skinning_vertex:am,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:fm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:xm,worldpos_vertex:_m,background_vert:vm,background_frag:ym,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:bm,cube_frag:wm,depth_vert:Tm,depth_frag:Em,distanceRGBA_vert:Am,distanceRGBA_frag:Cm,equirect_vert:Rm,equirect_frag:Im,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Um,meshlambert_vert:Nm,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:Bm,meshnormal_vert:zm,meshnormal_frag:km,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:Ym,points_frag:Zm,shadow_vert:Jm,shadow_frag:Km,sprite_vert:$m,sprite_frag:jm},mt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Hn={basic:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ye([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ye([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ye([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ye([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ye([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ye([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ye([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ye([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ye([mt.common,mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ye([mt.lights,mt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Hn.physical={uniforms:Ye([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Oa={r:0,b:0,g:0},is=new Bn,Qm=new de;function t0(i,t,e,n,s,r,o){let a=new oe(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,E=g(v);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===Sr)?(h===void 0&&(h=new Xe(new Os(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:ns(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(y.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(is)),h.material.toneMapped=ne.getTransfer(E.colorSpace)!==le,(f!==E||d!==E.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,u=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Xe(new wi(2,2),new qe({name:"BackgroundMaterial",uniforms:ns(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(E.colorSpace)!==le,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Oa,ac(i)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:w}}function e0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,C,D,U,H){let Z=!1,q=f(U,D,C);r!==q&&(r=q,c(r.object)),Z=u(M,U,D,H),Z&&g(M,U,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(M,C,D,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,C,D){let U=D.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let Z=H[C.id];Z===void 0&&(Z={},H[C.id]=Z);let q=Z[U];return q===void 0&&(q=d(l()),Z[U]=q),q}function d(M){let C=[],D=[],U=[];for(let H=0;H<e;H++)C[H]=0,D[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:U,object:M,attributes:{},index:null}}function u(M,C,D,U){let H=r.attributes,Z=C.attributes,q=0,Q=D.getAttributes();for(let O in Q)if(Q[O].location>=0){let ht=H[O],st=Z[O];if(st===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),ht===void 0||ht.attribute!==st||st&&ht.data!==st.data)return!0;q++}return r.attributesNum!==q||r.index!==U}function g(M,C,D,U){let H={},Z=C.attributes,q=0,Q=D.getAttributes();for(let O in Q)if(Q[O].location>=0){let ht=Z[O];ht===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));let st={};st.attribute=ht,ht&&ht.data&&(st.data=ht.data),H[O]=st,q++}r.attributes=H,r.attributesNum=q,r.index=U}function x(){let M=r.newAttributes;for(let C=0,D=M.length;C<D;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let D=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;D[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),H[M]!==C&&(i.vertexAttribDivisor(M,C),H[M]=C)}function w(){let M=r.newAttributes,C=r.enabledAttributes;for(let D=0,U=C.length;D<U;D++)C[D]!==M[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function v(M,C,D,U,H,Z,q){q===!0?i.vertexAttribIPointer(M,C,D,H,Z):i.vertexAttribPointer(M,C,D,U,H,Z)}function y(M,C,D,U){x();let H=U.attributes,Z=D.getAttributes(),q=C.defaultAttributeValues;for(let Q in Z){let O=Z[Q];if(O.location>=0){let et=H[Q];if(et===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let ht=et.normalized,st=et.itemSize,Ot=t.get(et);if(Ot===void 0)continue;let ie=Ot.buffer,Qt=Ot.type,$t=Ot.bytesPerElement,J=Qt===i.INT||Qt===i.UNSIGNED_INT||et.gpuType===na;if(et.isInterleavedBufferAttribute){let tt=et.data,gt=tt.stride,Lt=et.offset;if(tt.isInstancedInterleavedBuffer){for(let Y=0;Y<O.locationSize;Y++)p(O.location+Y,tt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Y=0;Y<O.locationSize;Y++)m(O.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Y=0;Y<O.locationSize;Y++)v(O.location+Y,st/O.locationSize,Qt,ht,gt*$t,(Lt+st/O.locationSize*Y)*$t,J)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<O.locationSize;tt++)p(O.location+tt,et.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<O.locationSize;tt++)m(O.location+tt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let tt=0;tt<O.locationSize;tt++)v(O.location+tt,st/O.locationSize,Qt,ht,st*$t,st/O.locationSize*tt*$t,J)}}else if(q!==void 0){let ht=q[Q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(O.location,ht);break;case 3:i.vertexAttrib3fv(O.location,ht);break;case 4:i.vertexAttrib4fv(O.location,ht);break;default:i.vertexAttrib1fv(O.location,ht)}}}}w()}function E(){N();for(let M in n){let C=n[M];for(let D in C){let U=C[D];for(let H in U)h(U[H].object),delete U[H];delete C[D]}delete n[M]}}function I(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let D in C){let U=C[D];for(let H in U)h(U[H].object),delete U[H];delete C[D]}delete n[M.id]}function R(M){for(let C in n){let D=n[C];if(D[M.id]===void 0)continue;let U=D[M.id];for(let H in U)h(U[H].object),delete U[H];delete D[M.id]}}function N(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function n0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function i0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let N=R===ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ln&&!N)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:I}}function s0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,v=w*4,y=p.clippingState||null;l.value=y,y=h(g,d,v,u);for(let E=0;E!==v;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=u;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function r0(i){let t=new WeakMap;function e(o,a){return a===Qo?o.mapping=ts:a===ta&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qo||a===ta)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Po(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xs=4,vf=[.125,.215,.35,.446,.526,.582],os=20,fc=new Wo,yf=new oe,uc=null,dc=0,pc=0,mc=!1,rs=(1+Math.sqrt(5))/2,Ws=1/rs,Mf=[new V(-rs,Ws,0),new V(rs,Ws,0),new V(-Ws,0,rs),new V(Ws,0,rs),new V(0,rs,-Ws),new V(0,rs,Ws),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],o0=new V,ka=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o0}=r;uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uc,dc,pc),this._renderer.xr.enabled=mc,t.scissorTest=!1,Ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:ks,format:wn,colorSpace:Ji,depthBuffer:!1},s=Sf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a0(r)),this._blurMaterial=l0(r,t,e)}return s}_compileMaterial(t){let e=new Xe(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,n,s,r){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(yf),f.toneMapping=ci,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ur({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new Xe(new Os,x),p=!1,w=t.background;w?w.isColor&&(x.color.copy(w),t.background=null,p=!0):(x.color.copy(yf),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;Ba(s,y*E,v>2?E:0,E,E),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ts||t.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ba(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,fc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mf[(s-r-1)%Mf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xe(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],w=0;for(let R=0;R<os;++R){let N=R/x,b=Math.exp(-N*N/2);p.push(b),R===0?w+=b:R<m&&(w+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let y=this._sizeLods[s],E=3*y*(s>v-Xs?s-v+Xs:0),I=4*(this._cubeSize-y);Ba(e,E,I,3*y,2*y),l.setRenderTarget(e),l.render(f,fc)}};function a0(i){let t=[],e=[],n=[],s=i,r=i-Xs+1+vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Xs?l=vf[o-i+Xs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*u),v=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let I=0;I<u;I++){let R=I%3*2/3-1,N=I>2?0:-1,b=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];w.set(b,x*g*I),v.set(d,m*g*I);let M=[I,I,I,I,I,I];y.set(M,p*g*I)}let E=new zn;E.setAttribute("position",new nn(w,x)),E.setAttribute("uv",new nn(v,m)),E.setAttribute("faceIndex",new nn(y,p)),t.push(E),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sf(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function l0(i,t,e){let n=new Float32Array(os),s=new V(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function bf(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function wf(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function c0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qo||l===ta,h=l===ts||l===es;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ka(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new ka(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function h0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f0(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let w=u.array;x=u.version;for(let v=0,y=w.length;v<y;v+=3){let E=w[v+0],I=w[v+1],R=w[v+2];d.push(E,I,I,R,R,E)}}else if(g!==void 0){let w=g.array;x=g.version;for(let v=0,y=w.length/3-1;v<y;v+=3){let E=v+0,I=v+1,R=v+2;d.push(E,I,I,R,R,E)}}else return;let m=new(oc(d)?pr:dr)(d,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function u0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,d*o,g),e.update(u,n,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function f(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=u[w]*x[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function d0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function p0(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;u===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let I=new Float32Array(y*E*4*f),R=new hr(I,y,E,f);R.type=Ln,R.needsUpdate=!0;let N=v*4;for(let M=0;M<f;M++){let C=m[M],D=p[M],U=w[M],H=y*E*4*M;for(let Z=0;Z<C.count;Z++){let q=Z*N;u===!0&&(s.fromBufferAttribute(C,Z),I[H+q+0]=s.x,I[H+q+1]=s.y,I[H+q+2]=s.z,I[H+q+3]=0),g===!0&&(s.fromBufferAttribute(D,Z),I[H+q+4]=s.x,I[H+q+5]=s.y,I[H+q+6]=s.z,I[H+q+7]=0),x===!0&&(s.fromBufferAttribute(U,Z),I[H+q+8]=s.x,I[H+q+9]=s.y,I[H+q+10]=s.z,I[H+q+11]=U.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new re(y,E)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function m0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Gf=new $e,Tf=new vr(1,1),Wf=new hr,Xf=new Co,qf=new gr,Ef=[],Af=[],Cf=new Float32Array(16),Rf=new Float32Array(9),If=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ha(i,t){let e=Af[t];e===void 0&&(e=new Int32Array(t),Af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function g0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),Oe(e,n)}}function M0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),Oe(e,n)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Cf.set(n),i.uniformMatrix4fv(this.addr,!1,Cf),Oe(e,n)}}function b0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function A0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function P0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tf.compareFunction=sc,r=Tf):r=Gf,e.setTexture2D(t||r,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qf,s)}function U0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function N0(i){switch(i){case 5126:return g0;case 35664:return x0;case 35665:return _0;case 35666:return v0;case 35674:return y0;case 35675:return M0;case 35676:return S0;case 5124:case 35670:return b0;case 35667:case 35671:return w0;case 35668:case 35672:return T0;case 35669:case 35673:return E0;case 5125:return A0;case 36294:return C0;case 36295:return R0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return U0}}function F0(i,t){i.uniform1fv(this.addr,t)}function O0(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function B0(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function z0(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function k0(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V0(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H0(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G0(i,t){i.uniform1iv(this.addr,t)}function W0(i,t){i.uniform2iv(this.addr,t)}function X0(i,t){i.uniform3iv(this.addr,t)}function q0(i,t){i.uniform4iv(this.addr,t)}function Y0(i,t){i.uniform1uiv(this.addr,t)}function Z0(i,t){i.uniform2uiv(this.addr,t)}function J0(i,t){i.uniform3uiv(this.addr,t)}function K0(i,t){i.uniform4uiv(this.addr,t)}function $0(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gf,r[o])}function j0(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xf,r[o])}function Q0(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||qf,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=Ha(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wf,r[o])}function eg(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N0(e.type)}},_c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function ng(i,t,e){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),o=gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new xc(a,i,t):new _c(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new vc(a),Pf(e,f)),e=f}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ng(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ig=37297,sg=0;function rg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Df=new Wt;function og(i){ne._getMatrix(Df,ne.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+rg(i.getShaderSource(t),a)}else return r}function ag(i,t){let e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case Zh:e="Linear";break;case Jh:e="Reinhard";break;case Kh:e="Cineon";break;case $h:e="ACESFilmic";break;case Qh:e="AgX";break;case tf:e="Neutral";break;case jh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var za=new V;function cg(){ne.getLuminanceCoefficients(za);let i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ug(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rr(i){return i!==""}function Nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(dg,mg)}var pg=new Map;function mg(i,t){let e=Xt[t];if(e===void 0){let n=pg.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(gg,xg)}function xg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _g(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case Sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function Mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jl:t="ENVMAP_BLENDING_MULTIPLY";break;case qh:t="ENVMAP_BLENDING_MIX";break;case Yh:t="ENVMAP_BLENDING_ADD";break}return t}function Sg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function bg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_g(e),c=vg(e),h=yg(e),f=Mg(e),d=Sg(e),u=hg(e),g=fg(r),x=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(m=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Xt.tonemapping_pars_fragment:"",e.toneMapping!==ci?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,ag("linearToOutputTexel",e.outputColorSpace),cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),o=yc(o),o=Nf(o,e),o=Ff(o,e),a=yc(a),a=Nf(a,e),a=Ff(a,e),o=Of(o),a=Of(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+m+o,y=w+p+a,E=Lf(s,s.VERTEX_SHADER,v),I=Lf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(E)||"",H=s.getShaderInfoLog(I)||"",Z=D.trim(),q=U.trim(),Q=H.trim(),O=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,I);else{let ht=Uf(s,E,"vertex"),st=Uf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+ht+`
`+st)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(q===""||Q==="")&&(et=!1);et&&(C.diagnostics={runnable:O,programLog:Z,vertexShader:{log:q,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(E),s.deleteShader(I),N=new qs(s,x),b=ug(s,x)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,ig)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=I,this}var wg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sc(t),e.set(t,n)),n}},Sc=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Tg(i,t,e,n,s,r,o){let a=new fr,l=new Mc,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,D,U){let H=D.fog,Z=U.geometry,q=b.isMeshStandardMaterial?D.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),O=Q&&Q.mapping===Sr?Q.image.height:null,et=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,st=ht!==void 0?ht.length:0,Ot=0;Z.morphAttributes.position!==void 0&&(Ot=1),Z.morphAttributes.normal!==void 0&&(Ot=2),Z.morphAttributes.color!==void 0&&(Ot=3);let ie,Qt,$t,J;if(et){let te=Hn[et];ie=te.vertexShader,Qt=te.fragmentShader}else ie=b.vertexShader,Qt=b.fragmentShader,l.update(b),$t=l.getVertexShaderID(b),J=l.getFragmentShaderID(b);let tt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Lt=U.isInstancedMesh===!0,Y=U.isBatchedMesh===!0,$=!!b.map,dt=!!b.matcap,A=!!Q,Ht=!!b.aoMap,yt=!!b.lightMap,Ct=!!b.bumpMap,pt=!!b.normalMap,Gt=!!b.displacementMap,ct=!!b.emissiveMap,Ft=!!b.metalnessMap,Jt=!!b.roughnessMap,ee=b.anisotropy>0,T=b.clearcoat>0,_=b.dispersion>0,z=b.iridescence>0,W=b.sheen>0,K=b.transmission>0,k=ee&&!!b.anisotropyMap,_t=T&&!!b.clearcoatMap,at=T&&!!b.clearcoatNormalMap,bt=T&&!!b.clearcoatRoughnessMap,Mt=z&&!!b.iridescenceMap,nt=z&&!!b.iridescenceThicknessMap,lt=W&&!!b.sheenColorMap,Ut=W&&!!b.sheenRoughnessMap,Et=!!b.specularMap,ut=!!b.specularColorMap,kt=!!b.specularIntensityMap,L=K&&!!b.transmissionMap,it=K&&!!b.thicknessMap,ft=!!b.gradientMap,St=!!b.alphaMap,rt=b.alphaTest>0,j=!!b.alphaHash,Tt=!!b.extensions,Vt=ci;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let ae={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:Qt,defines:b.defines,customVertexShaderID:$t,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Y,batchingColor:Y&&U._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&U.instanceColor!==null,instancingMorph:Lt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:$,matcap:dt,envMap:A,envMapMode:A&&Q.mapping,envMapCubeUVHeight:O,aoMap:Ht,lightMap:yt,bumpMap:Ct,normalMap:pt,displacementMap:d&&Gt,emissiveMap:ct,normalMapObjectSpace:pt&&b.normalMapType===of,normalMapTangentSpace:pt&&b.normalMapType===rf,metalnessMap:Ft,roughnessMap:Jt,anisotropy:ee,anisotropyMap:k,clearcoat:T,clearcoatMap:_t,clearcoatNormalMap:at,clearcoatRoughnessMap:bt,dispersion:_,iridescence:z,iridescenceMap:Mt,iridescenceThicknessMap:nt,sheen:W,sheenColorMap:lt,sheenRoughnessMap:Ut,specularMap:Et,specularColorMap:ut,specularIntensityMap:kt,transmission:K,transmissionMap:L,thicknessMap:it,gradientMap:ft,opaque:b.transparent===!1&&b.blending===qi&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:rt,alphaHash:j,combine:b.combine,mapUv:$&&x(b.map.channel),aoMapUv:Ht&&x(b.aoMap.channel),lightMapUv:yt&&x(b.lightMap.channel),bumpMapUv:Ct&&x(b.bumpMap.channel),normalMapUv:pt&&x(b.normalMap.channel),displacementMapUv:Gt&&x(b.displacementMap.channel),emissiveMapUv:ct&&x(b.emissiveMap.channel),metalnessMapUv:Ft&&x(b.metalnessMap.channel),roughnessMapUv:Jt&&x(b.roughnessMap.channel),anisotropyMapUv:k&&x(b.anisotropyMap.channel),clearcoatMapUv:_t&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(b.sheenRoughnessMap.channel),specularMapUv:Et&&x(b.specularMap.channel),specularColorMapUv:ut&&x(b.specularColorMap.channel),specularIntensityMapUv:kt&&x(b.specularIntensityMap.channel),transmissionMapUv:L&&x(b.transmissionMap.channel),thicknessMapUv:it&&x(b.thicknessMap.channel),alphaMapUv:St&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(pt||ee),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&($||St),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:U.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:$&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===le,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Tt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&b.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(w(M,b),v(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=g[b.type],C;if(M){let D=Hn[M];C=xf.clone(D.uniforms)}else C=b.uniforms;return C}function E(b,M){let C;for(let D=0,U=h.length;D<U;D++){let H=h[D];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new bg(i,M,b,r),h.push(C)),C}function I(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:I,releaseShaderCache:R,programs:h,dispose:N}}function Eg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,u,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||Ag),n.length>1&&n.sort(d||zf),s.length>1&&s.sort(d||zf)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new kf,i.set(n,[o])):s>=r.length?(o=new kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new oe};break;case"SpotLight":e={position:new V,direction:new V,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Pg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){let t=new Rg,e=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new de,o=new de;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,w=0,v=0,y=0,E=0,I=0,R=0;c.sort(Lg);for(let b=0,M=c.length;b<M;b++){let C=c[b],D=C.color,U=C.intensity,H=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*U,f+=D.g*U,d+=D.b*U;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],U);R++}else if(C.isDirectionalLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,O=e.get(C);O.shadowIntensity=Q.intensity,O.shadowBias=Q.bias,O.shadowNormalBias=Q.normalBias,O.shadowRadius=Q.radius,O.shadowMapSize=Q.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=Z,n.directionalShadowMatrix[u]=C.shadow.matrix,w++}n.directional[u]=q,u++}else if(C.isSpotLight){let q=t.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(D).multiplyScalar(U),q.distance=H,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[x]=q;let Q=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,Q.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[x]=Q.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=Q.intensity,O.shadowBias=Q.bias,O.shadowNormalBias=Q.normalBias,O.shadowRadius=Q.radius,O.shadowMapSize=Q.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=Z,y++}x++}else if(C.isRectAreaLight){let q=t.get(C);q.color.copy(D).multiplyScalar(U),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=q,m++}else if(C.isPointLight){let q=t.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let Q=C.shadow,O=e.get(C);O.shadowIntensity=Q.intensity,O.shadowBias=Q.bias,O.shadowNormalBias=Q.normalBias,O.shadowRadius=Q.radius,O.shadowMapSize=Q.mapSize,O.shadowCameraNear=Q.camera.near,O.shadowCameraFar=Q.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=q,g++}else if(C.isHemisphereLight){let q=t.get(C);q.skyColor.copy(C.color).multiplyScalar(U),q.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==u||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==w||N.numPointShadows!==v||N.numSpotShadows!==y||N.numSpotMaps!==E||N.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,N.directionalLength=u,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=w,N.numPointShadows=v,N.numSpotShadows=y,N.numSpotMaps=E,N.numLightProbes=R,n.version=Pg++)}function l(c,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Vf(i){let t=new Dg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ug(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vf(i),t.set(s,[a])):r>=o.length?(a=new Vf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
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
}`;function Og(i,t,e){let n=new _r,s=new re,r=new re,o=new ge,a=new Do({depthPacking:sf}),l=new Uo,c={},h=e.maxTextureSize,f={[si]:je,[je]:si,[rn]:rn},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Ng,fragmentShader:Fg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new zn;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let p=this.type;this.render=function(I,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(li),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==kn&&this.type===kn,H=p===kn&&this.type!==kn;for(let Z=0,q=I.length;Z<q;Z++){let Q=I[Z],O=Q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let et=O.getFrameExtents();if(s.multiply(et),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,O.mapSize.y=r.y)),O.map===null||U===!0||H===!0){let st=this.type!==kn?{minFilter:sn,magFilter:sn}:{};O.map!==null&&O.map.dispose(),O.map=new Sn(s.x,s.y,st),O.map.texture.name=Q.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let ht=O.getViewportCount();for(let st=0;st<ht;st++){let Ot=O.getViewport(st);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),D.viewport(o),O.updateMatrices(Q,st),n=O.getFrustum(),y(R,N,O.camera,Q,this.type)}O.isPointLightShadow!==!0&&this.type===kn&&w(O,N),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,C)};function w(I,R){let N=t.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,u.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Sn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(R,null,N,d,x,null),u.uniforms.shadow_pass.value=I.mapPass.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(R,null,N,u,x,null)}function v(I,R,N,b){let M=null,C=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(C!==void 0)M=C;else if(M=N.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=M.uuid,U=R.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let Z=H[U];Z===void 0&&(Z=M.clone(),H[U]=Z,R.addEventListener("dispose",E)),M=Z}if(M.visible=R.visible,M.wireframe=R.wireframe,b===kn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=N}return M}function y(I,R,N,b,M){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===kn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);let U=t.update(I),H=I.material;if(Array.isArray(H)){let Z=U.groups;for(let q=0,Q=Z.length;q<Q;q++){let O=Z[q],et=H[O.materialIndex];if(et&&et.visible){let ht=v(I,et,b,M);I.onBeforeShadow(i,I,R,N,U,ht,O),i.renderBufferDirect(N,null,U,ht,I,O),I.onAfterShadow(i,I,R,N,U,ht,O)}}}else if(H.visible){let Z=v(I,H,b,M);I.onBeforeShadow(i,I,R,N,U,Z,null),i.renderBufferDirect(N,null,U,Z,I,null),I.onAfterShadow(i,I,R,N,U,Z,null)}}let D=I.children;for(let U=0,H=D.length;U<H;U++)y(D[U],R,N,b,M)}function E(I){I.target.removeEventListener("dispose",E);for(let N in c){let b=c[N],M=I.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Bg={[qo]:Yo,[Zo]:$o,[Jo]:jo,[Yi]:Ko,[Yo]:qo,[$o]:Zo,[jo]:Jo,[Ko]:Yi};function zg(i,t){function e(){let L=!1,it=new ge,ft=null,St=new ge(0,0,0,0);return{setMask:function(rt){ft!==rt&&!L&&(i.colorMask(rt,rt,rt,rt),ft=rt)},setLocked:function(rt){L=rt},setClear:function(rt,j,Tt,Vt,ae){ae===!0&&(rt*=Vt,j*=Vt,Tt*=Vt),it.set(rt,j,Tt,Vt),St.equals(it)===!1&&(i.clearColor(rt,j,Tt,Vt),St.copy(it))},reset:function(){L=!1,ft=null,St.set(-1,0,0,0)}}}function n(){let L=!1,it=!1,ft=null,St=null,rt=null;return{setReversed:function(j){if(it!==j){let Tt=t.get("EXT_clip_control");j?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),it=j;let Vt=rt;rt=null,this.setClear(Vt)}},getReversed:function(){return it},setTest:function(j){j?tt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(j){ft!==j&&!L&&(i.depthMask(j),ft=j)},setFunc:function(j){if(it&&(j=Bg[j]),St!==j){switch(j){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=j}},setLocked:function(j){L=j},setClear:function(j){rt!==j&&(it&&(j=1-j),i.clearDepth(j),rt=j)},reset:function(){L=!1,ft=null,St=null,rt=null,it=!1}}}function s(){let L=!1,it=null,ft=null,St=null,rt=null,j=null,Tt=null,Vt=null,ae=null;return{setTest:function(te){L||(te?tt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(te){it!==te&&!L&&(i.stencilMask(te),it=te)},setFunc:function(te,Yn,Un){(ft!==te||St!==Yn||rt!==Un)&&(i.stencilFunc(te,Yn,Un),ft=te,St=Yn,rt=Un)},setOp:function(te,Yn,Un){(j!==te||Tt!==Yn||Vt!==Un)&&(i.stencilOp(te,Yn,Un),j=te,Tt=Yn,Vt=Un)},setLocked:function(te){L=te},setClear:function(te){ae!==te&&(i.clearStencil(te),ae=te)},reset:function(){L=!1,it=null,ft=null,St=null,rt=null,j=null,Tt=null,Vt=null,ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,w=null,v=null,y=null,E=null,I=null,R=new oe(0,0,0),N=0,b=!1,M=null,C=null,D=null,U=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(O)[1]),q=Q>=1):O.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),q=Q>=2);let et=null,ht={},st=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),ie=new ge().fromArray(st),Qt=new ge().fromArray(Ot);function $t(L,it,ft,St){let rt=new Uint8Array(4),j=i.createTexture();i.bindTexture(L,j),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<ft;Tt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(it+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return j}let J={};J[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Yi),Ct(!1),pt(Wl),tt(i.CULL_FACE),Ht(li);function tt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function gt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Lt(L,it){return f[L]!==it?(i.bindFramebuffer(L,it),f[L]=it,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=it),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Y(L,it){let ft=u,St=!1;if(L){ft=d.get(it),ft===void 0&&(ft=[],d.set(it,ft));let rt=L.textures;if(ft.length!==rt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Tt=rt.length;j<Tt;j++)ft[j]=i.COLOR_ATTACHMENT0+j;ft.length=rt.length,St=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,St=!0);St&&i.drawBuffers(ft)}function $(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let dt={[Si]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};dt[Ph]=i.MIN,dt[Lh]=i.MAX;let A={[Dh]:i.ZERO,[Uh]:i.ONE,[Nh]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Gh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(L,it,ft,St,rt,j,Tt,Vt,ae,te){if(L===li){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),L!==Ch){if(L!==m||te!==b){if((p!==Si||y!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,y=Si),te)switch(L){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,v=null,E=null,I=null,R.set(0,0,0),N=0,m=L,b=te}return}rt=rt||it,j=j||ft,Tt=Tt||St,(it!==p||rt!==y)&&(i.blendEquationSeparate(dt[it],dt[rt]),p=it,y=rt),(ft!==w||St!==v||j!==E||Tt!==I)&&(i.blendFuncSeparate(A[ft],A[St],A[j],A[Tt]),w=ft,v=St,E=j,I=Tt),(Vt.equals(R)===!1||ae!==N)&&(i.blendColor(Vt.r,Vt.g,Vt.b,ae),R.copy(Vt),N=ae),m=L,b=!1}function yt(L,it){L.side===rn?gt(i.CULL_FACE):tt(i.CULL_FACE);let ft=L.side===je;it&&(ft=!ft),Ct(ft),L.blending===qi&&L.transparent===!1?Ht(li):Ht(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let St=L.stencilWrite;a.setTest(St),St&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ct(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function pt(L){L!==Th?(tt(i.CULL_FACE),L!==C&&(L===Wl?i.cullFace(i.BACK):L===Eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),C=L}function Gt(L){L!==D&&(q&&i.lineWidth(L),D=L)}function ct(L,it,ft){L?(tt(i.POLYGON_OFFSET_FILL),(U!==it||H!==ft)&&(i.polygonOffset(it,ft),U=it,H=ft)):gt(i.POLYGON_OFFSET_FILL)}function Ft(L){L?tt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Jt(L){L===void 0&&(L=i.TEXTURE0+Z-1),et!==L&&(i.activeTexture(L),et=L)}function ee(L,it,ft){ft===void 0&&(et===null?ft=i.TEXTURE0+Z-1:ft=et);let St=ht[ft];St===void 0&&(St={type:void 0,texture:void 0},ht[ft]=St),(St.type!==L||St.texture!==it)&&(et!==ft&&(i.activeTexture(ft),et=ft),i.bindTexture(L,it||J[L]),St.type=L,St.texture=it)}function T(){let L=ht[et];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(L){ie.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ie.copy(L))}function Ut(L){Qt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Qt.copy(L))}function Et(L,it){let ft=c.get(it);ft===void 0&&(ft=new WeakMap,c.set(it,ft));let St=ft.get(L);St===void 0&&(St=i.getUniformBlockIndex(it,L.name),ft.set(L,St))}function ut(L,it){let St=c.get(it).get(L);l.get(it)!==St&&(i.uniformBlockBinding(it,St,L.__bindingPointIndex),l.set(it,St))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ht={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,w=null,v=null,y=null,E=null,I=null,R=new oe(0,0,0),N=0,b=!1,M=null,C=null,D=null,U=null,H=null,ie.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:gt,bindFramebuffer:Lt,drawBuffers:Y,useProgram:$,setBlending:Ht,setMaterial:yt,setFlipSided:Ct,setCullFace:pt,setLineWidth:Gt,setPolygonOffset:ct,setScissorTest:Ft,activeTexture:Jt,bindTexture:ee,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:z,texImage2D:Mt,texImage3D:nt,updateUBOMapping:Et,uniformBlockBinding:ut,texStorage2D:at,texStorage3D:bt,texSubImage2D:W,texSubImage3D:K,compressedTexSubImage2D:k,compressedTexSubImage3D:_t,scissor:lt,viewport:Ut,reset:kt}}function kg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return u?new OffscreenCanvas(T,_):cr("canvas")}function x(T,_,z){let W=1,K=ee(T);if((K.width>z||K.height>z)&&(W=z/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let k=Math.floor(W*K.width),_t=Math.floor(W*K.height);f===void 0&&(f=g(k,_t));let at=_?g(k,_t):f;return at.width=k,at.height=_t,at.getContext("2d").drawImage(T,0,0,k,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+k+"x"+_t+")."),at}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,_,z,W,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let k=_;if(_===i.RED&&(z===i.FLOAT&&(k=i.R32F),z===i.HALF_FLOAT&&(k=i.R16F),z===i.UNSIGNED_BYTE&&(k=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.R8UI),z===i.UNSIGNED_SHORT&&(k=i.R16UI),z===i.UNSIGNED_INT&&(k=i.R32UI),z===i.BYTE&&(k=i.R8I),z===i.SHORT&&(k=i.R16I),z===i.INT&&(k=i.R32I)),_===i.RG&&(z===i.FLOAT&&(k=i.RG32F),z===i.HALF_FLOAT&&(k=i.RG16F),z===i.UNSIGNED_BYTE&&(k=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.RG8UI),z===i.UNSIGNED_SHORT&&(k=i.RG16UI),z===i.UNSIGNED_INT&&(k=i.RG32UI),z===i.BYTE&&(k=i.RG8I),z===i.SHORT&&(k=i.RG16I),z===i.INT&&(k=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.RGB8UI),z===i.UNSIGNED_SHORT&&(k=i.RGB16UI),z===i.UNSIGNED_INT&&(k=i.RGB32UI),z===i.BYTE&&(k=i.RGB8I),z===i.SHORT&&(k=i.RGB16I),z===i.INT&&(k=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),z===i.UNSIGNED_INT&&(k=i.RGBA32UI),z===i.BYTE&&(k=i.RGBA8I),z===i.SHORT&&(k=i.RGBA16I),z===i.INT&&(k=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),_===i.RGBA){let _t=K?ar:ne.getTransfer(W);z===i.FLOAT&&(k=i.RGBA32F),z===i.HALF_FLOAT&&(k=i.RGBA16F),z===i.UNSIGNED_BYTE&&(k=_t===le?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function y(T,_){let z;return T?_===null||_===Ci||_===Vs?z=i.DEPTH24_STENCIL8:_===Ln?z=i.DEPTH32F_STENCIL8:_===zs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ci||_===Vs?z=i.DEPTH_COMPONENT24:_===Ln?z=i.DEPTH_COMPONENT32F:_===zs&&(z=i.DEPTH_COMPONENT16),z}function E(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==sn&&T.minFilter!==pn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function I(T){let _=T.target;_.removeEventListener("dispose",I),N(_),_.isVideoTexture&&h.delete(_)}function R(T){let _=T.target;_.removeEventListener("dispose",R),M(_)}function N(T){let _=n.get(T);if(_.__webglInit===void 0)return;let z=T.source,W=d.get(z);if(W){let K=W[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(T),Object.keys(W).length===0&&d.delete(z)}n.remove(T)}function b(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let z=T.source,W=d.get(z);delete W[_.__cacheKey],o.memory.textures--}function M(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let K=0;K<_.__webglFramebuffer[W].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[W][K]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let z=T.textures;for(let W=0,K=z.length;W<K;W++){let k=n.get(z[W]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(z[W])}n.remove(T)}let C=0;function D(){C=0}function U(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function H(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function Z(T,_){let z=n.get(T);if(T.isVideoTexture&&Ft(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,T,_);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function q(T,_){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){J(z,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function Q(T,_){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){J(z,T,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function O(T,_){let z=n.get(T);if(T.version>0&&z.__version!==T.version){tt(z,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let et={[Zi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[bo]:i.MIRRORED_REPEAT},ht={[sn]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},st={[af]:i.NEVER,[df]:i.ALWAYS,[lf]:i.LESS,[sc]:i.LEQUAL,[cf]:i.EQUAL,[uf]:i.GEQUAL,[hf]:i.GREATER,[ff]:i.NOTEQUAL};function Ot(T,_){if(_.type===Ln&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===pn||_.magFilter===ea||_.magFilter===br||_.magFilter===Ai||_.minFilter===pn||_.minFilter===ea||_.minFilter===br||_.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,et[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,et[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,et[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ht[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,st[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===sn||_.minFilter!==br&&_.minFilter!==Ai||_.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ie(T,_){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",I));let W=_.source,K=d.get(W);K===void 0&&(K={},d.set(W,K));let k=H(_);if(k!==T.__cacheKey){K[k]===void 0&&(K[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[k].usedTimes++;let _t=K[T.__cacheKey];_t!==void 0&&(K[T.__cacheKey].usedTimes--,_t.usedTimes===0&&b(_)),T.__cacheKey=k,T.__webglTexture=K[k].texture}return z}function Qt(T,_,z){return Math.floor(Math.floor(T/z)/_)}function $t(T,_,z,W){let k=T.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,W,_.data);else{k.sort((nt,lt)=>nt.start-lt.start);let _t=0;for(let nt=1;nt<k.length;nt++){let lt=k[_t],Ut=k[nt],Et=lt.start+lt.count,ut=Qt(Ut.start,_.width,4),kt=Qt(lt.start,_.width,4);Ut.start<=Et+1&&ut===kt&&Qt(Ut.start+Ut.count-1,_.width,4)===ut?lt.count=Math.max(lt.count,Ut.start+Ut.count-lt.start):(++_t,k[_t]=Ut)}k.length=_t+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),bt=i.getParameter(i.UNPACK_SKIP_PIXELS),Mt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let nt=0,lt=k.length;nt<lt;nt++){let Ut=k[nt],Et=Math.floor(Ut.start/4),ut=Math.ceil(Ut.count/4),kt=Et%_.width,L=Math.floor(Et/_.width),it=ut,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,kt,L,it,ft,z,W,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function J(T,_,z){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);let K=ie(T,_),k=_.source;e.bindTexture(W,T.__webglTexture,i.TEXTURE0+z);let _t=n.get(k);if(k.version!==_t.__version||K===!0){e.activeTexture(i.TEXTURE0+z);let at=ne.getPrimaries(ne.workingColorSpace),bt=_.colorSpace===hi?null:ne.getPrimaries(_.colorSpace),Mt=_.colorSpace===hi||at===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let nt=x(_.image,!1,s.maxTextureSize);nt=Jt(_,nt);let lt=r.convert(_.format,_.colorSpace),Ut=r.convert(_.type),Et=v(_.internalFormat,lt,Ut,_.colorSpace,_.isVideoTexture);Ot(W,_);let ut,kt=_.mipmaps,L=_.isVideoTexture!==!0,it=_t.__version===void 0||K===!0,ft=k.dataReady,St=E(_,nt);if(_.isDepthTexture)Et=y(_.format===Hs,_.type),it&&(L?e.texStorage2D(i.TEXTURE_2D,1,Et,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Et,nt.width,nt.height,0,lt,Ut,null));else if(_.isDataTexture)if(kt.length>0){L&&it&&e.texStorage2D(i.TEXTURE_2D,St,Et,kt[0].width,kt[0].height);for(let rt=0,j=kt.length;rt<j;rt++)ut=kt[rt],L?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ut.width,ut.height,lt,Ut,ut.data):e.texImage2D(i.TEXTURE_2D,rt,Et,ut.width,ut.height,0,lt,Ut,ut.data);_.generateMipmaps=!1}else L?(it&&e.texStorage2D(i.TEXTURE_2D,St,Et,nt.width,nt.height),ft&&$t(_,nt,lt,Ut)):e.texImage2D(i.TEXTURE_2D,0,Et,nt.width,nt.height,0,lt,Ut,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Et,kt[0].width,kt[0].height,nt.depth);for(let rt=0,j=kt.length;rt<j;rt++)if(ut=kt[rt],_.format!==wn)if(lt!==null)if(L){if(ft)if(_.layerUpdates.size>0){let Tt=hc(ut.width,ut.height,_.format,_.type);for(let Vt of _.layerUpdates){let ae=ut.data.subarray(Vt*Tt/ut.data.BYTES_PER_ELEMENT,(Vt+1)*Tt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Vt,ut.width,ut.height,1,lt,ae)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,nt.depth,lt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Et,ut.width,ut.height,nt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,nt.depth,lt,Ut,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Et,ut.width,ut.height,nt.depth,0,lt,Ut,ut.data)}else{L&&it&&e.texStorage2D(i.TEXTURE_2D,St,Et,kt[0].width,kt[0].height);for(let rt=0,j=kt.length;rt<j;rt++)ut=kt[rt],_.format!==wn?lt!==null?L?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,ut.width,ut.height,lt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ut.width,ut.height,lt,Ut,ut.data):e.texImage2D(i.TEXTURE_2D,rt,Et,ut.width,ut.height,0,lt,Ut,ut.data)}else if(_.isDataArrayTexture)if(L){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Et,nt.width,nt.height,nt.depth),ft)if(_.layerUpdates.size>0){let rt=hc(nt.width,nt.height,_.format,_.type);for(let j of _.layerUpdates){let Tt=nt.data.subarray(j*rt/nt.data.BYTES_PER_ELEMENT,(j+1)*rt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,lt,Ut,Tt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,lt,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,nt.width,nt.height,nt.depth,0,lt,Ut,nt.data);else if(_.isData3DTexture)L?(it&&e.texStorage3D(i.TEXTURE_3D,St,Et,nt.width,nt.height,nt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,lt,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Et,nt.width,nt.height,nt.depth,0,lt,Ut,nt.data);else if(_.isFramebufferTexture){if(it)if(L)e.texStorage2D(i.TEXTURE_2D,St,Et,nt.width,nt.height);else{let rt=nt.width,j=nt.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Et,rt,j,0,lt,Ut,null),rt>>=1,j>>=1}}else if(kt.length>0){if(L&&it){let rt=ee(kt[0]);e.texStorage2D(i.TEXTURE_2D,St,Et,rt.width,rt.height)}for(let rt=0,j=kt.length;rt<j;rt++)ut=kt[rt],L?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,lt,Ut,ut):e.texImage2D(i.TEXTURE_2D,rt,Et,lt,Ut,ut);_.generateMipmaps=!1}else if(L){if(it){let rt=ee(nt);e.texStorage2D(i.TEXTURE_2D,St,Et,rt.width,rt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,Et,lt,Ut,nt);m(_)&&p(W),_t.__version=k.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function tt(T,_,z){if(_.image.length!==6)return;let W=ie(T,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let k=n.get(K);if(K.version!==k.__version||W===!0){e.activeTexture(i.TEXTURE0+z);let _t=ne.getPrimaries(ne.workingColorSpace),at=_.colorSpace===hi?null:ne.getPrimaries(_.colorSpace),bt=_.colorSpace===hi||_t===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Mt=_.isCompressedTexture||_.image[0].isCompressedTexture,nt=_.image[0]&&_.image[0].isDataTexture,lt=[];for(let j=0;j<6;j++)!Mt&&!nt?lt[j]=x(_.image[j],!0,s.maxCubemapSize):lt[j]=nt?_.image[j].image:_.image[j],lt[j]=Jt(_,lt[j]);let Ut=lt[0],Et=r.convert(_.format,_.colorSpace),ut=r.convert(_.type),kt=v(_.internalFormat,Et,ut,_.colorSpace),L=_.isVideoTexture!==!0,it=k.__version===void 0||W===!0,ft=K.dataReady,St=E(_,Ut);Ot(i.TEXTURE_CUBE_MAP,_);let rt;if(Mt){L&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,kt,Ut.width,Ut.height);for(let j=0;j<6;j++){rt=lt[j].mipmaps;for(let Tt=0;Tt<rt.length;Tt++){let Vt=rt[Tt];_.format!==wn?Et!==null?L?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Vt.width,Vt.height,Et,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,kt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Vt.width,Vt.height,Et,ut,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,kt,Vt.width,Vt.height,0,Et,ut,Vt.data)}}}else{if(rt=_.mipmaps,L&&it){rt.length>0&&St++;let j=ee(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,kt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){L?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,lt[j].width,lt[j].height,Et,ut,lt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,lt[j].width,lt[j].height,0,Et,ut,lt[j].data);for(let Tt=0;Tt<rt.length;Tt++){let ae=rt[Tt].image[j].image;L?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,ae.width,ae.height,Et,ut,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,kt,ae.width,ae.height,0,Et,ut,ae.data)}}else{L?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ut,lt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,kt,Et,ut,lt[j]);for(let Tt=0;Tt<rt.length;Tt++){let Vt=rt[Tt];L?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,Et,ut,Vt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,kt,Et,ut,Vt.image[j])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),k.__version=K.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function gt(T,_,z,W,K,k){let _t=r.convert(z.format,z.colorSpace),at=r.convert(z.type),bt=v(z.internalFormat,_t,at,z.colorSpace),Mt=n.get(_),nt=n.get(z);if(nt.__renderTarget=_,!Mt.__hasExternalTextures){let lt=Math.max(1,_.width>>k),Ut=Math.max(1,_.height>>k);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,k,bt,lt,Ut,_.depth,0,_t,at,null):e.texImage2D(K,k,bt,lt,Ut,0,_t,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ct(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,K,nt.__webglTexture,0,Gt(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,K,nt.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(T,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let W=_.depthTexture,K=W&&W.isDepthTexture?W.type:null,k=y(_.stencilBuffer,K),_t=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=Gt(_);ct(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,k,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,k,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,k,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,T)}else{let W=_.textures;for(let K=0;K<W.length;K++){let k=W[K],_t=r.convert(k.format,k.colorSpace),at=r.convert(k.type),bt=v(k.internalFormat,_t,at,k.colorSpace),Mt=Gt(_);z&&ct(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,bt,_.width,_.height):ct(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,bt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,bt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let K=W.__webglTexture,k=Gt(_);if(_.depthTexture.format===Us)ct(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===Hs)ct(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function $(T){let _=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=W}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let W=T.texture.mipmaps;W&&W.length>0?Y(_.__webglFramebuffer[0],T):Y(_.__webglFramebuffer,T)}else if(z){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),Lt(_.__webglDepthbuffer[W],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,k)}}else{let W=T.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Lt(_.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,k)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(T,_,z){let W=n.get(T);_!==void 0&&gt(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&$(T)}function A(T){let _=T.texture,z=n.get(T),W=n.get(_);T.addEventListener("dispose",R);let K=T.textures,k=T.isWebGLCubeRenderTarget===!0,_t=K.length>1;if(_t||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,o.memory.textures++),k){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let bt=0;bt<_.mipmaps.length;bt++)z.__webglFramebuffer[at][bt]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<_.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(_t)for(let at=0,bt=K.length;at<bt;at++){let Mt=n.get(K[at]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&ct(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<K.length;at++){let bt=K[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let Mt=r.convert(bt.format,bt.colorSpace),nt=r.convert(bt.type),lt=v(bt.internalFormat,Mt,nt,bt.colorSpace,T.isXRRenderTarget===!0),Ut=Gt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,_);for(let at=0;at<6;at++)if(_.mipmaps&&_.mipmaps.length>0)for(let bt=0;bt<_.mipmaps.length;bt++)gt(z.__webglFramebuffer[at][bt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt);else gt(z.__webglFramebuffer[at],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,bt=K.length;at<bt;at++){let Mt=K[at],nt=n.get(Mt),lt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,nt.__webglTexture),Ot(lt,Mt),gt(z.__webglFramebuffer,T,Mt,i.COLOR_ATTACHMENT0+at,lt,0),m(Mt)&&p(lt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,W.__webglTexture),Ot(at,_),_.mipmaps&&_.mipmaps.length>0)for(let bt=0;bt<_.mipmaps.length;bt++)gt(z.__webglFramebuffer[bt],T,_,i.COLOR_ATTACHMENT0,at,bt);else gt(z.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,at,0);m(_)&&p(at),e.unbindTexture()}T.depthBuffer&&$(T)}function Ht(T){let _=T.textures;for(let z=0,W=_.length;z<W;z++){let K=_[z];if(m(K)){let k=w(T),_t=n.get(K).__webglTexture;e.bindTexture(k,_t),p(k),e.unbindTexture()}}}let yt=[],Ct=[];function pt(T){if(T.samples>0){if(ct(T)===!1){let _=T.textures,z=T.width,W=T.height,K=i.COLOR_BUFFER_BIT,k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(T),at=_.length>1;if(at)for(let Mt=0;Mt<_.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let bt=T.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Mt=0;Mt<_.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);let nt=n.get(_[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,z,W,0,0,z,W,K,i.NEAREST),l===!0&&(yt.length=0,Ct.length=0,yt.push(i.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(yt.push(k),Ct.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Mt=0;Mt<_.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);let nt=n.get(_[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Gt(T){return Math.min(s.maxSamples,T.samples)}function ct(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ft(T){let _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Jt(T,_){let z=T.colorSpace,W=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Ji&&z!==hi&&(ne.getTransfer(z)===le?(W!==wn||K!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=O,this.rebindTextures=dt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ct}function Vg(i,t){function e(n,s=hi){let r,o=ne.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===jl)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===na)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ks)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===wn)return i.RGBA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===oa)return i.RED_INTEGER;if(n===ic)return i.RG;if(n===aa)return i.RG_INTEGER;if(n===la)return i.RGBA_INTEGER;if(n===wr||n===Tr||n===Er||n===Ar)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ha||n===fa||n===ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===pa)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===xa||n===_a||n===va||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===Pa||n===La)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Da||n===Ua||n===Na||n===Fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:Hg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new bc,p={},w=e.getContextAttributes(),v=null,y=null,E=[],I=[],R=new re,N=null,b=new We;b.viewport=new ge;let M=new We;M.viewport=new ge;let C=[b,M],D=new Xo,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=E[J];return tt===void 0&&(tt=new Bs,E[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=E[J];return tt===void 0&&(tt=new Bs,E[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=E[J];return tt===void 0&&(tt=new Bs,E[J]=tt),tt.getHandSpace()};function Z(J){let tt=I.indexOf(J.inputSource);if(tt===-1)return;let gt=E[tt];gt!==void 0&&(gt.update(J.inputSource,J.frame,c||o),gt.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<E.length;J++){let tt=I[J];tt!==null&&(I[J]=null,E[J].disconnect(tt))}U=null,H=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(v),u=null,d=null,f=null,s=null,y=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Lt=null,Y=null;w.depth&&(Y=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=w.stencil?Hs:Us,Lt=w.stencil?Vs:Ci);let $={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer($),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Sn(d.textureWidth,d.textureHeight,{format:wn,type:Vn,depthTexture:new vr(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let gt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Sn(u.framebufferWidth,u.framebufferHeight,{format:wn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let tt=0;tt<J.removed.length;tt++){let gt=J.removed[tt],Lt=I.indexOf(gt);Lt>=0&&(I[Lt]=null,E[Lt].disconnect(gt))}for(let tt=0;tt<J.added.length;tt++){let gt=J.added[tt],Lt=I.indexOf(gt);if(Lt===-1){for(let $=0;$<E.length;$++)if($>=I.length){I.push(gt),Lt=$;break}else if(I[$]===null){I[$]=gt,Lt=$;break}if(Lt===-1)break}let Y=E[Lt];Y&&Y.connect(gt)}}let O=new V,et=new V;function ht(J,tt,gt){O.setFromMatrixPosition(tt.matrixWorld),et.setFromMatrixPosition(gt.matrixWorld);let Lt=O.distanceTo(et),Y=tt.projectionMatrix.elements,$=gt.projectionMatrix.elements,dt=Y[14]/(Y[10]-1),A=Y[14]/(Y[10]+1),Ht=(Y[9]+1)/Y[5],yt=(Y[9]-1)/Y[5],Ct=(Y[8]-1)/Y[0],pt=($[8]+1)/$[0],Gt=dt*Ct,ct=dt*pt,Ft=Lt/(-Ct+pt),Jt=Ft*-Ct;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Jt),J.translateZ(Ft),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Y[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let ee=dt+Ft,T=A+Ft,_=Gt-Jt,z=ct+(Lt-Jt),W=Ht*A/T*ee,K=yt*A/T*ee;J.projectionMatrix.makePerspective(_,z,W,K,ee,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function st(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,gt=J.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),D.near=M.near=b.near=tt,D.far=M.far=b.far=gt,(U!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,H=D.far),D.layers.mask=J.layers.mask|6,b.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let Lt=J.parent,Y=D.cameras;st(D,Lt);for(let $=0;$<Y.length;$++)st(Y[$],Lt);Y.length===2?ht(D,b,M):D.projectionMatrix.copy(b.projectionMatrix),Ot(J,D,Lt)};function Ot(J,tt,gt){gt===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(gt.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=To*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let ie=null;function Qt(J,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let gt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Lt=!1;gt.length!==D.cameras.length&&(D.cameras.length=0,Lt=!0);for(let A=0;A<gt.length;A++){let Ht=gt[A],yt=null;if(u!==null)yt=u.getViewport(Ht);else{let pt=f.getViewSubImage(d,Ht);yt=pt.viewport,A===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let Ct=C[A];Ct===void 0&&(Ct=new We,Ct.layers.enable(A),Ct.viewport=new ge,C[A]=Ct),Ct.matrix.fromArray(Ht.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(Ht.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(yt.x,yt.y,yt.width,yt.height),A===0&&(D.matrix.copy(Ct.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Lt===!0&&D.cameras.push(Ct)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let A=f.getDepthInformation(gt[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(Y&&Y.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let A=0;A<gt.length;A++){let Ht=gt[A].camera;if(Ht){let yt=p[Ht];yt||(yt=new yr,p[Ht]=yt);let Ct=f.getCameraImage(Ht);yt.sourceTexture=Ct}}}}for(let gt=0;gt<E.length;gt++){let Lt=I[gt],Y=E[gt];Lt!==null&&Y!==void 0&&Y.update(Lt,tt,c||o)}ie&&ie(J,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let $t=new Hf;$t.setAnimationLoop(Qt),this.setAnimationLoop=function(J){ie=J},this.dispose=function(){}}},ss=new Bn,Wg=new de;function Xg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ac(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),v=w.envMap,y=w.envMapRotation;v&&(m.envMap.value=v,ss.copy(y),ss.x*=-1,ss.y*=-1,ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(ss)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let y=v.program;n.uniformBlockBinding(w,y)}function c(w,v){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(w,E);let I=t.render.frame;r[w.id]!==I&&(d(w),r[w.id]=I)}function h(w){let v=f();w.__bindingPointIndex=v;let y=i.createBuffer(),E=w.__size,I=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=s[w.id],y=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let I=0,R=y.length;I<R;I++){let N=Array.isArray(y[I])?y[I]:[y[I]];for(let b=0,M=N.length;b<M;b++){let C=N[b];if(u(C,I,b,E)===!0){let D=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],H=0;for(let Z=0;Z<U.length;Z++){let q=U[Z],Q=x(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,D+H,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,v,y,E){let I=w.value,R=v+"_"+y;if(E[R]===void 0)return typeof I=="number"||typeof I=="boolean"?E[R]=I:E[R]=I.clone(),!0;{let N=E[R];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return E[R]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function g(w){let v=w.uniforms,y=0,E=16;for(let R=0,N=v.length;R<N;R++){let b=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,C=b.length;M<C;M++){let D=b[M],U=Array.isArray(D.value)?D.value:[D.value];for(let H=0,Z=U.length;H<Z;H++){let q=U[H],Q=x(q),O=y%E,et=O%Q.boundary,ht=O+et;y+=et,ht!==0&&E-ht<Q.storage&&(y+=E-ht),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Q.storage}}}let I=y%E;return I>0&&(y+=E-I),w.__size=y,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Va=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=un;let I=0,R=0,N=null,b=-1,M=null,C=new ge,D=new ge,U=null,H=new oe(0),Z=0,q=e.width,Q=e.height,O=1,et=null,ht=null,st=new ge(0,0,q,Q),Ot=new ge(0,0,q,Q),ie=!1,Qt=new _r,$t=!1,J=!1,tt=new de,gt=new V,Lt=new ge,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function dt(){return N===null?O:1}let A=n;function Ht(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",rt,!1),A===null){let F="webgl2";if(A=Ht(F,S),A===null)throw Ht(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let yt,Ct,pt,Gt,ct,Ft,Jt,ee,T,_,z,W,K,k,_t,at,bt,Mt,nt,lt,Ut,Et,ut,kt;function L(){yt=new h0(A),yt.init(),Et=new Vg(A,yt),Ct=new i0(A,yt,t,Et),pt=new zg(A,yt),Ct.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),Gt=new d0(A),ct=new Eg,Ft=new kg(A,yt,pt,ct,Ct,Et,Gt),Jt=new r0(y),ee=new c0(y),T=new vd(A),ut=new e0(A,T),_=new f0(A,T,Gt,ut),z=new m0(A,_,T,Gt),nt=new p0(A,Ct,Ft),at=new s0(ct),W=new Tg(y,Jt,ee,yt,Ct,ut,at),K=new Xg(y,ct),k=new Cg,_t=new Ug(yt),Mt=new t0(y,Jt,ee,pt,z,u,l),bt=new Og(y,z,Ct),kt=new qg(A,Gt,Ct,pt),lt=new n0(A,yt,Gt),Ut=new u0(A,yt,Gt),Gt.programs=W.programs,y.capabilities=Ct,y.extensions=yt,y.properties=ct,y.renderLists=k,y.shadowMap=bt,y.state=pt,y.info=Gt}L();let it=new wc(y,A);this.xr=it,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let S=yt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=yt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(q,Q,!1))},this.getSize=function(S){return S.set(q,Q)},this.setSize=function(S,F,G=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,Q=F,e.width=Math.floor(S*O),e.height=Math.floor(F*O),G===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(q*O,Q*O).floor()},this.setDrawingBufferSize=function(S,F,G){q=S,Q=F,O=G,e.width=Math.floor(S*G),e.height=Math.floor(F*G),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(st)},this.setViewport=function(S,F,G,X){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,F,G,X),pt.viewport(C.copy(st).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(Ot)},this.setScissor=function(S,F,G,X){S.isVector4?Ot.set(S.x,S.y,S.z,S.w):Ot.set(S,F,G,X),pt.scissor(D.copy(Ot).multiplyScalar(O).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(S){pt.setScissorTest(ie=S)},this.setOpaqueSort=function(S){et=S},this.setTransparentSort=function(S){ht=S},this.getClearColor=function(S){return S.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,G=!0){let X=0;if(S){let B=!1;if(N!==null){let ot=N.texture.format;B=ot===la||ot===aa||ot===oa}if(B){let ot=N.texture.type,xt=ot===Vn||ot===Ci||ot===zs||ot===Vs||ot===ia||ot===sa,It=Mt.getClearColor(),wt=Mt.getClearAlpha(),Bt=It.r,zt=It.g,Dt=It.b;xt?(g[0]=Bt,g[1]=zt,g[2]=Dt,g[3]=wt,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Bt,x[1]=zt,x[2]=Dt,x[3]=wt,A.clearBufferiv(A.COLOR,0,x))}else X|=A.COLOR_BUFFER_BIT}F&&(X|=A.DEPTH_BUFFER_BIT),G&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Mt.dispose(),k.dispose(),_t.dispose(),ct.dispose(),Jt.dispose(),ee.dispose(),z.dispose(),ut.dispose(),kt.dispose(),W.dispose(),it.dispose(),it.removeEventListener("sessionstart",Un),it.removeEventListener("sessionend",Nc),Ni.stop()};function ft(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=Gt.autoReset,F=bt.enabled,G=bt.autoUpdate,X=bt.needsUpdate,B=bt.type;L(),Gt.autoReset=S,bt.enabled=F,bt.autoUpdate=G,bt.needsUpdate=X,bt.type=B}function rt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){let F=S.target;F.removeEventListener("dispose",j),Tt(F)}function Tt(S){Vt(S),ct.remove(S)}function Vt(S){let F=ct.get(S).programs;F!==void 0&&(F.forEach(function(G){W.releaseProgram(G)}),S.isShaderMaterial&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,G,X,B,ot){F===null&&(F=Y);let xt=B.isMesh&&B.matrixWorld.determinant()<0,It=bu(S,F,G,X,B);pt.setMaterial(X,xt);let wt=G.index,Bt=1;if(X.wireframe===!0){if(wt=_.getWireframeAttribute(G),wt===void 0)return;Bt=2}let zt=G.drawRange,Dt=G.attributes.position,Kt=zt.start*Bt,ce=(zt.start+zt.count)*Bt;ot!==null&&(Kt=Math.max(Kt,ot.start*Bt),ce=Math.min(ce,(ot.start+ot.count)*Bt)),wt!==null?(Kt=Math.max(Kt,0),ce=Math.min(ce,wt.count)):Dt!=null&&(Kt=Math.max(Kt,0),ce=Math.min(ce,Dt.count));let Ae=ce-Kt;if(Ae<0||Ae===1/0)return;ut.setup(B,X,It,G,wt);let xe,he=lt;if(wt!==null&&(xe=T.get(wt),he=Ut,he.setIndex(xe)),B.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*dt()),he.setMode(A.LINES)):he.setMode(A.TRIANGLES);else if(B.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),pt.setLineWidth(Nt*dt()),B.isLineSegments?he.setMode(A.LINES):B.isLineLoop?he.setMode(A.LINE_LOOP):he.setMode(A.LINE_STRIP)}else B.isPoints?he.setMode(A.POINTS):B.isSprite&&he.setMode(A.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))he.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Nt=B._multiDrawStarts,Me=B._multiDrawCounts,se=B._multiDrawCount,an=wt?T.get(wt).bytesPerElement:1,ds=ct.get(X).currentProgram.getUniforms();for(let ln=0;ln<se;ln++)ds.setValue(A,"_gl_DrawID",ln),he.render(Nt[ln]/an,Me[ln])}else if(B.isInstancedMesh)he.renderInstances(Kt,Ae,B.count);else if(G.isInstancedBufferGeometry){let Nt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Me=Math.min(G.instanceCount,Nt);he.renderInstances(Kt,Ae,Me)}else he.render(Kt,Ae)};function ae(S,F,G){S.transparent===!0&&S.side===rn&&S.forceSinglePass===!1?(S.side=je,S.needsUpdate=!0,Zr(S,F,G),S.side=si,S.needsUpdate=!0,Zr(S,F,G),S.side=rn):Zr(S,F,G)}this.compile=function(S,F,G=null){G===null&&(G=S),p=_t.get(G),p.init(F),v.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==G&&S.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let xt=0;xt<ot.length;xt++){let It=ot[xt];ae(It,G,B),X.add(It)}else ae(ot,G,B),X.add(ot)}),p=v.pop(),X},this.compileAsync=function(S,F,G=null){let X=this.compile(S,F,G);return new Promise(B=>{function ot(){if(X.forEach(function(xt){ct.get(xt).currentProgram.isReady()&&X.delete(xt)}),X.size===0){B(S);return}setTimeout(ot,10)}yt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let te=null;function Yn(S){te&&te(S)}function Un(){Ni.stop()}function Nc(){Ni.start()}let Ni=new Hf;Ni.setAnimationLoop(Yn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(S){te=S,it.setAnimationLoop(S),S===null?Ni.stop():Ni.start()},it.addEventListener("sessionstart",Un),it.addEventListener("sessionend",Nc),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,F,N),p=_t.get(S,v.length),p.init(F),v.push(p),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Qt.setFromProjectionMatrix(tt,Pn,F.reversedDepth),J=this.localClippingEnabled,$t=at.init(this.clippingPlanes,J),m=k.get(S,w.length),m.init(),w.push(m),it.enabled===!0&&it.isPresenting===!0){let ot=y.xr.getDepthSensingMesh();ot!==null&&ol(ot,F,-1/0,y.sortObjects)}ol(S,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(et,ht),$=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,$&&Mt.addToRenderList(m,S),this.info.render.frame++,$t===!0&&at.beginShadows();let G=p.state.shadowsArray;bt.render(G,S,F),$t===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ot=F.cameras;if(B.length>0)for(let xt=0,It=ot.length;xt<It;xt++){let wt=ot[xt];Oc(X,B,S,wt)}$&&Mt.render(S);for(let xt=0,It=ot.length;xt<It;xt++){let wt=ot[xt];Fc(m,S,wt,wt.viewport)}}else B.length>0&&Oc(X,B,S,F),$&&Mt.render(S),Fc(m,S,F);N!==null&&R===0&&(Ft.updateMultisampleRenderTarget(N),Ft.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(y,S,F),ut.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],$t===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ol(S,F,G,X){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Qt.intersectsSprite(S)){X&&Lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(tt);let xt=z.update(S),It=S.material;It.visible&&m.push(S,xt,It,G,Lt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Qt.intersectsObject(S))){let xt=z.update(S),It=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Lt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Lt.copy(xt.boundingSphere.center)),Lt.applyMatrix4(S.matrixWorld).applyMatrix4(tt)),Array.isArray(It)){let wt=xt.groups;for(let Bt=0,zt=wt.length;Bt<zt;Bt++){let Dt=wt[Bt],Kt=It[Dt.materialIndex];Kt&&Kt.visible&&m.push(S,xt,Kt,G,Lt.z,Dt)}}else It.visible&&m.push(S,xt,It,G,Lt.z,null)}}let ot=S.children;for(let xt=0,It=ot.length;xt<It;xt++)ol(ot[xt],F,G,X)}function Fc(S,F,G,X){let B=S.opaque,ot=S.transmissive,xt=S.transparent;p.setupLightsView(G),$t===!0&&at.setGlobalState(y.clippingPlanes,G),X&&pt.viewport(C.copy(X)),B.length>0&&Yr(B,F,G),ot.length>0&&Yr(ot,F,G),xt.length>0&&Yr(xt,F,G),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Oc(S,F,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Sn(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?ks:Vn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ot=p.state.transmissionRenderTarget[X.id],xt=X.viewport||C;ot.setSize(xt.z*y.transmissionResolutionScale,xt.w*y.transmissionResolutionScale);let It=y.getRenderTarget(),wt=y.getActiveCubeFace(),Bt=y.getActiveMipmapLevel();y.setRenderTarget(ot),y.getClearColor(H),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),$&&Mt.render(G);let zt=y.toneMapping;y.toneMapping=ci;let Dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),$t===!0&&at.setGlobalState(y.clippingPlanes,X),Yr(S,G,X),Ft.updateMultisampleRenderTarget(ot),Ft.updateRenderTargetMipmap(ot),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ce=0,Ae=F.length;ce<Ae;ce++){let xe=F[ce],he=xe.object,Nt=xe.geometry,Me=xe.material,se=xe.group;if(Me.side===rn&&he.layers.test(X.layers)){let an=Me.side;Me.side=je,Me.needsUpdate=!0,Bc(he,G,X,Nt,Me,se),Me.side=an,Me.needsUpdate=!0,Kt=!0}}Kt===!0&&(Ft.updateMultisampleRenderTarget(ot),Ft.updateRenderTargetMipmap(ot))}y.setRenderTarget(It,wt,Bt),y.setClearColor(H,Z),Dt!==void 0&&(X.viewport=Dt),y.toneMapping=zt}function Yr(S,F,G){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ot=S.length;B<ot;B++){let xt=S[B],It=xt.object,wt=xt.geometry,Bt=xt.group,zt=xt.material;zt.allowOverride===!0&&X!==null&&(zt=X),It.layers.test(G.layers)&&Bc(It,F,G,wt,zt,Bt)}}function Bc(S,F,G,X,B,ot){S.onBeforeRender(y,F,G,X,B,ot),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(y,F,G,X,S,ot),B.transparent===!0&&B.side===rn&&B.forceSinglePass===!1?(B.side=je,B.needsUpdate=!0,y.renderBufferDirect(G,F,X,B,S,ot),B.side=si,B.needsUpdate=!0,y.renderBufferDirect(G,F,X,B,S,ot),B.side=rn):y.renderBufferDirect(G,F,X,B,S,ot),S.onAfterRender(y,F,G,X,B,ot)}function Zr(S,F,G){F.isScene!==!0&&(F=Y);let X=ct.get(S),B=p.state.lights,ot=p.state.shadowsArray,xt=B.state.version,It=W.getParameters(S,B.state,ot,F,G),wt=W.getProgramCacheKey(It),Bt=X.programs;X.environment=S.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(S.isMeshStandardMaterial?ee:Jt).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",j),Bt=new Map,X.programs=Bt);let zt=Bt.get(wt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===xt)return kc(S,It),zt}else It.uniforms=W.getUniforms(S),S.onBeforeCompile(It,y),zt=W.acquireProgram(It,wt),Bt.set(wt,zt),X.uniforms=It.uniforms;let Dt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Dt.clippingPlanes=at.uniform),kc(S,It),X.needsLights=Tu(S),X.lightsStateVersion=xt,X.needsLights&&(Dt.ambientLightColor.value=B.state.ambient,Dt.lightProbe.value=B.state.probe,Dt.directionalLights.value=B.state.directional,Dt.directionalLightShadows.value=B.state.directionalShadow,Dt.spotLights.value=B.state.spot,Dt.spotLightShadows.value=B.state.spotShadow,Dt.rectAreaLights.value=B.state.rectArea,Dt.ltc_1.value=B.state.rectAreaLTC1,Dt.ltc_2.value=B.state.rectAreaLTC2,Dt.pointLights.value=B.state.point,Dt.pointLightShadows.value=B.state.pointShadow,Dt.hemisphereLights.value=B.state.hemi,Dt.directionalShadowMap.value=B.state.directionalShadowMap,Dt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Dt.spotShadowMap.value=B.state.spotShadowMap,Dt.spotLightMatrix.value=B.state.spotLightMatrix,Dt.spotLightMap.value=B.state.spotLightMap,Dt.pointShadowMap.value=B.state.pointShadowMap,Dt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function zc(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=qs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function kc(S,F){let G=ct.get(S);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function bu(S,F,G,X,B){F.isScene!==!0&&(F=Y),Ft.resetTextureUnits();let ot=F.fog,xt=X.isMeshStandardMaterial?F.environment:null,It=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ji,wt=(X.isMeshStandardMaterial?ee:Jt).get(X.envMap||xt),Bt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color,Ae=ci;X.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,he=xe!==void 0?xe.length:0,Nt=ct.get(X),Me=p.state.lights;if($t===!0&&(J===!0||S!==M)){let Je=S===M&&X.id===b;at.setState(X,S,Je)}let se=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Me.state.version||Nt.outputColorSpace!==It||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==wt||X.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==at.numPlanes||Nt.numIntersection!==at.numIntersection)||Nt.vertexAlphas!==Bt||Nt.vertexTangents!==zt||Nt.morphTargets!==Dt||Nt.morphNormals!==Kt||Nt.morphColors!==ce||Nt.toneMapping!==Ae||Nt.morphTargetsCount!==he)&&(se=!0):(se=!0,Nt.__version=X.version);let an=Nt.currentProgram;se===!0&&(an=Zr(X,F,B));let ds=!1,ln=!1,js=!1,Se=an.getUniforms(),xn=Nt.uniforms;if(pt.useProgram(an.program)&&(ds=!0,ln=!0,js=!0),X.id!==b&&(b=X.id,ln=!0),ds||M!==S){pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(A,"projectionMatrix",S.projectionMatrix),Se.setValue(A,"viewMatrix",S.matrixWorldInverse);let tn=Se.map.cameraPosition;tn!==void 0&&tn.setValue(A,gt.setFromMatrixPosition(S.matrixWorld)),Ct.logarithmicDepthBuffer&&Se.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,ln=!0,js=!0)}if(B.isSkinnedMesh){Se.setOptional(A,B,"bindMatrix"),Se.setOptional(A,B,"bindMatrixInverse");let Je=B.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Se.setValue(A,"boneTexture",Je.boneTexture,Ft))}B.isBatchedMesh&&(Se.setOptional(A,B,"batchingTexture"),Se.setValue(A,"batchingTexture",B._matricesTexture,Ft),Se.setOptional(A,B,"batchingIdTexture"),Se.setValue(A,"batchingIdTexture",B._indirectTexture,Ft),Se.setOptional(A,B,"batchingColorTexture"),B._colorsTexture!==null&&Se.setValue(A,"batchingColorTexture",B._colorsTexture,Ft));let _n=G.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&nt.update(B,G,an),(ln||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,Se.setValue(A,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(xn.envMap.value=wt,xn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(xn.envMapIntensity.value=F.environmentIntensity),ln&&(Se.setValue(A,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&wu(xn,js),ot&&X.fog===!0&&K.refreshFogUniforms(xn,ot),K.refreshMaterialUniforms(xn,X,O,Q,p.state.transmissionRenderTarget[S.id]),qs.upload(A,zc(Nt),xn,Ft)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qs.upload(A,zc(Nt),xn,Ft),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(A,"center",B.center),Se.setValue(A,"modelViewMatrix",B.modelViewMatrix),Se.setValue(A,"normalMatrix",B.normalMatrix),Se.setValue(A,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Je=X.uniformsGroups;for(let tn=0,al=Je.length;tn<al;tn++){let Fi=Je[tn];kt.update(Fi,an),kt.bind(Fi,an)}}return an}function wu(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Tu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,F,G){let X=ct.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ct.get(S.texture).__webglTexture=F,ct.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let G=ct.get(S);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let Eu=A.createFramebuffer();this.setRenderTarget=function(S,F=0,G=0){N=S,I=F,R=G;let X=!0,B=null,ot=!1,xt=!1;if(S){let wt=ct.get(S);if(wt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)Ft.setupRenderTarget(S);else if(wt.__hasExternalTextures)Ft.rebindTextures(S,ct.get(S.texture).__webglTexture,ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Dt=S.depthTexture;if(wt.__boundDepthTexture!==Dt){if(Dt!==null&&ct.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(S)}}let Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);let zt=ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?B=zt[F][G]:B=zt[F],ot=!0):S.samples>0&&Ft.useMultisampledRTT(S)===!1?B=ct.get(S).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[G]:B=zt,C.copy(S.viewport),D.copy(S.scissor),U=S.scissorTest}else C.copy(st).multiplyScalar(O).floor(),D.copy(Ot).multiplyScalar(O).floor(),U=ie;if(G!==0&&(B=Eu),pt.bindFramebuffer(A.FRAMEBUFFER,B)&&X&&pt.drawBuffers(S,B),pt.viewport(C),pt.scissor(D),pt.setScissorTest(U),ot){let wt=ct.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,G)}else if(xt){let wt=F;for(let Bt=0;Bt<S.textures.length;Bt++){let zt=ct.get(S.textures[Bt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Bt,zt.__webglTexture,G,wt)}}else if(S!==null&&G!==0){let wt=ct.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,wt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(S,F,G,X,B,ot,xt,It=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){pt.bindFramebuffer(A.FRAMEBUFFER,wt);try{let Bt=S.textures[It],zt=Bt.format,Dt=Bt.type;if(!Ct.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-X&&G>=0&&G<=S.height-B&&(S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+It),A.readPixels(F,G,X,B,Et.convert(zt),Et.convert(Dt),ot))}finally{let Bt=N!==null?ct.get(N).__webglFramebuffer:null;pt.bindFramebuffer(A.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(S,F,G,X,B,ot,xt,It=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt)if(F>=0&&F<=S.width-X&&G>=0&&G<=S.height-B){pt.bindFramebuffer(A.FRAMEBUFFER,wt);let Bt=S.textures[It],zt=Bt.format,Dt=Bt.type;if(!Ct.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Kt),A.bufferData(A.PIXEL_PACK_BUFFER,ot.byteLength,A.STREAM_READ),S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+It),A.readPixels(F,G,X,B,Et.convert(zt),Et.convert(Dt),0);let ce=N!==null?ct.get(N).__webglFramebuffer:null;pt.bindFramebuffer(A.FRAMEBUFFER,ce);let Ae=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await mf(A,Ae,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Kt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ot),A.deleteBuffer(Kt),A.deleteSync(Ae),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,G=0){let X=Math.pow(2,-G),B=Math.floor(S.image.width*X),ot=Math.floor(S.image.height*X),xt=F!==null?F.x:0,It=F!==null?F.y:0;Ft.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,G,0,0,xt,It,B,ot),pt.unbindTexture()};let Au=A.createFramebuffer(),Cu=A.createFramebuffer();this.copyTextureToTexture=function(S,F,G=null,X=null,B=0,ot=null){ot===null&&(B!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=B,B=0):ot=0);let xt,It,wt,Bt,zt,Dt,Kt,ce,Ae,xe=S.isCompressedTexture?S.mipmaps[ot]:S.image;if(G!==null)xt=G.max.x-G.min.x,It=G.max.y-G.min.y,wt=G.isBox3?G.max.z-G.min.z:1,Bt=G.min.x,zt=G.min.y,Dt=G.isBox3?G.min.z:0;else{let _n=Math.pow(2,-B);xt=Math.floor(xe.width*_n),It=Math.floor(xe.height*_n),S.isDataArrayTexture?wt=xe.depth:S.isData3DTexture?wt=Math.floor(xe.depth*_n):wt=1,Bt=0,zt=0,Dt=0}X!==null?(Kt=X.x,ce=X.y,Ae=X.z):(Kt=0,ce=0,Ae=0);let he=Et.convert(F.format),Nt=Et.convert(F.type),Me;F.isData3DTexture?(Ft.setTexture3D(F,0),Me=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ft.setTexture2DArray(F,0),Me=A.TEXTURE_2D_ARRAY):(Ft.setTexture2D(F,0),Me=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let se=A.getParameter(A.UNPACK_ROW_LENGTH),an=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ds=A.getParameter(A.UNPACK_SKIP_PIXELS),ln=A.getParameter(A.UNPACK_SKIP_ROWS),js=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,xe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,xe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Bt),A.pixelStorei(A.UNPACK_SKIP_ROWS,zt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Dt);let Se=S.isDataArrayTexture||S.isData3DTexture,xn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let _n=ct.get(S),Je=ct.get(F),tn=ct.get(_n.__renderTarget),al=ct.get(Je.__renderTarget);pt.bindFramebuffer(A.READ_FRAMEBUFFER,tn.__webglFramebuffer),pt.bindFramebuffer(A.DRAW_FRAMEBUFFER,al.__webglFramebuffer);for(let Fi=0;Fi<wt;Fi++)Se&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(S).__webglTexture,B,Dt+Fi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ct.get(F).__webglTexture,ot,Ae+Fi)),A.blitFramebuffer(Bt,zt,xt,It,Kt,ce,xt,It,A.DEPTH_BUFFER_BIT,A.NEAREST);pt.bindFramebuffer(A.READ_FRAMEBUFFER,null),pt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||ct.has(S)){let _n=ct.get(S),Je=ct.get(F);pt.bindFramebuffer(A.READ_FRAMEBUFFER,Au),pt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Cu);for(let tn=0;tn<wt;tn++)Se?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_n.__webglTexture,B,Dt+tn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_n.__webglTexture,B),xn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Je.__webglTexture,ot,Ae+tn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Je.__webglTexture,ot),B!==0?A.blitFramebuffer(Bt,zt,xt,It,Kt,ce,xt,It,A.COLOR_BUFFER_BIT,A.NEAREST):xn?A.copyTexSubImage3D(Me,ot,Kt,ce,Ae+tn,Bt,zt,xt,It):A.copyTexSubImage2D(Me,ot,Kt,ce,Bt,zt,xt,It);pt.bindFramebuffer(A.READ_FRAMEBUFFER,null),pt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else xn?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(Me,ot,Kt,ce,Ae,xt,It,wt,he,Nt,xe.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(Me,ot,Kt,ce,Ae,xt,It,wt,he,xe.data):A.texSubImage3D(Me,ot,Kt,ce,Ae,xt,It,wt,he,Nt,xe):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ot,Kt,ce,xt,It,he,Nt,xe.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ot,Kt,ce,xe.width,xe.height,he,xe.data):A.texSubImage2D(A.TEXTURE_2D,ot,Kt,ce,xt,It,he,Nt,xe);A.pixelStorei(A.UNPACK_ROW_LENGTH,se),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,an),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ds),A.pixelStorei(A.UNPACK_SKIP_ROWS,ln),A.pixelStorei(A.UNPACK_SKIP_IMAGES,js),ot===0&&F.generateMipmaps&&A.generateMipmap(Me),pt.unbindTexture()},this.initRenderTarget=function(S){ct.get(S).__webglFramebuffer===void 0&&Ft.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ft.setTextureCube(S,0):S.isData3DTexture?Ft.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ft.setTexture2DArray(S,0):Ft.setTexture2D(S,0),pt.unbindTexture()},this.resetState=function(){I=0,R=0,N=null,pt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Yg={oval:[[0,.02],[.09,.61],[.26,.89],[.5,1],[.74,.89],[.91,.61],[1,.02]],leg:[[0,.01],[.035,.6],[.09,.74],[.47,.89],[.81,1],[.94,.98],[1,.46]],sleeve:[[0,.63],[.05,.8],[.6,.95],[.78,1],[.91,.93],[.98,.56],[1,.02]],coat:[[0,.998],[.035,1],[.22,.976],[.45,.87],[.74,1],[.85,1.04],[.94,.92],[1,.41]],blouse:[[0,1],[.12,1.02],[.42,.76],[.69,.95],[.85,1],[.94,.89],[1,.39]],skirt:[[0,1],[.04,1],[.7,.78],[.89,.73],[1,.63]],boot:[[0,.69],[.12,.97],[.35,1],[.57,.98],[.76,.86,-.12],[.98,.72,-.39],[1,.34,-.38]],head:[[0,.33,.46],[.055,.58,.32],[.19,.78,.15],[.43,.98,.02],[.62,1,0],[.83,.94,-.02],[.97,.73,-.08],[1,.45,-.07]],fringe:[[0,.74,-.21],[.15,.96,-.07],[.43,1,0],[.74,.86,0],[.94,.55,0],[1,.09,0]],case:[[0,.8],[.1,.98],[.2,1],[.85,1],[.97,.91],[1,.67]]};function Zg(i){let t=Yg[i],e=i==="head"?24:i==="case"?8:12,n=new zn,s=[],r=[],o=[];for(let a=0;a<t.length;a++){let[l,c,h=0]=t[a];for(let f=0;f<=e;f++){let d=(f/e-.5)*pe,u=Math.cos(d),g=Math.sin(d),x=v=>i==="case"?Math.sign(v)*Math.pow(Math.abs(v),.32):v,m=x(g)*c,p=x(u)*c+h,w=l;if(i==="head"&&(p+=Math.max(u,0)**28*(a===3?.208:a===2?.06:.015)),i==="fringe"&&(w-=(Math.max(0,-u)*.99+.48*(1-u*u)+.15*Math.pow(Math.sin(3*d+.2),2))*(1-l),p+=u*.07*Math.sin(d*3+.4)*(1-l)),s.push(m,w-.5,p),r.push(.5+d*.278,1-l),a&&f){let v=a*(e+1)+f;o.push(v-e-2,v-e-1,v,v-e-2,v,v-1)}}}return n.setAttribute("position",new dn(s,3)),n.setAttribute("uv",new dn(r,2)),n.setIndex(o),n.computeVertexNormals(),n}function Kf(i,t){let e=new Map,n=new de,s=[0,1,2,3].map(o=>{let a=Bi["face"+o];return new ge(a.x/4096,a.y/Jn,a.w/4096,a.h/Jn)}),r=new qe({side:rn,uniforms:{sheet:{value:t},heads:{value:s}},vertexShader:`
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
 }`});return o=>{for(let[a,l]of e)l.mesh.count=0;for(let[a,l]of o.parts){if(!l.n)continue;let c=e.get(a);if(!c||c.cap<l.n){c&&(i.remove(c.mesh),c.mesh.dispose(),c.mesh.geometry.dispose());let d=2**Math.ceil(Math.log2(Math.max(32,l.n))),u=Zg(a),g=new ai(new Float32Array(d*4),4).setUsage(Gs);u.setAttribute("paint",g);let x=new $i(u,r,d);x.frustumCulled=!1,x.instanceMatrix.setUsage(Gs),i.add(x),c={mesh:x,paint:g,cap:d},e.set(a,c)}let{mesh:h,paint:f}=c;h.count=l.n;for(let d=0;d<l.n;d++){let[u,g,x,m,p,w,v,y,E,I,R,N,b,M]=l[d];n.set(m,v,I,u,p,y,R,g,w,E,N,x,0,0,0,1),h.setMatrixAt(d,n),f.setXYZW(d,(b>>16)/255,(b>>8&255)/255,(b&255)/255,M)}h.instanceMatrix.needsUpdate=f.needsUpdate=!0}}}var Zf=[15721166,12866627,2106679,9464920,12834783,14921308,2254438,6694970,4740472,15779244,15722719,3556160],Jf=[2168090,3154210,4269602,1577755,2431520],Jg=[15051651,14459e3,13470301,14524533];function Ir(i,t){return i.id=t,i.look=(t*7+Math.floor(t/7))%4,i.top=Zf[(t*7+Math.floor(t/5))%Zf.length],i.pants=[3155249,3555932,11770501,2897214,6058634][t%5],i.hair=Jf[t%Jf.length],i.face=Jg[i.look],i}function Pr(i,t,e,n,s){let{x:r,z:o,s:a,phase:l,top:c,pants:h,hair:f,face:d,look:u,id:g}=t,x=t.base||0,m=t.angle??(t.dir>0?0:Math.PI),p=Math.cos(m),w=Math.sin(m),v=u%2===0,y=v&&g%3!==0,E=e<15,I=e<7.5,R=!t.pose,N=t.pose==="photo",b=t.pose==="model",M=R?Math.sin(l):0,C=2/Math.PI*Math.asin(M)*(t.reach??.29),D=(R?.018:.012)*Math.sin(s*1.82+g)+(R?0:.018*Math.sin(g)),U=R?.026*(1-M*M):D*.31,H=1+D*.24,Z=v?.192:.226,q=g%4===1,Q=g%4?15524563:3221297,O=(Y,$,dt)=>[r+a*(p*Y+w*dt),x+$*a,o+a*(p*dt-w*Y)],et=Math.cos(n),ht=Math.sin(n);function st(Y,$,dt,A,Ht,yt,Ct,pt,Gt=-1,ct=null,Ft=0){var Ut;let[Jt,ee,T]=O($,dt,A),_=Math.cos(m+Ft),z=0,W=-Math.sin(m+Ft),K=0,k=yt*a,_t=0;if(ct){let[Et,ut,kt]=O(...ct);K=(Et-Jt)*2,k=(ut-ee)*2,_t=(kt-T)*2;let L=(_*K+W*_t)/Math.max(1e-5,K*K+k*k+_t*_t);_-=K*L,z=-k*L,W-=_t*L;let it=Math.hypot(_,z,W)||1;_/=it,z/=it,W/=it}if(!i.gpuPeople||e>21){let Et=p*et-w*ht,ut=Math.hypot(Ht*Et,Ct*(w*et+p*ht))*a,kt=Gt>=0&&Et>.59,L=et,it=0,ft=ht;if(ct){let ae=K*et+_t*ht,te=Math.hypot(k,ae)||1;L*=k/te,it=-ae/te,ft*=k/te}let St=Y==="blouse"||Y==="coat",j=.43*a*Math.hypot(Ct*Et,Ht*(w*et+p*ht))+(Y==="skirt"?.042:St?.024:Y==="fringe"?.037:0),Tt=ut*(ct?1.06:1),Vt=kt?"portrait"+Gt:Y==="skirt"?"skirtMask":St?"torsoMask":Y==="case"?"white":ct?"sleeveMask":"roundMask";i.q(Jt-ht*j,ee,T+et*j,L*Tt,it*Tt,ft*Tt,-K,-k,-_t,Vt,kt?15457998:pt);return}let at=Math.hypot(K,k,_t)||1,bt=Ht*a*.5,Mt=Ct*a*.5/at,nt=i.parts.get(Y);nt||(nt=[],nt.n=0,i.parts.set(Y,nt));let lt=nt[Ut=nt.n++]??(nt[Ut]=new Float32Array(14));lt[0]=Jt,lt[1]=ee,lt[2]=T,lt[3]=_*bt,lt[4]=z*bt,lt[5]=W*bt,lt[6]=K,lt[7]=k,lt[8]=_t,lt[9]=(z*_t-W*k)*Mt,lt[10]=(W*K-_*_t)*Mt,lt[11]=(_*k-z*K)*Mt,lt[12]=pt,lt[13]=Gt}function Ot(Y,$,dt,A,Ht,yt=A){st(Y,($[0]+dt[0])/2,($[1]+dt[1])/2,($[2]+dt[2])/2,A,0,yt,Ht,-1,dt)}i.floor(r,x+.052,o,1.18*a,1.05*a,"shade",16777215,.93),i.floor(r-.17,x+.048,o+.21,1.54*a,1.89*a,"shade",16777215,.44);let ie=1.387+U,Qt=.909+U,$t=1.477+U;st(v?"blouse":"coat",D,1.148+U,0,Z*2,.622,.302*H,c),st("oval",0,Qt-.008,0,v?.355:.35,.219,.246,y?c:h),y&&st("skirt",0,.73+U,0,.536,.542,.398,g%2?c:h),E&&g%4===0&&st("case",D,1.004+U,0,Z*1.94,.038,.308,5847345),st("oval",D,$t,0,.132,.216,.124,d);let J=R?D*10:Math.sin(s*.96+g)*.086;if(st("head",D,1.609+U,.022,.175,.224,.204,d,u,null,J),st("fringe",D,1.725+U,-.009,.209,.134,.25,f,-1,null,J),st("oval",D,1.637+U,-.058,.203,.246,.184,f),v?(st("oval",D,1.471+U,-.109,.237,.426,.163,f),g%3===0&&st("oval",D,1.742+U,-.114,.132,.145,.146,f)):g%4===3&&(st("fringe",D,1.741+U,0,.236,.106,.26,c),st("oval",D,1.699+U,.128,.207,.022,.153,c)),E){if(g%7===2){for(let Y of[-1,1])st("case",D+Y*.042,1.631+U,.116,.082,.046,.012,2367532);st("case",D,1.641+U,.127,.035,.009,.009,13151350)}st("oval",D,$t-.051,0,.204,.054,.182,g%3?c:15720122);for(let Y of[-1,1])st("oval",D+Y*.092,1.601+U,0,.033,.061,.04,d),v&&st("oval",D+Y*.1,1.561+U,.015,.016,.031,.016,16764552),I&&v&&st("oval",D+Y*.093,1.56+U,-.027,.055,.271,.121,f);if(g%5===2)for(let Y=0;Y<5;Y++)st("oval",D,1.37+U-.088*Y,.125,.014,.014,.012,15191955)}if(q&&(st("case",0,1.195+U,-.192,.332,.428,.194,2697266),st("case",0,1.09+U,-.29,.27,.18,.075,5064265),E))for(let Y of[-1,1])Ot("case",[.153*Y,1.054+U,.116],[.139*Y,1.43+U,.09],.035,3221558,.058);let tt=(s*.151+g*.313)%1,gt=N?_e(Math.min((tt-.09)*5,(.93-tt)*6)):b?.5+.5*Math.sin(s*.7+g):0,Lt;for(let Y of[-1,1]){let $=(R?.092:.119+.027*Math.sin(g*5))*Y,dt=Y*(R?C:t.pose==="ride"||t.pose==="turn"?0:.084*Math.sin(g)),A=R?Math.max(0,Y*Math.cos(l))*.127:0,Ht=[$,.082+A,dt],yt=[$,.48+A*.46+U,y?dt*.25+.018+A*.27:dt*.48+.041+A*.69];if(y||Ot("leg",[$,yt[1]-.056,yt[2]],[.094*Y,Qt+.035,0],v?.163:.177,h,.187),Ot("leg",Ht,[$,yt[1]+.065,yt[2]],y?.113:.148,y?d:h,y?.119:.16),st("boot",$,.071+A,dt+.055,.127,.137,.272,Q),E){st("oval",$,.029+A,dt+.055,.134,.051,.285,14800839);let[Jt,,ee]=O(...Ht);i.floor(Jt,x+.055,ee,.39,.41,"shade",16777215,.7)}let Ct=Z*Y+D,pt=[Ct,ie,0],Gt=[Ct*1.14,1.101+U,-dt*.52-.039],ct=[Ct*1.125,.827+U,-dt*.84+.072];if(N)Gt=[Ct*1.02,1.12+.213*gt,.148+.104*gt],ct=[Y*.055,1.209+.349*gt,.312+.139*gt],Lt=[0,ct[1]+.029,ct[2]+.019];else if(t.pose==="relax"&&Y===1)Gt=[.308,1.139,.022],ct=[.177,.94,.102];else if(b&&Y===1&&(Gt=[.337,1.167+.105*gt,.084],ct=[.306,1.42+.11*gt,.14],E))for(let Jt of[-1,1])Ot("sleeve",[.306+Jt*.015,ct[1]+.026,.14],[.31+Jt*.04,ct[1]+.11,.14],.018,d);let Ft=v?.104:.124;if(Ot("sleeve",Gt,[pt[0],pt[1]+.04,pt[2]],Ft*1.13,c),Ot("leg",ct,[Gt[0],Gt[1]+.036,Gt[2]],Ft*.877,g%3===1?c:d),st("oval",...ct,.079,.115,.086,d),!N&&!b&&!q&&Y===1&&g%3===2){let[Jt,ee,T]=ct;if(st("case",Jt+.052,ee-.284,T,.178,.316,.335,g%2?14195023:15260362),E)for(let _ of[-1,1])Ot("case",[Jt+.05,ee-.136,T+_*.089],ct,.016,5320744)}}if(Lt){let[Y,$,dt]=Lt;if(st("case",Y,$,dt,.097,.175,.024,1973032),st("case",Y,$,dt-.015,.086,.153,.005,7575741),st("case",Y,$-.042,dt-.018,.085,.054,.004,4345205),st("oval",Y,$-.052,dt-.021,.018,.018,.003,16772554),st("oval",Y+.018,$+.056,dt+.011,.033,.032,.016,3753810),tt>.56&&tt<.583){let[A,Ht,yt]=O(Y,$+.05,dt+.039);i.sprite(A,Ht,yt,.7,.7,n,"halo",15923967,.84)}}}var Ue=6144,De=1024,$f=Ue/pe,Ga=i=>Ue/2+i*$f;function Kg(i){let t=Oi(Ue,De),e=ke(127),n=t.createLinearGradient(0,De,0,0);for(let[u,g]of[[0,"#ff9d66"],[.095,"#fc7e79"],[.18,"#ba6896"],[.3,"#6859a2"],[.48,"#283e82"],[.72,"#112450"],[1,"#101637"]])n.addColorStop(u,g);P(t,n,0,0,Ue,De);let s=Ga(-.455);Re(t,"#ffb563d6",s,De-76,550,.52),Re(t,"#ffde8de3",s,De-90,210,.7),qt(t,"#fff5c2",s,De-137,39);for(let u=0;u<1450;u++)qt(t,"#fffdf0"+(e()>.85?"c9":"66"),e()*Ue,e()*(De-292),e()**3*1.35+.22);let r=Array.from({length:65536},()=>e()),o=u=>u*u*(3-2*u);function a(u,g){let x=u|0,m=g|0,p=o(u-x),w=o(g-m),v=(x&255)+((m&255)<<8),y=(x+1&255)+((m&255)<<8);return(1-w)*(r[v]*(1-p)+r[y]*p)+w*(r[v+256&65535]*(1-p)+r[y+256&65535]*p)}let l=Oi(Ue/2,De/2),c=l.createImageData(Ue/2,De/2);for(let u=50;u<De/2;u++)for(let g=0;g<Ue/2;g++){let x=g/145,m=u/36+.45*Math.sin(g/134)+.13*Math.sin(g/41),p=a(x,m)*.52+a(x*2,m*2)*.24+a(x*4,m*4)*.13+a(x*8,m*9)*.07+a(x*16,m*19)*.04,w=(u*Ue/2+g)*4,v=_e(1-(p-.53)*8)*_e((u-280)/165);c.data[w]=55+v*204,c.data[w+1]=48+v*97,c.data[w+2]=102+v*42,c.data[w+3]=_e((p-.49)*6)*_e((u-100)/190)*_e((512-u)/90)*195}l.putImageData(c,0,0),t.drawImage(l.canvas,0,0,Ue,De);for(let u=0;u<3;u++){let g=["#a66385","#6f507a","#433963"][u],x=0;for(let m=0;m<Ue;m+=2){x=x*.94+(e()-.5)*6;let p=De-(.73+.3*Math.cos(m/136))*(114+43*Math.sin(m/110)+31*Math.cos(m/47)-u*28)+x;P(t,g,m,p,2,De-p),u==2&&e()<.52&&P(t,"#ffbe7a",m,p+e()*60,1.35,1.13)}}let h=["#ffe89d","#d9edfc","#ffbb65","#b3dbff","#ff7556","#fbfcff"],f=["#ff2355","#71e4ff","#ffb63c","#2b91ff","#d76eff","#6cffcd"];function d(u,g,x,m=0,p=!1){let w=De-3,v=w-x,y=u+g,E=f[e()*f.length|0],I=p?"#453557":["#131e40","#241f41","#182745","#1d213d","#252944"][e()*5|0];P(t,I,u,v,g,x),P(t,"#688add33",u,v,g*.29,x),P(t,"#13123488",u,v,g,3);let R=m?4:3+(e()*3|0),N=m?4:3+(e()*3|0),b=h[e()*h.length|0];for(let C=v+5;C<w;C+=R){let D=e()<.19;for(let U=u+2;U<y-2;U+=N)!D&&e()<.53||(t.globalAlpha=(p?.42:.9)*(.4+.6*e()),P(t,e()<.38?h[e()*h.length|0]:b,U,C,N*.56,R*.44));t.globalAlpha=1}if(!m){g>20&&e()<.35&&(P(t,I,u+g*.2,v-6,g*.59,7),P(t,I,u+g*.36,v-19,2,18),qt(t,"#ff392b",u+g*.36+1,v-20,1.6)),!p&&g>20&&e()<.45&&(t.shadowBlur=6,t.shadowColor=E,P(t,E,u,v+1,g,2.5),e()<.52&&P(t,E,u+1,v,2,x),g>=30&&(P(t,"#190f34",u+1,v+6,g-2,13),Yt(t,E,["\u9999\u6E2F","\u7063\u4ED4","HK","\u4E2D\u74B0","\u6D77\u6E2F","\u5149\u83EF"][e()*6|0],u+g/2,v+13,11,g-3)),t.shadowBlur=0);return}let M=(C,D,...U)=>{t.shadowColor=C,t.shadowBlur=7,we(t,C,D,...U),t.shadowBlur=0};if(m===1){for(let C=0;C<6;C++)P(t,"#223155",u+C*3,v-5*C,g-C*6,8),P(t,"#bbfaff",u+C*3,v-5*C,g-C*6,1.5);for(let C=3;C<g;C+=5){let D=v-5*Math.min(5,Math.floor(Math.min(C,g-C)/3));M("#98dfff",1.6,u+C,w,u+C,D),M("#f2ffff",2.5,u+C,D+61,u+C,D-1)}for(let C=0;C<4;C++)M("#bdffff",2,u,v+66*C+3,y,v+66*C+3)}else if(m===2){Ie(t,"#222640",u,v,y,v-g*.77,y,v+1);for(let D of[0,6])M("#d9eeff",1.7,y-D,v,y-D,v-g*.77-39);let C=x/4;for(let D=0;D<4;D++){let U=v+C*D;M("#b8eeff",2.5,u,U,y,U+C),M("#defcff",2.5,y,U,u,U+C)}M("#d7fcff",2.5,u,w,u,v,y,v-g*.77,y,w)}else{for(let C=0;C<x;C+=9)P(t,"#81e8ff69",u,v+C,g,2);M("#ffe898",3,u,w,u,v,u+g/2,v-34,y,v,y,w),M("#fff6ba",2,u+g/2,v-70,u+g/2,v-22)}}for(let u=0;u<2;u++)for(let g=0;g<Ue;){let x=9+e()*36,m=24+e()**2*(u?96:124);d(g,x,m,0,!u),g+=x*(.77+e()*.5)}for(let[u,g,x,m]of[[-.656,57,263,1],[-.285,47,165,2],[-1.23,53,190,3],[-1.9,67,189,1],[-2.42,48,147,2],[.52,50,186,3],[-.84,45,149,0],[-.56,40,137,0],[-.19,38,98,0]])d(Ga(u)-g/2,g,x,m);for(let u=0;u<Ue;){let g=16+e()*48;d(u,g,9+e()*37),u+=g*.94}for(let u=0;u<Ue;u+=2){let g=e()<.65?"#ffdb86":f[e()*6|0];P(t,g,u,De-4-e()*4,2,2),e()<.18&&Re(t,g+"90",u,De-6,10)}if(P(t,"#17192e",0,De-3,Ue,3),ze(t,6,e),i){let x=Oi(2360,561);x.drawImage(i,0,0,i.width,i.height*.875,0,0,2360,561),x.globalCompositeOperation="destination-in";for(let[m,p]of[[2360,0],[0,561]]){let w=x.createLinearGradient(0,0,m,p);w.addColorStop(0,"transparent"),w.addColorStop(m?.084:.32,"#fff"),m&&(w.addColorStop(.914,"#fff"),w.addColorStop(1,"transparent")),P(x,w,0,0,2360,561)}t.drawImage(x.canvas,Math.round(Ga(-1.43)-2360/2),De-561)}return t.canvas}function jf(i){let t=ke(412),e=Oi(512,512);for(let n=0;n<3200;n++){let s=t()*512,r=t()*512,o=t()*22+1;for(let a of[s,s-512])Ie(e,t()<.35?"#c6ecff55":"#080e2d88",a,r,a+o/2,r-1-t()*2,a+o,r,a+.6*o,r+2)}return{sky:Kg(i),wave:e.canvas}}var Qf=`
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
}`;function tu(i,{sky:t,wave:e}){let n=new Uint32Array(t.getContext("2d").getImageData(0,0,Ue,De).data.buffer),s=new Uint32Array(e.getContext("2d").getImageData(0,0,512,512).data.buffer),r,o,a,l,c,h="",f;return(d,u,g,x,m,p)=>{let w=Math.round(u*.5+Math.tan(m)*g);if((!r||r.width!==d||r.height!==u)&&(r=i.createImageData(d,u),o=new Uint32Array(r.data.buffer),a=o.slice(),l=new Int32Array(d),c=new Float32Array(d),h=""),h!==x||f!==w){h=x,f=w;for(let v=0;v<d;v++){let y=(v+.5-d*.5)/g;l[v]=(Ga(x+Math.atan(y*Math.cos(m)))%Ue+Ue)%Ue|0,c[v]=$f/(g*Math.sqrt(1+y*y))}for(let v=0;v<Math.min(u,w);v++)for(let y=0,E=v*d;y<d;y++){let I=Math.max(0,De-1-((w-v)*c[y]|0));a[E+y]=n[I*Ue+l[y]]}}o.set(a);for(let v=Math.max(w,0);v<u;v++){let y=v-w,E=y/g,I=(Math.sin(y*1.79+p*1.84)+Math.sin(y*.71-p*2.73))*(1+E*42)|0,R=Math.max(0,w-1-(y*(.45+.39*Math.sin(y*3.19+p*.93))|0))*d,N=_e(.86/(1+2.44*E)),b=(Math.log(E+.032)*218+800+p*16&511)*512,M=512/(d*(.29+E*1.97)),C=x*120-p*10;for(let D=0,U=v*d;D<d;D++,C+=M){let H=D+I,Z=w>0?a[R+Math.max(0,Math.min(d-1,H))]:4281606673,q=s[b+(C&511)],Q=(q>>>24)*.0031,O=1-Q,et=(q&255)*Q+O*((Z&255)*N+11*(1-N)),ht=(q>>8&255)*Q+O*((Z>>8&255)*N+38*(1-N)),st=(q>>16&255)*Q+O*((Z>>16&255)*N+76*(1-N));o[U+D]=4278190080|st<<16|ht<<8|et}}i.putImageData(r,0,0)}}var Dn=class{constructor(t=!1){this.faces=[],this.len=0,this.gpuPeople=t,this.parts=new Map}clear(){this.len=0;for(let t of this.parts.values())t.n=0}q(t,e,n,s,r,o,a,l,c,h="white",f=16777215,d=1){var g,x;let u=(g=this.faces)[x=this.len++]??(g[x]=new Array(14));u[0]=t,u[1]=e,u[2]=n,u[3]=s,u[4]=r,u[5]=o,u[6]=a,u[7]=l,u[8]=c,u[9]=Bi[h],u[10]=f>>16,u[11]=f>>8&255,u[12]=f&255,u[13]=d}front(t,e,n,s,r,...o){this.q(t,e,n,s,0,0,0,-r,0,...o)}side(t,e,n,s,r,...o){this.q(t,e,n,0,0,-s,0,-r,0,...o)}floor(t,e,n,s,r,...o){this.q(t,e,n,s,0,0,0,0,r,...o)}box(t,e,n,s,r,o,a,l=a,c=a){this.front(t,e,n+o*.5,s,r,"white",a),this.front(t,e,n-o*.5,s,r,"white",a),this.side(t-s*.5,e,n,o,r,"white",l),this.side(t+s*.5,e,n,o,r,"white",l),this.floor(t,e+r*.5,n,s,o,"white",c),this.floor(t,e-r*.5,n,s,o,"white",l)}sprite(t,e,n,s,r,o,...a){this.q(t,e,n,s*Math.cos(o),0,s*Math.sin(o),0,-r,0,...a)}};function Ec(){let i=new We(64,1,.055,280);return i.rotation.order="YXZ",i}function eu(i,t,e){let n=jf(e),s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)return{...$g(i),ocean:tu(t.getContext("2d",{alpha:!1}),n)};t.hidden=!0;let r=new Va({canvas:i,context:s,alpha:!0,antialias:!0});r.setClearColor(0,0),r.setPixelRatio(1);let o=new xr,a=new ji(Zn.canvas);a.flipY=!1,a.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy());let l=Kf(o,a),c=new ji(n.sky),h=new ji(n.wave);for(let b of[c,h])b.flipY=!1,b.wrapS=Zi,b.generateMipmaps=!1,b.minFilter=pn;h.wrapT=Zi;let f={panorama:{value:c},ripples:{value:h},frame:{value:new ge},angles:{value:new re}},d=new Xe(new wi(2,2),new qe({uniforms:f,vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:Qf,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=1,o.add(d);let u=Ec(),g=new Sn(2,2),x={value:null},m={value:-100},p={value:0},w={value:new re},v=new wi,y=[0,1].map(b=>new qe({uniforms:{sheet:{value:a},polish:x,plane:m,pass:p,display:w},transparent:!!b,depthWrite:!b,side:rn,forceSinglePass:!0,vertexShader:`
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
 }`})),E=new Map,I=new de;function R(b){for(let M of b)M&&(o.remove(M),M.geometry.dispose(),M.dispose())}function N(b,M){let C=E.get(b);if(!(C&&!M)){C||(C=[],E.set(b,C));for(let D=0;D<2;D++){let U=0;for(let Q=0;Q<b.len;Q++)+(b.faces[Q][13]<1)===D&&U++;let H=C[D];if(!U){H&&(H.count=0);continue}if(!H||U>H.instanceMatrix.count){H&&R([H]);let Q=M?2**Math.ceil(Math.log2(U)):U,O=v.clone();for(let et of["sheetRect","tint"])O.setAttribute(et,new ai(new Float32Array(Q*4),4));H=C[D]=new $i(O,y[D],Q),H.frustumCulled=!M,M&&H.instanceMatrix.setUsage(Gs),o.add(H)}H.count=U;let Z=H.geometry.attributes,q=0;for(let Q=0;Q<b.len;Q++){let O=b.faces[Q];if(+(O[13]<1)!==D)continue;let et=O[9];I.set(O[3],-O[6],0,O[0],O[4],-O[7],0,O[1],O[5],-O[8],0,O[2],0,0,0,1),H.setMatrixAt(q,I),et===Bi.white?Z.sheetRect.setXYZW(q,(et.x+2)/4096,(et.y+2)/Jn,0,0):Z.sheetRect.setXYZW(q,(et.x+.5)/4096,(et.y+.5)/Jn,(et.w-1)/4096,(et.h-1)/Jn),Z.tint.setXYZW(q++,O[10]/255,O[11]/255,O[12]/255,O[13])}H.instanceMatrix.needsUpdate=Z.sheetRect.needsUpdate=Z.tint.needsUpdate=!0,M||H.computeBoundingSphere()}}}return{name:"Three.js \xB7 WebGL 2",ocean(b,M,C,D,U,H){f.frame.value.set(b,M,C,H),f.angles.value.set(D,U)},resize(b,M){r.setSize(b,M,!1),w.value.set(b,M);let C=Math.min(.42,516/Math.max(b,M));g.setSize(Math.max(1,Math.round(C*b)),Math.max(1,Math.round(C*M)))},draw(b,M,C,D){for(let[O,et]of E)O!==C&&!M.includes(O)&&(R(et),E.delete(O));for(let O of M)N(O,!1);N(C,!0),l(C);let{x:U,y:H,z:Z}=b.position,q=-554-Z,Q=0;return m.value=-100,D&&q>=-25&&q<135&&(U>10&&U<64&&q<.05&&(m.value=.024),U>10&&U<64&&q>9.57&&q<79.04&&(m.value=3.84),H>8.64+1&&q>=91&&(m.value=8.64)),m.value>0&&(u.copy(b),u.position.y=2*m.value-H,u.rotation.x*=-1,p.value=1,x.value=null,d.visible=!1,r.setRenderTarget(g),r.render(o,u),Q=r.info.render.calls,r.setRenderTarget(null),p.value=0,x.value=g.texture,d.visible=!0),r.render(o,b),r.info.render.calls+Q+" draws"}}}function $g(i){let t=i.getContext("2d"),e=Zn.getImageData(0,0,4096,Jn).data,n,s,r,o,a,l,c,h,f=[],d,u=new de,g=.055,x=Array.from({length:10},()=>new Float64Array(5)),m,p,w;function v(E){let I=E[9],R=u.elements,N=E[3]*R[0]+E[4]*R[4]+E[5]*R[8],b=E[3]*R[1]+E[4]*R[5]+E[5]*R[9],M=-(E[3]*R[2]+E[4]*R[6]+E[5]*R[10]),C=E[6]*R[0]+E[7]*R[4]+E[8]*R[8],D=E[6]*R[1]+E[7]*R[5]+E[8]*R[9],U=-(E[6]*R[2]+E[7]*R[6]+E[8]*R[10]),H=-(E[0]*R[2]+E[1]*R[6]+E[2]*R[10]+R[14]),Z=H+(Math.abs(M)+Math.abs(U))*.5;if(Z<g)return;let q=E[0]*R[0]+E[1]*R[4]+E[2]*R[8]+R[12],Q=E[0]*R[1]+E[1]*R[5]+E[2]*R[9]+R[13];if((Math.abs(q)-(Math.abs(N)+Math.abs(C))*.5)*d>Z*n*.5||(Math.abs(Q)-(Math.abs(b)+Math.abs(D))*.5)*d>Z*s*.5)return;for(let Y=0;Y<4;Y++){let $=Y===1||Y===2?.5:-.5,dt=Y>1?.5:-.5,A=x[Y];A[0]=q+N*$+C*dt,A[1]=Q+b*$+D*dt,A[2]=H+M*$+U*dt,A[3]=I.x+.5+(I.w-1)*($+.5),A[4]=I.y+.5+(I.h-1)*(dt+.5)}let O=4;for(let Y=0;Y<4;Y++){let $=x[(Y+3)%4],dt=x[Y];if($[2]<g!=dt[2]<g){let A=(g-$[2])/(dt[2]-$[2]),Ht=x[O++];for(let yt=0;yt<5;yt++)Ht[yt]=$[yt]+(dt[yt]-$[yt])*A}dt[2]>=g&&x[O++].set(dt)}if(O<7)return;let et=s,ht=0,st=n,Ot=0;for(let Y=4;Y<O;Y++){let $=x[Y],dt=1/$[2];$[0]=$[0]*d*dt+n*.5,$[1]=s*.5-$[1]*d*dt,$[2]=dt,$[3]*=dt,$[4]*=dt,et=Math.min(et,$[1]),ht=Math.max(ht,$[1]),st=Math.min(st,$[0]),Ot=Math.max(Ot,$[0])}if(Ot<0||st>=n||ht<0||et>=s)return;et=Math.max(0,Math.ceil(et-.5)),ht=Math.min(s,Math.ceil(ht-.5));let ie=0;for(let Y=4;Y<O;Y++){let $=x[Y],dt=x[Y+1===O?4:Y+1];ie+=$[0]*dt[1]-dt[0]*$[1]}if(Math.abs(ie)<.22)return;w++;for(let Y=4;Y<O;Y++){let $=x[Y],dt=x[Y+1===O?4:Y+1],A=$[1]>dt[1]==ie>0?m:p;if($[1]>dt[1]){let pt=$;$=dt,dt=pt}let Ht=Math.max(et,Math.ceil($[1]-.5)),yt=Math.min(ht,Math.ceil(dt[1]-.5));if(Ht>=yt)continue;let Ct=1/(dt[1]-$[1]);for(let pt=Ht;pt<yt;pt++){let Gt=(pt+.5-$[1])*Ct,ct=pt*4;A[ct]=$[0]+(dt[0]-$[0])*Gt,A[ct+1]=$[2]+(dt[2]-$[2])*Gt,A[ct+2]=$[3]+(dt[3]-$[3])*Gt,A[ct+3]=$[4]+(dt[4]-$[4])*Gt}}let Qt=Math.min(.9,Math.max(0,H*.0034)+Math.max(0,(H-104)*.01)),$t=E[10]*(1-Qt)/255,J=E[11]*(1-Qt)/255,tt=E[12]*(1-Qt)/255,gt=E[13],Lt=I===Bi.white;for(let Y=et;Y<ht;Y++){let $=Y*4,dt=m[$],A=p[$],Ht=Math.max(0,Math.ceil(dt-.5)),yt=Math.min(n,Math.ceil(A-.5));if(yt<=Ht)continue;let Ct=1/(A-dt),pt=(p[$+1]-m[$+1])*Ct,Gt=(p[$+2]-m[$+2])*Ct,ct=(p[$+3]-m[$+3])*Ct,Ft=Ht+.5-dt,Jt=m[$+1]+Ft*pt,ee=m[$+2]+Ft*Gt,T=m[$+3]+Ft*ct;for(let _=Y*n+Ht,z=Y*n+yt;_<z;_++,Jt+=pt,ee+=Gt,T+=ct){if(a[_]>Jt)continue;let W=4*_,K=Lt?0:((T/Jt|0)*4096+(ee/Jt|0))*4,k=Lt?gt:e[K+3]*gt/255;if(k<.012)continue;let _t=(Lt?255:e[K])*$t+Qt*110,at=(Lt?255:e[K+1])*J+Qt*89,bt=(Lt?255:e[K+2])*tt+Qt*137;if(gt===1){if(k<.42)continue;a[_]=Jt,o[W]=_t,o[W+1]=at,o[W+2]=bt,o[W+3]=255}else{let Mt=o[W+3]*(1-k)/255,nt=Mt+k;o[W]=(_t*k+o[W]*Mt)/nt,o[W+1]=(at*k+o[W+1]*Mt)/nt,o[W+2]=(bt*k+o[W+2]*Mt)/nt,o[W+3]=255*nt}}}}function y(E,I){for(let R=0;R<E.len;R++){let N=E.faces[R];N[13]<1===I&&v(N)}}return{name:"Three.js \xB7 CPU",resize(E,I){n=i.width=E,s=i.height=I,r=t.createImageData(n,s),o=r.data,a=new Float32Array(n*s),l=a.slice(),c=o.slice(),m=new Float64Array(s*4),p=m.slice(),h=""},draw(E,I,R){u.copy(E.matrixWorldInverse),d=s*.5*E.projectionMatrix.elements[5];let N=u.elements.join(",");if(w=0,h!==N||f.length!==I.length||I.some((b,M)=>b!==f[M])){h=N,f=I.slice(),o.fill(0),a.fill(0);for(let b of I)y(b,!1);for(let b of I)y(b,!0);l.set(a),c.set(o)}else o.set(c),a.set(l);return y(R,!1),y(R,!0),t.putImageData(r,0,0),"CPU"}}}var At=144,Ze=-496,Wn=-432,Qe=64,Ri=1.8,Ii=.35,Ur=12,as=[["K11 MUSEA","\u661F\u5149\u5927\u9053 \xB7 \u6D77\u65C1\u5165\u53E3",3.08,157.3,.966,.16],["\u5C16\u6771\u7AD9","\u68B3\u58EB\u5DF4\u5229\u9053 \xB7 \u5DF4\u58EB\u7AD9",66.92,146.3,.39,.058],["\u5C16\u6C99\u5480\u9418\u6A13","\u6587\u5316\u4E2D\u5FC3 \xB7 \u6D77\u65C1\u5EE3\u5834",3,-392,.236,.325],eh,_s,["\u9713\u8679\u8857\u666F","\u68B3\u58EB\u5DF4\u5229\u9053",67,-.45,0,.04],["K11 MUSEA \u4E2D\u5EAD","\u5730\u4E0B \xB7 \u91D1\u8272\u540A\u98FE",25.65,145.7,1.458,.238],...ps],fi=8675916,Wa=3023152,Nr=15655107,Gn=16768394,Pi=13605468,Dr=3224646,Xa=[[24,61,-80,32,"art",20],[27,62,-240,-108,"centre",24],[25,63,-386,-266,"centre",18]];function ru(i,t,e=!1){if(t<=-554)return $r(i,t,e);if(i>=22&&i<=61&&Math.abs(t-At)<=11)return Ri;if(on(t,Ze,64))return nh(i,t);if(Math.abs(t-At)>7.8)return 0;let n=Math.min(i-13,66-i);if(n<=0)return 0;if(n>=Ur*Ii)return Ri;let s=Math.floor(n/Ii),r=_e((n/Ii-s)*1.6);return(s+r*r*(3-2*r))*Ri/Ur}var on=(i,t,e)=>Math.abs(i-t)<e;function Fr(i,t,e=!1){if(t<-540&&Xc(i,t,e))return!0;let n=Math.abs(t-At);if(n<80.32&&(i>21.68&&i<61.32&&(n>10.59||(on(i,22,.42)||on(i,61,.42))&&n>3.76)||(i>12.68&&i<21.7||i>61.28&&i<66.32)&&n>7.42&&n<11.36||i>61&&i<64.4&&on(n,11.55,.92)||i>18.04&&i<21.75&&n>10.85||on(i,69.5,1.73)&&on(t,135,4.8)&&(on(i,68.4,.41)||on(i,69.3,.55)&&on(t,135,2.04))||on(i,70.8,.44)&&on(t,140.31,.42))||on(t,Wn,3.9)&&on(i,16,3.85)||on(t,Ze,64)&&ih(i,t))return!0;for(let[s,r,o,a]of Xa)if(i>s-.32&&i<r+.32&&t>o-.32&&t<a+.32)return!0;return!1}function nu(i,t,e,n,s,r,o,a){i.q((t+s)/2,(e+r)/2,n,s-t,r-e,0,0,-o,0,"white",a),i.q((t+s)/2,(e+r)/2+o/2,n,s-t,r-e,0,0,0,o,"white",a)}function iu(i,t){let e=t?13:66,n=t?1:-1,s=Ur*Ii,r=t?22:61;for(let a=0;a<Ur;a++){let l=e+n*a*Ii,c=Ri/Ur,h=c*(a+1);i.floor(l+Ii*n*.5,h,At,Ii+.002,15.6,"white",a%2?13349536:12757912),i.side(l,h-c*.5,At,15.6,c,"white",6967113),i.side(l-n*.004,h-.032,At,15.6,.029,"white",Gn),i.floor(l+Ii*n*.8,h+.003,At,.018,15.55,"white",fi)}let o=e+n*s;i.floor((o+r)/2,Ri,At,Math.abs(r-o)+.01,15.6,"stone",14796465);for(let a of[-1,1]){let l=At+a*7.62;nu(i,e,.96,l,o,Ri+.96,.079,Pi),nu(i,e,.48,l,o,Ri+.48,.044,Pi);for(let f=0;f<=4;f++)i.box(e+n*s*(f/4),.51+Ri*f/4,l,.047,1.02,.047,Pi);let c=(e+r)*.5,h=Math.abs(e-r);i.box(c,1.02,At+a*9.43,h,2.04,3.26,8150603,6179135,11372652),i.box(c,2.14,At+a*9.43,h-.18,.32,3.1,2704181,2638648,4681528),i.front(c,1.64,At+a*7.782,h,1.25,"vine"),i.side(e-.012*n,1.81,At+a*9.43,3.26,.09,"white",Gn),i.side(e-.018*n,1.47,At+a*9.43,3.28,1.41,"vine");for(let f=0;f<7;f++){let d=f%3,u=c+(f/6-.5)*(h-1.2),g=At+a*(9+Math.sin(f));i.front(u,2.6+d*.12,g,1.86,1.5+d*.2,"tree"),i.side(u,2.6+d*.12,g,1.6,1.72,"tree")}}}function Lr(i,t,e,n,s,r,o,a,l,c=0){let h=.5*(t+e),f=.5*(n+s);i.q(h,r,f,e-t,0,s-n,0,-o,0,a,l),c&&i.q(h+c/2,r-o*.5,f,e-t,0,s-n,c,0,0,"white",Wa)}function jg(i){for(let t=-80;t<80;t+=4){let e=At+t;for(let n=0;n<5;n++){let s=l=>19.25+1.68*Math.cos(l*.103+n*.76)+.95*Math.cos(l*.058-n*.4)+n*.6,r=s(t),o=s(t+4),a=9+n*5.24;Lr(i,r,o,e,e+4,a+2.62,5.27,"curtain",n%2?16770013:14339034),Lr(i,r-1.09,o-1.09,e,e+4,a+.44,.88,"white",n%2?12620649:11631447,4.8),Lr(i,r-1.105,o-1.105,e,e+4,a+.068,.069,"white",16768158),Lr(i,r-1.13,o-1.13,e,e+4,a+.68,.047,"white",16437123),Math.cos(t*.18+n*1.36)>.02&&Lr(i,r-1.15,o-1.15,e,e+4,a+.24,1.55,"vine",16773070)}Math.abs(t+2)>12&&(i.side(18.7,4.97,e+2,4.015,8.23,"curtain"),i.side(18.68,2.48,e+2,4.01,4.96,"boutique",15189947),i.side(18.63,5.66,e+2,4.02,1.42,"white",Wa),i.side(18.52,7.47,e+2,4.04,1.94,"vine"),t%12===0&&Math.abs(t+6)>12&&t<72&&(i.side(18.49,5.69,e+6,-7.85,1.24,"brand"+(t/12+6)%6),i.box(18.39,4,e,.46,8,.61,fi,11570289,Pi),i.side(18.145,4.1,e,.08,7.6,"white",Gn)))}i.box(42,35.43,At,41,.89,160,fi,13737585);for(let t of[-1,1]){for(let e=0;e<4;e++)i.front(41.4,4.4+8.8*e,At+80*t,39.5,8.81,"curtain");i.front(20.17,4.5,At+80*t,3.05,9,"white",fi);for(let e=0;e<4;e++){let n=At+t*(19.99+e*16);i.side(61,4.58,n,16.02,9.2,"curtain"),i.side(61,21.95,n,16.04,25.6,"towerGlass")}i.side(61,16.44,At+t*78,4.01,33,"curtain")}i.side(61,22.04,At,24.2,26.08,"towerGlass");for(let[t,e,n]of[[At+44,110,48],[At-25,83,62],[At-63,218,29]]){let s=Math.ceil((e-35)/16);for(let r=0;r<s;r++){let o=43+r*16;for(let a of[-1,1])i.side(42+a*13,o,t,n,16.05,"towerGlass"),i.front(42,o,t+a*n*.5,26,16.05,"towerGlass")}for(let r=0;r<=4;r++)i.side(28.93,35+8*s,t+n*(r/4-.5),.21,16*s,"white",13546137)}}function su(i,t){let e=t?22:61,n=t?-1:1;for(let r of[-1,1]){i.side(e,3.66,At+8*r,8,3.83,"curtain"),i.side(e,.91,At+9.88*r,4.25,1.82,"white",fi);for(let o=0;o<=4;o++){let a=At+r*(4+o*2);i.box(e,4.12,a,.36,4.78,.11,Pi),i.box(e,2.66,a,.62,1.78,.063,Nr)}i.box(e+n*1.5,4.38,At+r*11.55,3.12,8.76,1.18,7032896,4337453),i.side(e+n*3.08,5.09,At+r*11.55,1.26,7.16,"vine")}i.side(e,7.27,At,24,3.46,"curtain"),i.box(e,5.68,At,.57,.19,22,Pi),i.side(e+n*.35,5.66,At,21.95,.056,"white",Gn);let s=t?6.92:3.3;i.box(e+n*s/2,8.26,At,s,1.74,25.7,7819328,Wa,fi);for(let r=-1;r<=1;r++)i.floor(e+n*s/2,7.382,At+r*8.54,s,8.58,"atrium");i.side(e+n*(s+.01),7.5,At,25.72,.14,"white",Gn),i.side(e+n*(s+.03),8.38,At,n*14.8,2.48,"k11");for(let r of[At-6,At,At+6])i.floor(e+n*3.24,1.817,r,6.85,5.5,"lit",16762478,.62)}function Qg(i){let t=(n,s)=>[41.5+3.7*Math.cos(n)*Math.sin(s),8.8+3.7*Math.cos(s),At+3.7*Math.sin(n)*Math.sin(s)];function e(n,s,r,o){let[a,l,c]=n,[h,f,d]=s;for(let u of[[0,r,0],[r,0,r*.4]])i.q((a+h)/2,(l+f)/2,(c+d)/2,h-a,f-l,d-c,...u,"white",o)}for(let n=0;n<12;n++)for(let s=0;s<12;s++){let r=n*pe/12,o=Math.PI*s/12,a=Math.PI/12;for(let l of[-1,1])e(t(r+l*o,o),t(r+l*(o+a),o+a),.097,l>0?16766571:14060600);s%3===0&&e(t(r,o),t(r+pe/12,o),.12,16772265)}i.box(41.5,14.8,At,.036,5.21,.036,Pi);for(let n=0;n<12;n++){let s=41.5+2.4*Math.sin(n*23),r=At+2.1*Math.cos(n*34),o=8.68+Math.cos(n*17)*1.42;i.box(s,o,r,.19,.29,.19,16774562),i.side(s,o,r,2.4,2.4,"halo",16758064,.85)}i.floor(41.5,1.825,At,9.2,9.2,"shade",16777215,.56)}function t1(i){for(let t=0;t<6;t++){let e=25.25+t*6.5;for(let n of[-1,1]){let s=At+n*11;i.front(e,4.01,s,6.52,4.42,"boutique"),i.front(e,6.74,s,-n*6.5,1.1,"brand"+(n>0?5-t:t)%6),i.front(e,12.3,s,6.52,10.5,"curtain",14794658),i.box(e-3.15,9.6,s,.29,15.64,.44,fi),i.box(e,7.52,s-n*.7,6.52,.51,1.57,fi,Wa,Nr),i.front(e,7.34,s-1.55*n,6.5,.065,"white",Gn),i.front(e,7.22,s-1.58*n,6.5,1,"vine"),i.front(e,8.45,s-1.44*n,6.5,.82,"white",10804970,.3),i.front(e,8.92,s-1.44*n,6.5,.09,"white",Pi),i.floor(e,1.819,At+7.75*n,6.55,6.45,"lit",16764790,.61)}for(let n=-1;n<=1;n++)i.floor(e,1.8,At+7.34*n,6.52,7.35,"stone",16772828),i.floor(e,17.64,At+7.34*n,6.53,7.36,"atrium")}for(let t of[-1,1]){let e=41.5+19.5*t;i.side(e-t*.09,12.6,At,22.1,10.1,"curtain"),i.side(e-t*.32,6.42,At,-t*6.86,1.05,t===1?"exit":"harbour");for(let n of[-1,1])i.floor(41.5,1.812,At+n*(4.27+.09*t),39,.068,"white",fi)}Qg(i)}function e1(i){jg(i),iu(i,!0),iu(i,!1),su(i,!0),su(i,!1)}function ou(i,t,e,n){i.box(t,1.45,e,.076,2.9,.076,11675175);for(let s of[-1,1])i.front(t,2.84,e+.06*s,s*.68,.68,"kmb"),i.front(t,2.21,e+.061*s,s*.79,.46,"stop"+n),i.front(t,1.38,e+.063*s,s*.56,.93,"timetable")}function n1(i){i.box(69.46,2.79,135,2.87,.19,9.14,7479078,11676459,14135970);for(let t=-1;t<=1;t++)i.box(68.4,1.38,135+4.39*t,.11,2.76,.12,Dr),i.side(68.438,1.41,135+t*3,2.98,2.23,"white",9428708,.26);i.side(68.01,2.83,135,-8.3,.91,"mtr"),i.front(69.44,2.77,139.63,2.64,.56,"stop6"),i.box(69.32,.49,135,.54,.135,3.43,Dr,Dr,Nr);for(let t of[-1,1])i.box(69.32,.23,135+t*1.42,.42,.46,.12,Dr);i.box(69.6,2.66,135,.13,.055,8.7,Gn),i.side(68.33,1.43,132.95,-1.23,1.98,"timetable"),ou(i,70.8,140.31,6);for(let t=0;t<10;t++)i.floor(71.18,.033,131+t,.37,.61,"white",16763962)}function i1(i,t,e,n){let s=n!==1&&n!==4,r=s?13180968:12821867,o=s?10756646:11240020;i.floor(t,.021,e,4.31,14.7,"shade",16777215,.94),i.box(t,2.38,e,2.52,4.06,11.99,r,o,15655367);for(let a of[-1,1]){let l=t+1.27*a;for(let c of[1.55,3.46]){i.side(l,c,e,11.89,1.36,"white",1251368);for(let h=0;h<7;h++){let f=e-5.1+h*1.69;i.side(l+a*.018,c,f,1.57,1.17,"white",h%3?3358799:5064016),i.side(l+a*.023,c+.47,f,1.38,.041,"white",16767895);for(let d of[-1,1])i.side(l+a*.024,c-.29,f+d*.32,.36,.44,"white",2237751)}}i.side(l+a*.04,2.51,e,12,.49,"white",r),i.side(l+a*.045,2.53,e+1.25,6.72,.43,"white",16635793);for(let c of[-4.26,-2.85,3.57])i.side(l+a*.055,.64,e+c,1.29,1.28,"dot",1053218),i.side(l+a*.06,.64,e+c,.74,.73,"dot",12695730),i.side(l+a*.065,.64,e+c,.41,.4,"dot",5394785);for(let c of[1.54,3.47])i.front(t,c,e+6.007*a,2.43,1.47,"white",1054759),i.front(t,c,e+6.02*a,2.31,1.25,"white",2306114),i.front(t,c+.46,e+6.032*a,2.15,.04,"white",16766869);i.front(t,2.52,e+a*6.034,a*2.41,.6,"routeK"+(n===5?7:n));for(let c of[-1,1])i.front(t+c*.89,.62,e+6.04*a,.39,.17,"white",a>0?16773569:16197156),i.front(t+c*.89,.62,e+6.05*a,1.61,1.48,"halo",a>0?16762453:16722210,.86);i.front(t,.56,e+6.038*a,.56,.14,"white",a>0?Nr:Gn)}for(let a of[e+5.06,e+.71]){i.side(t-1.333,1.38,a,1.28,2.2,"white",1316643);for(let l of[-1,1])i.side(t-1.34,1.41,a+l*.301,.511,1.93,"white",3490389)}}function s1(i){let t=i.len;for(let e=-3;e<3;e++)for(let n=0;n<4;n++)i.floor(13.75+9.5*n,.016,Ze+9*e+4.5,9.505,9.005,"road");for(let e=0;e<6;e++){let n=En(e);i.box(n,.063,-496,2.36,.12,49,8419695,13352604,9470080),i.floor(n+1.04,.135,-496,.16,48,"white",16638101),i.box(n,3.17,-498,2.97,.19,41.6,2320212,2450260,5542008);for(let s of[-1,1])i.side(n+1.503*s,3.14,-498,41.63,.25,"white",11392704),i.q(n+s*.79,3.48,-498,1.68*s,-.55,0,0,0,41.64,"white",s<0?3899487:2647118);for(let s=0;s<=5;s++){let r=-478-s*8;i.box(n-.75,1.64,r,.19,3.12,.18,15064510,12234387),i.q(n-.06,2.77,r,1.48,.69,0,0,-.09,0,"white",Nr),i.box(n,3.05,r-2.8,.11,.047,2.25,16773037),i.floor(n+.18,.131,r,2.01,6,"lit",16763776,.45)}i.front(n,2.97,-477.07,2.35,.57,"routeK"+e),ou(i,n,-476,e),i.box(n-.35,.5,-497,.56,.19,3.05,4415831);for(let s of[-1,1])i.box(n-.35,.29,-497+s*1.21,.47,.4,.07,Dr);for(let s=0;s<10;s++)i.floor(n+4.78,.029,-474.2-s*4.7,.094,2.85,"white",16770220),i.floor(n+.5,.139,-476.9-s*.78,.69,.074,"white",16174927)}for(let e=0;e<47;e++)i.floor(9.64+e*.79,.036,-469,.393,3.82,"white",16768131);for(let[e,n]of ul)i1(i,En(e)+2.94,n,e);Tn.place(i,t),rh(i)}function r1(i,[t,e,n,s,r,o]){let a=(n+s)/2,l=(t+e)/2,c=e-t,h=s-n,f=Math.ceil(h/12),d=r==="art"?9208457:13012078;i.box(l,o/2,a,c,o,h,6706528,3418434,12165524);for(let u=0;u<f;u++){let g=n+h*(u+.5)/f;i.side(t-.04,3.43,g,h/f+.01,6.8,"curtain"),i.side(t-.25,3.5,g-h/f/2,.61,7,"white",d),i.side(t-.05,(7+o)/2,g,h/f+.01,o-7,"stone",d),i.side(t-.17,6.94,g,h/f+.01,.128,"white",Gn)}i.side(t-.26,9.16,a,-14.88,2.67,r);for(let u of[n-.02,s+.02])for(let g=0;g<3;g++){let x=t+c*(g+.5)/3;i.front(x,o*.5,u,c/3+.01,o,"towerGlass",15192268),i.front(x,6.82,u+(u<n?-.02:.02),c/3+.01,.23,"white",Gn)}if(r==="centre")for(let u of[-1,1])i.q(l,o+4.89,a+u*h/4,c,0,0,0,9.8,u*h/2,"white",13075046),i.q(t-.13,o+4.8,a+u*h/4,0,9.8,u*h/2,0,-.28,0,"white",16761226)}function au(){let i=[[At,208,e1],[At,51,t1],[At-7,76,n1],[Ze,157,s1]];for(let n of Xa){let[,,s,r]=n;i.push([(s+r)/2,(r-s)/2+132,o=>r1(o,n)])}let t=new Map,e=Qc(Dn);return(n,s)=>{let r=e(n,s);for(let[o,a,l]of i){if(Math.abs(s-o)>=a){t.delete(l);continue}if(!t.has(l)){let c=new Dn;l(c),t.set(l,c)}r.push(t.get(l))}return r}}var Ee=1843506,qa=11310501,o1=16759655,Zs=(i,t)=>(i%t+t)%t,Ya=[-735,255],ls=i=>Math.round((i+11)/64)*64-11,zr=i=>i%20>=10&&i%20<18;function lu(i,t=2,e=!1){let n=qc(t,i,e);if(n)return n;if(t>=70)return"\u68B3\u58EB\u5DF4\u5229\u9053";if(Math.abs(i-At)<80)return t>61?"\u5C16\u6771\u7AD9":t>21.5?"K11 MUSEA \xB7 \u4E2D\u5EAD":t>12?"K11 MUSEA \xB7 \u6D77\u65C1\u5165\u53E3":"\u661F\u5149\u5927\u9053 \xB7 K11 MUSEA";if(Math.abs(i-Ze)<64){let s=sh(t,i);if(s)return s;if(t<9&&Math.abs(i-Ze)<24)return"\u5929\u661F\u78BC\u982D"}return Math.abs(i-Wn)<43?"\u5C16\u6C99\u5480\u9418\u6A13":i>0?"\u661F\u5149\u5927\u9053":i>-95?"\u9999\u6E2F\u85DD\u8853\u9928":i>-400?"\u6587\u5316\u4E2D\u5FC3\u6D77\u65C1":i<-550?"\u6D77\u6E2F\u57CE":"\u5C16\u6C99\u5480\u6D77\u65C1"}function cu(i,t,e){i.box(t,.27,e,.23,.54,.23,Ee,3158085,7365237),i.box(t,2.35,e,.105,4.7,.105,Ee,4339275),i.front(t-.024,2.38,e+.058,.022,4.56,"white",9925225);for(let[n,s]of[[.58,.19],[3.8,.15],[4.45,.24],[4.56,.17]])i.box(t,n,e,s,.07,s,11432001,8542279);for(let n of[-1,1]){i.q(t+n*.36,4.51,e,.79*n,.34,0,0,-.075,0,"white",Ee),i.q(t+n*.36,4.26,e,.75*n,.73,0,0,-.058,0,"white",Ee);let s=t+n*.77;i.box(s,4.71,e,.49,.068,.49,Ee),i.box(s,4.46,e,.26,.415,.26,16772539,16765321,16770472),i.box(s,4.19,e,.32,.055,.32,Ee),i.front(s,4.445,e+.135,.196,.375,"white",16772540);for(let r of[-1,1])i.front(s+r*.134,4.48,e+.139,.019,.47,"white",8210994);i.front(s,4.46,e+.16,2.65,2.65,"halo",16748592,.95),i.side(s,4.46,e,2.45,2.45,"halo",16750388,.7)}i.floor(t+.8,.018,e,4.8,12,"lit",16755799,.69)}function a1(i,t,e,n,s){let r=Zs(-t-2,8),o=parseInt(hl[r][2].slice(1),16),a=17.7;t===-2&&(r=0);let l=2+Math.floor(n()*4),c=8;i.side(a,1.49,e,c,3,"glass"),i.side(a-.02,3.55,e,-c,1.18,"shop"+r);for(let m=0;m<l;m++)i.side(a+.1,10.2+m*12,e,8,12,"wall"+Math.abs(t)%2);let h=4.2+l*12;i.front(a+8.1,h*.5,e+4,16,h,"white",2104884),i.front(a+8.1,h*.5,e-4,16,h,"white",2696508),i.box(a-.61,2.91,e,1.28,.13,7.95,3745850,4727863,Ee),i.side(a-1.27,2.87,e,7.99,.063,"white",o);let f=a-2.55-n()*.9,d=e-.55,u=7.6+r%3*1.1,g=6.6+r%2*.9,x=2.45;(r===0||t===-2)&&(f=13.65,u=6.91,d=e-2.86),i.box(f,u,d,x+.08,g+.1,.24,2038061,6501188),i.front(f,u,d+.128,x,g,"sign"+r),i.front(f,u,d-.128,-x,g,"sign"+r),i.front(f,u,d+.15,x*2.7,g*1.6,"halo",o,.41);for(let m of[-1,1])i.box((f+a)*.5,u+m*g*.4,d,a-f,.11,.13,Ee);if(i.floor(13.3,.019,e,7,14,"lit",o,.89),i.floor(16,.02,e,3.2,8,"lit",16757851,.7),!!s){i.box(a-.06,1.43,e+3.85,.36,2.87,.3,Ee,4994628),i.side(a-1.33,2.75,e,7.7,.09,"white",16769183),i.side(a-.13,1.73,e-1.85,-1.1,2.04,"sign"+Zs(r+3,8));for(let m=0;m<4;m++)i.side(a-.06,1.4,e+m*2-3,.075,2.8,"white",1052447),r%3===0&&(i.side(a-1.22,2.45,e+m*2-3,.41,.58,"dot",16730148),i.front(a-1.22,2.45,e+m*2-3,.41,.58,"dot",16733991),i.side(a-1.3,2.45,e+m*2-3,1.6,1.6,"halo",16732712,.9));for(let m=0;m<3;m++)i.box(a-.24,4.19+m*3.92,e,.55,.13,7.9,Ee,6901858,6243925),i.side(a-.53,4.27+m*3.92,e,7.9,.038,"white",15764842);i.box(a-.91,.53,e+2.9,.7,1.06,1.1,2303287,4533049),i.side(a-1.28,.55,e+2.9,-1,.94,"shop"+r)}}function l1(i,t,e){i.box(t,1.7,e,.09,3.4,.09,6709621,4670038),i.box(t,2.66,e,.46,1.3,.4,790814);for(let n=0;n<3;n++)i.front(t,3.08-n*.42,e+.21,.34,.34,"dot",2697277),i.box(t,3.28-n*.42,e+.21,.42,.05,.32,Ee);i.box(t,1.1,e,.21,.33,.22,16100135,16759594),i.box(t,1.83,e,.31,.48,.4,1513511)}function c1(i,t){i.box(1.28,.48,t,.59,.09,2.4,7419974,8864047,13599059);for(let e=0;e<3;e++)i.box(.98,.62+e*.13,t,.055,.105,2.41,7747116,10703170,13341531);for(let e of[1,-1])i.box(1.27,.24,t+e,.51,.5,.085,Ee),i.box(.95,.66,t+e,.1,.6,.08,Ee);i.floor(1.27,.023,t,2.6,4.5,"shade",16777215,.9)}var Br=[-496,-624],Or=i=>Br.some(t=>Math.abs(t-i)<15.64);function h1(i,t){for(let e=0;e<3;e++)for(let n=0;n<8;n++)i.floor(-1.8-e*3.6,0,t-14+4*n,3.61,4.01,"walk",15522510);for(let e of[-1,1]){i.front(-5.4,-.8,t+16*e,10.82,1.61,"white",2237237);for(let n of[.28,.59,.96])i.front(-5.4,n,t+e*16,10.8,.066,"white",Ee);for(let n=1;n<=6;n++)i.box(-1.79*n,.5,t+e*16,.1,1,.1,Ee);cu(i,-10.46,t+15.7*e)}for(let e of[.28,.59,.96])i.side(-10.7,e,t,32,.074,"white",Ee);for(let e=-7;e<=7;e++)i.box(-10.7,.5,t+e*2,.112,1,.112,Ee);if(i.side(-10.78,-.8,t,32,1.61,"white",2302520),t===Ze){i.box(-5.56,3.43,t,9.47,.56,21.3,2446409,2246208,4752513);for(let e=0;e<4;e++)i.box(-5.56,3.82+e*.21,t,9.51-1.29*e,.22,21.1-1.28*e,5339244,3297884);for(let e of[-1,1]){for(let n=-2;n<=2;n++)i.box(-5.54+e*3.88,1.61,t+n*4.9,.27,3.23,.29,12374217,7636099),i.front(-5.54+e*3.88,2.7,t+n*4.9+.26,.35,.4,"dot",16767863),i.front(-5.54+e*3.88,2.7,t+n*4.9+.32,2,2,"halo",16749117,.74);i.front(-5.56,3.41,t+e*10.73,e*6.16,1.3,"pier"),i.side(-.71,3.41,t,6.16,1.3,"pier")}i.floor(-5.54,.022,t,10,21,"lit",16760433,.58)}else{for(let e of[-1,1])for(let n of[-1,1]){let s=-5+e*3.4,r=t+n*7;i.box(s,.48,r,1.65,.96,1.65,6373461,3418948,2179391),i.front(s,3.21,r,5,5,"tree"),i.side(s,3.21,r,5,5,"tree")}for(let e=0;e<3;e++)i.box(-5.35,.16+e*.295,t,6-e*1.42,.33,6-e*1.42,5980765,4666705,15114095);for(let e=0;e<17;e++){let n=e*pe/17,s=-5.35+Math.cos(n)*1.74,r=t+Math.sin(n)*1.74,o=.98+2*Math.cos(n)**2;i.box(s,.84+o*.5,r,.13,o,.13,16760414,16736567,16772502),i.front(s,.85+o,r,1.88,1.88,"halo",16736537,.9)}}}function f1(i,t){let e=new Dn,n=i*32,s=n+16,r=ke(i*193+102);for(let l of[1.875,5.625,16.1+Qe])for(let c=0;c<8;c++)e.floor(l,0,n+2+c*4,l>16?3.21:3.753,4.005,"walk",l>16?13021647:14015226);for(let l=0;l<8;l++)for(let c=0;c<4;c++){let h=11.5+l*8,f=n+4+c*8;h>25&&h<57&&f>64&&f<224||e.floor(h,0,f,8.009,8.009,"stone",l<2?12234938:10984876)}let o=e.len;for(let l=0;l<4;l++)e.floor(11,.001,n+l*8+4,7.01,8.012,"road"),e.floor(11,.009,n+l*8+4,.126,3.65,"white",15195601);for(let l of[7.53,14.47]){e.floor(l,.005,s,.14,32,"white",11968673);for(let c=0;c<2;c++)e.floor(l+(l<10?1:-1)*(.26+c*.16),.007,s,.092,32,"white",16757302)}for(let l=o;l<e.len;l++)e.faces[l][0]+=Qe;if(Br.includes(s))h1(e,s);else{e.floor(.21,.008,s,.39,32,"white",7762314),e.side(.035,.083,s,32,.165,"white",Ee);for(let l=0;l<3;l++){let c=[.26,.57,.96][l];e.side(.113,c,s,32,l===2?.079:.038,"white",2236987),e.floor(.1,c+.027,s,.068,32,"white",13732965),e.side(.114,c+.031,s,32,.014,"white",15316087)}for(let l=0;l<16;l++){let c=n+2*l;e.box(.1,.5,c,.105,1,.105,Ee,3749961,qa),t&&e.box(.1,.135,c,.18,.27,.18,Ee)}}let a=e.len;for(let l=0;l<4;l++){let c=n+l*8+4;c<-508&&c>-592?(e.side(17.7,2.38,c,8.01,4.8,"glass",10793149),e.side(17.7,6.5,c,8.01,3.52,"curtain",10469076),e.box(17.69,8.34,c,.35,.27,8.01,qa,14471100),e.box(17.69,4.74,c,.33,.13,8.01,qa,16771261)):a1(e,i*4+l,c,r,t)}for(let l=a;l<e.len;l++)e.faces[l][0]+=Qe;for(let l=0;l<2;l++){let c=n+l*16+10;(n<64||n>=224||l===0&&i!==4)&&cu(e,.52,c);let h=n+l*16+2;h<-640&&h>-694||Math.abs(h-At)<76||Math.abs(h-Ze)<48||Math.abs(h-Wn)<40||(e.box(6.73,.29,h,1.12,.58,2.83,4670035,3749191,6120034),e.box(6.73,1.79,h,.23,3.1,.27,2760490,3285299),e.front(6.73,4.53,h,5.65,5.1,"tree"),e.side(6.73,4.53,h,5.4,5.1,"tree"),t&&(e.q(6.73,4.41,h,3.6,0,3.6,0,-4.88,0,"tree",15713469),e.floor(6.2,.025,h,5,8,"shade",16777215,.75)))}if(Br.includes(s)||c1(e,n+5),Zs(i,2)===1){let l=e.len,c=n+21;for(let h=0;h<10;h++)e.floor(8.115+h*.64,.021,c,.34,3.7,"white",16760126);for(let h of[1,-1])e.floor(11+h*1.73,.025,c+h*3,3.34,.23,"white",16048574);for(let h of[7.12,14.88])l1(e,h,c+2.13);if(e.box(6.95,3.86,c+2.13,.071,1.12,.08,11049115),e.front(6.76,4.12,c+2.23,1.92,.66,"street"),t)for(let h of[7.09,14.91])for(let f=0;f<6;f++)e.floor(h,.016,c-1.45+f*.52,.62,.42,"white",14128693);for(let h=l;h<e.len;h++)e.faces[h][0]+=Qe}return e}function u1(i,t){let n=i.len;i.box(16,12,t,4.14,24,4.14,11163970,6830153,5386812);for(let s of[-1,1]){for(let r=0;r<6;r++)i.front(16,r*4+2,t+2.074*s,4.14,4.001,"brick"),i.side(16+2.074*s,r*4+2,t,4.14,4.001,"brick",13215168);i.front(16,2.25,t+2.105*s,1.46,2.41,"white",4662840),i.side(16+2.105*s,2.25,t,1.46,2.41,"white",4662840)}for(let s of[-1,1])for(let r of[-1,1])i.box(16+1.97*s,11.8,t+1.97*r,.42,23.6,.42,15381371,9786455);for(let s of[.7,3.92,16.2,16.8,21.6,23.8])i.box(16,s,t,4.64,.37,4.64,15705961,11297877,16760178);for(let s of[-1,1]){i.front(16,19.14,t+2.1*s,3.28*s,3.28,"clock"),i.side(16+2.1*s,19.14,t,-s*3.28,3.28,"clock");for(let r of[-1,0,1])i.front(16+r*.86,10.41,t+2.09*s,.48,8.24,"white",4399676),i.side(16+2.09*s,10.41,t+r*.86,.48,8.24,"white",5712954)}i.box(16,25.2,t,3.49,2.68,3.49,16765819,15960657);for(let s=0;s<5;s++)i.box(16,26.66+s*.26,t,4.57-.74*s,.28,4.57-.74*s,2503497,1850443);i.box(16,29,t,.083,4,.083,qa),i.front(16,23,t+2.43,10,14,"halo",16746291,.68);for(let s=n;s<i.len;s++){let r=i.faces[s];for(let o=0;o<9;o++)r[o]=(r[o]-(o===0?16:o===2?t:0))*1.42+(o===0?16:o===2?t:0)}}function hu(){let i=new Map,t=new Dn,e=new Dn,n=au();u1(t,Wn);for(let s of[-737,257])e.box(40,.56,s,80,1.12,.5,Ee),e.front(9,3,s,20,7,"tree");return(s,r,o)=>{let a=Math.floor(r/32),l=n(s,r);for(let c=a-4;c<=a+4;c++){if(c<-23||c>7)continue;let h=(c+.5)*32-r,f=Math.abs(a-c)<=1;if(Math.abs(h)>138||!f&&-h*Math.cos(o)<-35)continue;let d=c+"_"+f;i.has(d)||i.set(d,f1(c,f)),l.push(i.get(d))}for(let c of i.keys())Math.abs(parseInt(c)-a)>5&&i.delete(c);return Math.abs(r-Wn)<157&&l.push(t),(r>120||r<-605)&&l.push(e),l}}function fu(i,t,e,n){let s=i.len,r=zr(e),o=e%20>=8&&e%20<10;for(let a=-1;a<=1;a++){let l=ls(t)+a*64+2.13;for(let c of[7.12,14.88]){let h=r?3.08:o?2.66:2.24,f=r?16724e3:o?16759078:1900429;for(let d of[-1,1])i.front(c,h,l+.215*d,.34,.34,"dot",f),i.front(c,1.83,l+.21*d,.33,.35,"man"+ +r);i.sprite(c,h,l,.96,.96,n,"halo",f,.94),i.side(c+(c<10?.166:-.166),1.83,l,.36,.4,"man"+ +r),i.floor(c,.03,l,1.55,4,"lit",f,.82)}}for(let a=s;a<i.len;a++)i.faces[a][0]+=Qe}function uu(i,t,e){for(let n=-1;n<=1;n++){let s=Math.round((t+48)/175)+n,r=-25.5+Math.sin(e*.054+s)*5,o=s*175-48+Math.sin(e*.057+s)*7,a=.18*Math.sin(1.62*e+s)-.84;i.box(r,a,o,12,1.23,3.34,4529709,2104876,16756576),i.front(r,a+.29,o+1.72,12,.11,"white",o1),i.box(r+.6,a+1.22,o,7.6,1.5,2.9,6697256,Ee);for(let l=-3;l<=3;l++)i.front(r+.5+l,a+1.24,o+1.46,.82,.8,"white",16762472);for(let l of[-1,0,1]){let c=l===0?10.5:l===1?7.5:6,h=r+l*4;i.box(h-1,a+c*.5+1.5,o,.112,c,.12,Ee),i.front(h,a+c*.5+1.72,o+.04,c*.56,c,"sail"),i.front(h,a+c*.5+1.75,o+.07,c,c,"halo",16721163,.52)}i.front(r,a-1.99,o+.4,14,3,"lit",16470828,.73)}for(let n=-1;n<=1;n++){let s=t-Zs(e*2.16+t+110,300)+150-n*300,r=-66,o=.16*Math.sin(e*1.8)-.5;i.box(r,o,s,7,2.37,26,1070934,1140053,16244671),i.box(r,o+2.39,s,6.75,2.51,24,16375466,16375486),i.box(r,o+3.77,s,7.57,.25,26,2442047),i.box(r,o+4.27,s,2,1.9,2,2435129);for(let a=-7;a<=7;a++)i.side(r+3.39,o+2.61,s+a*1.51,1.19,1.38,"white",a%3?16760153:3683392)}}function du(){let i=Array.from({length:36},(t,e)=>({z:e%2?e*32-735:e*32-730,dir:e%2?-1:1,bus:e%5===0}));return(t,e,n,s)=>{for(let r of i){let{dir:o,bus:a}=r,l=Qe+(o===1?12.65:9.34),c=a?10:4.47,h=(ls(r.z)-r.z)*o,f=3.63+c/2,d=s*7.2;n%20>=8&&h>=f-.001&&(d=Math.min(d,Math.max(0,h-f))),r.z+=o*d,r.z>328&&(r.z-=1152),r.z<-824&&(r.z+=1152);let u=r.z;if(Math.abs(u-e)>91)continue;let g=a?2.5:1.79;if(t.floor(l,.031,u,g*1.85,c*1.36,"shade",16777215,.98),a){t.box(l,2.21,u,g,3.92,c,12004904,11545636,16568709);for(let x of[-1,1]){t.side(l+x*1.26,1.99,u,10,.29,"white",16762730);for(let m=0;m<6;m++)for(let p of[1.49,3.19])t.side(l+x*1.26,p,u+m*1.5-3.75,1.36,1.01,"white",m%2?2237495:4733256);t.front(l,3.19,u+x*5.01,2.31,1.32,"white",2104626),t.front(l,1.52,u+x*5.01,2.31,1.35,"white",1381931)}t.front(l,2.19,u+o*5.04,o*2.25,.48,"route")}else{t.box(l,.57,u,g,.63,c,13509156,11869477,15940145),t.box(l,1.12,u-.05,1.62,.57,2.54,2238265,2039858),t.box(l,1.44,u-.05,1.69,.1,2.65,14999250,13155794,16444644);for(let x of[-1,1])t.side(l+x*.904,.614,u,.66*x,.33,"cab"),t.side(l+x*.816,1.14,u,.1,.55,"white",14538189),t.front(l,1.583,u+x*.17,.55*x,.2,"taxi")}for(let x of[-1,1]){for(let m of[-1,1])t.side(l+x*(g*.5+.02),.33,u+m*c*.31,.68,.68,"dot",1315878);for(let m of[-1,1]){let p=m===o?16773046:16720396,w=l+x*g*.35,v=u+m*(c/2+.04);t.front(w,.61,v,.34,.175,"white",p),t.front(w,.61,v+m*.025,1.53,1.42,"halo",p,.88),t.floor(w,.04,v+1.04*m,.95,4.1,"lit",p,.78)}}t.front(l,.45,u+c*.5+.06,.47,.17,"white",o===1?16774875:16761910)}}}function Ac(i,t,e){let n=i.x,s=i.z;function r(l,c){if(i.roof)return Fr(l,c,!0);if(s>-645&&c<=-645&&Math.abs(l-28)<7.55)return!1;if(l<.48&&!Or(c))return!0;if(l<.48){if(Math.abs(c-Ze)<11&&Math.abs(Math.abs(l+5.54)-3.88)<.42&&Math.abs(c-Ze-Math.round((c-Ze)/4.9)*4.9)<.43)return!0;for(let d of[-624])if(Math.abs(c-d)<3.32&&Math.abs(l+5.35)<3.32||Math.abs(Math.abs(c-d)-7)<1.14&&Math.abs(Math.abs(l+5)-3.4)<1.14)return!0}if(Fr(l,c))return!0;let h=Math.round((c-2)/16)*16+2;if(!(h<-640&&h>-694)&&Math.abs(l-6.73)<.81&&Math.abs(c-h)<1.74&&Math.abs(h-At)>=76&&Math.abs(h-Ze)>=48&&Math.abs(h-Wn)>=40)return!0;let f=Math.round((c-10)/16)*16+10;return l>.12&&l<.9&&Math.abs(c-f)<.4&&(f<64||f>=224||Zs(f,32)===10&&Math.floor(f/32)!==4)||l<1.93&&Math.abs(Zs(c+11,32)-16)<1.54&&!Or(c)||Math.abs(c-ls(c)-2.13)<.46&&(Math.abs(l-Qe-7.12)<.5||Math.abs(l-Qe-14.88)<.5)}let o=_e(n+t,i.roof?-20:Or(s)?-10.11:.48,Qe+15.95),a=_e(s+e,...Ya);return r(o,s)||(i.x=o),r(i.x,a)||(i.z=a),i.roof=ms(i.x,i.z,i.roof),Math.hypot(i.x-n,i.z-s)}var d1=2*Math.PI;function kr(i,t){let e=0;return{legs:i.map(([s,r,o],a)=>{let[l,c]=i[(a+1)%i.length],h=l-s,f=c-r,d=Math.hypot(h,f),u=d/(o||t),g={x:s,z:r,dx:h,dz:f,belt:o,length:d,time:u,start:e,angle:Math.atan2(h,f)};return e+=u+.86,g}),duration:e}}function Za(i,t){let{legs:e,duration:n}=i.path,s=(t+i.offset)%n;for(let r=0;r<e.length;r++){let o=e[r],a=s-o.start;if(a>=o.time+.86&&r<e.length-1)continue;let l=Math.min(1,a/o.time);if(i.x=o.x+l*o.dx,i.z=o.z+l*o.dz,i.angle=o.angle,i.pose=o.belt?"ride":null,a>=o.time){let h=e[(r+1)%e.length].angle-o.angle,f=(a-o.time)/.86;i.angle+=Math.atan2(Math.sin(h),Math.cos(h))*f*f*(3-2*f),i.pose="turn"}let c=Math.max(1,Math.round(o.length/(1.16*i.s)));i.phase=l*c*d1,i.reach=o.length/(4*c*i.s);return}}function p1(){let i=ke(1956),t=[];function e(o,a,l,c,h=null){let f=t.length+80,d=Ir({u:o,d:a,angle:c,pose:l,route:h,s:.92+i()*.12,phase:i()*6,offset:i()*120,speed:.86+i()*.57},f);if(d.look%2===0&&(d.s*=.955),h)if(h.escalator)d.path=r,d.offset=r.duration*h.slot/6;else{let u=[h.low,h.high].map(g=>h.axis==="d"?[28+o,-554-g]:[28+g,-554-a]);d.path=kr(u,d.speed)}return t.push(d),d}function n(o,a,l,c,h=!1){let f=Math.atan2(l-o,a-c);e(o,a,"photo",f),e(l,c,h?"relax":"model",f+Math.PI),h&&e(l+.61*Math.cos(f),c+.61*Math.sin(f),"model",f+Math.PI+.25)}n(-4.46,-11.6,-3.34,-7.7,!0),n(-4.86,-21.1,-3.6,-17.7,!0),n(4.67,-20.8,3.67,-17.6),n(5.42,-10.9,4.32,-7.3),n(9,-6.56,9.44,-1.62,!0),n(-10,-6,-9,-1.71),n(-1.66,1.6,-2.38,4.1),n(4.16,22,6.39,24.8);for(let[o,a,l]of[[-7.9,-4,2.8],[2.78,-3.6,3.4],[-6.14,-12.6,2.4],[12,-10,3.65],[-9.2,12.6,.27],[7.65,12.74,-.31]])e(o,a,"photo",l);let s=[-7.92,-4.74,-1.31,1.25,2.59,4.7,7.62,-7.04,-4.09,-2.05,1.94,3.26,5.32];for(let[o,a]of s.entries()){let l=e(a,0,null,0,{axis:"d",low:-14,high:Math.abs(a)<2.1?31:14.1});l.offset=o*4.23+1.13}let r=kr([[41,-553,.63],[41,-554-10.82],[43,-554-10.82,.63],[43,-553]],1.12);for(let o=0;o<6;o++)e(13,0,null,0,{escalator:!0,slot:o});for(let o=0;o<27;o++){let a=(o*7%27-13)*.59;e(a,0,null,0,{axis:"d",low:16.32,high:77.1})}for(let o=0;o<7;o++)e((o%2?1:-1)*9.18,19+o*8,"idle",o%2?1.57:-1.57);for(let o of[-5.45,-3.68,-1.57,1.51,3.84,5.91])e(o,0,null,0,{axis:"d",low:72,high:99});n(-41.4,111.5,-45.55,111,!0),n(-39.8,117.5,-44.26,117.7,!0),n(-38.56,107,-43.32,105.88),n(-44.24,127.19,-45.63,132.32),n(-24.1,127.7,-23.89,132,!0),n(-8.69,128.2,-9.42,132);for(let[o,a,l]of[[-44.11,114,-1.53],[-46.78,119,-1.42],[-46,109,-1.68],[-45.8,123.4,-1.24],[-46.46,101,-1.73],[-46,96,-2.37],[-40.1,132.18,-2.93],[-17,132,3.33],[-30,132.6,3.67],[-35.1,132,3.2],[-14,93,-.26]])e(o,a,"photo",l);for(let o=0;o<14;o++)e(0,[97,99,108,110,115,120,128][o%7]+(o<7?-.35:.35),null,0,{axis:"u",low:-36.52,high:15});return t}function pu(){let i=p1();return(t,e,n)=>{let s=-554-e.z;if(s<-62||s>172)return;let r=Math.abs(s-15),o=Math.sin(e.yaw),a=-Math.cos(e.yaw);for(let l of i){l.path?Za(l,n):(l.x=28+l.u,l.z=-554-l.d);let c=l.x-28,h=-554-l.z;Math.abs(c)<3.32&&(r=Math.min(r,Math.abs(h-15)));let f=l.x-e.x,d=l.z-e.z,u=f*f+d*d;u>1764||u<.25||f*o+d*a<-.62||h>=91&&!e.roof&&s>91||Math.abs(s-h)>36||s>17&&s<75&&h<0||(l.base=$r(l.x,l.z,h>=91),Pr(t,l,Math.sqrt(u),Math.atan2(f,-d),n))}if(Math.abs(s-15)<44)for(let[l,c]of[[-6.66,1.95],[0,3.64],[6.66,1.95]]){let h=_e((5.1-(l===0?r:Math.abs(s-15)))*.34);for(let f of[-1,1])for(let d=0;d<2;d++){let u=c*.5,g=d+.5+h*(1.99-d*.86),x=28+l+u*f*g,m=-569+.13+.056*d-.18*(l===0);t.front(x,3.84+1.92,m,u,3.8,"glazing",12837878,.59),t.front(x-f*(u/2-.024),3.84+1.92,m+.015,.052,3.87,"railLight",15517834),t.front(x,3.84+1.37,m+.012,u,.043,"white",16775647,.76)}}}}var Cc=["\u5629\uFF0C\u500B\u6D77\u666F\u597D\u649A\u975A\uFF01","\u4EC6\u8857\uFF0C\u5C3E\u73ED\u8239\u8D70\u5497\uFF01","\u5582\uFF0C\u4ECA\u665A\u98DF\u54A9\u597D\uFF1F","\u884C\u6162\u5572\u5566\uFF0C\u7B49\u57CB\u6211\u5440\uFF01","\u5C4C\uFF0C\u53C8\u843D\u96E8\uFF1F","\u5F71\u5F35\u76F8\u5148\u5566\uFF01","\u771F\u4FC2\u597D\u9B3C\u591A\u4EBA\u3002","\u6709\u5187\u4EBA\u60F3\u98DF\u9B5A\u86CB\u5440\uFF1F","\u524D\u9762\u8F49\u5DE6\u5C31\u4FC2\u78BC\u982D\u5587\u3002","\u75F4\u7DDA\uFF0C\u67B6\u8ECA\u5481\u649A\u5FEB\uFF01","\u904E\u5497\u99AC\u8DEF\u5148\u8B1B\u5566\u3002","\u98DF\u7897\u96F2\u541E\u9EB5\u5148\u3002"];function m1(){let i=ke(187),t=[];for(let s=0;s<20;s++){let r={x:[2.28,3.45,4.69,5.45,8.83][s%5]+(i()-.5)*.32,dir:s%2?1:-1,s:.86+.16*i(),phase:i()*5,z:(s/20-.5)*102+(i()-.5)*4,style:s%4,speed:.89+i()*.6};t.push(Ir(r,s))}Object.assign(t[8],{z:-6.8,x:4.52,dir:-1,style:1,top:16749641}),Object.assign(t[9],{z:-9.6,x:2.16,dir:1,style:0,top:14640752}),t[10].z=46;for(let s of t)s.lane=s.x;let e=[];function n(s,r=0,o=!1,a=.87+i()*.57){let l=e.length;e.push(Ir({s:.88+i()*.16,path:kr(s,a),offset:i()*58,base:r,indoor:o},l+24))}for(let s=0;s<6;s++){let r=26+s*5.9;n([[r,At-8],[r,At+8]],1.8,!0),n([-507,-479].map(o=>Tn.point(En(s)+.53,o)),.128,!1,.72+i()*.35)}for(let s=0;s<12;s++){let r=[-2.38,-3.75,-7.76,-9.27][s%4]-.29*Math.floor(s/4);n([Ke.point(r,-5.2),Ke.point(r,r<-6?30:62)])}for(let s=0;s<9;s++){let r=[-2.67,-4.6,-6.82,-9.56][s%4]-.35*Math.floor(s/4);n([Ke.point(-28,r),Ke.point(12.6,r)])}for(let s of[4.4,9.45,12.14,14.7])n([Ke.point(s>11?-15.3:-20.3,s+1.2),Ke.point(-2.2,s)]);return{people:t,local:e}}function g1(i,t,e,n){let s=i.x,r=i.z;i.z+=t*i.dir*i.speed;let o=Math.abs(i.z-e)>53;o&&(i.z=Math.abs(i.z-e)>100?e+(n()-.5)*98:e-Math.sign(i.z-e)*(48+n()*5),i.dir=n()>.5?1:-1);let a=_e((34-Math.abs(i.z+475))/17),l=1.53+.49*(i.id%5);i.x=i.lane+(l-i.lane)*a*a*(3-2*a),o?i.angle=i.dir>0?0:Math.PI:t>0&&(i.angle=Math.atan2(i.x-s,i.z-r),i.phase+=Math.hypot(i.x-s,i.z-r)*2*Math.PI/(1.16*i.s))}function mu(){let{people:i,local:t}=m1(),e=pu(),n=ke(891),s,r=2,o=-1,a=-1;return(l,c,h,f,d,u)=>{e(l,c,h);let g,x=12;for(let m of t){if(Math.abs(c.z-m.path.legs[0].z)>116)continue;Za(m,h);let p=m.x-c.x,w=m.z-c.z,v=Math.hypot(p,w),y=p*Math.sin(c.yaw)-w*Math.cos(c.yaw);v<.56||v>46||y<-v*.14||m.indoor&&(c.x<11||c.x>67)||(Pr(l,m,v,Math.atan2(p,-w),h),v<x&&v>1.3&&y>v*.78&&(!m.indoor||c.x>22&&c.x<61)&&(x=v,g=m))}for(let m of i){g1(m,f,c.z,n);let p=m.x-c.x,w=m.z-c.z,v=Math.hypot(p,w);c.roof||c.x>10&&c.z<-568&&c.z>-645||v<.52||v>51||p*Math.sin(c.yaw)-w*Math.cos(c.yaw)<v*-.14||(Pr(l,m,v,Math.atan2(p,-w),h),v<x&&v>1.3&&p*Math.sin(c.yaw)-w*Math.cos(c.yaw)>v*.78&&(x=v,g=m))}if(d&&h>r&&g){s=g,o=h+3.4,r=h+6.5+n()*4;let m=(a+1+Math.floor(n()*(Cc.length-1)))%Cc.length;a<0&&(m=0),a=m,u(Cc[m],g)}else u(null,h<o?s:null)}}function gu(){let i,t,e,n,s=0,r=!1,o=[],a=0;function l(f,d,u,g,x="sine",m=0){let p=i.createOscillator(),w=i.createGain();if(p.type=x,p.frequency.value=d,w.gain.setValueAtTime(1e-5,f),w.gain.linearRampToValueAtTime(u,f+.004),w.gain.exponentialRampToValueAtTime(1e-5,f+g),p.connect(w),i.createStereoPanner){let v=i.createStereoPanner();v.pan.value=m,w.connect(v).connect(t)}else w.connect(t);p.start(f),p.stop(f+g+.01)}function c(){o=window.speechSynthesis?.getVoices().filter(f=>/^(zh[-_]HK|yue)/i.test(f.lang))||[]}function h(){let f=window.AudioContext||window.webkitAudioContext;if(!f)return;i=new f,t=i.createGain(),t.connect(i.destination),t.gain.value=.68;let d=i.createBuffer(1,i.sampleRate*4,i.sampleRate),u=d.getChannelData(0);for(let x=0;x<u.length;x++)u[x]=Math.random()-.5;let g=i.createBufferSource();g.buffer=d,g.loop=!0,e=i.createGain(),e.gain.value=.04,n=i.createBiquadFilter(),n.type="lowpass",n.frequency.value=1700,g.connect(n).connect(e).connect(t),g.start(),c(),window.speechSynthesis?.addEventListener("voiceschanged",c)}return{get active(){return r},set(f){return f&&!i&&h(),r=f&&!!i,r?(i.resume().catch(()=>{}),s=0):(i?.suspend(),window.speechSynthesis?.cancel()),r},speak(f,d){if(!d||!o.length||!r||!window.SpeechSynthesisUtterance)return;let u=new SpeechSynthesisUtterance(f);u.voice=o[Math.floor(Math.random()*o.length)],u.lang=u.voice.lang,u.volume=.49,u.rate=1.06,window.speechSynthesis.cancel(),window.speechSynthesis.speak(u)},tick(f,d,u){if(!r)return;let g=i.currentTime;e.gain.setTargetAtTime((.076+.032*Math.sin(d*1.38)+.012*Math.sin(d*3.4))/(1+Math.max(0,f.x)*.181),g,.21),n.frequency.setTargetAtTime(1300+720*Math.sin(d*1.38),g,.16);let x=Qe+(f.x>Qe+11?14.88:7.12)-f.x,m=ls(f.z)-f.z+2.13,p=Math.hypot(x,m);if(p<32&&s<g+.09){let w=zr(d),v=Math.max(s,g),y=.19/(1+p*p*.041),E=_e((x*Math.cos(f.yaw)+m*Math.sin(f.yaw))/(1+p),-.88,.88);l(v,w?1005:872,y,w?.093:.165,"sine",E),l(v,w?2019:1755,y*.44,.055,"sine",E),l(v,2540,y*.19,.026,"triangle",E),s=v+(w?.132:.88)}a+=u,a>.84+f.speed*.12&&(a=0,l(g,86+Math.random()*21,.076,.092,"triangle"))}}}var Pt=i=>document.getElementById(i);function Dc(i){let[,,t,e,n,s,r=!1]=i;if(i===_s&&innerWidth/innerHeight<.9){let[a,l]=Ke.point(-23.1,4.53);return{x:a,z:l,yaw:n,pitch:s,roof:r,speed:0}}let o=i===ps[0]?_e(11.5*innerHeight/innerWidth-17.6,0,8):0;return{x:t,z:e+o,yaw:n,pitch:s-o*.007,roof:r,speed:0}}var Ja=new URLSearchParams(window.location.search).get("start"),_u=Dc(ps[0]),x1={..._u},qn=Ec(),Xr=gu(),Uc=["quality","sens","voice","hints","debug"],tl=new Set,ja=Pt("panel"),Di=!1,Vr=!1,Hr=!1,vu=!1,el=!1,gn=0,Ks=0,Ka=0,$a=0,Rc=0,Js,cs,Xn=1,nl=0,vt=_u,Gr=Pt("city"),Ic=Pt("harbour"),Ui=Pt("stick"),Pc=Pt("stats"),yu="vh-night-position-2",Mu="vh-night-controls-1";function ui(){try{localStorage.setItem(yu,JSON.stringify({x:vt.x,z:vt.z,yaw:vt.yaw,pitch:vt.pitch,roof:vt.roof})),localStorage.setItem(Mu,JSON.stringify(Object.fromEntries([...Uc.map(i=>[i,Pt(i).type==="checkbox"?Pt(i).checked:Pt(i).value]),["muted",Hr]])))}catch{}}try{let i=JSON.parse(localStorage.getItem(yu)),t=JSON.parse(localStorage.getItem(Mu));if(!Ja&&i&&(!i.roof||ms(i.x,i.z,!0))&&i.z>=Ya[0]&&i.z<=Ya[1]&&i.x>=(i.roof&&ms(i.x,i.z,!0)?-20:Or(i.z)?-10.11:.48)&&i.x<=Qe+15.95&&!Fr(i.x,i.z,i.roof)&&isFinite(i.yaw)&&Math.abs(i.pitch)<1.4&&Object.assign(vt,i),Ja&&as[(+Ja+9)%10]&&Object.assign(vt,Dc(as[(+Ja+9)%10])),t){Hr=t.muted;for(let e of Uc)t[e]!=null&&(Pt(e)[Pt(e).type==="checkbox"?"checked":"value"]=t[e])}}catch{}var Wr=[0,0],Li,il,sl,xu=Array.from({length:20},()=>Pt("ticks").appendChild(document.createElement("span")));function qr(i){let t=Xr.set(i);Pt("muted").style.display=t?"none":"",Pt("loud").style.display=t?"":"none",Pt("sound").title=t?"\u975C\u97F3 (M)":"\u958B\u555F\u8072\u97F3 (M)",Pt("sound").setAttribute("aria-label",Pt("sound").title)}function $s(){Vr||(Vr=!0,Hr||qr(!0))}function rl(){Di=!1,tl.clear(),Li=null,sl=il=null,Wr=[0,0],Ui.firstElementChild.style.transform="",Pt("run").classList.remove("active")}var fs=Pt("places");function Lc(i){rl(),Object.assign(vt,Dc(as[i])),nl=0,fs.open?us():ui(),$s()}as.forEach(([i,t],e)=>{let n=document.createElement("button");n.innerHTML="<b>"+(e===9?"0":String(e+1).padStart(2,"0"))+"</b><span><strong>"+i+"</strong><small>"+t+"</small></span>",n.onclick=()=>Lc(e),Pt("spots").appendChild(n)});Pt("go").onclick=Pt("radar").onclick=()=>Qa(fs);Pt("back").onclick=us;fs.oncancel=i=>{i.preventDefault(),us()};function Qa(i=ja){rl(),vu=Xr.active,qr(!1),el=!0,ui(),i.showModal()}function us(){fs.open&&fs.close(),ja.open&&ja.close(),el=!1,vu&&qr(!0),ui(),Ks=performance.now()}Pt("sound").onclick=()=>{Vr=!0,Hr=Xr.active,qr(!Hr),ui()};Pt("gear").onclick=()=>Qa();Pt("close").onclick=Pt("resume").onclick=us;ja.oncancel=i=>{i.preventDefault(),us()};Pt("reset").onclick=()=>{Object.assign(vt,x1),nl=0,us()};Pt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Pt("full").hidden=!0}};document.fullscreenEnabled||(Pt("full").hidden=!0);document.addEventListener("fullscreenchange",()=>{Pt("full").title=document.fullscreenElement?"\u96E2\u958B\u5168\u87A2\u5E55":"\u5168\u87A2\u5E55"});function _1(i,t){let e=Number(Pt("sens").value)*27e-6;vt.yaw+=i*e,vt.pitch=_e(vt.pitch-t*e,-1.2,1.13)}Gr.onpointerdown=i=>{$s(),Gr.setPointerCapture(i.pointerId),Li={id:i.pointerId,x:i.clientX,y:i.clientY}};Gr.onpointermove=i=>{Li?.id===i.pointerId&&(_1(i.clientX-Li.x,i.clientY-Li.y),Li.x=i.clientX,Li.y=i.clientY)};Gr.onlostpointercapture=()=>Li=null;function Su(i){let t=Ui.getBoundingClientRect(),e=i.clientX-t.x-t.width/2,n=i.clientY-t.y-t.height/2,s=t.width*.314,r=Math.max(s,Math.hypot(e,n));Wr=[e/r,-n/r],Ui.firstElementChild.style.transform="translate("+e/r*s+"px,"+n/r*s+"px)"}Ui.onpointerdown=i=>{$s(),il=i.pointerId,Ui.setPointerCapture(i.pointerId),Su(i)};Ui.onpointermove=i=>{i.pointerId===il&&Su(i)};Ui.onlostpointercapture=()=>{il=null,Wr=[0,0],Ui.firstElementChild.style.transform=""};Pt("run").onpointerdown=i=>{$s(),Pt("run").setPointerCapture(i.pointerId),sl=i.pointerId,Pt("run").classList.add("active")};Pt("run").onlostpointercapture=()=>{sl=null,Pt("run").classList.remove("active")};window.addEventListener("keydown",i=>{if(i.altKey||i.metaKey||i.ctrlKey||i.repeat)return;if(el){i.code==="KeyP"||i.code==="KeyG"?us():fs.open&&/^Digit[0-9]$/.test(i.code)&&Lc((+i.code[5]+9)%10);return}if(i.code==="KeyG"){Qa(fs);return}if(/^Digit[0-9]$/.test(i.code)){Lc((+i.code[5]+9)%10);return}let t=i.code;if(t==="KeyP"||t==="Escape"){Qa();return}t==="KeyR"&&($s(),Di=!Di),["KeyW","KeyS"].includes(t)&&(Di=!1),t==="KeyM"&&Pt("sound").click(),t==="KeyF"&&Pt("full").click(),t==="KeyH"&&(Pt("hud").hidden=!Pt("hud").hidden),(t.startsWith("Arrow")||["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(t))&&($s(),i.preventDefault(),tl.add(t))});window.addEventListener("keyup",i=>tl.delete(i.code));window.addEventListener("blur",()=>{rl(),ui()});window.addEventListener("pagehide",ui);document.addEventListener("visibilitychange",()=>{document.hidden?(rl(),ui(),qr(!1),Vr=!1):Ks=performance.now()});function v1(i){let t=g=>+tl.has(g);vt.yaw+=(t("ArrowRight")-t("ArrowLeft"))*i*1.69,vt.pitch=_e(vt.pitch+(t("ArrowUp")-t("ArrowDown"))*i*1.21,-1.2,1.13);let e=t("KeyD")-t("KeyA")+Wr[0],n=t("KeyW")-t("KeyS")+Wr[1];Di&&(n=1);let s=Math.hypot(e,n),r=Di||sl!=null||t("ShiftLeft")||t("ShiftRight"),o=(r?40/3.6:2.16)*Math.min(1,s);if(vt.speed+=_e(o-vt.speed,-i*26,i*15),s===0)return vt.speed=0,0;let a=Math.sin(vt.yaw),l=Math.cos(vt.yaw),c=vt.speed*i/s,h=(n*a+e*l)*c,f=(-n*l+e*a)*c,d=Math.ceil(Math.hypot(h,f)/.2),u=0;for(let g=0;g<d;g++)u+=Ac(vt,h/d,f/d);return Di&&u<1e-4&&(Di=!1),nl+=u*(r?2.4:3.9),u}var y1=Pt("map").getContext("2d");function M1(){let i=y1;i.clearRect(0,0,360,360),i.save(),i.translate(180,180),qt(i,"#0d1624cf",0,0,178),i.strokeStyle="#ffffff88",i.lineWidth=2,i.stroke(),i.beginPath(),i.arc(0,0,169,0,pe),i.clip(),i.rotate(-vt.yaw+.14),i.scale(3.42,3.42),i.translate(-vt.x,0),P(i,"#14495e",-100,-100,100,200);for(let o=0;o<3;o++)we(i,"#25758a",.65,-4-o*6,-100,-4-o*6,100);P(i,"#59626c",0,-100,150,200),we(i,"#a3c5c5",.85,0,-100,0,100),P(i,"#7e8891",1,-100,9,200),P(i,"#354050",81,-100,66,200),P(i,"#b4b6b9",71.5,-100,7,200);for(let[o,a,l,c]of Xa)P(i,"#2d3844",o,l-vt.z,a-o,c-l);let t=At-vt.z;P(i,"#2b3542",19,t-80,42,160),P(i,"#9f8a76",13,t-7.8,53,15.6),P(i,"#7e705f",22,t-11,39,22);for(let o=0;o<5;o++)for(let a of[13,62])P(i,"#efd29f",a+o*.85,t-7.8,.4,15.6);P(i,"#60cdc3",68,t-13,3,9),i.save(),Ke.map(i,vt.z),P(i,"#323747",0,0,cn,Kn),P(i,"#323747",14,-36,4,36),P(i,"#88aaa7",-24,-10,38,3.5),i.restore(),i.save(),Tn.map(i,vt.z);for(let o=0;o<6;o++)P(i,"#94c4ad",En(o)-1,Ze-23,2.2,43),qt(i,"#ffbf5c",En(o),Ze+20,1.14);i.restore(),P(i,"#dfba77",12.5,Wn-vt.z-3.5,7,7);for(let[o,a]of[[21,t],[69,t-9],[as[3][2],as[3][3]-vt.z],[_s[2],_s[3]-vt.z],[16,Wn-vt.z]])qt(i,"#142639",o,a,3),qt(i,"#ffc44f",o,a,1.78);let e=ls(vt.z)-vt.z;for(let o=-1;o<=1;o++)qt(i,zr(gn)?"#57fec4":"#fd8952",71,e+o*64,1.29);for(let o of Br){let a=o-vt.z;Math.abs(a)<62&&(P(i,"#747884",-10.8,a-16,12,32),qt(i,"#19263a",-5.35,a,3.15),qt(i,"#ffc247",-5.35,a,2.4))}let n=-554-vt.z;P(i,"#373644",10,n-91,54,91),P(i,"#b89566",17,n-79,22,64),P(i,"#728a77",-20,n-134,69,43);for(let[o,a,l]of[[0,24,12],[79,30,8]]){P(i,"#846a56",28-l,n-o-.4*a,2*l,a*.4);for(let c=0;c<a;c+=3)P(i,"#ffe4ab",28-l,n-o-.4*c,2*l,.45)}for(let[,,o,a]of ps)qt(i,"#1d2335",o,a-vt.z,3),qt(i,"#ffbf56",o,a-vt.z,1.9);i.restore(),i.save(),i.translate(180,180),i.rotate(.14),Ie(i,"#ffffff38",0,0,-53,-83,53,-83),Ie(i,"#fff9df",0,-29,-22,23,0,15,22,23),Ie(i,"#ff6824",0,-20,-14,16,0,10,14,16),i.restore();let s=180+145*Math.cos(.14-vt.yaw),r=180+145*Math.sin(.14-vt.yaw);qt(i,"#0e162ad9",s,r,19),i.fillStyle="white",i.textAlign="center",i.textBaseline="middle",i.font="bold 24px Barlow,Arial",i.fillText("N",s,r)}var hs=new V;function S1(i,t){let e=Pt("speech");if(i&&(e.textContent=i,Xr.speak(i,Pt("voice").checked)),!t){e.hidden=!0;return}hs.set(t.x,1.92*t.s+.18+(t.base||0),t.z).project(qn),e.hidden=hs.z>1||hs.z<0||Math.abs(hs.x)>.88||Math.abs(hs.y)>.85||Math.hypot(t.x-vt.x,t.z-vt.z)>16,e.hidden||(e.style.left=_e(innerWidth*(.5+hs.x*.5),99,innerWidth-99)+"px",e.style.top=(.5-hs.y*.5)*innerHeight+"px")}async function b1(){let i={};await Promise.all([["faces","visitors.webp"],["shops","boutiques.webp"],["island","skyline.webp"]].map(async([w,v])=>{let y=new Image;y.src=v;try{await y.decode(),i[w]=y}catch{console.warn("Texture fallback",v)}})),Gc(i);let t=eu(Gr,Ic,i.island),e=t.name.includes("CPU"),n=t.ocean,s=hu(),r=du(),o=mu(),a=new Dn(!e),l=!1,c=0,h="";function f(){let w=Pt("quality").value,v=w==="high"?e?18e5:38e5:w==="eco"?62e4:e?131e4:234e4;e&&w==="auto"&&l&&(v=4e5);let y=Math.min(devicePixelRatio,w==="high"?2:1.5,Math.sqrt(v/(innerWidth*innerHeight)))*(w==="auto"&&(!e||l)?Xn:1);Js=Math.round(innerWidth*y),cs=Math.round(innerHeight*y),e&&(Ic.width=Js,Ic.height=cs),t.resize(Js,cs),qn.aspect=Js/cs,qn.fov=qn.aspect<1?77:64,qn.updateProjectionMatrix()}function d(){Xn=1,f(),Pt("help").hidden=!Pt("hints").checked,Pc.hidden=!Pt("debug").checked,ui()}for(let w of Uc)Pt(w).onchange=d;d(),addEventListener("resize",f);let u=-1,g=-1,x=0,m=0;function p(w){if(requestAnimationFrame(p),el||document.hidden){Ks=w;return}let v=(w-Ks)*.001;if(v<(Pt("quality").value==="eco"?.031:.015))return;Ks=w;let y=Math.min(.15,v);gn+=y,Ka+=v,Rc++;let E=Yc(vt.x,vt.z);E&&Ac(vt,0,E*y);let I=v1(y),R=Math.min(40,Math.round(I/y*3.6));if(qn.position.set(vt.x,1.66+ru(vt.x,vt.z,vt.roof)+Math.sin(nl)*Math.min(.029,I*.75),vt.z),qn.rotation.set(vt.pitch,-vt.yaw,0,"YXZ"),qn.updateMatrixWorld(),e&&Pt("quality").value==="auto"){let U=[vt.x,vt.z,vt.pitch,vt.yaw].join(",");h!==U?(h=U,c=0,!l&&gn>.12&&(l=!0,f())):l&&(c+=y)>.21&&(l=!1,f())}let N=s(vt.x,vt.z,vt.yaw);a.clear(),fu(a,vt.z,gn,vt.yaw),uu(a,vt.z,gn),r(a,vt.z,gn,y),o(a,vt,gn,y,Vr,S1),Xr.tick(vt,gn,I);let b=performance.now();n(Js,cs,qn.projectionMatrix.elements[5]*cs*.5,vt.yaw,vt.pitch,gn);let M=Pt("quality").value,C=t.draw(qn,N,a,M==="high"||M==="auto"&&Xn>.84),D=performance.now()-b;if(R!==u){Pt("km").textContent=R;for(let U=0;U<xu.length;U++)xu[U].classList.toggle("on",U===0||R>U*2);u=R}if(gn-g>.065&&(M1(),g=gn,Pt("where").textContent=lu(vt.z,vt.x,vt.roof)),gn-x>4&&(x=gn,ui()),Ka>=1.3){if($a=Rc/Ka,Pc.hidden||(Pc.textContent=t.name+" \xB7 "+$a.toFixed()+" FPS \xB7 "+N.length+" \u5340 \xB7 "+(e?D.toFixed()+" ms":C)+" \xB7 "+Js+"\xD7"+cs),m++>0&&Pt("quality").value==="auto"){let U=Xn;$a<25&&Xn>.67&&(!e||l)&&(U=Math.max(.67,Xn-.09)),$a>(e?29:51)&&Xn<1&&!l&&(U=Math.min(1,Xn+.05)),U!==Xn&&(Xn=U,(!e||l)&&f())}Ka=0,Rc=0}}Ks=performance.now()-18,p(performance.now()),Pt("loader").remove()}b1().catch(i=>{Pt("loader").textContent="\u8F09\u5165\u5931\u6557 \xB7 "+i.message,console.error(i)});})();
