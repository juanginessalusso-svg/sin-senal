import {E, panel} from './base.js';

// Capítulo 7. Buscar en el registro y juntar la prueba de cada cosa.
const LINEAS = [
  ['12/3', '09:12', 'teo', '10.0.4.9', 'mail enviado a sistemas: "la clave del acceso remoto es la de fábrica"', 'aviso'],
  ['vie', '08:01', 'nora', '10.0.2.14', 'entra al sistema'],
  ['vie', '09:44', 'vidal', '10.0.3.8', 'abre una historia clínica'],
  ['vie', '12:20', 'nora', '10.0.2.14', 'imprime 3 hojas'],
  ['vie', '16:58', 'admin', '203.0.113.77', 'clave incorrecta (acceso remoto)'],
  ['vie', '17:10', 'admin', '203.0.113.77', 'entra por acceso remoto con la clave de fábrica', 'entrada'],
  ['vie', '17:26', 'admin', '203.0.113.77', 'crea la tarea "actualizador" para las 21:30', 'tarea'],
  ['vie', '17:41', 'vidal', '10.0.3.8', 'cierra el sistema'],
  ['vie', '18:02', 'nora', '10.0.2.14', 'abre Factura_8841.pdf.exe', 'factura'],
  ['vie', '18:02', 'antivirus', '10.0.2.14', 'Factura_8841.pdf.exe: bloqueado, no se ejecutó', 'freno'],
  ['vie', '18:30', 'nora', '10.0.2.14', 'cierra el sistema'],
  ['vie', '21:30', 'actualizador', '10.0.0.5', 'empieza a bloquear archivos', 'golpe'],
  ['vie', '22:15', 'teo', '10.0.4.9', 'desconecta los equipos'],
];
const PREGUNTAS = [
  ['¿Por dónde y cuándo entraron?', 'entrada', 'Por el acceso remoto, a las 17:10. Una hora antes de que Nora abriera nada.'],
  ['¿Qué pasó con lo que abrió Nora?', 'freno', 'El antivirus lo frenó. Nora abrió un archivo malo y no pasó nada.'],
  ['¿Qué disparó el desastre?', 'tarea', 'Lo dejaron programado a las 17:26, con el usuario admin, para que explotara de noche.'],
  ['¿Alguien sabía de esa clave?', 'aviso', 'Sí. Y el mail está firmado: Teo, 12 de marzo, 9:12.'],
];

export async function registros(J) {
  const P = panel(J, 'Qué pasó de verdad', '', [
    'Usá los filtros. Las direcciones que empiezan con 10 son de adentro del hospital; la otra viene de afuera.',
    'Filtrá por "admin" y mirá las horas.',
    'Para la última: filtrá por "teo".',
  ]);
  const pre = E('<h3 class="pregunta"></h3>');
  const filtros = E('<div class="fichas"></div>');
  const l = E('<div class="registro"></div>');
  P.c.append(pre, filtros, l);
  let quien = '';
  let n = 0;
  let errores = 0;
  await new Promise((ok) => {
    const filas = LINEAS.map(([dia, hora, q, ip, t, k]) => {
      const b = E(`<button><span>${dia} ${hora} · <b>${q}</b> · ${ip}</span>${t}</button>`);
      b.onclick = () => {
        const [, bien, dice] = PREGUNTAS[n];
        if (k !== bien) {
          errores++;
          P.dice(
            k === 'factura'
              ? 'Eso dice que lo abrió. ¿Qué pasó después?'
              : k === 'golpe'
                ? 'Eso es cuando explotó. ¿Quién lo dejó preparado?'
                : 'Eso pasó, pero no contesta la pregunta.',
            'mal',
          );
          return;
        }
        b.classList.add('visto');
        P.dice(dice, 'bien');
        n++;
        if (n === PREGUNTAS.length) {
          l.querySelectorAll('button').forEach((x) => {
            x.disabled = true;
          });
          pre.textContent = 'Ya está todo. También lo tuyo.';
          ok();
        } else pre.textContent = `${n + 1} de 4. ${PREGUNTAS[n][0]}`;
      };
      l.append(b);
      return {b, q, k};
    });
    ['todos', 'nora', 'admin', 'vidal', 'teo'].forEach((q) => {
      const b = E(`<button aria-pressed="${q === 'todos'}">${q}</button>`);
      b.onclick = () => {
        quien = q === 'todos' ? '' : q;
        filtros.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
        filas.forEach((f) => {
          f.b.hidden = !!quien && f.q !== quien;
        });
        J.son.toca();
      };
      filtros.append(b);
    });
    pre.textContent = `1 de 4. ${PREGUNTAS[0][0]}`;
    P.solucion(() => PREGUNTAS.forEach(([, k]) => filas.find((f) => f.k === k).b.click()));
  });
  await P.sigue('Mirar a Nora');
  return {errores};
}
