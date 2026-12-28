// El director: caminar, hablar, elegir y mover la cámara sin cortes.
import {tr} from './idioma.js';
import * as T from 'three';
import {Mundo} from './mundo.js';
import {cargado} from './texturas.js';
import {Persona} from './persona.js';
import {Sonido} from './sonido.js';
const quieto = {si: false}; // la pausa detiene todo: tiempo, textos y voces
const espera = (ms) =>
  new Promise((r) => {
    let f = ms;
    const k = setInterval(() => {
      if (!quieto.si && (f -= 25) <= 0) {
        clearInterval(k);
        r();
      }
    }, 25);
  });
const $ = (s) => document.querySelector(s),
  V = () => new T.Vector3(),
  damp = T.MathUtils.damp;
export const NOMBRE = {
  teo12: 'Teo',
  teo16: 'Teo',
  teo: 'Teo',
  osvaldo: 'Osvaldo',
  silvia: 'Silvia, la mamá',
  directora: 'La directora',
  rita: 'Rita, jefa de calle',
  ramiro: 'Ramiro, el dueño',
  nora: 'Nora, administración',
  doctora: 'La doctora Vidal',
  cliente: 'Don Julio, el vecino',
};
export class Juego {
  constructor() {
    this.M = new Mundo($('#mundo'));
    this.son = new Sonido();
    this.gente = {};
    this.pos = V();
    this.vel = 0;
    this.gi = 0;
    this.inc = 0.12;
    this.te = {};
    this.pal = {x: 0, y: 0};
    this.camP = V();
    this.camM = V();
    this.f = {};
    this.reloj = new T.Clock();
    this.rap = 1;
    this.controles();
    this.M.R.setAnimationLoop(() => this.cuadro());
  }
  // ---------- lugares y personas ----------
  async lugar(fn, op = {}, {aspecto, amb = '', musica, reflejo = 0.55} = {}) {
    await this.M.funde(1, this.L ? 550 : 10);
    this.planoA = null;
    this.quitaMarcas();
    this.cam0 = true;
    $('#carga').hidden = false;
    await espera(30);
    for (const p of Object.values(this.gente)) this.M.S.remove(p);
    this.gente = {};
    this.yoP = null;
    if (this.L) {
      this.M.S.remove(this.L.o.g);
      this.L.o.tira();
    }
    this.M.vivos.clear();
    const L = (this.L = fn(op));
    if (op.relleno) L.relleno = op.relleno;
    L.o.cierra();
    await cargado();
    if (this.L !== L) return L; // mientras cargaba se pidió otro lugar (por ejemplo, tocaron Jugar): este ya no va
    this.M.S.add(L.o.g);
    this.M.S.fog = L.niebla ? new T.Fog(...L.niebla) : null;
    this.M.S.background = new T.Color(L.niebla ? L.niebla[0] : '#0b0d10');
    for (const v of L.o.vivos) this.M.vivos.add((dt, t) => v(dt, t, this));
    this.M.aspecto(aspecto);
    this.M.S.traverse((l) => {
      if (l.isLight && l.castShadow && this.M.n > 1) l.shadow.mapSize.set(1024, 1024);
    });
    this.M.refleja(new T.Vector3(...L.medio), reflejo);
    this.son.ambiente(amb);
    if (musica) this.son.musica(musica);
    this.gi = 0;
    this.hechoGrilla = null;
    return L;
  }
  frena(si) {
    quieto.si = si;
    this.te = {};
    this.sueltaPalanca();
    this.son.pausa(si);
  }
  get quieto() {
    return quieto.si;
  }
  async listo() {
    const L = this.L;
    this.cam0 = true;
    this.cuadroCam(1);
    this.M.R.compile(this.M.S, this.M.cam);
    await espera(60);
    if (this.L !== L) return;
    $('#carga').hidden = true;
    if (this.jugando) setTimeout(() => this.son.baja(), 4000);
    await this.M.funde(0, 900);
  }
  async persona(id, x, z, ry = 0, clip, y = 0) {
    const p = (this.gente[id] = await Persona.crea(id, id === 'teo16' ? 0.96 : 1));
    p.position.set(x, y, z);
    p.rotation.y = ry;
    p.meta = ry;
    if (clip) p.usa(clip);
    p.reposo = clip || 'idle_neutral_01';
    this.M.S.add(p);
    p.paso(0.01);
    return p;
  }
  async yo(id, x, z, ry = 0) {
    const p = await this.persona(id, x, z, ry);
    this.yoP = p;
    this.pos = p.position;
    this.gi = ry + Math.PI;
    this.inc = 0.1;
    return p;
  }
  // ---------- controles ----------
  controles() {
    addEventListener('keydown', (e) => {
      if (e.target.closest?.('input,select') || quieto.si) return;
      const k = e.key.toLowerCase();
      if (e.repeat && (k === 'enter' || k === ' ')) {
        e.preventDefault();
        return;
      }
      this.te[k] = 1;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k) && !e.target.closest('button')) e.preventDefault();
      if (!e.repeat && this.cerca && (k === 'e' || (k === 'enter' && !e.target.closest('button')))) {
        this.cerca();
        return;
      }
      if ((k === ' ' || k === 'enter' || k === 'e') && !e.repeat && this.sigue && !e.target.closest('button')) this.sigue();
      if (/^[1-9]$/.test(k) && !$('#eleccion').hidden) document.querySelectorAll('#opciones button')[k - 1]?.click();
    });
    addEventListener('keyup', (e) => {
      this.te[e.key.toLowerCase()] = 0;
    });
    addEventListener('blur', () => {
      this.te = {};
    });
    const m = $('#mundo');
    // clic derecho para mirar: que no salga el menú del navegador ni se seleccione texto
    addEventListener('contextmenu', (e) => {
      if (!e.target.closest?.('a,input,textarea,dialog')) e.preventDefault();
    });
    addEventListener('pointerdown', () => this.son.despierta(), true);
    m.addEventListener('mousedown', (e) => e.preventDefault());
    let d = null;
    m.addEventListener('pointerdown', (e) => {
      d = [e.clientX, e.clientY];
      m.setPointerCapture(e.pointerId);
      if (this.sigue && e.button === 0) this.sigue();
    });
    m.addEventListener('pointermove', (e) => {
      if (!d || !this.libre) return;
      this.gi -= (e.clientX - d[0]) * 0.0055;
      this.inc = T.MathUtils.clamp(this.inc + (e.clientY - d[1]) * 0.004, -0.35, 0.75);
      d = [e.clientX, e.clientY];
      this.quietaCam = 1.5;
    });
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture'])
      m.addEventListener(k, () => {
        d = null;
      });
    const p = $('#palanca'),
      b = p.firstElementChild;
    let id = null;
    const mv = (e) => {
      const r = p.getBoundingClientRect();
      let x = (e.clientX - r.left - r.width / 2) / 42,
        y = (e.clientY - r.top - r.height / 2) / 42;
      const l = Math.hypot(x, y);
      if (l > 1) {
        x /= l;
        y /= l;
      }
      this.pal = {x, y};
      b.style.transform = `translate(${x * 38}px,${y * 38}px)`;
    };
    p.addEventListener('pointerdown', (e) => {
      id = e.pointerId;
      p.setPointerCapture(id);
      mv(e);
    });
    p.addEventListener('pointermove', (e) => {
      if (e.pointerId === id) mv(e);
    });
    this.sueltaPalanca = () => {
      id = null;
      this.pal = {x: 0, y: 0};
      b.style.transform = '';
    };
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) p.addEventListener(k, this.sueltaPalanca);
  }
  // ---------- caminar ----------
  choca(p, r = 0.24) {
    for (const [a, b, c, d] of this.L.o.choques) {
      const x = Math.max(a, Math.min(c, p.x)),
        z = Math.max(b, Math.min(d, p.z)),
        dx = p.x - x,
        dz = p.z - z,
        l = Math.hypot(dx, dz);
      if (l < r) {
        if (l > 1e-5) {
          p.x = x + (dx / l) * r;
          p.z = z + (dz / l) * r;
        } else {
          const q = [p.x - a, c - p.x, p.z - b, d - p.z],
            i = q.indexOf(Math.min(...q));
          if (i < 2) p.x = i ? c + r : a - r;
          else p.z = i > 2 ? d + r : b - r;
        }
      }
    }
    for (const g of Object.values(this.gente))
      if (g !== this.yoP && g.visible) {
        const dx = p.x - g.position.x,
          dz = p.z - g.position.z,
          l = Math.hypot(dx, dz);
        if (l < 0.5 && l > 1e-4) {
          p.x = g.position.x + (dx / l) * 0.5;
          p.z = g.position.z + (dz / l) * 0.5;
        }
      }
    const m = this.L.o.lim;
    if (m) {
      p.x = Math.max(m[0], Math.min(m[2], p.x));
      p.z = Math.max(m[1], Math.min(m[3], p.z));
    }
  }
  // Camino que esquiva los muebles: búsqueda sobre una grilla
  camino(hx, hz, quien = this.yoP) {
    const m = this.L.o.lim,
      s = 0.2,
      W = Math.ceil((m[2] - m[0]) / s) + 1,
      H = Math.ceil((m[3] - m[1]) / s) + 1,
      oc = new Uint8Array(W * H);
    const pr = V();
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const x = m[0] + i * s,
          z = m[1] + j * s;
        for (const [a, b, c, d] of this.L.o.choques)
          if (x > a - 0.26 && x < c + 0.26 && z > b - 0.26 && z < d + 0.26) {
            oc[j * W + i] = 1;
            break;
          }
        for (const g of Object.values(this.gente)) if (g !== quien && g.visible && Math.hypot(x - g.position.x, z - g.position.z) < 0.54) oc[j * W + i] = 1;
      }
    const cel = (x, z) => {
      let bi = -1,
        bd = 1e9;
      const i0 = Math.round((x - m[0]) / s),
        j0 = Math.round((z - m[1]) / s);
      for (let r = 0; r < 14 && bi < 0; r++)
        for (let j = Math.max(0, j0 - r); j <= Math.min(H - 1, j0 + r); j++)
          for (let i = Math.max(0, i0 - r); i <= Math.min(W - 1, i0 + r); i++) {
            const k = j * W + i,
              d = (i - i0) ** 2 + (j - j0) ** 2;
            if (!oc[k] && d < bd) {
              bd = d;
              bi = k;
            }
          }
      return bi;
    };
    const A = cel(quien.position.x, quien.position.z),
      B = cel(hx, hz);
    if (A < 0 || B < 0) return [[hx, hz]];
    const de = new Int32Array(W * H).fill(-1),
      co = new Float32Array(W * H).fill(1e9),
      cu = [[0, B]];
    co[B] = 0;
    const pasos = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [1, 1, 1.41],
      [1, -1, 1.41],
      [-1, 1, 1.41],
      [-1, -1, 1.41],
    ];
    const cubos = [[B]];
    for (let q = 0; q < cubos.length; q++)
      for (const k of cubos[q] || []) {
        if (k === A) {
          q = 1e9;
          break;
        }
        if (Math.round(co[k] * 5) < q) continue;
        const i = k % W,
          j = (k / W) | 0;
        for (const [a, b, c] of pasos) {
          const x = i + a,
            y = j + b;
          if (x < 0 || y < 0 || x >= W || y >= H) continue;
          const n = y * W + x;
          if (oc[n] || (a && b && (oc[j * W + x] || oc[y * W + i]))) continue;
          const v = co[k] + c;
          if (v < co[n] - 1e-4) {
            co[n] = v;
            de[n] = k;
            const p = Math.round(v * 5);
            (cubos[p] ??= []).push(n);
          }
        }
      }
    const r = [];
    let k = A,
      n = 0;
    while (k >= 0 && k !== B && n++ < 4000) {
      k = de[k];
      if (k >= 0) r.push([m[0] + (k % W) * s, m[1] + ((k / W) | 0) * s]);
    }
    return r.length ? r : [[hx, hz]];
  }
  anda(dt) {
    const p = this.yoP;
    if (!p) return;
    let x = 0,
      z = 0,
      corre = this.te.shift;
    if (this.libre) {
      x = (this.te.d || this.te.arrowright ? 1 : 0) - (this.te.a || this.te.arrowleft ? 1 : 0) + this.pal.x;
      z = (this.te.s || this.te.arrowdown ? 1 : 0) - (this.te.w || this.te.arrowup ? 1 : 0) + this.pal.y;
    }
    const l = Math.hypot(x, z);
    let ang = null,
      k = 0;
    if (this.L.afuera && Math.hypot(this.pal.x, this.pal.y) > 0.93) corre = 1;
    if (l > 0.15) {
      this.ruta = null;
      this.destino = null;
      ang = Math.atan2(x, z) + this.gi;
      k = Math.min(1, l);
    } else if (this.ruta) {
      if (this.destino?.gente && Math.hypot(this.destino.x - p.position.x, this.destino.z - p.position.z) < 1.2) this.ruta = [];
      const le = (q) => Math.hypot(q[0] - p.position.x, q[1] - p.position.z);
      while (this.ruta.length > 1 && le(this.ruta[1]) <= le(this.ruta[0]) + 0.05) this.ruta.shift();
      while (this.ruta.length && le(this.ruta[0]) < 0.28) this.ruta.shift();
      if (this.ruta.length) {
        const q = this.ruta[Math.min(2, this.ruta.length - 1)];
        ang = Math.atan2(q[0] - p.position.x, q[1] - p.position.z);
        k = 1;
        corre = this.ruta.length > 22;
        this.trab = (this.trab || 0) + dt;
        if (this.trab > 0.8) {
          if (this.ult && this.ult.distanceTo(p.position) < 0.12) this.ruta.shift();
          this.ult = p.position.clone();
          this.trab = 0;
        }
      } else {
        const f = this.alLlegar;
        this.ruta = null;
        this.alLlegar = null;
        f?.();
      }
    }
    const e = p.quien === 'teo12' ? 0.85 : 1,
      mx = (corre ? 3.3 : this.L.afuera ? 1.75 : 1.5) * e * k,
      antes = p.rotation.y;
    // arranca y frena de a poco, como un cuerpo con peso
    this.vel = damp(this.vel, ang === null ? 0 : mx, !this.libre ? 16 : ang === null ? 11 : 6, dt);
    if (ang !== null) {
      const d = Math.atan2(Math.sin(ang - p.rotation.y), Math.cos(ang - p.rotation.y));
      p.rotation.y += Math.sign(d) * Math.min(Math.abs(d), Math.max(Math.abs(d) * 11, 1.2) * dt);
      this.vel *= 1 - Math.min(1, dt * 9) * Math.min(1, Math.max(0, Math.abs(d) - 0.35) / 1.4);
      p.meta = p.rotation.y;
      if (this.quietaCam > 0) this.quietaCam -= dt;
      else {
        const c = Math.atan2(Math.sin(p.rotation.y + Math.PI - this.gi), Math.cos(p.rotation.y + Math.PI - this.gi));
        // la cámara acompaña solo cuando se va para adelante: de costado o hacia atrás se queda quieta, si no Teo camina en círculos
        const ade = this.ruta ? 1 : Math.max(0, -z / Math.max(l, 0.01));
        this.gi += c * Math.min(1, dt * (this.ruta ? 1.3 : 0.9) * ade * ade);
      }
    }
    if (this.vel > 0.12) {
      if (this.libre) {
        const n = this.vel > (p.actual === 'run_neutral' ? 2 : 2.4) ? 'run_neutral' : 'walk_neutral_01';
        p.usa(n, 0.22);
        p.accion.setEffectiveTimeScale(this.vel / Math.max(0.5, p.accion.vel));
      }
      const x0 = p.position.x,
        z0 = p.position.z;
      p.position.x += Math.sin(p.rotation.y) * this.vel * dt;
      p.position.z += Math.cos(p.rotation.y) * this.vel * dt;
      this.choca(p.position);
      // contra una pared no sigue moviendo las piernas en el lugar
      if (dt > 0) {
        const real = Math.hypot(p.position.x - x0, p.position.z - z0) / dt;
        this.freno = damp(this.freno ?? 1, Math.min(1, real / this.vel), 14, dt);
        if (this.freno < 0.75) this.vel *= Math.max(0.08, this.freno);
      }
      this.pie = (this.pie || 0) + this.vel * dt;
      if (this.pie > (this.vel > 2.2 ? 1.1 : 0.66)) {
        this.pie = 0;
        this.son.pasoPie(this.L.afuera);
      }
    } else if (/walk|run/.test(p.actual)) p.usa(p.reposo, 0.28);
    // el cuerpo se inclina un poco al doblar y al correr
    const giro = dt > 0 ? Math.atan2(Math.sin(p.rotation.y - antes), Math.cos(p.rotation.y - antes)) / dt : 0;
    p.rotation.order = 'YXZ';
    p.rotation.z = damp(p.rotation.z, T.MathUtils.clamp(-giro * this.vel * 0.012, -0.09, 0.09), 7, dt);
    p.rotation.x = damp(p.rotation.x, this.vel > 2.2 ? 0.05 : 0, 6, dt);
    this.vida(dt);
  }
  // Lo que hace que la gente parezca viva cuando nadie habla: mira lo que tiene cerca y cambia de postura
  vida(dt) {
    if (!this.libre) return;
    const yo = this.yoP;
    let ob = null,
      m = 2.6;
    for (const o of this.objs || []) {
      const d = Math.hypot(o.x - yo.position.x, o.z - yo.position.z);
      if (d < m && !o.gente) {
        m = d;
        ob = o;
      }
    }
    yo.mira(ob ? (this.mirado ??= V()).set(ob.x, ob.y - 0.2, ob.z) : null);
    for (const p of Object.values(this.gente)) {
      if (p !== yo && !p.acostado && !p.viaje) p.mira(Math.hypot(p.position.x - yo.position.x, p.position.z - yo.position.z) < 3.2 ? yo : null);
      if (p.fijo || p.viaje || !/^idle_/.test(p.actual)) continue;
      p.cambio = (p.cambio ?? 5 + Math.random() * 6) - dt;
      if (p.cambio < 0) {
        p.cambio = 7 + Math.random() * 7;
        p.usa(p.actual === 'idle_neutral_01' ? 'idle_neutral_03' : 'idle_neutral_01', 1.1);
      }
    }
  }
  // Otra persona camina hasta un punto, esquivando los muebles
  camina(id, x, z, {ry, corre = false} = {}) {
    const p = this.gente[id];
    if (this.prueba) {
      p.position.set(x, 0, z);
      if (ry !== undefined) p.rotation.y = p.meta = ry;
      return Promise.resolve();
    }
    return new Promise((ok) => {
      p.viaje = {
        ruta: this.camino(x, z, p),
        v: corre ? 2.9 : 1.35,
        t: 0,
        ok: () => {
          p.viaje = null;
          p.usa(p.reposo, 0.3);
          if (ry !== undefined) p.meta = ry;
          ok();
        },
      };
    });
  }
  lleva(p, dt) {
    const w = p.viaje,
      d = (q) => Math.hypot(q[0] - p.position.x, q[1] - p.position.z);
    w.t += dt;
    while (w.ruta.length > 1 && d(w.ruta[1]) <= d(w.ruta[0]) + 0.05) w.ruta.shift();
    while (w.ruta.length && d(w.ruta[0]) < 0.2) w.ruta.shift();
    const yo = this.yoP,
      cerca = yo && Math.hypot(yo.position.x - p.position.x, yo.position.z - p.position.z) < 1.25 && w.ruta.length < 9;
    if (!w.ruta.length || w.t > 14 || cerca) {
      w.ok();
      return;
    }
    const q = w.ruta[Math.min(2, w.ruta.length - 1)],
      a = Math.atan2(q[0] - p.position.x, q[1] - p.position.z),
      g = Math.atan2(Math.sin(a - p.rotation.y), Math.cos(a - p.rotation.y));
    p.rotation.y += g * Math.min(1, dt * 8);
    p.meta = p.rotation.y;
    const v = w.v * (1 - 0.7 * Math.min(1, Math.abs(g) / 1.6));
    p.usa(w.v > 2 ? 'run_neutral' : 'walk_neutral_01', 0.25);
    p.accion.setEffectiveTimeScale(v / Math.max(0.5, p.accion.vel));
    p.position.x += Math.sin(p.rotation.y) * v * dt;
    p.position.z += Math.cos(p.rotation.y) * v * dt;
  }
  /** Teo hace algo con el cuerpo: agacharse, trabajar en la mesa, hablar por teléfono. */
  async hace(clip, ms = 1600, id) {
    const p = id ? this.gente[id] : this.yoP;
    if (!p) return;
    p.usa(clip, 0.35);
    await this.espera(ms);
    if (p.actual === clip) p.usa(p.reposo, 0.4);
  }
  // ---------- cámara ----------
  despeja(a, b, menos = this.yoP) {
    // acerca la cámara si hay una pared en el medio
    const d = b.clone().sub(a),
      L = d.length();
    let t = 1;
    const m = this.L.o.lim;
    for (const [e, i, j] of [
      ['x', 0, 2],
      ['z', 1, 3],
    ])
      if (!this.L.afuera) {
        const lo = m[i],
          hi = m[j];
        if (b[e] < lo && d[e] < 0) t = Math.min(t, (lo - a[e]) / d[e]);
        if (b[e] > hi && d[e] > 0) t = Math.min(t, (hi - a[e]) / d[e]);
      }
    if (b.y > m[4]) t = Math.min(t, (m[4] - a.y) / d.y);
    if (b.y < 0.25 && d.y < 0) t = Math.min(t, (0.25 - a.y) / d.y);
    for (const [x0, z0, x1, z1, alto] of this.L.o.tapan) {
      let q0 = 0,
        q1 = 1;
      for (const [o, v, lo, hi] of [
        [a.x, d.x, x0 - 0.12, x1 + 0.12],
        [a.z, d.z, z0 - 0.12, z1 + 0.12],
      ]) {
        if (Math.abs(v) < 1e-6) {
          if (o < lo || o > hi) {
            q0 = 2;
          }
        } else {
          const u = (lo - o) / v,
            w = (hi - o) / v;
          q0 = Math.max(q0, Math.min(u, w));
          q1 = Math.min(q1, Math.max(u, w));
        }
      }
      if (q0 < q1 && q0 > 0.02 && Math.min(a.y + d.y * q0, a.y + d.y * q1) < alto) t = Math.min(t, q0);
    }
    for (const g of Object.values(this.gente))
      if (g !== menos && g.visible && !g.acostado) {
        const ox = a.x - g.position.x,
          oz = a.z - g.position.z,
          A = d.x * d.x + d.z * d.z,
          B = ox * d.x + oz * d.z,
          c = ox * ox + oz * oz - 0.1,
          D = B * B - A * c;
        if (c > 0 && D > 0 && A > 1e-6) {
          const u = (-B - Math.sqrt(D)) / A;
          if (u > 0 && u < t && a.y + d.y * u < g.position.y + g.alto + 0.1) t = u;
        }
      }
    t = Math.max(0.12, t - 0.06 / Math.max(L, 0.1));
    return [a.clone().addScaledVector(d, Math.min(1, t)), t];
  }
  plano(quien, otro, cerca = 1.35) {
    // sobre el hombro, del lado con más aire
    const ojos = (q) => (q.acostado ? q.ojos(V()) : q.position.clone().setY(q.position.y + q.alto * 0.94)); // parado, aunque venga de estar agachado
    const a = ojos(quien);
    a.y -= 0.1;
    const b = otro ? ojos(otro) : a.clone().add(new T.Vector3(Math.sin(quien.rotation.y), 0, Math.cos(quien.rotation.y)).multiplyScalar(1.4));
    const d = b.clone().sub(a).setY(0);
    if (d.length() < 0.1) d.set(Math.sin(quien.rotation.y), 0, Math.cos(quien.rotation.y));
    d.normalize();
    const lado = new T.Vector3(d.z, 0, -d.x);
    let mejor = null;
    for (const s of [this.ladoC || 1, -(this.ladoC || 1)]) {
      const p = a
        .clone()
        .addScaledVector(d, cerca * 0.86)
        .addScaledVector(lado, s * cerca * 0.56);
      p.y += 0.04;
      const [c, t] = this.despeja(a, p, quien);
      const n = t + (s === (this.ladoC || 1) ? 0.15 : 0);
      if (!mejor || n > mejor.n) mejor = {n, c, s};
    }
    this.ladoC = mejor.s;
    const der = V()
      .crossVectors(new T.Vector3(0, 1, 0), mejor.c.clone().sub(a))
      .normalize();
    this.planoA = {p: mejor.c, m: a.clone().addScaledVector(der, 0.0)};
  }
  mira(p, m, vel = 2.2) {
    this.planoA = {p: new T.Vector3(...p), m: new T.Vector3(...m), vel};
  }
  suelta() {
    this.planoA = null;
  }
  cuadroCam(dt) {
    const C = this.M.cam;
    let P,
      m,
      v = 3.4;
    if (this.planoA) {
      ({p: P, m} = this.planoA);
      v = this.planoA.vel || 3;
    } else if (this.yoP) {
      if (!this.libre) this.gi += dt * 0.07;
      const p = this.yoP,
        a = p.position.clone(),
        afu = this.L.afuera,
        dist = (afu ? 3.3 : 2.35) * (innerWidth < innerHeight ? 1.25 : 1);
      a.y += p.alto * 0.88;
      const der = new T.Vector3(Math.cos(this.gi), 0, -Math.sin(this.gi));
      a.addScaledVector(der, 0.28);
      const b = a
        .clone()
        .add(new T.Vector3(Math.sin(this.gi) * Math.cos(this.inc), Math.sin(this.inc), Math.cos(this.gi) * Math.cos(this.inc)).multiplyScalar(dist));
      const [c, t] = this.despeja(a, b);
      P = c;
      this.sube = damp(this.sube || 0, t < 0.45 ? (0.45 - t) * 0.9 : 0, 6, dt);
      P.y += this.sube;
      m = a.clone();
      m.y -= 0.06;
      v = 9;
    } else {
      P = new T.Vector3(...this.L.medio).add(new T.Vector3(2, 0.4, 2));
      m = new T.Vector3(...this.L.medio);
    }
    if (this.cam0) {
      this.camP.copy(P);
      this.camM.copy(m);
      this.cam0 = false;
    }
    const ve = (this.velC = damp(this.velC ?? v, v, 2.5, dt));
    for (const e of ['x', 'y', 'z']) {
      this.camP[e] = damp(this.camP[e], P[e], ve, dt);
      this.camM[e] = damp(this.camM[e], m[e], ve * 1.15, dt);
    }
    // al pasar de una persona a otra, la cámara rodea lo que mira: si lo cruza, termina mostrando el piso
    const lejos = 0.9 * Math.min(0.9, Math.hypot(P.x - m.x, P.z - m.z)),
      rx = this.camP.x - this.camM.x,
      rz = this.camP.z - this.camM.z,
      rl = Math.hypot(rx, rz);
    if (rl > 1e-4 && rl < lejos) {
      this.camP.x = this.camM.x + (rx / rl) * lejos;
      this.camP.z = this.camM.z + (rz / rl) * lejos;
    }
    this.M.relleno.intensity = damp(this.M.relleno.intensity, this.planoA && this.habla !== undefined ? (this.L.relleno ?? 2.6) : 0, 3, dt);
    const t = this.M.tiempo,
      r = this.planoA ? 0.006 : 0.003;
    C.position.copy(this.camP);
    C.position.x += Math.sin(t * 0.7) * r;
    C.position.y += Math.sin(t * 0.9 + 1) * r;
    C.lookAt(this.camM);
    for (const g of Object.values(this.gente)) {
      const alto = C.position.y - g.position.y;
      g.malla.visible = g.acostado || alto > g.alto + 0.3 || Math.hypot(C.position.x - g.position.x, C.position.z - g.position.z) > 0.42;
    }
  }
  cuadro() {
    const real = this.reloj.getDelta(),
      dt = quieto.si ? 0 : Math.min(0.05, real);
    if (this.L) {
      this.anda(dt);
      const cn = this.con,
        yo = this.yoP;
      if (cn && yo && !cn.fijo && !this.libre) {
        const dx = yo.position.x - cn.position.x,
          dz = yo.position.z - cn.position.z,
          l = Math.hypot(dx, dz) || 0.01;
        if (l < 1.12) {
          const s = Math.min(1.12 - l, dt * 1.6);
          yo.position.x += (dx / l) * s;
          yo.position.z += (dz / l) * s;
          this.choca(yo.position);
        }
      }
      const b = this.son.boca();
      for (const p of Object.values(this.gente)) {
        if (p.viaje) this.lleva(p, dt);
        if (p !== this.yoP || !this.libre) {
          const d = Math.atan2(Math.sin(p.meta - p.rotation.y), Math.cos(p.meta - p.rotation.y));
          p.rotation.y += d * Math.min(1, dt * 5);
        }
        p.paso(dt, p === this.habla ? (this.son.act ? b : this.finge ? 0.55 : 0) : 0);
      }
      this.cuadroCam(dt);
      this.marca();
    }
    this.M.cuadro(dt, real);
  }
  // ---------- objetivo: ir a un lugar y hacer algo ----------
  quitaMarcas() {
    for (const o of this.objs || []) o.el.remove();
    this.objs = [];
    this.destino = null;
    this.cerca = null;
  }
  marca() {
    this.cerca = null;
    let dc = 1e9;
    const puestas = [];
    // se lee entero el cartel más cercano al centro; los otros quedan en un punto
    let foco = null,
      cen = 9;
    if (this.libre)
      for (const o of this.objs || []) {
        const v = V().set(o.x, o.y, o.z).project(this.M.cam),
          c = v.z > 1 ? 5 : Math.hypot(v.x, v.y * 0.5) - (o === this.foco ? 0.12 : 0);
        if (c < cen) {
          cen = c;
          foco = o;
        }
      }
    this.foco = foco;
    for (const o of this.objs || []) {
      const m = o.el;
      m.hidden = !this.libre;
      if (!this.libre) continue;
      const v = V().set(o.x, o.y, o.z),
        d = Math.hypot(this.pos.x - o.x, this.pos.z - o.z),
        cer = d < o.r;
      v.project(this.M.cam);
      const atr = v.z > 1;
      let x = T.MathUtils.clamp(atr ? -v.x : v.x, -0.8, 0.8),
        y = T.MathUtils.clamp(atr ? -1 : v.y, -0.35, 0.62);
      x = ((x + 1) / 2) * innerWidth;
      y = ((1 - y) / 2) * innerHeight;
      const w = m.offsetWidth / 2;
      x = Math.max(w + 8, Math.min(innerWidth - w - 8, x));
      for (const q of puestas) if (Math.abs(q[0] - x) < q[2] + w && Math.abs(q[1] - y) < 50) y = q[1] - 52;
      puestas.push([x, y, w]);
      m.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px)`;
      if (cer && d < dc) {
        dc = d;
        this.cerca = o.ya;
        o.el.style.zIndex = 2;
      } else o.el.style.zIndex = '';
      m.classList.toggle('cerca', cer);
      m.classList.toggle('punto', !cer && o !== foco && o !== this.destino);
      m.setAttribute('aria-label', o.texto);
      const t = cer ? o.texto : `${o.texto} · ${d.toFixed(0)} m`;
      if (m.dataset.t !== t) {
        m.dataset.t = t;
        m.querySelector('span').textContent = t;
      }
    }
  }
  /** Deja caminar hasta un punto; resuelve cuando la persona lo toca o aprieta E. */
  ve(punto, texto, meta, op = {}) {
    return this.busca(meta || texto, [{p: punto, t: texto, ...op}]);
  }
  /** Varios puntos para revisar, en cualquier orden. Cada uno: {p, t, hace, ms, fn}. `hacen` es cuántos alcanzan. */
  busca(meta, lista, hacen = lista.length) {
    this.quitaMarcas();
    let n = 0;
    const sigue = () => {
      this.meta(lista.length > 1 ? `${meta} · ${n} de ${hacen}` : meta);
      this.libre = true;
      this.suelta();
      document.body.classList.add('libre');
      $('#cine').classList.remove('si');
    };
    sigue();
    return new Promise((ok) => {
      for (const it of lista) {
        const g = this.gente[it.p],
          q = Array.isArray(it.p) ? it.p : this.L.puntos[it.p] || [g.position.x, g.position.z],
          el = document.createElement('button');
        el.className = 'marca';
        el.innerHTML = '<i></i><kbd>E</kbd><span></span>';
        el.hidden = true;
        $('#marcas').append(el);
        const o = {x: q[0], y: it.y ?? 1.25, z: q[1], texto: it.t, r: it.r ?? (g ? 1.35 : 1.15), gente: !!g && !g.acostado, el};
        o.ya = async () => {
          if (!this.objs.includes(o) || !this.libre) return;
          this.objs.splice(this.objs.indexOf(o), 1);
          el.remove();
          this.libre = false;
          this.sueltaPalanca();
          this.ruta = null;
          this.alLlegar = null;
          this.destino = null;
          document.body.classList.remove('libre');
          this.son.toca();
          n++;
          if (it.hace) {
            if (!g) this.yoP.meta = Math.atan2(o.x - this.pos.x, o.z - this.pos.z);
            await this.hace(it.hace, it.ms);
          }
          if (it.fn) {
            await it.fn();
            this.finCharla();
          }
          if (n >= hacen) {
            this.quitaMarcas();
            ok();
          } else sigue();
        };
        el.onclick = () => {
          el.blur();
          if (Math.hypot(this.pos.x - o.x, this.pos.z - o.z) < o.r) o.ya();
          else {
            this.destino = o;
            this.ruta = this.camino(o.x, o.z);
            this.alLlegar = o.ya;
          }
        };
        this.objs.push(o);
      }
    });
  }
  meta(t) {
    const e = $('#meta');
    e.hidden = !t;
    e.textContent = t || '';
  }
  // ---------- hablar ----------
  encara(a, b) {
    if (a.fijo) return;
    a.meta = Math.atan2(b.position.x - a.position.x, b.position.z - a.position.z);
  }
  async di(q, t, {gesto = 'neutral', cara, a, plano = true, cam} = {}) {
    if (this.saltando) return;
    const p = this.gente[q],
      otro = a ? this.gente[a] : p === this.yoP ? this.con : this.yoP;
    document.body.classList.remove('libre');
    this.libre = false;
    $('#cine').classList.add('si');
    if (p) {
      if (p !== this.yoP) this.con = p;
      if (otro && otro !== p) {
        this.encara(p, otro);
        this.encara(otro, p);
        p.mira(otro);
        otro.mira(p);
        if (!otro.fijo) otro.usa('gestic_listen_neutral_01', 0.5);
      }
      p.cara(
        cara ||
          {
            neutral: {cejas: 0.25},
            nervous: {cejas: 0.5, tristeza: 0.15},
            sad: {cejas: 0.45, tristeza: 0.28},
            angry: {enojo: 0.75, tristeza: 0.15},
            relaxed: {sonrisa: 0.4},
          }[gesto],
      );
      if (!p.fijo) {
        try {
          p.usa(`gestic_talk_${gesto}_01`, 0.45);
        } catch {
          p.usa('gestic_talk_neutral_01');
        }
      }
      this.habla = p;
      if (cam) {
        this.mira(...cam);
        this.planoA.vel = 3;
      } else if (plano) this.plano(p, otro !== p ? otro : null);
    }
    const D = $('#dialogo'),
      x = D.querySelector('p');
    D.hidden = false;
    D.classList.toggle('piensa', !p);
    D.querySelector('b').textContent = p ? tr(NOMBRE[q]) : '';
    x.textContent = '';
    const v = p ? await this.son.voz(q, t) : null;
    this.finge = !v;
    const n = [...tr(t)],
      ve = v ? Math.max(12, ((v.dur * 1000) / n.length) * 0.82) : 24;
    let i = 0,
      sal = false;
    await new Promise((ok) => {
      const fin = () => {
        clearInterval(k);
        this.sigue = null;
        ok();
      };
      const k = setInterval(
        () => {
          if (quieto.si) return;
          i += this.rap;
          x.textContent = n.slice(0, i).join('');
          if (i >= n.length) {
            clearInterval(k);
            this.finge = false;
            const resto = v ? Promise.race([v.fin, espera(v.dur * 1000 + 2500)]).then(() => espera(420)) : espera(this.prueba ? 1 : 1100 + n.length * 38);
            resto.then(() => {
              if (!sal) {
                sal = true;
                fin();
              }
            });
          }
        },
        this.prueba ? 1 : ve,
      );
      this.sigue = () => {
        if (i < n.length && !v) {
          i = n.length;
          return;
        }
        sal = true;
        fin();
      };
    });
    this.son.corta();
    this.habla = null;
    this.finge = false;
    if (p && !p.fijo) p.usa('gestic_listen_neutral_01', 0.5);
  }
  piensa(t) {
    return this.di('', t);
  }
  async charla(l) {
    l.forEach(([q, t]) => this.son.precarga(q, t));
    for (const [q, t, g, o] of l) await this.di(q, t, {gesto: g, ...o});
  }
  finCharla() {
    $('#dialogo').hidden = true;
    $('#cine').classList.remove('si');
    for (const p of Object.values(this.gente)) {
      p.mira(null);
      p.cara(null);
      if (!p.fijo) p.usa(p.reposo, 0.5);
    }
    this.con = null;
  }
  elige(tit, ops) {
    document.body.classList.remove('libre');
    this.libre = false;
    $('#dialogo').hidden = true;
    $('#cine').classList.add('si');
    const D = $('#eleccion'),
      O = $('#opciones');
    D.hidden = false;
    D.querySelector('h2').textContent = tit;
    O.replaceChildren();
    const desde = performance.now() + (this.prueba ? 0 : 450);
    return new Promise((ok) =>
      ops.forEach(([t, v, sub], i) => {
        const b = document.createElement('button');
        b.innerHTML = `<kbd>${i + 1}</kbd><span><b></b><small></small></span>`;
        b.querySelector('b').textContent = t;
        b.querySelector('small').textContent = sub || '';
        b.onclick = () => {
          if (performance.now() < desde) return;
          this.son.toca();
          D.hidden = true;
          ok(v);
        };
        O.append(b);
        if (!i)
          setTimeout(() => {
            if (b.isConnected && !D.hidden) b.focus({preventScroll: true});
          }, 450);
      }),
    );
  }
  aviso(t) {
    const e = $('#aviso');
    e.textContent = t;
    e.classList.add('si');
    clearTimeout(this.av);
    this.av = setTimeout(() => e.classList.remove('si'), 4200);
  }
  async titulo(n, t, s) {
    this.meta('');
    $('#dialogo').hidden = true;
    const e = $('#titulo');
    e.querySelector('small').textContent = n;
    e.querySelector('h1').textContent = t;
    e.querySelector('p').textContent = s;
    e.classList.add('si');
    await espera(this.prueba ? 30 : 3400);
    e.classList.remove('si');
    await espera(this.prueba ? 10 : 700);
  }
  espera(ms) {
    return espera(this.prueba ? 5 : ms);
  }
  trueno() {
    this.son.trueno();
  }
}
