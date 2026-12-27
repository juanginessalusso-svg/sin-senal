// Los lugares del juego. Cada uno devuelve su obra, por dónde se camina y sus puntos de interés. Todo es inventado.
import * as T from 'three';
import {Obra} from './obra.js';
import {mat, lamina, azar, foto} from './texturas.js';
const PI = Math.PI,
  hoja = (g, w, h, c = '#fffdf5') => {
    g.fillStyle = c;
    g.fillRect(0, 0, w, h);
  },
  letra = (g, t, x, y, tam, c = '#111', f = '600', al = 'left') => {
    g.fillStyle = c;
    g.font = `${f} ${tam}px "Segoe UI",system-ui,sans-serif`;
    g.textAlign = al;
    g.textBaseline = 'middle';
    g.fillText(t, x, y);
  };
export const sol = (o, c, i, p, a = [0, 0, 0], area = 7) => {
  const l = new T.DirectionalLight(c, i);
  l.position.set(...p);
  l.target.position.set(...a);
  l.castShadow = true;
  l.shadow.mapSize.set(2048, 2048);
  const k = l.shadow.camera;
  k.left = k.bottom = -area;
  k.right = k.top = area;
  k.near = 0.5;
  k.far = 60;
  l.shadow.bias = -0.0004;
  l.shadow.normalBias = 0.025;
  l.shadow.radius = 4;
  o.g.add(l, l.target);
  return l;
};
const foco = (o, c, i, p, a, ang = 0.9, dist = 14) => {
  const l = new T.SpotLight(c, i, dist, ang, 0.6, 1.6);
  l.position.set(...p);
  l.target.position.set(...a);
  l.castShadow = true;
  l.penumbra = 1;
  l.shadow.mapSize.set(2048, 2048);
  l.shadow.bias = -0.0004;
  l.shadow.normalBias = 0.02;
  l.shadow.radius = 4;
  l.shadow.camera.near = 0.2;
  o.g.add(l, l.target);
  return l;
};
const amb = (o, a, b, i) => {
  const l = new T.HemisphereLight(a, b, i);
  o.g.add(l);
  return l;
};
const tubos = (o, xs, zs, h, c = '#eaf4ff', k = 5) => {
  const m = new T.MeshBasicMaterial({color: new T.Color(c).multiplyScalar(k)});
  o.tubosM = m;
  for (const x of xs)
    for (const z of zs) {
      o.caja(1.3, 0.06, 0.3, mat('mate', '#e9eaea'), x, h - 0.04, z);
      o.placa(1.22, 0.24, m, x, h - 0.073, z, 0, PI / 2);
    }
};
export const escritorio =
  (tit, filas, c = '#1c5fa8') =>
  (g, w, h) => {
    const d = g.createLinearGradient(0, 0, w, h);
    d.addColorStop(0, '#dfe8f1');
    d.addColorStop(1, '#c3d2e2');
    g.fillStyle = d;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff';
    g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.8);
    g.fillStyle = c;
    g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.11);
    letra(g, tit, w * 0.09, h * 0.137, h * 0.055, '#fff');
    filas.forEach((f, i) => {
      const y = h * (0.27 + i * 0.088);
      g.fillStyle = i % 2 ? '#f2f5f8' : '#e6ecf2';
      g.fillRect(w * 0.08, y - h * 0.037, w * 0.84, h * 0.074);
      letra(g, f, w * 0.1, y, h * 0.042, '#25313c', '500');
    });
    g.fillStyle = '#1d2630';
    g.fillRect(0, h * 0.94, w, h * 0.06);
  };
export const secuestro = (g, w, h) => {
  g.fillStyle = '#7d0b12';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#a5131c';
  g.fillRect(w * 0.07, h * 0.1, w * 0.86, h * 0.8);
  letra(g, 'TUS ARCHIVOS ESTÁN BLOQUEADOS', w / 2, h * 0.28, h * 0.085, '#fff', '800', 'center');
  letra(g, 'Pagá para recuperarlos', w / 2, h * 0.45, h * 0.065, '#ffd7d7', '600', 'center');
  g.fillStyle = '#3c0509';
  g.fillRect(w * 0.28, h * 0.57, w * 0.44, h * 0.2);
  letra(g, '71:58:12', w / 2, h * 0.675, h * 0.13, '#ff6b5e', '800', 'center');
};

export function pieza({noche = false} = {}) {
  const o = new Obra(),
    ve = {l: 'n', x: 0.7, w: 1.5, y: 0.95, h: 1.25},
    pu = {l: 'e', x: 1.1, w: 0.85, h: 2.05};
  ve.haz = (q, v) => q.ventana(v, {cielo: noche ? '#0d1a30' : '#ffe0b0', fuerza: noche ? 0.8 : 2.4, cortina: '#5f7f9f'});
  pu.haz = (q, v) => q.puerta(v);
  o.cuarto(5, 5.4, 2.7, {piso: mat('madera', '#d8c3a6', 2.2), pared: mat('revoque', '#b9ccd0', 2.4), vanos: [ve, pu]});
  const ma = mat('tabla', '#dcc09a', 1.1),
    osc = mat('tabla', '#a5835f', 1.1);
  const pc = lamina(
    640,
    380,
    noche
      ? escritorio('Mi primera red', ['Router: encendido', 'Compu de Teo: conectada', 'Celular de mamá: conectado', 'Vecino: conectado'])
      : (g, w, h) => {
          hoja(g, w, h, '#f4f6f8');
          letra(g, 'No hay conexión', w / 2, h * 0.42, 46, '#333', '700', 'center');
          letra(g, 'Revisá el cable o el router', w / 2, h * 0.57, 26, '#6b7580', '500', 'center');
        },
    0.9,
  );
  o.en(-1.2, 0, -2.28, 0, () => {
    o.mesa(1.7, 0.7, 0.74, ma, {panel: ma});
    o.en(-0.3, 0.757, -0.12, 0.06, () => o.pantalla(pc));
    o.en(-0.3, 0.757, 0.16, 0, () => o.teclado());
    o.en(0.5, 0.757, -0.02, -0.3, () => {
      o.router(2, '#d9dbdd');
    });
    o.led('#ff3b30', 0.46, 0.795, 0.055, 0, 0.004);
    o.en(-0.72, 0.757, -0.15, 0, () => o.lampara());
    o.caja(0.2, 0.42, 0.44, mat('plastico', '#cfc9b8'), 0.72, 0.21, 0.02);
    o.tubo(
      [
        [0.55, 0.775, -0.09],
        [0.62, 0.8, -0.2],
        [0.76, 0.7, -0.33],
        [0.74, 0.3, -0.3],
      ],
      0.004,
      mat('plastico', '#2d6fd2'),
    );
    for (let i = 0; i < 5; i++)
      o.caja(
        0.05 + o.r() * 0.1,
        0.015 + o.r() * 0.03,
        0.05 + o.r() * 0.08,
        mat('plastico', ['#2c6b3f', '#30343a', '#b8b8ba'][i % 3]),
        0.2 + i * 0.07,
        0.77,
        0.2 + o.r() * 0.08,
        {ry: o.r() * 3},
      );
  });
  o.en(-1.45, 0, -1.55, PI + 0.3, () => o.silla('#34506e'));
  o.en(1.85, 0, -1.55, 0, () => o.cama(1, 2.05, '#3f6b8c', osc));
  o.en(-2.32, 0, 0.3, PI / 2, () => o.estante(1.1, 1.9, 5, ma));
  o.en(-2.2, 0, 1.9, PI / 2, () => {
    o.caja(1.2, 2.1, 0.55, ma, 0, 1.05, 0);
    o.caja(0.01, 2, 0.02, mat('mate', '#5e4226'), 0, 1.05, 0.28);
    for (const s of [-1, 1]) o.bola(0.018, mat('metal', '#c9c5bb'), s * 0.06, 1.05, 0.29);
    o.tope(0, 0, 1.2, 0.55, true);
  });
  const pos = (c1, c2, t) =>
    lamina(300, 420, (g, w, h) => {
      const d = g.createLinearGradient(0, 0, 0, h);
      d.addColorStop(0, c1);
      d.addColorStop(1, c2);
      g.fillStyle = d;
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,.85)';
      for (let i = 0; i < 40; i++) g.fillRect(o.r() * w, o.r() * h * 0.6, 2, 2);
      g.beginPath();
      g.arc(w * 0.5, h * 0.42, 62, 0, 7);
      g.fillStyle = 'rgba(255,220,150,.9)';
      g.fill();
      letra(g, t, w / 2, h * 0.86, 40, '#fff', '800', 'center');
    });
  o.en(-1.9, 1.75, -2.68, 0, () => o.cuadro(0.5, 0.7, pos('#101a3c', '#7a3f6f', 'ÓRBITA')));
  o.en(2.47, 1.65, -1.4, -PI / 2, () => o.cuadro(0.55, 0.75, pos('#0f3a3a', '#d0793a', 'SEÑAL')));
  o.caja(1.7, 0.008, 2.1, mat('tela', '#8c4a3a', 0.4), 0.2, 0.008, 0.4);
  o.caja(1.5, 0.01, 1.9, mat('tela', '#c79a5b', 0.4), 0.2, 0.009, 0.4);
  o.modelo('football', 1.7, 0, 1.75, 0.6);
  o.modelo('Ukulele_01', 2.36, 0.02, 0.1, -PI / 2, {s: 1.5, rx: -0.16});
  o.modelo('painted_wooden_nightstand', 0.98, 0, -2.4);
  o.tope(0.98, -2.4, 0.5, 0.5);
  o.modelo('boombox', 0.98, 0.62, -2.42, -0.2, {s: 0.62});
  o.en(1.3, 0, 2.3, 0, () => {
    o.modelo('cardboard_box_01', 0, 0, 0, PI / 2 + 0.2);
    o.tope(0, 0, 0.55, 0.4);
  });
  amb(o, noche ? '#7f96c0' : '#fff3e4', noche ? '#6b5a4a' : '#a89684', noche ? 0.6 : 1.25);
  if (noche) {
    foco(o, '#ffca88', 26, [0.1, 2.6, 0.3], [-0.3, 0, -0.6], 1.15);
    o.luz('#ffb765', 1.8, -1.92, 1.25, -2.2, 4);
  } else {
    sol(o, '#ffd6a3', 6, [2.2, 5.4, -9], [0.3, 0.4, 0], 5);
    o.luz('#ffe6c6', 5, 0.7, 1.7, -1.7, 7);
    o.luz('#ffe9cf', 3, 0, 2.3, 1.4, 6);
  }
  return {o, puntos: {compu: [-1.45, -1.35, 'compu'], router: [-0.65, -1.6], puerta: [2, 1.1], cama: [1, -1.3]}, medio: [0, 1.5, 0.3], puls: 1};
}

export function taller({noche = false} = {}) {
  const o = new Obra(),
    ve = {l: 'o', x: 0, w: 1.6, y: 1.1, h: 1.1},
    pu = {l: 's', x: 1.6, w: 0.9, h: 2.05};
  ve.haz = (q, v) => q.ventana(v, {cielo: noche ? '#0b1526' : '#ffd9a0', fuerza: noche ? 0.7 : 2.2});
  pu.haz = (q, v) => q.puerta(v, {hoja: mat('tabla', '#5f7a66', 1.1)});
  o.cuarto(5.6, 5, 2.8, {
    piso: mat('hormigon', '#a9a49a'),
    pared: {n: mat('ladrillo', '#ffffff', 0.95), s: mat('revoque', '#d9cdb4', 2), e: mat('revoque', '#d9cdb4', 2), o: mat('revoque', '#d9cdb4', 2)},
    vanos: [ve, pu],
    zocalo: null,
  });
  const ma = mat('tabla', '#a87b50', 1.2),
    me = mat('metal', '#6d7278', 1, {roughness: 0.6});
  o.en(0, 0, -2.05, 0, () => {
    o.mesa(3.4, 0.8, 0.88, ma, {patas: ma});
    o.caja(3.3, 0.03, 0.6, ma, 0, 0.25, 0);
    for (let i = 0; i < 6; i++)
      o.caja(0.3 + o.r() * 0.1, 0.22 + o.r() * 0.1, 0.3, mat('mate', ['#a9825a', '#4a5a68', '#7c3f34'][i % 3]), -1.35 + i * 0.53, 0.4, 0.05);
    // radio de válvulas, tester, bobina y teléfono viejo
    o.en(-1.2, 0.9, -0.12, 0.15, () => {
      o.caja(0.5, 0.32, 0.26, mat('tabla', '#7a4a2a', 0.6), 0, 0.16, 0, {bisel: 0.05});
      o.caja(0.42, 0.13, 0.01, mat('tela', '#c9b27c', 0.12), 0, 0.2, 0.133);
      o.placa(
        0.4,
        0.06,
        lamina(
          400,
          60,
          (g, w, h) => {
            hoja(g, w, h, '#f0d79a');
            for (let i = 0; i < 40; i++) {
              g.fillStyle = '#5a3a1a';
              g.fillRect(12 + i * 9.6, 14, 1.5, i % 5 ? 10 : 20);
            }
            letra(g, '6   8   10   12   15', w / 2, 46, 16, '#5a3a1a', '700', 'center');
          },
          0.55,
        ),
        0,
        0.09,
        0.1325,
      );
      for (const x of [-0.2, 0.2]) o.cil(0.022, 0.022, 0.03, mat('plastico', '#20160f'), x, 0.04, 0.14, {rx: PI / 2});
    });
    o.en(1.3, 0.9, -0.1, -0.3, () => {
      o.caja(0.22, 0.1, 0.26, mat('plastico', '#1c2f27'), 0, 0.05, 0, {bisel: 0.03});
      o.caja(0.26, 0.05, 0.07, mat('plastico', '#1c2f27'), 0, 0.14, -0.02, {bisel: 0.02});
      o.cil(0.055, 0.055, 0.02, mat('metal', '#d6d2c5'), 0, 0.1, 0.07, {rx: 0.3});
    });
    o.en(0.55, 0.9, 0.1, 0, () => {
      o.modelo('retro_multimeter', 0, 0, -0.05, 0.2, {s: 0.8});
    });
    o.cil(0.13, 0.13, 0.11, mat('plastico', '#2d6fd2'), -0.45, 0.96, -0.18, {rz: PI / 2});
    o.cil(0.16, 0.16, 0.01, ma, -0.51, 1.05, -0.18, {rz: PI / 2});
    o.cil(0.16, 0.16, 0.01, ma, -0.39, 1.05, -0.18, {rz: PI / 2});
    o.en(0.1, 0.9, -0.2, 0.2, () => o.router(2, '#2a2d31'));
    o.led('#38e06a', 0.07, 0.945, -0.13, 7, 0.004);
    o.en(-0.05, 0.9, 0.22, 0, () => {
      for (let i = 0; i < 8; i++)
        o.tubo(
          [
            [-0.12, 0.008, 0.01 * i - 0.04],
            [0, 0.01, 0.012 * i - 0.04],
            [0.14, 0.008, 0.02 * i - 0.07],
          ],
          0.0025,
          mat('plastico', ['#f2a65a', '#e8701a', '#9fd8a6', '#2c6fd0', '#a9c6ee', '#3a9b4c', '#c9a78b', '#7a4a28'][i]),
        );
    });
  });
  // tablero de herramientas
  o.caja(2.6, 1, 0.03, mat('tabla', '#c49a68', 1), 0.2, 1.75, -2.47);
  for (let i = 0; i < 12; i++) {
    const x = -0.95 + i * 0.21;
    o.cil(0.01, 0.012, 0.16, mat('plastico', ['#c8321f', '#e0a51a', '#1f1f22'][i % 3]), x, 1.95, -2.43, {lados: 8});
    o.cil(0.004, 0.004, 0.16, mat('metal', '#c4c8cc'), x, 1.8, -2.43, {lados: 6});
    if (i % 3 === 0) o.caja(0.05, 0.2, 0.02, me, x + 0.05, 1.45, -2.44);
  }
  o.en(-1.5, 1.95, -2.47, 0, () =>
    o.cuadro(
      0.5,
      0.36,
      lamina(400, 290, (g, w, h) => {
        hoja(g, w, h, '#cbb893');
        g.fillStyle = '#6e5b40';
        g.fillRect(0, h * 0.66, w, h * 0.34);
        g.fillStyle = '#3c3023';
        g.fillRect(w * 0.48, h * 0.12, 9, h * 0.6);
        g.fillRect(w * 0.34, h * 0.2, w * 0.3, 6);
        g.beginPath();
        g.arc(w * 0.4, h * 0.55, 16, 0, 7);
        g.fill();
        g.fillRect(w * 0.37, h * 0.59, 24, 62);
        letra(g, '1974', w * 0.86, h * 0.9, 24, '#3c3023', '700', 'center');
      }),
    ),
  );
  o.en(2.6, 0, -0.4, -PI / 2, () => o.estante(1.6, 2, 4, me, true));
  o.en(-1.9, 0, 1.4, 1.9, () => {
    o.modelo('modern_arm_chair_01');
    o.tope(0, 0, 0.85, 0.9);
  });
  o.en(-0.55, 0, -1.2, PI + 0.5, () => {
    o.modelo('plastic_monobloc_chair_01');
    o.tope(0, 0, 0.5, 0.5);
  });
  o.modelo('metal_toolbox', 1.5, 0.9, -2.02, -0.2);
  o.modelo('old_tyre', -0.7, 0.3, 2.36, 0, {rx: -0.14});
  o.en(-2.35, 0, -1.2, PI / 2, () => {
    o.modelo('painted_wooden_nightstand');
    o.modelo('Television_01', 0, 0.62, 0, 0.1);
    o.tope(0, 0, 0.6, 0.5);
  });
  o.en(2.35, 0, 1.9, 0, () => o.planta(0.9));
  o.caja(1.9, 0.008, 1.4, mat('tela', '#51606a', 0.4), 0, 0.006, 0.5);
  amb(o, noche ? '#8296bd' : '#fff0da', '#94826c', noche ? 0.55 : 1.15);
  const l = foco(o, '#ffd39c', noche ? 34 : 24, [0.2, 2.7, -0.5], [0, 0.3, -0.6], 1.38);
  o.cil(0.012, 0.012, 0.3, mat('mate', '#222'), 0.2, 2.66, -0.6);
  o.geo(new T.ConeGeometry(0.2, 0.16, 24, 1, true), mat('metal', '#2f5a48', 1, {side: T.DoubleSide}), 0.2, 2.44, -0.6);
  o.aparte(new T.SphereGeometry(0.05, 12, 8), new T.MeshBasicMaterial({color: '#ffdca0'}), 0.2, 2.4, -0.6).material.color.multiplyScalar(3);
  if (!noche) {
    o.luz('#ffd39a', 6, -2, 1.8, 0, 6);
  }
  o.luz('#ffd2a0', 2.5, 0, 2.1, 1.6, 6);
  return {o, puntos: {mesa: [0, -1.25], puerta: [1.6, 1.8], sillon: [-1.2, 1.2], radio: [-1.2, -1.3]}, medio: [0, 1.5, 0]};
}

export function escuela() {
  // la secretaría, de tardecita, con las luces apagadas
  const o = new Obra(),
    ve = {l: 'n', x: -1.4, w: 2, y: 0.95, h: 1.3},
    v2 = {l: 'n', x: 1.6, w: 2, y: 0.95, h: 1.3},
    pu = {l: 's', x: 1.8, w: 0.95, h: 2.1};
  for (const v of [ve, v2]) v.haz = (q, w) => q.ventana(w, {cielo: '#ffc08a', fuerza: 1.7});
  pu.haz = (q, v) => q.puerta(v, {hoja: mat('tabla', '#4f6f86', 1.1), vidrio: 1});
  o.cuarto(6.8, 5.6, 3, {piso: mat('baldosa', '#d9cfbb', 1.6), pared: mat('revoque', '#cfd6c4', 2.4), vanos: [ve, v2, pu]});
  for (const l of [
    [0, -2.79, 6.8, 0],
    [-3.39, 0, 5.6, PI / 2],
    [3.39, 0, 5.6, -PI / 2],
  ])
    o.en(l[0], 0, l[1], l[3], () => o.caja(l[2], 1.1, 0.02, mat('revoque', '#7fa08c', 2), 0, 0.55, 0, {liso: 1}));
  const ma = mat('tabla', '#c69a68', 1.2),
    notas = lamina(
      640,
      380,
      escritorio(
        'Sistema de notas · 4.º B',
        [
          'Acosta, Bruno      Matemática   4',
          'Díaz, Camila         Matemática   9',
          'Funes, Teo            Matemática   5',
          'Luna, Jazmín         Matemática   7',
          'Paz, Ignacio           Matemática   6',
        ],
        '#2e6b4f',
      ),
      1.1,
    );
  o.en(-0.9, 0, -1.3, 0, () => {
    o.mesa(1.8, 0.8, 0.75, ma, {panel: ma});
    o.en(0.1, 0.768, -0.1, 0, () => {
      o.pantalla(notas);
      const p = lamina(200, 200, (g, w, h) => {
        hoja(g, w, h, '#ffe45c');
        letra(g, 'CLAVE:', 100, 60, 34, '#333', '700', 'center');
        letra(g, 'escuela', 100, 105, 38, '#1c3fa8', '700', 'center');
        letra(g, '1234', 100, 150, 38, '#1c3fa8', '700', 'center');
      });
      o.placa(0.085, 0.085, p, 0.2, 0.41, 0.019);
    });
    o.en(0.1, 0.768, 0.18, 0, () => o.teclado());
    o.caja(0.22, 0.05, 0.3, mat('mate', '#e8e4da'), -0.55, 0.8, 0.05, {ry: 0.2});
    o.cil(0.035, 0.03, 0.09, mat('brillo', '#a83a2e'), -0.75, 0.81, 0.2);
    o.caja(0.3, 0.015, 0.22, mat('mate', '#3a4f7a'), 0.65, 0.776, 0.12, {ry: -0.3});
  });
  o.en(-0.8, 0, -2, 0.2, () => {});
  o.en(-0.8, 0, -0.35, 0.15, () => o.silla('#4b2f2a'));
  o.en(2.2, 0, -1.3, 0, () => {
    o.mesa(1.5, 0.75, 0.75, ma, {panel: ma});
    o.en(0, 0.768, -0.08, -0.1, () => o.pantalla(mat('brillo', '#0a0c0f')));
    o.caja(0.24, 0.12, 0.3, mat('mate', '#d8d4c8'), 0.5, 0.83, 0.05);
  });
  for (let i = 0; i < 4; i++)
    o.en(-3.05, 0, -1.6 + i * 0.62, PI / 2, () => {
      const f = mat('metal', '#8b9690', 1, {roughness: 0.55, metalness: 0.3});
      o.caja(0.56, 1.35, 0.55, f, 0, 0.675, 0);
      for (let j = 0; j < 4; j++) {
        o.caja(0.5, 0.3, 0.02, f, 0, 0.2 + j * 0.32, 0.28);
        o.caja(0.14, 0.02, 0.03, mat('metal', '#d6d8d8'), 0, 0.27 + j * 0.32, 0.3);
      }
      o.tope(0, 0, 0.56, 0.56, true);
    });
  o.en(3.2, 0, 0.9, -PI / 2, () => o.estante(1.6, 1.9, 5, ma));
  o.en(0.1, 1.75, -2.73, 0, () =>
    o.cuadro(
      0.62,
      0.5,
      lamina(400, 320, (g, w, h) => {
        hoja(g, w, h, '#fff');
        g.fillStyle = '#2e6b4f';
        g.fillRect(0, 0, w, 64);
        letra(g, 'PROMOCIÓN', w / 2, 34, 34, '#fff', '700', 'center');
        for (let i = 0; i < 24; i++) {
          g.fillStyle = ['#d8b59a', '#b98c6b', '#8c6248'][i % 3];
          g.beginPath();
          g.arc(40 + (i % 8) * 46, 118 + (i >> 3) * 70, 15, 0, 7);
          g.fill();
          g.fillStyle = '#51617c';
          g.fillRect(24 + (i % 8) * 46, 133 + (i >> 3) * 70, 32, 22);
        }
      }),
    ),
  );
  o.modelo('wall_clock', 3.37, 2.3, -0.8, -PI / 2);
  o.modelo('korean_fire_extinguisher_01', 1.05, 0, 2.6, PI);
  o.en(-2.85, 0, 1.25, PI / 2 + 0.2, () => {
    o.modelo('standing_chalkboard_01');
    o.tope(0, 0, 0.9, 0.6);
  });
  o.en(-2.9, 0, 2.3, 0, () => o.planta(1.1));
  o.en(0.3, 0, 1.3, 0, () => {
    for (const x of [-0.9, -0.35, 0.2])
      o.en(x, 0, 1.1, PI, () => {
        o.modelo('SchoolChair_01', 0, 0, 0, 0, {s: 0.92});
        o.tope(0, 0, 0.45, 0.5);
      });
  });
  tubos(o, [-1.6, 1.8], [-0.2], 3, '#cfd8e4', 0.35);
  amb(o, '#ffd9c0', '#7f8a88', 1.15);
  sol(o, '#ffb981', 3, [-3.5, 4.6, -9], [0, 0.4, 0], 5.5);
  o.luz('#9fc4ff', 1.6, -0.8, 1.3, -0.95, 3.4);
  o.luz('#ffcfa8', 5, 0.4, 1.9, -0.9, 8);
  o.luz('#aab8d2', 6, 0, 2.2, 1.4, 8);
  return {o, puntos: {compu: [-0.8, -0.75], puerta: [1.8, 2.1], archivo: [-2.4, -0.5], ventana: [0.4, -2.2]}, medio: [0, 1.5, 0]};
}

// De día y de tarde el cielo es una foto; de noche se dibuja, porque tiene que relampaguear
const cieloFoto = (o, tipo) => {
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {f: {value: foto(`cielos/${tipo}`)}, giro: {value: tipo === 'dia' ? -0.25 : 0}, r: {value: 0}},
    vertexShader: 'varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;}',
    fragmentShader:
      'uniform sampler2D f;uniform float giro;varying vec3 p;void main(){vec3 d=normalize(p);vec2 u=vec2(atan(d.z,d.x)/6.28318+.5+giro,(degrees(asin(clamp(d.y,-.07,1.)))+4.5)/94.5);vec3 k=textureLod(f,u,0.).rgb;k=mix(k,vec3(.78,.86,.92),.55*smoothstep(.12,0.,d.y));gl_FragColor=vec4(k*1.5,1.);}',
  });
  const s = new T.Mesh(new T.SphereGeometry(120, 32, 20), m);
  s.frustumCulled = false;
  s.renderOrder = -1;
  o.g.add(s);
  return m;
};
const cielo = (o, tipo) => {
  if (tipo !== 'noche') return cieloFoto(o, tipo);
  const C = {dia: ['#2f74c4', '#9fcbf0', '#e6f0f7'], tarde: ['#3b5f92', '#e8b48c', '#ffd9a0'], noche: ['#03060d', '#0a1120', '#1a2233']}[tipo];
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      a: {value: new T.Color(C[0])},
      b: {value: new T.Color(C[1])},
      c: {value: new T.Color(C[2])},
      t: {value: 0},
      n: {value: tipo === 'noche' ? 0.9 : tipo === 'tarde' ? 0.55 : 0.75},
      r: {value: 0},
    },
    vertexShader: 'varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;}',
    fragmentShader: `uniform vec3 a,b,c;uniform float t,n,r;varying vec3 p;float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);}float N(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(p);float y=max(d.y,0.);vec3 k=mix(c,b,smoothstep(0.,.18,y));k=mix(k,a,smoothstep(.12,.75,y));vec2 q=d.xz/(y+.12)*1.4+t*.008;float f=N(q)*.5+N(q*2.1)*.27+N(q*4.3)*.15+N(q*8.7)*.08;float w=smoothstep(.48,.8,f)*n*smoothstep(0.,.15,y);k=mix(k,mix(c,vec3(1.),.35)*(n>.8?.12:1.),w);k+=r*vec3(.6,.7,1.)*(.4+w);gl_FragColor=vec4(k*(n>.8?1.:1.15),1.);}`,
  });
  const s = new T.Mesh(new T.SphereGeometry(120, 24, 16), m);
  s.frustumCulled = false;
  s.renderOrder = -1;
  o.g.add(s);
  o.vivos.push((dt, t) => {
    m.uniforms.t.value = t;
  });
  return m;
};
export function calle({hora = 'dia', lluvia = false, sinLuz = false} = {}) {
  const o = new Obra(),
    noche = hora === 'noche',
    L = 46,
    asf = mat('asfalto', '#ffffff', 3, lluvia ? {roughness: 0.35} : {}),
    ver = mat('vereda', '#ffffff', 2.4, lluvia ? {roughness: 0.5} : {}),
    r = azar(31),
    ci = cielo(o, hora);
  o.geo(new T.PlaneGeometry(L + 40, 7.2), asf, 0, 0, 0, -PI / 2);
  for (const s of [-1, 1]) {
    o.caja(L + 40, 0.15, 3, ver, 0, 0.06, s * 5.15, {liso: 1});
    o.caja(L + 40, 0.17, 0.16, mat('revoque', '#b9b6ae', 1), 0, 0.07, s * 3.62);
    o.geo(new T.PlaneGeometry(L + 40, 14), mat('pasto', '#ffffff', 2), 0, 0.02, s * 13.6, -PI / 2);
  }
  const luzV = (on) =>
    on && !sinLuz
      ? mat('mate', '#2a2016', 1, {emissive: '#ffb45e', emissiveIntensity: 1.3})
      : mat('vidrio', noche ? '#0a0e14' : '#56707e', 1, {roughness: 0.08});
  const casa = (x, s, w, h, pared, techo) =>
    o.en(x, 0.12, s * 9.6, s < 0 ? 0 : PI, () => {
      const d = 5.6,
        z = 0,
        bl = mat('pintado', '#efe9dc'),
        re = mat('metal', '#23262a', 1, {roughness: 0.6});
      o.caja(w, h, d, pared, 0, h / 2, z - 0.2, {liso: 1});
      o.caja(w + 0.04, 0.45, d + 0.04, mat('revoque', '#8f8779', 1.6), 0, 0.22, z - 0.2, {liso: 1});
      if (techo === 'plano') {
        o.caja(w + 0.2, 0.24, d + 0.2, mat('revoque', '#d8d2c6', 2), 0, h + 0.1, z - 0.2, {liso: 1});
        o.cil(0.45, 0.45, 0.8, mat('plastico', '#c9ccd0'), w * 0.2, h + 0.7, z - 1);
      } else for (const q of [-1, 1]) o.geo(new T.BoxGeometry(w + 0.5, 0.08, d * 0.62), techo, 0, h + 0.72, z - 0.2 + q * d * 0.27, q * 0.45);
      if (techo !== 'plano')
        for (const q of [-1, 1]) {
          const t = new T.Shape();
          t.moveTo(-d / 2, 0);
          t.lineTo(d / 2, 0);
          t.lineTo(0, 1.4);
          o.geo(new T.ExtrudeGeometry(t, {depth: 0.1, bevelEnabled: false}), pared, q * (w / 2 - 0.05) - 0.05, h, z - 0.2, 0, PI / 2, 0);
        }
      const f = d / 2 - 0.2,
        on = noche && r() < 0.6;
      o.caja(1.02, 2.16, 0.1, bl, -w * 0.1, 1.08, f);
      o.caja(0.88, 2.05, 0.12, mat('tabla', ['#5a3b26', '#33533f', '#6f2f28', '#37485c'][(r() * 4) | 0], 1), -w * 0.1, 1.03, f + 0.01);
      for (const vx of [-w * 0.33, w * 0.24]) {
        o.caja(1.4, 1.22, 0.1, bl, vx, 1.55, f);
        o.caja(1.26, 1.08, 0.12, luzV(on), vx, 1.55, f + 0.005, {liso: 1});
        o.caja(0.04, 1.08, 0.14, bl, vx, 1.55, f + 0.01);
        o.caja(1.5, 0.06, 0.22, bl, vx, 0.93, f + 0.05);
        for (let i = 0; i < 9; i++) o.cil(0.007, 0.007, 1.14, re, vx - 0.62 + i * 0.155, 1.55, f + 0.14, {lados: 6});
        o.caja(1.36, 0.02, 0.02, re, vx, 2.1, f + 0.14);
        o.caja(1.36, 0.02, 0.02, re, vx, 1, f + 0.14);
      }
      if (s < 0 && Math.abs(x) < 15) o.modelo('exterior_aircon_unit', w * 0.24, 2.38, f + 0.2, 0, {s: 0.55});
      else o.caja(0.8, 0.52, 0.26, mat('plastico', '#dfe1e2'), w * 0.24, 2.6, f + 0.14);
      o.caja(0.28, 0.4, 0.14, mat('metal', '#a9adb0', 1, {roughness: 0.6}), w * 0.43, 1.3, f + 0.06);
      // reja baja y pilar
      o.caja(w * 0.42, 0.5, 0.16, mat('ladrillo', '#ffffff', 0.95), -w * 0.29, 0.25, f + 1.25);
      o.caja(w * 0.32, 0.5, 0.16, mat('ladrillo', '#ffffff', 0.95), w * 0.33, 0.25, f + 1.25);
      o.caja(0.3, 1.5, 0.3, mat('ladrillo', '#ffffff', 0.95), w * 0.16, 0.75, f + 1.25);
      o.tope(0, -0.5, w, d + 0.3, true);
      o.tope(-w * 0.29, f + 1.25, w * 0.42, 0.2, 0.7);
      o.tope(w * 0.32, f + 1.25, w * 0.36, 0.3, 0.7);
      o.tope(w * 0.16, f + 1.25, 0.3, 0.3, 1.75);
    });
  const te = [mat('teja', '#ffffff', 1.2), mat('chapa', '#ffffff', 1.4), 'plano'],
    pa = [
      mat('revoque', '#e6d3ae', 2),
      mat('ladrillo', '#ffffff', 0.95),
      mat('revoque', '#c6d3d6', 2),
      mat('revoque', '#e8e4da', 2),
      mat('revoque', '#d9a98a', 2),
    ];
  let i = 0;
  for (const s of [-1, 1]) {
    let x = -L / 2 - 6;
    while (x < L / 2 + 6) {
      const w = 6 + r() * 2;
      casa(x + w / 2, s, w, 2.9 + r() * 0.5, pa[(i * 3 + (s > 0 ? 2 : 0)) % 5], te[i % 3]);
      x += w + 0.5;
      i++;
    }
  }
  for (const [x, z] of [
    [-17, -5.9],
    [-7.5, -6],
    [9.5, -5.9],
    [18, -6],
    [-13, 5.9],
    [2, 6],
    [14, 5.9],
  ])
    o.en(x, 0.1, z, r() * 6, () => o.arbol(4.4 + r() * 1.6));
  o.r = r;
  const pz = -4.05,
    px = [-20, -8, 4, 16];
  for (const x of px) o.en(x, 0.1, pz, 0, () => o.poste());
  for (let j = 0; j < 3; j++) {
    for (const z of [-0.65, -0.25, 0.25, 0.65]) o.comba([px[j], 7.32, pz + z * 0.1], [px[j + 1], 7.32, pz + z * 0.1], 0.35 + z * 0.15, 0.009);
    o.comba([px[j], 6, pz + 0.14], [px[j + 1], 6, pz + 0.14], 0.3, 0.016);
    o.comba([px[j], 5.7, pz + 0.14], [px[j + 1], 5.7, pz + 0.14], 0.38, 0.013);
  }
  for (const [a, x, z] of [
    [-8, -6, -7],
    [4, 1.5, -7],
    [4, 7, -7],
    [-8, -11, -7],
  ])
    o.comba([a, 5.7, pz], [x, 3.1, z], 0.22, 0.008);
  for (const x of [-34, -30, 27, 31]) for (const z of [-3, 1.5, 5]) o.en(x + r() * 3, 0, z, r() * 6, () => o.arbol(3.6 + r() * 2));
  // caja de fibra en el poste del medio y escalera
  o.en(4, 0.1, pz + 0.2, 0, () => {
    o.caja(0.34, 0.46, 0.16, mat('plastico', '#c6c9cb'), 0, 1.75, 0.06);
    o.caja(0.28, 0.4, 0.02, mat('plastico', '#e8eaea'), 0, 1.75, 0.15);
    o.tubo(
      [
        [0.1, 2, 0.05],
        [0.16, 3.6, 0.02],
        [0.05, 5.6, 0],
      ],
      0.012,
      mat('mate', '#0c0d0e'),
    );
    o.tubo(
      [
        [-0.1, 2, 0.05],
        [-0.15, 3.6, 0.02],
        [-0.05, 5.6, 0],
      ],
      0.012,
      mat('mate', '#0c0d0e'),
    );
  });
  const am = mat('metal', '#d8a21c', 1, {roughness: 0.5});
  o.en(4.12, 0.12, pz + 0.78, 0, () => {
    for (const s of [-0.2, 0.2]) o.geo(new T.BoxGeometry(0.05, 4.4, 0.06), am, s, 2.15, 0, -0.13);
    for (let k = 0; k < 13; k++) o.cil(0.013, 0.013, 0.4, am, 0, 0.3 + k * 0.32, 0.24 - k * 0.042, {rz: PI / 2, lados: 6});
    o.tope(0, 0.1, 0.5, 0.3, true);
  });
  o.en(8.2, 0.02, -2.2, PI, () =>
    o.auto(
      '#c4c9cc',
      lamina(420, 150, (g, w, h) => {
        g.fillStyle = '#c4c9cc';
        g.fillRect(0, 0, w, h);
        letra(g, 'Red del Sur', w / 2, 58, 60, '#0c6b74', '800', 'center');
        letra(g, 'internet para el barrio', w / 2, 112, 27, '#51616a', '600', 'center');
      }),
    ),
  );
  for (const x of [5.2, 5.9, 11])
    o.en(x, 0.02, -2.4, 0, () => {
      o.geo(new T.ConeGeometry(0.15, 0.5, 20), mat('plastico', '#e8571c'), 0, 0.27, 0);
      o.cil(0.095, 0.115, 0.08, mat('brillo', '#f4f4f4'), 0, 0.3, 0);
      o.caja(0.36, 0.03, 0.36, mat('plastico', '#1b1b1d'), 0, 0.015, 0);
    });
  o.en(-5.5, 0.02, 2.55, PI / 2, () => {
    o.modelo('covered_car');
    o.tope(0, 0, 1.8, 4.4, true);
  });
  o.en(10.6, 0.14, -4.4, 0, () => {
    o.modelo('metal_trash_can', 0, 0, 0, 0, {s: 0.7});
    o.modelo('trashbag', -0.95, 0, 0.1, 1);
    o.modelo('trashbag', -1.3, 0, -0.15, 2.4, {s: 0.85});
    o.tope(-0.3, 0, 2, 0.5);
  });
  o.en(-5.1, 0.14, -5.45, 0.3, () => {
    o.modelo('plastic_monobloc_chair_01');
    o.tope(0, 0, 0.55, 0.55);
  });
  o.modelo('planter_box_01', -1.6, 0.14, -5.5);
  o.tope(-1.6, -5.5, 0.9, 0.4);
  o.modelo('utility_box_01', 7.6, 0.14, -5.5);
  o.tope(7.6, -5.5, 0.5, 0.4);
  o.modelo('old_tyre', 12.6, 0.16, -5.4, 0.4, {rx: PI / 2});
  if (noche) {
    amb(o, '#8aa2d2', '#46506a', 2.1);
    const l = foco(o, '#ffc98a', sinLuz ? 0 : 130, [2, 7.4, -1.5], [3, 0, -3], 1.05, 24);
    l.name = 'farol';
    const lu = [l, o.luz('#ffc98a', sinLuz ? 0 : 60, -8, 6.4, -2.4, 17), o.luz('#ffc98a', sinLuz ? 0 : 60, 16, 6.4, -2.4, 17)];
    o.faroles = lu;
    o.luz('#fff0c8', 7, 5.2, 0.9, -0.6, 9);
    const mf = new T.MeshBasicMaterial({color: new T.Color('#ffd9a0').multiplyScalar(sinLuz ? 0.05 : 6)});
    o.farolM = mf;
    for (const x of px) {
      o.tubo(
        [
          [x, 6.6, pz],
          [x, 6.95, pz + 0.7],
          [x, 6.9, pz + 1.5],
        ],
        0.03,
        mat('metal', '#7e8387'),
      );
      o.caja(0.24, 0.09, 0.5, mat('metal', '#5f6468'), x, 6.9, pz + 1.7);
      o.aparte(new T.BoxGeometry(0.16, 0.03, 0.36), mf, x, 6.84, pz + 1.7);
    }
  } else {
    amb(o, hora === 'tarde' ? '#ffd9b8' : '#cfe4fb', '#8a8070', hora === 'tarde' ? 1 : 1.35);
    sol(o, hora === 'tarde' ? '#ffb070' : '#fff0d8', hora === 'tarde' ? 5 : 6.2, hora === 'tarde' ? [-22, 13, 14] : [-12, 22, 16], [2, 0, -3], 19);
  }
  if (lluvia) {
    const n = 1500,
      p = new Float32Array(n * 6),
      b = Array.from({length: n}, () => [r() * 26 - 13, r() * 10, r() * 22 - 11, 9 + r() * 4]),
      g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(p, 3));
    const m = new T.LineSegments(g, new T.LineBasicMaterial({color: '#a9bdd6', transparent: true, opacity: 0.3}));
    m.frustumCulled = false;
    o.g.add(m);
    let ray = 3;
    o.vivos.push((dt, t, J) => {
      const c = J?.pos || {x: 0, z: 0};
      for (let k = 0; k < n; k++) {
        const q = b[k];
        q[1] -= q[3] * dt;
        if (q[1] < 0) q[1] += 10;
        p.set([c.x + q[0], q[1], c.z + q[2], c.x + q[0] + 0.03, q[1] + 0.32, c.z + q[2]], k * 6);
      }
      g.attributes.position.needsUpdate = true;
      ray -= dt;
      if (ray < 0) {
        ray = 5 + r() * 9;
        J?.trueno?.();
      }
      ci.uniforms.r.value = ray > 4.85 + 0 && ray < 99 ? 0 : ray < 0.22 ? (Math.sin(ray * 60) > 0 ? 0.5 : 0.1) : 0;
    });
  }
  o.lim = [-L / 2 + 1, -7.2, L / 2 - 1, 7, 12];
  o.choques.push([-60, -40, 60, -6.7], [-60, 6.7, 60, 40], [-60, -40, -L / 2 + 1, 40], [L / 2 - 1, -40, 60, 40]);
  return {
    o,
    niebla: noche ? ['#0b111c', 14, 62] : hora === 'tarde' ? ['#f2c9a0', 30, 130] : ['#d5e6f2', 35, 140],
    puntos: {caja: [4, -3.2], poste1: [-8, -3.3], poste3: [16, -3.3], casa: [-3, -5.6], camioneta: [5.4, -3.2], vecino: [-4, -5]},
    medio: [2, 2.2, -3],
    afuera: true,
    relleno: noche ? 7 : 2.6,
  };
}

export function servidores({noche = true} = {}) {
  const o = new Obra(),
    pu = {l: 's', x: 2.4, w: 0.95, h: 2.1},
    vi = {l: 'o', x: 0.3, w: 1.8, y: 1, h: 1.2};
  pu.haz = (q, v) => q.puerta(v, {hoja: mat('metal', '#8b949b', 1, {roughness: 0.5}), vidrio: 1});
  vi.haz = (q, v) => q.ventana(v, {marco: mat('metal', '#9aa0a5'), cielo: noche ? '#0b1526' : '#bcd8ee', fuerza: noche ? 0.8 : 2});
  o.cuarto(7.4, 6, 2.9, {piso: mat('goma', '#ffffff', 1.6), pared: mat('bloque', '#e8eaea', 1.7), vanos: [pu, vi], zocalo: mat('mate', '#2c3034')});
  for (let i = 0; i < 5; i++) o.en(-1.7 + i * 0.74, 0, -2.4, 0, () => o.rack(12));
  o.en(2.9, 0, -2.4, 0, () => {
    const c = mat('metal', '#d9dcde', 1, {roughness: 0.5, metalness: 0.2});
    o.caja(0.9, 1.9, 0.7, c, 0, 0.95, 0);
    for (let i = 0; i < 9; i++) o.caja(0.7, 0.02, 0.02, mat('mate', '#6f767b'), 0, 1.2 + i * 0.06, 0.36);
    o.placa(
      0.24,
      0.12,
      lamina(
        240,
        120,
        (g, w, h) => {
          g.fillStyle = '#04140c';
          g.fillRect(0, 0, w, h);
          letra(g, '21 °C', w / 2, 62, 58, '#59f08e', '700', 'center');
        },
        1.4,
      ),
      0,
      1,
      0.352,
    );
    o.tope(0, 0, 0.9, 0.7, true);
  });
  for (const z of [-1.95, -1.6]) o.caja(7.2, 0.02, 0.03, mat('metal', '#a8adb1'), 0, 2.6, z);
  for (let i = 0; i < 24; i++) o.caja(0.02, 0.02, 0.36, mat('metal', '#a8adb1'), -3.5 + i * 0.3, 2.6, -1.78);
  for (let i = 0; i < 9; i++)
    o.tubo(
      [
        [-3.6, 2.63, -1.92 + i * 0.035],
        [0, 2.63, -1.9 + i * 0.03],
        [3.6, 2.63, -1.92 + i * 0.035],
      ],
      0.009,
      mat('plastico', ['#e8c21a', '#2d6fd2', '#e8c21a', '#d9d9d9'][i % 4]),
    );
  for (let i = 0; i < 5; i++)
    o.tubo(
      [
        [-1.7 + i * 0.74, 2.6, -1.85],
        [-1.68 + i * 0.74, 2.4, -2],
        [-1.7 + i * 0.74, 2.02, -2.25],
      ],
      0.022,
      mat('plastico', '#e8c21a'),
    );
  const tab = lamina(
      1024,
      560,
      (g) => {
        g.fillStyle = '#071018';
        g.fillRect(0, 0, 1024, 560);
      },
      1.25,
    ),
    chi = lamina(
      640,
      380,
      (g, w, h) => {
        g.fillStyle = '#0b1016';
        g.fillRect(0, 0, w, h);
        [
          'equipo> ver interfaces',
          '  1/1  arriba   barrio norte',
          '  1/2  arriba   barrio sur',
          '  1/3  arriba   centro',
          '  1/4  arriba   salida',
          'equipo> _',
        ].forEach((t, i) => letra(g, t, 26, 48 + i * 50, 30, i % 5 ? '#b9d6c4' : '#59f08e', '500'));
      },
      1.1,
    );
  o.pantallas = {tab, chi};
  o.en(-0.4, 0, 1.2, PI, () => {
    o.mesa(2.4, 0.8, 0.74, mat('tabla', '#d9c7a8', 1.2), {});
    o.en(-0.4, 0.757, -0.15, 0.12, () => o.pantalla(chi, 0.62, 0.36));
    o.en(0.42, 0.757, -0.15, -0.12, () => o.pantalla(tab, 0.72, 0.4));
    o.en(0, 0.757, 0.18, 0, () => o.teclado());
    o.cil(0.04, 0.034, 0.1, mat('brillo', '#25394f'), 0.95, 0.81, 0.1);
    o.caja(0.21, 0.012, 0.29, mat('mate', '#f2efe6'), -0.95, 0.765, 0.1, {ry: 0.2});
  });
  o.en(-0.4, 0, 0.35, PI, () => {});
  o.en(-0.3, 0, 0.4, 0.1, () => {});
  o.en(-0.35, 0, 0.55, 0, () => {});
  o.en(3.66, 1.6, 0.2, -PI / 2, () => {
    o.caja(1.9, 1.08, 0.06, mat('plastico', '#101214'), 0, 0, 0);
    o.placa(1.82, 1, tab, 0, 0, 0.032);
  });
  o.en(-3.3, 0, 2.3, PI / 2, () => {
    o.modelo('steel_frame_shelves_01', 0, 0, 0, 0, {s: 0.1});
    o.modelo('cardboard_box_01', -0.2, 1.0, 0, 1.7, {s: 0.8});
    o.modelo('metal_toolbox', 0.25, 1.0, 0, 0.1);
    o.tope(0, 0, 1.1, 0.5, true);
  });
  o.en(1.9, 0, 1.2, PI, () => o.silla('#2f4858'));
  o.modelo('korean_fire_extinguisher_01', 1.55, 0, 2.72, PI);
  o.modelo('cardboard_box_01', -2.3, 0, 2.5, 0.4);
  o.tope(-2.3, 2.5, 0.5, 0.5);
  tubos(o, [-1.8, 1.4], [-0.6, 1.7], 2.9, noche ? '#dcebff' : '#f4f8ff', 4);
  amb(o, '#dbe8f5', '#59626a', 0.7);
  foco(o, '#e8f2ff', 24, [0.6, 2.8, 0.9], [0, 0, -1], 1.25);
  o.luz('#e4efff', 7, -2, 2.4, 1.2, 7);
  o.luz('#66a8ff', 2, 0, 1.2, -1.75, 3.5);
  return {o, puntos: {consola: [-0.4, 0.45], racks: [-0.2, -1.6], tablero: [2.7, 0.2], puerta: [2.4, 2.3]}, medio: [0, 1.6, 0.2]};
}

export function hospital({mal = false, dia = false} = {}) {
  const o = new Obra(),
    W = 14,
    D = 6.4,
    pu = {l: 's', x: -5.2, w: 1.8, h: 2.2},
    p2 = {l: 'n', x: 2.1, w: 1, h: 2.1},
    v1 = {l: 'n', x: 5.2, w: 2, y: 0.95, h: 1.3};
  pu.haz = (q, v) => q.puerta(v, {hoja: mat('plastico', '#7fa9b8'), vidrio: 1});
  p2.haz = (q, v) => {
    q.puerta(v, {hoja: mat('plastico', '#d9e2e4'), vidrio: 1});
    q.placa(
      0.5,
      0.16,
      lamina(300, 96, (g, w, h) => {
        hoja(g, w, h, '#0c6b74');
        letra(g, 'SISTEMAS', w / 2, 50, 44, '#fff', '700', 'center');
      }),
      v.x,
      2.35,
      0.1,
    );
  };
  v1.haz = (q, v) => q.ventana(v, {marco: mat('plastico', '#e8ecee'), cielo: dia ? '#cfe6f7' : '#0a1424', fuerza: dia ? 2.4 : 0.8});
  o.cuarto(W, D, 3, {piso: mat('baldosa', '#ffffff', 2.4), pared: mat('yeso', '#e9efee'), vanos: [pu, p2, v1], zocalo: mat('plastico', '#7fa9b8')});
  for (const [x, z, l, ry] of [
    [0, -D / 2 + 0.01, W, 0],
    [-W / 2 + 0.01, 0, D, PI / 2],
    [W / 2 - 0.01, 0, D, -PI / 2],
    [0, D / 2 - 0.01, W, PI],
  ])
    o.en(x, 0, z, ry, () => {
      if (l === D) o.caja(l, 0.14, 0.03, mat('plastico', '#7fa9b8'), 0, 0.95, 0.015);
      else
        for (const [a, b] of z < 0
          ? [
              [-7, 1.5],
              [2.7, 4.1],
              [6.3, 7],
            ]
          : [
              [-7, 4.2],
              [6.2, 7],
            ])
          o.caja(b - a, 0.14, 0.03, mat('plastico', '#7fa9b8'), (a + b) / 2, 0.95, 0.015);
    });
  const pan = [],
    P = (tit, f) => {
      const m = lamina(640, 380, mal ? secuestro : escritorio(tit, f, '#0c6b74'), mal ? 1.3 : 1);
      pan.push([m, tit, f]);
      return m;
    };
  o.pan = pan;
  // recepción
  o.en(-1.9, 0, -1.6, 0, () => {
    const c = mat('tabla', '#d9c7a8', 1.4),
      b = mat('plastico', '#0c6b74');
    o.caja(3, 1.05, 0.12, b, 0, 0.525, 0.5);
    o.caja(3.2, 0.05, 0.42, c, 0, 1.08, 0.42);
    o.caja(2.9, 0.04, 0.65, c, 0, 0.74, 0);
    o.caja(0.1, 1.05, 1, b, -1.5, 0.525, 0.05);
    o.en(-0.55, 0.76, -0.1, 0, () => {
      o.pantalla(P('Admisión', ['Guardia: 7 en espera', 'Internados: 48', 'Terapia: 9 de 10', 'Laboratorio: al día']));
    });
    o.en(-0.55, 0.76, 0.16, 0, () => o.teclado());
    o.en(0.75, 0.76, -0.1, -0.15, () =>
      o.pantalla(P('Turnos', ['Lunes 8:00  Clínica', 'Lunes 8:20  Clínica', 'Lunes 9:00  Rayos', 'Lunes 9:40  Laboratorio'])),
    );
    o.placa(
      1.4,
      0.24,
      lamina(560, 96, (g, w, h) => {
        hoja(g, w, h, '#0c6b74');
        letra(g, 'RECEPCIÓN', w / 2, 50, 56, '#fff', '700', 'center');
      }),
      0,
      0.62,
      0.562,
    );
    o.tope(0, 0.2, 3.2, 1.2);
  });
  o.en(-2.4, 0, -2.35, PI, () => o.silla('#2f4858'));
  // sala de espera
  for (let i = 0; i < 4; i++)
    o.en(-3.2 + i * 0.62, 0, 2.6, PI, () => {
      o.caja(0.52, 0.05, 0.46, mat('plastico', '#2f7f8c'), 0, 0.44, 0, {bisel: 0.02});
      o.caja(0.52, 0.45, 0.05, mat('plastico', '#2f7f8c'), 0, 0.7, -0.0 + 0.24, {bisel: 0.02, rx: 0.12});
      for (const s of [-0.2, 0.2]) o.cil(0.015, 0.015, 0.44, mat('metal', '#a9adb0'), s, 0.22, 0);
      o.tope(0, 0.1, 0.55, 0.5);
    });
  o.en(-6.4, 0, -2.6, 0, () => o.planta(1.2));
  o.en(-6.96, 1.7, 0.2, PI / 2, () =>
    o.cuadro(
      0.9,
      0.6,
      lamina(540, 360, (g, w, h) => {
        hoja(g, w, h, '#f4fbfb');
        g.fillStyle = '#0c6b74';
        g.fillRect(0, 0, w, 74);
        letra(g, 'Lavate las manos', w / 2, 40, 44, '#fff', '700', 'center');
        for (let i = 0; i < 6; i++) {
          g.fillStyle = '#cfe6e8';
          g.beginPath();
          g.arc(100 + (i % 3) * 170, 150 + ((i / 3) | 0) * 130, 46, 0, 7);
          g.fill();
          letra(g, String(i + 1), 100 + (i % 3) * 170, 152 + ((i / 3) | 0) * 130, 44, '#0c6b74', '700', 'center');
        }
      }),
    ),
  );
  // rack de sistemas a la vista, detrás de un tabique
  o.en(3.4, 0, -2.7, 0, () => o.rack(9, true, 1.7));
  o.en(1, 0, -2.75, 0, () => {
    o.mesa(1.1, 0.6, 0.74, mat('tabla', '#d9c7a8', 1.2));
    o.en(0, 0.757, -0.08, 0, () =>
      o.pantalla(P('Sistemas', ['Servidor de historias: bien', 'Copias: disco 1, nube, disco 2', 'Terapia: conectada', 'Alertas: 0'])),
    );
    o.en(0, 0.757, 0.16, 0, () => o.teclado());
  });
  // la cama de Osvaldo
  const ex = 5.4,
    bl = mat('plastico', '#e8ecee'),
    cr = mat('metal', '#b9bec2');
  o.en(ex, 0, -1.4, 0, () => {
    o.caja(0.95, 0.16, 2.05, bl, 0, 0.5, 0, {bisel: 0.04});
    o.caja(0.9, 0.16, 1.95, mat('tela', '#ffffff', 0.4), 0, 0.64, 0, {bisel: 0.06});
    o.caja(1, 0.8, 0.06, bl, 0, 0.75, -1.05, {bisel: 0.03});
    o.caja(1, 0.5, 0.05, bl, 0, 0.62, 1.05, {bisel: 0.03});
    o.caja(0.96, 0.05, 1.25, mat('tela', '#8fb7c4', 0.4), 0, 0.73, 0.38, {bisel: 0.02});
    o.caja(0.84, 0.3, 1.34, mat('tela', '#a9c8d2', 0.4), 0, 0.91, 0.36, {bisel: 0.13});
    o.caja(0.82, 0.07, 0.2, mat('tela', '#ffffff', 0.4), 0, 1.035, -0.2, {bisel: 0.032});
    o.caja(0.6, 0.14, 0.4, mat('tela', '#ffffff', 0.3), 0, 0.78, -0.74, {bisel: 0.06});
    for (const a of [-1, 1]) {
      for (const b of [-1, 1]) {
        o.cil(0.02, 0.02, 0.4, cr, a * 0.4, 0.24, b * 0.85);
        o.cil(0.06, 0.06, 0.04, mat('mate', '#1b1d1f'), a * 0.4, 0.06, b * 0.85, {rz: PI / 2});
      }
      o.tubo(
        [
          [a * 0.5, 0.55, -0.7],
          [a * 0.5, 0.95, -0.65],
          [a * 0.5, 0.95, 0.1],
          [a * 0.5, 0.55, 0.15],
        ],
        0.014,
        cr,
      );
    }
    o.tope(0, 0, 1.05, 2.15);
  });
  const mon = lamina(
    420,
    300,
    (g, w, h) => {
      g.fillStyle = '#04080a';
      g.fillRect(0, 0, w, h);
    },
    1.4,
  );
  o.en(ex + 0.95, 0, -2.3, -0.5, () => {
    o.cil(0.02, 0.02, 1.4, cr, 0, 0.7, 0);
    o.cil(0.22, 0.24, 0.04, mat('mate', '#33383d'), 0, 0.04, 0);
    o.caja(0.4, 0.3, 0.14, mat('plastico', '#d9dee0'), 0, 1.45, 0, {bisel: 0.03});
    o.placa(0.34, 0.24, mon, 0, 1.45, 0.072);
    o.tope(0, 0, 0.35, 0.35);
  });
  const on = [],
    ec = (x) => {
      const f = x % 1;
      return Math.exp(-((f - 0.3) ** 2) / 0.0004) * 1 - Math.exp(-((f - 0.34) ** 2) / 0.0004) * 0.35 + Math.exp(-((f - 0.55) ** 2) / 0.004) * 0.22;
    };
  let pa = 0;
  o.vivos.push((dt, t) => {
    pa -= dt;
    if (pa > 0) return;
    pa = 0.1;
    mon.userData.re((g, w, h) => {
      g.fillStyle = '#04080a';
      g.fillRect(0, 0, w, h);
      g.lineWidth = 3;
      [
        ['#59f08e', 70, 1.15, 42],
        ['#5ac8ff', 150, 1.15, 20],
        ['#ffd34a', 225, 0.3, 16],
      ].forEach(([c, y, v, a], j) => {
        g.strokeStyle = c;
        g.beginPath();
        for (let x = 0; x < 290; x += 3) {
          const q = t * v + (x / 130) * v;
          g.lineTo(x + 8, y - (j < 1 ? ec(q) : Math.sin(q * 6.28) * 0.5) * a);
        }
        g.stroke();
      });
      letra(g, '72', 400, 62, 62, '#59f08e', '700', 'right');
      letra(g, '97', 400, 145, 50, '#5ac8ff', '700', 'right');
      letra(g, '16', 400, 225, 44, '#ffd34a', '700', 'right');
    });
  });
  o.en(ex - 0.95, 0, -2.4, 0, () => {
    o.cil(0.012, 0.012, 1.9, cr, 0, 0.95, 0);
    o.caja(0.14, 0.22, 0.05, mat('vidrio', '#dfeef2', 1, {roughness: 0.15}), 0.06, 1.7, 0, {bisel: 0.02});
    o.tubo(
      [
        [0.06, 1.58, 0],
        [0.12, 1.2, 0.1],
        [0.5, 0.9, 0.5],
      ],
      0.004,
      mat('plastico', '#cfe2e8'),
    );
    o.cil(0.16, 0.18, 0.03, mat('mate', '#33383d'), 0, 0.03, 0);
  });
  o.en(ex + 1.05, 0, -0.5, -PI / 2, () => o.silla('#3a6f7c', false));
  for (let k = 0; k < 14; k++) o.caja(0.17, 2.1, 0.025, mat('tela', '#a9cdd3', 0.3), 4.05 + 0.02 * (k % 2), 1.35, -3.05 + k * 0.165, {ry: k % 2 ? 0.5 : -0.5});
  o.caja(0.03, 0.03, 2.5, cr, 4.05, 2.42, -1.95);
  o.en(6.6, 0, 2.3, PI, () => {
    o.caja(0.6, 0.85, 0.5, bl, 0, 0.5, 0);
    for (let j = 0; j < 3; j++) o.caja(0.52, 0.2, 0.02, mat('plastico', '#7fa9b8'), 0, 0.28 + j * 0.25, 0.26);
    o.tope(0, 0, 0.6, 0.5);
  });
  o.en(-6.1, 0, 1.1, PI / 2 + 0.3, () => {
    o.modelo('wheelchair_01');
    o.tope(0, 0, 0.8, 1);
  });
  o.modelo('korean_fire_extinguisher_01', 5.4, 0, 2.95, PI);
  o.modelo('wall_clock', -0.1, 2.35, -3.13, 0, {s: 1.1});
  o.modelo('potted_plant_04', -3.2, 1.1, -1.2, 0, {s: 1.3});
  o.modelo('medical_box', 6.6, 0.93, 2.3, PI, {s: 0.8});
  tubos(o, [-4.6, -0.8, 3, 5.8], [0.1], 3, dia ? '#ffffff' : '#e8f3ff', 4);
  amb(o, dia ? '#f4faff' : '#dce8f0', '#8b9698', dia ? 1.05 : 0.75);
  if (dia) sol(o, '#fff0d4', 3.5, [8, 6, -10], [3, 0, 0], 8);
  else foco(o, '#eef6ff', 28, [1, 2.9, 1.2], [0.6, 0, -0.6], 1.3, 18);
  for (const x of [-4.4, 0.6, 5.2]) o.luz('#eaf4ff', dia ? 6 : 8, x, 2.5, 0.4, 8);
  if (mal) {
    const l = o.luz('#ff3324', 4, -1.9, 1.3, -2.4, 6);
    o.vivos.push((dt, t) => {
      l.intensity = 3 + Math.sin(t * 3) * 1.6;
    });
  }
  return {
    o,
    puntos: {recepcion: [-1.6, -0.35], sistemas: [1, -2.05], osvaldo: [4.55, -0.75], puerta: [-5.2, 2.3], rack: [3.3, -1.9], espera: [-2.2, 1.7]},
    medio: [0, 1.6, 0.4],
  };
}
