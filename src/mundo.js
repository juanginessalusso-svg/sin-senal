// La cámara, las luces, el sombreado y el cuidado de la velocidad.
import * as T from 'three';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {Contacto} from './contacto.js';
import {lee, escribe} from './memoria.js';
const FINAL = {
  uniforms: {tDiffuse: {value: null}, t: {value: 0}, tinte: {value: new T.Color(1, 1, 1)}, sat: {value: 1}, neg: {value: 0}, exp: {value: 1}},
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float t,sat,neg,exp;uniform vec3 tinte;varying vec2 u;
vec3 aces(vec3 v){v*=1.12*exp;mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){vec2 c=u-.5;float r=dot(c,c);vec3 k=vec3(texture2D(tDiffuse,u+c*r*.004).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-c*r*.004).b);k=aces(k*tinte);float l=dot(k,vec3(.3,.6,.1));k=mix(vec3(l),k,sat);k=mix(12.92*k,1.055*pow(max(k,vec3(.0001)),vec3(1./2.4))-.055,step(.0031308,k));
float g=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453);k+=(g-.5)*.022;k*=1.-r*.62;gl_FragColor=vec4(k*(1.-neg),1.);}`,
};
const CAL = [
  {mp: 2.2, som: 2048, ao: 1, luz: 1},
  {mp: 1.3, som: 2048, ao: 1, luz: 1},
  {mp: 0.85, som: 1024, ao: 1, luz: 1},
  {mp: 0.6, som: 1024, ao: 0, luz: 1},
  {mp: 0.38, som: 512, ao: 0, luz: 0},
];
export class Mundo {
  constructor(lienzo) {
    const R = (this.R = new T.WebGLRenderer({canvas: lienzo, antialias: false, powerPreference: 'high-performance', stencil: false}));
    R.shadowMap.enabled = true;
    R.shadowMap.type = T.PCFSoftShadowMap;
    R.toneMapping = T.NoToneMapping;
    R.info.autoReset = false;
    this.cam = new T.PerspectiveCamera(50, 1, 0.08, 160);
    this.S = new T.Scene();
    this.S.add(this.cam);
    this.mira = new T.Vector3();
    this.tiempo = 0;
    this.vivos = new Set();
    this.negro = 1;
    this.negroA = 1;
    this.lento = 0;
    this.pm = new T.PMREMGenerator(R);
    this.relleno = new T.PointLight('#ffeedd', 0, 6, 1.4);
    this.relleno.position.set(-0.45, 0.4, 0.1);
    this.cam.add(this.relleno);
    const rt = new T.WebGLRenderTarget(4, 4, {type: T.HalfFloatType, samples: 4});
    rt.depthTexture = new T.DepthTexture(4, 4);
    this.C = new EffectComposer(R, rt);
    this.C.renderTarget2.depthTexture = new T.DepthTexture(4, 4);
    this.C.addPass((this.rp = new RenderPass(this.S, this.cam)));
    this.C.addPass((this.ao = new Contacto(this.cam)));
    this.C.addPass((this.bl = new UnrealBloomPass(new T.Vector2(4, 4), 0.22, 0.45, 1.9)));
    this.C.addPass((this.fin = new ShaderPass(FINAL)));
    this.modo = lee('ss.graf') || 'auto';
    this.cal(this.modo === 'alto' ? 0 : this.modo === 'bajo' ? 4 : matchMedia('(pointer: coarse)').matches ? 3 : 1);
    addEventListener('resize', () => this.mide());
  }
  graficos(m) {
    this.modo = m;
    escribe('ss.graf', m);
    this.cal(m === 'alto' ? 0 : m === 'bajo' ? 4 : 1);
  }
  cal(n) {
    this.n = n;
    const c = CAL[n];
    this.ao.enabled = !!c.ao;
    this.bl.enabled = !!c.luz;
    this.S.traverse((l) => {
      if (l.isLight && l.castShadow) {
        l.shadow.mapSize.set(c.som, c.som);
        l.shadow.map?.dispose();
        l.shadow.map = null;
      }
    });
    this.mide();
  }
  mide() {
    const w = innerWidth,
      h = innerHeight,
      pr = Math.min(devicePixelRatio || 1, Math.sqrt((CAL[this.n].mp * 1e6) / (w * h)), 2);
    this.R.setPixelRatio(pr);
    this.R.setSize(w, h, false);
    this.C.setPixelRatio(pr);
    this.C.setSize(w, h);
    this.cam.aspect = w / h;
    this.cam.fov = w < h ? 64 : 48;
    this.cam.updateProjectionMatrix();
  }
  // Reflejos sacados del mismo lugar en que estás parado
  refleja(p, k = 1) {
    const v = [];
    this.S.traverse((o) => {
      if (o.isSkinnedMesh && o.visible) {
        o.visible = false;
        v.push(o);
      }
    });
    const f = this.S.fog;
    this.S.fog = null;
    this.S.environment = null;
    const rt = this.pm.fromScene(this.S, 0.03, 0.1, 100, {position: p});
    this.env?.dispose();
    this.env = rt;
    this.S.environment = rt.texture;
    this.S.environmentIntensity = k;
    this.S.fog = f;
    v.forEach((o) => {
      o.visible = true;
    });
  }
  aspecto({tinte = '#ffffff', sat = 1, exp = 1, bloom = 0.22} = {}) {
    const u = this.fin.uniforms;
    u.tinte.value.set(tinte);
    u.sat.value = sat;
    u.exp.value = exp;
    this.bl.strength = bloom;
  }
  funde(a, ms = 600) {
    this.negroA = a;
    this.velN = 1000 / ms;
    return new Promise((r) => setTimeout(r, ms + 40));
  }
  cuadro(dt, real = dt) {
    this.tiempo += dt;
    for (const f of this.vivos) f(dt, this.tiempo);
    const d = this.negroA - this.negro;
    this.negro += Math.sign(d) * Math.min(Math.abs(d), Math.min(0.25, real) * (this.velN || 2));
    this.fin.uniforms.neg.value = this.negro;
    this.fin.uniforms.t.value = this.tiempo % 10;
    this.R.info.reset();
    if (this.negro < 0.999) this.C.render(dt);
    // si no llega a 40 por segundo durante un rato, baja un escalón
    if (this.modo === 'auto' && document.hasFocus() && this.negro < 0.1) {
      this.med = (this.med ?? 0.016) * 0.97 + dt * 0.03;
      this.lento = this.med > 1 / 38 ? this.lento + dt : 0;
      if (this.lento > 2.5 && this.n < 4) {
        this.lento = 0;
        this.med = 0.016;
        this.cal(this.n + 1);
      }
    }
  }
}
