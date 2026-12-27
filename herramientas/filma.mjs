// Filma el juego cuadro por cuadro, con el reloj frenado: el video sale parejo aunque la compu sea lenta.
//   python -m http.server 8123 -d docs        (en otra ventana)
//   node herramientas/filma.mjs guion.mjs carpeta [escena …]
// Cada escena del guion: {url, prepara, salta, cuadros, cada}. Usa Edge o Chrome sin ventana.
import {spawn} from 'node:child_process';
import {mkdirSync, writeFileSync, existsSync, rmSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const [guion, salida, ...cuales] = process.argv.slice(2);
const {escenas} = await import(pathToFileURL(resolve(guion)).href);
const navegador = [
  process.env.NAVEGADOR,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
const duerme = (ms) => new Promise((r) => setTimeout(r, ms));

// Reemplaza el reloj de la página. __paso(ms) avanza el tiempo; mientras __solo sea cierto, avanza a tiempo real.
const RELOJ = `(()=>{
  let t=1000,id=1,marcos=[];const base=Date.now(),timers=new Map(),real=setTimeout.bind(window);
  performance.now=()=>t;Date.now=()=>base+t;
  window.requestAnimationFrame=f=>{marcos.push([id,f]);return id++};
  window.cancelAnimationFrame=i=>{marcos=marcos.filter(m=>m[0]!==i)};
  window.setTimeout=(f,ms=0,...a)=>{timers.set(id,{f,a,v:t+Math.max(0,+ms||0)});return id++};
  window.setInterval=(f,ms=0,...a)=>{timers.set(id,{f,a,v:t+Math.max(4,+ms||0),c:Math.max(4,+ms||0)});return id++};
  window.clearTimeout=window.clearInterval=i=>{timers.delete(i)};
  window.__real=ms=>new Promise(r=>real(r,ms));
  window.__paso=async ms=>{const fin=t+ms;
    for(;;){let k=null;for(const [i,x] of timers)if(x.v<=fin&&(!k||x.v<k[1].v))k=[i,x];if(!k)break;
      const [i,x]=k;t=Math.max(t,x.v);if(x.c)x.v=t+x.c;else timers.delete(i);if(typeof x.f==='function')x.f(...x.a);await null;await null}
    t=fin;const m=marcos;marcos=[];for(const [,f] of m)f(t);await null};
  window.__solo=true;(async()=>{for(;;){if(window.__solo)await window.__paso(16);await window.__real(window.__solo?8:40)}})();
  // El tiempo no corre más rápido que la carga: si aparece "Preparando el lugar", se espera de verdad.
  window.__carga=async()=>{const c=document.querySelector('#carga');if(!c||c.hidden)return;window.__solo=true;while(!c.hidden)await window.__real(60);window.__solo=false;await window.__real(60)};
  window.__fallas=[];for(const k of ['error','warn']){const o=console[k].bind(console);console[k]=(...a)=>{__fallas.push(k+' '+a.map(x=>x?.stack||String(x)).join(' ').slice(0,400));o(...a)}}addEventListener('error',e=>__fallas.push(e.message));addEventListener('unhandledrejection',e=>__fallas.push(String(e.reason)));
  window.W=ms=>new Promise(r=>setTimeout(r,ms));
})()`;

async function filma(nombre, e, puerto) {
  const perfil = resolve(salida, 'perfil-' + nombre);
  const proceso = spawn(navegador, [
    '--headless=new',
    `--remote-debugging-port=${puerto}`,
    `--user-data-dir=${perfil}`,
    `--window-size=${(e.tam || [1280, 720]).join()}`,
    '--hide-scrollbars',
    '--mute-audio',
    '--no-first-run',
    '--autoplay-policy=no-user-gesture-required',
    '--ignore-gpu-blocklist',
    '--use-angle=d3d11',
    'about:blank',
  ]);
  try {
    let pagina;
    for (let i = 0; i < 60 && !pagina; i++) {
      await duerme(250);
      pagina = await fetch(`http://127.0.0.1:${puerto}/json`)
        .then((r) => r.json())
        .then((l) => l.find((p) => p.type === 'page'))
        .catch(() => null);
    }
    const ws = new WebSocket(pagina.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let n = 0;
    const espera = new Map();
    ws.onmessage = (m) => {
      const d = JSON.parse(m.data);
      if (d.id) (espera.get(d.id)(d), espera.delete(d.id));
    };
    const pide = (method, params = {}) => new Promise((r) => (espera.set(++n, r), ws.send(JSON.stringify({id: n, method, params}))));
    const corre = async (expression) => {
      const r = await pide('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
      if (r.result?.exceptionDetails) throw new Error(nombre + ': ' + JSON.stringify(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text));
      return r.result?.result?.value;
    };
    const [w, h] = e.tam || [1280, 720];
    await pide('Emulation.setDeviceMetricsOverride', {width: w, height: h, deviceScaleFactor: 1, mobile: false});
    await pide('Page.enable');
    await pide('Page.addScriptToEvaluateOnNewDocument', {source: RELOJ});
    await pide('Page.navigate', {url: e.url});
    await duerme(3000);
    await corre(`(async()=>{${e.prepara}})()`);
    await corre('window.__solo=false');
    for (let s = 0; s < (e.salta || 0); s += 1) {
      await corre('(async()=>{for(let i=0;i<20;i++){await __carga();await __paso(50);await __real(1)}})()');
    }
    if (e.alEmpezar) await corre(`(()=>{${e.alEmpezar}})()`);
    const carpeta = join(salida, nombre);
    rmSync(carpeta, {recursive: true, force: true});
    mkdirSync(carpeta, {recursive: true});
    const cada = e.cada || 1000 / 30;
    for (let i = 0; i < e.cuadros; i++) {
      await corre(`(async()=>{let q=${cada};while(q>0.01){await __carga();const p=Math.min(q,${e.tranco || 50});await __paso(p);q-=p;if(q>0.01)await __real(1)}})()`);
      const f = await pide('Page.captureScreenshot', {format: 'jpeg', quality: 93, optimizeForSpeed: true});
      writeFileSync(join(carpeta, String(i).padStart(4, '0') + '.jpg'), Buffer.from(f.result.data, 'base64'));
    }
    console.log(nombre, e.cuadros, 'cuadros', JSON.stringify(await corre(e.informa || '__fallas')));
    await pide('Browser.close');
  } finally {
    proceso.kill();
    await duerme(1200);
    try {
      rmSync(perfil, {recursive: true, force: true, maxRetries: 8, retryDelay: 400});
    } catch {
      console.log('Quedó sin borrar', perfil);
    }
  }
}

let puerto = 9340 + Math.floor(Math.random() * 300);
for (const k in escenas) {
  if (cuales.length && !cuales.includes(k)) continue;
  try {
    await filma(k, escenas[k], puerto++);
  } catch (e) {
    console.log(k, 'FALLA', e.message);
  }
}
