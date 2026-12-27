import {E, panel, svg} from './base.js';

// Capítulo 1. Dónde poner el router: la señal baja con la distancia y con cada pared.
const PAREDES = [
  // x1, y1, x2, y2, cuánto frena (dB)
  [10, 10, 330, 10, 9],
  [10, 230, 330, 230, 9],
  [10, 10, 10, 230, 9],
  [330, 10, 330, 230, 9],
  [170, 10, 170, 135, 7],
  [170, 180, 170, 230, 9], // la medianera, con el hueco del portón
  [10, 120, 110, 120, 4],
  [230, 110, 330, 110, 4],
  [110, 120, 110, 165, 4],
  [246, 110, 246, 160, 13], // la heladera y el horno: metal
];
const LUGARES = [
  {n: 'Pieza de Teo', x: 52, y: 60, min: -64},
  {n: 'Cocina de Osvaldo', x: 296, y: 150, min: -64},
  {n: 'Taller', x: 280, y: 48, min: -64},
];
const cruza = (ax, ay, bx, by, [cx, cy, dx, dy]) => {
  const lado = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px);
  return lado(ax, ay, bx, by, cx, cy) * lado(ax, ay, bx, by, dx, dy) < 0 && lado(cx, cy, dx, dy, ax, ay) * lado(cx, cy, dx, dy, bx, by) < 0;
};
export const senal = (rx, ry, x, y) => {
  let s = -33 - 22 * Math.log10(Math.max(12, Math.hypot(x - rx, y - ry)) / 12);
  for (const p of PAREDES) if (cruza(rx, ry, x, y, p)) s -= p[4];
  return s;
};
export const sirve = (x, y) => LUGARES.every((l) => senal(x, y, l.x, l.y) >= l.min);

export async function cobertura(J) {
  const P = panel(J, 'Que llegue a las dos casas', 'Arrastrá el router. Los tres lugares tienen que quedar en verde a la vez.', [
    'Cada pared se come un pedazo de señal, y el metal de la heladera se come mucho más.',
    'En la medianera hay un hueco. Por ahí la señal pasa sin perder nada.',
    'Probá en la mitad de abajo, cerca del hueco, y movelo de a poquito.',
  ]);
  const {s, pon} = svg(340, 240, 'mapa plano');
  const celdas = [];
  const T = 10;
  for (let y = 10; y < 230; y += T)
    for (let x = 10; x < 330; x += T) celdas.push([pon('rect', {x, y, width: T + 0.4, height: T + 0.4, class: 'celda'}), x + T / 2, y + T / 2]);
  PAREDES.forEach(([x1, y1, x2, y2, f]) => pon('line', {x1, y1, x2, y2, class: f > 12 ? 'pared metal' : 'pared'}));
  pon('text', {x: 90, y: 26, class: 'n2'}, s, 'Casa de Teo');
  pon('text', {x: 250, y: 26, class: 'n2'}, s, 'Casa de Osvaldo');
  LUGARES.forEach((l) => {
    l.o = pon('circle', {cx: l.x, cy: l.y, r: 7, class: 'lugar'});
  });
  const r = pon('g', {class: 'router', tabindex: 0, role: 'slider', 'aria-label': 'Router. Movelo con las flechas'});
  pon('circle', {r: 22, class: 'agarre'}, r);
  pon('rect', {x: -11, y: -5, width: 22, height: 11, rx: 3}, r);
  pon('path', {d: 'M-7 -5V-14M7 -5V-14'}, r);
  const barras = E(`<div class="barras">${LUGARES.map((l) => `<div><span>${l.n}</span><i><b></b></i><output></output></div>`).join('')}</div>`);
  const listo = E('<button class="pri">Dejarlo acá</button>');
  P.c.append(s, barras, listo);
  let x = 288;
  let y = 60;
  const ve = () => {
    r.setAttribute('transform', `translate(${x} ${y})`);
    for (const [c, cx, cy] of celdas) {
      const v = senal(x, y, cx, cy);
      c.style.fill = v > -56 ? '#1f8a57' : v >= -64 ? '#3f7a3c' : v > -76 ? '#80682a' : '#4c2427';
    }
    LUGARES.forEach((l, i) => {
      const v = senal(x, y, l.x, l.y);
      const f = barras.children[i];
      const bien = v >= l.min;
      l.o.classList.toggle('bien', bien);
      f.classList.toggle('bien', bien);
      f.querySelector('b').style.width = Math.max(4, Math.min(100, (v + 95) * 1.9)) + '%';
      f.querySelector('output').textContent = bien ? 'llega' : v > -76 ? 'se corta' : 'no llega';
    });
  };
  const mueve = (e) => {
    const c = s.getBoundingClientRect();
    x = Math.max(20, Math.min(320, ((e.clientX - c.left) / c.width) * 340));
    y = Math.max(20, Math.min(220, ((e.clientY - c.top) / c.height) * 240));
    ve();
  };
  let agarrado = false;
  s.style.touchAction = 'none';
  s.addEventListener('pointerdown', (e) => {
    agarrado = true;
    s.setPointerCapture(e.pointerId);
    mueve(e);
  });
  s.addEventListener('pointermove', (e) => {
    if (agarrado) mueve(e);
  });
  for (const k of ['pointerup', 'pointercancel'])
    s.addEventListener(k, () => {
      agarrado = false;
    });
  r.addEventListener('keydown', (e) => {
    const d = {ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5]}[e.key];
    if (!d) return;
    e.preventDefault();
    x = Math.max(20, Math.min(320, x + d[0]));
    y = Math.max(20, Math.min(220, y + d[1]));
    ve();
  });
  ve();
  await new Promise((ok) => {
    listo.onclick = () => {
      const f = LUGARES.filter((l) => senal(x, y, l.x, l.y) < l.min);
      if (f.length) {
        P.dice(`Todavía no: ${f.map((l) => l.n).join(' y ')} ${f.length > 1 ? 'quedan' : 'queda'} sin buena señal.`, 'mal');
        return;
      }
      listo.remove();
      s.style.pointerEvents = 'none';
      P.dice('Llega a los tres. El wifi es como una lámpara: lo que tapa la luz, tapa la señal. Por eso no se esconde en un armario.', 'bien');
      ok();
    };
    P.solucion(() => {
      for (y = 20; y <= 220; y += 4)
        for (x = 20; x <= 320; x += 4)
          if (sirve(x, y)) {
            ve();
            listo.click();
            return;
          }
    });
  });
  await P.sigue('Prender todo');
}
