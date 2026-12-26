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
// Snapshot each previous championship once. Record incomplete saves too,
// so new players must still win every current course to earn the R35.
function previousTitle(key,count){
 try{
  const previous=localStorage.getItem(key)
  if(previous!==null)return previous==='1'
  const earned=flags.slice(0,count).every(flag=>wins.has(flag))
  localStorage.setItem(key,earned?'1':'0')
  return earned
 }catch{return false}
}
const earned=previousTitle('tougeRush.prize.beforeKL',10)||previousTitle('tougeRush.prize.beforePudu',11)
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
