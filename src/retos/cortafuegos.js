import {E, espera, panel} from './base.js';

// Capítulo 2. Reglas de un cortafuegos: se leen de arriba para abajo y manda la primera que coincide.
const RED = {al: 'Alumnos', doc: 'Docentes', not: 'Compu de las notas', net: 'Internet', '*': 'Todos'};
const REGLAS = [
  ['doc443', 1, 'doc', 'not', 443],
  ['docTodo', 1, 'doc', 'not', 0],
  ['alNo', 0, 'al', 'not', 0],
  ['net', 1, '*', 'net', 0],
  ['nada', 0, '*', '*', 0],
  ['todo', 1, '*', '*', 0],
];
const PRUEBAS = [
  ['doc', 'not', 443, 1, 'Un docente carga notas por la página (443)'],
  ['doc', 'not', 3306, 0, 'Un docente toca la base de datos (3306)'],
  ['al', 'not', 443, 0, 'Un alumno abre el sistema de notas'],
  ['al', 'net', 443, 1, 'Un alumno busca algo en internet'],
  ['doc', 'net', 443, 1, 'Un docente entra a internet'],
  ['net', 'not', 443, 0, 'Alguien de afuera llega a las notas'],
];
/** Qué regla decide un paquete: la primera que coincide. Si no coincide ninguna, pasa. */
export const decide = (orden, de, a, puerto) => {
  const i = orden.findIndex((k) => {
    const [, , d, h, p] = REGLAS.find((r) => r[0] === k);
    return (d === '*' || d === de) && (h === '*' || h === a) && (!p || p === puerto);
  });
  return {i, pasa: i < 0 || !!REGLAS.find((r) => r[0] === orden[i])[1]};
};

export async function cortafuegos(J) {
  const P = panel(J, 'Quién puede hablar con quién', 'Las redes ya están separadas, pero los docentes tienen que poder cargar notas. Armá la lista de reglas.', [
    'El cortafuegos lee de arriba para abajo y se queda con la primera regla que coincide. Lo que esté más abajo ya no cuenta.',
    'Primero los permisos justos, y al final una regla que bloquee todo lo demás.',
    'Alcanza con tres: docentes a las notas por el 443, todos a internet, y bloquear todo al final.',
  ]);
  P.c.append(
    E(`<div class="muro"><h3 class="pregunta">Reglas puestas</h3><ol class="reglas"></ol>
      <h3 class="pregunta">Para sumar</h3><div class="reglas sueltas"></div>
      <div class="bot"><button class="pri">Mandar seis paquetes</button></div><ul class="pruebas"></ul></div>`),
  );
  const puestas = P.c.querySelector('ol'),
    sueltas = P.c.querySelector('.sueltas'),
    lista = P.c.querySelector('.pruebas'),
    probar = P.c.querySelector('.pri');
  let orden = ['todo'];
  let ocupado = false;
  const texto = ([, si, d, h, p]) => `<b class="${si ? 'verde' : 'rojo'}">${si ? 'Permitir' : 'Bloquear'}</b> <span>${RED[d]}</span> → <span>${RED[h]}</span> · <small>${p ? 'puerto ' + p : 'cualquier puerto'}</small>`;
  const cambia = (n) => {
    if (ocupado) return;
    orden = n;
    J.son.golpe(480, 0.04, 0.1);
    lista.replaceChildren();
    P.dice('');
    ve();
  };
  const ve = () => {
    puestas.replaceChildren(
      ...orden.map((k, i) => {
        const li = E(`<li data-k="${k}"><div>${texto(REGLAS.find((r) => r[0] === k))}</div><button class="sube" aria-label="Subir">▲</button><button class="saca" aria-label="Sacar">✕</button></li>`);
        li.querySelector('.sube').disabled = !i;
        li.querySelector('.sube').onclick = () => {
          const n = [...orden];
          [n[i - 1], n[i]] = [n[i], n[i - 1]];
          cambia(n);
        };
        li.querySelector('.saca').onclick = () => cambia(orden.filter((x) => x !== k));
        return li;
      }),
    );
    if (!orden.length) puestas.append(E('<li><div>Sin reglas: pasa todo.</div></li>'));
    sueltas.replaceChildren(
      ...REGLAS.filter((r) => !orden.includes(r[0])).map((r) => {
        const b = E(`<button data-k="${r[0]}"><div>${texto(r)}</div><i>+</i></button>`);
        b.onclick = () => cambia([...orden, r[0]]);
        return b;
      }),
    );
  };
  ve();
  let errores = 0;
  await new Promise((ok) => {
    probar.onclick = async () => {
      if (ocupado) return;
      ocupado = true;
      probar.disabled = true;
      P.dice('');
      lista.replaceChildren();
      let mal = null;
      for (const [de, a, p, debe, n] of PRUEBAS) {
        const {i, pasa} = decide(orden, de, a, p),
          bien = pasa === !!debe;
        if (!bien) mal ??= {de, a, p, pasa, i};
        puestas.querySelectorAll('li').forEach((l, k) => l.classList.toggle('viaja', k === i));
        const li = E(`<li class="${bien ? 'si' : 'no'}"><span></span> · <small></small> <small></small></li>`),
          [x, y] = li.querySelectorAll('small');
        li.querySelector('span').textContent = n;
        x.textContent = pasa ? 'pasó' : 'frenado';
        y.textContent = i < 0 ? 'sin regla' : `por la regla ${i + 1}`;
        lista.append(li);
        J.son.pip(bien ? 720 : 240, 0.05, 0.04);
        await espera(J.prueba ? 1 : 480);
      }
      puestas.querySelectorAll('li').forEach((l) => l.classList.remove('viaja'));
      ocupado = false;
      if (!mal) {
        P.dice('Pasa lo justo y nada más. Lo último siempre es "bloquear todo": así, lo que nadie pensó queda afuera.', 'bien');
        P.c.querySelectorAll('.reglas button').forEach((b) => (b.disabled = true));
        ok();
        return;
      }
      errores++;
      probar.disabled = false;
      P.dice(
        !mal.pasa
          ? 'Alguien se quedó sin poder trabajar. Mirá qué regla lo frenó: quizás está demasiado arriba.'
          : mal.p === 3306
            ? 'Un docente llegó a la base de datos. Para cargar notas alcanza con un puerto.'
            : mal.i < 0
              ? 'Pasó algo que ninguna regla nombra. Falta decir qué hacer con todo lo demás.'
              : 'Pasó alguien que no debía. Fijate qué regla lo dejó: cuanto más amplia, más peligrosa.',
        'mal',
      );
    };
    P.solucion(() => {
      puestas.querySelectorAll('.saca').forEach(() => puestas.querySelector('.saca').click());
      for (const k of ['doc443', 'net', 'nada']) sueltas.querySelector(`[data-k=${k}]`).click();
      probar.click();
    });
  });
  await P.sigue('Dejarlo funcionando');
  return {errores};
}
