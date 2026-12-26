import {cars} from './race.js'
export function model(id,ink=false){
 if(id===11)return myviProfile(cars[id].color)
 if(id>2)return expandedModel(id)
 const ae=id===0,fd=id===1,paint=cars[id].color
 const roof=ae?'M12 48 18 38 72 30 111 8 166 8 215 29 228 30 229 53 212 58H15Z':fd?'M9 54Q5 32 72 29Q103 6 134 7Q161 7 192 24L218 28Q231 32 231 50L225 58H14Z':'M10 53 13 40 75 29 115 9 154 9 207 25 228 27 231 51 218 58H14Z'
 let glass=ae?'M80 29 113 11 137 11 137 29ZM142 11 165 11 204 28 142 29Z':fd?'M78 29Q107 9 135 10L145 11 150 27ZM149 12Q166 14 184 25L155 27Z':'M83 29 117 12 142 12 144 28ZM147 12 155 12 195 26 149 28Z'
 let dark=ae?'#aeb8d3':fd?'#e89106':'#98a9bf',spokes=ae?8:fd?5:7
 return `<svg class="model" viewBox="0 0 240 76" aria-hidden="true">
 <ellipse cx="120" cy="62" rx="116" ry="7" fill="#060812" opacity=".75"/>
 ${ae?'':`<path d="M199 27 198 17 216 17 220 29H224L222 15H197L195 22ZM188 11H233V16H192Z" fill="${paint}"/>`}
 <path d="${roof}" fill="${paint}" stroke="#090e1d" stroke-width="2"/>
 ${fd?'<path d="M16 39Q35 30 73 29L64 33 35 36Z" fill="#080b14" stroke="#111625" stroke-width="2"/>':''}
 <path d="M13 42 193 38 230 35V52L215 59H12Z" fill="${dark}"/>
 <path d="M12 46 227 43 227 51 11 53Z" fill="${ae?'#0c1222':paint}"/>
 ${ae?'<path fill="#141829" d="M7 46H232V52H7ZM8 56H224V61H8Z M17 39H224V42H15Z"/>':'<path fill="#381e3c" opacity=".44" d="M12 54 221 53 214 57 11 59Z M77 36 159 32 153 34Z"/>'}
 <path d="${glass}" fill="#161e30" stroke="#090d19" stroke-width="1.8"/>
 <path d="M95 26 115 14 131 13 111 26ZM155 14 168 21 161 25Z" fill="#4e617e"/>
 <path d="M21 39 75 30 176 30 74 33Z" fill="white" opacity="${fd?.26:.85}"/>
 <path d="M78 30 76 43 80 54H141L147 29" stroke="#0b0e1966" fill="none" stroke-width="1.6"/>
 <path fill="#181a2b" d="M81 27Q79 23 92 24L94 30H81Z M129 33H140V36H129Z"/>
 <path fill="#ff4733" stroke="#290e14" d="M215 32H230V41H218Z"/>
 <path fill="#ffda7b" d="M11 41H26V45H11Z"/>
 <path fill="#0d1421" d="M12 50H27L24 55H10Z"/>
 ${ink?`<path d="M13 40V33L30 32L39 36L25 36L24 40Z" fill="#121728"/><path d="M13 33H23V38H13Z" fill="#fff2b2"/>
 <path fill="#1b2338" d="${ae?'M210 28L230 26L231 30H212Z':fd?'M76 38Q84 37 88 34L84 46L80 48Z':'M30 34L48 29H58L56 32Z'}"/>`:''}
 ${[52,187].map(x=>`<g transform="translate(${x} 54)">
 <path d="M-22 2C-22-29 22-29 22 2" fill="#060915" stroke="${dark}" stroke-width="2"/>
 <circle r="18.5" fill="#0b0c12"/><circle r="13" fill="#212434" stroke="#b8c4d1" stroke-width="1.9"/>
 ${Array.from({length:spokes},(_,j)=>`<path d="M-2.4-12H2L1 0H-1Z" transform="rotate(${j*360/spokes})" fill="${ae?'#505362':'#ebf0f7'}"/>`).join('')}
 <circle r="3.3" fill="#bbbfd3"/></g>`).join('')}</svg>`
}
export function routeGraphic(layout){
 const a=layout.map(layout.points[0]),b=layout.map(layout.points[layout.length])
 return `<svg viewBox="0 0 200 100" aria-hidden="true"><polyline points="${layout.path}" stroke="var(--lime)" stroke-width="5" fill="none"/><circle cx="${a[0]}" cy="${a[1]}" r="7" fill="#fff" stroke="#141622" stroke-width="3"/><circle cx="${b[0]}" cy="${b[1]}" r="7" fill="#ff664d" stroke="#141622" stroke-width="3"/></svg>`
}
export function tach(canvas,rpm){
 const c=canvas.getContext('2d'),cx=240,cy=248,a=i=>Math.PI*(.96+i*1.08/9)
 c.clearRect(0,0,480,300);c.save();c.translate(cx,cy)
 const g=c.createRadialGradient(0,0,70,0,0,225)
 g.addColorStop(0,'#050914c7');g.addColorStop(.82,'#070b17a6');g.addColorStop(1,'#070b1700')
 c.fillStyle=g;c.beginPath();c.arc(0,0,226,a(0),a(9));c.fill()
 for(let i=0;i<45;i++){
  c.lineWidth=i%5===0?17:11;c.strokeStyle=i<rpm/200?(i>=36?'#ff5536':'#ddff39'):(i>=36?'#a73a35':'#ffffff65')
  c.beginPath();c.arc(0,0,216,a(i/5),a(i/5+.157));c.stroke()
 }
 c.textAlign='center';c.textBaseline='middle';c.font='italic 800 30px Tall'
 for(let i=0;i<=9;i++){
  const t=a(i)
  c.fillStyle=i>=8?'#ff654b':'#fff';c.fillText(i,183*Math.cos(t),183*Math.sin(t))
 }
 c.fillStyle='#eef1fc';c.font='800 20px Barlow';c.fillText('RPM × 1000',0,-139)
 c.rotate(a(rpm/1000));c.fillStyle='#ff5227';c.beginPath();c.moveTo(232,0);c.lineTo(149,7);c.lineTo(149,-7);c.fill()
 c.restore()
}

// Side profiles for the taller hatchback, long Skyline, low NSX and first RX-7.
const profiles={
 7:{
  shape:'M6 57 7 38 18 33 75 28 111 10 148 10 188 26 229 29 233 50 227 58Z',
  glass:'M82 28 113 13 137 13 137 28ZM142 13 148 13 179 26 142 27Z',
  wing:'M197 29 202 21 218 20 223 29H217L214 24H205L202 29ZM191 17H230V22H190Z',
  dark:'#29303d',spokes:5,alloy:'#9ba6b7'
 },
 8:{
  shape:'M7 56 10 36 33 31 69 28 99 7Q130 2 157 7L190 24 225 27 231 43 227 58Z',
  glass:'M76 28 102 10 132 9 133 27ZM138 9 155 10 179 25 138 27Z',
  wing:'M197 26 199 7H220L223 28H214V12H204L203 26ZM190 5H229V11H190Z M34 32V26L49 25 63 29Z',
  dark:'#0b338c',spokes:6,alloy:'#ffcb62'
 },
 9:{
  shape:'M6 59 8 35 69 27 105 5 156 5 190 23 228 26 231 50 221 58Z',
  glass:'M77 27 108 8 128 8 128 26ZM133 8 156 8 179 24 133 26Z',
  wing:'M197 24 203 7H220L225 28H218L216 16 206 16 203 25ZM189 3H228V8H189Z M200 11H222V15H200Z',
  dark:'#9d1021',spokes:10,alloy:'#fff'
 },
 10:{
  shape:'M4 58 10 43 29 32 66 26 96 10Q115 1 154 7L200 20 225 23 234 47 224 59Z',
  glass:'M74 26 103 11 138 10 143 25ZM144 10 153 10 186 22 150 24Z',
  wing:'M193 21 198 14H212L218 25H208L206 17H201L198 22ZM188 12 221 10 223 15 190 17Z',
  dark:'#656e81',spokes:10,alloy:'#717888'
 }
}
function expandedModel(id){
 const custom=profiles[id],g=id===3,c=id===4,n=id===5,body=cars[id].color
 let shape=g?'M6 55 7 39 18 34 75 29 104 11 148 11 191 27 228 28 234 46 231 59 9 59Z':c?'M12 57 14 42 24 35 71 28 110 5 173 5 201 10 219 32 222 55 206 59H19Z':n?'M5 59 8 46 24 40 64 33 107 14 136 14 178 27 231 30 236 53 220 59Z':'M8 58 11 43 87 30 118 10 156 10 211 29 226 31 230 53 221 59Z'
 let glass=g?'M82 29 106 14 133 14 135 29ZM140 14 150 14 180 27 141 29Z':c?'M78 28 112 9 139 9 135 28ZM145 9 183 10 202 27 141 28Z':n?'M66 34 106 15 134 15 153 24 148 34 142 34 138 19 134 19 135 33ZM153 28 155 23 174 28Z':'M94 29 119 13 141 13 141 29ZM145 13 155 13 196 29 149 29Z'
 let dark=g?'#0d3b91':c?'#beb6a3':n?'#a11e16':'#106c64'
 let wing=g?'M195 29 197 13H222L225 29H219L217 17H201L201 29ZM185 10H234V16H185Z':c?'M184 6 216 4 216 9 191 12Z':n?'M195 19 231 19 232 33 227 33 226 24 191 24Z':'M198 29H232V33H208Z'
 let spokes=c?7:g?6:n?5:8
 if(custom)({shape,glass,wing,dark,spokes}=custom)
 return `<svg class="model" viewBox="0 0 240 76" aria-hidden="true">
 <ellipse cx="120" cy="62" rx="115" ry="7" fill="#030612"/>
 <path d="${wing}" fill="${body}"/><path d="${shape}" fill="${body}" stroke="#070c19" stroke-width="1.9"/>
 <path d="${glass}" fill="#11192b" stroke="#0b101c" stroke-width="${n?4:1.6}"/>
 <path d="M93 27 112 16 126 16 111 27ZM152 17 167 24H157Z" fill="#445479"/>
 <path d="M12 47 77 41 221 40 220 50 65 55 11 55Z" fill="${dark}"/>
 <path d="M12 53 103 49 224 47 223 51 112 54 8 56Z" fill="${body}"/>
 <path d="M10 57H226L216 61H6Z" fill="#1a1b25"/>
 <path d="M21 40 84 31 187 30 89 33Z" fill="#ffffff91"/>
 <path d="M80 33 79 44 83 55H143L150 30" stroke="#101c3266" stroke-width="1.3" fill="none"/>
 <path fill="#1a1e2c" d="M82 29Q82 24 93 25L94 31H83Z M131 35H142V38H131Z"/>
 <path fill="#ffeac0" d="M11 42 31 39 27 44 11 46Z"/>
 <path fill="#16182a" d="M9 49H27L25 54H9Z"/>
 <path d="${c?'M205 26H216L221 41H207Z':'M218 32H231V41H218Z'}" fill="#ff252c" stroke="#540e1d" stroke-width="1.6"/>
 ${id===9?'<path d="M128 26V54H161L171 32V25M16 32L49 28M23 29L55 25" stroke="#641621" fill="none" stroke-width="1.6"/><path d="M154 32H166V35H154Z" fill="#841b27"/>':''}
 ${id===10?'<path d="M72 38 88 35 77 53Z" fill="#0d1421"/><path d="M12 42 37 31 30 39Z" fill="#fff"/>':''}
 ${n?'<path d="M135 45 164 37 158 51 129 53Z" fill="#341924"/>':''}
 ${g?'<path fill="#132859" d="M76 45 87 44 82 54H76ZM188 11H232V14H188Z"/>':''}
 ${c?'<path d="M144 53 149 49 159 49 155 53Z" fill="#de172c"/>':''}
 ${[c?53:51,c?182:188].map(x=>`<g transform="translate(${x},54)"><path d="M-22 1C-22-28 22-28 22 1Z" fill="#050813" stroke="${dark}" stroke-width="2"/><circle r="18.6" fill="#070a10"/><circle r="13.8" fill="#191d2b" stroke="#afbad3" stroke-width="1.5"/>
 ${Array.from({length:spokes},(_,i)=>`<path d="M-2.8-13H2L1.4 0H-1.5Z" fill="${custom?.alloy|| (c?'#fff9db':g?'#99a6be':'#d8dfed')}" transform="rotate(${i*360/spokes})"/>`).join('')}
 <circle r="3.7" fill="${c?'#c51b24':'#8f9baa'}"/></g>`).join('')}</svg>`
}

// Five-door hatch profile with the same two-tone rims as the race model.
function myviProfile(paint){
 return `<svg class="model" viewBox="0 0 240 84" aria-hidden="true">
 <ellipse cx="119" cy="72" rx="112" ry="6.5" fill="#050812"/>
 <path fill="${paint}" stroke="#161c26" stroke-width="1.5" d="M8 70 9 49Q12 38 35 35L60 30Q96 5 120 4Q158 2 187 6L205 6 202 10 222 28 223 42Q230 53 226 67L211 69 201 68H10Z"/>
 <path fill="#a8b5c6" d="M10 54 45 43 155 35 197 26 222 37Q217 50 226 52L225 65 200 68H11Z"/>
 <path fill="#e2e7ed" d="M36 42 179 26 212 26 211 37 176 43 146 61 70 64Z"/>
 <path fill="#fff" d="M21 43 86 32 184 24 169 29 93 34Z M75 57 164 39 149 61Z"/>
 <path fill="#101828" d="M57 32Q95 8 118 7Q170 4 194 12L176 25Z M201 11 218 25 210 24Z"/>
 <path fill="#3d506c" d="M69 29Q97 11 119 9L131 9 132 26Z M138 9 173 10 177 23 140 26Z M179 10 191 13 181 22Z"/>
 <path fill="#7793b4" d="M78 26Q105 9 124 10L105 17ZM138 10 161 11 139 16Z"/>
 <path fill="none" stroke="#748093" stroke-width="1" d="M67 32Q65 48 71 65H142L157 53Q181 38 177 24M135 27V64"/>
 <path fill="#4a5563" d="M116 34H128V36H116Z M160 30H172V32H160Z M75 61H152L149 63H80Z"/>
 <path fill="#121d2f" d="M61 31 69 26 79 26 80 31Z"/>
 <path fill="${paint}" stroke="#364459" d="M66 28Q63 20 73 23L79 28Z"/>
 <path fill="#d4e1f0" stroke="#273245" d="M12 45 27 38 34 39 26 47 11 50Z"/>
 <path fill="#fff" d="M13 47 26 40 20 46Z"/>
 <path fill="#c41126" stroke="#65162b" d="M204 25Q211 24 222 29L223 40Q213 39 203 31L200 28Z"/>
 <path fill="#ff7566" d="M203 28 217 27 222 31Z"/>
 <path fill="#f2f4fb" d="M216 32H222V36L217 35Z"/>
 <path fill="#181d27" d="M9 52 18 54 14 62H9Z M217 54H226V63H220Z M7 67H206L224 63 221 69 203 70H8Z"/>
 <circle cx="13" cy="57" r="2" fill="#fffde4"/>
 ${[49,187].map(x=>`<g transform="translate(${x} 65)">
 <path d="M-19 4Q-19-19 0-19T19 4Z" fill="#080b13" stroke="#8992a4"/>
 <circle r="16.4" fill="#0a0c14"/><circle r="11.1" fill="#1e2530" stroke="#ced8e1" stroke-width="1.2"/>
 ${Array.from({length:5},(_,j)=>`<path d="M-1.8 0 -2 -5 -5 -9 -3 -10 0 -6 3 -10 5 -9 2 -5 1.8 0Z" transform="rotate(${72*j})" fill="#e1e6e9"/>`).join('')}
 <circle r="2.6" fill="#58617a"/></g>`).join('')}</svg>`
}
