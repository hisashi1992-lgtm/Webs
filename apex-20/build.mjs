import {build} from 'esbuild'
import {mkdir,readdir,unlink} from 'node:fs/promises'
await mkdir('dist',{recursive:true})
for(const file of await readdir('dist'))if(/^apex-[A-Z0-9]+\.js$/.test(file))await unlink('dist/'+file)
await build({
 entryPoints:['app.js'],bundle:true,splitting:true,format:'esm',target:'es2022',
 outdir:'dist',chunkNames:'apex-[hash]',minify:true,legalComments:'inline',logLevel:'info'
})
