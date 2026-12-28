// Revisión rápida para cada cambio: que cada misión exista, esté en la cartelera y se pueda resolver. Uso: npm test
import {existsSync, readFileSync, rmSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {buildSync} from 'esbuild';
// el juego espera un navegador: acá alcanza con lo mínimo
globalThis.location ??= {search: '', hostname: ''};
globalThis.localStorage ??= {getItem: () => 'es', setItem() {}};
const sale = resolve('node_modules/.revisa.mjs');
buildSync({stdin: {contents: "export * as RETOS from './index.js'; export {LISTA} from './lista.js';", resolveDir: 'src/retos'}, bundle: true, format: 'esm', outfile: sale, logLevel: 'error'});
const {RETOS, LISTA} = await import(pathToFileURL(sale));
rmSync(sale);
const mal = [];
const ids = LISTA.map((m) => m.id);
for (const id of Object.keys(RETOS)) if (!ids.includes(id)) mal.push(`"${id}" está en index.js y falta en lista.js`);
if (new Set(ids).size < ids.length) mal.push('Hay un id repetido en lista.js');
for (const m of LISTA) {
  const f = `src/retos/${m.archivo || m.id}.js`;
  if (typeof RETOS[m.id] !== 'function') mal.push(`"${m.id}" está en lista.js y no se exporta en index.js`);
  if (!m.nombre || !m.tema) mal.push(`A "${m.id}" le falta el nombre o el tema`);
  if (m.autor === 'tu-usuario') mal.push(`En "${m.id}", poné tu usuario de GitHub como autor`);
  if (!existsSync(f)) mal.push(`No existe ${f}`);
  else if (!/\.solucion\(|J\.solucion/.test(readFileSync(f, 'utf8'))) mal.push(`A ${f} le falta P.solucion(): con eso se prueba sola`);
}
if (mal.length) {
  console.error('Hay cosas para arreglar:\n- ' + mal.join('\n- '));
  process.exit(1);
}
console.log(`Bien: ${LISTA.length} misiones, todas en la cartelera.`);
