# Cómo colaborar

Gracias por querer sumar. No hace falta saber de redes ni de 3D: hay lugar para programar, escribir, traducir, probar y corregir.

## Empezar

Hace falta [Node.js](https://nodejs.org).

```
npm install
npm run ver
```

Abrí `http://localhost:8123/?prueba`. Con `?prueba` los textos pasan al instante y tenés atajos en la consola del navegador:

- `J.solucion()` resuelve sola la misión abierta, para ver cómo termina.

Para abrir una misión directo: `http://localhost:8123/?mision=fibra`. Cambiá `fibra` por el nombre de cualquier otra.

## Sumar una misión

```
npm run nueva -- mimision "El nombre que se ve"
```

Eso crea `src/retos/mimision.js` con una misión que ya funciona, la exporta en `src/retos/index.js` y le agrega un renglón en `src/retos/lista.js`. En ese renglón va qué se aprende y tu usuario de GitHub, que sale en el juego.

Con eso ya aparece en "Misiones sueltas". No hace falta que entre en la historia. Si además encaja, se llama desde `src/capitulos.js` con `await R.mimision(J)`, y eso lo vemos juntos en el *pull request*.

Lo que crea el comando es parecido a esto:

```js
import {E, panel} from './base.js';

export async function ejemplo(J) {
  const P = panel(J, 'Prender el equipo', 'Encontrá el botón que lo prende.', [
    'Primera pista, suave.',
    'Segunda pista, casi la respuesta.',
  ]);
  const b = E('<button class="pri">Prender</button>');
  P.c.append(b);
  await new Promise((listo) => {
    b.onclick = () => {
      P.dice('Prendió.', 'bien');
      b.remove();
      listo();
    };
    P.solucion(() => b.click());
  });
  await P.sigue('Seguir');
  return {errores: 0};
}
```

Lo que devuelve la función lo puede usar la historia.

### Qué hace buena a una misión

- Enseña una idea real y la explica con lo que pasa, no con un párrafo.
- Nadie queda trabado: equivocarse tiene un costo, pero siempre se puede seguir.
- Lo que se toca parece un botón y mide por lo menos 44 píxeles.
- Entra en un celular de 360 píxeles de ancho.
- Se puede usar con teclado.
- No enseña a atacar sistemas. Si hace falta una dirección, usá una de los rangos reservados para ejemplos, como `203.0.113.0/24`.

## Cambiar la historia

Está en `src/capitulos.js` y se lee de corrido. Cada frase es `['quién', 'texto', 'ánimo']`. Los ánimos son `neutral`, `relaxed`, `nervous`, `sad` y `angry`. Las frases nuevas salen sin voz hasta que se generen los audios: no es un problema, avisá en el *pull request*.

## Inglés

El código se escribe en castellano. Las traducciones están en `src/en.js`: a la izquierda la frase tal cual, a la derecha en inglés. `{}` es una parte que cambia y `{#}`, un número. Si no traducís tu misión no se rompe nada: se ve en castellano. Para probar: `?idioma=en`. Con `?prueba&idioma=en`, `J.faltan` en la consola muestra lo que quedó sin traducir.

## Mandar el cambio

1. Probalo en la compu y en un celular, o achicando la ventana.
2. Corré `npm test`. Revisa que la misión esté completa.
3. Abrí un *pull request* que cuente qué cambia y cómo lo probaste. Una captura ayuda mucho.

Lo que mandes se comparte con la licencia MIT del proyecto. Si sumás imágenes, sonidos o modelos, tienen que permitir uso libre, y van anotados en `CREDITOS.md`.
