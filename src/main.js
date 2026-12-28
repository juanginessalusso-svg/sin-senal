import {cambia, faltan, ingles, tr} from './idioma.js';
import {activa, cuenta} from './cuenta.js';
import './red.js';
import {Juego} from './juego.js';
import {CAPS, HISTORIA} from './capitulos.js';
import * as LUGARES from './lugares.js';
import {R as RETOS} from './retos/lista.js';
import {taller} from './taller.js';
import {lee, escribe} from './memoria.js';
const $ = (s) => document.querySelector(s),
  G = 'ss.partida';
let P = {};
try {
  P = JSON.parse(lee(G)) || {};
} catch {
  /* partida nueva */
}
const falla = (t) => {
  $('#carga').hidden = true;
  $('#menu').hidden = false;
  $('#menu .chico').textContent = t;
  $('#jugar').textContent = 'Probar de nuevo';
  $('#jugar').onclick = () => location.reload();
};
let J;
try {
  J = new Juego();
} catch (e) {
  falla('Este navegador no puede mostrar gráficos 3D. Probá con otro, o activá la aceleración por hardware en sus opciones.');
  throw e;
}
const guarda = () => escribe(G, JSON.stringify(P));
P.max ??= 0;
P.f ??= [];
window.J = J;
J.prueba = new URLSearchParams(location.search).has('prueba');
if (J.prueba) {
  window.LUG = LUGARES;
  J.HIST = HISTORIA;
  J.faltan = faltan;
  window.RET = RETOS;
}
J.funde1 = () => J.M.funde(1, 900);
async function juega(n) {
  try {
    await capitulos(n);
  } catch (e) {
    console.error(e);
    J.jugando = false;
    falla('Se cortó la carga del juego. Fijate la conexión y probá de nuevo: lo que terminaste está guardado.');
  }
}
async function capitulos(n) {
  J.son.abre();
  $('#menu').hidden = true;
  $('#final').hidden = true;
  J.jugando = true;
  for (let i = n; i < HISTORIA.length; i++) {
    J.f = {...(i ? P.f[i - 1] : {})};
    J.cap = i;
    cuenta(`empieza-capitulo-${i + 1}`);
    await HISTORIA[i](J);
    cuenta(`termina-capitulo-${i + 1}`);
    P.f[i] = {...J.f};
    P.max = Math.max(P.max, Math.min(i + 1, HISTORIA.length - 1));
    P.va = Math.min(i + 1, HISTORIA.length - 1);
    if (i === HISTORIA.length - 1) P.fin = J.f.fin;
    guarda();
  }
}
J.final = ({titulo, lin}) => {
  const F = $('#final');
  F.hidden = false;
  $('#meta').hidden = true;
  F.querySelector('h1').textContent = titulo;
  const c = F.querySelector('.lineas');
  c.replaceChildren();
  lin.forEach((t, i) => {
    const p = document.createElement('p');
    p.textContent = t;
    p.style.animationDelay = 0.6 + i * 1.6 + 's';
    c.append(p);
  });
  const e = F.querySelector('.cuenta');
  const n = J.f.honesto;
  e.textContent = `Dijiste la verdad en ${n} de los 4 momentos que importaban. Hay tres finales.`;
};
function menu() {
  const c = $('#caps');
  c.replaceChildren();
  CAPS.forEach(([t, e], i) => {
    const b = document.createElement('button');
    b.disabled = i > P.max;
    b.innerHTML = '<i></i><b></b><small></small>';
    b.querySelector('i').textContent = i + 1;
    b.querySelector('b').textContent = i > P.max ? 'Sin jugar' : t;
    b.querySelector('small').textContent = e;
    b.onclick = () => juega(i);
    c.append(b);
  });
  $('#jugar').textContent = P.va ? `Seguir: ${CAPS[P.va][0]}` : 'Jugar';
  $('#nueva').hidden = !P.va;
  $('#caps').hidden = !P.max;
}
$('#jugar').onclick = () => juega(P.va || 0);
const sueltas = taller(J);
$('#sueltas').onclick = sueltas.abre;
$('#nueva').onclick = () => juega(0);
$('#otra').onclick = () => location.reload();
$('#compartir').onclick = async () => {
  const d = {title: tr('Sin señal'), text: ingles ? 'A game about the network that keeps us connected' : 'Un juego sobre la red que nos mantiene conectados', url: 'https://juanginessalusso-svg.github.io/sin-senal/'};
  try {
    if (navigator.share) await navigator.share(d);
    else {
      await navigator.clipboard.writeText(d.url);
      J.aviso('Link copiado');
    }
  } catch {
    /* lo canceló */
  }
};
const pausa = $('#pausa'),
  abre = () => {
    if (pausa.open) return;
    pinta();
    $('#salir').hidden = !J.jugando;
    $('#volver').textContent = J.jugando ? 'Volver al juego' : 'Cerrar';
    J.frena(true);
    pausa.showModal();
  };
pausa.addEventListener('close', () => {
  document.activeElement?.blur?.();
  if (!document.hidden) J.frena(false);
});
document.addEventListener('visibilitychange', () => J.frena(document.hidden || pausa.open));
const graf = {auto: 'Gráficos: automáticos', alto: 'Gráficos: los más lindos', bajo: 'Gráficos: los más rápidos'};
const pinta = () => {
  $('#graf').textContent = graf[J.M.modo];
  $('#voz').textContent = J.son.mudo ? 'Sonido: apagado' : 'Sonido: prendido';
};
pinta();
$('#tuerca').onclick = abre;
$('#graf').onclick = () => {
  const k = Object.keys(graf);
  J.M.graficos(k[(k.indexOf(J.M.modo) + 1) % 3]);
  pinta();
};
$('#voz').onclick = () => {
  J.son.calla(!J.son.mudo);
  pinta();
};
for (const r of document.querySelectorAll('#pausa input')) {
  r.value = J.son.vol[r.name] * 100;
  r.oninput = () => J.son.volumen(r.name, r.value / 100);
}
$('#privado').hidden = !activa;
$('#idioma').textContent = ingles ? 'Español' : 'English';
$('#idioma').onclick = cambia;
if (location.protocol !== 'file:') cuenta(ingles ? 'abre-ingles' : 'abre-castellano');
$('#volver').onclick = () => pausa.close();
$('#salir').onclick = () => location.reload();
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !pausa.open && J.jugando) {
    e.preventDefault();
    abre();
  }
});
menu();
if (sueltas.pedida) sueltas.juega(sueltas.pedida);
if (location.protocol === 'file:')
  $('#menu .chico').textContent = 'Abrilo desde la web o con "npm run ver": los navegadores no dejan cargar los personajes desde un archivo suelto.';
// Fondo del menú: la pieza de Teo, sin personajes, de noche
(async ({pieza}) => {
  if (J.jugando || location.protocol === 'file:') return;
  await J.lugar(pieza, {noche: true}, {aspecto: {tinte: '#e6ecff', sat: 0.95, exp: 1.1, bloom: 0.35}});
  if (J.jugando) return;
  J.mira([1.5, 1.55, 1.6], [-0.9, 1.05, -1.9]);
  await J.listo();
})(LUGARES);
