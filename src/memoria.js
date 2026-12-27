// Guardar en el navegador sin romperse si está bloqueado (modo privado, cookies apagadas).
const M = {};
export const lee = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return M[k] ?? null;
  }
};
export const escribe = (k, v) => {
  M[k] = v;
  try {
    localStorage.setItem(k, v);
  } catch {
    /* queda solo por esta vez */
  }
};
