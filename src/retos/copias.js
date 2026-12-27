import {E, espera, panel} from './base.js';

// Capítulo 6. Una copia no existe hasta que se la prueba. Verificar cuesta tiempo.
const COPIAS = [
  {n: 'Disco 1', d: 'Enchufado al servidor · hoy 20:00', h: 1, v: 'Bloqueado. Estaba conectado y el virus lo agarró también.'},
  {n: 'La nube', d: 'Se sincroniza sola · hoy 21:40', h: 1, v: 'Subió los archivos ya bloqueados encima de los buenos. Copió el problema.'},
  {
    n: 'Disco 3',
    d: 'En un cajón · hoy 17:30',
    h: 1,
    v: 'Abre bien. Pero el virus entró a las 17:10: adentro está el programa dormido. Si la usás, el lunes pasa todo de nuevo.',
    d2: 1,
  },
  {n: 'Disco 2', d: 'En un cajón · martes', h: 1, v: 'Abre, está completa y es de antes de que entraran.', ok: 1},
];

export async function copias(J) {
  const P = panel(J, '¿De dónde volvemos?', 'Entraron hoy a las 17:10. Hay cuatro copias. Verificar una lleva una hora. Usar una mala, toda la noche.', [
    'Una copia que estaba enchufada durante el ataque ya no es una copia.',
    'Que abra no alcanza. Fijate la hora: ¿es de antes o de después de que entraran?',
  ]);
  const reloj = E('<div class="reloj">22:30</div>');
  const l = E('<div class="lista"></div>');
  P.c.append(reloj, l);
  let h = 0;
  const pasa = (x) => {
    h += x;
    reloj.textContent = `${String((22 + h) % 24).padStart(2, '0')}:30`;
  };
  await new Promise((ok) => {
    COPIAS.forEach((c) => {
      const f = E(
        `<div class="fuente"><div><b>${c.n}</b><small>${c.d}</small></div><output></output><button class="sec">Verificar</button><button class="sec">Usar esta</button></div>`,
      );
      const [ver, usar] = f.querySelectorAll('button');
      c.f = f;
      ver.onclick = async () => {
        ver.disabled = true;
        f.querySelector('output').textContent = 'verificando…';
        await espera(J.prueba ? 1 : 700);
        pasa(c.h);
        f.querySelector('output').textContent = c.ok ? 'sana' : c.d2 ? 'abre, con sorpresa' : 'no sirve';
        f.classList.add(c.ok ? 'ok' : 'no');
        P.dice(c.v, c.ok ? 'bien' : 'mal');
      };
      usar.onclick = () => {
        if (c.ok) {
          l.querySelectorAll('button').forEach((b) => {
            b.disabled = true;
          });
          f.classList.add('ok');
          P.dice(
            `${ver.disabled ? '' : 'Te la jugaste sin verificar, y salió. '}Tiene tres días de atraso, pero está sana. La que te salva es la que estaba desenchufada.`,
            'bien',
          );
          ok();
          return;
        }
        usar.disabled = true;
        pasa(3);
        P.dice(
          c.d2 && !ver.disabled
            ? 'Tres horas restaurando, y a los diez minutos se bloquea todo otra vez. Traía el virus adentro.'
            : 'Tres horas perdidas. ' + c.v,
          'mal',
        );
      };
      l.append(f);
    });
    P.solucion(() => COPIAS[3].f.querySelectorAll('button')[1].click());
  });
  await P.sigue('Empezar a recuperar');
  return {horas: h};
}
