// Los materiales. Los que tienen foto salen de Poly Haven (dominio público); el resto se dibuja por código.
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {VECES, pausa} from './red.js';

// Cuántos metros cubre cada foto y cuánto multiplica su aspereza
const FOTO = {
  madera: [1.7, 0.75],
  tabla: [1.1, 0.8],
  revoque: [2.4, 1],
  yeso: [2, 1],
  ladrillo: [2.7, 1],
  asfalto: [4, 1],
  vereda: [1.7, 1],
  baldosa: [1.7, 0.45],
  pasto: [2.2, 1],
  teja: [2.4, 1],
  tronco: [1, 1],
  hormigon: [1.6, 1],
  chapa: [1.6, 0.8],
};
const cargador = new T.ImageLoader();
const enCamino = new Set();
const fotos = {};
const espera = (p) => {
  enCamino.add(p);
  p.finally(() => enCamino.delete(p));
  return p;
};
/** Una foto de docs/datos. Se pide una sola vez. */
export function foto(ruta, color = true) {
  if (fotos[ruta]) return fotos[ruta];
  const t = new T.Texture();
  espera(
    (async () => {
      for (let i = 0; i <= VECES; i++) {
        try {
          t.image = await cargador.loadAsync(`datos/${ruta}.webp${i ? '?' + i : ''}`);
          t.needsUpdate = true;
          return;
        } catch {
          if (i < VECES) await pausa(i);
        }
      }
      console.warn('falta', ruta);
      // sin la foto queda un gris parejo, nunca una pared negra
      t.image = new ImageData(new Uint8ClampedArray(color ? [150, 150, 150, 255] : ruta.endsWith('_normal') ? [128, 128, 255, 255] : [255, 220, 0, 255]), 1, 1);
      t.needsUpdate = true;
    })(),
  );
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 8;
  if (color) t.colorSpace = T.SRGBColorSpace;
  return (fotos[ruta] = t);
}
const modelos = {};
/** Un mueble u objeto de docs/datos/modelos. Devuelve una promesa con la escena lista para copiar. */
export const modelo = (n) =>
  (modelos[n] ??= espera(
    new GLTFLoader()
      .loadAsync(`datos/modelos/${n}/m.gltf`)
      .then((g) => {
        g.scene.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = o.receiveShadow = true;
            for (const t of [o.material.map, o.material.normalMap]) if (t) t.anisotropy = 4;
          }
        });
        return g.scene;
      })
      .catch(() => {
        console.warn('falta', n);
        return new T.Group();
      }),
  ));
/** Espera a que llegue todo lo pedido, con un tope para no quedar colgado. */
export const cargado = async (tope = 25000) => {
  const fin = Date.now() + tope;
  while (enCamino.size && Date.now() < fin) await Promise.race([Promise.all(enCamino), new Promise((r) => setTimeout(r, 500))]);
};
const azar = (s) => () => (((s = Math.imul(s ^ (s >>> 15), 1 | s)), (s ^= s + Math.imul(s ^ (s >>> 7), 61 | s))), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
const hecho = {};
function ruido(w, h, celdas, r) {
  const n = celdas,
    g = Float32Array.from({length: n * n}, r),
    o = new Float32Array(w * h),
    s = (t) => t * t * (3 - 2 * t);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const a = (x / w) * n,
        b = (y / h) * n,
        i = a | 0,
        j = b | 0,
        u = s(a - i),
        v = s(b - j),
        q = (p, k) => g[(k % n) * n + (p % n)];
      o[y * w + x] = (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v;
    }
  return o;
}
function fractal(w, h, c, oct, r) {
  const o = new Float32Array(w * h);
  let k = 0.5,
    t = 0;
  for (let i = 0; i < oct; i++) {
    const n = ruido(w, h, c << i, r);
    for (let q = 0; q < o.length; q++) o[q] += n[q] * k;
    t += k;
    k *= 0.5;
  }
  for (let q = 0; q < o.length; q++) o[q] /= t;
  return o;
}
// alt(x,y) → [altura 0..1, r,g,b 0..255, aspereza 0..1]
function fabrica(k, lado, fn, fuerza, rep) {
  if (hecho[k]) return hecho[k];
  const w = lado,
    H = new Float32Array(w * w),
    c = document.createElement('canvas'),
    nn = document.createElement('canvas'),
    rr = document.createElement('canvas');
  c.width = c.height = nn.width = nn.height = rr.width = rr.height = w;
  const g = c.getContext('2d'),
    gn = nn.getContext('2d'),
    gr = rr.getContext('2d'),
    I = g.createImageData(w, w),
    N = gn.createImageData(w, w),
    Q = gr.createImageData(w, w);
  for (let y = 0, i = 0; y < w; y++)
    for (let x = 0; x < w; x++, i++) {
      const [a, r, v, b, s] = fn(x, y, i);
      H[i] = a;
      I.data.set([r, v, b, 255], i * 4);
      Q.data.set([255, s * 255, 0, 255], i * 4);
    }
  for (let y = 0, i = 0; y < w; y++)
    for (let x = 0; x < w; x++, i++) {
      const dx = (H[y * w + ((x + w - 1) % w)] - H[y * w + ((x + 1) % w)]) * fuerza,
        dy = (H[((y + 1) % w) * w + x] - H[((y + w - 1) % w) * w + x]) * fuerza,
        l = 1 / Math.hypot(dx, dy, 1);
      N.data.set([(dx * l * 0.5 + 0.5) * 255, (dy * l * 0.5 + 0.5) * 255, (l * 0.5 + 0.5) * 255, 255], i * 4);
    }
  g.putImageData(I, 0, 0);
  gn.putImageData(N, 0, 0);
  gr.putImageData(Q, 0, 0);
  const t = [c, nn, rr].map((q, i) => {
    const o = new T.CanvasTexture(q);
    o.wrapS = o.wrapT = T.RepeatWrapping;
    o.anisotropy = 8;
    if (!i) o.colorSpace = T.SRGBColorSpace;
    return o;
  });
  return (hecho[k] = {t, rep});
}
const hilo = (f, w, a, b) => {
  a = ((a % w) + w) % w;
  b = ((b % w) + w) % w;
  const i = a | 0,
    j = b | 0,
    t = b - j;
  return f[j * w + i] * (1 - t) + f[((j + 1) % w) * w + i] * t;
};
const mz = (a, b, k) => a + (b - a) * k,
  hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const REC = {
  bloque(w, r) {
    const f = fractal(w, w, 24, 5, r),
      fil = 8,
      col = 4;
    return (x, y, i) => {
      const b = (y / w) * fil,
        j = b | 0,
        a = (x / w) * col + (j % 2) * 0.5,
        u = a - (a | 0),
        v = b - j,
        ju = Math.min(u * 2, (1 - u) * 2, v, 1 - v) < 0.035,
        k = 0.86 + (f[i] - 0.5) * 0.3;
      return ju ? [0.2, 176 * k, 178 * k, 176 * k, 0.9] : [0.6 + f[i] * 0.4, 216 * k, 218 * k, 214 * k, 0.82];
    };
  },
  goma(w, r) {
    const f = fractal(w, w, 16, 4, r),
      n = 16;
    return (x, y, i) => {
      const u = (((x / w) * n) % 1) - 0.5,
        v = (((y / w) * n) % 1) - 0.5,
        d = Math.hypot(u, v) < 0.3 ? 1 : 0,
        k = 0.9 + (f[i] - 0.5) * 0.3;
      return [d, 66 * k, 74 * k, 78 * k, 0.55 + f[i] * 0.2];
    };
  },
  tela(w, r) {
    const f = fractal(w, w, 8, 4, r);
    return (x, y, i) => {
      const a = (Math.sin(x * 0.8) * Math.sin(y * 0.8) + 1) * 0.5,
        k = 0.82 + a * 0.16 + (f[i] - 0.5) * 0.2;
      return [a * 0.6 + f[i] * 0.4, 235 * k, 235 * k, 235 * k, 0.95];
    };
  },
};
const RELIEVE = {bloque: 3, goma: 3, tela: 2},
  mats = {};
/** m('madera', '#ffffff', metros que cubre una repetición) */
export function mat(tipo, color = '#ffffff', metros = 1.6, extra = {}) {
  const k = [tipo, color, metros, JSON.stringify(extra)].join();
  if (mats[k]) return mats[k];
  let m;
  if (FOTO[tipo]) {
    const [cubre, aspero] = FOTO[tipo],
      arm = foto(`materiales/${tipo}_arm`, false);
    m = new T.MeshStandardMaterial({
      map: foto(`materiales/${tipo}_color`),
      normalMap: foto(`materiales/${tipo}_normal`, false),
      roughnessMap: arm,
      aoMap: arm,
      aoMapIntensity: 0.8,
      roughness: aspero,
      color,
      ...extra,
    });
    m.userData.metros = cubre;
  } else if (REC[tipo]) {
    const lado = 512,
      {t} = fabrica(tipo, lado, REC[tipo](lado, azar(tipo.length * 7919 + tipo.charCodeAt(1))), RELIEVE[tipo]);
    m = new T.MeshStandardMaterial({map: t[0], normalMap: t[1], roughnessMap: t[2], color, ...extra});
    m.userData.metros = metros;
  } else
    m = new T.MeshStandardMaterial({
      color,
      roughness: {plastico: 0.45, metal: 0.32, mate: 0.85, pintado: 0.48, brillo: 0.12, vidrio: 0.05}[tipo] ?? 0.7,
      metalness: tipo === 'metal' ? 0.85 : 0,
      ...extra,
    });
  m.userData.k = k;
  return (mats[k] = m);
}
/** Un lienzo pintado con una función: carteles, pantallas, etiquetas. */
export function lamina(w, h, pinta, brillo = 0) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', {willReadFrequently: true}),
    t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  const re = (f = pinta) => {
    g.save();
    f(g, w, h);
    g.restore();
    t.needsUpdate = true;
  };
  re();
  const m = brillo
    ? new T.MeshStandardMaterial({color: '#050607', emissive: '#ffffff', emissiveMap: t, emissiveIntensity: brillo, roughness: 0.25})
    : new T.MeshStandardMaterial({map: t, roughness: 0.7});
  m.userData.unico = true;
  m.userData.re = re;
  return m;
}
export {azar, hex};
