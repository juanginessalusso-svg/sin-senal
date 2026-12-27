import {E, panel} from './base.js';

// Capítulo 2. Armar una clave larga que se pueda recordar. El tiempo sale de contar combinaciones.
const FICHAS = [
  ['mate', 1],
  ['escuela', 0, 'Es lo primero que prueba cualquiera que sepa dónde está.'],
  ['paraguas', 1],
  ['1234', 0, 'Está en todas las listas de claves robadas.'],
  ['violeta', 1],
  ['Marta', 0, 'Es el nombre de la directora: está en la puerta.'],
  ['tornillo', 1],
  ['!', 2],
  ['ballena', 1],
  ['2008', 0, 'Los años son de lo más adivinable.'],
  ['domingo', 1],
  ['7', 2],
];
// Quien ataca prueba palabras enteras de una lista de 10.000, a mil millones por segundo
const segundos = (l) => l.reduce((n, [, t]) => n * (t === 1 ? 10000 : t === 2 ? 40 : 3), 1) / 1e9 / 2;
const dicho = (s) => {
  if (s < 1) return 'menos de un segundo';
  for (const [n, u, us] of [
    [60, 'segundo', 'segundos'],
    [60, 'minuto', 'minutos'],
    [24, 'hora', 'horas'],
    [365, 'día', 'días'],
    [1e3, 'año', 'años'],
    [1e3, 'mil años', 'mil años'],
    [1e9, 'millón de años', 'millones de años'],
  ]) {
    if (s < n) return `${Math.round(s).toLocaleString('es-AR')} ${Math.round(s) === 1 ? u : us}`;
    s /= n;
  }
  return 'más que la edad del universo';
};

export async function clave(J) {
  const P = panel(J, 'La clave nueva', 'Armá una que aguante mil años de intentos y que la directora pueda recordar sin anotarla. Hasta cinco fichas.', [
    'Una clave corta y rara es más débil que una larga y fácil.',
    'Las palabras que tienen que ver con ella o con la escuela casi no suman.',
    'Probá con cinco palabras comunes que no tengan nada que ver entre sí.',
  ]);
  const caja = E('<div class="clave"><output class="frase">…</output><div class="barra"><i></i></div><p>Se adivina en <b></b></p></div>');
  const fichas = E('<div class="fichas"></div>');
  const listo = E('<button class="pri">Usar esta</button>');
  P.c.append(caja, fichas, listo);
  const puestas = [];
  const ve = () => {
    const s = puestas.length ? segundos(puestas) : 0;
    caja.querySelector('.frase').textContent = puestas.map((f) => f[0]).join(' ') || '…';
    caja.querySelector('b').textContent = dicho(s);
    caja.querySelector('i').style.width = Math.min(100, Math.max(0, (Math.log10(s + 1) / 11) * 100)) + '%';
  };
  FICHAS.forEach((f) => {
    const b = E(`<button aria-pressed="false">${f[0]}</button>`);
    b.onclick = () => {
      const i = puestas.indexOf(f);
      if (i >= 0) puestas.splice(i, 1);
      else if (puestas.length < 5) puestas.push(f);
      else {
        P.dice('Con más de cinco se la va a tener que anotar. Sacá alguna.', 'mal');
        return;
      }
      b.setAttribute('aria-pressed', i < 0);
      J.son.toca();
      P.dice(i < 0 && f[2] ? f[2] : '');
      ve();
    };
    fichas.append(b);
  });
  ve();
  await new Promise((ok) => {
    listo.onclick = () => {
      const s = puestas.length ? segundos(puestas) : 0;
      if (s < 3.15e10) {
        P.dice(s < 86400 ? `Con esa entran en ${dicho(s)}. Es la misma historia que el papelito.` : 'Está mejor, pero todavía no llega a mil años.', 'mal');
        return;
      }
      listo.remove();
      fichas.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
      P.dice('Larga, fácil de recordar y sin nada personal. El largo le gana a los símbolos raros.', 'bien');
      ok();
    };
    P.solucion(() => {
      FICHAS.forEach((f, i) => {
        if (f[1] === 1 && puestas.length < 5) fichas.children[i].click();
      });
      listo.click();
    });
  });
  await P.sigue('Cambiar la clave');
}
