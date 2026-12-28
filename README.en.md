# Sin señal ("No Signal")

**[▶ Play now](https://juanginessalusso-svg.github.io/sin-senal/)** · free, in the browser, nothing to install · [Español](README.md)

[![Watch the video](capturas/video.jpg)](https://juanginessalusso-svg.github.io/sin-senal/video.mp4)

An open source 3D game about the people who keep other people connected. You play Teo, a kid who builds his first connection from a discarded router and grows up to keep a town online. Seven chapters, twenty-four small networking puzzles, three endings. All the text is in English and Spanish; for now the voices are in Argentine Spanish.

## Add your own mission

Every mission is one small file, and none of them needs 3D. From zero to playing your own:

```
git clone https://github.com/juanginessalusso-svg/sin-senal
cd sin-senal
npm install
npm run nueva -- antenna "Aim the antenna"
npm run ver
```

Open `http://localhost:8123/?mision=antenna&idioma=en`. Your GitHub username is shown next to your mission in the game.

Other good ways in:

- **Improve the English.** Every line is in [`src/en.js`](src/en.js), next to the original. You can edit it right on GitHub.
- **Play it and report** what broke or what was unclear, in [Issues](https://github.com/juanginessalusso-svg/sin-senal/issues/new/choose).
- **Fix a networking explanation** that is wrong or confusing.

Issues and pull requests in English are welcome. The full guide is in [CONTRIBUTING.md](CONTRIBUTING.md), in Spanish.

Built with [three.js](https://threejs.org) and no other runtime library. Code under the MIT license; assets are listed in [CREDITOS.md](CREDITOS.md).
