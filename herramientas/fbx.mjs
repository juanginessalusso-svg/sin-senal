// Abre un FBX en Node, sin navegador.
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
import fs from 'node:fs'; import path from 'node:path';
globalThis.document ??= {createElementNS: () => ({addEventListener() {}, removeEventListener() {}, set src(_) {}})};
globalThis.window ??= globalThis; globalThis.self ??= globalThis;
const base = process.env.LIBS || path.join(process.cwd(), 'node_modules');
export const T = await import(pathToFileURL(path.join(base, 'three/build/three.module.js')));
const {FBXLoader} = await import(pathToFileURL(path.join(base, 'three/examples/jsm/loaders/FBXLoader.js')));
export const abre = (f) => { const b = fs.readFileSync(f); return new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), ''); };
