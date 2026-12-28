// La cartelera del taller: todas las misiones, para jugarlas sueltas. Si sumás una, agregá su renglón acá.
// id: el nombre de la función. archivo: dónde está, si no se llama igual. autor: tu usuario de GitHub, sale en el juego.
import * as RETOS from './index.js';
import {cuenta} from '../cuenta.js';

export const REPO = 'https://github.com/juanginessalusso-svg/sin-senal';
const AUTOR = 'juanginessalusso-svg';

export const LISTA = [
  {id: 'fuente', nombre: 'Revivir el router', tema: 'Voltios, amperes y polaridad'},
  {id: 'cable', nombre: 'Armar la ficha', tema: 'El orden de los hilos, T568B'},
  {id: 'probador', nombre: 'El cajón de los cables malos', tema: 'Hilos cortados y cruzados', archivo: 'cable'},
  {id: 'conectar', nombre: 'Armar la red', tema: 'Módem, router y compu'},
  {id: 'entrar', nombre: '¿Quién más puede entrar?', tema: 'La clave de fábrica de un router'},
  {id: 'cobertura', nombre: 'Que llegue a las dos casas', tema: 'Dónde va el router'},
  {id: 'configurar', nombre: 'El router de don Julio', tema: 'Canal, direcciones y seguridad'},
  {id: 'escanear', nombre: 'Qué hay en esta red', tema: 'Escanear equipos y puertos'},
  {id: 'captura', nombre: 'Lo que pasa por el cable', tema: 'Leer paquetes: HTTP y HTTPS'},
  {id: 'cifrar', nombre: 'Ponerle candado', tema: 'Certificados y HTTPS'},
  {id: 'separar', nombre: 'Tres redes en un aparato', tema: 'VLAN'},
  {id: 'cortafuegos', nombre: 'Quién puede hablar con quién', tema: 'Reglas de un cortafuegos'},
  {id: 'permisos', nombre: 'Arreglar lo que rompiste', tema: 'Dar solo los permisos que hacen falta'},
  {id: 'clave', nombre: 'La clave nueva', tema: 'Claves largas y fáciles'},
  {id: 'fibra', nombre: '¿Dónde está el corte?', tema: 'Partir el problema al medio'},
  {id: 'fusion', nombre: 'Unir la fibra', tema: 'Pelar, limpiar, cortar y soldar'},
  {id: 'alta', nombre: 'Darlo de alta', tema: 'Alta de un cliente de fibra'},
  {id: 'calefon', nombre: 'El calefón que ataca', tema: 'Aparatos con wifi en una red aparte'},
  {id: 'macana', nombre: 'Un cambio de un segundito', tema: 'Mirar antes de apagar', archivo: 'consola'},
  {id: 'comparar', nombre: 'Qué cambió', tema: 'Causa y consecuencia'},
  {id: 'restaurar', nombre: '3.000 personas sin internet', tema: 'Leer el registro y arreglar por consola', archivo: 'consola'},
  {id: 'bateria', nombre: 'Llegar a la mañana', tema: 'Watts, horas y prioridades'},
  {id: 'rutas', nombre: 'Por dónde sale todo', tema: 'Enrutar: ancho y demora'},
  {id: 'tormenta', nombre: 'La cuadrilla no se puede partir', tema: 'Qué se arregla primero'},
  {id: 'correo', nombre: 'El mail que abrió Nora', tema: 'Reconocer un mail falso'},
  {id: 'virus', nombre: 'Frenar el virus', tema: 'Cortar el contagio en una red'},
  {id: 'rastro', nombre: 'Quién contagió a quién', tema: 'Seguir un virus por la red'},
  {id: 'procesos', nombre: 'Limpiar una máquina', tema: 'Encontrar el programa que sobra', con: [0]},
  {id: 'copias', nombre: '¿De dónde volvemos?', tema: 'Elegir una copia que sirva'},
  {id: 'registros', nombre: 'Qué pasó de verdad', tema: 'Leer un registro'},
  {id: 'acceso', nombre: 'Cerrar la puerta', tema: 'VPN, dos pasos y defensa en capas'},
];

export const codigo = (m) => `${REPO}/blob/main/src/retos/${m.archivo || m.id}.js`;
export const autor = (m) => m.autor || AUTOR;

/** Las misiones, pero avisándole al juego cuál se está jugando: así la hoja puede mostrar de quién es y dónde está su código. */
export const R = Object.fromEntries(
  Object.entries(RETOS).map(([id, fn]) => [
    id,
    async (J, ...resto) => {
      J.mision = LISTA.find((m) => m.id === id);
      try {
        cuenta(`empieza-mision-${id}`);
        const r = await fn(J, ...resto);
        cuenta(`termina-mision-${id}`);
        return r;
      } finally {
        J.mision = null;
      }
    },
  ]),
);
