# Créditos y licencias

El código y la historia son de Ginés Salusso, con licencia MIT (ver `LICENSE`). Se hicieron con ayuda de Claude, de Anthropic.

## Lo que viene de otros

| Qué | De quién | Licencia |
|---|---|---|
| Personas y movimientos (`docs/datos/personas`) | [Microsoft Rocketbox Avatar Library](https://github.com/microsoft/Microsoft-Rocketbox) | MIT, Copyright (c) Microsoft Corporation |
| Motor 3D | [three.js](https://threejs.org) | MIT, Copyright (c) three.js authors |
| Materiales, cielos y objetos (`docs/datos/materiales`, `cielos` y `modelos`) | [Poly Haven](https://polyhaven.com) | CC0, dominio público |
| Voces (`docs/voces`) | Hechas con [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) (Apache 2.0) a partir de hablantes argentinos de [OpenSLR 61](https://www.openslr.org/61/) | CC BY-SA 4.0 |

Los modelos de las personas se achicaron y se convirtieron a un formato propio (`herramientas/personas.mjs` y `herramientas/texturas.py`).

Las voces son sintéticas: ninguna de esas personas dijo estas frases, y los personajes son inventados. Las grabaciones de OpenSLR 61 son de voluntarios que las donaron para investigación y uso libre, con licencia CC BY-SA 4.0. Los audios del juego se comparten con esa misma licencia.

Los materiales y objetos de Poly Haven se achicaron para la web (`herramientas/polyhaven.py`). El resto de los lugares, la música y los demás sonidos se generan con código.

### Licencia MIT de Microsoft Rocketbox

Copyright (c) Microsoft Corporation. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
