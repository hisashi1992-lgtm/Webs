import {house,houseWidth as width,depth,posts,trees} from './forecourt.js';
const stone=0xd1bcab,shade=0x756468,trim=0xa89d92,steel=0x35323b,ivory=0xffebcc;
const sides=[-1,1];

// Local +X points into the shops. The advertising pier is at the west end.
export function starHouse(b){
 const start=b.len;
 b.box(depth/2,24.1,width/2,depth,48.2,width,shade,0xbda998,stone);
 for(let i=0;i<6;i++){
  const z=5.4+i*10.8;
  for(let j=0;j<4;j++){
   b.side(-.035,12.4+j*10.18,z,-10.8,10.19,'starWindow',j%2?0xded4d1:0xefe5d9)
  }
 }
 for(let i=0;i<=12;i++){
  const z=.26+i*(width-.52)/12;
  b.box(-.18,27.75,z,.35,40.6,.53,shade,stone);
  b.side(-.362,27.7,z,.033,40.58,'white',ivory)
 }
 for(let d of sides){
  const z=d<0?-.03:width+.03;
  for(let k=0;k<4;k++)b.front(depth/2,12.4+k*10.18,z,d*depth,10.19,'starWindow',0xc0bbbb);
  for(let k=0;k<2;k++)b.front(depth/2,1.8+k*3.6,z,d*depth,3.61,'curtain',0x8cb0c6);
  b.front(depth/2,4.42,z+d*.025,d*depth,.96,'star')
 }
 // Projecting concrete soffit, joint lines, recessed lighting and corner banner.
 b.box(-1.56,7.15,33.37,3.28,1.02,62.86,shade,stone,trim);
 b.side(-3.22,6.74,33.37,62.85,.078,'white',shade);
 for(let i=0;i<22;i++){
  const z=2+i*2.94;
  b.side(-3.23,7.14,z,.023,.99,'white',trim);
  b.floor(-1.72,6.627,z,3.01,.048,'white',shade);
  b.floor(-2.28,6.61,z+1.3,.65,.65,'white',steel);
  b.floor(-2.28,6.6,z+1.3,.43,.43,'white',ivory);
  b.floor(-2.28,6.57,z+1.3,2.29,2.29,'halo',0xffcc84,.65);
  b.floor(-1.54,.037,z,6.5,5.9,'lit',0xffc383,.6)
 }
 b.box(-.34,10.73,1.4,.7,21.46,2.8,shade,trim);
 b.side(-.71,13.48,1.4,-2.78,11.35,'starBanner');
 b.side(-.72,5.38,1.4,-2.8,4.9,'white',0x3aa59e);
 b.side(-.74,4.25,1.4,-2.8,1.12,'beauty');
 b.side(-.73,1.56,1.4,-2.8,3.19,'pharmacy',0x85c2ae);
 b.side(-.77,1.56,1.4,-2.8,3.19,'glazing',0x5fb5a8,.73);
 for(let k=0;k<4;k++)b.box(-.78,1.55,.12+.86*k,.09,3.1,.048,steel);
 for(let k=0;k<3;k++)b.box(-.85,1.5*k+.09,1.4,.14,.09,2.79,trim);
 b.box(-.81,3.18,1.4,.22,.29,2.8,steel);
 b.side(-.97,3.16,1.4,2.74,.02,'white',ivory);
 b.box(-.82,4.93,.05,.28,1.8,3.97,steel,trim);
 b.side(-.98,4.93,.05,3.89,1.71,'white',0x242330);
 b.side(-1,4.99,.05,-3.77,.87,'arcade');
 b.side(-1,4.31,.05,-3.82,.5,'star');
 b.box(-.83,2.03,-1.69,.24,4.06,.24,shade,trim);
 b.floor(-.85,.03,2.1,6.2,9.1,'shade',0xffffff,.6);
 b.side(-.49,10.11,8.29,-4.24,.81,'star');
 for(let i=0;i<12;i++)b.side(-.44,7.97,2.7+i*5.4,7.9,2.73,'halo',0xffbb67,.27);
 // Lit slats and a recessed, three-step entrance at McDonald's.
 b.side(-.03,1.83,5.93,-5.85,3.5,'diner',0x967976);
 for(const z of [3.51,8.35]){
  b.box(-.79,3.33,z,1.58,6.66,.78,shade,0xb99073);
  for(let i=1;i<31;i++)b.side(-1.596,.21*i,z,.78,.016,'white',0x7d5945)
 }
 b.side(-1.11,5.23,5.94,-4.46,2.88,'arches');
 b.box(-1.39,3.53,5.94,.77,1.01,4.99,0x18181d);
 b.floor(-1.88,.052,5.94,5.7,6.91,'halo',0xff9149,.21);
 b.side(-1.791,3.52,5.94,-5,1.02,'mcd');
 b.floor(-1,3,5.95,1.87,4.45,'white',0xa61924);
 b.side(-.14,1.75,5.94,4.09,2.66,'glazing',0x675663,.46);
 for(const v of [4.15,5.18,6.83,7.81])b.box(-.2,1.78,v,.1,2.55,.085,steel);
 b.box(-.21,2.79,5.96,.11,.124,3.73,steel);
 b.side(-.29,1.66,4.61,-.88,.96,'arches');
 b.side(-.3,.96,4.61,.88,.4,'white',0x26222a);
 for(let j=0;j<3;j++){
  b.box(-1.24+.46*j,.083+.166*j,5.94,.46,.166,4.07,shade,0x716055,0xae9681);
  b.side(-1.48+.46*j,.164+j*.166,5.94,4.07,.017,'white',ivory)
 }
 b.box(-.72,1.05,7.39,.19,1.44,.75,steel);
 b.side(-.83,1.12,7.39,-.7,1.07,'diner');
 b.floor(-1.68,.042,5.94,4.42,5.54,'lit',0xff7f36,.68);
 // Glazed shopfronts run east from the corner. Retain the other late-night shops.
 for(const [name,left,right] of [['watsons',8.74,17.04],['cafe',17.04,24.1],['seven',24.1,33],['coffee',33,43],['star',43,54],['beauty',54,64.8]]){
  const w=right-left,z=(left+right)/2,chemist=name==='watsons';
  const tone=chemist?0x009499:name==='cafe'?0xd85b22:0x203b40;
  b.side(-.12,5.16,z,-w,2.83,'curtain',0x6b928f);
  b.side(-.44,1.61,z,-w,3.22,chemist?'pharmacy':'glass');
  for(const d of sides){
   b.box(-.66,3.32,z+d*(w/2-.14),1.32,6.62,.28,shade,trim);
   b.box(-.63,1.56,z+d*1.06,.4,3.12,.083,steel,ivory);
   b.box(-.63,1.56,z+d*.12,.12,3.12,.042,steel);
   b.box(-.84,1.32,z+d*.2,.068,.62,.048,ivory)
  }
  b.side(-.518,1.57,z,-2.09,3.14,'glazing',0x373039,.72);
  b.box(-.62,3.62,z,1.27,1,w-.29,steel,tone);
  b.side(-1.27,3.63,z-(chemist?.85:0),-Math.min(chemist?4.95:5.39,w-.64),.91,name);
  b.side(-1.28,3.147,z,w-.29,.046,'white',chemist?0xff6753:ivory);
  b.floor(-1,.033,z,3.6,w,'lit',chemist?0x5ffffa:0xffda91,.54);
  if(chemist){
   b.front(-1.51,3.69,left+.43,-.84,.94,'rx');
   b.side(-.56,5.41,right-1.65,-6.76,1.95,'beauty');
   b.side(-.58,2.93,right-2.07,3.6,.041,'white',0xeefff8)
  }
 }
 for(const [u,v] of trees){
  b.box(u,.31,v,1.58,.62,1.58,shade,trim,stone);
  b.box(u,2.49,v,.34,4.73,.32,0x453638);
  for(let i=0;i<5;i++){
   const a=i*Math.PI/5;
   b.q(u,6.6,v,10.34*Math.cos(a),0,10.34*Math.sin(a),0,-9.89,0,'tree',0xcbffae)
  }
  b.floor(u,.044,v,7.12,8.7,'shade',0xffffff,.84)
 }
 for(let i=0;i<6;i++){
  const v=4.6+i*10;
  b.floor(-8,.024,v,15.94,9.97,'stone',i%2?0xc1acaa:0xb6acb4);
  b.floor(-14.31,.028,v,.13,10,'white',0xb9a69b);
  for(let k=0;k<8;k++)b.floor(-14.29,.029,v+k*1.27-4.3,.32,.48,'white',0x645c61);
  b.floor(-.83,.032,v,6,12,'shade',0xffffff,.52);
  b.floor(-4,.039,v,7,12,'lit',0xffc496,.34)
 }
 arcade(b);
 house.place(b,start);
 distantTower(b)
}
function arcade(b){
 const z=-8.32;
 b.box(-5,3.67,z,38,.22,4.38,shade,0x8eb5b0,0x7a9494);
 for(let d of sides)b.front(-5,3.69,z+d*2.21,38,.33,'white',0xffe6c1);
 for(const u of posts){
  b.box(u,1.82,z,.23,3.63,.23,0xa7b6b1,0x728d8f);
  b.box(u,.35,z,.47,.7,.47,0x696568,trim);
  b.box(u,3.42,z,.21,.23,4.23,0x6e7775);
  b.box(u-1,3.52,z+.92,1.92,.068,.16,0xfff4d6);
  b.floor(u,3.47,z+.92,5.44,2.1,'halo',0xffdaa4,.54);
  b.floor(u,.031,z,6,4.5,'lit',0xbad4dc,.34)
 }
 for(let i=0;i<=14;i++)b.box(-16+i*1.78,.53,-11.28,.08,1.06,.08,trim);
 for(const y of [.17,.56,1.07])b.box(-3.54,y,-11.28,25,.069,.074,0x9babb4,ivory);
 // Lighter pavement strip and guide lines continuing toward the corner.
 for(let i=0;i<7;i++)for(let j=0;j<2;j++){
  b.floor(-25+6*i,.018,-3.63-6*j,6.01,6.01,'stone',j?0xc6bfc3:0xb8b5bf)
 }
 for(const v of [-.63,-5.65,-11.8])b.floor(-7,.023,v,42,.088,'white',0xd3c0a4);
 // The low horizontal wing, curtain wall and row of pennants behind the walkway.
 b.box(16,4.93,-18,4,9.86,36,0x938b81,stone);
 b.side(13.96,3.8,-18,36,6.4,'white',0x295359);
 for(let i=0;i<6;i++){
  const v=-3-6*i;
  b.side(13.92,2.01,v,-5.87,3.7,'glass',0x97b2bd);
  b.side(13.92,5.59,v,-5.87,3.26,'glazing',0x6fddd5,.47)
 }
 for(let i=0;i<=48;i++){
  const v=-i*.75;
  b.side(13.87,5.56,v,.082,3.39,'white',0xdbe7cc);
  b.box(13.85,8.62,v,.61,2.36,.14,0x9d9587,0xffedd7)
 }
 for(const y of [3.9,7.36,9.84])b.box(13.62,y,-18,1.09,.24,36,trim,stone);
 for(let i=0;i<17;i++){
  const v=-1.1-2.1*i;
  b.side(14.49,11.13,v,.038,2.78,'white',ivory);
  b.q(14.5,12.07,v+.45,0,-.16,.91,0,-.57,0,'white',i%2?0xbe2a3b:0xf44639)
 }
 b.side(13.03,3.97,-5,-7.56,1,'hc');
}
// Condensed distant skyline beyond the low, flag-lined wing.
function distantTower(b){
 const x=119,z=-572;
 b.box(x,18,z,6.8,36,6.45,0x49546d,0x37445e);
 for(let j=0;j<5;j++){
  const y=3.6+7.15*j;
  b.side(x-3.42,y,z,6.44,7.16,'towerGlass',0xb2d9f4);
  b.front(x,y,z+3.24,6.78,7.16,'towerGlass',0x94acc8);
  b.box(x,7.14+j*7.15,z,6.93,.11,6.53,0x889aad,0x98bacb)
 }
 for(let d of sides){
  b.box(x-3.44,18.15,z+3.19*d,.095,36.3,.08,0xa5ccdc);
  b.box(x+3.37*d,18.15,z+3.27,.095,36.3,.08,0xcad3c4)
 }
 b.box(x,35.99,z,6.81,.14,6.51,0xe3e9eb);
 b.side(x-3.55,35.78,z,9.78,2.43,'halo',0x77ddff,.72)
}
