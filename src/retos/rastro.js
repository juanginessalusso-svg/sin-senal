import {E, panel} from './base.js';

// Capítulo 6. Seguir un virus para atrás: quién contagió a quién, leyendo las conexiones entre equipos.
const LINEAS = [
  ['21:12', '10.0.2.14', '10.0.2.50', 9100, 'imprime 2 hojas'],
  ['21:30', '10.0.0.5', '10.0.2.20', 445, 'copia un programa y lo abre', 'dos'],
  ['21:33', '10.0.3.8', '10.0.0.5', 443, 'abre una historia clínica'],
  ['21:34', '10.0.2.20', '10.0.2.50', 9100, 'imprime 1 hoja'],
  ['21:36', '10.0.2.20', '10.0.2.14', 445, 'copia un programa y lo abre', 'uno'],
  ['21:37', '10.0.2.14', '10.0.0.5', 443, 'abre el sistema'],
  ['21:39', '10.0.2.14', '10.0.3.8', 445, 'intenta copiar un programa', 'tarde'],
  ['21:41', '10.0.0.5', '10.0.3.30', 445, 'intenta copiar un programa', 'tarde'],
];
const PREGUNTAS = [
  ['La de Nora es la 10.0.2.14, y se puso roja a las 21:38. ¿Qué conexión la contagió?', 'uno', 'Vino de la 10.0.2.20, la de Turnos. Nora no fue la primera.'],
  ['¿Y quién contagió a Turnos, la 10.0.2.20?', 'dos', 'La 10.0.0.5: el servidor de Historias. Fue a las 21:30 en punto.'],
];

export async function rastro(J) {
  const P = panel(J, 'Quién contagió a quién', 'Cada renglón es una computadora hablándole a otra. Seguí el camino del virus, de adelante para atrás.', [
    'El que contagia es el de la izquierda. Buscá quién le habló a esa computadora un ratito antes.',
    'El 9100 es para imprimir y el 443 para páginas. El 445 es para compartir archivos: por ahí se copia el virus.',
    'Primero la de las 21:36, después la de las 21:30.',
  ]);
  const h = E('<h3 class="pregunta"></h3>'),
    l = E('<div class="registro"></div>');
  P.c.append(h, l);
  let n = 0,
    errores = 0;
  h.textContent = PREGUNTAS[0][0];
  await new Promise((ok) => {
    for (const [hora, de, a, puerto, que, k] of LINEAS) {
      const b = E(`<button><span>${hora} · <b>${de}</b> → <b>${a}</b> · ${puerto}</span><u></u></button>`);
      b.lastChild.textContent = que;
      if (k) b.dataset.k = k;
      b.onclick = () => {
        const [, bien, d] = PREGUNTAS[n];
        if (k !== bien) {
          errores++;
          return P.dice(
            k === 'tarde' ? 'Eso pasó después: ahí la computadora ya estaba contagiando a otras.' : puerto !== 445 ? 'Eso es trabajo de todos los días. Por ahí no se copia un programa.' : 'Ese es otro tramo del camino. Mirá a quién le está hablando.',
            'mal',
          );
        }
        b.classList.add('visto');
        P.dice(d, 'bien');
        if (++n === PREGUNTAS.length) return ok();
        h.textContent = PREGUNTAS[n][0];
      };
      l.append(b);
    }
    P.solucion(() => ['uno', 'dos'].forEach((k) => l.querySelector(`[data-k=${k}]`).click()));
  });
  l.querySelectorAll('button').forEach((b) => (b.disabled = true));
  h.textContent = 'Al servidor no lo contagió nadie de adentro: el programa ya estaba ahí, esperando la hora.';
  const q = E('<div class="cartas uno"><h3 class="pregunta">¿Qué cortás para que no vuelva a saltar de una a otra?</h3></div>');
  P.c.append(q);
  await new Promise((ok) => {
    for (const [t, d, bien] of [
      ['El 443, en todo el hospital', 'Por ahí abren las historias clínicas. Dejás a los médicos a ciegas, y el virus ni se entera.'],
      ['El 445 entre las computadoras de la gente', 'Eso. Una compu de recepción no necesita copiarle archivos a la de al lado. El servidor, sí: ese se revisa aparte.', 1],
      ['El 9100, el de las impresoras', 'El virus no viajó por ahí. Solo te quedás sin imprimir.'],
    ]) {
      const b = E('<button class="carta"><b></b></button>');
      b.firstChild.textContent = t;
      if (bien) b.dataset.bien = 1;
      b.onclick = () => {
        P.dice(d, bien ? 'bien' : 'mal');
        if (!bien) {
          errores++;
          b.disabled = true;
          return;
        }
        q.querySelectorAll('button').forEach((x) => (x.disabled = true));
        b.classList.add('ok');
        ok();
      };
      q.append(b);
    }
    P.solucion(() => q.querySelector('[data-bien]').click());
    q.scrollIntoView({block: 'nearest'});
  });
  await P.sigue('Buscar las copias');
  return {errores};
}
