import {comprueba, E, panel, varias} from './base.js';

// Capítulo 7. Cerrar la puerta por la que entraron, sin dejar afuera al técnico que la necesita.
const CAMBIOS = [
  ['clave', 'Clave nueva y larga', 'En lugar de la de fábrica'],
  ['vpn', 'Entrar solo por la VPN', 'Un túnel cifrado: desde afuera no se ve ninguna puerta'],
  ['doble', 'Pedir un código del celular', 'Además de la clave'],
  ['puerto', 'Cambiar el número de puerto', 'La misma puerta, en otro lugar'],
  ['cerrar', 'Sacar el acceso remoto', 'Nadie entra desde afuera'],
];
/** Quién entra con estos cambios: [quién, qué le pasó, si está bien]. */
export const ataques = (p) => {
  const no = p.has('cerrar');
  const casos = [
    ['La técnica de guardia entra desde su casa', !no, 1],
    ['Alguien de adentro prueba la clave de fábrica', !p.has('clave') && !no, 0],
    ['Una máquina prueba puertas por todo internet', !p.has('vpn') && !no, 0],
    ['Alguien le robó la clave a un empleado', !p.has('doble') && !no, 0],
  ];
  return casos.map(([t, entra, debe]) => [t, entra ? (debe ? 'entra' : 'llega') : 'no pasa', entra === !!debe]);
};

export async function acceso(J) {
  const P = panel(J, 'Cerrar la puerta', 'Ya sabés por dónde entraron. Antes de hablar, cerralo. Tenés tiempo para tres cambios.', [
    'La técnica de guardia tiene que poder entrar de noche. Cerrar todo no es una solución.',
    'Pensá en cada ataque por separado: una clave conocida, una puerta a la vista, una clave robada.',
    'Clave nueva, entrar por la VPN y el código del celular. Cambiar el puerto solo esconde un rato.',
  ]);
  const V = varias(J, P, CAMBIOS, {max: 3, lleno: 'Son tres cambios como mucho. Sacá uno para poner otro.'}),
    bot = E('<div class="bot"><button class="pri">Probar cuatro entradas</button></div>'),
    lista = E('<ul class="pruebas"></ul>'),
    b = bot.firstChild;
  P.c.append(V.caja, bot, lista);
  let errores = 0;
  await new Promise((ok) => {
    b.onclick = async () => {
      b.disabled = true;
      const r = ataques(V.puestas);
      await comprueba(J, lista, r);
      const mal = r.findIndex((x) => !x[2]);
      if (mal < 0) {
        V.traba();
        P.dice('Tres cerrojos distintos. Si uno falla, quedan los otros dos: eso es defensa en capas.', 'bien');
        return ok();
      }
      errores++;
      b.disabled = false;
      P.dice(
        [
          'La técnica quedó afuera. La próxima falla de madrugada, nadie llega a tiempo.',
          'La clave de fábrica sigue ahí. Es la misma con la que entraron el viernes.',
          'La puerta todavía se ve desde internet. Hay máquinas que prueban todos los números, todo el día.',
          'Con la clave robada alcanza para entrar. Falta algo que el ladrón no tenga.',
        ][mal],
        'mal',
      );
    };
    P.solucion(() => {
      V.toca(['clave', 'vpn', 'doble']);
      b.click();
    });
  });
  await P.sigue('Ir a hablar');
  return {errores};
}
