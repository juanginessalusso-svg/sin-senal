# Sin señal

**[▶ Jugar ahora](https://juanginessalusso-svg.github.io/sin-senal/)** · gratis, en el navegador, sin instalar nada

Un pibe arma internet con un router de la basura. Años después, una noche entera depende de lo que se animó a decir.

[![Ver el video del juego](capturas/video.jpg)](https://juanginessalusso-svg.github.io/sin-senal/video.mp4)

**English:** *Sin señal* ("No Signal") is a free, open source 3D game that runs in the browser. You play Teo, a kid who builds his first connection from a discarded router and grows up to keep a town online. Seven chapters, twenty small networking puzzles, three endings. It is in Argentine Spanish; help translating it is welcome.

*Sin señal* es un juego 3D en español sobre la gente que mantiene conectada a otra gente. Son siete capítulos, veinte misiones y tres finales.

## De qué va

Teo tiene 12 años y en su casa no alcanza para internet. Revive un router tirado y se cuelga del wifi de su vecino, un telefónico jubilado. El vecino lo descubre y le dice: "Si la vas a usar, aprendé cómo funciona".

De ahí en más caminás, hablás, elegís y arreglás cosas. Lo que confesás o callás cambia quién aparece cuando pedís ayuda.

| | |
|---|---|
| ![La calle](capturas/calle.jpg) | ![El hospital](capturas/hospital.jpg) |

## Qué se aprende

Cada misión es una simulación chica con ideas reales de redes. Se puede fallar y seguir, siempre hay pistas, y en varias hay más de una solución.

- medir fuentes con un tester y armar una ficha en orden T568B
- encontrar hilos cortados o cruzados con un probador
- armar una red con módem, router y compu, y ver con las luces qué cable falta
- configurar un router: conexión, canal del wifi, direcciones y seguridad
- separar en tres redes (VLAN) los equipos de una escuela
- ubicar un router para que la señal llegue a las dos casas
- dar a cada uno solo los permisos que necesita y armar una clave que aguante
- encontrar un corte de fibra partiendo el problema al medio, y soldarlo
- reparar una red caída desde una consola que responde a lo que escribís
- hacer durar una batería y decidir qué se reconecta primero
- reconocer un mail falso, frenar un virus y elegir una copia que sirva
- leer un registro para saber qué pasó de verdad

La historia, los lugares y las personas son inventados. El juego no enseña a atacar sistemas.

## Controles

| | Compu | Celular |
|---|---|---|
| Caminar | W A S D o flechas (Shift para correr) | Palanca de la izquierda |
| Mirar | Arrastrar | Arrastrar |
| Usar o hablar | E, o tocar el cartel | Tocar el cartel |
| Adelantar un diálogo | Espacio o clic | Tocar la pantalla |

Si tocás el cartel desde lejos, Teo camina solo hasta ahí. La partida se guarda al terminar cada capítulo. Si anda lento, en Opciones podés elegir los gráficos más rápidos.

## Correrlo en tu compu

Hace falta [Node.js](https://nodejs.org).

```
npm install
npm run ver
```

Y abrís `http://localhost:8123`. Para armar la versión final, `npm run armar`.

## Cómo está hecho

| Archivo | Qué hace |
|---|---|
| `src/capitulos.js` | La historia. Se puede leer y cambiar sin saber mucho de código |
| `src/retos/` | Las misiones, una por archivo |
| `src/lugares.js`, `src/obra.js`, `src/texturas.js` | Los lugares: paredes y muebles armados con código, con materiales fotografiados |
| `src/persona.js` | Las personas: caminar, gestos, cara y boca |
| `src/juego.js` | Caminar, cámara, diálogos y decisiones |
| `src/mundo.js`, `src/contacto.js` | Luces, sombras y calidad automática |
| `src/red.js` | Vuelve a pedir los archivos que se pierden con mala señal |
| `src/sonido.js` | Ambiente, música y voces |
| `herramientas/` | Lo que prepara voces, personas y materiales, y `filma.mjs`, que graba videos del juego. No hace falta para jugar ni para programar |

Usa [three.js](https://threejs.org), sin otras librerías.

## Colaborar

El juego es de código abierto para que crezca con la gente. Lo más fácil para empezar es sumar una misión: son archivos chicos y separados. El paso a paso está en [CONTRIBUTING.md](CONTRIBUTING.md).

Si encontrás un error o tenés una idea, abrí un *issue*.

## Créditos

Hecho por Ginés Salusso con ayuda de Claude, de Anthropic. Código con licencia MIT. Las personas son de Microsoft Rocketbox, los materiales y objetos son de Poly Haven y las voces son sintéticas: el detalle está en [CREDITOS.md](CREDITOS.md).
