import {comando} from '../idioma.js';
import {cada, E, espera, panel} from './base.js';

// Capítulo 4. Una red chiquita que responde a lo que le escribís. El arreglo tiene más de un camino.
const CLIENTES = {'1/1': 1140, '1/2': 910, '1/3': 950};
const NOMBRE = {'1/1': 'barrio norte', '1/2': 'barrio sur', '1/3': 'centro', '1/4': 'respaldo', '1/13': 'Kiosco Lito'};

export function redNueva() {
  return {
    p: {'1/1': 1, '1/2': 1, '1/3': 1, '1/4': 0, '1/13': 1},
    log: ['20:00 copia automática guardada'],
    /** Qué anda de verdad con los puertos como están. */
    estado() {
      const {p} = this;
      const bucle = p['1/4'] && p['1/1'] && p['1/2'] && p['1/3'];
      if (bucle) return {anda: {}, sin: 3000, bucle: true};
      const lleno = p['1/4'] === 1 && !(p['1/1'] && p['1/2'] && p['1/3']);
      const anda = {};
      for (const k in CLIENTES) anda[k] = p[k] && !lleno;
      return {anda, lleno, sin: Object.keys(CLIENTES).reduce((n, k) => n + (anda[k] ? 0 : CLIENTES[k]), 0)};
    },
  };
}

function terminal(J, P, comandos, haz) {
  const t = E(
    `<div class="terminal"><pre tabindex="0"></pre><form><span>red-sur&gt;</span><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Comando" placeholder="escribí o tocá uno de abajo"></form><div class="comandos"></div></div>`,
  );
  P.c.append(t);
  const pre = t.querySelector('pre');
  const entra = t.querySelector('input');
  const dice = (x) => {
    pre.append(x + '\n');
    pre.scrollTop = 1e6;
  };
  let ocupado = false;
  const corre = async (c) => {
    c = comando(c.trim().toLowerCase().replace(/\s+/g, ' '));
    if (!c || ocupado) return;
    entra.value = '';
    dice('\nred-sur> ' + c);
    J.son.toca();
    ocupado = true;
    await haz(c, dice);
    ocupado = false;
  };
  t.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    corre(entra.value);
  };
  const pon = (l) =>
    t.querySelector('.comandos').replaceChildren(
      ...l.map((c) => {
        const b = E('<button></button>');
        b.textContent = c;
        b.onclick = () => corre(c);
        return b;
      }),
    );
  pon(comandos);
  return {
    dice,
    corre,
    pon,
    cierra() {
      t.querySelector('form')?.remove();
      t.querySelector('.comandos')?.remove();
    },
  };
}
const tabla = (r) => {
  const e = r.estado();
  return (
    'puerto estado   qué es         gente\n' +
    Object.keys(r.p)
      .map((k) => {
        const s = !r.p[k] ? 'apagado' : e.bucle ? 'saltando' : k === '1/4' && e.lleno ? 'LLENO' : 'anda';
        return `${k.padEnd(6)} ${s.padEnd(8)} ${NOMBRE[k].padEnd(13)} ${CLIENTES[k] ?? (k === '1/13' ? 'baja' : '-')}`;
      })
      .join('\n')
  );
};

export async function macana(J) {
  const r = (J.red = redNueva());
  const P = panel(J, 'Un cambio de un segundito', 'El papel de Ramiro dice: "Apagar el kiosco que se dio de baja. Puerto 1/3".', [
    'Antes de apagar algo, mirá qué es: "ver puertos".',
    'Hacé lo que te parezca. Esta misión no se puede perder: se puede aprender.',
  ]);
  let miro = false;
  await new Promise((ok) => {
    const t = terminal(J, P, ['ver puertos', 'apagar 1/3', 'apagar 1/13'], async (c, dice) => {
      if (c === 'ver puertos') {
        miro = true;
        dice(tabla(r));
        return;
      }
      const m = c.match(/^apagar (1\/\d+)$/);
      if (!m || !(m[1] in r.p)) {
        dice('No entiendo ese comando.');
        return;
      }
      if (m[1] === '1/13') {
        dice('puerto 1/13 apagado');
        await espera(J.prueba ? 1 : 900);
        dice('AVISO: 1/13 y 1/1 comparten placa.\nAVISO: placa 1 reiniciando…');
        await espera(J.prueba ? 1 : 900);
        r.p['1/13'] = 0;
        r.p['1/1'] = 0;
        r.culpa = '1/1';
        dice('1/1 no volvió. 1/4 respaldo entra en uso.');
        P.dice(
          'El papel estaba mal y vos lo viste. Pero nadie sabía que esos dos puertos compartían placa. Se cayó el barrio norte, y el respaldo no da abasto.',
          'mal',
        );
      } else {
        r.p[m[1]] = 0;
        r.culpa = m[1];
        dice(`puerto ${m[1]} apagado`);
        await espera(J.prueba ? 1 : 900);
        dice('1/4 respaldo entra en uso.');
        P.dice(
          m[1] === '1/3'
            ? `${miro ? 'Lo habías visto en la tabla: ' : ''}el 1/3 no era el kiosco. Era el centro. El papel estaba mal. El respaldo se llena y arrastra a todos.`
            : 'Ese no era el kiosco. El respaldo se llena y arrastra a todos.',
          'mal',
        );
      }
      r.p['1/4'] = 1;
      r.log.push(`23:07 teo: ${c}`, `23:07 ${r.culpa} apagado`, '23:07 1/4 respaldo: entra en uso', '23:08 1/4 respaldo: LLENO');
      t.cierra();
      ok();
    });
    t.dice(tabla(r));
    miro = true;
    P.solucion(() => t.corre('apagar 1/3'));
  });
  await P.sigue('…');
  return {miro};
}

export async function restaurar(J) {
  const r = J.red || redNueva();
  if (!r.culpa) {
    r.culpa = '1/3';
    r.p['1/3'] = 0;
    r.p['1/4'] = 1;
  }
  const P = panel(J, '3.000 personas sin internet', 'Encontrá qué se rompió, arreglalo y comprobalo. El reloj corre.', [
    'Antes de tocar nada, leé el registro. Dice qué pasó y en qué orden.',
    'El respaldo se prendió solo cuando se cayó el puerto. Si prendés el puerto y dejás el respaldo, hay dos caminos y los datos dan vueltas para siempre.',
    'Apagá 1/4, prendé el puerto que se cayó y probá con un cliente. O volvé a la copia de las 20:00: tarda más, pero deja todo como estaba.',
  ]);
  const cab = E('<div class="tablero"><div class="reloj">0 min</div><div><b class="sin">3.000</b> sin servicio</div></div>');
  P.c.append(cab);
  let min = 0;
  let tocadas = 0;
  let visto = false;
  const pasa = (m) => {
    min += m;
    cab.querySelector('.reloj').textContent = min + ' min';
  };
  const ve = () => {
    const n = r.estado().sin;
    cab.querySelector('.sin').textContent = n.toLocaleString('es-AR');
    cab.classList.toggle('bien', !n);
  };
  ve();
  const para = cada(J, 6000, () => pasa(1));
  await new Promise((ok) => {
    const t = terminal(
      J,
      P,
      ['ver registro', 'ver puertos', 'probar don julio', 'apagar 1/4', `prender ${r.culpa}`, 'volver copia', 'reiniciar'],
      async (c, dice) => {
        const e0 = r.estado();
        if (c === 'ver registro') {
          visto = true;
          dice(r.log.slice(-9).join('\n'));
          return;
        }
        if (c === 'ver puertos') {
          dice(tabla(r));
          return;
        }
        if (/^(probar|ping)/.test(c)) {
          dice('llamando a la casa de don julio…');
          await espera(J.prueba ? 1 : 900);
          if (e0.sin) {
            dice(e0.bucle ? 'respuesta repetida · respuesta repetida · respuesta repetida · se pierde todo' : 'sin respuesta');
            return;
          }
          dice('respuesta en 4 ms\nrespuesta en 4 ms\nrespuesta en 5 ms');
          para();
          t.cierra();
          P.dice(
            `Volvió, y lo comprobaste. ${min} ${min === 1 ? 'minuto' : 'minutos'} sin servicio. ${visto ? 'Leer, arreglar y probar: en ese orden.' : 'La próxima, empezá por el registro.'}`,
            'bien',
          );
          ok();
          return;
        }
        if (c === 'reiniciar') {
          dice('apagando… prendiendo…');
          await espera(J.prueba ? 1 : 1400);
          pasa(12);
          dice('listo. Volvió con la misma configuración: igual de roto.');
          return;
        }
        if (c === 'volver copia') {
          dice('cargando la copia de las 20:00…');
          await espera(J.prueba ? 1 : 1600);
          pasa(6);
          Object.assign(r.p, redNueva().p);
          r.log.push('teo: vuelve a la copia de las 20:00');
          dice('hecho. Todo como estaba a las 20:00.');
          ve();
          P.dice('Una copia a mano te saca de cualquier pozo. Falta comprobar que ande.');
          return;
        }
        const m = c.match(/^(prender|apagar) (1\/\d+)$/);
        if (!m || !(m[2] in r.p)) {
          dice('No entiendo ese comando. Probá con los de abajo.');
          return;
        }
        r.p[m[2]] = m[1] === 'prender' ? 1 : 0;
        tocadas++;
        pasa(1);
        r.log.push(`teo: ${c}`);
        const e = r.estado();
        dice(`puerto ${m[2]} ${m[1] === 'prender' ? 'prendido' : 'apagado'}`);
        if (e.bucle) {
          r.log.push(`BUCLE: ${m[2]} y 1/4 llevan al mismo lugar`);
          dice(`BUCLE: ${m[2]} y 1/4 llevan al mismo lugar.\nLos datos dan vueltas y no salen.`);
          J.son.mal();
        }
        ve();
        if (!e.sin) P.dice('El contador llegó a cero. ¿Pero anda de verdad? Comprobalo.');
      },
    );
    t.dice('Conectado como teo.');
    P.solucion(async () => {
      for (const c of ['ver registro', 'apagar 1/4', `prender ${r.culpa}`, 'probar don julio']) {
        await t.corre(c);
        await espera(20);
      }
    });
  });
  await P.sigue('Respirar');
  return {min, tocadas};
}
