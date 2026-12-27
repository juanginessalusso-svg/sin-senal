// Convierte los personajes y movimientos de Microsoft Rocketbox (MIT) a un formato propio y liviano.
// Uso: node herramientas/personas.mjs <carpeta con av/ y an/> <carpeta de salida>
import fs from 'node:fs'; import path from 'node:path';
import {T, abre} from './fbx.mjs';
const [, , ENT, SAL] = process.argv; fs.mkdirSync(SAL, {recursive: true});
export const ELENCO = {teo12: 'Male_Child_01', teo16: 'Male_Adult_01', teo: 'Male_Adult_20', osvaldo: 'Male_Adult_03', silvia: 'Female_Adult_09', directora: 'Business_Female_02', rita: 'Construction_Female_01', ramiro: 'Male_Adult_14', nora: 'Female_Adult_14', doctora: 'Medical_Female_02', cliente: 'Male_Adult_05'};
const MORF = {a: ['VI_10_aa'], e: ['VI_11_E'], o: ['VI_13_O'], m: ['VI_01_PP'], sonrisa: ['MouthSmileLeft', 'MouthSmileRight'], pestaneo: ['EyeBlinkLeft', 'EyeBlinkRight'], cejas: ['BrowInnerUp'], enojo: ['BrowDownLeft', 'BrowDownRight'], tristeza: ['MouthFrownLeft', 'MouthFrownRight']};
function guarda(f, meta, partes) { // cabecera JSON + bloques alineados a 4
  let o = 0; const b = []; meta.bloques = {}; for (const [k, a] of Object.entries(partes)) { const u = Buffer.from(a.buffer, a.byteOffset, a.byteLength), r = (4 - u.length % 4) % 4; meta.bloques[k] = [a.constructor.name, o, a.length]; b.push(u, Buffer.alloc(r)); o += u.length + r; }
  let j = Buffer.from(JSON.stringify(meta)); j = Buffer.concat([j, Buffer.alloc((4 - j.length % 4) % 4, 32)]); const h = Buffer.alloc(4); h.writeUInt32LE(j.length); fs.writeFileSync(f, Buffer.concat([h, j, ...b])); return fs.statSync(f).size; }
function persona(id, arch) {
  const o = abre(path.join(ENT, 'av', arch + '_facial.fbx')); o.updateMatrixWorld(true); let m; o.traverse((x) => { if (x.isSkinnedMesh) m = x; });
  const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, mats = [].concat(m.material).map((x) => x.name), dic = m.morphTargetDictionary, MP = g.morphAttributes.position;
  const nm = Object.keys(MORF), sets = nm.map((k) => MORF[k].map((s) => { const q = Object.keys(dic).find((d) => d.endsWith(s)); if (!q) throw Error(id + ' sin ' + s); return MP[dic[q]]; }));
  const rel = g.morphTargetsRelative, mapa = new Map(), nv = [], idx = mats.map(() => []);
  for (const gr of g.groups) for (let i = gr.start; i < gr.start + gr.count; i++) { const k = [gr.materialIndex, P.getX(i).toFixed(3), P.getY(i).toFixed(3), P.getZ(i).toFixed(3), N.getX(i).toFixed(1), N.getY(i).toFixed(1), N.getZ(i).toFixed(1), U.getX(i).toFixed(4), U.getY(i).toFixed(4)].join(); let v = mapa.get(k); if (v === undefined) { v = nv.length; nv.push(i); mapa.set(k, v); } idx[gr.materialIndex].push(v); }
  const n = nv.length, pos = new Float32Array(n * 3), nor = new Int8Array(n * 3), uv = new Float32Array(n * 2), si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4);
  nv.forEach((i, v) => { for (let c = 0; c < 3; c++) { pos[v * 3 + c] = P.array[i * 3 + c]; nor[v * 3 + c] = Math.round(N.array[i * 3 + c] * 127); } uv[v * 2] = U.getX(i); uv[v * 2 + 1] = U.getY(i); for (let c = 0; c < 4; c++) { si[v * 4 + c] = SI.array[i * 4 + c]; sw[v * 4 + c] = Math.round(SW.array[i * 4 + c] * 255); } });
  const partes = {pos, nor, uv, si, sw}, grupos = []; const all = []; mats.forEach((mt, q) => { if (!idx[q].length) return; grupos.push([mt, all.length, idx[q].length]); all.push(...idx[q]); }); partes.idx = new Uint16Array(all);
  nm.forEach((k, q) => { const ii = [], dd = []; nv.forEach((i, v) => { let d = [0, 0, 0]; for (const a of sets[q]) for (let c = 0; c < 3; c++) d[c] += a.array[i * 3 + c] - (rel ? 0 : P.array[i * 3 + c]); if (Math.hypot(...d) > .004) { ii.push(v); dd.push(...d.map((x) => Math.round(x * 1000))); } }); partes['mi_' + k] = new Uint16Array(ii); partes['md_' + k] = new Int16Array(dd); });
  const B = m.skeleton.bones, R0 = o.getObjectByName('Bip01'), huesos = B.map((b, i) => ({n: b.name, p: B.indexOf(b.parent), t: b.position.toArray().map((x) => +x.toFixed(4)), q: b.quaternion.toArray().slice(0, 4).map((x) => +x.toFixed(6)), i: m.skeleton.boneInverses[i].toArray().map((x) => +x.toFixed(6))}));
  const box = new T.Box3().setFromBufferAttribute(new T.BufferAttribute(pos, 3)), s = guarda(path.join(SAL, id + '.bin'), {huesos, grupos, morfos: nm, bind: m.bindMatrix.toArray(), mundo: m.matrixWorld.toArray(), raiz: {t: R0.position.toArray(), q: R0.quaternion.toArray().slice(0, 4)}, caja: [box.min.toArray(), box.max.toArray()]}, partes);
  console.log(id, n, 'vert', all.length / 3, 'tri', Math.round(s / 1e3), 'KB', grupos.map((x) => x[0]).join(), 'alto', (box.max.y - box.min.y).toFixed(0), (box.max.z - box.min.z).toFixed(0), 'cadera', R0.position.y.toFixed(1), B.find((b) => !B.includes(b.parent)).name, B.filter((b) => !B.includes(b.parent)).length); return grupos.map((x) => x[0]);
}
const mats = {}; for (const [k, v] of Object.entries(ELENCO)) mats[k] = persona(k, v);
fs.writeFileSync(path.join(SAL, 'materiales.json'), JSON.stringify(mats));
// movimientos: 15 cuadros por segundo, sin cara ni pisadas; el avance de caminar se quita y se guarda como velocidad
const HU = 'Bip01 Pelvis Spine Spine1 Spine2 Neck Head L_Clavicle L_UpperArm L_Forearm L_Hand R_Clavicle R_UpperArm R_Forearm R_Hand L_Thigh L_Calf L_Foot L_Toe0 R_Thigh R_Calf R_Foot R_Toe0'.split(' ').map((x) => x === 'Bip01' ? x : 'Bip01_' + x); for (const s of 'LR') for (const f of ['0', '01', '02', '1', '11', '12', '2', '21', '22', '3', '31', '32', '4', '41', '42']) HU.push(`Bip01_${s}_Finger${f}`);
const FPS = 15, meta = {huesos: HU, fps: FPS, clips: {}}, Q = [], R = []; let cu = 0;
for (const f of fs.readdirSync(path.join(ENT, 'an')).sort()) {
  const n = f.replace('.fbx', ''), o = abre(path.join(ENT, 'an', f)), a = o.animations[0], cic = /walk|run/.test(n), dur = cic ? a.duration : Math.min(a.duration, 9), fr = Math.max(8, Math.round(dur * (cic ? 24 : FPS))), paso = dur / fr, cola = cic ? 0 : Math.min(8, fr >> 2);
  const tr = Object.fromEntries(a.tracks.map((t) => [t.name, t.createInterpolant ? t.createInterpolant() : t])), rp = tr['Bip01.position'], p0 = [...rp.evaluate(0)], p1 = [...rp.evaluate(dur)], b = {}; o.traverse((x) => { b[x.name] = x; });
  const vel = cic ? [(p1[0] - p0[0]) / dur, (p1[2] - p0[2]) / dur] : [0, 0]; const q = new T.Quaternion(), q2 = new T.Quaternion();
  for (let i = 0; i < fr; i++) { const t = i * paso, k = cola && i >= fr - cola ? (i - fr + cola + 1) / (cola + 1) : 0; // el final se funde con el principio: no se nota el salto
    const P = [...rp.evaluate(t)]; P[0] -= p0[0] + vel[0] * t; P[2] -= p0[2] + vel[1] * t; R.push(...P.map((x, c) => Math.round((k ? x + ((c === 1 ? p0[1] : 0) - x) * k : x) * 100)));
    for (const h of HU) { const it = tr[h + '.quaternion']; if (it) { q.fromArray(it.evaluate(t)); if (k) q.slerp(q2.fromArray(it.evaluate(0)), k); } else q.copy(b[h].quaternion); q.normalize(); Q.push(...q.toArray().slice(0, 4).map((x) => Math.round(x * 32767))); } }
  meta.clips[n] = [cu, fr, +(dur).toFixed(3), vel.map((x) => +x.toFixed(1)), +p0[1].toFixed(1)]; cu += fr; console.log(n, fr, dur.toFixed(2), 'vel', vel.map((x) => x.toFixed(0)).join(), 'y', p0[1].toFixed(0), HU.filter((h) => !tr[h + '.quaternion']).length ? 'fijos ' + HU.filter((h) => !tr[h + '.quaternion']) : '');
}
console.log('movimientos', Math.round(guarda(path.join(SAL, 'movimientos.bin'), meta, {q: new Int16Array(Q), r: new Int16Array(R)}) / 1e3), 'KB');
