import {E, panel} from './base.js';

// Capítulo 4. Comparar la configuración de antes con la de ahora: qué cambió, y cuál de los cambios es la causa.
const NOMBRE = {'1/1': 'Barrio norte', '1/2': 'Barrio sur', '1/3': 'Centro', '1/13': 'Kiosco'};

export async function comparar(J) {
  const culpa = J.red?.culpa || '1/3';
  const FILAS = [
    ['Nombre del equipo', 'central-1', 'central-1'],
    ['Hora', 'automática', 'automática'],
    ['Cartel de bienvenida', 'Red del Sur', 'Red del Sur, guardia', 'cartel', 'Eso lo cambió alguien a la tarde. No corta a nadie.'],
    ...Object.entries(NOMBRE).map(([p, n]) => (p === culpa ? [`${n}, puerto ${p}`, 'prendido', 'apagado', 'causa', ''] : [`${n}, puerto ${p}`, 'prendido', J.red && !J.red.p[p] ? 'apagado' : 'prendido', J.red && !J.red.p[p] ? 'otro' : '', 'También se apagó, pero ahí no estaba el barrio.'])),
    ['Respaldo, puerto 1/4', 'en espera', 'en uso, lleno', 'efecto', 'Ese se prendió solo, porque el otro se cayó. Es la consecuencia.'],
  ];
  const cambios = FILAS.filter((f) => f[1] !== f[2]).length;
  const P = panel(J, 'Qué cambió', 'La copia de las 20:00 andaba. La de ahora, no. Tocá todo lo que sea distinto.', [
    'Compará renglón por renglón. La mayoría está igual.',
    'Que algo haya cambiado no quiere decir que sea la culpa. Pensá qué pasó primero.',
    'La causa es un puerto que estaba prendido y ahora está apagado. El respaldo reaccionó después.',
  ]);
  const h = E('<h3 class="pregunta"></h3>'),
    l = E('<div class="registro compara"></div>');
  P.c.append(h, l);
  let n = 0,
    errores = 0,
    causa = false;
  const cuenta = () => (h.textContent = `Diferencias: ${n} de ${cambios}`);
  cuenta();
  await new Promise((ok) => {
    for (const [t, a, d, k, no] of FILAS) {
      const b = E('<button><b></b><span><i></i> → <i></i></span></button>'),
        [x, y] = b.querySelectorAll('i');
      b.firstChild.textContent = t;
      x.textContent = a;
      y.textContent = d;
      if (a !== d) b.dataset.k = k;
      b.onclick = () => {
        if (!causa) {
          if (a === d) {
            errores++;
            return P.dice('Ese está igual que antes.', 'mal');
          }
          if (b.classList.contains('visto')) return;
          b.classList.add('visto');
          J.son.toca();
          n++;
          cuenta();
          if (n < cambios) return P.dice('');
          causa = true;
          l.querySelectorAll('button:not(.visto)').forEach((z) => (z.disabled = true));
          h.textContent = '¿Cuál de esos cambios dejó a la gente sin servicio?';
          return P.dice('Ya tenés la lista. Ahora, la causa.');
        }
        if (k !== 'causa') {
          errores++;
          return P.dice(no, 'mal');
        }
        l.querySelectorAll('button').forEach((z) => (z.disabled = true));
        P.dice('Ese es. Primero se apagó el puerto, y después el respaldo se llenó tratando de cubrirlo.', 'bien');
        ok();
      };
      l.append(b);
    }
    P.solucion(() => {
      l.querySelectorAll('[data-k]').forEach((b) => b.click());
      l.querySelector('[data-k=causa]').click();
    });
  });
  await P.sigue('Volver atrás');
  return {errores};
}
