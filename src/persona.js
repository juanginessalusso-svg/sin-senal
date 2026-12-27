// Personas: malla con esqueleto, movimientos mezclados, boca, parpadeo y mirada.
import * as T from 'three';
const TIPOS = {Float32Array, Int8Array, Uint8Array, Uint16Array, Int16Array},
  cargador = new T.TextureLoader();
async function abre(url) {
  const r = await fetch(url);
  if (!r.ok) throw Error('No se pudo cargar ' + url);
  const b = await r.arrayBuffer(),
    n = new DataView(b).getUint32(0, true),
    m = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))),
    o = {};
  for (const [k, [t, d, l]] of Object.entries(m.bloques)) o[k] = new TIPOS[t](b, 4 + n + d, l);
  return [m, o];
}
let mov;
const movimientos = () => (mov ??= abre('datos/personas/movimientos.bin'));
const tex = (n, color) =>
  new Promise((ok) =>
    cargador.load(
      'datos/personas/' + n + '.webp',
      (t) => {
        t.flipY = true;
        if (color) t.colorSpace = T.SRGBColorSpace;
        t.anisotropy = 4;
        ok(t);
      },
      undefined,
      () => ok(null),
    ),
  );
const modelos = {};
const modelo = (id) =>
  (modelos[id] ??= (async () => {
    const [m, d] = await abre(`datos/personas/${id}.bin`),
      g = new T.BufferGeometry(),
      n = d.pos.length / 3;
    g.setAttribute('position', new T.BufferAttribute(d.pos, 3));
    g.setAttribute('normal', new T.BufferAttribute(d.nor, 3, true));
    g.setAttribute('uv', new T.BufferAttribute(d.uv, 2));
    g.setAttribute('skinIndex', new T.BufferAttribute(d.si, 4));
    g.setAttribute('skinWeight', new T.BufferAttribute(d.sw, 4, true));
    g.setIndex(new T.BufferAttribute(d.idx, 1));
    g.morphTargetsRelative = true;
    g.morphAttributes.position = m.morfos.map((k) => {
      const a = new Float32Array(n * 3),
        i = d['mi_' + k],
        v = d['md_' + k];
      for (let q = 0; q < i.length; q++) for (let c = 0; c < 3; c++) a[i[q] * 3 + c] = v[q * 3 + c] / 1000;
      return new T.BufferAttribute(a, 3);
    });
    const mats = await Promise.all(
      m.grupos.map(async ([k, ini, can], i) => {
        g.addGroup(ini, can, i);
        const [c, nm] = await Promise.all([k.includes('glasses') ? null : tex(k + '_color', 1), k.includes('opacity') ? null : tex(k + '_normal')]),
          cara = k.includes('head');
        const q = new T.MeshStandardMaterial({
          map: c,
          normalMap: nm,
          roughness: cara ? 0.58 : k.includes('helmet') ? 0.3 : 0.82,
          metalness: 0,
          envMapIntensity: cara ? 0.75 : 0.6,
        });
        q.normalScale.set(cara ? 0.8 : 1, cara ? 0.8 : 1);
        if (k.includes('opacity')) {
          q.alphaTest = 0.32;
          q.side = T.DoubleSide;
          q.roughness = 0.7;
        }
        if (k === 'f153_body') q.color.set('#b9bdc2');
        if (k.includes('glasses')) {
          q.color.set('#20242a');
          q.transparent = true;
          q.opacity = 0.35;
          q.roughness = 0.1;
        }
        if (cara)
          q.onBeforeCompile = (s) => {
            s.fragmentShader = s.fragmentShader.replace(
              '#include <lights_fragment_end>',
              '#include <lights_fragment_end>\nreflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.05,.02,.012)*pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.)*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*3.;',
            );
          }; // la piel deja pasar un poco de luz en los bordes
        return q;
      }),
    );
    return {m, g, mats};
  })());
const q1 = new T.Quaternion(),
  q2 = new T.Quaternion(),
  v1 = new T.Vector3(),
  v2 = new T.Vector3(),
  ARR = new T.Vector3(0, 1, 0);
export class Persona extends T.Group {
  static async crea(id, escala = 1) {
    const [{m, g, mats}, [mm, md]] = await Promise.all([modelo(id), movimientos()]),
      p = new Persona();
    p.quien = id;
    p.mujer = /silvia|directora|rita|nora|doctora/.test(id);
    const raiz = new T.Bone();
    raiz.name = 'Bip01';
    raiz.position.fromArray(m.raiz.t);
    raiz.quaternion.fromArray(m.raiz.q);
    p.cadera = m.raiz.t[1];
    const hu = m.huesos.map((h) => {
      const b = new T.Bone();
      b.name = h.n;
      b.position.fromArray(h.t);
      b.quaternion.fromArray(h.q);
      return b;
    });
    m.huesos.forEach((h, i) => (h.p < 0 ? raiz : hu[h.p]).add(hu[i]));
    const c = new T.Group();
    c.scale.setScalar(0.01 * escala);
    p.add(c);
    c.add(raiz);
    const s = new T.SkinnedMesh(g, mats);
    c.add(s);
    p.updateMatrixWorld(true);
    const inv = m.huesos.map((h) => new T.Matrix4().fromArray(h.i));
    s.bindMatrix.fromArray(m.bind);
    s.bindMatrixInverse.copy(s.bindMatrix).invert();
    s.skeleton = new T.Skeleton(hu, inv);
    s.frustumCulled = false;
    s.castShadow = s.receiveShadow = true;
    p.malla = s;
    p.h = Object.fromEntries(hu.map((b) => [b.name, b]));
    p.h.Bip01 = raiz;
    p.cabeza = p.h.Bip01_Head;
    p.alto = (m.caja[1][2] - m.caja[0][2]) * 0.01 * escala;
    p.dic = Object.fromEntries(m.morfos.map((k, i) => [k, i]));
    p.mix = new T.AnimationMixer(p);
    p.mm = mm;
    p.md = md;
    p.clips = {};
    p.pesos = new Map();
    p.gesto = {};
    p.par = 1 + Math.random() * 3;
    p.usa('idle_neutral_01');
    return p;
  }
  clip(n) {
    const k = (this.mujer ? 'f_' : 'm_') + n,
      nom = this.mm.clips[k] ? k : 'm_' + n;
    if (this.clips[nom]) return this.clips[nom];
    const d = this.mm.clips[nom];
    if (!d) throw Error('falta el movimiento ' + n);
    const [ini, fr, dur, vel, y0] = d,
      H = this.mm.huesos,
      L = H.length,
      t = Float32Array.from({length: fr + 1}, (_, i) => (i / fr) * dur),
      tr = [];
    H.forEach((h, j) => {
      if (!this.h[h]) return;
      const v = new Float32Array((fr + 1) * 4);
      for (let i = 0; i <= fr; i++) {
        const o = ((ini + (i % fr)) * L + j) * 4;
        for (let c = 0; c < 4; c++) v[i * 4 + c] = this.md.q[o + c] / 32767;
      }
      tr.push(new T.QuaternionKeyframeTrack(h + '.quaternion', t, v));
    });
    const e = this.cadera / (this.mujer ? 92 : 89.6),
      v = new Float32Array((fr + 1) * 3);
    for (let i = 0; i <= fr; i++) for (let c = 0; c < 3; c++) v[i * 3 + c] = (this.md.r[(ini + (i % fr)) * 3 + c] / 100) * e;
    tr.push(new T.VectorKeyframeTrack('Bip01.position', t, v));
    const a = this.mix.clipAction(new T.AnimationClip(nom, dur, tr));
    a.vel = Math.hypot(...vel) * 0.01 * e;
    return (this.clips[nom] = a);
  }
  usa(n, fundido = 0.35) {
    if (this.actual === n) return;
    const a = this.clip(n);
    if (!this.pesos.has(a)) {
      a.reset().play();
      if (!/walk|run/.test(n)) a.time = Math.random() * 3;
      this.pesos.set(a, this.accion ? 0 : 1);
    }
    this.accion = a;
    this.actual = n;
    this.fundido = fundido;
  }
  // Los pesos siempre suman uno: si no, el cuerpo se va por un instante a la pose de fábrica
  funde(dt) {
    let s = 0;
    const k = dt / Math.max(0.05, this.fundido);
    for (const [a, w] of this.pesos) {
      const v = a === this.accion ? Math.min(1, w + k) : w - k;
      if (v <= 0 && a !== this.accion) {
        a.stop();
        this.pesos.delete(a);
      } else {
        this.pesos.set(a, v);
        s += v;
      }
    }
    for (const [a, w] of this.pesos) a.setEffectiveWeight(s > 0 ? w / s : 1);
  }
  mira(o) {
    this.objetivo = o;
  }
  ojos(v = new T.Vector3()) {
    this.cabeza.getWorldPosition(v);
    v.y += 0.07;
    return v;
  }
  cara(o) {
    this.gesto = o || {};
  }
  paso(dt, boca = 0) {
    this.funde(dt);
    this.mix.update(dt);
    this.updateMatrixWorld(true);
    // la cabeza sigue a quien habla, con límite
    let a = 0,
      b = 0;
    if (this.objetivo && !this.acostado) {
      const o = this.objetivo.isPersona ? this.objetivo.ojos(v1) : v1.copy(this.objetivo);
      this.ojos(v2);
      o.sub(v2);
      const g = Math.atan2(o.x, o.z) - this.rotation.y;
      a = T.MathUtils.clamp(Math.atan2(Math.sin(g), Math.cos(g)), -1, 1);
      if (Math.abs(Math.atan2(Math.sin(g), Math.cos(g))) > 2) a = 0;
      b = T.MathUtils.clamp(-Math.atan2(o.y, Math.hypot(o.x, o.z)), -0.35, 0.5);
    }
    this.ga = T.MathUtils.damp(this.ga || 0, a * 0.75, 5, dt);
    this.gb = T.MathUtils.damp(this.gb || 0, b * 0.6, 5, dt);
    if (Math.abs(this.ga) + Math.abs(this.gb) > 0.003) {
      const c = this.cabeza;
      c.getWorldQuaternion(q1);
      q2.setFromAxisAngle(ARR, this.ga);
      q1.premultiply(q2);
      v1.set(Math.cos(this.rotation.y + this.ga), 0, -Math.sin(this.rotation.y + this.ga));
      q2.setFromAxisAngle(v1, this.gb);
      q1.premultiply(q2);
      c.parent.getWorldQuaternion(q2).invert();
      c.quaternion.copy(q2.multiply(q1));
      c.updateMatrixWorld(true);
    }
    const t = performance.now() / 1000,
      I = this.malla.morphTargetInfluences,
      D = this.dic,
      pon = (k, v, r = 14) => {
        I[D[k]] = T.MathUtils.damp(I[D[k]], v, r, dt);
      };
    this.par -= dt;
    if (this.par < -0.16) this.par = 1.8 + Math.random() * 3.6;
    I[D.pestaneo] = this.par < 0 ? Math.sin((-this.par / 0.16) * Math.PI) : this.gesto.cerrados || 0;
    const s = (f, d) => 0.5 + 0.5 * Math.sin(t * f + d);
    pon('a', boca * (0.35 + 0.5 * s(17, 0)), 22);
    pon('e', boca * 0.5 * s(11, 2), 22);
    pon('o', boca * 0.5 * s(8.3, 4), 22);
    pon('m', boca > 0.05 ? 0.25 * s(13, 1) * (1 - boca) : 0, 22);
    for (const k of ['sonrisa', 'cejas', 'enojo', 'tristeza']) pon(k, (this.gesto[k] || 0) * (k === 'cejas' && boca ? 0.7 + 0.5 * s(2.1, 0) : 1), 4);
  }
}
Persona.prototype.isPersona = true;
