# Sin señal

**[▶ Jugar ahora](https://juanginessalusso-svg.github.io/sin-senal/)** · gratis, en el navegador, sin instalar nada

Un pibe arma internet con un router de la basura. Años después, una noche entera depende de lo que se animó a decir.

![Osvaldo le enseña a Teo en su taller](capturas/taller.jpg)

*Sin señal* es un juego 3D en español sobre la gente que mantiene conectada a otra gente. Son siete capítulos y tres finales, para jugar de una sentada.

## De qué va

Teo tiene 12 años y en su casa no alcanza para internet. Revive un router tirado y se cuelga del wifi de su vecino, un telefónico jubilado. El vecino lo descubre y le dice: "Si la vas a usar, aprendé cómo funciona".

De ahí en más caminás, hablás, elegís y arreglás cosas. Lo que confesás o callás cambia quién aparece cuando pedís ayuda.

| | |
|---|---|
| ![La calle](capturas/calle.jpg) | ![El hospital](capturas/hospital.jpg) |

## Qué se aprende

Los desafíos usan ideas reales de redes:

- elegir una fuente y armar una ficha en orden T568B
- por qué dos equipos no pueden tener la misma dirección
- dar a cada uno solo los permisos que necesita
- encontrar un corte de fibra midiendo la luz
- volver atrás después de un cambio que salió mal
- decidir qué se reconecta primero en una emergencia
- aislar un virus y elegir una copia de seguridad que sirva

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
| `src/retos.js` | Los desafíos |
| `src/lugares.js`, `src/obra.js`, `src/texturas.js` | Los lugares, dibujados con código |
| `src/persona.js` | Las personas: caminar, gestos, cara y boca |
| `src/juego.js` | Caminar, cámara, diálogos y decisiones |
| `src/mundo.js`, `src/contacto.js` | Luces, sombras y calidad automática |
| `src/sonido.js` | Ambiente, música y voces |

Usa [three.js](https://threejs.org), sin otras librerías.

## Colaborar

Si encontrás un error, tenés una idea o querés sumar un capítulo, abrí un *issue* o mandá un *pull request*.

## Créditos

Hecho por Ginés Salusso con ayuda de Claude, de Anthropic. Código con licencia MIT. Las personas son de Microsoft Rocketbox y las voces son sintéticas, hechas con Piper: el detalle está en [CREDITOS.md](CREDITOS.md).
