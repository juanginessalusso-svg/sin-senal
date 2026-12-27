import {E, panel} from './base.js';

// Capítulo 5. El nodo quedó a batería: qué apagar para llegar a la mañana.
const BAT = 900; // Wh
const HORAS = 8;
const EQUIPOS = [
  {n: 'Equipo de fibra', w: 55, hace: 'Sin esto no hay internet para nadie', falta: 'Apagaste el equipo de fibra: ya no queda nada que cuidar.', va: 1},
  {n: 'Router', w: 22, hace: 'Conecta el barrio con el mundo', falta: 'Sin el router, el barrio no sale a ningún lado.', va: 1},
  {n: 'Enlace del hospital', w: 18, hace: 'Antena en el techo', falta: 'El hospital se queda sin su enlace. Eso no.', va: 1},
  {n: 'Aire acondicionado', w: 480, hace: 'Enfría la sala'},
  {n: 'Luces', w: 40, hace: 'Dos tubos'},
  {n: 'Cámaras y grabador', w: 65, hace: 'Vigilan la puerta'},
  {n: 'Pantalla grande', w: 70, hace: 'Muestra gráficos'},
  {n: 'Router viejo', w: 30, hace: 'Quedó prendido. Nadie sabe para qué'},
  {n: 'Ventilador', w: 12, hace: 'Mueve el aire del gabinete', falta: 'Sin aire y sin ventilador, a las tres horas el equipo se apaga solo por calor.', va: 1},
];

export async function bateria(J) {
  const P = panel(J, 'Llegar a la mañana', `La batería guarda ${BAT} watts-hora y la luz vuelve a las 6: son ${HORAS} horas. Decidí qué queda prendido.`, [
    'Las horas que dura son 900 dividido lo que gastás.',
    'Para 8 horas, el gasto no puede pasar los 112 watts.',
    'Lo que mira o muestra puede esperar. Lo que conecta, no. Y algo tiene que mover el aire.',
  ]);
  const cab = E('<div class="tablero"><div><b class="gasto"></b> watts</div><div>Dura <b class="dura"></b></div></div>');
  const barra = E('<div class="barra"><i></i></div>');
  const l = E('<div class="equipos"></div>');
  const listo = E('<button class="pri">Dejarlo así</button>');
  P.c.append(cab, barra, l, listo);
  const si = new Set(EQUIPOS);
  const horas = () => BAT / [...si].reduce((n, e) => n + e.w, 0.01);
  const ve = () => {
    const h = Math.min(99, horas());
    cab.querySelector('.gasto').textContent = [...si].reduce((n, e) => n + e.w, 0);
    cab.querySelector('.dura').textContent = si.size ? `${Math.floor(h)} h ${String(Math.floor((h % 1) * 60)).padStart(2, '0')} min` : '—';
    cab.classList.toggle('bien', h >= HORAS);
    barra.firstChild.style.width = Math.min(100, (h / HORAS) * 100) + '%';
  };
  EQUIPOS.forEach((e) => {
    e.b = E(`<button aria-pressed="true"><span><b>${e.n}</b><small>${e.hace}</small></span><em>${e.w} W</em></button>`);
    e.b.onclick = () => {
      if (si.has(e)) si.delete(e);
      else si.add(e);
      e.b.setAttribute('aria-pressed', si.has(e));
      J.son.toca();
      ve();
    };
    l.append(e.b);
  });
  ve();
  await new Promise((ok) => {
    listo.onclick = () => {
      const f = EQUIPOS.find((e) => e.va && !si.has(e));
      if (f) {
        P.dice(f.falta, 'mal');
        return;
      }
      if (horas() < HORAS) {
        P.dice(
          `Se apaga todo a las ${String((22 + Math.floor(horas())) % 24).padStart(2, '0')}:${String(Math.floor((horas() % 1) * 60)).padStart(2, '0')}. Hay que llegar a las 06:00.`,
          'mal',
        );
        return;
      }
      listo.remove();
      l.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
      P.dice('Aguanta. Antes de comprar una batería más grande, fijate qué está prendido sin hacer falta.', 'bien');
      ok();
    };
    P.solucion(() => {
      EQUIPOS.forEach((e) => {
        if (!e.va) e.b.click();
      });
      listo.click();
    });
  });
  await P.sigue('Cerrar el gabinete');
}
