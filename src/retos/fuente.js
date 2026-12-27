import {E, espera, panel} from './base.js';

// Capítulo 1. Leer la etiqueta, medir de verdad y no confiar en lo que dice el papel.
const FUENTES = [
  {n: 'La del celular', dice: '5 V · 2 A', v: 5.1, a: 2, centro: '+'},
  {n: 'La de la guitarra', dice: '12 V · 1 A', v: 12.1, a: 1, centro: '−'},
  {n: 'La de la luz de emergencia', dice: '12 V · 0,3 A', v: 12.3, a: 0.3, centro: '+'},
  {n: 'La sin etiqueta', dice: '¿?', v: 12, a: 1.5, centro: '+'},
];
const num = (x) => String(x).replace('.', ',');

export async function fuente(J) {
  const P = panel(J, 'Revivir el router', 'Encontraste cuatro fuentes. Medilas con el tester y enchufá la que sirva. Una equivocada puede quemarlo.', [
    'Son tres cosas las que tienen que coincidir con la etiqueta: los voltios, los amperes y el dibujito del enchufe.',
    'Los voltios tienen que ser iguales. Los amperes pueden sobrar, nunca faltar. Y el centro tiene que ser positivo (+).',
    'La que no tiene etiqueta: medila.',
  ]);
  P.c.append(E(`<div class="etiq"><b>ROUTER</b><span>12 V ⎓ 1 A</span><span>centro <b>+</b></span></div>`));
  const lista = E('<div class="lista"></div>');
  P.c.append(lista);
  let errores = 0;
  await new Promise((ok) => {
    FUENTES.forEach((f, i) => {
      const fila = E(
        `<div class="fuente"><div><b>${f.n}</b><small>${f.dice}</small></div><output>sin medir</output><button class="sec">Medir</button><button class="sec">Enchufar</button></div>`,
      );
      const [medir, usar] = fila.querySelectorAll('button');
      const o = fila.querySelector('output');
      medir.onclick = async () => {
        medir.disabled = true;
        for (let k = 0; k < 6; k++) {
          o.textContent = num((Math.random() * f.v).toFixed(1)) + ' V';
          await espera(J.prueba ? 1 : 70);
        }
        o.textContent = `${num(f.v)} V · ${num(f.a)} A · centro ${f.centro}`;
        o.classList.add('medida');
        J.son.pip(900, 0.05, 0.03);
      };
      usar.onclick = () => {
        if (!medir.disabled) {
          P.dice('Todavía no la mediste. Lo que dice la etiqueta puede estar mal, y router hay uno solo.', 'mal');
          return;
        }
        if (i === 3) {
          lista.querySelectorAll('button').forEach((b) => {
            b.disabled = true;
          });
          fila.classList.add('ok');
          P.dice('Luz verde. Mismos voltios, amperes de sobra y el centro positivo.', 'bien');
          ok();
          return;
        }
        errores++;
        usar.disabled = true;
        P.dice(
          {
            0: 'No prende. Le faltan voltios. No se rompe, pero no arranca.',
            1: 'La sacás a tiempo: el centro es negativo. Con los cables al revés lo quemabas.',
            2: 'Prende… y se apaga. Prende… y se apaga. No le alcanza la corriente: pide 1 A y le da 0,3.',
          }[i],
          'mal',
        );
      };
      lista.append(fila);
    });
    P.solucion(async () => {
      const b = lista.lastElementChild.querySelectorAll('button');
      b[0].click();
      await espera(60);
      b[1].click();
    });
  });
  await P.sigue('Ver qué pasa');
  return {errores};
}
