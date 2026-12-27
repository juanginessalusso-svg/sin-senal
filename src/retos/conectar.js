import {E, angosta, panel, svg} from './base.js';

// Capítulo 1. Enchufar los equipos de una casa. Cada cable cambia lo que pasa de verdad con las luces.
// Cada equipo: [nombre, x, y, ancho, alto, [[boca, etiqueta, tipo], …], [luces]]
const ANCHO = {
  w: 680,
  h: 392,
  pared: [16, 34, 112, 104],
  modem: [176, 34, 176, 116],
  router: [396, 34, 270, 116],
  compu: [440, 254, 200, 112],
  zapa: [30, 266, 250, 92],
};
const ALTO = {
  w: 360,
  h: 610,
  pared: [8, 14, 112, 104],
  modem: [160, 14, 192, 116],
  router: [36, 176, 316, 116],
  compu: [160, 352, 192, 112],
  zapa: [8, 506, 250, 92],
};
const EQUIPOS = {
  pared: {n: 'Pared', bocas: [['pared.linea', 'línea', 'tel']], luces: []},
  modem: {
    n: 'Módem',
    bocas: [
      ['modem.linea', 'línea', 'tel'],
      ['modem.red', 'red', 'red'],
      ['modem.luz', 'corr.', 'luz'],
    ],
    luces: ['luz', 'línea'],
  },
  router: {
    n: 'Router de la basura',
    bocas: [
      ['router.luz', 'corr.', 'luz'],
      ['router.wan', 'WAN', 'red'],
      ['router.1', '1', 'red'],
      ['router.2', '2', 'red'],
      ['router.3', '3', 'red'],
    ],
    luces: ['luz', 'internet', 'wifi'],
  },
  compu: {n: 'Compu de Osvaldo', bocas: [['compu.red', 'red', 'red']], luces: ['internet']},
  zapa: {
    n: 'Zapatilla',
    bocas: [
      ['zapa.1', '', 'luz'],
      ['zapa.2', '', 'luz'],
      ['zapa.3', '', 'luz'],
    ],
    luces: [],
  },
};
const NOMBRE_TIPO = {tel: 'del teléfono', red: 'de red', luz: 'de corriente'};
const COLOR = {tel: ['#c9c3b4'], luz: ['#2b2f34'], red: ['#3d8bff', '#ffc53d', '#ff6b4a', '#48c774']};

/** Qué anda con los cables como están. `une` dice con quién está conectada cada boca. */
export function mide(une) {
  const va = (a, empieza) => !!une[a]?.startsWith(empieza);
  const modem = va('modem.luz', 'zapa');
  const linea = modem && une['modem.linea'] === 'pared.linea';
  const router = va('router.luz', 'zapa');
  const internet = router && linea && une['router.wan'] === 'modem.red';
  const alReves = linea && router && /^router\.\d/.test(une['modem.red'] || '');
  const porRouter = router && /^router\.\d/.test(une['compu.red'] || '');
  const directo = linea && une['compu.red'] === 'modem.red';
  return {modem, linea, router, internet, alReves, compu: directo || (porRouter && internet), directo, porRouter, lista: internet && porRouter};
}

export async function conectar(J) {
  const P = panel(J, 'Armar la red', 'Arrastrá cada cable de una boca a otra, o tocá las dos. Las luces te dicen qué anda. Para desenchufar, tocá una boca ocupada.', [
    'Empezá por la corriente: el módem y el router van a la zapatilla.',
    'Seguí el camino de internet: entra por la pared, pasa por el módem, después por el router y recién ahí llega a la compu.',
    'En el router, la boca WAN es la entrada. Las numeradas son las salidas. Módem "red" con WAN, y la compu con la 1.',
  ]);
  const D = angosta() ? ALTO : ANCHO;
  const {s, pon, toca} = svg(D.w, D.h, 'conexion');
  const defs = pon('defs');
  defs.innerHTML = `<linearGradient id="caja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a444e"/><stop offset=".14" stop-color="#2a323a"/><stop offset="1" stop-color="#1a2026"/></linearGradient>
    <linearGradient id="clara" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f1e9"/><stop offset="1" stop-color="#c9c4b7"/></linearGradient>
    <linearGradient id="mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3f29"/><stop offset="1" stop-color="#3a2718"/></linearGradient>
    <filter id="veta" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".006 .16" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .08 0 0 0 0 .04 0 0 0 0 .02 1.5 0 0 0 -.45"/></filter>`;
  pon('rect', {x: 0, y: 0, width: D.w, height: D.h, rx: 10, fill: 'url(#mesa)'});
  pon('rect', {x: 0, y: 0, width: D.w, height: D.h, rx: 10, filter: 'url(#veta)'});
  const luces = {};
  const boca = {};
  for (const k in EQUIPOS) {
    const q = EQUIPOS[k];
    const [x, y, w, h] = D[k];
    const clara = k === 'pared' || k === 'zapa';
    pon('rect', {x: x + 3, y: y + 7, width: w, height: h, rx: 12, fill: '#000', opacity: 0.35});
    if (k === 'router')
      for (const a of [0.12, 0.88]) pon('rect', {x: x + w * a - 4, y: y - 26, width: 8, height: 30, rx: 4, fill: '#20272e'});
    pon('rect', {x, y, width: w, height: h, rx: 10, fill: clara ? 'url(#clara)' : 'url(#caja)', stroke: clara ? '#fff' : '#55626e', 'stroke-width': 1});
    pon('text', {x: x + 12, y: y + 22, class: clara ? 'nom oscuro' : 'nom'}, s, q.n);
    let sigue = x + 16;
    q.luces.forEach((l) => {
      const lx = sigue;
      sigue += 28 + l.length * 6.4;
      luces[`${k}.${l}`] = pon('circle', {cx: lx, cy: y + 38, r: 4.5, class: 'led'});
      pon('text', {x: lx + 9, y: y + 42, class: 'chico'}, s, l);
    });
    q.bocas.forEach(([id, et, tipo], i) => {
      const paso = w / q.bocas.length;
      const bx = x + paso * (i + 0.5);
      const by = y + h - (et ? 40 : 34);
      const g = pon('g', {class: 'boca', 'data-id': id});
      pon('rect', {x: bx - Math.min(26, paso / 2), y: by - 24, width: Math.min(52, paso), height: 62, fill: 'transparent'}, g);
      if (tipo === 'luz') {
        pon('circle', {cx: bx, cy: by, r: 15, class: 'marco'}, g);
        for (const dx of [-5, 5]) pon('circle', {cx: bx + dx, cy: by, r: 2.4, fill: '#0a0d10'}, g);
      } else {
        const a = tipo === 'tel' ? 10 : 15;
        pon('rect', {x: bx - a, y: by - 13, width: a * 2, height: 25, rx: 3, class: 'marco' + (id === 'router.wan' ? ' wan' : '')}, g);
        pon('path', {d: `M${bx - a + 4} ${by - 8}h${a * 2 - 8}v12h-${(a * 2 - 8) / 4}v4h-${(a * 2 - 8) / 2}v-4h-${(a * 2 - 8) / 4}z`, fill: '#070a0d'}, g);
      }
      if (et) pon('text', {x: bx, y: by + 29, class: clara ? 'et oscuro' : 'et'}, g, et);
      boca[id] = {g, x: bx, y: by, tipo, n: `${q.n}, ${et || 'enchufe ' + (i + 1)}`};
    });
  }
  const capa = pon('g', {class: 'cables', 'pointer-events': 'none'});
  P.c.append(s);

  const une = {};
  const color = {};
  let primera = null;
  let usados = 0;
  const camino = (a, b) => {
    const cae = Math.min(90, 34 + Math.hypot(a.x - b.x, a.y - b.y) * 0.22);
    return `M${a.x} ${a.y}C${a.x} ${a.y + cae} ${b.x} ${b.y + (b.suelta ? 0 : cae)} ${b.x} ${b.y}`;
  };
  const dibuja = (suelto) => {
    capa.replaceChildren();
    const hecho = new Set();
    const tira = (d, c, a, b) => {
      pon('path', {d, class: 'sombra'}, capa);
      pon('path', {d, class: 'cable-red', stroke: c}, capa);
      pon('path', {d, class: 'brillo'}, capa);
      for (const p of [a, b]) if (p && !p.suelta) pon('rect', {x: p.x - 7, y: p.y - 7, width: 14, height: 17, rx: 3, fill: c, stroke: '#0008'}, capa);
    };
    for (const a in une) {
      const b = une[a];
      if (hecho.has(b)) continue;
      hecho.add(a);
      tira(camino(boca[a], boca[b]), color[a], boca[a], boca[b]);
    }
    if (suelto) tira(camino(boca[suelto.de], suelto), COLOR[boca[suelto.de].tipo][0], boca[suelto.de]);
    for (const id in boca) {
      boca[id].g.classList.toggle('elegida', id === primera);
      boca[id].g.classList.toggle('puede', !!primera && id !== primera && !une[id] && boca[id].tipo === boca[primera].tipo);
    }
  };
  let ok;
  const fin = new Promise((r) => (ok = r));
  let lista = false;
  const revisa = () => {
    const e = mide(une);
    const pone = (k, si, mal) => {
      luces[k].classList.toggle('si', !!si);
      luces[k].classList.toggle('mal', !!mal);
    };
    pone('modem.luz', e.modem);
    pone('modem.línea', e.linea);
    pone('router.luz', e.router);
    pone('router.internet', e.internet, e.router && !e.internet);
    pone('router.wifi', e.router);
    pone('compu.internet', e.compu, e.porRouter && !e.internet);
    if (e.lista) {
      lista = true;
      primera = null;
      P.dice('Todo verde. Internet entra por la pared, el módem la traduce y el router la reparte: a la compu por cable y a Teo por wifi.', 'bien');
      ok();
    } else if (e.alReves)
      P.dice('Prenden luces, pero no hay internet. Entró por una salida del router: así no sabe que tiene que repartirla. ¿Cuál es la boca de entrada?', 'mal');
    else if (e.directo) P.dice('La compu navega. Pero así internet es para una sola: el router quedó afuera y Teo, sin wifi.', 'mal');
    else if (e.internet) P.dice('El router ya tiene internet y el wifi anda. Falta la compu de Osvaldo.');
    else if (e.linea) P.dice('El módem tiene línea. Ahora, pasásela al router.');
    else if (e.modem && e.router) P.dice('Los dos tienen corriente. ¿Por dónde entra internet a la casa?');
    else P.dice('');
  };
  const suelta = (id) => {
    const b = une[id];
    delete une[id];
    delete une[b];
    J.son.toca();
    revisa();
    dibuja();
  };
  const junta = (a, b) => {
    primera = null;
    if (a === b || lista) return dibuja();
    if (boca[a].tipo !== boca[b].tipo) {
      P.dice(`No entra: una ficha es ${NOMBRE_TIPO[boca[a].tipo]} y la otra, ${NOMBRE_TIPO[boca[b].tipo]}.`, 'mal');
      return dibuja();
    }
    if (a.split('.')[0] === b.split('.')[0]) {
      P.dice('Ese cable vuelve al mismo equipo. No lleva a ningún lado.', 'mal');
      return dibuja();
    }
    for (const q of [a, b])
      if (une[q]) {
        delete une[une[q]];
        delete une[q];
      }
    const l = COLOR[boca[a].tipo];
    color[a] = color[b] = l[boca[a].tipo === 'red' ? usados++ % l.length : 0];
    une[a] = b;
    une[b] = a;
    J.son.golpe(520, 0.05, 0.12);
    revisa();
    dibuja();
  };
  const elige = (id) => {
    if (lista) return;
    if (primera) junta(primera, id);
    else if (une[id]) suelta(id);
    else {
      primera = id;
      J.son.toca();
      dibuja();
    }
  };
  // Arrastrar: se empieza en una boca y se suelta en otra
  let tira = null;
  let recien = 0;
  const donde = (e) => {
    const r = s.getBoundingClientRect();
    return {x: ((e.clientX - r.left) / r.width) * D.w, y: ((e.clientY - r.top) / r.height) * D.h};
  };
  s.addEventListener('pointerdown', (e) => {
    const g = e.target.closest?.('.boca');
    if (g && !lista) tira = {de: g.dataset.id, ...donde(e), ini: donde(e), anda: false};
  });
  const mueve = (e) => {
    if (!tira) return;
    const p = donde(e);
    if (!tira.anda && Math.hypot(p.x - tira.ini.x, p.y - tira.ini.y) < 14) return;
    if (!tira.anda && une[tira.de]) {
      // tirar de un cable puesto: queda agarrado de la otra punta
      const otra = une[tira.de];
      suelta(tira.de);
      tira.de = otra;
    }
    tira.anda = true;
    primera = tira.de;
    dibuja({de: tira.de, ...p, suelta: true});
  };
  const deja = (e) => {
    if (!tira) return;
    const t = tira;
    tira = null;
    if (!t.anda) return;
    recien = performance.now();
    primera = null;
    const g = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.boca');
    if (g) junta(t.de, g.dataset.id);
    else dibuja();
  };
  s.addEventListener('pointermove', mueve);
  addEventListener('pointerup', deja);
  s.addEventListener('pointercancel', () => {
    if (!tira) return;
    tira = null;
    primera = null;
    dibuja();
  });
  for (const id in boca)
    toca(boca[id].g, boca[id].n, () => {
      if (performance.now() - recien > 250) elige(id);
    });
  revisa();
  dibuja();
  P.solucion(() => {
    for (const [a, b] of [
      ['modem.luz', 'zapa.1'],
      ['router.luz', 'zapa.2'],
      ['pared.linea', 'modem.linea'],
      ['modem.red', 'router.1'],
      ['router.1', 'compu.red'],
      ['modem.red', 'router.wan'],
    ])
      junta(a, b);
  });
  await fin;
  removeEventListener('pointerup', deja);
  await P.sigue('Prender el wifi');
}
