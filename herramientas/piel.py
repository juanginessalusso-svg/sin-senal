"""Texturas nítidas y mapas de piel de los personajes.  Uso: python piel.py <carpeta con av/> <docs/datos/personas>

Por cada textura de cabeza y de cuerpo guarda:
  *_color_g.webp y *_normal_g.webp   versiones grandes, que solo se bajan en computadoras
  *_piel.webp                        rojo: cuánto es piel; verde: aspereza; azul: cuánto es tela
"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
E, S = Path(sys.argv[1]) / 'av', Path(sys.argv[2])
borra = lambda a, r: np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)), float) / 255
paso = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1)


def una(f):
    n = f.name[:-len('_color.tga')]
    im = Image.open(f).convert('RGB')
    (im if 'head' in n else im.resize((1536, 1536), Image.LANCZOS)).save(S / f'{n}_color_g.webp', 'WEBP', quality=76, method=4)
    Image.open(E / f'{n}_normal.tga').convert('RGB').resize((1024, 1024), Image.LANCZOS).save(S / f'{n}_normal_g.webp', 'WEBP', quality=84, method=5)
    a = np.asarray(im.resize((1024, 1024), Image.LANCZOS), float) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    l = a @ [.3, .59, .11]
    grano = borra(np.abs(l - borra(l, 2)) * 8, 5)
    rojo = (r - g) / (r + .02)
    cab = 'head' in n
    piel = paso(.36, .5, r) * paso(.13 if cab else .2, .2 if cab else .27, rojo) * paso(.62, .42, (r - b) / (r + .02) - rojo * .4)
    piel *= 1 - paso(.3, .55, grano) if cab else 1
    yy, xx = np.mgrid[0:1024, 0:1024] / 1024
    if cab:  # todas las caras de la colección usan el mismo molde
        d = np.hypot((xx - .5) / .115, (yy - .33) / .13)
        piel = np.maximum(piel, paso(1.1, .8, d))
        piel = np.where((yy > .6) & (xx < .22) & (yy > .6 + (.22 - xx) * .3) | (np.hypot(xx - .262, yy - .932) < .1), 0, piel)
    piel = borra(piel, 3)
    asp = .84 - .12 * paso(.1, .6, l) * (0 if cab else 1)
    if cab:
        pelo = .5
        t = np.exp(-(((xx - .5) / .035) ** 2 + ((yy - .3) / .07) ** 2)) + .7 * np.exp(-(((xx - .5) / .09) ** 2 + ((yy - .2) / .035) ** 2))
        cara = .56 - .14 * np.clip(t, 0, 1) + (borra(l, 1) - borra(l, 6)) * .5
        labio = paso(.06, .12, rojo - borra(rojo, 40)) * paso(.07, .05, np.abs(xx - .5)) * paso(.05, .035, np.abs(yy - .405))
        cara -= .16 * labio
        asp = pelo * (1 - piel) + cara * piel
        ojo = np.hypot(xx - .262, yy - .932)
        asp = np.where(ojo < .052, .07, asp)
        asp = np.where((yy > .6) & (xx < .205), .3, asp)
    else:
        asp = asp * (1 - piel) + .58 * piel
    tela = np.zeros_like(l) if cab else 1 - piel
    m = np.stack([piel, asp, tela], -1)
    Image.fromarray((np.clip(m, 0, 1) * 255).astype('uint8')).resize((512, 512), Image.LANCZOS).save(S / f'{n}_piel.webp', 'WEBP', quality=88, method=5)
    return n


with ThreadPoolExecutor(4) as p:
    print(list(p.map(una, sorted([*E.glob('*_head_color.tga'), *E.glob('*_body_color.tga')]))))
for q in ('_g.webp', '_piel.webp'):
    print(q, sum(f.stat().st_size for f in S.glob('*' + q)) // 1000, 'KB')
