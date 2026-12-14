import { createHash } from 'node:crypto';
import { build } from 'esbuild';
import { copyFileSync,readFileSync,writeFileSync } from 'node:fs';
await build({entryPoints:['src/main.js'],bundle:true,minify:true,outfile:'dist/game.js',target:'es2020',legalComments:'inline'});
copyFileSync('src/style.css','dist/style.css');
const versioned=file=>file+'?v='+createHash('sha256').update(readFileSync('dist/'+file)).digest('hex').slice(0,12);
writeFileSync('dist/index.html',readFileSync('src/index.html','utf8').replace('src="game.js"', 'src="'+versioned('game.js')+'"').replace('href="style.css"', 'href="'+versioned('style.css')+'"'));
// Same static output for a repository subfolder and a standalone deployment.
writeFileSync('index.html',readFileSync('dist/index.html','utf8').replace('<head>','<head><base href="./dist/">'));
