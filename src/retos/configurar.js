import {E, panel, svg} from './base.js';

// Capítulo 3. Dejar andando el router de un cliente. Se elige con botones y se ve el resultado al momento.
const OPCIONES = {
  entrada: {
    t: 'Cómo entra a internet',
    p: 'Internet',
    o: {auto: 'Automática', usuario: 'Con usuario y clave', fija: 'Dirección fija'},
  },
  seguridad: {t: 'Seguridad del wifi', p: 'Wifi', o: {abierta: 'Sin clave', vieja: 'WEP (vieja)', buena: 'WPA2'}},
  reparto: {
    t: 'Direcciones que reparte',
    p: 'Casa',
    o: {nada: 'No repartir', choca: '192.168.1.2 a 192.168.1.99', bien: '192.168.1.100 a 192.168.1.199'},
  },
  admin: {t: 'Clave para entrar al router', p: 'Seguridad', o: {fabrica: 'admin (la de fábrica)', nueva: 'Una nueva, al azar'}},
  afuera: {t: 'Entrar al router desde afuera', p: 'Seguridad', o: {si: 'Permitido', no: 'Cerrado'}},
};
const SOLAPAS = ['Internet', 'Wifi', 'Casa', 'Seguridad'];
const VECINOS = [
  [1, 0.95],
  [2, 0.6],
  [6, 0.85],
  [7, 0.55],
];
/** Cuánto molestan los vecinos en un canal: las redes se pisan si están a menos de cinco canales. */
export const ruido = (c) => VECINOS.reduce((n, [v, f]) => n + f * Math.max(0, 1 - Math.abs(v - c) / 5), 0);

/** Qué pasa en la casa con esta configuración. */
export function casa(e) {
  const net = e.entrada === 'usuario';
  const dir = e.reparto !== 'nada';
  const lento = ruido(e.canal) > 0.45;
  return {
    net,
    dir,
    lento,
    celular: !dir ? ['mal', 'sin dirección'] : !net ? ['mal', 'conectado, sin internet'] : lento ? ['medio', 'se corta'] : ['bien', 'anda'],
    tele: !dir ? ['mal', 'sin dirección'] : !net ? ['mal', 'conectada, sin internet'] : ['bien', 'anda'],
    camara: e.reparto === 'choca' ? ['mal', 'choca con el celular'] : !net ? ['medio', 'solo en casa'] : ['bien', 'anda'],
    puerta: e.seguridad !== 'buena' || (e.afuera === 'si' && e.admin === 'fabrica') ? ['mal', 'abierta'] : e.afuera === 'si' || e.admin === 'fabrica' ? ['medio', 'entornada'] : ['bien', 'cerrada'],
  };
}

export async function configurar(J) {
  const e = {entrada: 'auto', canal: 1, seguridad: 'abierta', reparto: 'choca', admin: 'fabrica', afuera: 'si'};
  const P = panel(J, 'El router de don Julio', 'Viene como salió de fábrica. Recorré las cuatro solapas hasta que arriba quede todo en verde.', [
    'Leé la orden de trabajo: dice cómo entra a internet y qué dirección usa la cámara.',
    'Para el wifi, mové el canal hasta un lugar donde no haya vecinos: del 10 para arriba está libre.',
    'La cámara siempre es la 192.168.1.50. Si el router reparte ese número a otro, chocan. En Seguridad: clave nueva y entrada de afuera cerrada.',
  ]);
  P.c.append(
    E(`<div class="router-web">
      <div class="aparatos">${[
        ['celular', '📱', 'Celular'],
        ['tele', '📺', 'Tele'],
        ['camara', '📷', 'Cámara'],
        ['puerta', '🔒', 'Seguridad'],
      ]
        .map(([k, i, n]) => `<div data-a="${k}"><span>${i}</span><b>${n}</b><small></small></div>`)
        .join('')}</div>
      <p class="orden-trabajo"><b>Orden de trabajo.</b> Entra con usuario y clave. La cámara del portón usa siempre la dirección 192.168.1.50.</p>
      <div class="solapas" role="tablist">${SOLAPAS.map((s) => `<button role="tab">${s}</button>`).join('')}</div>
      <div class="ajustes" role="tabpanel"></div>
      <div class="bot"><button class="pri">Guardar y probar</button></div></div>`),
  );
  const solapas = [...P.c.querySelectorAll('.solapas button')];
  const caja = P.c.querySelector('.ajustes');
  let abierta = 0;
  const estado = () => {
    const r = casa(e);
    for (const d of P.c.querySelectorAll('.aparatos div')) {
      const [c, t] = r[d.dataset.a];
      d.className = c;
      d.querySelector('small').textContent = t;
    }
    return r;
  };
  const elige = (k, v) => {
    e[k] = v;
    J.son.toca();
    P.dice('');
    muestra();
  };
  const grafico = () => {
    const {s, pon} = svg(360, 150, 'canales');
    const X = (c) => 26 + (c - 1) * 30.5;
    const lomo = (c, f, clase) => pon('path', {class: clase, d: `M${X(c) - 66} 122C${X(c) - 34} 122 ${X(c) - 38} ${122 - f * 98} ${X(c)} ${122 - f * 98}S${X(c) + 34} 122 ${X(c) + 66} 122`});
    VECINOS.forEach(([c, f]) => lomo(c, f, 'vecino'));
    lomo(e.canal, 0.8, ruido(e.canal) > 0.45 ? 'mio mal' : 'mio');
    pon('line', {x1: 6, x2: 354, y1: 122, y2: 122, class: 'piso'});
    for (let c = 1; c <= 11; c++) pon('text', {x: X(c), y: 140, class: c === e.canal ? 'can si' : 'can'}, s, c);
    return s;
  };
  function muestra() {
    solapas.forEach((b, i) => b.setAttribute('aria-selected', i === abierta));
    caja.replaceChildren();
    if (SOLAPAS[abierta] === 'Wifi') {
      const d = E(`<fieldset><legend>Canal</legend><p>En gris, los wifis de los vecinos. En color, el de don Julio.</p>
        <input type="range" min="1" max="11" step="1" value="${e.canal}" aria-label="Canal del wifi"></fieldset>`);
      const r = d.querySelector('input');
      let dib = grafico();
      r.before(dib);
      r.oninput = () => {
        e.canal = +r.value;
        const n = grafico();
        dib.replaceWith(n);
        dib = n;
        P.dice('');
        estado();
      };
      caja.append(d);
    }
    for (const k in OPCIONES) {
      const q = OPCIONES[k];
      if (q.p !== SOLAPAS[abierta]) continue;
      const d = E(`<fieldset><legend>${q.t}</legend><div class="fichas"></div></fieldset>`);
      for (const v in q.o) {
        const b = E(`<button aria-pressed="${e[k] === v}"></button>`);
        b.textContent = q.o[v];
        b.onclick = () => elige(k, v);
        d.lastElementChild.append(b);
      }
      caja.append(d);
    }
    estado();
  }
  solapas.forEach(
    (b, i) =>
      (b.onclick = () => {
        abierta = i;
        J.son.toca();
        muestra();
      }),
  );
  muestra();
  await new Promise((ok) => {
    const probar = P.c.querySelector('.bot button');
    probar.onclick = () => {
      const r = estado();
      const falta = !r.net
        ? ['Los equipos se conectan al router, pero el router no entra a internet. ¿Qué dice la orden?', 0]
        : !r.dir
          ? ['Nadie reparte direcciones: los equipos llegan al router y no saben cómo llamarse.', 2]
          : e.reparto === 'choca'
            ? ['El celular recibió la dirección de la cámara. Dos equipos con el mismo número: no anda bien ninguno.', 2]
            : e.seguridad === 'abierta'
              ? ['Anda, y también para toda la cuadra. El wifi no tiene clave.', 1]
              : e.seguridad === 'vieja'
                ? ['WEP es de 1999. Hoy se rompe en minutos.', 1]
                : r.lento
                  ? ['La videollamada se corta: el canal está lleno de vecinos.', 1]
                  : e.admin === 'fabrica'
                    ? ['Con la clave de fábrica, cualquiera que la busque puede manejar este router.', 3]
                    : e.afuera === 'si'
                      ? ['Se puede entrar al router desde cualquier parte del mundo. Don Julio no necesita eso.', 3]
                      : null;
      if (falta) {
        abierta = falta[1];
        muestra();
        P.dice(falta[0], 'mal');
        return;
      }
      probar.disabled = true;
      caja.querySelectorAll('button,input').forEach((b) => (b.disabled = true));
      solapas.forEach((b) => (b.disabled = true));
      P.dice('Todo verde. Anotaste la clave nueva en un papel y se lo diste a don Julio, no lo pegaste en el router.', 'bien');
      ok();
    };
    P.solucion(() => {
      probar.click();
      Object.assign(e, {entrada: 'usuario', canal: 11, seguridad: 'buena', reparto: 'bien', admin: 'nueva', afuera: 'no'});
      muestra();
      probar.click();
    });
  });
  await P.sigue('Llamar a la nieta');
}
