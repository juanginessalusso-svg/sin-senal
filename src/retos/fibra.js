import {azar, E, panel, svg} from './base.js';

// Capítulo 3. Encontrar el corte midiendo por mitades. El corte cambia en cada partida.
const N = 9; // la central, siete postes y la casa
const X = (i) => (i < 5 ? 34 + i * 68 : 306 - (i - 5) * 68);
const Y = (i) => (i < 5 ? 40 : 150);
const NOMBRE = ['Central', '1', '2', '3', '4', '5', '6', '7', 'Julio'];

export async function fibra(J) {
  const P = panel(
    J,
    '¿Dónde está el corte?',
    'La luz sale de la central y no llega a lo de Julio. Tocá un poste para medir (20 minutos cada uno). Cuando sepas dónde está el corte, tocá la tijera.',
    [
      'Si en un poste hay luz, el corte está más adelante. Si no hay, está más atrás.',
      'Cada medida te puede sacar de encima la mitad de los postes. ¿Cuál está justo en el medio?',
      'Medí en el 4. Según lo que dé, medí en el medio de la mitad que queda.',
    ],
  );
  const corte = azar(N - 1); // el tramo entre corte y corte + 1
  const {s, pon, toca} = svg(340, 196);
  const reloj = E('<div class="reloj">17:00</div>');
  P.c.append(reloj, s);
  let min = 0;
  let medidas = 0;
  let errores = 0;
  const pasa = (m) => {
    min += m;
    const h = 17 * 60 + min;
    reloj.textContent = `${Math.floor(h / 60) % 24}:${String(h % 60).padStart(2, '0')}`;
  };
  const tijeras = [];
  const nodos = [];
  await new Promise((ok) => {
    for (let i = 0; i < N - 1; i++) {
      const g = pon('g', {class: 'tramo'});
      pon('line', {x1: X(i), y1: Y(i), x2: X(i + 1), y2: Y(i + 1), class: 'fib'}, g);
      const cx = (X(i) + X(i + 1)) / 2 + (i === 0 || i === N - 2 ? 7 : 0);
      const cy = (Y(i) + Y(i + 1)) / 2;
      pon('circle', {cx, cy, r: 24, class: 'agarre'}, g);
      pon('circle', {cx, cy, r: 12, class: 'tijera'}, g);
      pon('text', {x: cx, y: cy + 5, class: 'ico'}, g, '✂');
      tijeras.push(g);
      toca(g, `El corte está entre ${NOMBRE[i]} y ${NOMBRE[i + 1]}`, () => {
        if (!medidas) {
          P.dice('Medí primero. Adivinar sale caro cuando hay que subirse a un poste.', 'mal');
          return;
        }
        if (i !== corte) {
          errores++;
          pasa(40);
          g.classList.add('sano');
          P.dice('Subís, abrís la caja y ese tramo está sano. Perdiste 40 minutos. Mirá entre qué dos medidas desaparece la luz.', 'mal');
          return;
        }
        g.classList.add('roto');
        s.style.pointerEvents = 'none';
        P.dice(
          medidas <= 3 && !errores
            ? `Ahí está, con ${medidas} ${medidas === 1 ? 'medida' : 'medidas'}. Partir el problema al medio le gana siempre a ir poste por poste.`
            : 'Ahí está. Partiendo el problema al medio, con tres medidas alcanzaba.',
          'bien',
        );
        ok();
      });
    }
    for (let i = 0; i < N; i++) {
      const g = pon('g', {class: 'nodo' + (i && i < N - 1 ? '' : ' fijo')});
      nodos.push(g);
      const punta = i === 0 || i === N - 1;
      if (!punta) pon('circle', {cx: X(i), cy: Y(i), r: 24, class: 'agarre'}, g);
      pon('rect', {x: X(i) - (punta ? 28 : 15), y: Y(i) - 15, width: punta ? 56 : 30, height: 30, rx: 6}, g);
      pon('text', {x: X(i), y: Y(i) + 5, class: 'n1'}, g, NOMBRE[i]);
      const v = pon('text', {x: X(i) - (i === 4 ? 34 : 0), y: Y(i) + 32, class: 'n2'}, g, i === 0 ? '−3,0 dBm' : i === N - 1 ? 'sin luz' : '');
      if (i === 0) g.classList.add('va');
      if (i === N - 1) g.classList.add('no');
      if (punta) continue;
      toca(g, `Medir en el poste ${i}`, () => {
        if (g.dataset.m) return;
        g.dataset.m = 1;
        medidas++;
        pasa(20);
        const hay = i <= corte;
        v.textContent = hay ? `−${(3 + i * 0.3).toFixed(1).replace('.', ',')} dBm` : 'sin luz';
        g.classList.add(hay ? 'va' : 'no');
        J.son.pip(hay ? 900 : 240, 0.08, 0.04);
        P.dice(hay ? `En el ${i} hay luz. El corte está más adelante.` : `En el ${i} no hay luz. El corte está más atrás.`);
      });
    }
    P.solucion(() => {
      let a = 0;
      let b = N - 1;
      while (b - a > 1) {
        const m = (a + b) >> 1;
        nodos[m].dispatchEvent(new Event('click'));
        if (m <= corte) a = m;
        else b = m;
      }
      tijeras[a].dispatchEvent(new Event('click'));
    });
  });
  await P.sigue('Subir la escalera');
  return {medidas, errores, min};
}
