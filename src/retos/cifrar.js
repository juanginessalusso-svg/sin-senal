import {E, espera, panel} from './base.js';

// Capítulo 2. Poner HTTPS de verdad: el certificado justo, sin puerta vieja y con la base de datos adentro.
const CERT = [
  ['Vencido', 'notas.escuela.example', 'venció el año pasado', 'una autoridad conocida', 'El navegador avisa: este certificado está vencido.'],
  ['De la otra página', 'www.escuela.example', 'vence en 80 días', 'una autoridad conocida', 'El navegador avisa: el nombre no coincide con el del sitio.'],
  ['Nuevo', 'notas.escuela.example', 'vence en 90 días', 'una autoridad conocida', ''],
  ['Hecho en casa', 'notas.escuela.example', 'vence en 10 años', 'nadie: se firmó solo', 'El navegador avisa: no sé quién firmó esto.'],
];
const AJUSTES = [
  ['viejo', 'Si alguien entra por HTTP (puerto 80)', ['Atender igual', 'Pasarlo a HTTPS']],
  ['tls', 'Versión del cifrado', ['Todas, también las viejas', 'TLS 1.2 o más nueva']],
  ['base', 'Base de datos (puerto 3306)', ['Atiende a toda la red', 'Solo a este equipo']],
];
export const revisa = (r) => [
  [r.cert >= 0 && !CERT[r.cert][4], 'El candado aparece sin advertencias', r.cert < 0 ? 'Todavía no hay certificado: sin eso no hay HTTPS.' : CERT[r.cert][4]],
  [r.viejo === 1, 'Nadie manda la clave sin cifrar', 'El que escribe la dirección como siempre sigue entrando por HTTP, y su clave se lee.'],
  [r.tls === 1, 'No se aceptan cifrados rotos', 'Las versiones viejas ya se saben romper. Alguien puede pedir justo esa.'],
  [r.base === 1, 'La base de datos no atiende a la red', 'El sitio está cerrado con llave, pero la base de datos quedó con la ventana abierta.'],
];

export async function cifrar(J) {
  const P = panel(J, 'Ponerle candado', 'La clave nueva se sigue leyendo en el cable. Configurá el sitio de las notas para que nadie pueda espiarla.', [
    'Un certificado dice "este sitio es quien dice ser". Tienen que coincidir el nombre y la fecha, y firmarlo alguien en quien el navegador confíe.',
    'El sitio se llama notas.escuela.example. Leé los cuatro certificados con ese nombre en la cabeza.',
    'No alcanza con abrir la puerta nueva: hay que cerrar la vieja. HTTP pasa a HTTPS, y la base de datos atiende solo a su propio equipo.',
  ]);
  const r = {cert: -1, viejo: 0, tls: 0, base: 0};
  P.c.append(
    E(`<div class="candado"><p class="orden-trabajo">El sitio es <b translate="no">notas.escuela.example</b></p>
      <h3 class="pregunta">Certificado</h3><div class="cartas certs">${CERT.map(([n, s, v, f], i) => `<button class="carta" data-i="${i}" aria-pressed="false"><b>${n}</b><small translate="no">${s}</small><br><small>${v}</small><br><small>Firmado por</small> <small>${f}</small></button>`).join('')}</div>
      <div class="ajustes chicos">${AJUSTES.map(([k, t, o]) => `<fieldset data-k="${k}"><legend>${t}</legend><div class="fichas">${o.map((x, i) => `<button data-i="${i}" aria-pressed="${!i}">${x}</button>`).join('')}</div></fieldset>`).join('')}</div>
      <div class="bot"><button class="pri">Espiar de nuevo</button></div><pre class="contenido" hidden></pre><ul class="pruebas"></ul></div>`),
  );
  const probar = P.c.querySelector('.pri'),
    lista = P.c.querySelector('.pruebas'),
    ver = P.c.querySelector('.contenido');
  const limpia = () => {
    lista.replaceChildren();
    ver.hidden = true;
    P.dice('');
    J.son.toca();
  };
  P.c.querySelectorAll('.certs button').forEach(
    (b) =>
      (b.onclick = () => {
        r.cert = +b.dataset.i;
        P.c.querySelectorAll('.certs button').forEach((x) => x.setAttribute('aria-pressed', x === b));
        limpia();
      }),
  );
  P.c.querySelectorAll('fieldset').forEach((f) =>
    f.querySelectorAll('button').forEach(
      (b) =>
        (b.onclick = () => {
          r[f.dataset.k] = +b.dataset.i;
          f.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
          limpia();
        }),
    ),
  );
  let errores = 0;
  await new Promise((ok) => {
    probar.onclick = async () => {
      probar.disabled = true;
      lista.replaceChildren();
      const q = revisa(r);
      ver.hidden = false;
      ver.textContent = q[0][0] && q[1][0] ? 'POST /entrar  →  9c 41 e7 0b 5f d2 88 a3 16 fe 70 c9' : 'POST /entrar  →  usuario=directora&clave=********  (se lee)';
      for (const [bien, t] of q) {
        const li = E(`<li class="${bien ? 'si' : 'no'}"></li>`);
        li.textContent = t;
        lista.append(li);
        J.son.pip(bien ? 720 : 240, 0.05, 0.04);
        await espera(J.prueba ? 1 : 320);
      }
      const mal = q.find((x) => !x[0]);
      if (!mal) {
        P.dice('Ahora el que escuche ve ruido. El cable es el mismo: lo que cambió es que nadie más tiene la llave.', 'bien');
        P.c.querySelectorAll('.certs button,fieldset button').forEach((b) => (b.disabled = true));
        ok();
        return;
      }
      errores++;
      probar.disabled = false;
      P.dice(mal[2], 'mal');
    };
    P.solucion(() => {
      P.c.querySelector('.certs [data-i="2"]').click();
      P.c.querySelectorAll('fieldset [data-i="1"]').forEach((b) => b.click());
      probar.click();
    });
  });
  await P.sigue('Guardar los cambios');
  return {errores};
}
