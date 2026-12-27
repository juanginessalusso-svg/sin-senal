import {cada, E, panel, svg} from './base.js';

// Capítulo 6. Aislar sin apagar lo que mantiene viva a la gente.
const EQUIPOS = {
  adm: ['Admisión', 70, 30],
  turnos: ['Turnos', 262, 30],
  serv: ['Historias', 165, 108],
  copias: ['Copias', 292, 160],
  lab: ['Laboratorio', 62, 210],
  rayos: ['Rayos', 225, 240],
  centro: ['Monitores', 98, 334],
  tera: ['Terapia', 284, 334],
};
const CABLES = [
  ['adm', 'serv'],
  ['turnos', 'adm'],
  ['turnos', 'serv'],
  ['serv', 'lab'],
  ['serv', 'rayos'],
  ['serv', 'copias'],
  ['lab', 'centro'],
  ['rayos', 'tera'],
  ['centro', 'tera'],
];
const VITAL = 8;

function ronda(J) {
  return new Promise((fin) => {
    const P = panel(
      J,
      'Cortar a tiempo',
      'El virus pasa por los cables. Tocá una tijera para desconectar. El cable celeste lleva los latidos de nueve personas.',
      [
        'No hace falta cortar todo. ¿Por dónde puede salir lo que ya está infectado?',
        'Historias ya está perdida. De ahí salen tres cables hacia lo que todavía está sano.',
        'Cortá Historias–Copias, Historias–Laboratorio e Historias–Rayos. El celeste no se toca.',
      ],
    );
    const {s, pon, toca} = svg(340, 366);
    const estado = E('<p class="chico">Ya está en Turnos, Admisión e Historias. El tiempo corre desde tu primer corte.</p>');
    P.c.append(estado, s);
    const mal = new Set(['turnos', 'adm', 'serv']);
    const corta = new Set();
    const lineas = [];
    const G = {};
    let t = 11;
    let libre = 0;
    let para = null;
    const ve = () => {
      for (const k in EQUIPOS) G[k].classList.toggle('inf', mal.has(k));
      lineas.forEach((g, i) => g.classList.toggle('cor', corta.has(i)));
    };
    const paso = () => {
      if (--t > 0) {
        estado.textContent = `Salta de nuevo en ${t} segundos.`;
        return;
      }
      t = 7;
      const nuevos = [];
      CABLES.forEach(([a, b], i) => {
        if (corta.has(i)) return;
        if (mal.has(a) && !mal.has(b)) nuevos.push(b);
        if (mal.has(b) && !mal.has(a)) nuevos.push(a);
      });
      nuevos.forEach((k) => mal.add(k));
      ve();
      if (nuevos.length) J.son.mal();
      const lat = !corta.has(VITAL);
      if (mal.has('tera') || mal.has('centro')) {
        para();
        s.style.pointerEvents = 'none';
        P.dice('Llegó a terapia. Las enfermeras pasan a controlar a mano. Volvé atrás y probá de nuevo.', 'mal');
        P.sigue('Intentar otra vez').then(() => fin(null));
      } else if (!nuevos.length) {
        para();
        s.style.pointerEvents = 'none';
        const cop = !mal.has('copias');
        estado.textContent = 'No tiene por dónde salir.';
        P.dice(
          `Frenado. ${lat ? 'Terapia nunca perdió los latidos.' : 'Pero cortaste los latidos de terapia: una enfermera por cama, toda la noche.'} ${cop ? 'Y salvaste el servidor de copias.' : 'El servidor de copias se perdió.'}`,
          lat ? 'bien' : 'mal',
        );
        P.sigue('Seguir').then(() => fin({lat, cop, perdidos: mal.size}));
      }
    };
    CABLES.forEach(([a, b], i) => {
      const [A, B] = [EQUIPOS[a], EQUIPOS[b]];
      const g = pon('g', {class: 'cable' + (i === VITAL ? ' vital' : '')});
      const p = {x1: A[1], y1: A[2], x2: B[1], y2: B[2]};
      const cx = (A[1] + B[1]) / 2;
      const cy = (A[2] + B[2]) / 2;
      pon('line', {...p, class: 'toque'}, g);
      pon('line', {...p, class: 'ver'}, g);
      pon('circle', {cx, cy, r: 12, class: 'tijera'}, g);
      pon('text', {x: cx, y: cy + 5, class: 'ico'}, g, '✂');
      lineas.push(g);
      toca(g, `cable entre ${A[0]} y ${B[0]}`, () => {
        if (!J.prueba && Date.now() < libre) {
          P.dice('Todavía estás corriendo al otro cable.', 'mal');
          return;
        }
        libre = Date.now() + 1800;
        if (corta.has(i)) corta.delete(i);
        else corta.add(i);
        P.dice(corta.has(i) ? 'Cortado. Corré al próximo.' : 'Lo volviste a enchufar.');
        J.son.toca();
        ve();
        para ??= cada(J, 1000, paso);
      });
    });
    for (const [k, [n, x, y]] of Object.entries(EQUIPOS)) {
      const g = (G[k] = pon('g', {class: 'nodo fijo' + (k === 'tera' || k === 'centro' ? ' vital' : '')}));
      const w = n.length * 7.6 + 22;
      pon('rect', {x: x - w / 2, y: y - 17, width: w, height: 34, rx: 7}, g);
      pon('text', {x, y: y + 5, class: 'n1'}, g, n);
    }
    ve();
    P.solucion(async () => {
      for (const i of [3, 4, 5]) {
        libre = 0;
        lineas[i].dispatchEvent(new Event('click'));
      }
    });
  });
}

export async function virus(J) {
  let r = null;
  let vueltas = 0;
  while (!r) {
    r = await ronda(J);
    vueltas++;
  }
  return {...r, vueltas};
}
