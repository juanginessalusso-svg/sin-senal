import {E, panel} from './base.js';

// Capítulo 6. El mail que abrió Nora. Encontrar las señales de que era falso.
const SENALES = {
  de: 'El nombre dice "Droguería Central", pero la dirección es de otro lado: drogueria-centra1, con un uno en vez de la ele.',
  apuro: 'Te apura y te asusta para que no pienses. "Hoy", "último aviso", "se corta el envío".',
  link: 'El texto dice una página y el botón lleva a otra. En la computadora se ve dejando el mouse encima; en el celular, dejándolo apretado.',
  adjunto: 'Parece un PDF, pero termina en .exe: es un programa. Al abrirlo, se ejecuta.',
};
const SANAS = {
  logo: 'El logo es el de siempre. Copiar un dibujo es lo más fácil del mundo: no prueba nada, ni para bien ni para mal.',
  hola: 'El saludo es normal. Saben su nombre porque está en la página del hospital.',
  firma: 'La firma parece bien. Se copia de cualquier mail viejo.',
};

export async function correo(J) {
  const P = panel(J, 'El mail que abrió Nora', 'Tocá las cuatro cosas que delatan que era falso.', [
    'Leé la dirección letra por letra, no el nombre.',
    'Fijate en qué termina el nombre del archivo.',
    '¿El botón lleva a donde dice? ¿Y por qué tanto apuro?',
  ]);
  const m = E(`<div class="mail">
    <button data-k="logo" class="logo">✚ Droguería Central</button>
    <button data-k="de"><small>De</small> Droguería Central &lt;pagos@drogueria-centra1.example&gt;</button>
    <button data-k="hola">Estimada Nora:</button>
    <button data-k="apuro">ÚLTIMO AVISO: si la factura no se paga HOY antes de las 19, se corta el envío de medicamentos.</button>
    <button data-k="link"><u>Ver en drogueriacentral.example</u><small>lleva a: 203.0.113.77/descarga</small></button>
    <button data-k="adjunto">📎 Factura_8841.pdf.exe <small>2,1 MB</small></button>
    <button data-k="firma">Saludos cordiales. Área de Cobranzas</button>
  </div>`);
  const c = E('<p class="chico">0 de 4</p>');
  P.c.append(m, c);
  let n = 0;
  let errores = 0;
  await new Promise((ok) => {
    m.querySelectorAll('button').forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.k;
        if (!SENALES[k]) {
          errores++;
          P.dice(SANAS[k]);
          J.son.toca();
          return;
        }
        b.disabled = true;
        b.classList.add('visto');
        c.textContent = `${++n} de 4`;
        P.dice(SENALES[k], 'bien');
        if (n === 4) ok();
      };
    });
    P.solucion(() => Object.keys(SENALES).forEach((k) => m.querySelector(`[data-k=${k}]`).click()));
  });
  await P.sigue('Cerrar el mail');
  return {errores};
}
