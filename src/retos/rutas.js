import {comprueba, E, panel} from './base.js';

// Capítulo 5. Se cortó la fibra: repartir el tráfico por los caminos que quedan. Cuentan el ancho y la demora.
const CAMINOS = {
  radio: ['Antena del cerro', 300, 8],
  vecina: ['Fibra prestada de otra empresa', 100, 15],
  sat: ['Satélite', 50, 600],
};
const GENTE = {
  barrio: ['Casas del barrio', 270, 100],
  hosp: ['Hospital, con videollamadas', 80, 100],
  emer: ['Teléfono de emergencias', 5, 100],
  refu: ['Mensajes de la escuela', 40, 2000],
};
/** Cómo queda cada camino y cada servicio con el reparto `e`. */
export const reparto = (e) => {
  const usa = Object.fromEntries(Object.keys(CAMINOS).map((c) => [c, Object.keys(GENTE).reduce((n, g) => n + (e[g] === c ? GENTE[g][1] : 0), 0)]));
  const r = Object.entries(GENTE).map(([g, [n, , aguanta]]) => {
    const c = CAMINOS[e[g]];
    const que = !c ? 'sin camino' : usa[e[g]] > c[1] ? 'se corta: camino lleno' : c[2] > aguanta ? 'se pisan al hablar' : 'anda';
    return [n, que, que === 'anda', g];
  });
  return {usa, r};
};

export async function rutas(J) {
  const P = panel(J, 'Por dónde sale todo', 'La fibra principal está en el piso. Quedan tres caminos, y ninguno alcanza para todos. Mandá cada cosa por uno.', [
    'Hay dos números: cuánto entra (megas) y cuánto tarda en ir y volver (milisegundos). Miralos por separado.',
    'El satélite queda lejísimos: ida y vuelta, más de medio segundo. Para un mensaje no importa; para hablar, sí.',
    'Las casas por la antena, el hospital y las emergencias por la fibra prestada, y los mensajes por el satélite.',
  ]);
  const e = {},
    barras = E('<div class="caminos"></div>'),
    campos = E('<div class="campos"></div>'),
    bot = E('<div class="bot"><button class="pri">Mandar el tráfico</button></div>'),
    lista = E('<ul class="pruebas"></ul>');
  const ve = () => {
    const {usa} = reparto(e);
    barras.replaceChildren(
      ...Object.entries(CAMINOS).map(([c, [n, m, d]]) => {
        const x = E(`<div class="${usa[c] > m ? 'mal' : ''}"><b></b><small></small><i style="--v:${Math.min(1, usa[c] / m)}"></i></div>`);
        x.children[0].textContent = n;
        x.children[1].textContent = `${usa[c]} de ${m} megas · tarda ${d} ms`;
        return x;
      }),
    );
  };
  for (const [g, [n, m]] of Object.entries(GENTE)) {
    const f = E('<fieldset><legend><span></span> · <small></small></legend><div class="fichas"></div></fieldset>');
    f.querySelector('span').textContent = n;
    f.querySelector('small').textContent = `${m} megas`;
    for (const [c, t] of [
      ['radio', 'Antena'],
      ['vecina', 'Fibra prestada'],
      ['sat', 'Satélite'],
    ]) {
      const b = E(`<button data-v="${g}_${c}" aria-pressed="false"></button>`);
      b.textContent = t;
      b.onclick = () => {
        e[g] = c;
        f.querySelectorAll('button').forEach((y) => y.setAttribute('aria-pressed', y === b));
        J.son.toca();
        P.dice('');
        ve();
      };
      f.lastChild.append(b);
    }
    campos.append(f);
  }
  ve();
  P.c.append(barras, campos, bot, lista);
  const b = bot.firstChild;
  let errores = 0;
  await new Promise((ok) => {
    b.onclick = async () => {
      b.disabled = true;
      const {r} = reparto(e);
      await comprueba(J, lista, r);
      const mal = r.find((x) => !x[2]);
      if (!mal) {
        campos.querySelectorAll('button').forEach((x) => (x.disabled = true));
        P.dice('Todos salen, cada uno por donde le sirve. En los equipos esto se llama enrutar.', 'bien');
        return ok();
      }
      errores++;
      b.disabled = false;
      P.dice(
        mal[1] === 'sin camino'
          ? 'A alguien no le elegiste camino.'
          : mal[1] === 'se pisan al hablar'
            ? 'Por ahí entra, pero tarda demasiado. Dicen "hola" y la respuesta llega cuando ya hablaron de nuevo.'
            : 'Ese camino se llenó, y cuando se llena sufren todos los que van por ahí.',
        'mal',
      );
    };
    P.solucion(() => {
      for (const v of ['barrio_radio', 'hosp_vecina', 'emer_vecina', 'refu_sat']) campos.querySelector(`[data-v=${v}]`).click();
      b.click();
    });
  });
  await P.sigue('Dejarlo así hasta mañana');
  return {errores};
}
