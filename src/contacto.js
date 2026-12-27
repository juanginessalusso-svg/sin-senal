// Sombra de contacto: oscurece los rincones, las ranuras y donde un cable toca un equipo. Sale de la profundidad de la imagen, a media resolución.
import * as T from 'three';
import {Pass, FullScreenQuad} from 'three/examples/jsm/postprocessing/Pass.js';
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Contacto extends Pass {
  constructor(cam) {
    super();
    this.cam = cam;
    this.fuerza = 1;
    this.rt = new T.WebGLRenderTarget(4, 4, {type: T.HalfFloatType, depthBuffer: false});
    this.a = new T.ShaderMaterial({
      uniforms: {d: {value: null}, P: {value: new T.Matrix4()}, iP: {value: new T.Matrix4()}, px: {value: new T.Vector2()}},
      vertexShader: VS,
      depthTest: false,
      depthWrite: false,
      fragmentShader: `uniform sampler2D d;uniform mat4 P,iP;uniform vec2 px;varying vec2 u;
vec3 en(vec2 q){vec4 r=iP*vec4(vec3(q,texture2D(d,q).x)*2.-1.,1.);return r.xyz/r.w;}
void main(){vec3 p=en(u);if(p.z<-40.){gl_FragColor=vec4(1.,-p.z,0.,1.);return;}
vec3 a=en(u+vec2(px.x,0.))-p,b=p-en(u-vec2(px.x,0.)),c=en(u+vec2(0.,px.y))-p,e=p-en(u-vec2(0.,px.y));
vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
float R=.62,s=clamp(R*P[1][1]*.5/-p.z,px.y*3.,.16),g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831,o=0.;
for(int i=0;i<11;i++){float f=float(i),t=f*2.39996+g,r=(f+.5)/11.*s;vec3 v=en(u+vec2(cos(t)*px.x/px.y,sin(t))*r)-p;float l=length(v)+1e-4;o+=max(0.,dot(v,n)/l-.1)*(1.-smoothstep(R*.5,R*1.7,l));}
gl_FragColor=vec4(pow(clamp(1.-o/11.*1.75,0.,1.),1.35),-p.z,0.,1.);}`,
    });
    this.b = new T.ShaderMaterial({
      uniforms: {tDiffuse: {value: null}, o: {value: null}, px: {value: new T.Vector2()}, f: {value: 1}},
      vertexShader: VS,
      depthTest: false,
      depthWrite: false,
      fragmentShader: `uniform sampler2D tDiffuse,o;uniform vec2 px;uniform float f;varying vec2 u;
void main(){vec4 c=texture2D(tDiffuse,u);float z=texture2D(o,u).g,s=0.,w=0.;for(int x=-2;x<2;x++)for(int y=-2;y<2;y++){vec2 q=texture2D(o,u+(vec2(float(x),float(y))+.5)*px).rg;float k=1./(.02+abs(q.g-z)*4.);s+=q.r*k;w+=k;}
float m=mix(1.,s/w,f),l=dot(c.rgb,vec3(.3,.6,.1));gl_FragColor=vec4(c.rgb*mix(vec3(m)*mix(vec3(1.05,1.,.96),vec3(1.),m),vec3(1.),smoothstep(.9,1.8,l)),c.a);}`,
    });
    this.q = new FullScreenQuad(this.a);
  }
  setSize(w, h) {
    const a = Math.max(2, w >> 1),
      b = Math.max(2, h >> 1);
    this.rt.setSize(a, b);
    this.a.uniforms.px.value.set(1 / a, 1 / b);
    this.b.uniforms.px.value.set(1 / a, 1 / b);
  }
  render(R, sale, entra) {
    const x = this.a.uniforms,
      y = this.b.uniforms;
    x.d.value = entra.depthTexture;
    x.P.value.copy(this.cam.projectionMatrix);
    x.iP.value.copy(this.cam.projectionMatrixInverse);
    this.q.material = this.a;
    R.setRenderTarget(this.rt);
    this.q.render(R);
    y.tDiffuse.value = entra.texture;
    y.o.value = this.rt.texture;
    y.f.value = this.fuerza;
    this.q.material = this.b;
    R.setRenderTarget(this.renderToScreen ? null : sale);
    this.q.render(R);
  }
  dispose() {
    this.rt.dispose();
    this.a.dispose();
    this.b.dispose();
    this.q.dispose();
  }
}
