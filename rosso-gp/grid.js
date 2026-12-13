// Driver numbers and team pairings at the 2025 Abu Dhabi round.
export const teams=[
 ['Ferrari','SF-25','ferrari',0xf31523,0xff3241,0xffde41,
   ['Charles','Leclerc',16,'LEC','MON'],['Lewis','Hamilton',44,'HAM','GBR']],
 ['Mercedes','W16','mercedes',0x758589,0x00e9cb,0x00ffda,
   ['George','Russell',63,'RUS','GBR'],['Kimi','Antonelli',12,'ANT','ITA']],
 ['McLaren','MCL39','mclaren',0xff8400,0xff9826,0x20222b,
   ['Lando','Norris',4,'NOR','GBR'],['Oscar','Piastri',81,'PIA','AUS']],
 ['Red Bull Racing','RB21','redbull',0x273a84,0x597eff,0xffb500,
   ['Max','Verstappen',1,'VER','NED'],['Yuki','Tsunoda',22,'TSU','JPN']],
 ['Aston Martin','AMR25','aston',0x028575,0x1bd29b,0xc8ff2e,
   ['Fernando','Alonso',14,'ALO','ESP'],['Lance','Stroll',18,'STR','CAN']],
 ['Alpine','A525','alpine',0x2470f2,0xfc8dc2,0xf78ac8,
   ['Pierre','Gasly',10,'GAS','FRA'],['Franco','Colapinto',43,'COL','ARG']],
 ['Haas','VF-25','haas',0xdfe3e9,0xd1d7df,0xd41a27,
   ['Esteban','Ocon',31,'OCO','FRA'],['Oliver','Bearman',87,'BEA','GBR']],
 ['Racing Bulls','VCARB 02','racing',0xb1c5fb,0xa9bcff,0x2938cc,
   ['Isack','Hadjar',6,'HAD','FRA'],['Liam','Lawson',30,'LAW','NZL']],
 ['Williams','FW47','williams',0x264bcc,0x3aacf7,0x37ccff,
   ['Alexander','Albon',23,'ALB','THA'],['Carlos','Sainz',55,'SAI','ESP']],
 ['Sauber','C45','sauber',0x87de17,0x9cec2b,0x20232c,
   ['Nico','Hülkenberg',27,'HUL','GER'],['Gabriel','Bortoleto',5,'BOR','BRA']]
].map(([title,model,key,color,tint,trim,...pair],id)=>({
 id,title,model,key,color,trim,light:'#'+tint.toString(16).padStart(6,'0'),
 drivers:pair.map(([first,last,number,name,country])=>({first,last,number,name,country,team:id,color}))
}))
export const drivers=teams.flatMap(t=>t.drivers)
const order=[1,4,81,63,16,14,12,6,55,44,23,22,87,27,30,18,10,31,5,43]
export function startingGrid(number){
 const grid=order.map(n=>drivers.find(d=>d.number===n))
 const i=order.indexOf(number)
 if(i<0)throw Error('Unknown driver')
 ;[grid[i],grid[9]]=[grid[9],grid[i]]
 return grid
}
