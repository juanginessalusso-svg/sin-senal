// Piezas comunes de las misiones: la hoja, las pistas, el dibujo y el reloj.
import {codigo} from './lista.js';
export const E = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
export const espera = (ms) => new Promise((r) => setTimeout(r, ms));
export const azar = (n) => Math.floor(Math.random() * n);
export const mezcla = (lista) => {
  const l = [...lista];
  for (let i = l.length - 1; i > 0; i--) {
    const j = azar(i + 1);
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
};
export const angosta = () => innerWidth < 600;

/** Dibujo con partes que se pueden tocar. */
export function svg(ancho, alto, clase = 'mapa') {
  const NS = 'http://www.w3.org/2000/svg';
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', `0 0 ${ancho} ${alto}`);
  s.setAttribute('class', clase);
  const pon = (tipo, atributos = {}, padre = s, texto) => {
    const o = document.createElementNS(NS, tipo);
    for (const k in atributos) o.setAttribute(k, atributos[k]);
    if (texto !== undefined) o.textContent = texto;
    padre.append(o);
    return o;
  };
  const toca = (grupo, nombre, fn) => {
    grupo.setAttribute('role', 'button');
    grupo.setAttribute('tabindex', '0');
    grupo.setAttribute('aria-label', nombre);
    grupo.addEventListener('click', fn);
    grupo.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fn();
      }
    });
  };
  return {s, pon, toca};
}

/**
 * Abre la hoja de una misión.
 * pistas: textos que se muestran de a uno cuando la persona pide ayuda. Nadie tiene que quedarse trabado.
 */
export function panel(J, titulo, consigna, pistas = []) {
  document.body.classList.remove('libre');
  document.getElementById('dialogo').hidden = true;
  const fondo = document.getElementById('reto');
  const hoja = E(`<div class="hoja">
    <header><h2></h2><p></p></header>
    <div class="cuerpo"></div>
    <div class="nota" role="status"></div>
    <footer><button class="sec pista">Una pista</button></footer>
  </div>`);
  hoja.querySelector('h2').textContent = titulo;
  hoja.querySelector('header p').textContent = consigna;
  fondo.replaceChildren(hoja);
  fondo.hidden = false;
  fondo.scrollTop = 0;
  const c = hoja.querySelector('.cuerpo');
  const nota = hoja.querySelector('.nota');
  const pie = hoja.querySelector('footer');
  const pista = hoja.querySelector('.pista');
  let usadas = 0;
  const dice = (texto, clase = '') => {
    nota.textContent = texto;
    nota.className = 'nota ' + clase;
    if (texto) nota.scrollIntoView({block: 'nearest', behavior: 'smooth'});
    if (clase === 'mal') J.son.mal();
    if (clase === 'bien') J.son.bien();
  };
  pista.hidden = !pistas.length;
  pista.onclick = () => {
    dice(pistas[Math.min(usadas, pistas.length - 1)], 'ayuda');
    usadas++;
    J.son.toca();
  };
  return {
    c,
    hoja,
    dice,
    get pistas() {
      return usadas;
    },
    /** Cómo se resuelve sola: lo usa la prueba automática. */
    solucion(fn) {
      J.solucion = fn;
    },
    sigue(texto = 'Seguir') {
      J.solucion = null;
      pista.remove();
      const b = E('<button class="pri"></button>');
      b.textContent = texto;
      if (J.mision) {
        const a = E('<a class="abierta" target="_blank" rel="noopener">Esta misión es código abierto: mirá cómo está hecha</a>');
        a.href = codigo(J.mision);
        pie.append(a);
      }
      pie.append(b);
      const desde = performance.now() + (J.prueba ? 0 : 450);
      setTimeout(() => b.focus({preventScroll: true}), 450);
      b.scrollIntoView({block: 'nearest', behavior: 'smooth'});
      return new Promise((ok) => {
        b.onclick = () => {
          if (performance.now() < desde) return;
          fondo.hidden = true;
          ok();
        };
      });
    },
  };
}

/** Un reloj que se frena con la pausa del juego. Devuelve cómo pararlo. */
export function cada(J, ms, fn) {
  const k = setInterval(
    () => {
      if (!J.quieto) fn();
    },
    J.prueba ? ms / 20 : ms,
  );
  return () => clearInterval(k);
}

/** Botones para elegir varias cosas a la vez. opciones: [[clave, texto, detalle], …]. Con `max`, no deja pasarse. */
export function varias(J, P, opciones, {max = 99, lleno = '', cambia = () => {}} = {}) {
  const puestas = new Set(),
    caja = E('<div class="cartas varias"></div>');
  for (const [k, t, d] of opciones) {
    const b = E(`<button class="carta" data-k="${k}" aria-pressed="false"><b></b><small></small></button>`);
    b.firstChild.textContent = t;
    b.lastChild.textContent = d;
    b.onclick = () => {
      if (!puestas.has(k) && puestas.size >= max) return P.dice(lleno, 'mal');
      puestas.has(k) ? puestas.delete(k) : puestas.add(k);
      b.setAttribute('aria-pressed', puestas.has(k));
      J.son.toca();
      P.dice('');
      cambia();
    };
    caja.append(b);
  }
  return {caja, puestas, traba: () => caja.querySelectorAll('button').forEach((b) => (b.disabled = true)), toca: (l) => caja.querySelectorAll('button').forEach((b) => puestas.has(b.dataset.k) !== l.includes(b.dataset.k) && b.click())};
}

/** Muestra una lista de comprobaciones de a una. casos: [[texto, resultado, si estuvo bien], …]. */
export async function comprueba(J, lista, casos) {
  lista.replaceChildren();
  for (const [t, r, bien] of casos) {
    const li = E(`<li class="${bien ? 'si' : 'no'}"><span></span> · <small></small></li>`);
    li.firstChild.textContent = t;
    li.lastChild.textContent = r;
    lista.append(li);
    J.son.pip(bien ? 720 : 240, 0.05, 0.04);
    await espera(J.prueba ? 1 : 420);
  }
}
