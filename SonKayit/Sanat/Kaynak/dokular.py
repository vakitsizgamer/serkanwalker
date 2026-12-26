#!/usr/bin/env python3
"""Makes the tileable surface textures of the facility from CC0 Poly Haven scans plus procedural detail.

Usage: dokular.py <folder with *_renk.jpg etc.> <output folder>
Writes <name>_renk.jpg, <name>_normal.jpg (OpenGL, as Unity expects) and <name>_maske.png
(R metallic, G occlusion, A smoothness: one file serves both URP Lit slots).
"""
import concurrent.futures as cf, pathlib, sys
import numpy as np
from PIL import Image

SRC, OUT = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)

# The denim scan has a sewn seam in the middle; bedding uses the clean strip beside it (2048 px source).
CROP = {'denim_fabric': (30, 30, 800, 800)}


def load(name, kind, size):
    im = Image.open(SRC / f'{name}_{kind}.jpg').convert('RGB' if kind in ('renk', 'normal') else 'L').resize((size, size), Image.LANCZOS, CROP.get(name))
    return np.asarray(im, np.float32) / 255


def lum(c): return c @ np.array([.3, .59, .11], np.float32)
def stretch(a, lo=2, hi=98): p, q = np.percentile(a, [lo, hi]); return np.clip((a - p) / (q - p + 1e-6), 0, 1)
def mix(a, b, t): return a + (b - a) * t[..., None]
def rgb(*v): return np.array(v, np.float32) / 255


def noise(size, scale, seed, aspect=1.0):
    """Tileable noise: white noise filtered in frequency space. Scale is the number of blobs across the tile."""
    r = np.random.default_rng(seed).standard_normal((size, size)).astype(np.float32)
    fy, fx = np.fft.fftfreq(size)[:, None] * size, np.fft.rfftfreq(size)[None] * size
    f = np.sqrt((fx * aspect) ** 2 + fy ** 2)
    return stretch(np.fft.irfft2(np.fft.rfft2(r) * np.exp(-(f / scale) ** 2), (size, size)).astype(np.float32))


def normal_from(h, metres, depth):
    """Height 0..1 to a tangent space normal map. Metres is the tile size, depth the relief in metres."""
    s = h.shape[0] * depth / metres / 2
    dx, dy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s
    n = np.stack([-dx, dy, np.ones_like(h)], -1)
    return n / np.linalg.norm(n, axis=-1, keepdims=True) * .5 + .5


def blend_normals(a, b, k=1.0):
    a, b = a * 2 - 1, b * 2 - 1
    n = np.stack([a[..., 0] + b[..., 0] * k, a[..., 1] + b[..., 1] * k, a[..., 2]], -1)
    return n / np.linalg.norm(n, axis=-1, keepdims=True) * .5 + .5


def save(name, colour, normal, metal, ao, smooth, mask_size=512):
    to8 = lambda a: (np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)
    Image.fromarray(to8(colour)).save(OUT / f'{name}_renk.jpg', quality=88)
    Image.fromarray(to8(normal)).save(OUT / f'{name}_normal.jpg', quality=90)
    one = np.ones(ao.shape, np.float32)
    m = np.stack([one * metal, ao, one * 0, one * smooth], -1)
    # Resized channel by channel, because PIL would premultiply by alpha.
    Image.merge('RGBA', [Image.fromarray(to8(m[..., i])).resize((mask_size, mask_size), Image.BOX) for i in range(4)]).save(OUT / f'{name}_maske.png', optimize=True)
    return name


def salt_wall():
    """Rock salt cut by a roadheader: pale grey-white, wavy darker clay seams, rows of pick grooves. One tile is 3 m."""
    n = 2048
    v, u = np.mgrid[0:n, 0:n].astype(np.float32) / n
    rock, fine = stretch(load('rock_face_03', 'yukseklik', n)), stretch(load('rough_concrete', 'yukseklik', n))
    big, warp, patch = noise(n, 5, 1), noise(n, 3, 2, .5), noise(n, 9, 3)
    phase = 40 * v + 5 * np.sin(2 * np.pi * u) * .35 + 2.2 * warp
    groove = np.abs((phase % 1) * 2 - 1) ** 1.6 * np.clip(patch * 2.2 - .5, 0, 1)
    h = .52 * rock + .22 * groove + .12 * fine + .25 * big
    # Strata: one random sequence of light and dark beds up the wall, gently folded, with crisp laminae inside them.
    r = np.random.default_rng(5); k = np.fft.rfftfreq(n) * n
    bed = lambda cut: stretch(np.fft.irfft(np.fft.rfft(r.standard_normal(n)) * np.exp(-(k / cut) ** 2), n).astype(np.float32), 5, 95)
    fold = v + .035 * (noise(n, 3, 2, .35) - .5) + .012 * (noise(n, 14, 7, .4) - .5) + .006 * (rock - .5) + .01 * np.sin(2 * np.pi * u)
    row = (fold * n).astype(np.int32) % n
    broad, lamina = bed(9)[row], bed(110)[row]
    seam = np.clip((.36 - broad) * 3.2, 0, 1) * (.65 + .5 * lamina)
    grain = stretch(.55 * rock + .3 * fine + .2 * noise(n, 220, 8))
    c = mix(rgb(203, 205, 206), rgb(243, 241, 236), stretch(.5 * grain + .35 * broad + .3 * big))
    c = mix(c, rgb(150, 146, 141), np.clip(seam * (.45 + .6 * grain) + np.clip(.22 - lamina, 0, 1) * 1.1, 0, .85))
    c = mix(c, rgb(219, 201, 176), np.clip(broad - .78, 0, 1) * 1.6 * noise(n, 5, 6))
    c *= (.86 + .14 * stretch(h))[..., None]
    ao = .55 + .45 * stretch(h, 1, 60)
    smooth = .18 + .34 * np.clip(stretch(fine) - .35, 0, 1) + .12 * (1 - seam)
    return save('tuz_duvar', c, normal_from(h, 3, .055), 0, ao, smooth, 1024)


def salt_floor():
    """Trodden salt crust, used for drifts, rubble and loose blocks. One tile is 2 m."""
    n = 1024
    a, b = stretch(load('rough_concrete', 'yukseklik', n)), stretch(load('snow_02', 'yukseklik', n))
    big = noise(n, 6, 11); h = .5 * a + .3 * b + .4 * big
    c = mix(rgb(178, 177, 174), rgb(243, 242, 238), stretch(h + .25 * noise(n, 60, 12)))
    return save('tuz_zemin', c, normal_from(h, 2, .03), 0, .6 + .4 * stretch(h, 1, 70), .15 + .3 * stretch(noise(n, 160, 13)) ** 3)


def scan(name, out, size=1024, colour=None, metal=None, smooth=(0, 1), normal=1.0):
    """A scan with an optional colour treatment. Smoothness is 1 - roughness mapped into the given range."""
    c, nm, ao = load(name, 'renk', size), load(name, 'normal', size), load(name, 'ao', size)
    s = smooth[0] + (smooth[1] - smooth[0]) * (1 - load(name, 'puruz', size))
    m = np.zeros((size, size), np.float32)
    if colour: c, m = colour(c, size)
    if metal is not None: m = m * 0 + metal
    if normal != 1: nm = blend_normals(np.dstack([np.full((size, size, 2), .5, np.float32), np.ones((size, size), np.float32)]), nm, normal)
    return save(out, c, nm, m, ao, s)


def recolour_paint(paint, bare):
    """Keeps chips, cracks and dirt of a painted scan but changes the paint. Bare spots are found by their distance from the main hue."""
    def f(c, size):
        main = np.median(c.reshape(-1, 3), 0); rel = lum(c) / lum(main)
        chroma = np.linalg.norm(c / (lum(c)[..., None] + 1e-3) - main / lum(main), axis=-1)
        chip = np.clip((chroma - .28) * 5, 0, 1)
        return mix(rgb(*paint) * rel[..., None], rgb(*bare) * rel[..., None] ** 1.2, chip), chip * 0
    return f


def rusted(paint):
    def f(c, size):
        main = np.median(c.reshape(-1, 3), 0); rel = lum(c) / (lum(main) + 1e-3)
        rust = np.clip((c[..., 0] - c[..., 1]) * 6 - .1, 0, 1)
        return mix(np.clip(rgb(*paint) * rel[..., None], 0, 1), c * 1.15, rust), np.zeros((size, size), np.float32)
    return f


def soot(c, size):
    k = np.clip(noise(size, 5, 31) * 1.3, .25, 1); base = lum(c)[..., None] * rgb(96, 84, 76) * 1.6
    return mix(base, rgb(17, 15, 14), k), np.zeros((size, size), np.float32)


def grade(gain, sat, tint=(255, 255, 255)):
    return lambda c, size: (np.clip((lum(c)[..., None] + (c - lum(c)[..., None]) * sat) * gain * rgb(*tint), 0, 1), np.zeros((size, size), np.float32))


JOBS = [
    (salt_wall, ()), (salt_floor, ()),
    # The two-tone corridor paint of a Turkish state hospital: washable green below, whitewash above.
    (scan, ('peeling_painted_wall', 'boya_yesil', 1024, recolour_paint((126, 156, 138), (196, 192, 184)), None, (.05, .75))),
    (scan, ('peeling_painted_wall', 'boya_mavi', 1024, recolour_paint((112, 138, 156), (196, 192, 184)), None, (.05, .75))),
    (scan, ('long_white_tiles', 'karo_duvar', 1024, grade(1.0, .7), None, (.1, .95))),
    (scan, ('worn_tile_floor', 'karo_zemin', 1024, grade(1.9, .45, (236, 244, 246)), None, (.05, .8))),
    (scan, ('old_linoleum_flooring_01', 'musamba', 1024, grade(.72, .55), None, (.05, .8))),
    (scan, ('rubber_tiles', 'kaucuk', 1024, grade(1.9, .6), None, (0, .7))),
    (scan, ('concrete_floor_worn_001', 'beton', 1024, grade(1.35, .5), None, (0, .9))),
    (scan, ('green_metal_rust', 'celik_krem', 1024, rusted((186, 182, 164)), None, (.05, .7))),
    (scan, ('green_metal_rust', 'celik_yesil', 1024, rusted((94, 116, 104)), None, (.05, .7))),
    (scan, ('green_metal_rust', 'celik_kirmizi', 1024, rusted((150, 44, 34)), None, (.05, .7))),
    (scan, ('green_metal_rust', 'celik_kurum', 1024, soot, None, (0, .25))),
    (scan, ('metal_plate_02', 'celik_ciplak', 1024, grade(1.7, .5), .85, (.1, .8))),
    (scan, ('denim_fabric', 'kumas', 1024, lambda c, s: (np.clip(rgb(206, 204, 194) * (.8 + .2 * stretch(lum(c)))[..., None], 0, 1), np.zeros((s, s), np.float32)), None, (0, .12), .5)),
    (scan, ('denim_fabric', 'battaniye', 1024, lambda c, s: (np.clip(rgb(96, 88, 78) * (.6 + .5 * stretch(lum(c)))[..., None], 0, 1), np.zeros((s, s), np.float32)), None, (0, .08), .9)),
]


def run(i): f, args = JOBS[i]; return f(*args)


if __name__ == '__main__':
    with cf.ProcessPoolExecutor(4) as ex:
        for f in [ex.submit(run, i) for i in range(len(JOBS))]: print('ok', f.result(), flush=True)
