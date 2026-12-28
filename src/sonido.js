// Sonido hecho en el momento: ambiente, pasos, alarmas y una música muy de fondo. Las voces son archivos.
import {lee, escribe} from './memoria.js';
export class Sonido {
  constructor() {
    this.mudo = lee('ss.mudo') === '1';
    this.vol = {voces: 1, musica: 0.4, ambiente: 0.7};
    try {
      Object.assign(this.vol, JSON.parse(lee('ss.vol')));
    } catch {
      /* los de siempre */
    }
    this.voces = {};
    this.cache = {};
    this.lista = fetch('voces/voces.json')
      .then((r) => (r.ok ? r.json() : {}))
      .then((v) => {
        this.voces = v;
      })
      .catch(() => {});
  }
  abre() {
    if (this.c) {
      this.despierta();
      return;
    }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const c = (this.c = new C());
    this.sal = c.createGain();
    this.sal.gain.value = this.mudo ? 0 : 1;
    this.sal.connect(c.destination);
    this.efe = c.createGain();
    this.efe.gain.value = this.vol.ambiente;
    this.efe.connect(this.sal);
    this.amb = c.createGain();
    this.amb.connect(this.efe);
    this.mus = c.createGain();
    this.mus.gain.value = this.vol.musica;
    this.mus.connect(this.sal);
    const n = c.createBuffer(1, c.sampleRate * 3, c.sampleRate),
      d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.ruido = n;
    this.an = c.createAnalyser();
    this.an.fftSize = 512;
    this.voc = c.createGain();
    this.voc.gain.value = this.vol.voces;
    this.an.connect(this.voc).connect(this.sal);
    this.dat = new Uint8Array(256);
    if (this.pend) this.ambiente(this.pend);
    if (this.pendM) this.musica(this.pendM);
  }
  // el celular duerme el sonido al bloquear la pantalla o al entrar una llamada: hay que despertarlo
  despierta() {
    if (this.c && !this.enPausa && this.c.state !== 'running') return this.c.resume().catch(() => {});
  }
  volumen(k, v) {
    this.vol[k] = v;
    escribe('ss.vol', JSON.stringify(this.vol));
    const g = {voces: this.voc, musica: this.mus, ambiente: this.efe}[k];
    if (g) g.gain.setTargetAtTime(v, this.c.currentTime, 0.05);
  }
  pausa(si) {
    this.enPausa = si;
    if (this.c) (si ? this.c.suspend() : this.c.resume()).catch(() => {});
  }
  calla(m) {
    this.mudo = m;
    escribe('ss.mudo', m ? '1' : '0');
    if (this.c) this.sal.gain.setTargetAtTime(m ? 0 : 1, this.c.currentTime, 0.05);
  }
  banda(tipo, f, q, v, dst = this.amb) {
    const s = this.c.createBufferSource();
    s.buffer = this.ruido;
    s.loop = true;
    const b = this.c.createBiquadFilter();
    b.type = tipo;
    b.frequency.value = f;
    b.Q.value = q;
    const g = this.c.createGain();
    g.gain.value = v;
    s.connect(b).connect(g).connect(dst);
    s.start();
    this.nodos.push(s);
    return g;
  }
  tono(f, v, tipo = 'sine') {
    const o = this.c.createOscillator(),
      g = this.c.createGain();
    o.type = tipo;
    o.frequency.value = f;
    g.gain.value = v;
    o.connect(g).connect(this.amb);
    o.start();
    this.nodos.push(o);
    return g;
  }
  ambiente(t) {
    this.pend = t;
    if (!this.c) return;
    (this.nodos || []).forEach((n) => n.stop());
    clearInterval(this.tic);
    this.nodos = [];
    if (t === 'lluvia') {
      this.banda('highpass', 1400, 0.3, 0.07);
      this.banda('lowpass', 500, 0.3, 0.12);
    } else if (t === 'calle') {
      this.banda('lowpass', 320, 0.3, 0.05);
      this.tic = setInterval(() => {
        if (Math.random() < 0.5) this.pajaro();
      }, 2600);
    } else if (t === 'sala') {
      this.banda('bandpass', 420, 0.6, 0.07);
      this.tono(98, 0.012, 'triangle');
      this.tono(147, 0.006);
    } else if (t === 'hospital') {
      this.banda('lowpass', 260, 0.3, 0.05);
      this.tic = setInterval(() => this.pip(880, 0.05, 0.018), 1150);
    } else if (t === 'noche') {
      this.banda('lowpass', 200, 0.3, 0.05);
      this.tic = setInterval(() => {
        for (let i = 0; i < 4; i++) setTimeout(() => this.pip(4300, 0.03, 0.006), i * 60);
      }, 1500);
    } else this.banda('lowpass', 180, 0.3, 0.035);
  }
  pip(f, d = 0.08, v = 0.05, tipo = 'sine') {
    if (!this.c) return;
    const t = this.c.currentTime,
      o = this.c.createOscillator(),
      g = this.c.createGain();
    o.type = tipo;
    o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.04);
    o.connect(g).connect(this.efe);
    o.start(t);
    o.stop(t + d + 0.06);
  }
  pajaro() {
    const f = 2400 + Math.random() * 1400;
    for (let i = 0; i < 3; i++) setTimeout(() => this.pip(f + i * 220, 0.05, 0.008), i * 90);
  }
  golpe(f, d, v) {
    if (!this.c) return;
    const t = this.c.currentTime,
      s = this.c.createBufferSource(),
      b = this.c.createBiquadFilter(),
      g = this.c.createGain();
    s.buffer = this.ruido;
    b.type = 'lowpass';
    b.frequency.value = f;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(b).connect(g).connect(this.efe);
    s.start(t, Math.random() * 2);
    s.stop(t + d);
  }
  pasoPie(fuera) {
    this.golpe(fuera ? 900 : 420, 0.09, 0.09);
  }
  bien() {
    this.pip(660, 0.09, 0.06);
    setTimeout(() => this.pip(990, 0.14, 0.06), 90);
  }
  mal() {
    this.pip(196, 0.2, 0.07, 'triangle');
  }
  toca() {
    this.pip(1250, 0.025, 0.025);
  }
  trueno() {
    this.golpe(130, 3.2, 0.75);
  }
  // Música: notas sueltas y suaves, con silencios. Se calla en las misiones y cuando alguien habla
  musica(ac) {
    this.pendM = ac;
    clearInterval(this.tm);
    if (!this.c || !ac) return;
    let n = 0;
    this.tm = setInterval(() => {
      if (this.act || document.hidden || !document.getElementById('reto').hidden) return;
      n++;
      if (n % 4 === 0 || Math.random() < 0.25) return;
      this.nota(ac[Math.floor(Math.random() * ac.length)] * (Math.random() < 0.6 ? 2 : 1));
    }, 2300);
  }
  nota(f) {
    const t = this.c.currentTime;
    [1, 2].forEach((k) => {
      const o = this.c.createOscillator(),
        g = this.c.createGain();
      o.frequency.value = f * k;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.05 / k ** 2, t + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4.2 / k);
      o.connect(g).connect(this.mus);
      o.start(t);
      o.stop(t + 4.4);
    });
  }
  clave(q, t) {
    let h = 2166136261;
    for (const c of q + '|' + t) h = Math.imul(h ^ c.codePointAt(0), 16777619);
    return (h >>> 0).toString(36);
  }
  async voz(q, t) {
    const k = this.clave(q, t);
    this.corta();
    if (!this.c || this.mudo || !this.vol.voces) return null;
    await this.lista;
    if (!this.voces[k]) return null;
    this.despierta();
    try {
      this.precarga(q, t);
      const b = await Promise.race([this.cache[k], new Promise((r) => setTimeout(r, 7000))]);
      if (!b) return null;
      const s = this.c.createBufferSource();
      s.buffer = b;
      s.connect(this.an);
      this.act = s;
      const p = new Promise((r) => {
        s.onended = r;
      });
      s.start();
      return {dur: b.duration, fin: p};
    } catch (e) {
      delete this.cache[k];
      console.warn('voz', e);
      return null;
    }
  }
  precarga(q, t) {
    const k = this.clave(q, t);
    if (this.c && !this.mudo && this.voces[k] && !this.cache[k])
      this.cache[k] = fetch('voces/' + k + '.mp3')
        .then((r) => r.arrayBuffer())
        .then((x) => this.c.decodeAudioData(x))
        .catch(() => {
          delete this.cache[k];
          return null;
        });
  }
  /** Baja de a poco todas las voces, mientras se juega: así ninguna llega tarde con una conexión lenta. */
  async baja() {
    if (this.bajando || navigator.connection?.saveData) return;
    this.bajando = true;
    await this.lista;
    for (const k of Object.keys(this.voces))
      if (!this.cache[k] && !this.mudo)
        await fetch('voces/' + k + '.mp3')
          .then((r) => r.arrayBuffer())
          .catch(() => {});
  }
  corta() {
    try {
      this.act?.stop();
    } catch {
      /* ya terminó */
    }
    this.act = null;
  }
  boca() {
    if (!this.act) return 0;
    this.an.getByteTimeDomainData(this.dat);
    let s = 0;
    for (const v of this.dat) s += (v - 128) ** 2;
    return Math.min(1, Math.sqrt(s / 256) / 26);
  }
}
