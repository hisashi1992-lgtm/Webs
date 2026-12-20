// Start just the scenery download on the menu. The full Three.js scene
// is still loaded on demand by the garage or race.
let image
export function loadValley(){
 if(!image){
  image=new Image()
  image.decoding='async'
  image.src=new URL('./valley.webp',import.meta.url).href
 }
 return image
}
