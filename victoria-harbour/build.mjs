import { build } from 'esbuild';
import { copyFileSync,readFileSync,writeFileSync } from 'node:fs';
await build({ entryPoints:['src/main.js'],bundle:true, minify:true, outfile:'game.js', target:'es2020',legalComments:'inline' });
for (const name of ['index.html','style.css']) copyFileSync('src/'+name,''+name);
for(const [name,style] of [['barlow-condensed','800-italic'],['barlow','600-normal']]){
  copyFileSync('node_modules/@fontsource/'+name+'/files/'+name+'-latin-'+style+'.woff2',''+name+'.woff2');
}
writeFileSync('credits.txt',['three','@fontsource/barlow','@fontsource/barlow-condensed'].map(n=>readFileSync('node_modules/'+n+'/LICENSE','utf8')).join('\n'));
