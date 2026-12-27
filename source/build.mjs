import {build} from 'esbuild';
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',target:'es2020',outfile:'../app.js',loader:{'.webp':'dataurl'},legalComments:'none'});
