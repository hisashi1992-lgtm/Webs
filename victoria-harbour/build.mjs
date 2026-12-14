import { createHash } from 'node:crypto';
import { build } from 'esbuild';
import { copyFileSync,readFileSync,writeFileSync } from 'node:fs';
await build({ entryPoints:['src/main.js'],bundle:true, minify:true, outfile:'game.js', target:'es2020',legalComments:'inline' });
// GitHub Pages can keep yesterday's bundle after serving the new HTML.
copyFileSync('src/style.css','style.css');
const versioned = file => file+'?v='+createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12);
writeFileSync('index.html', readFileSync('src/index.html','utf8')
  .replace('src="game.js"', 'src="'+versioned('game.js')+'"')
  .replace('href="style.css"', 'href="'+versioned('style.css')+'"'));
for(const [name,style] of [['barlow-condensed','800-italic'],['barlow','600-normal']]){
  copyFileSync('node_modules/@fontsource/'+name+'/files/'+name+'-latin-'+style+'.woff2',''+name+'.woff2');
}
writeFileSync('credits.txt',['three','@fontsource/barlow','@fontsource/barlow-condensed'].map(n=>readFileSync('node_modules/'+n+'/LICENSE','utf8')).join('\n'));
