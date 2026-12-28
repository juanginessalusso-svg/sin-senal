import {E, espera, panel} from './base.js';

// Capítulo 2. Reconocer una red: qué equipos hay, qué hace cada uno y qué puertos atienden.
const EQUIPOS = [
  ['10.20.0.1', 'MikroTik', [['53', 'DNS'], ['80', 'página: "Entrar al router"']], 'router'],
  ['10.20.0.9', 'HP', [['80', 'página: "Tinta: 34 %"'], ['9100', 'impresión']]],
  ['10.20.0.12', 'Dell', [['80', 'página: "Sistema de notas"'], ['3306', 'base de datos']], 'notas'],
  ['10.20.0.15', 'Hikvision', [['80', 'página: "Cámara de la entrada"'], ['554', 'video']]],
  ['10.20.0.20', 'Ubiquiti', [['22', 'consola']]],
  ['10.20.0.31', 'Samsung', []],
  ['10.20.0.44', 'Lenovo', [['445', 'carpetas compartidas']]],
];

export async function escanear(J) {
  const P = panel(J, 'Qué hay en esta red', 'La netbook ya está enchufada. Primero, mirá quién más está conectado.', [
    'Tocá un equipo para ver qué puertos atiende. Un puerto es como el interno de un teléfono: detrás de cada número hay un programa.',
    'La puerta de enlace es el equipo por el que se sale a otras redes. Está escrita en tu propia conexión.',
    'El 80 es una página web y es normal que se vea. Una base de datos no debería atender a cualquiera.',
  ]);
  P.c.append(
    E(`<div class="escaner"><pre>mi dirección       10.20.0.37 /24
puerta de enlace   10.20.0.1</pre>
      <div class="bot"><button class="pri">Escanear la red</button></div>
      <div class="barra" hidden><i style="width:0"></i></div>
      <h3 class="pregunta" hidden></h3><div class="hallados"></div></div>`),
  );
  const boton = P.c.querySelector('.pri'),
    barra = P.c.querySelector('.barra'),
    pre = P.c.querySelector('.pregunta'),
    lista = P.c.querySelector('.hallados');
  let paso = 0;
  let errores = 0;
  let fin;
  const listo = new Promise((ok) => (fin = ok));
  const PASOS = [
    ['1 de 3. ¿Cuál es el router de la escuela?', 'Ese. Todo lo que sale de la escuela pasa por ahí.'],
    ['2 de 3. ¿Qué equipo guarda las notas?', 'Encontrado. Y se llega desde cualquier enchufe de la escuela.'],
    ['3 de 3. En ese equipo, ¿qué puerto no debería estar abierto para todos?', 'El 3306 es la base de datos. Solo tendría que hablarle la página, desde adentro del mismo equipo.'],
  ];
  const avanza = () => {
    P.dice(PASOS[paso][1], 'bien');
    paso++;
    if (paso === 3) {
      pre.textContent = 'Ya tenés el mapa de la red.';
      lista.querySelectorAll('button').forEach((b) => (b.disabled = true));
      fin();
    } else pre.textContent = PASOS[paso][0];
  };
  const falla = (t) => {
    errores++;
    P.dice(t, 'mal');
  };
  const agrega = ([ip, marca, puertos, rol]) => {
    const f = E(`<div class="hallado"><button class="abre" aria-expanded="false"><b>${ip}</b><span>${marca}</span><em></em></button><div class="puertos" hidden></div></div>`),
      abre = f.querySelector('.abre'),
      caja = f.querySelector('.puertos');
    f.dataset.rol = rol || '';
    f.querySelector('em').textContent = puertos.length ? 'atiende' : 'no atiende a nadie';
    for (const [n, que] of puertos) {
      const b = E(`<button data-n="${n}"><b>${n}</b> <span></span></button>`);
      b.querySelector('span').textContent = que;
      b.onclick = () => {
        J.son.toca();
        if (paso !== 2) return P.dice('Eso es lo que atiende en ese puerto. Para contestar, tocá "Es este".', 'ayuda');
        if (rol !== 'notas') return falla('Ese puerto es de otro equipo. Mirá el que guarda las notas.');
        if (n !== '3306') return falla('El 80 es la página donde se entra. Que se vea es normal.');
        b.classList.add('visto');
        avanza();
      };
      caja.append(b);
    }
    const este = E('<button class="este">Es este</button>');
    este.onclick = () => {
      if (paso > 1) return P.dice('Ahora hay que elegir un puerto, no un equipo.', 'ayuda');
      if (rol !== ['router', 'notas'][paso]) return falla(paso ? 'Ese no. Buscá una página que hable de notas.' : 'Ese no. Fijate en tu puerta de enlace, arriba.');
      f.classList.add('visto');
      avanza();
    };
    caja.append(este);
    abre.onclick = () => {
      const ve = caja.hidden;
      lista.querySelectorAll('.puertos').forEach((c) => (c.hidden = true));
      lista.querySelectorAll('.abre').forEach((c) => c.setAttribute('aria-expanded', 'false'));
      caja.hidden = !ve;
      abre.setAttribute('aria-expanded', ve);
      J.son.toca();
    };
    lista.append(f);
  };
  boton.onclick = async () => {
    boton.disabled = true;
    barra.hidden = false;
    let i = 0;
    for (let ip = 1; ip <= 254; ip += 6) {
      barra.firstChild.style.width = `${(ip / 254) * 100}%`;
      while (i < EQUIPOS.length && +EQUIPOS[i][0].split('.')[3] * 5 <= ip) {
        agrega(EQUIPOS[i++]);
        J.son.pip(600 + i * 60, 0.04, 0.04);
      }
      await espera(J.prueba ? 1 : 60);
    }
    while (i < EQUIPOS.length) agrega(EQUIPOS[i++]);
    barra.hidden = true;
    boton.parentElement.remove();
    P.c.querySelector('pre').hidden = false;
    pre.hidden = false;
    pre.textContent = PASOS[0][0];
    P.dice('Siete equipos. Tocá cada uno para ver qué atiende.');
  };
  P.solucion(async () => {
    boton.click();
    while (pre.hidden) await espera(20);
    lista.querySelector('[data-rol=router] .este').click();
    lista.querySelector('[data-rol=notas] .este').click();
    lista.querySelector('[data-n="3306"]').click();
  });
  await listo;
  await P.sigue('Escuchar el tráfico');
  return {errores};
}
