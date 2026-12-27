import {E, espera, mezcla, panel} from './base.js';

// Capítulo 1. Armar la ficha y después encontrar, con el probador, qué tienen mal otros cables.
const HILOS = [
  ['blanco y naranja', '#f28c28', 1],
  ['naranja', '#f28c28'],
  ['blanco y verde', '#36a852', 1],
  ['azul', '#2f74d0'],
  ['blanco y azul', '#2f74d0', 1],
  ['verde', '#36a852'],
  ['blanco y marrón', '#8a5a35', 1],
  ['marrón', '#8a5a35'],
];
const pinta = ([, color, rayado]) => (rayado ? `repeating-linear-gradient(0deg,#f6f4ee 0 7px,${color} 7px 13px)` : color);

export async function cable(J) {
  const P = panel(J, 'Armar la ficha', 'Tocá los hilos en el orden de la hoja de Osvaldo, de izquierda a derecha.', [
    'Mirá la hoja: el primero es el blanco y naranja.',
    'Ojo: el azul y el verde no van juntos con su pareja. El azul es el cuarto y el verde, el sexto.',
  ]);
  P.c.append(
    E(`<ol class="orden">${HILOS.map((h) => `<li>${h[0]}</li>`).join('')}</ol>`),
    E(`<div class="ficha">${HILOS.map(() => '<i></i>').join('')}</div>`),
    E('<div class="hilos"></div>'),
  );
  const lugares = P.c.querySelectorAll('.ficha i');
  const caja = P.c.querySelector('.hilos');
  let n = 0;
  await new Promise((ok) => {
    const boton = new Map();
    mezcla(HILOS).forEach((h) => {
      const b = E(`<button class="hilo"><i></i><span>${h[0]}</span></button>`);
      b.firstChild.style.background = pinta(h);
      boton.set(h, b);
      b.onclick = () => {
        if (HILOS[n] !== h) {
          P.dice(`Ese no va ahí. Sigue el ${HILOS[n][0]}.`, 'mal');
          return;
        }
        lugares[n].style.background = pinta(h);
        b.disabled = true;
        n++;
        J.son.toca();
        if (n < 8) {
          P.dice(`${n} de 8`);
          return;
        }
        P.dice('Ficha lista. Es el mismo orden en casi cualquier cable de red del mundo: se llama T568B.', 'bien');
        ok();
      };
      caja.append(b);
    });
    P.solucion(() => HILOS.forEach((h) => boton.get(h).click()));
  });
  await P.sigue('Probar el cable');
}

// Cada cable es la lista de a qué hilo llega cada luz. 0 es que no llega.
const CAJON = [
  {
    n: 'Cable gris',
    llega: [1, 2, 6, 4, 5, 3, 7, 8],
    falla: 'cruzado',
    sobre: [3, 6],
    bien: 'El 3 y el 6 están cambiados. Alguien puso el verde con su pareja: queda lindo, pero no anda.',
  },
  {
    n: 'Cable azul',
    llega: [1, 2, 3, 0, 5, 6, 7, 8],
    falla: 'cortado',
    sobre: [4],
    bien: 'El 4 no llega: ese hilo está cortado. Raro, pero así algunos equipos andan igual, lento.',
  },
  {
    n: 'Cable de la terraza',
    llega: [2, 1, 3, 4, 5, 0, 7, 8],
    falla: 'doble',
    sobre: [1, 2, 6],
    bien: 'Tenía dos problemas: el 1 y el 2 cambiados, y el 6 cortado. Cuando encontrás una falla, seguí mirando.',
  },
];

export async function probador(J) {
  const P = panel(
    J,
    'El cajón de los cables malos',
    'El probador prende las luces de a una, del 1 al 8. Si del otro lado prende otra, o ninguna, ahí está la falla. Marcá todos los hilos malos.',
    [
      'Mirá las dos filas a la vez. Cuando arriba prende la 3, ¿qué prende abajo?',
      'Tocá "Otra vez" las veces que quieras, y marcá solo los números que no coinciden.',
    ],
  );
  for (const c of CAJON) {
    P.c.replaceChildren(
      E(`<div class="probador"><h3>${c.n}</h3>
      <div class="luces"><span>Acá</span>${HILOS.map((_, i) => `<i>${i + 1}</i>`).join('')}</div>
      <div class="luces"><span>Allá</span>${HILOS.map((_, i) => `<i>${i + 1}</i>`).join('')}</div>
      <div class="marcas-hilo">${HILOS.map((h, i) => `<button aria-pressed="false" aria-label="Hilo ${i + 1}, ${h[0]}"><i style="background:${pinta(h)}"></i>${i + 1}</button>`).join('')}</div>
      <div class="bot"><button class="sec otra">Otra vez</button><button class="pri listo">Estos están mal</button></div></div>`),
    );
    const [aca, alla] = [...P.c.querySelectorAll('.luces')].map((l) => l.querySelectorAll('i'));
    const hilos = [...P.c.querySelectorAll('.marcas-hilo button')];
    hilos.forEach((b) => {
      b.onclick = () => {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        J.son.toca();
      };
    });
    let vuelta = 0;
    const corre = async () => {
      const mia = ++vuelta;
      for (let i = 0; i < 8; i++) {
        if (mia !== vuelta) return;
        aca.forEach((l, k) => l.classList.toggle('si', k === i));
        alla.forEach((l, k) => l.classList.toggle('si', k === c.llega[i] - 1));
        J.son.pip(500 + i * 60, 0.03, 0.02);
        await espera(J.prueba ? 1 : 620);
      }
      if (mia === vuelta) [...aca, ...alla].forEach((l) => l.classList.remove('si'));
    };
    P.c.querySelector('.otra').onclick = corre;
    P.dice('');
    corre();
    await new Promise((ok) => {
      const listo = P.c.querySelector('.listo');
      listo.onclick = () => {
        const m = hilos.map((b, i) => (b.getAttribute('aria-pressed') === 'true' ? i + 1 : 0)).filter(Boolean);
        const faltan = c.sobre.filter((x) => !m.includes(x)).length;
        const sobran = m.filter((x) => !c.sobre.includes(x)).length;
        if (!m.length) P.dice('Marcá los hilos que no coinciden.', 'mal');
        else if (sobran) P.dice(`Marcaste ${sobran === 1 ? 'uno que anda' : sobran + ' que andan'} bien. Mirá de nuevo.`, 'mal');
        else if (faltan) P.dice('Vas bien, pero falta alguno.', 'mal');
        else {
          vuelta++;
          listo.disabled = true;
          P.dice(c.bien, 'bien');
          setTimeout(ok, J.prueba ? 5 : 3200);
        }
      };
      P.solucion(() => {
        hilos.forEach((b, i) => {
          if (c.sobre.includes(i + 1) !== (b.getAttribute('aria-pressed') === 'true')) b.click();
        });
        listo.click();
      });
    });
  }
  await P.sigue('Guardar los cables');
}
