// Baut vendor/shaders.min.js: shaders/js mit nur den Effekten, die die App nutzt.
// Aufruf: npm install && npm run vendor
import * as esbuild from 'esbuild';
const USED = ['MeshGradient', 'FloatingParticles', 'FilmGrain', 'Satin', 'Vignette'];
const registry = USED.map((n, i) => `import {componentDefinition as d${i}} from 'shaders/core/${n}';`).join('\n') + `
const registry={};[${USED.map((_, i) => 'd' + i).join(',')}].forEach(def=>{registry[def.name]={name:def.name,fileName:def.name,category:def.category||"Uncategorized",definition:def,propsMetadata:{}}});
function getAllShaders(){return Object.values(registry)}
function getShaderByName(n){return registry[n]}
function getShadersByCategory(c){return getAllShaders().filter(s=>s.category===c)}
function getShaderCategories(){return [...new Set(getAllShaders().map(s=>s.category))]}
export { registry as a, getShadersByCategory as i, getShaderByName as n, getShaderCategories as r, getAllShaders as t };`;
await esbuild.build({
  stdin: { contents: "export { createShader } from 'shaders/js';", resolveDir: process.cwd() },
  bundle: true, format: 'esm', minify: true, legalComments: 'eof', outfile: 'vendor/shaders.min.js',
  plugins: [{ name: 'slim-registry', setup(b) {
    b.onResolve({ filter: /shaderRegistry-[\w-]+\.js$/ }, () => ({ path: 'slim-registry', namespace: 'slim' }));
    b.onLoad({ filter: /.*/, namespace: 'slim' }, () => ({ contents: registry, resolveDir: process.cwd(), loader: 'js' }));
  } }],
});
console.log('vendor/shaders.min.js gebaut');
