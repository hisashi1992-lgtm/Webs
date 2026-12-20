import {cars} from './race.js'
export function model(id,ink=false){
 if(id>2)return expandedModel(id,ink)
 const ae=id===0,fd=id===1,paint=ink&&id===2?'#e8ecf3':cars[id].color
 const roof=ae?'M12 48 18 38 72 30 111 8 166 8 215 29 228 30 229 53 212 58H15Z':fd?'M9 54Q5 32 72 29Q103 6 134 7Q161 7 192 24L218 28Q231 32 231 50L225 58H14Z':'M10 53 13 40 75 29 115 9 154 9 207 25 228 27 231 51 218 58H14Z'
 const glass=ae?'M80 29 113 11 137 11 137 29ZM142 11 165 11 204 28 142 29Z':fd?'M78 29Q107 9 135 10L145 11 150 27ZM149 12Q166 14 184 25L155 27Z':'M83 29 117 12 142 12 144 28ZM147 12 155 12 195 26 149 28Z'
 const dark=ae?'#aeb8d3':fd?'#e37d08':ink?'#8d9ab0':'#ab152c'
 return `<svg class="model" viewBox="0 0 240 76" aria-hidden="true">
 <ellipse cx="120" cy="62" rx="116" ry="7" fill="#060812" opacity=".75"/>
 ${ae?'':`<path d="M199 27 198 17 216 17 220 29H224L222 15H197L195 22ZM188 11H233V16H192Z" fill="${paint}"/>`}
 <path d="${roof}" fill="${paint}" stroke="#090e1d" stroke-width="2"/>
 <path d="M13 42 193 38 230 35V52L215 59H12Z" fill="${dark}"/>
 <path d="M12 46 227 43 227 51 11 53Z" fill="${ae?'#0c1222':paint}"/>
 ${ae?'<path fill="#141829" d="M7 46H232V52H7ZM8 56H224V61H8Z M17 39H224V42H15Z"/>':'<path fill="#381e3c" opacity=".44" d="M12 54 221 53 214 57 11 59Z M77 36 159 32 153 34Z"/>'}
 <path d="${glass}" fill="#161e30" stroke="#090d19" stroke-width="1.8"/>
 <path d="M95 26 115 14 131 13 111 26ZM155 14 168 21 161 25Z" fill="#4e617e"/>
 <path d="M21 39 75 30 176 30 74 33Z" fill="white" opacity=".85"/>
 <path d="M78 30 76 43 80 54H141L147 29" stroke="#0b0e1966" fill="none" stroke-width="1.6"/>
 <path fill="#181a2b" d="M81 27Q79 23 92 24L94 30H81Z M129 33H140V36H129Z"/>
 <path fill="#ff4733" stroke="#290e14" d="M215 32H230V41H218Z"/>
 <path fill="#ffda7b" d="M11 41H26V45H11Z"/>
 <path fill="#0d1421" d="M12 50H27L24 55H10Z"/>
 ${ink?`<path d="M13 40V33L30 32L39 36L25 36L24 40Z" fill="#121728"/><path d="M13 33H23V38H13Z" fill="#fff2b2"/>
 <path fill="#1b2338" d="${ae?'M76 43H156V45H76Z M210 28L230 26L231 30H212Z':'M95 45L99 39H104L100 45Z M104 45L108 39H133L130 45Z'}"/>`:''}
 ${[52,187].map(x=>`<g transform="translate(${x} 54)">
 <path d="M-22 2C-22-29 22-29 22 2" fill="#060915" stroke="${dark}" stroke-width="2"/>
 <circle r="18.5" fill="#0b0c12"/><circle r="13" fill="#212434" stroke="#b8c4d1" stroke-width="1.9"/>
 ${Array.from({length:ae?8:5},(_,j)=>`<path d="M-2.4-12H2L1 0H-1Z" transform="rotate(${j*(ae?45:72)})" fill="${ae?(ink?'#4a5060':'#8590a2'):fd&&ink?'#d3975d':'#f2f5ff'}"/>`).join('')}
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
function expandedModel(id,ink){
 const g=id===3,c=id===4,n=id===5,body=cars[id].color
 const shape=g?'M6 55 7 39 18 34 75 29 104 11 148 11 191 27 228 28 234 46 231 59 9 59Z':c?'M12 57 14 42 24 35 71 28 110 5 173 5 201 10 219 32 222 55 206 59H19Z':n?'M5 59 8 46 24 40 64 33 107 14 136 14 178 27 231 30 236 53 220 59Z':'M8 58 11 43 87 30 118 10 156 10 211 29 226 31 230 53 221 59Z'
 const glass=g?'M82 29 106 14 133 14 135 29ZM140 14 150 14 180 27 141 29Z':c?'M78 28 112 9 139 9 135 28ZM145 9 183 10 202 27 141 28Z':n?'M66 34 106 15 134 15 153 24 148 34 142 34 138 19 134 19 135 33ZM153 28 155 23 174 28Z':'M94 29 119 13 141 13 141 29ZM145 13 155 13 196 29 149 29Z'
 const dark=g?'#0d3b91':c?'#beb6a3':n?'#a11e16':'#106c64'
 const wing=g?'M195 29 197 13H222L225 29H219L217 17H201L201 29ZM185 10H234V16H185Z':c?'M184 6 216 4 216 9 191 12Z':n?'M195 19 231 19 232 33 227 33 226 24 191 24Z':'M198 29H232V33H208Z'
 const spokes=c?7:g?6:n?5:8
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
 ${ink&&id===6?'<path d="M10 45H225V47H10Z" fill="#ffc35e"/><path d="M10 47H225V49H10Z" fill="#fa463b"/>':''}
 ${n?'<path d="M135 45 164 37 158 51 129 53Z" fill="#341924"/>':''}
 ${g?'<path fill="#132859" d="M76 45 87 44 82 54H76ZM188 11H232V14H188Z"/>':''}
 ${c?'<path d="M144 53 149 49 159 49 155 53Z" fill="#de172c"/>':''}
 ${[c?53:51,c?182:188].map(x=>`<g transform="translate(${x},54)"><path d="M-22 1C-22-28 22-28 22 1Z" fill="#050813" stroke="${dark}" stroke-width="2"/><circle r="18.6" fill="#070a10"/><circle r="13.8" fill="#191d2b" stroke="#afbad3" stroke-width="1.5"/>
 ${Array.from({length:spokes},(_,i)=>`<path d="M-2.8-13H2L1.4 0H-1.5Z" fill="${c?'#fff9db':g?'#99a6be':'#d8dfed'}" transform="rotate(${i*360/spokes})"/>`).join('')}
 <circle r="3.7" fill="${c?'#c51b24':'#8f9baa'}"/></g>`).join('')}</svg>`
}
