// El idioma del juego. El código está escrito en castellano; si se juega en inglés, cada texto se cambia al mostrarse.
// Así una misión nueva no necesita saber nada de idiomas: alcanza con sumar sus frases a en.js cuando se pueda.
import {EN} from './en.js';
import {lee, escribe} from './memoria.js';

const pedido = new URLSearchParams(location.search).get('idioma') || lee('ss.idioma') || ((navigator.language || 'es').startsWith('es') ? 'es' : 'en');
export const ingles = pedido === 'en';
export const cambia = () => {
  escribe('ss.idioma', ingles ? 'es' : 'en');
  const u = new URL(location.href);
  u.searchParams.delete('idioma');
  location.href = u.href;
};
/** Los textos que se vieron sin traducir: los mira la prueba automática. */
export const faltan = new Set();

const listo = new Set(Object.values(EN));
const bajo = new Map(Object.entries(EN).map(([k, v]) => [k.toLowerCase(), v]));
const escapa = (t) => t.replace(/[.*+?^$()[\]\\|{}]/g, '\\$&');
const moldes = Object.entries(EN)
  .filter(([k]) => /\{#?\}/.test(k))
  .map(([k, v]) => ({
    largo: k.replace(/\{#?\}/g, '').length + (k.includes('{#}') ? 0.5 : 0),
    re: new RegExp('^' + k.split(/(\{#?\})/).map((p) => (p === '{}' ? '(.+?)' : p === '{#}' ? '([−\\d][\\d.,:]*)' : escapa(p))).join('') + '$', 's'),
    v,
  }))
  .sort((a, b) => b.largo - a.largo);
const numero = (t) => (/^−?\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, ',') : /^−?\d+,\d+( \S{1,3})?$/.test(t) ? t.replace(',', '.') : null);

function una(t) {
  if (t in EN && !/\{#?\}/.test(t)) return EN[t];
  const n = numero(t);
  if (n) return n;
  for (const {re, v} of moldes) {
    const m = t.match(re);
    if (m) {
      let i = 1;
      return v.replace(/\{#?\}/g, () => una(m[i++]));
    }
  }
  if (t === t.toLowerCase() && bajo.has(t)) return bajo.get(t).toLowerCase();
  if (/[a-zá-ú]{3}/i.test(t) && !listo.has(t)) faltan.add(t);
  return t;
}
export function tr(t) {
  if (!ingles || !t || !/[a-zá-ú¿]|\d,\d|\.\d{3}/i.test(t)) return t;
  if (t.includes('\n')) return t.split('\n').map(tr).join('\n');
  const [, a, x, z] = t.match(/^(\s*)(.*?)(\s*)$/s);
  if (!(x in EN) && / {2,}/.test(x))
    // una tabla de la consola: cada columna guarda su ancho
    return a + x.replace(/(\S+(?: \S+)*)( {2,}|$)/g, (_, c, e) => (e ? una(c).padEnd(c.length + e.length - 1) + ' ' : una(c))) + z;
  return a + una(x) + z;
}
/** Lo que escribe la persona en la consola, llevado a los comandos del código. */
export function comando(c) {
  if (!ingles) return c;
  const m = c.match(/^(disable|enable|shutdown) (.+)$/);
  if (m) return (m[1] === 'enable' ? 'prender ' : 'apagar ') + m[2];
  return Object.keys(EN).find((k) => EN[k] === c) || (/^(test|ping)/.test(c) ? 'probar' : c);
}

if (ingles) {
  document.documentElement.lang = 'en';
  document.title = 'No Signal';
  const visto = new WeakMap();
  const texto = (n) => {
    if (visto.get(n) === n.data || n.parentElement?.closest('[translate=no],script,style')) return;
    const t = tr(n.data);
    visto.set(n, t);
    if (t !== n.data) n.data = t;
  };
  const etiqueta = (e) => {
    for (const k of ['aria-label', 'placeholder']) {
      const v = e.getAttribute?.(k);
      if (v && !listo.has(v) && tr(v) !== v) e.setAttribute(k, tr(v));
    }
  };
  const todo = (n) => {
    if (n.nodeType === 3) return texto(n);
    if (n.nodeType !== 1) return;
    etiqueta(n);
    const w = document.createTreeWalker(n, 5);
    while (w.nextNode()) (w.currentNode.nodeType === 3 ? texto : etiqueta)(w.currentNode);
  };
  todo(document.body);
  new MutationObserver((l) => {
    for (const m of l) {
      if (m.type === 'characterData') texto(m.target);
      else if (m.type === 'attributes') etiqueta(m.target);
      else m.addedNodes.forEach(todo);
    }
  }).observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'placeholder']});
  // los carteles y las pantallas del mundo se dibujan: se cambian al dibujarlos
  const p = CanvasRenderingContext2D.prototype;
  for (const k of ['fillText', 'strokeText', 'measureText']) {
    const f = p[k];
    p[k] = function (t, ...r) {
      return f.call(this, tr(String(t)), ...r);
    };
  }
}
