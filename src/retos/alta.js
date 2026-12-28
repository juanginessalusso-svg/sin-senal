import {comprueba, E, panel} from './base.js';

// Capítulo 3. Dar de alta un cliente de fibra: qué aparato es, cómo le llega la luz, por qué red sale y a qué velocidad.
const CAMPOS = {
  aparato: {t: 'Aparatos que piden entrar', o: {a: 'FTTH-4B07 · luz −28,9 dBm', b: 'FTTH-4B70 · luz −19,4 dBm', c: 'FTTH-9C12 · luz −20,1 dBm'}},
  red: {t: 'Por qué red sale (VLAN)', o: {30: '30 · Cámaras del municipio', 110: '110 · Internet de las casas', 120: '120 · Teléfono'}},
  plan: {t: 'Velocidad', o: {50: '50 megas', 100: '100 megas', 1000: '1.000 megas'}},
};
/** Qué ve cada uno con el alta como está. */
export const alta_ve = (e) => [
  ['La central reconoce el aparato de don Julio', e.aparato === 'b' ? 'en línea' : 'sigue esperando', e.aparato === 'b'],
  ['Le llega internet', e.red === '110' ? 'sí' : e.red === '120' ? 'solo da tono' : 've las cámaras de la plaza', e.red === '110'],
  ['Mide lo que paga', e.plan === '100' ? '100 megas' : e.plan === '50' ? 'la mitad' : 'diez veces más', e.plan === '100'],
];

export async function alta(J) {
  const P = panel(J, 'Darlo de alta', 'La fibra ya llega, pero la central no conoce este aparato. Hay que decirle de quién es, por qué red sale y a qué velocidad.', [
    'El número que importa es el de la etiqueta. Hay dos que se parecen mucho: leelo hasta el final.',
    'Por la misma fibra viajan varias redes. Cada una tiene su número, y la de las casas es una sola.',
    'Es el FTTH-4B70, por la 110, con 100 megas.',
  ]);
  P.c.append(
    E(`<div><p class="orden-trabajo"><b>Orden de trabajo.</b> <span>Etiqueta del aparato: FTTH-4B70.</span> <span>Servicio: internet, 100 megas.</span></p><div class="campos"></div>
    <div class="bot"><button class="pri">Dar de alta</button></div><ul class="pruebas"></ul></div>`),
  );
  const e = {},
    campos = P.c.querySelector('.campos'),
    lista = P.c.querySelector('.pruebas'),
    b = P.c.querySelector('.pri');
  let errores = 0;
  for (const [k, {t, o}] of Object.entries(CAMPOS)) {
    const f = E('<fieldset><legend></legend><div class="fichas"></div></fieldset>');
    f.firstChild.textContent = t;
    for (const v in o) {
      const x = E(`<button data-v="${k + v}" aria-pressed="false"></button>`);
      x.textContent = o[v];
      x.onclick = () => {
        e[k] = v;
        f.querySelectorAll('button').forEach((y) => y.setAttribute('aria-pressed', y === x));
        J.son.toca();
        P.dice('');
      };
      f.lastChild.append(x);
    }
    campos.append(f);
  }
  await new Promise((ok) => {
    b.onclick = async () => {
      if (Object.keys(e).length < 3) return P.dice('Falta elegir algo: el aparato, la red o la velocidad.', 'mal');
      b.disabled = true;
      const r = alta_ve(e);
      await comprueba(J, lista, r);
      const mal = r.findIndex((x) => !x[2]);
      if (mal < 0) {
        campos.querySelectorAll('button').forEach((x) => (x.disabled = true));
        P.dice('En línea, con −19,4 de luz. Es un número sano: entre −8 y −27 el aparato ve bien.', 'bien');
        return ok();
      }
      errores++;
      b.disabled = false;
      P.dice(
        mal === 0
          ? e.aparato === 'a'
            ? 'Casi: 4B07 no es 4B70. Ese es de otro vecino, y encima le llega poca luz.'
            : 'Ese aparato es de otra casa. Compará con la etiqueta.'
          : mal === 1
            ? 'Está en línea, pero en la red equivocada. Una VLAN es eso: el mismo cable, y no se ven entre sí.'
            : 'Navega, pero no es lo que contrató. Mirá la orden.',
        'mal',
      );
    };
    P.solucion(() => {
      for (const v of ['aparatob', 'red110', 'plan100']) P.c.querySelector(`[data-v=${v}]`).click();
      b.click();
    });
  });
  await P.sigue('Volver al router');
  return {errores};
}
