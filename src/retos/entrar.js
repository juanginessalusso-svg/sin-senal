import {comprueba, E, panel, varias} from './base.js';

// Capítulo 1. Entrar a un router viejo y cerrar las puertas que trae abiertas de fábrica.
const DATOS = [
  ['Mi dirección', '192.168.1.23', 'Esa es la de tu compu. El router es otro aparato.'],
  ['Puerta de enlace', '192.168.1.1', ''],
  ['Máscara', '255.255.255.0', 'Eso dice qué tan grande es la red. No es un aparato.'],
  ['DNS', '203.0.113.53', 'Ese traduce los nombres de las páginas, y está afuera de la casa.'],
];
const CLAVES = [
  ['12345678', 'Esa es la del wifi: sirve para entrar a la red, no para manejar el router.'],
  ['admin / admin', ''],
  ['Osvaldo / 1234', 'Clave incorrecta. ¿Miraste abajo del router?'],
];
const AJUSTES = [
  ['admin', 'Cambiar la clave del router', 'Ahora es la de fábrica'],
  ['wifi', 'Cambiar la clave del wifi', 'Ahora es 12345678'],
  ['afuera', 'Cerrar la entrada desde afuera', 'Ahora se maneja desde internet'],
  ['nombre', 'Esconder el nombre del wifi', 'Ahora se ve OSVALDO_CASA'],
  ['apagar', 'Apagar el wifi', 'Ahora está prendido'],
];
/** Quién entra con estos ajustes: [quién, qué le pasó, si está bien]. */
export const intentos = (p) => [
  ['Osvaldo se conecta con su celular', p.has('apagar') ? 'no hay wifi' : 'entra', !p.has('apagar')],
  ['Un vecino prueba 12345678', p.has('wifi') || p.has('apagar') ? 'no entra' : 'entra al wifi', p.has('wifi') || p.has('apagar')],
  ['Una visita abre el router y prueba admin', p.has('admin') ? 'no entra' : 'lo maneja', p.has('admin')],
  ['Alguien de otro país busca routers abiertos', p.has('afuera') ? 'no lo encuentra' : 'llega a la puerta', p.has('afuera')],
];

export async function entrar(J) {
  const P = panel(J, '¿Quién más puede entrar?', 'Este router se maneja desde una página propia. Entrá, y cerrá lo que esté abierto.', [
    'El router es la puerta por la que sale todo. En la compu figura con ese nombre: puerta de enlace.',
    'La clave de fábrica viene escrita en la etiqueta, y es la misma en miles de routers iguales.',
    'Alcanza con tres cambios: la clave del router, la del wifi y la entrada desde afuera.',
  ]);
  let errores = 0;
  const paso = (titulo, lista) =>
    new Promise((ok) => {
      const q = E('<div class="cartas uno"><h3 class="pregunta"></h3></div>');
      q.firstChild.textContent = titulo;
      for (const [t, d, no] of lista) {
        const b = E('<button class="carta"><b></b><small></small></button>');
        b.firstChild.textContent = t;
        b.lastChild.textContent = d;
        if (!no) b.dataset.bien = 1;
        b.onclick = () => {
          if (no) {
            errores++;
            b.disabled = true;
            return P.dice(no, 'mal');
          }
          J.son.bien();
          P.dice('');
          ok();
        };
        q.append(b);
      }
      P.c.replaceChildren(q);
      P.solucion(() => q.querySelector('[data-bien]').click());
    });
  await paso(
    'Tu compu dice esto de su conexión. ¿A qué dirección entrás para hablar con el router?',
    DATOS.map(([n, ip, no]) => [n, ip, no]),
  );
  await paso(
    'La página pide usuario y clave. En la etiqueta de abajo dice: "Usuario: admin. Clave: admin".',
    CLAVES.map(([c, no]) => [c, '', no]),
  );
  const V = varias(J, P, AJUSTES),
    lista = E('<ul class="pruebas"></ul>'),
    bot = E('<div class="bot"><button class="pri">Probar quién entra</button></div>');
  P.c.replaceChildren(E('<h3 class="pregunta">Estás adentro. Tan fácil como entraste vos, entra cualquiera. ¿Qué cambiás?</h3>'), V.caja, bot, lista);
  await new Promise((ok) => {
    bot.firstChild.onclick = async () => {
      bot.firstChild.disabled = true;
      const r = intentos(V.puestas);
      await comprueba(J, lista, r);
      const mal = r.findIndex((x) => !x[2]);
      if (mal < 0) {
        V.traba();
        P.dice(V.puestas.has('nombre') ? 'Cerrado. Lo de esconder el nombre no suma: con una app gratis se ve igual.' : 'Cerrado, y Osvaldo sigue navegando. Son tres puertas distintas, cada una con su llave.', 'bien');
        return ok();
      }
      errores++;
      bot.firstChild.disabled = false;
      P.dice(
        ['Muy seguro, y no lo puede usar nadie. Ni Osvaldo.', 'Entró al wifi con la clave que ya conoce media cuadra.', 'La clave de fábrica está en cualquier manual. Con eso te cambia todo.', 'La página del router se ve desde internet. Nadie de la casa necesita eso.'][mal],
        'mal',
      );
    };
    P.solucion(() => {
      V.toca(['admin', 'wifi', 'afuera']);
      bot.firstChild.click();
    });
  });
  await P.sigue('Anotar las claves en un papel');
  return {errores};
}
