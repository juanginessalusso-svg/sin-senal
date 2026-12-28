import {comprueba, E, panel, varias} from './base.js';

// Capítulo 3. Un calefón con wifi que atacan desde internet: encontrarlo, limpiarlo y mandar los aparatos a una red aparte.
const APARATOS = [
  ['cel', '📱', 'Celular de don Julio', 'manda 3 fotos a la nieta'],
  ['note', '💻', 'Notebook con las fotos', 'mira el pronóstico'],
  ['cal', '🚿', 'Calefón', 'llama a 4.100 direcciones por minuto, una distinta cada vez'],
  ['cam', '📷', 'Cámara del portón', 'guarda video en su página'],
  ['tele', '📺', 'Tele', 'baja una película: es lo que más pesa'],
];
const PASOS = [
  ['corta', 'Sacarlo del wifi', 'Mientras esté conectado, sigue atacando a otros y recibiendo órdenes. Primero, desconectarlo.'],
  ['borra', 'Volverlo a fábrica', 'Lo que se metió sigue adentro. Una clave nueva sobre un aparato tomado no lo saca.'],
  ['clave', 'Ponerle una clave propia', 'Ahora tiene de nuevo la clave de fábrica. Si lo conectás así, lo toman otra vez en minutos.'],
  ['nuevo', 'Conectarlo y actualizarlo', ''],
];
const CORTES = [
  ['ac', 'Los aparatos no pueden entrar a la casa', 'Aparatos → Casa'],
  ['ca', 'La casa no puede manejar los aparatos', 'Casa → Aparatos'],
  ['ai', 'Los aparatos no salen a internet', 'Aparatos → Internet'],
];
/** Qué pasa con esta separación. red: {aparato: 'casa' | 'ap'}; p: los cortes puestos. */
export const vive = (red, p) => {
  const llega = (a, b) => red[a] === red[b] || !p.has(red[a] === 'ap' ? 'ac' : 'ca');
  const sale = (a) => red[a] === 'casa' || !p.has('ai');
  const malo = ['cal', 'cam', 'tele'].find((a) => llega(a, 'note') || llega(a, 'cel'));
  return [
    ['Don Julio prende el calefón desde el celular', llega('cel', 'cal') ? 'prende' : 'no lo encuentra', llega('cel', 'cal')],
    ['La nieta aparece en la videollamada', sale('cel') ? 'aparece' : 'sin internet', sale('cel')],
    ['La tele pasa una película', sale('tele') ? 'anda' : 'sin internet', sale('tele')],
    ['Un aparato tomado busca las fotos de la casa', malo ? 'las encuentra' : 'choca con la pared', !malo],
  ];
};

export async function calefon(J) {
  const P = panel(J, 'El calefón que ataca', 'Algo de esta casa está molestando a medio mundo. Mirá con quién habla cada aparato.', [
    'No busques el que más pesa: buscá el que hace algo que no le corresponde.',
    'Un aparato tomado se limpia en orden: primero aislarlo, después borrarlo, y recién al final volver a conectarlo.',
    'Celular y notebook en la casa. Calefón, cámara y tele con los aparatos. Y un solo corte: que los aparatos no entren a la casa.',
  ]);
  let errores = 0;
  const h = E('<h3 class="pregunta">¿Cuál está haciendo algo raro?</h3>');
  const l = E('<div class="cartas uno"></div>');
  P.c.append(h, l);
  await new Promise((ok) => {
    for (const [k, i, n, d] of APARATOS) {
      const b = E(`<button class="carta" data-k="${k}"><b><span translate="no">${i}</span> <span></span></b><small></small></button>`);
      b.querySelectorAll('span')[1].textContent = n;
      b.lastChild.textContent = d;
      b.onclick = () => {
        if (k === 'cal') {
          J.son.bien();
          return ok();
        }
        errores++;
        b.disabled = true;
        P.dice(k === 'tele' ? 'Baja mucho, pero de un solo lugar, y alguien la está mirando. Eso es normal.' : 'Eso es lo que hace todos los días. Nada raro.', 'mal');
      };
      l.append(b);
    }
    P.solucion(() => l.querySelector('[data-k=cal]').click());
  });
  P.dice('Un calefón no tiene por qué hablar con nadie. Lo tomaron con la clave de fábrica, y ahora prueba puertas ajenas junto con miles iguales. A eso se le dice botnet.');
  h.textContent = '¿Cómo lo limpiás? Tocá los pasos en orden.';
  l.replaceChildren();
  let n = 0;
  await new Promise((ok) => {
    for (const k of ['clave', 'nuevo', 'corta', 'borra']) {
      const b = E(`<button class="carta" data-k="${k}"><b></b></button>`);
      b.firstChild.textContent = PASOS.find((p) => p[0] === k)[1];
      b.onclick = () => {
        if (PASOS[n][0] !== k) {
          errores++;
          return P.dice(PASOS[n][2], 'mal');
        }
        b.classList.add('ok');
        b.disabled = true;
        J.son.pip(720, 0.05, 0.05);
        P.dice(n === 0 ? 'Afuera del wifi. Ya no molesta a nadie.' : n === 1 ? 'Como recién comprado. También con la clave de fábrica.' : 'Ahora la clave la sabe solo don Julio.');
        if (++n === PASOS.length) ok();
      };
      l.append(b);
    }
    P.solucion(() => PASOS.forEach(([k]) => l.querySelector(`[data-k=${k}]`).click()));
  });
  P.dice('Limpio. Pero mañana puede ser la cámara, o la tele. Que el próximo no llegue a las fotos.', 'bien');
  h.textContent = 'El router puede armar dos redes. ¿Quién va en cada una?';
  const red = Object.fromEntries(APARATOS.map(([k]) => [k, 'casa'])),
    campos = E('<div class="campos"></div>'),
    V = varias(J, P, CORTES),
    bot = E('<div class="bot"><button class="pri">Probar la casa</button></div>'),
    lista = E('<ul class="pruebas"></ul>'),
    prueba = bot.firstChild;
  for (const [k, i, t] of APARATOS) {
    const f = E(`<fieldset><legend><span translate="no">${i}</span> <span></span></legend><div class="fichas"></div></fieldset>`);
    f.querySelectorAll('span')[1].textContent = t;
    for (const [v, x] of [
      ['casa', 'Casa'],
      ['ap', 'Aparatos'],
    ]) {
      const b = E(`<button data-v="${k}_${v}" aria-pressed="${v === 'casa'}"></button>`);
      b.textContent = x;
      b.onclick = () => {
        red[k] = v;
        f.querySelectorAll('button').forEach((y) => y.setAttribute('aria-pressed', y === b));
        J.son.toca();
        P.dice('');
      };
      f.lastChild.append(b);
    }
    campos.append(f);
  }
  l.replaceWith(campos);
  campos.after(E('<h3 class="pregunta">¿Qué cortás entre las dos?</h3>'), V.caja, bot, lista);
  await new Promise((ok) => {
    prueba.onclick = async () => {
      prueba.disabled = true;
      const r = vive(red, V.puestas);
      await comprueba(J, lista, r);
      const mal = r.findIndex((x) => !x[2]);
      if (mal < 0) {
        V.traba();
        campos.querySelectorAll('button').forEach((x) => (x.disabled = true));
        P.dice('La casa maneja a los aparatos, y ellos no pueden devolverle la visita. Si uno cae, cae solo.', 'bien');
        return ok();
      }
      errores++;
      prueba.disabled = false;
      P.dice(
        [
          'Seguro, pero don Julio se baña con agua fría. La casa tiene que poder manejar los aparatos.',
          'El celular se quedó sin salida. ¿En qué red lo pusiste?',
          'La tele necesita internet para trabajar. No hay que encerrarla: hay que separarla.',
          'Un aparato tomado todavía llega a las fotos. O está en la misma red, o nadie le cortó el paso.',
        ][mal],
        'mal',
      );
    };
    P.solucion(() => {
      for (const v of ['cel_casa', 'note_casa', 'cal_ap', 'cam_ap', 'tele_ap']) campos.querySelector(`[data-v=${v}]`).click();
      V.toca(['ac']);
      prueba.click();
    });
  });
  await P.sigue('Devolverle el agua caliente');
  return {errores};
}
