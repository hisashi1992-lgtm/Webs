// IDs 4, 5 and 6 remain reserved by the EK9, NA1 and FB in the model library.
// Never recycle an ID: best times and older garages refer to these numbers.
import {layouts} from './race.js'
export const prize=10
const starters=[0,1,2,7,3,8,9,11]
export const badges=['AE86','FD','FC','R34','EK9','NSX','FB','R32','STI','EVO','R35','MYVI']
export const traits=['Balanced','High slip','Stable','Launch','Agile','Grip','High slip','Traction','Snow grip','Agile','Launch','Nimble']
const flags=layouts.map(l=>'tougeRush.win.v1.'+(l.data.slug||l.data.name))
const wins=new Set(),temporary=new Set()
export function refreshWins(){
 for(const key of flags)try{
  if(localStorage.getItem(key)==='1'||temporary.has(key))wins.add(key)
  else wins.delete(key)
 }catch{}
}
refreshWins()
export const hasWin=track=>wins.has(flags[track])
export const cleared=()=>wins.size
// Migrate a completed ten-course save once, before the first new race.
// Record the migration even for a new player, so a later reload cannot skip KL.
const legacyKey='tougeRush.prize.beforeKL'
let earned=false
try{
 const previous=localStorage.getItem(legacyKey)
 earned=previous===null?flags.slice(0,10).every(key=>wins.has(key)):previous==='1'
 if(previous===null)localStorage.setItem(legacyKey,earned?'1':'0')
}catch{}
export const unlocked=()=>earned||cleared()===flags.length
export const garageIds=()=>unlocked()?[...starters,prize]:[...starters]
export function carPair(player,rival){
 const list=garageIds()
 if(!list.includes(player))player=rival===0?1:0
 if(!list.includes(rival)||rival===player)rival=player===0?1:0
 return [player,rival]
}
export function recordResult(track,won){
 refreshWins()
 if(!won||!flags[track]||hasWin(track))return {newWin:false,unlocked:false}
 const already=unlocked(),key=flags[track]
 wins.add(key)
 let saved=false
 try{localStorage.setItem(key,'1');saved=true}catch{temporary.add(key)}
 return {newWin:true,unlocked:!already&&unlocked(),saved}
}
