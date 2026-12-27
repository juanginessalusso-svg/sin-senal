import {E, espera, panel} from './base.js';

// Capítulo 3. Preparar la punta, cortarla derecha y soldarla.
const PASOS = [
  {n: 'Alcohol', i: 1, antes: 'Todavía tiene el plástico: estarías limpiando la funda.'},
  {n: 'Cortadora', i: 2, antes: 'Si cortás con mugre, la cuchilla la mete adentro del vidrio.'},
  {n: 'Pelacables', i: 0, antes: ''},
  {n: 'Fusionadora', i: 3, antes: 'Las puntas no están listas. La máquina no las va a aceptar.'},
];
const HECHO = ['Queda el vidrio pelado: más fino que un pelo. No lo toques con los dedos.', 'Rechina de limpio.', ''];

export async function fusion(J) {
  const P = panel(J, 'Unir la fibra', 'Elegí la herramienta que toca en cada paso.', [
    'Primero hay que llegar al vidrio.',
    'Pelar, limpiar, cortar, soldar. Siempre en ese orden.',
    'Al alinear, acercá las puntas hasta que casi se toquen y buscá que las dos líneas claras queden a la misma altura.',
  ]);
  const punta = E('<div class="punta"><i class="funda"></i><i class="vidrio"></i><i class="mugre"></i></div>');
  const cajas = E('<div class="cartas"></div>');
  P.c.append(punta, cajas);
  let paso = 0;
  let errores = 0;
  await new Promise((ok) => {
    PASOS.forEach((p) => {
      const b = E(`<button class="carta"><b>${p.n}</b></button>`);
      p.b = b;
      b.onclick = () => {
        if (p.i !== paso) {
          errores++;
          P.dice(p.antes || 'Eso ya está hecho.', 'mal');
          return;
        }
        punta.dataset.paso = ++paso;
        J.son.toca();
        if (paso < 3) P.dice(HECHO[paso - 1]);
        else ok();
      };
      cajas.append(b);
    });
    P.solucion(() => [2, 0, 1].forEach((i) => PASOS[i].b.click()));
  });

  // El corte: frenar la cuchilla cuando está derecha
  P.c.replaceChildren(
    E(
      `<div class="corte"><p>Un corte torcido no se puede soldar. Apretá cuando la cuchilla esté derecha.</p><div class="arco"><i class="zona"></i><i class="aguja"></i></div><button class="pri">Cortar</button></div>`,
    ),
  );
  P.dice('');
  const aguja = P.c.querySelector('.aguja');
  await new Promise((ok) => {
    let t = 0;
    let ang = 0;
    let vel = 2.3;
    const k = setInterval(() => {
      if (J.quieto) return;
      t += 0.016 * vel;
      ang = Math.sin(t) * 40;
      aguja.style.transform = `rotate(${ang}deg)`;
    }, 16);
    P.c.querySelector('button').onclick = () => {
      if (Math.abs(ang) > 6) {
        errores++;
        vel = Math.max(1.1, vel - 0.4);
        P.dice(`Salió a ${Math.abs(Math.round(ang))} grados. Se tira la punta y se empieza de nuevo. Esta vez, más despacio.`, 'mal');
        return;
      }
      clearInterval(k);
      P.dice('Derecho como un espejo.', 'bien');
      setTimeout(ok, J.prueba ? 5 : 1100);
    };
    P.solucion(() => {
      t = Math.PI;
      ang = 0;
      P.c.querySelector('button').click();
    });
  });

  // Alinear y soldar
  P.c.replaceChildren(
    E(`<div><svg viewBox="0 0 600 220" class="lupa"><rect width="600" height="220" fill="#0a1016"/>
    <g><rect x="0" y="80" width="285" height="60" fill="#5b7488"/><rect x="0" y="105" width="285" height="10" fill="#d8f3ff"/></g>
    <g class="b"><rect x="315" y="80" width="285" height="60" fill="#5b7488"/><rect x="315" y="105" width="285" height="10" fill="#d8f3ff"/></g>
    <circle class="chispa" cx="300" cy="110" r="0" fill="#fff"/></svg>
    <label>Altura<input class="y" type="range" min="-50" max="50" value="34"></label>
    <label>Separación<input class="x" type="range" min="0" max="60" value="52"></label>
    <output></output><button class="pri">Soldar</button></div>`),
  );
  P.dice('');
  const q = (s) => P.c.querySelector(s);
  const y = q('.y');
  const x = q('.x');
  const perdida = () => Math.min(9, 0.02 + (Math.abs(+y.value + 7) / 14) ** 2 * 0.5 + (Math.abs(+x.value - 12) / 12) ** 2 * 0.3);
  const ve = () => {
    q('.b').setAttribute('transform', `translate(${+x.value - 30} ${+y.value + 7})`);
    q('output').textContent = `Se perdería: ${perdida().toFixed(2).replace('.', ',')} dB`;
    q('output').className = perdida() < 0.08 ? 'verde' : perdida() < 0.5 ? '' : 'rojo';
  };
  x.oninput = y.oninput = ve;
  ve();
  await new Promise((ok) => {
    const b = q('button');
    b.onclick = async () => {
      b.disabled = true;
      for (let i = 0; i < 8; i++) {
        q('.chispa').setAttribute('r', i % 2 ? 60 : 26);
        J.son.pip(120 + i * 40, 0.04, 0.05, 'sawtooth');
        await espera(45);
      }
      q('.chispa').setAttribute('r', 0);
      if (perdida() < 0.08) {
        x.disabled = y.disabled = true;
        b.remove();
        q('.b').setAttribute('transform', 'translate(-30 0)');
        P.dice('Unión casi perfecta. La luz pasa como si nunca se hubiera cortado.', 'bien');
        ok();
        return;
      }
      errores++;
      b.disabled = false;
      P.dice(perdida() < 0.5 ? 'Pegó, pero pierde luz. Rita la corta y te la hace repetir.' : 'No pegó. Acercá las puntas y ponelas a la misma altura.', 'mal');
    };
    P.solucion(() => {
      y.value = -7;
      x.value = 12;
      ve();
      b.click();
    });
  });
  await P.sigue('Cerrar la caja');
  return {errores};
}
