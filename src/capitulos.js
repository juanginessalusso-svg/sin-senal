// La historia. Cada capítulo es una función que cuenta, deja caminar y propone misiones.
// Frases: [quién, texto, ánimo, opciones]. Ánimos: neutral, relaxed, nervous, sad, angry.
import {pieza, taller, escuela, calle, servidores, hospital} from './lugares.js';
import {R} from './retos/lista.js';
import {PointLight} from 'three';

const PI = Math.PI;
const LETRA = '"Segoe UI",system-ui,sans-serif';
const TARDE = {tinte: '#fff6ec', sat: 0.96, exp: 1.05};
const NOCHE = {tinte: '#e6ecff', sat: 0.95, exp: 1.15, bloom: 0.32};
const CAMA = {
  cam: [
    [4.85, 1.62, -1.25],
    [5.4, 0.92, -1.98],
  ],
};

export const CAPS = [
  ['El router de la basura', '12 años'],
  ['La clave en el monitor', '16 años'],
  ['El nuevo', '22 años'],
  ['La macana', '22 años'],
  ['La tormenta', '24 años'],
  ['Viernes a la noche', '25 años'],
  ['Lunes', '25 años'],
];

function acuesta(p) {
  p.fijo = true;
  p.rotation.order = 'YXZ';
  p.rotation.x = -PI / 2;
  p.position.set(5.4, 0.85, -0.42);
  p.meta = 0;
  p.acostado = true;
}
const cierra = async (J) => {
  J.finCharla();
  await J.espera(500);
};

async function capitulo1(J) {
  await J.lugar(pieza, {}, {aspecto: TARDE, amb: 'pieza', musica: [130.8, 196, 329.6]});
  await J.yo('teo12', -0.3, 0.6, PI);
  await J.persona('silvia', 1.6, 1, -PI / 2);
  await J.listo();
  await J.titulo('Capítulo 1', 'El router de la basura', 'Teo, 12 años');
  await J.charla([
    ['silvia', 'Teo, no me pongas esa cara. Este mes tampoco llegamos con internet.', 'sad'],
    ['teo12', 'Pero ma, la tarea la mandan por ahí. Soy el único que no la entrega.', 'nervous'],
    ['silvia', 'Ya sé, mi amor. El lunes voy y hablo con la maestra.', 'relaxed'],
  ]);
  const m = await J.elige('¿Qué le decís del router que encontraste?', [
    ['Contarle la verdad', 'verdad', '"Lo saqué de la basura. Creo que lo puedo arreglar"'],
    ['Esconderlo', 'esconde', '"Nada, ma. No importa"'],
  ]);
  J.f.c1 = m === 'verdad';
  if (J.f.c1) {
    await J.charla([
      ['teo12', 'Encontré un router en la basura. Creo que lo puedo arreglar.', 'relaxed'],
      ['silvia', '¿De la basura? Ay, Teo. Bueno, pero no me quemes la casa.', 'relaxed'],
      ['silvia', 'En la caja de tu papá hay cables. Fijate ahí.', 'neutral'],
    ]);
  } else {
    await J.charla([
      ['teo12', 'Nada, ma. No importa.', 'sad'],
      ['silvia', 'Conozco esa voz. Cuando quieras, me contás.', 'neutral'],
    ]);
  }
  J.finCharla();

  await J.busca('Buscá con qué darle corriente al router', [
    {
      p: [1.15, 1.75],
      t: 'Abrir la caja',
      hace: 'crouch_idle',
      fn: () => J.di('teo12', 'Esta es la de la guitarra. Y acá hay otra, sin etiqueta.', {gesto: 'neutral'}),
    },
    {
      p: [-1.75, 0.45],
      t: 'Revisar el estante',
      hace: 'work_mid',
      fn: () => J.di('teo12', 'La de la luz de emergencia. Total, nunca anduvo.', {gesto: 'relaxed'}),
    },
    {
      p: [-1.45, 1.75],
      t: 'Mirar en el ropero',
      hace: 'work_mid',
      fn: () => J.di('teo12', 'El cargador del celular viejo. Con esto tengo cuatro.', {gesto: 'relaxed'}),
    },
  ]);
  await J.ve('router', 'Probar las fuentes', 'Volvé al escritorio con las cuatro', {hace: 'work_table', ms: 900});
  await R.fuente(J);
  await J.piensa('Se prende una luz. Después otra. Es la primera vez que Teo arregla algo que un grande había tirado.');
  await J.piensa('No tiene internet propio. Pero en la lista aparece uno: "OSVALDO_CASA". La clave es 12345678.');
  await J.piensa('Esa noche, Teo entrega la tarea. Y todas las que debía.');
  J.finCharla();
  J.son.golpe(240, 0.2, 0.4);
  await J.ve('puerta', 'Abrir la puerta', 'Alguien golpea la puerta');

  await J.lugar(taller, {}, {aspecto: TARDE, amb: 'pieza'});
  await J.yo('teo12', 0.3, 0.9, PI);
  await J.persona('osvaldo', 0.1, -0.75, 0);
  await J.listo();
  await J.charla([
    ['osvaldo', 'Así que vos sos el que se colgó de mi internet.', 'angry'],
    ['teo12', 'Perdón. No bajé nada raro. Era para la tarea.', 'nervous'],
    [
      'osvaldo',
      'Cuarenta años trabajé en teléfonos, pibe. ¿Sabés cuántos se engancharon de una línea mía? Cientos. ¿Sabés cuántos me pidieron que les enseñe? Ninguno.',
      'neutral',
    ],
    ['osvaldo', 'Si la vas a usar, aprendé cómo funciona. Agarrá ese cable.', 'relaxed'],
  ]);
  J.finCharla();
  J.camina('osvaldo', 1.25, -0.7, {ry: -0.9});
  await J.ve('mesa', 'Armar el cable', 'Acercate a la mesa de Osvaldo', {r: 1.3, hace: 'work_table', ms: 900});
  await R.cable(J);
  await J.charla([
    ['osvaldo', 'Mirá vos. Te salió derecho a la primera.', 'relaxed'],
    ['osvaldo', 'Ahora lo difícil. En el estante tengo un cajón de cables que no andan. Decime por qué no andan.', 'neutral'],
  ]);
  J.finCharla();
  await J.ve([1.9, -0.45], 'Agarrar el cajón', 'Buscá el cajón en el estante', {hace: 'crouch_idle'});
  await R.probador(J);
  await J.charla([
    ['osvaldo', 'Tres de tres. Yo a tu edad los tiraba y compraba otro.', 'relaxed'],
    ['osvaldo', 'Ahora sí: traé ese router de la basura. Vamos a armar una red entera, desde la pared hasta la compu.', 'neutral'],
  ]);
  J.finCharla();
  await J.ve('mesa', 'Conectar los equipos', 'Armá la red en la mesa', {r: 1.3, hace: 'work_table', ms: 900});
  await R.conectar(J);
  await J.piensa('Teo se había metido en la red de Osvaldo con una clave de ocho números. Si él pudo, puede cualquiera. Ahora le toca cerrarla.');
  J.finCharla();
  await R.entrar(J);
  await J.charla([
    ['teo12', '¿Y el wifi? En mi pieza se corta todo el tiempo.', 'neutral'],
    ['osvaldo', 'Porque está mal puesto. Vení. Vamos a hacer que llegue a las dos casas, y que tu mamá no se entere por la factura.', 'relaxed'],
  ]);
  J.finCharla();
  await J.ve('mesa', 'Mover el router', 'Buscale un buen lugar al router', {r: 1.3});
  await R.cobertura(J);
  await J.charla([
    ['teo12', '¡Anda! ¡Anda todo!', 'relaxed'],
    [
      'osvaldo',
      'Escuchame bien, porque esto no viene en ningún manual. Una red no son cables. Es gente. Cada lucecita de esas es alguien esperando algo.',
      'neutral',
    ],
    ['osvaldo', 'Y cuando te mandes una macana, que te vas a mandar, avisá. Siempre. El que avisa se equivoca una vez. El que se calla, dos.', 'neutral'],
  ]);
  await cierra(J);
}

async function capitulo2(J) {
  await J.lugar(escuela, {}, {aspecto: {tinte: '#ffefe4', sat: 0.98, exp: 1.25}, amb: 'noche', musica: [110, 164.8, 261.6]});
  await J.yo('teo16', 1.1, 0.9, PI);
  await J.listo();
  await J.titulo('Capítulo 2', 'La clave en el monitor', 'Teo, 16 años');
  await J.piensa('Ya es "el pibe de las compus". Le arregla el celular a medio curso. Hoy apostó que podía entrar al sistema de notas.');
  await J.piensa('La secretaría quedó abierta. No hay nadie. En la mochila trae una netbook y un cable.');
  J.finCharla();
  await J.ve([2.2, -0.62], 'Enchufar la netbook', 'Encontrá una boca de red en la secretaría', {hace: 'work_table', ms: 1500});
  await R.escanear(J);
  await J.piensa('El sistema de notas pide usuario y clave. Pero todo lo que entra y sale pasa por este cable.');
  J.finCharla();
  await R.captura(J);
  await J.ve('compu', 'Probar la clave', 'Entrá al sistema desde la otra computadora');
  await J.di('teo16', 'No puede ser. La clave está pegada en el monitor.', {gesto: 'relaxed'});
  await J.piensa('Una hora escuchando la red, y la misma clave estaba escrita en un papelito amarillo.');
  const q = await J.elige('Estás adentro. Se ven las notas de todo el curso.', [
    ['Sacar una foto y salir', 'foto', 'Para ganar la apuesta'],
    ['Dejar un aviso', 'aviso', 'Escribir: "Cambien esta clave, cualquiera entra"'],
    ['Subirte el 5 a un 7', 'nota', 'Nadie se va a dar cuenta'],
  ]);
  J.f.escuela = q;
  await J.piensa(
    {
      foto: 'Clic. La foto sale movida. Le tiemblan las manos.',
      aviso: 'Lo escribe en el mismo papelito. Le parece un buen gesto. No lo es tanto.',
      nota: 'Pone el 7. Lo mira. Se acuerda de Osvaldo y vuelve a poner el 5. Pero el sistema guarda los dos cambios, con hora.',
    }[q],
  );
  J.finCharla();
  J.son.golpe(300, 0.3, 0.3);
  await J.persona('directora', 1.8, 2.2, PI);
  await J.camina('directora', 0.7, 0.5);
  await J.charla([['directora', '¿Teo? ¿Qué estás haciendo ahí?', 'angry']]);
  const c = await J.elige('Te agarraron.', [
    ['Decir la verdad', 'verdad', '"Entré con la clave del papelito"'],
    ['Inventar algo', 'mentira', '"Estaba prendida, la iba a apagar"'],
  ]);
  J.f.c2 = c === 'verdad';
  if (J.f.c2) {
    await J.charla([
      ['teo16', 'Entré. Con la clave del papelito. Quería demostrar que podía.', 'sad'],
      ['directora', 'Poder, puede cualquiera. La puerta estaba abierta. La pregunta es por qué entraste vos.', 'neutral'],
      ['directora', 'Te voy a sancionar. Pero me lo dijiste en la cara, y eso también lo voy a escribir.', 'neutral'],
    ]);
  } else {
    await J.charla([
      ['teo16', 'Estaba prendida. La iba a apagar.', 'nervous'],
      ['directora', 'Teo, el sistema guarda quién hizo cada cosa y a qué hora. Te doy un minuto para pensar lo que acabás de decir.', 'angry'],
      ['teo16', 'Perdón. Entré yo.', 'sad'],
      ['directora', 'Casi te expulso por entrar. Casi te expulso de nuevo por mentirme.', 'angry'],
    ]);
  }
  await J.charla([
    ['directora', 'Tu mamá está afuera. No quiso pasar.', 'sad'],
    ['teo16', '¿Está enojada?', 'nervous'],
    ['directora', 'Está triste. Es peor. Vení, ayudame a arreglar esto. Ya que sabés tanto.', 'neutral'],
  ]);
  J.finCharla();
  await J.busca('Sacá las claves que están a la vista', [
    {p: 'compu', t: 'Despegar el papelito', hace: 'work_mid', fn: () => J.di('directora', 'Hace seis años que está ahí. Ya ni lo veía.', {gesto: 'sad'})},
    {
      p: [2.2, -0.62],
      t: 'Sacar el del teclado',
      hace: 'work_table',
      fn: () => J.di('teo16', 'Abajo del teclado es el segundo lugar donde se mira.', {gesto: 'relaxed'}),
    },
  ]);
  await J.ve('compu', 'Arreglar los permisos', 'Volvé a la computadora', {hace: 'work_table', ms: 800});
  await R.permisos(J);
  await J.charla([
    ['directora', '¿Y la clave nueva dónde la anoto?', 'neutral'],
    ['teo16', 'En ningún lado. Armemos una que se acuerde sola.', 'relaxed'],
  ]);
  await R.clave(J);
  await J.charla([
    ['directora', '¿Eso es una clave? Parece un poema malo.', 'relaxed'],
    ['teo16', 'Por eso se la va a acordar.', 'relaxed'],
    ['directora', 'Tenés talento, Teo. No lo gastes en entrar a lugares. Usalo para que no entren.', 'relaxed'],
  ]);
  J.finCharla();
  await J.piensa('Teo vuelve a enchufar la netbook y escucha. La clave nueva pasa por el cable, y se lee igual que la vieja.');
  J.finCharla();
  await R.cifrar(J);
  await J.charla([
    ['directora', 'Una última cosa. ¿Por qué se llegaba a las notas desde el aula?', 'neutral'],
    ['teo16', 'Porque están todas en la misma red. Con el aparato que ya tiene se pueden armar tres.', 'relaxed'],
  ]);
  J.finCharla();
  await J.ve('compu', 'Separar las redes', 'Entrá a configurar el aparato de la escuela', {hace: 'work_table', ms: 700});
  await R.separar(J);
  await J.piensa('Quedó tan bien separado que los docentes ya no pueden cargar notas. Falta una puerta, y decidir quién la cruza.');
  J.finCharla();
  await R.cortafuegos(J);
  await J.piensa('Silvia no le habla por tres semanas. Osvaldo tampoco lo reta. Le deja un cable cortado sobre la mesa, y una nota: "Arreglalo".');
  await cierra(J);
}

async function capitulo3(J) {
  await J.lugar(calle, {hora: 'dia'}, {aspecto: {tinte: '#fff8ee', sat: 1.04, exp: 0.92, bloom: 0.1}, amb: 'calle', musica: [146.8, 220, 370], reflejo: 0.75});
  await J.yo('teo', 6.6, -5.1, -PI / 2);
  await J.persona('rita', 5.2, -5, PI / 2);
  await J.persona('cliente', -4, -5, 0.4);
  await J.listo();
  await J.titulo('Capítulo 3', 'El nuevo', 'Teo, 22 años. Primer día en Red del Sur');
  await J.charla([
    ['rita', '¿Vos sos el nuevo? Rita. Regla uno: antes de subir, mirá los cables de luz. Regla dos: antes de tocar, medí.', 'neutral'],
    ['teo', '¿Y la regla tres?', 'relaxed'],
    ['rita', 'El café lo paga el nuevo. Andá a hablar con el vecino, que hace dos días que no tiene internet y está que muerde.', 'relaxed'],
  ]);
  J.finCharla();
  await J.ve('cliente', 'Hablar con don Julio', 'Hablá con el vecino enojado');
  await J.charla([['cliente', '¡Dos días! ¡Dos días llamando y me atiende una máquina!', 'angry']]);
  const r = await J.elige('Don Julio espera una respuesta.', [
    ['Escucharlo primero', 'escucha', '"Tiene razón. Cuénteme qué ve en el aparato"'],
    ['Prometerle algo', 'promete', '"En diez minutos lo tiene andando"'],
    ['Defender a la empresa', 'defiende', '"Hay mucha gente antes que usted"'],
  ]);
  J.f.julio = r;
  if (r === 'escucha') {
    await J.charla([
      ['teo', 'Tiene razón. Cuénteme qué ve en el aparato.', 'relaxed'],
      ['cliente', 'Una lucecita roja. Mi nieta vive afuera, ¿sabe? Los domingos la veo por ahí. Es lo único que miro.', 'sad'],
    ]);
  } else if (r === 'promete') {
    await J.charla([
      ['teo', 'En diez minutos lo tiene andando.', 'nervous'],
      ['cliente', 'Eso me dijo el anterior. El anterior al anterior también.', 'angry'],
    ]);
  } else {
    await J.charla([
      ['teo', 'Hay mucha gente antes que usted.', 'neutral'],
      ['cliente', 'Hace treinta años que pago todos los meses. ¿Sabe cuántas veces llegué tarde? Ninguna.', 'angry'],
    ]);
  }
  await J.charla([['teo', 'Luz roja: no le llega la fibra. Vamos a buscar dónde se corta.', 'neutral']]);
  J.finCharla();
  await J.busca('Mirá la cuadra antes de subir', [
    {p: 'poste1', t: 'Mirar el poste', fn: () => J.di('teo', 'Este está sano. El cable baja bien hasta la casa.', {gesto: 'neutral'})},
    {
      p: 'camioneta',
      t: 'Buscar el medidor',
      hace: 'work_mid',
      fn: () => J.di('rita', 'El medidor es ese. Tratalo como a tu madre: sale más caro que la camioneta.', {gesto: 'relaxed'}),
    },
  ]);
  await J.ve('caja', 'Empezar a medir', 'Andá al poste de la escalera', {hace: 'work_mid', ms: 900});
  await R.fibra(J);
  await J.charla([
    ['rita', 'Ahí está. La mordió una rata. O la enganchó un camión. O las dos cosas.', 'relaxed', {plano: true}],
    ['rita', 'Dale, subí. Yo te tengo la escalera. Y no la toques con los dedos.', 'neutral'],
  ]);
  J.finCharla();
  await R.fusion(J);
  await J.camina('rita', 5.2, -4.4);
  await J.charla([
    ['rita', 'Prolijo. ¿Quién te enseñó?', 'relaxed'],
    ['teo', 'Un vecino. Telefónico, jubilado.', 'relaxed'],
    ['rita', 'Se nota. Los de antes no dejaban una unión fea ni aunque nadie la viera.', 'relaxed'],
  ]);
  J.finCharla();
  await J.ve('cliente', 'Avisarle a don Julio', 'Contale que ya anda');
  await J.charla([['cliente', '¡Verde! ¡Está verde! Pare que la llamo. Quédese, así la saluda.', 'relaxed']]);
  await J.charla([['teo', 'Deme dos minutos, don Julio. El router es nuevo y falta configurarlo.', 'relaxed']]);
  J.finCharla();
  await R.alta(J);
  await R.configurar(J);
  await J.hace('cell_phone_talk_01', 2600, 'cliente');
  await J.piensa('En la pantalla aparece una nena con un gorro de lana. Teo se acuerda: cada lucecita es alguien esperando algo.');
  J.finCharla();

  await J.lugar(calle, {hora: 'dia'}, {aspecto: {tinte: '#fff8ee', sat: 1.04, exp: 0.92, bloom: 0.1}, amb: 'calle', musica: [146.8, 220, 370], reflejo: 0.75});
  await J.yo('teo', -1.6, -5, -PI / 2);
  await J.persona('cliente', -4, -5, PI / 2);
  await J.listo();
  await J.piensa('Dos meses después. Don Julio llama de nuevo, y esta vez pide por Teo.');
  await J.charla([
    ['cliente', 'Mi nieta me regaló un calefón que se maneja con el celular. Desde el martes me baño con agua fría.', 'sad'],
    ['teo', '¿Se rompió?', 'neutral'],
    ['cliente', 'Se apaga solo. Y me llegó un aviso de ustedes: que desde mi casa están atacando a un banco. ¡Yo! ¡Con el calefón!', 'angry'],
    ['teo', 'Le creo, don Julio. Vamos a ver con quién habla ese calefón.', 'relaxed'],
  ]);
  J.finCharla();
  await J.ve('cliente', 'Revisar la red de la casa', 'Mirá qué hacen los aparatos de don Julio');
  await R.calefon(J);
  await J.charla([
    ['cliente', '¿Y la próxima me ataca la heladera?', 'neutral'],
    ['teo', 'Puede ser. Pero ahora está en su pieza, y con la puerta cerrada.', 'relaxed'],
  ]);
  await cierra(J);
}

const tablero = (L, caido) =>
  L.o.pantallas.tab.userData.re((g, w, h) => {
    g.fillStyle = '#071018';
    g.fillRect(0, 0, w, h);
    g.textBaseline = 'middle';
    g.font = `700 54px ${LETRA}`;
    g.fillStyle = caido ? '#ff5a4a' : '#59f08e';
    g.fillText(caido ? '3.000 CLIENTES SIN SERVICIO' : 'TODO EN ORDEN', 48, 66);
    ['Barrio norte', 'Barrio sur', 'Centro', 'Salida a internet'].forEach((t, i) => {
      g.fillStyle = '#c8d6e2';
      g.font = `600 38px ${LETRA}`;
      g.fillText(t, 48, 166 + i * 96);
      for (let k = 0; k < 40; k++) {
        const roto = caido && i < 3 && k > 24;
        const a = roto ? 3 : 14 + Math.abs(Math.sin(k * 0.7 + i * 2) + Math.sin(k * 0.23 + i)) * 24;
        g.fillStyle = roto ? '#ff5a4a' : '#2aa36b';
        g.fillRect(430 + k * 13.5, 192 + i * 96 - a, 9, a);
      }
    });
  });

async function capitulo4(J) {
  const L = await J.lugar(servidores, {}, {aspecto: NOCHE, amb: 'sala', musica: [98, 146.8, 233]});
  tablero(L, false);
  await J.yo('teo', 1.6, 1.9, -2.4);
  await J.listo();
  await J.titulo('Capítulo 4', 'La macana', 'Tres meses después. 23:04');
  await J.piensa('Primera guardia solo. Todo zumba parejo. Osvaldo diría que está todo bien: cuando algo anda mal, suena distinto.');
  J.finCharla();
  await J.busca('Hacé la ronda de la guardia', [
    {p: 'tablero', t: 'Mirar el tablero', fn: () => J.di('teo', 'Todo en orden. Tres mil personas mirando series.', {gesto: 'relaxed'})},
    {p: 'racks', t: 'Revisar los equipos', hace: 'work_mid', fn: () => J.di('teo', 'La copia automática se guardó a las ocho. Bien.', {gesto: 'neutral'})},
  ]);
  await J.piensa('En la consola hay un papelito de Ramiro, el dueño: "Apagar el kiosco que se dio de baja. Puerto 1/3. Un segundito".');
  J.finCharla();
  await J.ve('consola', 'Usar la consola', 'Hacé el cambio que pidió Ramiro', {hace: 'work_table', ms: 800});
  await R.macana(J);
  tablero(L, true);
  J.son.mal();
  const roja = new PointLight('#ff3a2a', 5, 7);
  roja.position.set(3.1, 2.5, 0.2);
  L.o.g.add(roja);
  await J.piensa('El tablero se pone rojo. Los teléfonos empiezan a sonar todos juntos.');
  J.finCharla();
  await J.ve('tablero', 'Mirar el tablero', 'Fijate qué se cayó');
  J.hace('cell_phone_talk_01', 2600);
  await J.piensa('Atiende uno. Es don Julio. Es domingo.');
  await J.piensa('"Pibe, se me cortó en la mitad. La nena se quedó hablando sola."');
  J.finCharla();
  await J.ve('consola', 'Comparar con la copia', 'Volvé a la consola', {hace: 'work_table', ms: 500});
  await R.comparar(J);
  const r = await R.restaurar(J);
  J.f.min = r.min;
  tablero(L, false);
  roja.intensity = 0;
  J.son.golpe(260, 0.3, 0.3);
  await J.persona('ramiro', 2.4, 2.3, PI + 0.4);
  await J.camina('ramiro', 0.9, 1.3);
  await J.charla([['ramiro', 'Me llamó hasta el intendente. ¿Qué pasó?', 'angry']]);
  const d = await J.elige('Nadie te vio. En el registro está tu usuario, pero Ramiro no sabe leerlo.', [
    ['"Fui yo"', 'yo', 'Contar todo, también lo del papel'],
    ['"Se cortó la salida"', 'mentira', 'Echarle la culpa a otro'],
    ['"No sé, volvió solo"', 'calla', 'Dejarlo pasar'],
  ]);
  J.f.c4 = d === 'yo';
  if (J.f.c4) {
    await J.charla([
      ['teo', 'Fui yo. Hice el cambio solo, sin que nadie lo revise. Lo arreglé, y anoté todo.', 'sad'],
      ['ramiro', '¿Y me lo decís así?', 'neutral'],
      ['teo', 'Prefiero que se entere por mí. Además el papel tenía mal el número. Hay que revisar entre dos, siempre.', 'neutral'],
      ['ramiro', 'El papel lo escribí yo. Bueno. Mañana me explicás eso de revisar entre dos.', 'relaxed'],
    ]);
  } else {
    if (d === 'mentira') await J.charla([['teo', 'Se cortó la salida. Fue el proveedor.', 'nervous']]);
    else await J.charla([['teo', 'No sé. Volvió solo.', 'nervous']]);
    await J.charla([['ramiro', 'Qué raro. Bueno, mientras ande. Andá a dormir.', 'neutral']]);
  }
  await J.piensa(J.f.c4 ? 'Esa noche duerme. Poco, pero duerme.' : 'El que avisa se equivoca una vez. El que se calla, dos. Teo no duerme.');
  await cierra(J);
}

async function capitulo5(J) {
  await J.lugar(
    calle,
    {hora: 'noche', lluvia: true, sinLuz: true},
    {aspecto: {tinte: '#dfe8ff', sat: 0.95, exp: 1.7, bloom: 0.25}, amb: 'lluvia', musica: [87.3, 130.8, 207.6], reflejo: 0.8},
  );
  await J.yo('teo', 6.4, -4.9, -PI / 2);
  await J.persona('rita', 4.9, -5, PI / 2);
  await J.listo();
  await J.titulo('Capítulo 5', 'La tormenta', 'Teo, 24 años. 22:00');
  await J.charla([
    ['rita', '¡Se cayó todo! Dos postes, la troncal y media ciudad sin luz. Y somos nosotros dos.', 'nervous'],
    ['teo', '¿El hospital?', 'nervous'],
    ['rita', 'Con baterías. Cuatro horas. Y Ramiro quiere que vayamos primero al campo de un amigo.', 'angry'],
    ['teo', 'Primero veamos qué quedó en pie acá.', 'neutral'],
  ]);
  J.finCharla();
  await J.busca('Revisá la cuadra bajo la lluvia', [
    {
      p: 'poste1',
      t: 'Mirar el poste',
      hace: 'work_mid',
      fn: () => J.di('teo', 'Aguantó. Pero el cable quedó tirante. Si pasa un camión, lo arranca.', {gesto: 'nervous'}),
    },
    {
      p: 'vecino',
      t: 'Golpear en lo de don Julio',
      fn: () => J.piensa('Don Julio abre con una linterna. Está bien. Les da dos bolsas de nailon para taparse y un termo.'),
    },
    {
      p: 'caja',
      t: 'Abrir el gabinete',
      hace: 'work_mid',
      fn: () => J.di('teo', 'Está a batería. Y hay un montón de cosas prendidas que no hacen falta.', {gesto: 'nervous'}),
    },
  ]);
  await J.ve('caja', 'Cuidar la batería', 'El gabinete tiene que llegar a la mañana', {hace: 'work_mid', ms: 700});
  await R.bateria(J);
  await J.piensa('El gabinete aguanta. Pero la fibra que sale de la ciudad está cortada: hay que mandar todo por otro lado.');
  J.finCharla();
  await R.rutas(J);
  await J.charla([
    ['rita', 'Listo acá. Ahora hay que elegir a dónde vamos. Y no nos va a dar la noche.', 'nervous'],
    ['teo', 'El que elige soy yo, ¿no?', 'nervous'],
    ['rita', 'Hoy sí. Yo manejo.', 'neutral'],
  ]);
  J.finCharla();
  await J.ve('camioneta', 'Abrir el mapa', 'Mirá el mapa en la camioneta');
  const r = await R.tormenta(J);
  Object.assign(J.f, {hosp: r.hosp, osv: r.osv, dueno: r.dueno, refu: r.refu});
  if (J.L.o.faroles) {
    J.L.o.faroles.forEach((l, i) => {
      l.intensity = i ? 60 : 130;
    });
    J.L.o.farolM.color.set('#ffd9a0').multiplyScalar(6);
  }
  await J.charla([
    ['rita', 'Mirá. Volvió la luz.', 'relaxed'],
    ['teo', 'Me tiembla todo.', 'nervous'],
    ['rita', 'A mí también. No se lo cuentes a nadie.', 'relaxed'],
  ]);
  if (!r.refu) await J.piensa('En la escuela, cuarenta personas pasaron la noche sin poder avisar que estaban vivas. Teo elige no mirar los mensajes.');
  await J.piensa(
    r.osv
      ? 'A las seis, Osvaldo se cae en la cocina y aprieta el botón. La llamada entra. La ambulancia llega en nueve minutos.'
      : 'A las seis, Osvaldo se cae en la cocina y aprieta el botón. No pasa nada: su casa sigue sin red. Lo encuentra un vecino, a las nueve.',
  );
  await J.piensa('En marzo, Teo ya había visto algo en el hospital: el acceso desde afuera todavía tiene la clave de fábrica. Mandó un mail. Nadie contestó.');
  const i = await J.elige('El mail sigue sin respuesta.', [
    ['Llamar mañana sin falta', 'insiste', 'Ponerlo en el calendario'],
    ['Ya avisé, no es mi problema', 'deja', 'Alguien lo va a leer'],
  ]);
  J.f.insiste = i === 'insiste';
  await J.piensa(
    J.f.insiste
      ? 'Llama. Lo pasan de interno en interno. "Mandalo por mail", le dicen. Ya lo mandó. No vuelve a llamar.'
      : 'Alguien lo va a leer. Seguro. Teo cierra la computadora.',
  );
  await cierra(J);
}

const pantallaCarga = (L, avance) =>
  L.o.pan.forEach(([m], n) =>
    m.userData.re((g, w, h) => {
      g.fillStyle = '#0c3a40';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#fff';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `700 44px ${LETRA}`;
      g.fillText('Recuperando', w / 2, h * 0.4);
      g.fillStyle = '#1d6a72';
      g.fillRect(w * 0.15, h * 0.56, w * 0.7, 26);
      g.fillStyle = '#59f08e';
      g.fillRect(w * 0.15, h * 0.56, w * Math.min(0.7, avance + n * 0.09), 26);
    }),
  );

async function capitulo6(J) {
  const L = await J.lugar(
    hospital,
    {mal: true, relleno: 0.8},
    {aspecto: {tinte: '#eef3ff', sat: 0.97, exp: 1.02, bloom: 0.1}, amb: 'hospital', musica: [82.4, 123.5, 196]},
  );
  acuesta(await J.persona('osvaldo', 5.4, -0.98, 0, 'idle_breathe_01', 0.74));
  await J.yo('teo', -5, 2.1, PI);
  await J.persona('nora', -2.4, -2.05, 0);
  await J.persona('doctora', 0.6, 0.6, -1.9);
  await J.listo();
  await J.titulo('Capítulo 6', 'Viernes a la noche', 'Teo, 25 años. 21:52');
  await J.camina('doctora', -3.7, 1.5, {corre: true});
  await J.charla([
    ['doctora', '¿Vos sos el de sistemas?', 'nervous'],
    ['teo', 'Soy el de internet. ¿Qué pasó?', 'nervous'],
    [
      'doctora',
      'Todas las pantallas, rojas. No veo historias, no veo alergias, no veo nada. Tengo nueve personas en terapia y Osvaldo en observación.',
      'angry',
    ],
    ['teo', '¿Osvaldo está acá?', 'sad'],
  ]);
  J.finCharla();
  await J.ve('recepcion', 'Mirar la pantalla', 'Acercate a la recepción');
  await J.charla([
    ['nora', 'Yo no toqué nada. Abrí una factura, esta tarde, y ahora esto. ¿Fui yo?', 'sad'],
    ['teo', 'Después vemos. Ahora hay que frenarlo. ¿Dónde está el equipo de red?', 'neutral'],
    ['nora', 'Ahí, al lado de la puerta de Sistemas. El encargado está de vacaciones.', 'nervous'],
  ]);
  J.finCharla();
  await J.ve('sistemas', 'Cortar el virus', 'Corré al escritorio de Sistemas', {hace: 'work_table', ms: 400});
  const v = await R.virus(J);
  J.f.latidos = v.lat;
  await J.camina('doctora', 0.6, -0.5);
  await J.charla([
    [
      'doctora',
      v.lat
        ? 'Los monitores de terapia siguen. No sé qué hiciste, pero siguen.'
        : 'Me quedé sin monitores en terapia. Tengo una enfermera por cama, contando a mano.',
      v.lat ? 'relaxed' : 'angry',
    ],
    ['doctora', 'Quieren plata. Dan tres días. El director está por pagar.', 'angry'],
    ['teo', 'No. Primero veamos las copias.', 'neutral'],
  ]);
  J.finCharla();
  await J.ve('rack', 'Leer las conexiones', 'Mirá por dónde se movió el virus', {hace: 'crouch_idle'});
  await R.rastro(J);
  await J.piensa('No empezó en la computadora de Nora. Teo lo anota: el lunes alguien va a preguntar.');
  await R.copias(J);
  pantallaCarga(L, 0.15);
  J.f.ayuda = [J.f.c1, J.f.c2, J.f.c4].filter(Boolean).length;
  await J.piensa('La copia sirve. Pero cada computadora hay que limpiarla antes de reconectarla, una por una. Son cuarenta.');
  if (J.f.ayuda >= 2)
    await J.piensa(
      'Teo escribe en el grupo del trabajo. A la media hora llegan Rita con café, Ramiro en pantuflas y hasta la directora de la escuela. Vinieron porque se los pidió él.',
    );
  else if (J.f.ayuda === 1) await J.piensa('Teo pide ayuda. Rita llega con café. Los demás leen el mensaje y no contestan.');
  else await J.piensa('Teo pide ayuda. El mensaje queda con dos tildes. Nadie le cree demasiado, y él sabe por qué.');
  if (J.f.ayuda) {
    await J.persona('rita', -5.1, 2.2, PI / 2);
    await J.camina('rita', -3, 1.2);
    await J.charla([['rita', 'Traje café. Decime cuál agarro.', 'relaxed']]);
  }
  J.finCharla();
  await J.busca('Limpiá las computadoras que más urgen', [
    {p: 'recepcion', t: 'La de recepción', hace: 'work_table', ms: 700, fn: () => R.procesos(J, 0)},
    {p: 'espera', t: 'La de farmacia', hace: 'work_mid', ms: 700, fn: () => R.procesos(J, 1)},
    {p: 'sistemas', t: 'La de la guardia', hace: 'work_table', ms: 700, fn: () => R.procesos(J, 2)},
  ]);
  pantallaCarga(L, 0.7);
  await J.charla([
    ['doctora', 'Tengo historias. ¡Tengo alergias! Cama cuatro, no le den eso.', 'nervous'],
    ['teo', '¿Hay algo más que pueda hacer?', 'neutral'],
    ['doctora', 'Sí. Andá a verlo. Preguntó por vos toda la noche.', 'relaxed'],
  ]);
  J.finCharla();
  await J.ve('osvaldo', 'Ver a Osvaldo', 'Son las cinco. Andá a ver a Osvaldo', {r: 1.6});
  J.gente.osvaldo.cara({sonrisa: 0.5});
  await J.charla([
    ['osvaldo', 'Pibe. Hacés un ruido bárbaro.', 'relaxed', CAMA],
    ['teo', 'Se cayó todo, Osvaldo.', 'sad'],
    ['osvaldo', 'Y está volviendo. Escucho los aparatos. ¿Sabés lo que es escuchar que algo vuelve?', 'relaxed', CAMA],
  ]);
  if (J.f.osv) await J.charla([['osvaldo', 'La otra noche apreté el botón y contestaron. Esa línea la levantaste vos.', 'relaxed', CAMA]]);
  else
    await J.charla([
      ['osvaldo', 'La otra noche apreté el botón y no contestó nadie. No te lo digo para que te duela. Te lo digo para que sepas que importa.', 'sad', CAMA],
    ]);
  await J.piensa('Teo se queda sentado al lado hasta que sale el sol. Hay una cosa que todavía no le dijo a nadie.');
  await cierra(J);
}

async function capitulo7(J) {
  await J.lugar(
    hospital,
    {dia: true, relleno: 1},
    {aspecto: {tinte: '#fffaf2', sat: 1.02, exp: 1.1, bloom: 0.1}, amb: 'hospital', musica: [130.8, 196, 293.7]},
  );
  await J.yo('teo', -4.6, 1.6, 2.4);
  acuesta(await J.persona('osvaldo', 5.4, -0.98, 0, 'idle_breathe_01', 0.74));
  await J.persona('nora', -0.3, 0.9, -1.2);
  await J.persona('ramiro', -1.9, 1, 1.1);
  await J.persona('doctora', 1.9, 0.2, -1.4);
  await J.listo();
  await J.titulo('Capítulo 7', 'Lunes', 'Las computadoras andan. Falta saber por qué');
  await J.charla([
    ['ramiro', 'El director quiere un nombre hoy. Y ya lo tiene: Nora.', 'neutral', {a: 'nora'}],
    ['nora', 'Treinta y un años trabajo acá. Abrí una factura. Eso hago todos los días: abrir facturas.', 'sad', {a: 'ramiro'}],
  ]);
  J.finCharla();
  await J.busca('Preguntá qué vio cada uno', [
    {
      p: 'nora',
      t: 'Hablar con Nora',
      fn: async () => {
        await J.charla([
          ['nora', 'La abrí a las seis y dos. Me acuerdo porque ya me iba. No pasó nada, no se abrió nada.', 'nervous'],
          ['teo', '¿Nada de nada? Eso es raro. ¿Me lo mostrás?', 'neutral'],
        ]);
        await R.correo(J);
      },
    },
    {
      p: 'doctora',
      t: 'Hablar con la doctora',
      fn: () =>
        J.charla([
          ['doctora', 'A mí el sistema me andaba lento desde las cinco y pico. Pensé que era lo de siempre.', 'neutral'],
          ['teo', 'Desde las cinco. Una hora antes que lo de Nora.', 'nervous'],
        ]),
    },
    {
      p: 'ramiro',
      t: 'Hablar con Ramiro',
      fn: () =>
        J.charla([
          ['ramiro', 'Pibe, no te metas. Si hay un nombre, se cierra hoy y seguimos trabajando con el hospital.', 'neutral'],
          ['teo', '¿Y si el nombre está mal?', 'neutral'],
        ]),
    },
  ]);
  await J.ve('sistemas', 'Leer los registros', 'Buscá qué pasó de verdad', {hace: 'work_table', ms: 700});
  await R.registros(J);
  await R.acceso(J);
  await J.piensa(
    'Entraron por la clave de fábrica. La que él vio en marzo. La del mail. Si lo muestra, Nora queda libre, y todos van a preguntar por qué él no insistió.',
  );
  J.finCharla();
  J.camina('doctora', 0.4, 0.2, {ry: -1});
  await J.ve('nora', 'Volver con los demás', 'Es ahora');
  const d = await J.elige('Todos te miran.', [
    ['Mostrar el mail', 'dice', '"Yo sabía. Avisé una vez y me callé"'],
    ['Mostrar solo los registros', 'medias', 'Salvar a Nora, sin contar lo tuyo'],
    ['No decir nada', 'calla', 'Que quede así'],
  ]);
  J.f.c7 = d === 'dice';
  J.f.fin = d;
  if (d === 'dice') {
    await J.charla([
      ['teo', 'No fue Nora. Entraron una hora antes, con la clave de fábrica. Yo la vi en marzo. Mandé un mail, nadie contestó, y no insistí.', 'sad'],
      ['doctora', '¿Por qué nos lo contás?', 'neutral'],
      ['teo', 'Porque alguien me enseñó que el que se calla se equivoca dos veces.', 'neutral'],
      ['nora', 'Gracias. No sabés lo que era este fin de semana.', 'sad'],
    ]);
  } else if (d === 'medias') {
    await J.charla([
      ['teo', 'No fue Nora. Entraron una hora antes, por una clave vieja.', 'nervous'],
      ['doctora', '¿Y nadie lo sabía?', 'neutral'],
      ['teo', 'No sé.', 'nervous'],
      ['nora', 'Gracias, Teo. De verdad.', 'relaxed'],
    ]);
  } else {
    await J.charla([
      ['ramiro', '¿Encontraste algo?', 'neutral'],
      ['teo', 'No. Nada claro.', 'sad'],
      ['nora', 'Está bien. Junto mis cosas.', 'sad'],
    ]);
    J.finCharla();
    J.camina('nora', -5.2, 2.2);
    await J.espera(1800);
  }
  J.finCharla();
  await J.ve('osvaldo', 'Despedirte de Osvaldo', 'Hoy le dan el alta a Osvaldo', {r: 1.6});
  J.gente.osvaldo.cara({sonrisa: d === 'calla' ? 0 : 0.6});
  if (d === 'dice') {
    await J.charla([
      ['osvaldo', 'Me contó la doctora. ¿Te costó?', 'relaxed', CAMA],
      ['teo', 'Muchísimo.', 'relaxed'],
      ['osvaldo', 'Bien. Lo que no cuesta no lo cuenta nadie.', 'relaxed', CAMA],
    ]);
  } else if (d === 'medias') {
    await J.charla([
      ['osvaldo', 'Hiciste bien por ella.', 'relaxed', CAMA],
      ['teo', 'Sí.', 'sad'],
      ['osvaldo', '¿Y por vos? No me contestes ahora.', 'neutral', CAMA],
    ]);
  } else {
    await J.charla([
      ['osvaldo', 'Tenés cara de cable mal armado.', 'neutral', CAMA],
      ['teo', 'Estoy cansado.', 'sad'],
      ['osvaldo', 'No, pibe. Conozco lo cansado.', 'sad', CAMA],
    ]);
  }
  J.finCharla();
  const ok = [J.f.c1, J.f.c2, J.f.c4, J.f.c7].filter(Boolean).length;
  J.f.honesto = ok;
  const lin = [
    {
      dice: 'Nora sigue en su escritorio. En el monitor pegó un papelito amarillo que dice: "Preguntarle a Teo".',
      medias: 'Nora sigue en su escritorio. Cada tanto, Teo abre aquel mail de marzo. Nunca lo borra.',
      calla: 'Nora se fue un martes, con una planta y una caja. Teo no la pudo saludar.',
    }[d],
    d === 'dice'
      ? ok >= 3
        ? 'El hospital lo llamó para rehacer toda la red. La primera regla la escribió él: "Si avisás y nadie contesta, avisá de nuevo".'
        : 'Perdió el contrato del hospital. Un mes después lo volvieron a llamar: necesitaban a alguien que dijera la verdad.'
      : d === 'medias'
        ? 'Le ofrecieron cuidar la red del hospital. Aceptó. Lo primero que hizo fue contestar todos los mails.'
        : 'Esa puerta quedó cerrada. Nadie supo quién la había visto antes. Teo sí.',
    J.f.osv || J.f.hosp
      ? 'Osvaldo volvió al taller. Los sábados llegan chicos del barrio a armar cables. El de la mejor ficha se lleva un router de la basura.'
      : 'Osvaldo volvió al taller. Camina con bastón y dice que es una antena.',
  ];
  await J.funde1();
  J.final({titulo: {dice: 'El que avisa', medias: 'A medias', calla: 'Sin señal'}[d], lin});
}

export const HISTORIA = [capitulo1, capitulo2, capitulo3, capitulo4, capitulo5, capitulo6, capitulo7];
