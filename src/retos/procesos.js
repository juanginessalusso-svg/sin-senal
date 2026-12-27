import {E, panel} from './base.js';

// Capítulo 6. Reconocer qué programa no es de ahí. Hay tres computadoras y cada una es más difícil.
const MAQUINAS = [
  {
    n: 'Recepción',
    mal: 2,
    l: [
      ['navegador', 'Archivos de programa', '4 %'],
      ['impresora', 'Windows', '0 %'],
      ['x91kd.exe', 'Descargas', '97 %'],
      ['reloj', 'Windows', '0 %'],
    ],
    por: 'Nombre sin sentido, corre desde Descargas y se come toda la máquina.',
  },
  {
    n: 'Farmacia',
    mal: 1,
    l: [
      ['stock-farmacia', 'Archivos de programa', '38 %'],
      ['svch0st.exe', 'Temporales', '6 %'],
      ['svchost.exe', 'Windows', '2 %'],
      ['antivirus', 'Archivos de programa', '21 %'],
    ],
    por: 'Se disfraza de un programa de Windows, pero con un cero en vez de la o, y corre desde Temporales. El que más consume no siempre es el malo.',
  },
  {
    n: 'Guardia',
    mal: 3,
    l: [
      ['historias', 'Archivos de programa', '12 %'],
      ['actualizador', 'Windows', '9 %'],
      ['placas-rayos', 'Archivos de programa', '30 %'],
      ['actualizador', 'Usuarios / nora', '3 %'],
    ],
    por: 'Hay dos con el mismo nombre. El de Windows vive en Windows; el otro vive en la carpeta de una persona.',
  },
];

export async function procesos(J, i) {
  const q = MAQUINAS[i];
  const P = panel(J, `Limpiar ${q.n}`, 'Uno de estos programas no es de acá. Sacalo sin cortar lo que el hospital necesita.', [
    'Mirá desde qué carpeta corre cada uno.',
    'Un programa de verdad casi nunca corre desde Descargas, Temporales o la carpeta de alguien.',
  ]);
  const t = E('<div class="equipos proc"></div>');
  P.c.append(t);
  let errores = 0;
  await new Promise((ok) => {
    q.l.forEach(([n, de, uso], k) => {
      const b = E(`<button><span><b>${n}</b><small>${de}</small></span><em>${uso}</em></button>`);
      b.onclick = () => {
        if (k !== q.mal) {
          errores++;
          b.disabled = true;
          P.dice(`Cerraste "${n}". Desde el pasillo alguien grita que se le fue el sistema. Lo volvés a abrir.`, 'mal');
          setTimeout(() => {
            b.disabled = false;
          }, 1500);
          return;
        }
        t.querySelectorAll('button').forEach((x) => {
          x.disabled = true;
        });
        b.classList.add('fuera');
        P.dice(q.por, 'bien');
        ok();
      };
      t.append(b);
    });
    P.solucion(() => t.children[q.mal].click());
  });
  await P.sigue('Reconectarla');
  return {errores};
}
