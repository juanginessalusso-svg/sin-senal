import {E, panel} from './base.js';

// Capítulo 2. A cada persona, solo lo que necesita. Se prueba simulando que roban una clave.
const GENTE = [
  {n: 'Alumnos', usa: ['ver']},
  {n: 'Docentes', usa: ['ver', 'notas']},
  {n: 'Secretaría', usa: ['ver', 'legajos']},
  {n: 'Directora', usa: ['ver', 'legajos', 'borrar']},
];
const COSAS = [
  ['ver', 'Ver notas'],
  ['notas', 'Poner notas'],
  ['legajos', 'Ver legajos'],
  ['borrar', 'Borrar alumnos'],
];
const ROBO = {
  ver: 'mira notas ajenas',
  notas: 'cambia las notas de todos',
  legajos: 'se lleva direcciones y teléfonos de 400 familias',
  borrar: 'borra la escuela entera',
};

export async function permisos(J) {
  const P = panel(J, 'Arreglar lo que rompiste', 'Hoy todos usan la misma clave y pueden todo. Sacá lo que sobra. Nadie puede quedarse sin hacer su trabajo.', [
    'Pensá qué hace cada uno en un día normal. Si no lo hace nunca, sobra.',
    'Las notas las pone quien da clase. La directora no da clase.',
    'Borrar alumnos: que pueda una sola persona.',
  ]);
  const v = GENTE.map(() => new Set(COSAS.map((c) => c[0])));
  const t = E(
    `<div class="permisos">${GENTE.map((g, i) => `<fieldset><legend>${g.n}</legend>${COSAS.map(([k, n]) => `<button data-i="${i}" data-k="${k}" aria-pressed="true">${n}</button>`).join('')}</fieldset>`).join('')}</div>`,
  );
  const probar = E('<button class="pri">Simular un robo</button>');
  P.c.append(t, probar);
  t.querySelectorAll('button').forEach((b) => {
    b.onclick = () => {
      const s = v[b.dataset.i];
      const k = b.dataset.k;
      if (s.has(k)) s.delete(k);
      else s.add(k);
      b.setAttribute('aria-pressed', s.has(k));
      J.son.toca();
    };
  });
  let intentos = 0;
  await new Promise((ok) => {
    probar.onclick = () => {
      intentos++;
      for (const [i, g] of GENTE.entries()) {
        const falta = g.usa.find((k) => !v[i].has(k));
        if (falta) {
          P.dice(`Suena el teléfono. ${g.n}: "No puedo ${COSAS.find((c) => c[0] === falta)[1].toLowerCase()}. ¿Quién tocó esto?"`, 'mal');
          return;
        }
      }
      for (const [i, g] of GENTE.entries()) {
        const sobra = [...v[i]].reverse().find((k) => !g.usa.includes(k));
        if (sobra) {
          P.dice(`Roban una clave de ${g.n.toLowerCase()}. Con eso, el ladrón ${ROBO[sobra]}. Y no hacía falta que pudieran.`, 'mal');
          return;
        }
      }
      probar.remove();
      t.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
      P.dice('Roban una clave de alumno: ve notas. Nada más. Eso se llama mínimo privilegio: el daño queda chiquito.', 'bien');
      ok();
    };
    P.solucion(() => {
      t.querySelectorAll('button').forEach((b) => {
        if (v[b.dataset.i].has(b.dataset.k) && !GENTE[b.dataset.i].usa.includes(b.dataset.k)) b.click();
      });
      probar.click();
    });
  });
  await P.sigue('Guardar');
  return {intentos};
}
