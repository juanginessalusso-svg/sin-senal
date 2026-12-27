"""Achica las texturas de los personajes. Uso: python texturas.py <carpeta con av/> <carpeta de salida>"""
import json, pathlib, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
E, S = pathlib.Path(sys.argv[1]) / 'av', pathlib.Path(sys.argv[2]); M = json.loads((S / 'materiales.json').read_text())
def una(a):
    k, m = a; o = []
    for t, lado, q in (('color', 1024, 84), ('normal', 512, 86)):
        f = E / f'{m}_{t}.tga'
        if not f.exists(): o.append(f'{m}_{t} no está'); continue
        im = Image.open(f); im = im.convert('RGBA' if im.mode in ('RGBA', 'LA') and 'opacity' in m else 'RGB'); im.thumbnail((512, 512) if 'opacity' in m else (lado, lado), Image.LANCZOS); d = S / f'{m}_{t}.webp'; im.save(d, 'WEBP', quality=q, method=5); o.append(f'{d.name} {im.size} {im.mode} {d.stat().st_size // 1000}KB')
    return o
with ThreadPoolExecutor(6) as p:
    for r in p.map(una, [(k, m) for k, v in M.items() for m in v]): print('; '.join(r))
print(sum(f.stat().st_size for f in S.iterdir()) // 1000, 'KB en total')
