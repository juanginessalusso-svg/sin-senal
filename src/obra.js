// La obra: suma piezas en metros y, al cerrar, las une por material para que dibujar sea barato.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mat, lamina, azar, foto, modelo} from './texturas.js';
const M = new T.Matrix4(),
  V = new T.Vector3(),
  E = new T.Euler(),
  Q = new T.Quaternion(),
  UNO = new T.Vector3(1, 1, 1);
export class Obra {
  constructor() {
    this.g = new T.Group();
    this.pilas = new Map();
    this.choques = [];
    this.vivos = [];
    this.luces = [];
    this.pila = [new T.Matrix4()];
    this.r = azar(77);
    this.tapan = [];
  }
  // un grupo local: todo lo que se agrega dentro queda movido y girado
  en(x, y, z, ry, fn) {
    const m = this.pila
      .at(-1)
      .clone()
      .multiply(M.compose(V.set(x, y, z), Q.setFromEuler(E.set(0, ry || 0, 0)), UNO));
    this.pila.push(m);
    fn(this);
    this.pila.pop();
    return this;
  }
  geo(g, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, {uv = true, sombra = true} = {}) {
    g = g.index ? g.toNonIndexed() : g;
    const w = this.pila
      .at(-1)
      .clone()
      .multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), UNO));
    const me = m.userData.metros;
    if (me && uv) {
      const p = g.attributes.position,
        n = g.attributes.normal,
        u = new Float32Array(p.count * 2);
      for (let i = 0; i < p.count; i++) {
        const a = Math.abs(n.getX(i)),
          b = Math.abs(n.getY(i)),
          c = Math.abs(n.getZ(i));
        const q = b > a && b > c ? [p.getX(i) + x, p.getZ(i) + z] : a > c ? [p.getZ(i) + z, p.getY(i) + y] : [p.getX(i) + x, p.getY(i) + y];
        u[i * 2] = q[0] / me;
        u[i * 2 + 1] = q[1] / me;
      }
      g.setAttribute('uv', new T.BufferAttribute(u, 2));
    }
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(w);
    const k = m.uuid + sombra;
    if (!this.pilas.has(k)) this.pilas.set(k, {m, sombra, l: []});
    this.pilas.get(k).l.push(g);
    return this;
  }
  caja(w, h, d, m, x = 0, y = 0, z = 0, o = {}) {
    const b = Math.min(w, h, d);
    return this.geo(
      o.liso || b < 0.02 ? new T.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, Math.min(o.bisel ?? 0.012, b * 0.4)),
      m,
      x,
      y,
      z,
      o.rx,
      o.ry,
      o.rz,
      o,
    );
  }
  cil(r1, r2, h, m, x = 0, y = 0, z = 0, o = {}) {
    return this.geo(new T.CylinderGeometry(r1, r2, h, o.lados || 18, 1, !!o.abierto), m, x, y, z, o.rx, o.ry, o.rz, o);
  }
  bola(r, m, x, y, z, o = {}) {
    const g = new T.SphereGeometry(r, 18, 12);
    if (o.s) g.scale(...o.s);
    return this.geo(g, m, x, y, z, 0, 0, 0, o);
  }
  tubo(p, r, m, o = {}) {
    return this.geo(
      new T.TubeGeometry(new T.CatmullRomCurve3(p.map((q) => new T.Vector3(...q))), o.pasos || p.length * 6, r, o.lados || 6),
      m,
      0,
      0,
      0,
      0,
      0,
      0,
      o,
    );
  }
  placa(w, h, m, x, y, z, ry = 0, rx = 0) {
    return this.geo(new T.PlaneGeometry(w, h), m, x, y, z, rx, ry, 0, {uv: false, sombra: false});
  }
  /** Un objeto de docs/datos/modelos. */
  modelo(n, x = 0, y = 0, z = 0, ry = 0, {s = 1, rx = 0, rz = 0, sombra = true} = {}) {
    const m = this.pila
      .at(-1)
      .clone()
      .multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), new T.Vector3(s, s, s)));
    modelo(n).then((e) => {
      const o = e.clone();
      o.userData.prestado = true;
      o.applyMatrix4(m);
      if (!sombra)
        o.traverse((q) => {
          q.castShadow = false;
        });
      this.g.add(o);
    });
    return this;
  }
  // choque: un rectángulo en el piso; alto = también frena a la cámara; un número, hasta esa altura
  tope(x, z, w, d, alto = false) {
    const m = this.pila.at(-1),
      c = [
        [-w / 2, -d / 2],
        [w / 2, -d / 2],
        [w / 2, d / 2],
        [-w / 2, d / 2],
      ].map(([a, b]) => new T.Vector3(x + a, 0, z + b).applyMatrix4(m)),
      b = [Math.min(...c.map((q) => q.x)), Math.min(...c.map((q) => q.z)), Math.max(...c.map((q) => q.x)), Math.max(...c.map((q) => q.z))];
    this.choques.push(b);
    if (alto) this.tapan.push([...b, alto === true ? 9 : alto]);
    return this;
  }
  aparte(g, m, x, y, z) {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z).applyMatrix4(this.pila.at(-1));
    o.quaternion.setFromRotationMatrix(this.pila.at(-1));
    this.g.add(o);
    return o;
  }
  luz(c, i, x, y, z, dist = 8) {
    const l = new T.PointLight(c, i, dist, 1.8);
    l.position.set(x, y, z).applyMatrix4(this.pila.at(-1));
    this.g.add(l);
    this.luces.push(l);
    return l;
  }
  led(c, x, y, z, titila = 0, r = 0.006) {
    const m = new T.MeshBasicMaterial({color: new T.Color(c).multiplyScalar(4)}),
      o = this.aparte(new T.SphereGeometry(r, 8, 6), m, x, y, z),
      k = m.color.clone();
    if (titila) this.vivos.push((dt, t) => m.color.copy(k).multiplyScalar(Math.sin(t * titila + x * 90) + Math.sin(t * titila * 2.7 + y * 50) > 0 ? 1 : 0.08));
    o.pinta = (n) => k.set(n).multiplyScalar(4) && m.color.copy(k);
    return o;
  }
  cierra() {
    for (const {m, sombra, l} of this.pilas.values()) {
      const o = new T.Mesh(mergeGeometries(l), m);
      o.castShadow = sombra && !m.transparent;
      o.receiveShadow = true;
      o.matrixAutoUpdate = false;
      this.g.add(o);
      l.forEach((g) => g.dispose());
    }
    this.pilas.clear();
    return this;
  }
  tira() {
    const prestado = new Set();
    this.g.traverse((o) => {
      if (o.userData.prestado) o.traverse((q) => prestado.add(q));
    });
    this.g.traverse((o) => {
      if (!prestado.has(o)) o.geometry?.dispose();
      if (o.material?.userData?.unico) {
        o.material.map?.dispose();
        o.material.emissiveMap?.dispose();
        o.material.dispose();
      }
      o.shadow?.map?.dispose();
    });
  }

  // ---------- piezas ----------
  cuarto(w, d, h, {piso, pared, techo = mat('yeso', '#f4f2ec'), zocalo = mat('pintado', '#d8cdbd'), vanos = []}) {
    this.geo(new T.PlaneGeometry(w + 0.4, d + 0.4), piso, 0, 0, 0, -Math.PI / 2);
    this.caja(w + 0.4, 0.15, d + 0.4, techo, 0, h + 0.075, 0, {liso: 1});
    vanos = vanos.map((v) => (v.l === 's' ? {...v, x: -v.x} : v)); // la pared sur se arma mirando para adentro
    for (const [l, largo, x, z, ry] of [
      ['n', w, 0, -d / 2 - 0.08, 0],
      ['s', w, 0, d / 2 + 0.08, Math.PI],
      ['e', d, w / 2 + 0.08, 0, -Math.PI / 2],
      ['o', d, -w / 2 - 0.08, 0, Math.PI / 2],
    ])
      this.en(x, 0, z, ry, () => {
        let a = -largo / 2 - 0.16;
        const vs = vanos.filter((v) => v.l === l).sort((p, q) => p.x - q.x),
          p = Array.isArray(pared) ? pared : pared[l] || pared;
        const tramo = (x0, x1, y0, y1) => {
            if (x1 - x0 > 0.01 && y1 - y0 > 0.01) this.caja(x1 - x0, y1 - y0, 0.16, p, (x0 + x1) / 2, (y0 + y1) / 2, 0, {liso: 1});
          },
          zoc = (x0, x1) => zocalo && x1 - x0 > 0.05 && this.caja(x1 - x0, 0.09, 0.02, zocalo, (x0 + x1) / 2, 0.045, 0.09);
        for (const v of vs) {
          tramo(a, v.x - v.w / 2, 0, h);
          zoc(a, v.x - v.w / 2);
          tramo(v.x - v.w / 2, v.x + v.w / 2, 0, v.y || 0);
          tramo(v.x - v.w / 2, v.x + v.w / 2, (v.y || 0) + v.h, h);
          if (v.y) zoc(v.x - v.w / 2, v.x + v.w / 2);
          a = v.x + v.w / 2;
        }
        tramo(a, largo / 2 + 0.16, 0, h);
        zoc(a, largo / 2 + 0.16);
        this.tope(0, -0.4, largo + 1.6, 0.96);
        for (const v of vs) v.haz?.(this, v);
      });
    this.lim = [-w / 2 + 0.22, -d / 2 + 0.22, w / 2 - 0.22, d / 2 - 0.22, h - 0.2];
    return this;
  }
  ventana(v, {marco = mat('pintado', '#f3efe6'), cielo = '#bcd8ee', fuerza = 1.6, cortina} = {}) {
    const {x, w, y, h} = v,
      f = 0.06;
    for (const s of [-1, 1]) {
      this.caja(f, h, 0.12, marco, x + s * (w / 2 - f / 2), y + h / 2, 0);
      this.caja(w, f, 0.12, marco, x, y + h / 2 + s * (h / 2 - f / 2), 0);
    }
    this.caja(0.045, h, 0.06, marco, x, y + h / 2, 0);
    this.caja(w + 0.16, 0.04, 0.24, marco, x, y - 0.01, 0.09);
    const m = new T.MeshBasicMaterial({color: new T.Color(cielo).multiplyScalar(fuerza)});
    if (fuerza >= 1.5) {
      const t = foto('cielos/dia').clone();
      t.repeat.set(w * 0.07, 0.42);
      t.offset.set((x * 0.13 + 1.55) % 1, 0.05);
      m.map = t;
      m.userData.unico = 1;
    }
    const p = this.aparte(new T.PlaneGeometry(w, h), m, x, y + h / 2, -0.12);
    p.layers.set(0);
    if (cortina) {
      this.cil(0.014, 0.014, w + 0.7, mat('metal', '#8a7a62'), x, y + h + 0.14, 0.16, {rz: Math.PI / 2});
      for (const s of [-1, 1]) {
        const g = new T.PlaneGeometry(0.42, h + 0.5, 28, 1),
          q = g.attributes.position;
        for (let i = 0; i < q.count; i++) q.setZ(i, Math.sin(q.getX(i) * 44) * 0.035 * (q.getY(i) < 0 ? 1.2 : 0.8));
        g.computeVertexNormals();
        const t = mat('tela', cortina, 0.3, {side: T.DoubleSide});
        this.geo(g, t, x + s * (w / 2 + 0.1), y + h / 2 - 0.1, 0.17);
      }
    }
  }
  puerta(v, {hoja = mat('tabla', '#c9a982', 1.1), marco = mat('pintado', '#e9e2d4'), vidrio} = {}) {
    const {x, w, h} = v;
    for (const s of [-1, 1]) this.caja(0.08, h, 0.22, marco, x + s * (w / 2 - 0.02), h / 2, 0);
    this.caja(w + 0.08, 0.08, 0.22, marco, x, h, 0);
    this.caja(w - 0.1, h - 0.04, 0.045, hoja, x, h / 2, 0.02);
    if (vidrio) this.caja(w * 0.28, h * 0.4, 0.05, mat('vidrio', '#9fb6c0', 1, {roughness: 0.1}), x + 0.1, h * 0.64, 0.022);
    else for (const yy of [0.29, 0.72]) this.caja(w * 0.62, h * 0.33, 0.055, hoja, x, h * yy, 0.022);
    this.cil(0.018, 0.018, 0.12, mat('metal', '#c9c5bb'), x + w * 0.36, h * 0.48, 0.08, {rz: Math.PI / 2});
    this.cil(0.012, 0.012, 0.06, mat('metal', '#c9c5bb'), x + w * 0.4, h * 0.48, 0.06, {rx: Math.PI / 2});
  }
  mesa(w, d, h, m, {patas = mat('metal', '#3a3d42'), panel} = {}) {
    this.caja(w, 0.035, d, m, 0, h, 0);
    for (const a of [-1, 1]) for (const b of [-1, 1]) this.caja(0.045, h, 0.045, patas, a * (w / 2 - 0.05), h / 2, b * (d / 2 - 0.05));
    if (panel) this.caja(w - 0.12, 0.3, 0.02, panel, 0, h - 0.2, -d / 2 + 0.08);
    return this.tope(0, 0, w, d);
  }
  silla(c = '#2b3038', ruedas = true) {
    const t = mat('tela', c, 0.25),
      k = mat('plastico', '#1c1e22');
    this.caja(0.48, 0.08, 0.46, t, 0, 0.47, 0, {bisel: 0.035});
    this.caja(0.44, 0.54, 0.07, t, 0, 0.82, 0.23, {bisel: 0.035, rx: 0.1});
    if (ruedas) {
      this.cil(0.025, 0.025, 0.34, mat('metal', '#77797d'), 0, 0.28, 0);
      for (let i = 0; i < 5; i++)
        this.en(0, 0, 0, i * 1.257, () => {
          this.caja(0.045, 0.035, 0.28, k, 0, 0.1, 0.14);
          this.cil(0.03, 0.03, 0.04, k, 0, 0.035, 0.27, {rz: Math.PI / 2});
        });
    } else for (const a of [-1, 1]) for (const b of [-1, 1]) this.cil(0.016, 0.016, 0.45, mat('metal', '#8b8e93'), a * 0.2, 0.225, b * 0.19);
    return this.tope(0, 0.05, 0.5, 0.5);
  }
  pantalla(m, w = 0.54, h = 0.32) {
    const k = mat('plastico', '#17191c');
    this.caja(w, h, 0.03, k, 0, h / 2 + 0.13, 0);
    this.placa(w - 0.024, h - 0.03, m, 0, h / 2 + 0.134, 0.0165);
    this.caja(0.05, 0.16, 0.03, k, 0, 0.1, -0.02);
    this.caja(0.22, 0.014, 0.17, k, 0, 0.008, 0);
  }
  teclado() {
    const k = mat('plastico', '#22252a'),
      t = mat('plastico', '#33373d');
    this.caja(0.42, 0.018, 0.14, k, 0, 0.01, 0);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 13; j++) this.caja(0.026, 0.01, 0.025, t, -0.187 + j * 0.031, 0.022, -0.046 + i * 0.031, {liso: 1});
    this.bola(0.032, k, 0.29, 0.012, 0.01, {s: [1, 0.55, 1.6]});
  }
  router(antenas = 2, c = '#e9eaec') {
    const m = mat('plastico', c);
    this.caja(0.23, 0.034, 0.15, m, 0, 0.02, 0);
    this.caja(0.2, 0.003, 0.1, mat('plastico', '#cfd2d6'), 0, 0.038, 0);
    for (let i = 0; i < antenas; i++) this.cil(0.006, 0.008, 0.17, m, -0.095 + (i * 0.19) / Math.max(1, antenas - 1), 0.115, -0.07, {rx: -0.1});
  }
  libros(w, n) {
    const c = ['#7a2f2a', '#2f4a63', '#c9a14a', '#3f5f45', '#d8d2c4', '#54405f', '#1f2a36'];
    let x = -w / 2;
    for (let i = 0; i < n && x < w / 2 - 0.05; i++) {
      const a = 0.02 + this.r() * 0.035,
        h = 0.17 + this.r() * 0.09;
      this.caja(a, h, 0.15, mat('mate', c[(this.r() * 7) | 0]), x + a / 2, h / 2, 0, {liso: 1, rz: this.r() < 0.12 ? 0.12 : 0});
      x += a + 0.003;
    }
  }
  estante(w, h, n, m, lleno = true) {
    this.caja(0.025, h, 0.3, m, -w / 2, h / 2, 0);
    this.caja(0.025, h, 0.3, m, w / 2, h / 2, 0);
    this.caja(w, h, 0.012, m, 0, h / 2, -0.145, {liso: 1});
    for (let i = 0; i <= n; i++) {
      const y = 0.03 + (i * (h - 0.05)) / n;
      this.caja(w, 0.024, 0.3, m, 0, y, 0);
      if (lleno && i < n) this.en(0, y + 0.013, 0, 0, () => this.libros(w - 0.12, (5 + this.r() * 14) | 0));
    }
    return this.tope(0, 0, w, 0.32, true);
  }
  cama(w, l, colcha, m) {
    this.caja(w + 0.06, 0.22, l, m, 0, 0.24, 0);
    this.caja(w + 0.08, 0.95, 0.06, m, 0, 0.5, -l / 2);
    this.caja(w, 0.2, l - 0.04, mat('tela', '#f0eee8', 0.4), 0, 0.44, 0, {bisel: 0.07});
    this.caja(w + 0.05, 0.12, l * 0.68, mat('tela', colcha, 0.4), 0, 0.51, l * 0.15, {bisel: 0.05});
    this.caja(w * 0.66, 0.13, 0.38, mat('tela', '#ffffff', 0.3), 0, 0.59, -l / 2 + 0.28, {bisel: 0.06});
    return this.tope(0, 0, w + 0.1, l);
  }
  cuadro(w, h, m) {
    this.caja(w + 0.05, h + 0.05, 0.025, mat('tabla', '#4b3a2c', 0.6), 0, 0, 0);
    this.placa(w, h, m, 0, 0, 0.0135);
  }
  lampara(c = '#f2dcae') {
    const k = mat('metal', '#55585e');
    this.cil(0.07, 0.08, 0.02, k, 0, 0.01, 0);
    this.cil(0.008, 0.008, 0.3, k, 0, 0.16, 0);
    const m = new T.MeshStandardMaterial({color: c, emissive: '#ffb765', emissiveIntensity: 0.9, side: T.DoubleSide});
    m.userData.unico = 1;
    this.geo(new T.CylinderGeometry(0.07, 0.12, 0.15, 24, 1, true), m, 0, 0.36, 0, 0, 0, 0, {sombra: false});
  }
  rack(n = 9, led = true, alto = 2) {
    const k = mat('metal', '#24272b', 1, {roughness: 0.5, metalness: 0.5}),
      w = 0.62,
      d = 0.8;
    for (const a of [-1, 1]) for (const b of [-1, 1]) this.caja(0.05, alto, 0.05, k, a * (w / 2 - 0.025), alto / 2, b * (d / 2 - 0.025));
    this.caja(w, 0.04, d, k, 0, alto, 0);
    this.caja(w, 0.06, d, k, 0, 0.03, 0);
    for (const a of [-1, 1]) this.caja(0.012, alto - 0.1, d - 0.1, k, (a * w) / 2, alto / 2, 0);
    this.caja(w - 0.1, alto - 0.1, 0.012, k, 0, alto / 2, -d / 2 + 0.03);
    const cc = ['#2b2f35', '#bfc3c7', '#33383f', '#1d2024', '#4a5560'];
    let y = 0.2;
    for (let i = 0; i < n; i++) {
      const u = [0.045, 0.045, 0.09, 0.135][(this.r() * 4) | 0],
        c = mat('metal', cc[(this.r() * 5) | 0], 1, {roughness: 0.5, metalness: 0.4});
      this.caja(w - 0.11, u - 0.004, d - 0.2, c, 0, y + u / 2, 0.02, {bisel: 0.004});
      const z = d / 2 - 0.078;
      if (u < 0.05) {
        for (let p = 0; p < 24; p++) this.caja(0.014, 0.012, 0.004, mat('mate', '#0a0b0c'), -0.215 + p * 0.0178, y + u * 0.45, z, {liso: 1});
        if (led) for (let p = 0; p < 8; p++) this.led(p % 5 ? '#39e06a' : '#ffb02e', -0.21 + p * 0.054, y + u * 0.82, z + 0.002, 5 + this.r() * 9, 0.0028);
      } else {
        for (let p = 0; p < 4; p++) this.caja(0.105, u * 0.66, 0.006, mat('mate', '#15171a'), -0.18 + p * 0.12, y + u / 2, z, {bisel: 0.003});
        if (led) this.led('#48a8ff', 0.235, y + u * 0.75, z + 0.002, 0, 0.004);
      }
      y += u + (this.r() < 0.4 ? 0.05 : 0.006);
      if (y > alto - 0.25) break;
    }
    for (let i = 0; i < 12; i++) {
      const c = ['#e8c21a', '#2d6fd2', '#d9d9d9', '#d2452d'][(this.r() * 4) | 0],
        a = -0.2 + this.r() * 0.4,
        y0 = 0.3 + this.r() * (alto - 0.8),
        y1 = Math.max(0.12, y0 - 0.15 - this.r() * 0.5);
      this.tubo(
        [
          [a, y0, d / 2 - 0.07],
          [a + 0.02, y0 - 0.03, d / 2 - 0.02],
          [(a + (a < 0 ? -0.26 : 0.26)) / 2, (y0 + y1) / 2 - 0.06, d / 2],
          [a < 0 ? -0.26 : 0.26, y1, d / 2 - 0.04],
        ],
        0.0035,
        mat('plastico', c),
        {pasos: 14, lados: 5},
      );
    }
    return this.tope(0, 0, w, d, true);
  }
  planta(h = 1) {
    this.cil(0.16, 0.12, 0.28, mat('mate', '#b4633f'), 0, 0.14, 0);
    const m = mat('mate', '#3f6b3a', 1, {side: T.DoubleSide, roughness: 0.6});
    for (let i = 0; i < 26; i++) {
      const g = new T.PlaneGeometry(0.1, h * (0.5 + this.r() * 0.4), 2, 6),
        p = g.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const t = p.getY(j) / (h * 0.8) + 0.5;
        p.setX(j, p.getX(j) * Math.sin(Math.max(0.05, Math.min(0.98, t)) * Math.PI));
        p.setZ(j, t * t * 0.3);
      }
      g.translate(0, h * 0.4, 0);
      g.rotateX(0.15 + this.r() * 0.4);
      g.computeVertexNormals();
      this.geo(g, m, 0, 0.26, 0, 0, this.r() * 6.3, 0);
    }
    return this.tope(0, 0, 0.3, 0.3);
  }
  arbol(h = 5, seco) {
    const t = mat('tronco', '#8a6c50', 0.7);
    this.tubo(
      [
        [0, 0, 0],
        [0.05, h * 0.2, 0.03],
        [-0.04, h * 0.4, 0],
        [0.08, h * 0.62, 0.05],
      ],
      0.13,
      t,
      {lados: 9},
    );
    const m = hojas();
    const r = this.r;
    for (let i = 0; i < 5; i++) {
      const a = r() * 6.3;
      this.tubo(
        [
          [0, h * 0.38, 0],
          [Math.cos(a) * 0.5, h * 0.55, Math.sin(a) * 0.5],
          [Math.cos(a) * 1.1, h * 0.74, Math.sin(a) * 1.1],
        ],
        0.045,
        t,
        {lados: 6},
      );
    }
    const P = [],
      N = [],
      U = [];
    const c = new T.Vector3(),
      a = new T.Vector3(),
      b = new T.Vector3(),
      n = new T.Vector3();
    const gr = Array.from({length: 7}, (_, k) => [
      Math.cos(k * 2.4) * h * 0.19 * (k ? 1 : 0),
      h * (0.66 + r() * 0.28),
      Math.sin(k * 2.4) * h * 0.19 * (k ? 1 : 0),
      h * (0.13 + r() * 0.08),
    ]);
    for (let i = 0; i < 620; i++) {
      n.set(r() - 0.5, r() - 0.42, r() - 0.5).normalize();
      const [gx, gy, gz, gR] = gr[i % 7],
        R = gR * (0.55 + r() * 0.6);
      c.copy(n).multiplyScalar(R);
      c.x += gx;
      c.y = c.y * 0.85 + gy;
      c.z += gz;
      a.set(r() - 0.5, r() - 0.5, r() - 0.5)
        .cross(n)
        .normalize();
      b.crossVectors(n, a);
      const s = 0.24 + r() * 0.24;
      const q = (u, v) => {
        P.push(c.x + (a.x * u + b.x * v) * s, c.y + (a.y * u + b.y * v) * s, c.z + (a.z * u + b.z * v) * s);
        N.push(n.x, n.y * 0.7 + 0.5, n.z);
        U.push(u / 2 + 0.5, v / 2 + 0.5);
      };
      q(-1, -1);
      q(1, -1);
      q(1, 1);
      q(-1, -1);
      q(1, 1);
      q(-1, 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(N, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
    this.geo(g, m, 0, 0, 0, 0, 0, 0, {uv: false});
    return this.tope(0, 0, 0.3, 0.3);
  }
  auto(c = '#eceef0', logo) {
    const pin = mat('brillo', c, 1, {roughness: 0.28, metalness: 0.1}),
      ne = mat('plastico', '#141618'),
      vi = mat('vidrio', '#10161b', 1, {roughness: 0.06, metalness: 0.3}),
      W = 1.72,
      sh = new T.Shape();
    [
      [-2.2, 0.42],
      [-2.22, 1.15],
      [-2.15, 1.86],
      [-1.9, 1.95],
      [0.55, 1.95],
      [0.8, 1.88],
      [1.42, 1.16],
      [2.12, 0.98],
      [2.24, 0.8],
      [2.24, 0.42],
      [1.9, 0.36],
      [-1.9, 0.36],
    ].forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    sh.closePath();
    const g = new T.ExtrudeGeometry(sh, {depth: W - 0.12, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3});
    this.geo(g, pin, 0, 0, -W / 2 + 0.06);
    for (const s of [-1, 1]) {
      const v = new T.Shape();
      [
        [0.02, 1.2],
        [0.02, 1.78],
        [0.58, 1.78],
        [1.12, 1.2],
      ].forEach(([x, y], i) => (i ? v.lineTo(x, y) : v.moveTo(x, y)));
      this.geo(new T.ExtrudeGeometry(v, {depth: 0.012, bevelEnabled: false}), vi, 0, 0, s * (W / 2 + 0.001) - 0.006);
      this.caja(0.015, 1.35, 0.01, ne, -0.08, 1.08, s * (W / 2 + 0.003), {liso: 1});
      this.caja(0.14, 0.03, 0.02, ne, 0.1, 1.08, s * (W / 2 + 0.01));
      this.caja(3.2, 0.1, 0.02, ne, -0.05, 0.5, s * (W / 2 + 0.005));
      if (logo) this.placa(1.5, 0.55, logo, -1.15, 1.25, s * (W / 2 + 0.004), s < 0 ? Math.PI : 0);
      this.caja(0.1, 0.12, 0.18, ne, 1.05, 1.25, s * (W / 2 + 0.1));
      for (const x of [-1.35, 1.42]) {
        this.cil(0.33, 0.33, 0.22, mat('mate', '#101112'), x, 0.33, s * (W / 2 - 0.1), {rx: Math.PI / 2, lados: 28});
        this.cil(0.2, 0.2, 0.225, mat('metal', '#b4b8bc'), x, 0.33, s * (W / 2 - 0.097), {rx: Math.PI / 2, lados: 20});
        this.cil(0.42, 0.42, 0.02, ne, x, 0.38, s * (W / 2 + 0.001), {rx: Math.PI / 2, lados: 28});
      }
      this.caja(0.06, 0.14, 0.3, mat('brillo', '#fff6dc', 1, {emissive: '#fff0c0', emissiveIntensity: 0.25}), 2.27, 0.8, s * 0.62);
      this.caja(0.04, 0.3, 0.12, mat('brillo', '#a4161a'), -2.27, 1.05, s * 0.74);
    }
    this.caja(0.02, 0.64, 1.42, vi, 1.12, 1.52, 0, {rz: 0.72, liso: 1});
    this.caja(0.08, 0.2, 1.66, ne, 2.28, 0.5, 0);
    this.caja(0.08, 0.2, 1.66, ne, -2.27, 0.5, 0);
    for (const s of [-0.4, 0.4]) {
      this.tubo(
        [
          [-2, 2.07, s],
          [0.5, 2.07, s],
        ],
        0.022,
        mat('metal', '#d8a21c'),
        {pasos: 2},
      );
    }
    for (let i = 0; i < 9; i++) this.cil(0.014, 0.014, 0.8, mat('metal', '#d8a21c'), -1.8 + i * 0.28, 2.07, 0, {rx: Math.PI / 2, lados: 6});
    return this.tope(0, 0, 4.5, 1.9, true);
  }
  poste(h = 7.5) {
    this.cil(0.1, 0.16, h, mat('hormigon', '#d2d0ca', 0.9), 0, h / 2, 0, {lados: 14});
    this.caja(1.5, 0.09, 0.09, mat('metal', '#7e8387', 1, {roughness: 0.6}), 0, h - 0.5, 0);
    for (const x of [-0.65, -0.25, 0.25, 0.65]) {
      this.cil(0.035, 0.05, 0.13, mat('brillo', '#7a3a22'), x, h - 0.38, 0, {lados: 10});
    }
    return this.tope(0, 0, 0.36, 0.46, true);
  }
  comba(a, b, caida, r = 0.012, m = mat('mate', '#0c0d0e')) {
    const p = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      p.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - caida * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t]);
    }
    return this.tubo(p, r, m, {pasos: 14, lados: 5});
  }
}
let hojasM;
const hojas = () => {
  if (hojasM) return hojasM;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d'),
    r = azar(5);
  for (let i = 0; i < 46; i++) {
    const a = r() * 6.3,
      d = r() * 92,
      x = 128 + Math.cos(a) * d,
      y = 128 + Math.sin(a) * d,
      k = 0.6 + r() * 0.6;
    g.save();
    g.translate(x, y);
    g.rotate(r() * 6.3);
    g.fillStyle = `rgb(${72 * k},${112 * k},${44 * k})`;
    g.beginPath();
    g.ellipse(0, 0, 24, 9, 0, 0, 7);
    g.fill();
    g.strokeStyle = 'rgba(190,215,130,.35)';
    g.beginPath();
    g.moveTo(-22, 0);
    g.lineTo(22, 0);
    g.stroke();
    g.restore();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return (hojasM = new T.MeshStandardMaterial({map: t, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.75}));
};
