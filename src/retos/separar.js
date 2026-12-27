import {E, espera, panel} from './base.js';

// Capítulo 2. Un solo aparato, varias redes: quién puede hablar con quién.
const GRUPOS = {
  a: ['Alumnos', '#4fb3ff'],
  d: ['Docentes', '#59d98c'],
  s: ['Dirección', '#c79bff'],
  t: ['Todas pasan', '#f3f1ec'],
};
const PUERTOS = [
  ['Salida a internet', '🌐'],
  ['Compu del aula', '🖥️'],
  ['Compu de la biblioteca', '🖥️'],
  ['Wifi de los alumnos', '📶'],
  ['Sala de docentes', '🖥️'],
  ['Impresora de docentes', '🖨️'],
  ['Compu de las notas', '🗂️'],
  ['Escritorio de la directora', '🖥️'],
];
// [de, a, tiene que llegar, cómo se cuenta]
const PRUEBAS = [
  [1, 0, 1, 'El aula entra a internet'],
  [2, 0, 1, 'La biblioteca entra a internet'],
  [3, 0, 1, 'El wifi de alumnos entra a internet'],
  [4, 5, 1, 'Los docentes imprimen'],
  [4, 0, 1, 'Los docentes entran a internet'],
  [7, 6, 1, 'La directora abre las notas'],
  [7, 0, 1, 'La directora entra a internet'],
  [1, 6, 0, 'Desde el aula no se ven las notas'],
  [3, 6, 0, 'Desde el wifi no se ven las notas'],
  [3, 7, 0, 'Desde el wifi no se llega a la directora'],
  [2, 5, 0, 'La biblioteca no usa la impresora de docentes'],
  [4, 6, 0, 'Los docentes no abren la compu de las notas'],
];
/** Dos puertos se ven si son de la misma red o si uno deja pasar a todas. */
export const llega = (g, a, b) => g[a] === g[b] || g[a] === 't' || g[b] === 't';

export async function separar(J) {
  const P = panel(J, 'Tres redes en un aparato', 'Hoy están todos juntos: por eso llegaste a las notas desde el aula. Elegí una red y tocá los puertos que le corresponden.', [
    'Poné juntos a los que trabajan juntos: las tres primeras compus son de alumnos.',
    'La compu de las notas va con la directora. La impresora, con los docentes.',
    'La salida a internet la usan las tres redes: ese puerto, y solo ese, va en "Todas pasan".',
  ]);
  const g = PUERTOS.map(() => 'a');
  let pincel = 'd';
  P.c.append(
    E(`<div class="redes"><div class="pinceles" role="radiogroup" aria-label="Red">${Object.entries(GRUPOS)
      .map(([k, [n, c]]) => `<button role="radio" data-k="${k}" style="--c:${c}"><i></i>${n}</button>`)
      .join('')}</div>
      <div class="aparato">${PUERTOS.map(([n, i], k) => `<button data-p="${k}"><b>${k + 1}</b><span>${i}</span><em>${n}</em><small></small></button>`).join('')}</div>
      <div class="bot"><button class="pri">Probar quién llega</button></div>
      <ul class="pruebas"></ul></div>`),
  );
  const pinceles = [...P.c.querySelectorAll('.pinceles button')];
  const puertos = [...P.c.querySelectorAll('.aparato button')];
  const lista = P.c.querySelector('.pruebas');
  const probar = P.c.querySelector('.bot button');
  const ve = () => {
    pinceles.forEach((b) => b.setAttribute('aria-checked', b.dataset.k === pincel));
    puertos.forEach((b, k) => {
      b.style.setProperty('--c', GRUPOS[g[k]][1]);
      b.querySelector('small').textContent = GRUPOS[g[k]][0];
    });
  };
  pinceles.forEach(
    (b) =>
      (b.onclick = () => {
        pincel = b.dataset.k;
        J.son.toca();
        ve();
      }),
  );
  let ocupado = false;
  puertos.forEach(
    (b, k) =>
      (b.onclick = () => {
        if (ocupado) return;
        g[k] = pincel;
        J.son.golpe(480, 0.04, 0.1);
        lista.replaceChildren();
        P.dice('');
        ve();
      }),
  );
  ve();
  await new Promise((ok) => {
    probar.onclick = async () => {
      if (ocupado) return;
      ocupado = true;
      probar.disabled = true;
      P.dice('');
      lista.replaceChildren();
      const mal = [];
      for (const [a, b, debe, n] of PRUEBAS) {
        const bien = llega(g, a, b) === !!debe;
        if (!bien) mal.push([a, b, debe, n]);
        puertos.forEach((q, k) => q.classList.toggle('viaja', k === a || k === b));
        const li = E(`<li class="${bien ? 'si' : 'no'}"></li>`);
        li.textContent = n;
        lista.append(li);
        J.son.pip(bien ? 720 : 240, 0.03, 0.03);
        await espera(J.prueba ? 1 : 170);
      }
      puertos.forEach((q) => q.classList.remove('viaja'));
      ocupado = false;
      if (!mal.length) {
        P.dice('Un solo aparato y tres redes que no se ven entre sí. En los equipos de verdad se llaman VLAN.', 'bien');
        ok();
        return;
      }
      probar.disabled = false;
      const fuga = mal.find((m) => !m[2]);
      const corte = mal.find((m) => m[2]);
      if (corte?.[1] === 0) P.dice('Alguien se quedó sin internet. La salida es una sola y la usan todos.', 'mal');
      else if (fuga && (g[fuga[0]] === 't' || (fuga[1] && g[fuga[1]] === 't'))) P.dice('"Todas pasan" deja entrar a cualquiera. Usalo solo donde todos tienen que llegar.', 'mal');
      else if (fuga) P.dice(`${mal.length === 1 ? 'Falta una' : `Faltan ${mal.length}`}. Todavía hay gente que llega donde no debe.`, 'mal');
      else P.dice('Separaste de más: alguien no llega a lo que usa todos los días.', 'mal');
    };
    P.solucion(() => {
      ['t', 'a', 'a', 'a', 'd', 'd', 's', 's'].forEach((r, k) => {
        pinceles.find((b) => b.dataset.k === r).click();
        puertos[k].click();
      });
      probar.click();
    });
  });
  await P.sigue('Guardar los cambios');
}
