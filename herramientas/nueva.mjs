// Crea una misión lista para completar. Uso: npm run nueva -- mimision "Nombre de la misión"
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
const [id, nombre = 'Mi misión'] = process.argv.slice(2);
const sale = (t) => {
  console.error(t);
  process.exit(1);
};
if (!/^[a-z][a-zA-Z0-9]*$/.test(id || '')) sale('Falta el nombre corto, sin espacios ni acentos. Ejemplo: npm run nueva -- antena "Apuntar la antena"');
const f = `src/retos/${id}.js`;
const indice = readFileSync('src/retos/index.js', 'utf8');
if (existsSync(f) || new RegExp(`\\b${id}\\b`).test(indice)) sale(`Ya hay una misión que se llama "${id}".`);
const t = JSON.stringify(nombre).slice(1, -1).replace(/'/g, "\\'");
writeFileSync(
  f,
  `import {E, panel} from './base.js';

export async function ${id}(J) {
  const P = panel(J, '${t}', 'Contá qué hay que lograr.', [
    'Primera pista, suave.',
    'Segunda pista, casi la respuesta.',
  ]);
  const b = E('<button class="pri">Prender</button>');
  P.c.append(b);
  await new Promise((listo) => {
    b.onclick = () => {
      P.dice('Prendió. Acá explicá por qué.', 'bien');
      b.remove();
      listo();
    };
    P.solucion(() => b.click());
  });
  await P.sigue('Seguir');
  return {errores: 0};
}
`,
);
writeFileSync('src/retos/index.js', indice.trimEnd() + `\nexport {${id}} from './${id}.js';\n`);
const lista = readFileSync('src/retos/lista.js', 'utf8');
writeFileSync('src/retos/lista.js', lista.replace('\n];', `\n  {id: '${id}', nombre: '${t}', tema: 'Qué se aprende', autor: 'tu-usuario'},\n];`));
console.log(`Listo. Editá ${f} y tu renglón en src/retos/lista.js.\nPara jugarla: npm run ver, y abrí http://localhost:8123/?mision=${id}`);
