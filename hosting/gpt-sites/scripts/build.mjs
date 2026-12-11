import {build}from 'esbuild';
import {mkdir,readFile,writeFile,copyFile}from 'node:fs/promises';
import {specification}from '../src/openapi.mjs';

const mapping={'index.html':'text/html; charset=utf-8','app.js':'text/javascript; charset=utf-8','style.css':'text/css; charset=utf-8','space-grotesk.ttf':'font/ttf','swagger.html':'text/html; charset=utf-8','swagger.js':'text/javascript; charset=utf-8','swagger.css':'text/css; charset=utf-8','testes.html':'text/html; charset=utf-8','testes.css':'text/css; charset=utf-8','testes.js':'text/javascript; charset=utf-8'};
const assets={};
for(const[name,type]of Object.entries(mapping))assets[name]={type,data:(await readFile(new URL('../src/public/'+name,import.meta.url))).toString('base64')};
assets['openapi.json']={type:'application/json; charset=utf-8',data:Buffer.from(JSON.stringify(specification)).toString('base64')};
for(const [name,type]of Object.entries({'assistent_service_n8n.json':'application/json','schema_assistent_n8n.sql':'text/plain','README-n8n.md':'text/plain','docker-compose.yml':'text/plain','.env.example':'text/plain','version.json':'application/json'}))assets['downloads/'+name]={type:type+'; charset=utf-8',data:(await readFile(new URL('../release/'+name,import.meta.url))).toString('base64')};
for(const [name,type]of Object.entries({'swagger-ui-bundle.js':'text/javascript; charset=utf-8','swagger-ui.css':'text/css; charset=utf-8'}))assets[name]={type,data:(await readFile(new URL('../node_modules/swagger-ui-dist/'+name,import.meta.url))).toString('base64')};
await writeFile(new URL('../worker/assets.generated.mjs',import.meta.url),'export const assets='+JSON.stringify(assets)+';\n');
await mkdir(new URL('../dist/server/',import.meta.url),{recursive:true});
await mkdir(new URL('../dist/.openai/',import.meta.url),{recursive:true});
await build({entryPoints:['worker/index.mjs'],outfile:'dist/server/index.js',bundle:true,format:'esm',platform:'neutral',target:'es2022',mainFields:['module','main'],conditions:['workerd','worker','browser'],external:['node:*'],minify:true});
await copyFile(new URL('../.openai/hosting.json',import.meta.url),new URL('../dist/.openai/hosting.json',import.meta.url));
await writeFile(new URL('../dist/.openai/deploy-config.json',import.meta.url),JSON.stringify({compatibility_date:'2026-11-16',compatibility_flags:['nodejs_compat']}));
console.log('Worker ESM gerado com API e assets; sem credenciais no pacote.');
