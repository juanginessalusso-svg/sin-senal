import {E, espera, panel, svg} from './base.js';

// Capítulo 5. Siete horas de trabajo que no alcanzan para todos. Las baterías se gastan mientras elegís.
const LUGARES = {
  // x, y, horas de trabajo, de quién cuelga, a qué hora se le acaba la batería (en horas desde las 22)
  troncal: {n: 'Troncal', x: 170, y: 30, h: 2, d: 'De acá cuelga todo'},
  hosp: {n: 'Hospital', x: 85, y: 112, h: 1, de: 'troncal', bat: 4, d: 'Terapia con batería'},
  refu: {n: 'Escuela refugio', x: 255, y: 112, h: 1, de: 'troncal', d: '40 evacuados'},
  barrio: {n: 'Barrio norte', x: 85, y: 194, h: 3, de: 'hosp', d: '1.100 casas'},
  dueno: {n: 'Campo de un amigo', x: 255, y: 194, h: 1, de: 'refu', d: 'Llamó cinco veces'},
  osv: {n: 'Casa de Osvaldo', x: 85, y: 276, h: 1, de: 'barrio', bat: 8, d: 'Botón de emergencia'},
};
const DICE = {
  troncal: 'Vuelve la troncal. Ahora hay de dónde agarrarse.',
  refu: 'En la escuela, la gente avisa a sus familias que está bien.',
  barrio: 'Mil cien casas prenden el router a la vez.',
  osv: 'El botón de Osvaldo vuelve a tener línea.',
  dueno: 'El amigo de Ramiro manda un pulgar para arriba.',
};

export async function tormenta(J) {
  const P = panel(
    J,
    'La cuadrilla no se puede partir',
    'Son las 22:00 y tenés siete horas de trabajo. Tocá a quién reconectar. Lo que cuelga de un punto caído no puede volver antes que ese punto.',
    [
      'Seguí las líneas desde arriba: lo primero es de donde cuelga todo.',
      'Al hospital se le acaba la batería a las 2 de la mañana.',
      'No alcanza para todos. Sumá las horas de cada camino antes de empezar.',
    ],
  );
  const reloj = E('<div class="reloj">22:00</div>');
  const resta = E('<p class="chico">Quedan 7 horas de trabajo.</p>');
  const {s, pon, toca} = svg(340, 308);
  P.c.append(reloj, s, resta);
  const hecho = {};
  let h = 0;
  for (const [k, n] of Object.entries(LUGARES)) if (n.de) pon('line', {x1: LUGARES[n.de].x, y1: LUGARES[n.de].y, x2: n.x, y2: n.y, id: 'l_' + k, class: 'cab'});
  await new Promise((ok) => {
    const G = {};
    for (const [k, n] of Object.entries(LUGARES)) {
      const g = (G[k] = pon('g', {class: 'nodo'}));
      pon('rect', {x: n.x - 78, y: n.y - 25, width: 156, height: 50, rx: 8}, g);
      pon('text', {x: n.x, y: n.y - 4, class: 'n1'}, g, n.n);
      n.t = pon('text', {x: n.x, y: n.y + 14, class: 'n2'}, g, `${n.h} h · ${n.d}`);
      toca(g, `${n.n}, ${n.h} horas`, () => {
        if (hecho[k] !== undefined) return;
        if (n.de && hecho[n.de] === undefined) {
          P.dice(`No sirve todavía: cuelga de ${LUGARES[n.de].n}, que sigue caído.`, 'mal');
          return;
        }
        if (h + n.h > 7) {
          P.dice(`Eso lleva ${n.h} horas y quedan ${7 - h}. No llegan.`, 'mal');
          return;
        }
        h += n.h;
        hecho[k] = h;
        g.classList.add('va');
        s.querySelector('#l_' + k)?.classList.add('va');
        reloj.textContent = `${String((22 + h) % 24).padStart(2, '0')}:00`;
        resta.textContent = 7 - h ? `Quedan ${7 - h} ${7 - h === 1 ? 'hora' : 'horas'} de trabajo.` : 'No dan más. Hasta acá llegaron.';
        const tarde = k === 'hosp' && h > 4;
        P.dice(
          k === 'hosp'
            ? tarde
              ? 'El hospital volvió, pero estuvo a oscuras y sin red. Hubo que bombear a mano.'
              : 'El hospital vuelve con batería de sobra.'
            : DICE[k],
          tarde ? 'mal' : 'bien',
        );
        for (const [q, m] of Object.entries(LUGARES))
          if (m.bat && hecho[q] === undefined && h >= m.bat) {
            G[q].classList.add('no');
            m.t.textContent = 'Sin batería';
          }
        const puede = Object.entries(LUGARES).some(([q, m]) => hecho[q] === undefined && (!m.de || hecho[m.de] !== undefined) && h + m.h <= 7);
        if (!puede) ok();
      });
    }
    P.solucion(() => ['troncal', 'hosp', 'barrio', 'osv'].forEach((k) => G[k].dispatchEvent(new Event('click'))));
  });
  await espera(400);
  await P.sigue('Amanece');
  return {hosp: hecho.hosp <= 4, osv: hecho.osv !== undefined, dueno: hecho.dueno !== undefined, refu: hecho.refu !== undefined};
}
