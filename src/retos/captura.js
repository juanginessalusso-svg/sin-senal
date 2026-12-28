import {E, cada, panel} from './base.js';

// Capítulo 2. Mirar lo que pasa por el cable: qué se lee y qué va cifrado.
const RUIDO = '8f 3a c1 07 e2 59 b4 1d 6e a0 92 fb 44 0c d7 38';
const PAQUETES = [
  ['10.20.0.31', 'todos', 'ARP', '¿Quién tiene la 10.20.0.1?', 'Pregunta quién usa esa dirección. Pasa todo el tiempo y no tiene nada secreto.'],
  ['10.20.0.44', '10.20.0.1', 'DNS', 'busca video.example', 'Se ve qué página buscó, pero no qué hizo ahí.'],
  ['10.20.0.44', '198.51.100.7', 'HTTPS', 'datos cifrados', RUIDO],
  ['10.20.0.12', '10.20.0.9', 'IMPRE', 'imprime boletines.pdf', 'Un trabajo de impresión.'],
  ['10.20.0.20', '10.20.0.1', 'DNS', 'busca hora.example', 'El wifi pone en hora su reloj.'],
  ['10.20.0.21', '10.20.0.12', 'HTTP', 'pide la página /', 'GET / HTTP/1.1\nHost: notas.escuela.example'],
  ['10.20.0.12', '10.20.0.21', 'HTTP', 'manda la página', 'HTTP/1.1 200 OK\n<h1>Sistema de notas</h1>'],
  ['10.20.0.44', '198.51.100.7', 'HTTPS', 'datos cifrados', RUIDO.split(' ').reverse().join(' ')],
  ['10.20.0.21', '10.20.0.12', 'HTTP', 'manda /entrar', 'POST /entrar HTTP/1.1\nHost: notas.escuela.example\n\nusuario=directora&clave=escuela1234', 'clave'],
  ['10.20.0.12', '10.20.0.21', 'HTTP', 'manda la página', 'HTTP/1.1 200 OK\n<h1>Notas de 4.º B</h1>'],
  ['10.20.0.31', '10.20.0.1', 'DNS', 'busca musica.example', 'Un celular buscando música.'],
  ['10.20.0.15', 'todos', 'ARP', '¿Quién tiene la 10.20.0.1?', 'La cámara de la entrada, preguntando por el router.'],
];

export async function captura(J) {
  const P = panel(J, 'Lo que pasa por el cable', 'Cada renglón es un paquete. En alguno viaja una clave que se puede leer. Encontralo.', [
    'HTTPS va cifrado: aunque lo abras, no se entiende. HTTP va sin cifrar.',
    'Filtrá por HTTP. Una página se pide con GET; lo que uno escribe se manda con POST.',
    'Es el que manda /entrar.',
  ]);
  const filtros = E('<div class="fichas"></div>'),
    l = E('<div class="registro paquetes"></div>'),
    ver = E('<pre class="contenido" hidden></pre>');
  P.c.append(filtros, l, ver);
  let filtro = 'todos';
  const filas = [];
  let encontro = false;
  let errores = 0;
  let fin;
  const listo = new Promise((ok) => (fin = ok));
  const tomar = E('<button class="pri" hidden>Acá viaja la clave</button>');
  P.c.append(tomar);
  let abierto = null;
  const pone = (p, i) => {
    const [de, a, tipo, que, cont] = p,
      b = E(`<button><span>${i + 1} · ${de} → <i>${a}</i> · <b>${tipo}</b></span><u></u></button>`);
    b.querySelector('u').textContent = que;
    b.hidden = filtro !== 'todos' && filtro !== tipo;
    b.onclick = () => {
      filas.forEach((f) => f.b.classList.toggle('visto', f.b === b));
      abierto = p;
      ver.hidden = false;
      ver.textContent = cont;
      tomar.hidden = encontro;
      J.son.toca();
    };
    l.append(b);
    filas.push({b, tipo, p});
  };
  for (const t of ['todos', 'HTTP', 'HTTPS', 'DNS', 'ARP']) {
    const b = E(`<button aria-pressed="${t === 'todos'}">${t}</button>`);
    b.onclick = () => {
      filtro = t;
      filtros.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      filas.forEach((f) => (f.b.hidden = t !== 'todos' && f.tipo !== t));
      J.son.toca();
    };
    filtros.append(b);
  }
  let i = 0;
  const para = cada(J, 420, () => {
    if (i < PAQUETES.length) {
      pone(PAQUETES[i], i);
      i++;
      if (filtro === 'todos' && !abierto) l.scrollTop = 1e5;
    } else para();
  });
  tomar.onclick = () => {
    if (abierto?.[5]) {
      encontro = true;
      tomar.remove();
      P.dice('Usuario "directora", clave "escuela1234". Escrita tal cual, para el que mire.', 'bien');
      pregunta();
    } else {
      errores++;
      P.dice(abierto[2] === 'HTTPS' ? 'Ese está cifrado: puede llevar una clave, pero nadie la puede leer.' : 'Ahí no hay ninguna clave. Leé el contenido.', 'mal');
    }
  };
  const pregunta = () => {
    const q = E('<div class="cartas uno porque"><h3 class="pregunta">¿Y por qué ves paquetes que no son para vos?</h3></div>');
    for (const [t, bien, d] of [
      ['Porque la netbook es muy potente', 0, 'La netbook solo lee lo que le llega. La cuestión es por qué le llega.'],
      ['Porque el aparato de la pared es un hub: repite todo por todos los enchufes', 1, 'Eso. Un switch manda cada paquete solo a su destino. Un hub viejo se lo grita a todos.'],
      ['Porque internet es pública', 0, 'Estos paquetes ni salieron de la escuela.'],
    ]) {
      const b = E('<button class="carta"><b></b></button>');
      b.firstChild.textContent = t;
      b.onclick = () => {
        if (!bien) {
          errores++;
          b.disabled = true;
          return P.dice(d, 'mal');
        }
        b.classList.add('ok');
        q.querySelectorAll('button').forEach((x) => (x.disabled = true));
        P.dice(d, 'bien');
        fin();
      };
      if (bien) b.dataset.bien = 1;
      q.append(b);
    }
    P.c.append(q);
    q.scrollIntoView({block: 'nearest'});
  };
  P.solucion(async () => {
    while (filas.length < PAQUETES.length) await new Promise((r) => setTimeout(r, 30));
    filas.find((f) => f.p[5]).b.click();
    tomar.click();
    P.c.querySelector('[data-bien]').click();
  });
  await listo;
  para();
  await P.sigue('Probar esa clave');
  return {errores};
}
