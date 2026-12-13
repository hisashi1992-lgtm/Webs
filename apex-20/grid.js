// 2026 Monaco entry-list presets. The arcade race always has twenty starters.
// Base paint, timing colour, highlight trim, power unit and driver pair.
export const teams=[
 ['Ferrari','SF-26','ferrari',0xf0091c,0xff3241,0xffd42a,'Ferrari',
   ['Charles','Leclerc',16,'LEC','MON'],['Lewis','Hamilton',44,'HAM','GBR']],
 ['Mercedes','W17','mercedes',0x949fa7,0x00ffda,0x00e0c6,'Mercedes',
   ['George','Russell',63,'RUS','GBR'],['Kimi','Antonelli',12,'ANT','ITA']],
 ['McLaren','MCL40','mclaren',0xff8000,0xff9826,0xff9d26,'Mercedes',
   ['Lando','Norris',1,'NOR','GBR'],['Oscar','Piastri',81,'PIA','AUS']],
 ['Red Bull Racing','RB22','redbull',0x1235ab,0x5784ff,0xffc719,'Red Bull Ford',
   ['Max','Verstappen',3,'VER','NED'],['Isack','Hadjar',6,'HAD','FRA']],
 ['Aston Martin','AMR26','aston',0x00695d,0x35dcaa,0xcaff27,'Honda',
   ['Fernando','Alonso',14,'ALO','ESP'],['Lance','Stroll',18,'STR','CAN']],
 ['Alpine','A526','alpine',0x1049e4,0x5594ff,0xff99cd,'Mercedes',
   ['Pierre','Gasly',10,'GAS','FRA'],['Franco','Colapinto',43,'COL','ARG']],
 ['Haas','VF-26','haas',0xf1f1f2,0xe5e7eb,0xf31b30,'Ferrari',
   ['Esteban','Ocon',31,'OCO','FRA'],['Oliver','Bearman',87,'BEA','GBR']],
 ['Racing Bulls','VCARB 03','racing',0xf5f7ff,0xb7ccff,0x0941df,'Red Bull Ford',
   ['Liam','Lawson',30,'LAW','NZL'],['Arvid','Lindblad',41,'LIN','GBR']],
 ['Williams','FW48','williams',0x1636bd,0x4aabff,0x34dbfa,'Mercedes',
   ['Alexander','Albon',23,'ALB','THA'],['Carlos','Sainz',55,'SAI','ESP']],
 ['Audi','R26','audi',0xc8c8cb,0xff5144,0xff2617,'Audi',
   ['Nico','Hülkenberg',27,'HUL','GER'],['Gabriel','Bortoleto',5,'BOR','BRA']],
 ['Cadillac','MAC-26','cadillac',0x303038,0xe2e2e4,0xd3c9ae,'Ferrari',
   ['Sergio','Pérez',11,'PER','MEX'],['Valtteri','Bottas',77,'BOT','FIN']]
].map(([title,model,key,color,tint,trim,engine,...pair],id)=>({
 id,title,model,key,color,trim,engine,light:'#'+tint.toString(16).padStart(6,'0'),
 drivers:pair.map(([first,last,number,name,country])=>({first,last,number,name,country,team:id,color}))
}))
export const drivers=teams.flatMap(t=>t.drivers)
const order=[3,1,81,63,16,14,12,6,55,44,23,41,87,27,30,18,10,31,5,43,11,77]
export function startingGrid(number){
 const player=drivers.find(d=>d.number===number)
 if(!player)throw Error('Unknown driver')
 // Keep the selected pair and a representative from every constructor.
 const omit=new Set([3,7].map(offset=>teams[(player.team+offset)%teams.length].drivers[number%2].number))
 const grid=order.filter(n=>!omit.has(n)).map(n=>drivers.find(d=>d.number===n))
 const i=grid.indexOf(player)
 ;[grid[i],grid[9]]=[grid[9],grid[i]]
 return grid
}
