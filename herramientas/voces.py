"""Genera docs/voces a partir de los diálogos. Uso: python herramientas/voces.py <carpeta con los modelos de Piper>
Necesita piper-tts y ffmpeg. Daniela es una voz argentina; a las de hombre se les adapta el acento."""
import json, re, subprocess, sys, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from piper import PiperVoice, SynthesisConfig
raiz = Path(__file__).resolve().parent.parent; mod = Path(sys.argv[1]); sal = raiz / 'docs' / 'voces'; tmp = mod / 'wav'; sal.mkdir(exist_ok=True); tmp.mkdir(exist_ok=True)
# quien: modelo, lentitud, tono, variación
V = {'silvia': ('es_AR-daniela-high', 1.04, .97, .6), 'directora': ('es_AR-daniela-high', 1.12, .88, .5), 'rita': ('es_AR-daniela-high', .95, .92, .7), 'nora': ('es_AR-daniela-high', 1.1, .93, .6), 'doctora': ('es_AR-daniela-high', .93, 1.0, .6), 'teo12': ('es_AR-daniela-high', .98, 1.16, .7), 'teo16': ('es_ES-davefx-medium', 1.0, 1.08, .7), 'teo': ('es_ES-davefx-medium', 1.02, 1.0, .7), 'cliente': ('es_ES-davefx-medium', 1.06, .84, .75), 'ramiro': ('es_MX-ald-medium', 1.0, 1.0, .7), 'osvaldo': ('es_MX-ald-medium', 1.2, .84, .65)}
t = (raiz / 'src' / 'capitulos.js').read_text(encoding='utf-8'); q = '|'.join(V); lin = []
for m in re.finditer(r"\[ ?'(" + q + r")', ([^\]]*)", t):
    r = m[2]
    if r.startswith("'"): lin.append((m[1], re.match(r"'([^']*)'", r)[1]))
    else: lin += [(m[1], x) for x in re.search(r"\? '([^']*)' : '([^']*)'", r).groups()]
lin = list(dict.fromkeys(lin))
def clave(s):
    h = 2166136261
    for c in s: h = ((h ^ ord(c)) * 16777619) & 0xffffffff
    d = ''
    while h: h, r = divmod(h, 36); d = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + d
    return d or '0'
voz = {}; ks = {}
def convierte(a): w, mp3, tono = a; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(w), '-af', f'rubberband=pitch={tono}:formant=shifted,silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-17:TP=-2,aresample=24000', '-ac', '1', '-b:a', '48k', str(mp3)], check=True)
tareas = []
for quien, texto in lin:
    nombre, largo, tono, vari = V[quien]; k = clave(quien + '|' + texto); ks[k] = 1
    if nombre not in voz: voz[nombre] = PiperVoice.load(str(mod / (nombre + '.onnx')))
    v = voz[nombre]; cfg = SynthesisConfig(length_scale=largo, noise_scale=vari, noise_w_scale=.8)
    if 'AR' not in nombre: v.config.espeak_voice = 'es-419'
    f = tmp / (k + '.wav')
    with wave.open(str(f), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(v.config.sample_rate)
        for fr in v.phonemize(texto):
            if 'AR' not in nombre: s = ''.join(fr).replace('ɟʝ', 'ʃ').replace('ʝ', 'ʃ').replace('ʎ', 'ʃ').replace('θ', 's'); fr = list(s)
            if '-v' in sys.argv: print(quien, ''.join(fr))
            r = v.phoneme_ids_to_audio(v.phonemes_to_ids(fr), cfg); r = r[0] if isinstance(r, tuple) else r
            w.writeframes((r.clip(-1, 1) * 32767).astype('int16').tobytes()); w.writeframes(bytes(int(v.config.sample_rate * .16) * 2))
    tareas.append((f, sal / (k + '.mp3'), tono))
with ThreadPoolExecutor(4) as p: list(p.map(convierte, tareas))
for f in sal.glob('*.mp3'):
    if f.stem not in ks: f.unlink()
(sal / 'voces.json').write_text(json.dumps(ks)); print(len(lin), 'voces')
