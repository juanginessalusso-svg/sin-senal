// Con mala señal se pierden archivos. Cada pedido se repite hasta tres veces antes de darse por vencido.
const pide = window.fetch.bind(window);
export const VECES = 3;
export const pausa = (i) => new Promise((r) => setTimeout(r, 500 * 2 ** i));
window.fetch = async (...a) => {
  for (let i = 0; ; i++) {
    try {
      const r = await pide(...a);
      if (r.status < 500 || i === VECES) return r;
    } catch (e) {
      if (i === VECES) throw e;
    }
    await pausa(i);
  }
};
