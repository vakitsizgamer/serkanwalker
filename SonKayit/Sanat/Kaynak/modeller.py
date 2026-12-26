"""Original models of the facility. Run: blender -b -P modeller.py"""
import sys, pathlib, random; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from ortak import *
from mathutils import noise
reset(); random.seed(4)


def out(name, *objs, budget=None):
    if budget: a = objs[0]; objs = (lod(a, 10 ** 9, '_LOD0'), lod(a, budget, '_LOD1')); bpy.data.objects.remove(a)
    export(objs, 'Ozel', name); print('OZEL', name, MODELS[f'Ozel/{name}']['triangles'], MODELS[f'Ozel/{name}']['size'], flush=True)


# Doors. The frame stands in the middle of the 0.4 m wall; leaves turn around their own origin at the hinge.
def frame(name, w, h, mat, depth=.56):
    b = Build(name); t = .07
    for s in (-1, 1): b.box(mat, (t, depth, h + t), (s * (w / 2 + t / 2), 0, 0), bevel=.006)
    b.box(mat, (w, depth, t), (0, 0, h), bevel=.006).box('celik_ciplak', (w, depth, .012), (0, 0, .002), bevel=.003)
    for s in (-1, 1):
        for y in (-1, 1): b.box(mat, (.06, .02, h + .13), (s * (w / 2 + .095), y * (depth / 2 - .01), 0), bevel=.004)
    for y in (-1, 1): b.box(mat, (w + .25, .02, .06), (0, y * (depth / 2 - .01), h + .07), bevel=.004)
    out(name, b.done())


def leaf(name, w, h, front, back, window=False, bar=False):
    b = Build(name); t = .046; c = w / 2
    if window:
        x0, z0, ww, wh = c - .17, 1.25, .34, .55
        for at, size in (((x0 / 2, 0, 0), (x0, t, h)), (((x0 + ww + w) / 2, 0, 0), (w - x0 - ww, t, h)), ((c, 0, 0), (ww, t, z0)), ((c, 0, z0 + wh), (ww, t, h - z0 - wh))): b.box(front, size, at, bevel=0)
        b.box('cam', (ww, .008, wh), (c, 0, z0), bevel=0)
        for y in (-1, 1):
            for at, size in (((c - ww / 2, y * .026, z0 - .02), (.03, .012, wh + .04)), ((c + ww / 2, y * .026, z0 - .02), (.03, .012, wh + .04)), ((c, y * .026, z0 - .03), (ww, .012, .03)), ((c, y * .026, z0 + wh), (ww, .012, .03))): b.box('celik_ciplak', size, at, bevel=.003)
        for i in range(1, 8): b.box('krom', (.0025, .003, wh), (x0 + ww * i / 8, 0, z0), bevel=0); b.box('krom', (ww, .003, .0025), (c, 0, z0 + wh * i / 8), bevel=0)
    else:
        b.box(front, (w, t / 2, h), (c, -t / 4, 0), bevel=.003).box(back, (w, t / 2, h), (c, t / 4, 0), bevel=.003)
        if not bar:
            for y in (-1, 1): b.box(front if y < 0 else back, (w - .24, .006, .7), (c, y * (t / 2 + .002), .3), bevel=.003).box(front if y < 0 else back, (w - .24, .006, .8), (c, y * (t / 2 + .002), 1.15), bevel=.003)
    for y in (-1, 1): b.box('celik_ciplak', (w - .06, .004, .22), (c, y * (t / 2 + .003), .03), bevel=.002)
    for z in (.2, h / 2, h - .3): b.cylinder('celik_ciplak', .012, .11, (0, -t / 2, z), sides=10)
    if bar:
        for y in (-1, 1): b.tube('celik_ciplak', [(.12, y * .03, 1.02), (.12, y * .1, 1.02), (w - .12, y * .1, 1.02), (w - .12, y * .03, 1.02)], .014)
    else:
        for y in (-1, 1): b.box('celik_ciplak', (.045, .008, .2), (w - .08, y * (t / 2 + .004), .95), bevel=.003).tube('krom', [(w - .08, y * .02, 1.05), (w - .08, y * .07, 1.05), (w - .2, y * .07, 1.05)], .009)
    out(name, b.done())


frame('kapi_kasa', 1.0, 2.1, 'celik_krem'); frame('yangin_kasa', 1.3, 2.15, 'celik_kirmizi'); frame('asansor_kasa', 1.7, 2.3, 'celik_ciplak', .4)
leaf('kapi_kanat', .99, 2.08, 'celik_yesil', 'celik_yesil'); leaf('kapi_kanat_cam', .99, 2.08, 'celik_krem', 'celik_krem', window=True)
leaf('yangin_kanat', 1.29, 2.13, 'celik_kirmizi', 'celik_kurum', bar=True)

for n in (21, 22, 23, 24):
    b = Build('d'); w, d, h = .38, .48, 1.85
    b.box('celik_yesil', (w, d - .02, h), (0, .01, 0), bevel=.004).box('celik_yesil', (w - .03, .018, h - .1), (0, -d / 2 + .005, .07), bevel=.004)
    for i in range(5):
        for z in (h - .3, .28): b.box('plastik_siyah', (.2, .004, .008), (0, -d / 2 - .005, z + i * .025), bevel=0)
    b.box('celik_ciplak', (.02, .025, .13), (w / 2 - .05, -d / 2 - .012, .95), bevel=.004)
    if n != 24: b.cylinder('pirinc', .02, .012, (w / 2 - .05, -d / 2 - .02, .9), (90, 0, 0), sides=14)
    b.label(f'd{n}', (.09, .068), (-.05, -d / 2 - .0055, 1.62)).label(f'i{n}', (.15, .056), (-.03, -d / 2 - .0055, 1.45))
    if n == 23: b.label('gece_kusu', (.13, .081), (.03, -d / 2 - .0055, 1.2), (0, -7, 0))
    out(f'dolap_{n}', b.done())

b = Build('t'); b.box('celik_ciplak', (.13, .035, .21), (0, -.0175, -.105), bevel=.006).box('plastik_siyah', (.09, .004, .035), (0, -.036, .055), bevel=.001).box('isik_kirmizi', (.008, .004, .008), (.04, -.037, .092), bevel=0)
for i in range(12): b.box('plastik_krem', (.026, .01, .024), (-.032 + (i % 3) * .032, -.039, .02 - (i // 3) * .032), bevel=.003)
out('tus_takimi', b.done())

# The halite reader: a light arm over a cradle that holds one crystal.
b = Build('k'); b.box('celik_krem', (.74, .52, .78), (0, 0, .06), bevel=.012).box('plastik_siyah', (.68, .46, .06), (0, .01, 0), bevel=0)
b.box('celik_ciplak', (.78, .56, .03), (0, 0, .84), bevel=.006).box('plastik_siyah', (.3, .1, .22), (-.2, .16, .87), bevel=.01).box('isik_yesil', (.24, .004, .15), (-.2, .108, .9), bevel=0)
b.lathe('celik_ciplak', [(0, .87), (.12, .87), (.125, .9), (.1, .915), (.085, .9), (0, .9)], (.17, -.04, 0), 28)
b.tube('krom', [(.33, .18, .86), (.33, .18, 1.28), (.31, .14, 1.36), (.17, -.04, 1.38)], .014, 10).lathe('plastik_siyah', [(0, 1.4), (.045, 1.4), (.05, 1.33), (.03, 1.26), (0, 1.262)], (.17, -.04, 0), 20)
b.cylinder('halit_mor', .022, .004, (.17, -.04, 1.257), sides=16)
for i in range(6): b.cylinder('plastik_krem' if i else 'isik_kirmizi', .011, .012, (-.3 + i * .045, -.17, .868), sides=12)
for i in range(7): b.box('plastik_siyah', (.5, .004, .012), (0, -.262, .2 + i * .03), bevel=0)
b.tube('lastik', [(-.3, .27, .3), (-.34, .4, .1), (-.5, .5, .02), (-.9, .52, .02)], .014); out('okuyucu_konsol', b.done())


def crystal(name, seed, size, count):
    """Halite grows as intergrown cubes with stepped faces."""
    r = random.Random(seed); b = Build(name)
    for i in range(count):
        s = size * (1 if i == 0 else r.uniform(.3, .65)); a = r.uniform(0, 6.28); d = 0 if i == 0 else size * r.uniform(.35, .6)
        b.box('halit_mor', (s, s * r.uniform(.9, 1.1), s * r.uniform(.8, 1.15)), (math.cos(a) * d, math.sin(a) * d, -.12 * s if i else 0), (r.uniform(-9, 9), r.uniform(-9, 9), r.uniform(0, 90)), bevel=s * .02)
        for q in range(2 if i < 3 else 0): b.box('halit_mor', (s * (.7 - q * .22),) * 2 + (s * .06,), (math.cos(a) * d, math.sin(a) * d, s * (.9 + q * .05)), (0, 0, r.uniform(0, 90)), bevel=s * .01)
    out(name, b.done())
crystal('kristal_kucuk', 2, .085, 5); crystal('kristal_buyuk', 7, .34, 13)

b = Build('h'); b.box('plastik_krem', (.32, .32, .1), (0, 0, -.1), bevel=.012).label('izgara', (.28, .28), (0, 0, -.1005), (90, 0, 0)).cylinder('isik_kirmizi', .006, .003, (.135, -.135, -.102), sides=10).cylinder('celik_ciplak', .012, .4, (0, 0, 0), sides=8); out('hoparlor', b.done())

# Lift: a cage cabin with a folding gate in two halves.
b = Build('a'); w, d, h = 1.66, 1.7, 2.3
b.box('celik_ciplak', (w, d, .06), (0, d / 2, -.05), bevel=0).box('celik_ciplak', (w, d, .05), (0, d / 2, h), bevel=0).box('celik_yesil', (w, .03, h), (0, d - .015, 0), bevel=0)
for s in (-1, 1):
    b.box('celik_yesil', (.03, d, 1.1), (s * (w / 2 - .015), d / 2, 0), bevel=0)
    for i in range(12): b.box('celik_ciplak', (.014, .014, 1.2), (s * (w / 2 - .02), .08 + i * .14, 1.1), bevel=0)
    b.tube('krom', [(s * (w / 2 - .09), .15, .95), (s * (w / 2 - .09), d - .15, .95)], .017)
b.box('celik_krem', (.16, .05, .42), (.62, d - .05, 1.0), bevel=.006)
for i, m in enumerate(('isik_sari', 'plastik_krem', 'plastik_krem', 'plastik_krem')): b.cylinder(m, .018, .014, (.62, d - .075, 1.34 - i * .08), (90, 0, 0), sides=14)
b.box('isik_sari', (.5, .12, .02), (0, d / 2, h - .02), bevel=.004); out('asansor_kabin', b.done())
b = Build('g')
for i in range(8): b.box('celik_ciplak', (.022, .022, 2.22), (.02 + i * .115, 0, .03), bevel=.003)
for z in (.1, 1.1, 2.15): b.box('celik_ciplak', (.84, .03, .035), (.42, 0, z), bevel=.003)
for i in range(7):
    for z in (.15, .95, 1.55): b.tube('krom', [(.02 + i * .115, .014, z), (.135 + i * .115, .014, z + .5)], .005, 5)
out('asansor_kapi', b.done())

# Handheld radio and its wall box.
b = Build('r'); b.box('celik_yesil', (.075, .04, .17), (0, 0, 0), bevel=.007).cylinder('lastik', .008, .16, (.022, .004, .17), r2=.005, sides=10).cylinder('plastik_siyah', .011, .02, (-.018, 0, .17), sides=12)
for i in range(6): b.box('plastik_siyah', (.05, .003, .004), (0, -.021, .085 + i * .01), bevel=0)
b.box('isik_sari', (.03, .003, .012), (0, -.021, .055), bevel=0).box('plastik_siyah', (.012, .02, .06), (-.042, 0, .07), bevel=.003); out('telsiz', b.done())
b = Build('r'); W, D, H = .3, .13, .38
b.box('celik_kirmizi', (W, .01, H), (0, -.005, -H / 2), bevel=0)
for s in (-1, 1): b.box('celik_kirmizi', (.012, D, H), (s * (W / 2 - .006), -D / 2, -H / 2), bevel=.002)
for z in (-H / 2, H / 2 - .012): b.box('celik_kirmizi', (W, D, .012), (0, -D / 2, z), bevel=.002)
b.box('celik_kirmizi', (W, .012, H), (-W / 2 - .13, -D - .06, -H / 2), (0, 0, 62), bevel=.002).box('celik_ciplak', (.1, .07, .008), (0, -.045, -.12), bevel=.002); out('telsiz_kutusu', b.done())


# Bedding.
def cloth(b, mat, w, d, z, thick, bump, seed, hang=0, x0=0, y0=0, nx=26, ny=44):
    """A rounded slab with soft noise; hang lets the long sides drop."""
    faces = []; grid = {}
    for side in (0, 1):
        for i in range(nx + 1):
            for j in range(ny + 1):
                u, v = i / nx * 2 - 1, j / ny * 2 - 1; e = max(0, 1 - ((abs(u) ** 10 + abs(v) ** 14)))
                n = noise.noise(Vector((u * 2.3 + seed, v * 4.1, seed * 1.7))) * bump + noise.noise(Vector((u * 7 + seed, v * 9, 3))) * bump * .35
                drop = hang * max(0, (abs(u) - .86) / .14) ** 1.5 * (1 + .25 * noise.noise(Vector((v * 6, seed, u))))
                top = z + thick * (.35 + .65 * e ** .5) + n - drop; low = z + (0 if not hang else n - drop - .0)
                grid[side, i, j] = b.bm.verts.new((x0 + u * w / 2, y0 + v * d / 2, top if side else min(low, top - .004)))
    for side in (0, 1):
        for i in range(nx):
            for j in range(ny): faces.append(b.bm.faces.new([grid[side, i, j], grid[side, i + 1, j], grid[side, i + 1, j + 1], grid[side, i, j + 1]][::1 if side else -1]))
    rim = [(i, 0) for i in range(nx)] + [(nx, j) for j in range(ny)] + [(i, ny) for i in range(nx, 0, -1)] + [(0, j) for j in range(ny, 0, -1)]
    for a, c in zip(rim, rim[1:] + rim[:1]): faces.append(b.bm.faces.new([grid[0, *a], grid[0, *c], grid[1, *c], grid[1, *a]]))
    b._finish(faces, mat, Matrix(), 0, smooth=True)

def bedding(name, neat):
    b = Build(name); cloth(b, 'kumas', .86, 1.9, 0, .13, .006, 1); cloth(b, 'kumas', .56, .36, .115, .11, .016, 4, y0=-.72, nx=18, ny=12)
    if neat:
        cloth(b, 'battaniye', .94, 1.3, .13, .018, .004, 9, hang=.16, y0=.28)
        for y in (-.1, .55): b.tube('lastik', [(-.47, y, 0), (-.47, y, .15), (0, y, .163), (.47, y, .15), (.47, y, 0)], .012, 6).box('krom', (.05, .035, .01), (.2, y, .163), bevel=.002)
    else: cloth(b, 'battaniye', .8, .72, .13, .05, .075, 13, hang=.2, x0=.1, y0=.55, nx=30, ny=30)
    out(name, b.done(), budget=1200)
bedding('yatak_ortusu_duz', True); bedding('yatak_ortusu_dagin', False)

# A tulip-shaped tea glass on its saucer.
glass = [(0, .012), (.019, .012), (.021, .02), (.0235, .04), (.0185, .062), (.0205, .08), (.0265, .098), (.0255, .098), (.0195, .08), (.0175, .062), (.0222, .04), (.0195, .022), (0, .018)]
for name, level in (('cay_bardagi', .078), ('cay_bardagi_bos', 0)):
    b = Build(name); b.lathe('cam', glass).lathe('kumas', [(0, .002), (.03, .002), (.052, .011), (.054, .013), (.03, .006), (0, .006)], sides=28)
    if level: b.lathe('cay', [(0, .019), (.019, .023), (.0216, .04), (.017, .062), (.0186, level), (0, level)])
    b.tube('krom', [(-.045, -.02, .014), (.0, -.036, .012), (.04, -.03, .014)], .0022, 6); out(name, b.done())

b = Build('t')
for s in (-1, 1): b.box('terlik', (.09, .25, .018), (s * .065, 0, 0), bevel=.008).tube('terlik', [(s * .065 - .042, -.03, .016), (s * .065 - .03, -.045, .05), (s * .065, -.05, .062), (s * .065 + .03, -.045, .05), (s * .065 + .042, -.03, .016)], .014, 8)
out('terlikler', b.done())
b = Build('c'); b.tube('kuru_ot', [(0, 0, .004), (.06, .01, .007), (.13, .005, .006), (.18, .02, .01)], .0022, 5)
for i in range(9): a = i * .7; b.box('kuru_ot', (.022, .009, .0015), (.185 + .012 * math.cos(a), .02 + .012 * math.sin(a), .008), (18 * math.sin(a), 14, math.degrees(a)), bevel=0)
for x in (.05, .09): b.box('kuru_ot', (.03, .01, .001), (x, .014, .005), (0, 8, 40), bevel=0)
out('kuru_cicek', b.done())


def block(b, size, at, rot, seed):
    """A broken piece of rock salt: a box cut by random planes, then roughened."""
    r = random.Random(seed); t = bmesh.new(); bmesh.ops.create_cube(t, size=1)
    for _ in range(5):
        n = Vector([r.uniform(-1, 1) for _ in range(3)]).normalized()
        bmesh.ops.bisect_plane(t, geom=t.verts[:] + t.edges[:] + t.faces[:], plane_co=n * r.uniform(.36, .5), plane_no=n, clear_outer=True)
        bmesh.ops.holes_fill(t, edges=[e for e in t.edges if e.is_boundary])
    bmesh.ops.triangulate(t, faces=t.faces[:]); bmesh.ops.subdivide_edges(t, edges=t.edges[:], cuts=1, use_grid_fill=False)
    for v in t.verts: v.co += v.co.normalized() * noise.noise(v.co * 4 + Vector((seed, 0, 0))) * .07
    m = Matrix.Translation(at) @ euler(rot) @ Matrix.Diagonal((*size, 1)); t.transform(m); me = bpy.data.meshes.new('t'); t.to_mesh(me); t.free()
    k = len(b.bm.faces); b.bm.from_mesh(me); bpy.data.meshes.remove(me); b.bm.faces.ensure_lookup_table(); s = b.slot('tuz_zemin')
    for f in b.bm.faces[k:]: f.material_index = s; f.smooth = False
for i, size in enumerate(((.5, .4, .32), (.3, .34, .22), (.17, .13, .12)), 1): b = Build('b'); block(b, size, (0, 0, size[2] * .38), (0, 0, 20 * i), i + 20); out(f'tuz_blok_{i}', b.done())
b = Build('p'); block(b, (.07, .05, .045), (0, 0, .018), (0, 0, 0), 77); out('tuz_parcasi', b.done())

# The collapse at the north end: a ramp of blocks reaching the vault.
b = Build('g')
for i in range(150):
    y = random.uniform(0, 2.6); top = max(.15, 3.1 * (1 - y / 2.7) ** .8); s = random.uniform(.25, .95) * (1.1 - y * .22); z = random.uniform(0, top)
    if z < top * .45 and i > 95: z = top * random.uniform(.6, 1)
    block(b, (s, s * random.uniform(.6, 1), s * random.uniform(.5, .9)), (random.uniform(-1.5, 1.5), -y, z), (random.uniform(-40, 40), random.uniform(-40, 40), random.uniform(0, 360)), i)
out('gocuk', b.done(), budget=5000)

# Hasan's bench of salt bricks. One brick is loose and hides a hole.
def bricks(b, w, rows, skip=None):
    bw, bh, d = .36, .15, .42
    for r in range(rows):
        n = int(w / bw) + (r % 2)
        for i in range(n):
            x0 = -w / 2 + (i - .5 * (r % 2)) * bw; x1 = min(w / 2, x0 + bw); x0 = max(-w / 2, x0)
            if (r, i) == skip:
                b.box('tuz_zemin', (x1 - x0, .02, bh), ((x0 + x1) / 2, d / 2 - .02, r * bh), bevel=0); print('BOSLUK', round((x0 + x1) / 2, 3), r * bh, x1 - x0); continue
            q = random.uniform(-.008, .008); b.box('tuz_zemin', (x1 - x0 - .008, d, bh - .008), ((x0 + x1) / 2, q, r * bh), (0, 0, random.uniform(-.8, .8)), bevel=.012)
b = Build('s'); bricks(b, 1.8, 3, (1, 3)); b.box('battaniye', (1.76, .44, .03), (0, 0, .447), bevel=.012); out('tuz_sedir', b.done())
b = Build('t'); b.box('tuz_zemin', (.345, .16, .14), (0, .08, 0), bevel=.012); out('tuz_tugla', b.done())

# Signs and papers. Each has a thin backing so that it is never invisible from behind.
def sheet(name, region, w, h, back='kumas', t=.002, lie=False):
    b = Build(name); b.box(back, (w, t, h), (0, -t / 2, -h / 2), bevel=0).label(region, (w, h), (0, -t - .0006, 0)); o = b.done()
    if lie: o.data.transform(Matrix.Rotation(-math.pi / 2, 4, 'X')); o.data.transform(Matrix.Translation((0, 0, 0)))
    out(name, o)
sheet('levha', 'levha', .56, .42, 'celik_ciplak', .006); sheet('cizelge', 'cizelge', .42, .54); sheet('ilac_karti', 'ilac_karti', .15, .2); sheet('not_kapi', 'not_kapi', .15, .133)
sheet('dosya', 'dosya', .23, .3, 'plastik_krem', .008, lie=True); sheet('fotograf', 'foto', .15, .195); sheet('takvim', 'takvim', .27, .36); sheet('ayna_izi', 'ayna', .42, .56, t=.0004); sheet('elektrik', 'elektrik', .16, .16, 'celik_ciplak', .003); sheet('derinlik', 'derinlik', .6, .6, 'celik_ciplak', .004); sheet('yangin_levhasi', 'yangin', .56, .24, 'celik_ciplak', .004); sheet('kalp', 'kalp', .05, .05)
for n in ('klinik', 'tasiyici', 'vardiya', 'yemekhane', 'asansor', 'hasan'): sheet(f'tabela_{n}', f'kapi_{n}', .56, .14, 'celik_ciplak', .006)
for n in ('asansor', 'klinik'): sheet(f'ok_{n}', f'ok_{n}', .56, .14, 'celik_ciplak', .006)
b = Build('p'); b.box('kuru_ot', (1.2, .018, .8), (0, -.009, -.4), bevel=0)
for at, size in (((0, -.014, .39), (1.24, .028, .03)), ((0, -.014, -.42), (1.24, .028, .03)), ((-.605, -.014, -.42), (.03, .028, .84)), ((.605, -.014, -.42), (.03, .028, .84))): b.box('celik_ciplak', size, at, bevel=.003)
out('mantar_pano', b.done())

# Screws laid out by size on a handkerchief.
b = Build('m'); cloth(b, 'kumas', .3, .24, 0, .003, .002, 5, nx=14, ny=12)
for i in range(11): s = .6 + i * .09; b.cylinder('pirinc', .0032 * s, .012 * s, (-.115 + i * .023, -.02, .0065), (90, 0, 0), sides=8).cylinder('pirinc', .0062 * s, .003 * s, (-.115 + i * .023, -.02, .0065), (90, 0, 0), sides=10)
b.cylinder('celik_ciplak', .003, .11, (-.06, .06, .008), (0, 90, 8), sides=8).cylinder('plastik_siyah', .009, .07, (.05, .075, .01), (0, 90, 8), sides=10); out('vidalar', b.done())
b = Build('s'); b.lathe('kumas', [(0, 0), (.018, 0), (.019, .008), (.015, .012), (.015, .05), (.019, .054), (.018, .062), (0, .062)], sides=18).cylinder('pirinc', .011, .008, (0, 0, .062), sides=14); out('sigorta', b.done())
b = Build('y'); b.lathe('celik_kirmizi', [(0, 0), (.07, 0), (.075, .01), (.075, .42), (.055, .48), (.022, .5), (.022, .53), (0, .53)], sides=24).box('plastik_siyah', (.03, .1, .012), (0, -.02, .56), (-14, 0, 0), bevel=.003).box('plastik_siyah', (.03, .09, .01), (0, -.02, .535), bevel=.003).tube('lastik', [(.02, 0, .52), (.08, 0, .5), (.098, -.01, .4), (.09, -.02, .14)], .009, 8).box('celik_ciplak', (.17, .01, .03), (0, .07, .3), bevel=0); out('yangin_tupu', b.done())

# Clinic furniture.
b = Build('p')
for i in range(3):
    x0, x1, y0, y1 = -.9 + i * .6, -.3 + i * .6, (.12 if i % 2 else 0), (0 if i % 2 else .12); b.tube('krom', [(x0, y0, .06), (x0, y0, 1.72), (x1, y1, 1.72), (x1, y1, .06)], .013)
    faces, prev = [], None
    for k in range(25):
        u = k / 24; w = .016 * math.sin(u * 34 + i); row = [b.bm.verts.new((x0 + (x1 - x0) * (.04 + .92 * u), y0 + (y1 - y0) * u + w, z)) for z in (.3, .8, 1.3, 1.66)]
        if prev: faces += [b.bm.faces.new((prev[q], row[q], row[q + 1], prev[q + 1])) for q in range(3)]
        prev = row
    b._finish(faces, 'kumas', Matrix(), 0, smooth=True)
out('paravan', b.done())
b = Build('i')
for a in range(5): b.tube('krom', [(0, 0, .09), (.26 * math.cos(a * 1.257), .26 * math.sin(a * 1.257), .05)], .011).lathe('plastik_siyah', [(0, 0), (.02, .005), (.024, .025), (.02, .045), (0, .05)], (.26 * math.cos(a * 1.257), .26 * math.sin(a * 1.257), 0), 10)
b.tube('krom', [(0, 0, .08), (0, 0, 1.85)], .011).tube('krom', [(-.12, 0, 1.9), (-.1, 0, 1.85), (.1, 0, 1.85), (.12, 0, 1.9)], .006).box('cam', (.1, .025, .17), (.11, 0, 1.68), bevel=.01).tube('cam', [(.11, 0, 1.68), (.1, .02, 1.4), (.02, .03, 1.1), (.05, .02, .9)], .003, 5); out('serum_askisi', b.done())
b = Build('f'); b.box('plastik_krem', (1.24, .16, .06), (0, 0, -.06), bevel=.008)
for y in (-.04, .04): b.cylinder('isik_beyaz', .013, 1.16, (-.58, y, -.075), (0, 90, 0), sides=12)
for x in (-.45, .45): b.cylinder('celik_ciplak', .006, .45, (x, 0, 0), sides=6)
out('floresan', b.done())
b = Build('t'); b.box('celik_krem', (2.2, .58, .84), (0, 0, .04), bevel=.006).box('celik_ciplak', (2.26, .64, .035), (0, 0, .88), bevel=.006)
for i in range(4): b.box('celik_krem', (.5, .015, .68), (-.81 + i * .54, -.295, .12), bevel=.006).box('krom', (.12, .02, .012), (-.81 + i * .54, -.31, .72), bevel=.003)
b.tube('krom', [(.6, .2, .91), (.6, .2, 1.16), (.6, .12, 1.22), (.6, .0, 1.2), (.6, -.02, 1.14)], .011); out('tezgah', b.done())
write_manifest('ozel')
