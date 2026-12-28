// El taller: jugar cualquier misión suelta y saltar a su código. Es la puerta para el que quiere sumar algo.
import {LISTA, REPO, R, autor, codigo} from './retos/lista.js';
import {E} from './retos/base.js';
import {lee, escribe} from './memoria.js';

const G = 'ss.taller';
const hechas = () => {
  try {
    return new Set(JSON.parse(lee(G)) || []);
  } catch {
    return new Set();
  }
};

export function taller(J, alCerrar) {
  const d = document.querySelector('#taller');
  const lista = d.querySelector('ol');
  const pinta = () => {
    const ya = hechas();
    lista.replaceChildren(
      ...LISTA.map((m) => {
        const li = E('<li><button class="juega"><b></b><small></small></button><a class="ver" target="_blank" rel="noopener">Código</a></li>');
        li.querySelector('b').textContent = m.nombre;
        li.querySelector('small').textContent = `${m.tema} · @${autor(m)}`;
        li.classList.toggle('ya', ya.has(m.id));
        const a = li.querySelector('a');
        a.href = codigo(m);
        a.setAttribute('aria-label', `Ver el código de "${m.nombre}"`);
        li.querySelector('button').onclick = () => juega(m);
        return li;
      }),
    );
  };
  async function juega(m) {
    d.close();
    J.son.abre();
    J.f = {};
    document.querySelector('#menu').hidden = true;
    history.replaceState(null, '', `?mision=${m.id}`);
    try {
      await R[m.id](J, ...(m.con || []));
      escribe(G, JSON.stringify([...hechas().add(m.id)]));
    } catch (e) {
      console.error(e);
      J.aviso('Esta misión se trabó. Contalo en GitHub, así se arregla.');
    }
    history.replaceState(null, '', location.pathname);
    document.querySelector('#menu').hidden = false;
    abre();
  }
  const abre = () => {
    pinta();
    if (!d.open) d.showModal();
  };
  d.querySelector('.cerrar').onclick = () => d.close();
  // un link directo a una misión: sirve para mostrar la tuya
  const pedida = LISTA.find((m) => m.id === new URLSearchParams(location.search).get('mision'));
  return {abre, pedida, juega};
}
export {REPO};
