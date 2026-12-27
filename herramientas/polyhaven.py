"""Baja de Poly Haven (CC0) materiales, cielos y muebles, y los deja livianos para la web.

Uso: python polyhaven.py <carpeta de descarga> <carpeta docs/datos>
"""
import json
import pathlib
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image

BAJADA, SALIDA = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])

# nombre en el juego: (material, color medio buscado, cuánto color propio conserva, contraste)
MATERIALES = {
    'madera': ('laminate_floor_02', (178, 152, 122), 1, 1.15),
    'tabla': ('wood_table_001', (200, 178, 150), .55, .55),
    'revoque': ('painted_plaster_wall', (226, 223, 217), .15, 1),
    'yeso': ('plastered_wall_04', (232, 230, 226), .2, 1),
    'ladrillo': ('brick_wall_006', (150, 100, 80), 1, 1),
    'asfalto': ('asphalt_02', (88, 88, 90), .6, 1),
    'vereda': ('square_brick_paving', (172, 162, 147), .6, 1),
    'baldosa': ('grey_tiles', (206, 209, 207), .3, .8),
    'pasto': ('leafy_grass', (92, 108, 54), 1, 1),
    'teja': ('clay_roof_tiles_02', (150, 84, 58), 1, 1),
    'tronco': ('bark_platanus', (170, 166, 158), .6, 1),
    'hormigon': ('brushed_concrete', (190, 188, 182), .3, 1),
    'chapa': ('box_profile_metal_sheet', (172, 176, 180), .1, .9),
}
CIELOS = {'dia': 'kloofendal_48d_partly_cloudy_puresky', 'tarde': 'belfast_sunset_puresky'}
MODELOS = [
    'Television_01', 'metal_toolbox', 'retro_multimeter', 'boombox', 'SchoolChair_01',
    'wall_clock', 'standing_chalkboard_01', 'utility_box_01', 'trashbag', 'metal_trash_can', 'plastic_monobloc_chair_01',
    'korean_fire_extinguisher_01', 'potted_plant_04', 'covered_car', 'wheelchair_01', 'steel_frame_shelves_01', 'cardboard_box_01',
    'football', 'Ukulele_01', 'exterior_aircon_unit', 'medical_box', 'old_tyre', 'painted_wooden_nightstand',
    'planter_box_01', 'modern_arm_chair_01',
]


def pide(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'sin-senal-build'}), timeout=120).read()


def baja(url, destino):
    if not destino.exists():
        destino.parent.mkdir(parents=True, exist_ok=True)
        datos = pide(url)
        destino.write_bytes(datos)
    return destino


def lista(nombre):
    return json.loads(baja(f'https://api.polyhaven.com/files/{nombre}', BAJADA / 'listas' / f'{nombre}.json').read_text())


def material(par):
    nombre, (origen, medio, propio, contraste) = par
    f = lista(origen)
    rutas = {k: baja(f[v]['1k']['jpg']['url'], BAJADA / 'materiales' / f'{origen}_{k}.jpg') for k, v in (('color', 'Diffuse'), ('normal', 'nor_gl'), ('arm', 'arm'))}
    a = np.asarray(Image.open(rutas['color']).convert('RGB'), np.float32)
    gris = a.mean(2, keepdims=True)
    a = gris + (a - gris) * propio
    a = (a - a.mean((0, 1))) * contraste + a.mean((0, 1))
    a = np.clip(a * (np.array(medio) / a.mean((0, 1))), 0, 255).astype(np.uint8)
    d = SALIDA / 'materiales'
    if nombre == 'tabla':  # la veta va acostada
        a = np.rot90(a)
    Image.fromarray(a).save(d / f'{nombre}_color.webp', quality=78, method=6)
    n = np.asarray(Image.open(rutas['normal']).convert('RGB'))
    if nombre == 'tabla':
        n = np.rot90(np.stack([255 - n[..., 1], n[..., 0], n[..., 2]], 2))
    Image.fromarray(n).save(d / f'{nombre}_normal.webp', quality=82, method=6)
    Image.open(rutas['arm']).convert('RGB').resize((512, 512), Image.LANCZOS).save(d / f'{nombre}_arm.webp', quality=78, method=6)


def cielo(par):
    nombre, origen = par
    f = lista(origen)
    im = Image.open(baja(f['tonemapped']['url'], BAJADA / 'cielos' / f'{origen}.jpg')).convert('RGB')
    w, h = im.size
    im.crop((0, 0, w, h // 2 + h // 40)).resize((3072, 806), Image.LANCZOS).save(SALIDA / 'cielos' / f'{nombre}.webp', quality=80, method=6)


def modelo(nombre):
    g = lista(nombre)['gltf']['1k']['gltf']
    base = BAJADA / 'modelos' / nombre
    escena = json.loads(baja(g['url'], base / f'{nombre}.gltf').read_text())
    d = SALIDA / 'modelos' / nombre
    d.mkdir(parents=True, exist_ok=True)
    for ruta, v in g['include'].items():
        f = baja(v['url'], base / ruta)
        if f.suffix == '.bin':
            (d / f.name).write_bytes(f.read_bytes())
        else:
            im = Image.open(f)
            im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
            lado = 512 if '_diff' in f.name else 384
            im.thumbnail((lado, lado), Image.LANCZOS)
            im.save(d / f'{f.stem}.webp', quality=80, method=6)
    for i in escena.get('images', []):
        i['uri'] = pathlib.Path(i['uri']).stem + '.webp'
        i['mimeType'] = 'image/webp'
    for b in escena['buffers']:
        b['uri'] = pathlib.Path(b['uri']).name
    (d / 'm.gltf').write_text(json.dumps(escena, separators=(',', ':')))


def sigue(fn):
    def corre(x):
        try:
            fn(x)
        except Exception as e:  # uno que falle no frena al resto
            print('no se pudo', x, repr(e)[:160])
    return corre


for c in ('materiales', 'cielos', 'modelos'):
    (SALIDA / c).mkdir(parents=True, exist_ok=True)
with ThreadPoolExecutor(4) as p:
    list(p.map(sigue(material), MATERIALES.items()))
    list(p.map(sigue(cielo), CIELOS.items()))
    list(p.map(sigue(modelo), MODELOS))
for c in ('materiales', 'cielos', 'modelos'):
    print(c, sum(f.stat().st_size for f in (SALIDA / c).rglob('*') if f.is_file()) // 1000, 'KB')
