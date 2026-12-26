"""Rooms cut into the salt: walls, vaults, cladding, floors, ribs, pipes and salt drifts. Run: blender -b -P kabuk.py"""
import sys, pathlib, random; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from ortak import *
from plan import ROOMS, W
from yerlesim import MOUNTS
from mathutils import noise
reset(); random.seed(9)
STEP = .2; INSET = .06


def smooth(t): t = max(0, min(1, t)); return t * t * (3 - 2 * t)
def lines(a, b, extra=(), step=STEP):
    """Evenly spaced grid lines from a to b that also pass exactly through the extra positions."""
    keep = sorted({a, b, *[e for e in extra if a < e < b]}); out = []
    for p, q in zip(keep, keep[1:]): n = max(1, round((q - p) / step)); out += [p + (q - p) * i / n for i in range(n)]
    return out + [b]


class Shell:
    def __init__(self, name, r):
        self.name, self.r, self.bm = name, r, bmesh.new(); self.uv = self.bm.loops.layers.uv.new('UVMap'); self.cache = {}; self.mats = ['tuz_duvar']
        self.cx = (r['x0'] + r['x1']) / 2; self.flat = [m[1:] for m in MOUNTS if name == m[0] + '_kabuk']

    def roof(self, x):
        r = self.r; u = (x - r['x0']) / (r['x1'] - r['x0']) * 2 - 1; return r['hs'] + (r['apex'] - r['hs']) * math.sqrt(max(0, 1 - u * u)) ** .85

    def openings(self, side): return [d for d in self.r['doors'] if d[0] == side]

    def displaced(self, p):
        """Pushes the surface outward, into the rock. It depends on the position alone, so shared edges never open."""
        r = self.r; hx = (r['x1'] - r['x0']) / 2; v = Vector(p)
        axis = Vector((self.cx, 1.4, min(max(v.z, r['z0'] + hx), r['z1'] - hx) if r['z1'] - r['z0'] > 2 * hx else (r['z0'] + r['z1']) / 2)); d = (v - axis).normalized()
        n = .55 * noise.noise(v * .8) + .3 * noise.noise(v * 2.4 + Vector((5, 0, 0))) + .15 * noise.noise(v * 6)
        amp = .2 if v.y > r['clad_h'] + .1 else .05
        k = 1
        for side, c, w, h in r['doors']:
            s, plane, at = (v.z, v.x, r['x0'] if side == 'W' else r['x1']) if side in 'WE' else (v.x, v.z, r['z0'] if side == 'S' else r['z1'])
            dist = math.sqrt(max(0, abs(s - c) - w / 2 - .1) ** 2 + max(0, v.y - h - .1) ** 2 + (plane - at) ** 2); k = min(k, smooth((dist - .05) / .35))
        for side, s0, y0 in self.flat:
            s, plane, at = (v.z, v.x, r['x0'] if side == 'W' else r['x1']) if side in 'WE' else (v.x, v.z, r['z0'] if side == 'S' else r['z1'])
            if abs(plane - at) < .01: k = min(k, smooth((math.hypot(s - s0, (v.y - y0) * 1.1) - .34) / .25))
        return v + d * ((.5 + n) * amp - .015) * k

    def vert(self, p):
        key = tuple(round(c, 4) for c in p)
        if key not in self.cache: self.cache[key] = self.bm.verts.new(to_blender(self.displaced(p)))
        return self.cache[key]

    def quad(self, ps, uvs, mat=0):
        f = self.bm.faces.new([self.vert(p) for p in ps]) ; f.smooth = True; f.material_index = mat
        for l, uv in zip(f.loops, uvs): l[self.uv].uv = uv

    def wall(self, side):
        r = self.r; along_z = side in 'WE'; a, b = (r['z0'], r['z1']) if along_z else (r['x0'], r['x1']); holes = self.openings(side)
        ss = lines(a, b, [c + q * (w / 2 + .07) for _, c, w, _ in holes for q in (-1, 1)]); ys = lines(0, r['hs'], [h + .07 for *_, h in holes])
        point = lambda s, y: (r['x0'] if side == 'W' else r['x1'], y, s) if along_z else (s, y, r['z0'] if side == 'S' else r['z1'])
        rows = [(lambda s, y=y: y) for y in ys]
        if not along_z: rows += [(lambda s, t=t / 4: r['hs'] + (self.roof(s) - r['hs']) * t) for t in (1, 2, 3, 4)]
        for s0, s1 in zip(ss, ss[1:]):
            for i, (f0, f1) in enumerate(zip(rows, rows[1:])):
                m = (s0 + s1) / 2; y = (f0(m) + f1(m)) / 2
                if any(abs(m - c) < w / 2 + .07 and y < h + .07 for _, c, w, h in holes): continue
                # Where the vault meets the wall foot of an end wall the quad shrinks to a triangle or to nothing.
                q = {tuple(round(c, 4) for c in point(*c)): c for c in [(s0, f0(s0)), (s1, f0(s1)), (s1, f1(s1)), (s0, f1(s0))]}.values()
                ps = [point(*c) for c in q] if len(q) > 2 else []
                if ps: self.quad(ps, [(s / 3, y / 3) for s, y in q])

    def ceiling(self):
        r = self.r; xs = lines(r['x0'], r['x1']); zs = lines(r['z0'], r['z1'], [c + q * (w / 2 + .07) for s, c, w, _ in r['doors'] if s in 'WE' for q in (-1, 1)])
        arc = [0.0]
        for a, b in zip(xs, xs[1:]): arc.append(arc[-1] + math.hypot(b - a, self.roof(b) - self.roof(a)))
        v = [(r['hs'] + min(t, arc[-1] - t)) / 3 for t in arc]
        for i in range(len(xs) - 1):
            for z0, z1 in zip(zs, zs[1:]): self.quad([(xs[i], self.roof(xs[i]), z0), (xs[i + 1], self.roof(xs[i + 1]), z0), (xs[i + 1], self.roof(xs[i + 1]), z1), (xs[i], self.roof(xs[i]), z1)], [(z0 / 3, v[i]), (z0 / 3, v[i + 1]), (z1 / 3, v[i + 1]), (z1 / 3, v[i])])

    def done(self):
        r = self.r; c = to_blender((self.cx, 1.4, 0)); bm = self.bm; bm.normal_update()
        for f in bm.faces:
            m = f.calc_center_median(); to = Vector((c.x - m.x, max(min(0, 0), 0), c.z - m.z)); to.y = -(min(max(-m.y, r['z0'] + 1.2), r['z1'] - 1.2)) - m.y
            if f.normal.dot(to) < 0: f.normal_flip()
        me = bpy.data.meshes.new(self.name); bm.to_mesh(me); bm.free()
        for m in self.mats: me.materials.append(material(m))
        o = bpy.data.objects.new(self.name, me); bpy.context.collection.objects.link(o); return o


class Flat(Build):
    """Plain quads given in Unity space with the direction they must face."""
    def quad(self, mat, ps, facing):
        f = self.bm.faces.new([self.bm.verts.new(to_blender(p)) for p in ps]); f.normal_update()
        if f.normal.dot(to_blender(facing)) < 0: f.normal_flip()
        f.material_index = self.slot(mat)


def floor(name, r):
    b = Flat(name); n = 2.5
    xs, zs = lines(r['x0'], r['x1'], step=n), lines(r['z0'], r['z1'], step=n)
    for x0, x1 in zip(xs, xs[1:]):
        for z0, z1 in zip(zs, zs[1:]): b.quad(r['floor'], [(x0, 0, z0), (x1, 0, z0), (x1, 0, z1), (x0, 0, z1)], (0, 1, 0))
    if name == 'b1_koridor':
        # Thresholds under the door frames, and the floor under the outer wall edges.
        for side, c, w, h in r['doors']:
            e = w / 2 + .1; q = [(-1.6 - W, c - e), (-1.6, c - e), (-1.6, c + e), (-1.6 - W, c + e)] if side == 'W' else [(1.6, c - e), (1.6 + W, c - e), (1.6 + W, c + e), (1.6, c + e)] if side == 'E' else [(c - e, -W), (c + e, -W), (c + e, 0), (c - e, 0)]
            b.quad('beton', [(x, 0, z) for x, z in q], (0, 1, 0))
    if name == 'b1_asansor': b.quad('beton', [(-.95, 0, -6.35), (.95, 0, -6.35), (.95, 0, -5.9), (-.95, 0, -5.9)], (0, 1, 0))
    return b.done(recalc=False)


def cladding(name, r):
    b = Flat(name); h, m = r['clad_h'], r['clad']
    for side in 'WESN':
        a, e = (r['z0'], r['z1']) if side in 'WE' else (r['x0'], r['x1']); cuts = sorted((c - w / 2 - .07, c + w / 2 + .07) for s, c, w, _ in r['doors'] if s == side); spans, p = [], a + INSET
        for c0, c1 in cuts: spans.append((p, c0)); p = c1
        spans.append((p, e - INSET)); inward = dict(W=(1, 0, 0), E=(-1, 0, 0), S=(0, 0, 1), N=(0, 0, -1))[side]; base = dict(W=r['x0'], E=r['x1'], S=r['z0'], N=r['z1'])[side]; sign = 1 if side in 'WS' else -1
        at = lambda s, y, d: (base + sign * d, y, s) if side in 'WE' else (s, y, base + sign * d)
        for s0, s1 in spans:
            for q0, q1 in zip(lines(s0, s1, step=2), lines(s0, s1, step=2)[1:]):
                b.quad(m, [at(q0, 0, INSET), at(q1, 0, INSET), at(q1, h, INSET), at(q0, h, INSET)], inward); b.quad(m, [at(q0, h, INSET), at(q1, h, INSET), at(q1, h, -.12), at(q0, h, -.12)], (0, 1, 0))
                b.quad('celik_ciplak', [at(q0, 0, INSET + .012), at(q1, 0, INSET + .012), at(q1, .1, INSET + .012), at(q0, .1, INSET + .012)], inward); b.quad('celik_ciplak', [at(q0, .1, INSET), at(q1, .1, INSET), at(q1, .1, INSET + .012), at(q0, .1, INSET + .012)], (0, 1, 0))
    return b.done(recalc=False)


def drifts(name, r, where):
    """Salt that has crept out of the wall foot. Each entry: side, from, to, width, height."""
    b = Build(name); faces = []
    for side, a, e, wide, high in where:
        rows = []
        for i, s in enumerate(lines(a, e, step=.12)):
            t = (s - a) / (e - a); k = math.sin(math.pi * t) ** .5 * (.65 + .7 * abs(noise.noise(Vector((s * 1.7, wide * 9, 1))))); ring = []
            for q in range(7):
                u = q / 6; d = wide * k * u + .0; y = high * k * (1 - u) ** 1.7 * (1 + .3 * noise.noise(Vector((s * 5, u * 4, 2)))) - .004 * u
                base = (r['x0'] + d - .02) if side == 'W' else (r['x1'] - d + .02) if side == 'E' else s
                ring.append(b.bm.verts.new(to_blender((base, y, s) if side in 'WE' else (s, y, (r['z0'] + d - .02) if side == 'S' else (r['z1'] - d + .02)))))
            rows.append(ring)
        for p, q in zip(rows, rows[1:]): faces += [b.bm.faces.new((p[i], q[i], q[i + 1], p[i + 1])) for i in range(6)]
    b._finish(faces, 'tuz_zemin', Matrix(), 0, smooth=True); o = b.done(recalc=False); me = o.data
    if sum(p.normal.z for p in me.polygons) < 0: me.flip_normals()
    for p in me.polygons:
        if p.normal.z < 0: p.flip()
    return o


def rib(name, r, z, mat='celik_ciplak'):
    """A steel arch that holds the vault: an H profile that follows the ceiling."""
    s = Shell(name, r); b = Build(name); xs = lines(r['x0'] + .1, r['x1'] - .1, step=.16); pts = [(r['x0'] + .1, 0), (r['x0'] + .1, 1.2)] + [(x, s.roof(x) - .1) for x in xs] + [(r['x1'] - .1, 1.2), (r['x1'] - .1, 0)]; s.bm.free()
    cx = (r['x0'] + r['x1']) / 2; faces = []
    # Three flanges: a web in the middle and a plate on each side of it.
    for off, half, thick in ((0, .055, .01), (.09, .055, .01), (.045, .006, .08)):
        prev = None
        for i, (x, y) in enumerate(pts):
            p, q = pts[max(0, i - 1)], pts[min(len(pts) - 1, i + 1)]; d = Vector((q[0] - p[0], q[1] - p[1])).normalized(); n = Vector((d.y, -d.x)); n = n if n.dot(Vector((cx - x, 1.2 - y))) > 0 else -n
            ring = [b.bm.verts.new(to_blender((x + n.x * (off + o * thick / 2), y + n.y * (off + o * thick / 2), z + w * half))) for o, w in ((-1, -1), (-1, 1), (1, 1), (1, -1))]
            if prev: faces += [b.bm.faces.new((prev[k], ring[k], ring[(k + 1) % 4], prev[(k + 1) % 4])) for k in range(4)]
            prev = ring
    b._finish(faces, mat, Matrix(), 0)
    for sx in (-1, 1): b.box(mat, (.2, .2, .012), to_blender((cx + sx * ((r['x1'] - r['x0']) / 2 - .13), 0, z)), bevel=0)
    return b.done()


def services(name, z0, z1):
    """Pipes and a cable tray along the corridor vault."""
    b = Build(name); P = lambda x, y, z: to_blender((x, y, z))
    for x, y, rad, m in ((-1.28, 2.42, .055, 'celik_ciplak'), (-1.13, 2.52, .035, 'celik_kirmizi'), (-1.01, 2.6, .022, 'krom')):
        b.tube(m, [P(x, y, z0), P(x, y, z1)], rad, 12)
        z = z0 + 1.1
        while z < z1: b.tube('celik_ciplak', [P(x, y, z - .02), P(x, y, z + .02)], rad + .014, 12); z += 2.4
    z = z0 + .6
    while z < z1: b.tube('celik_ciplak', [P(-1.42, 2.3, z), P(-1.42, 2.36, z), P(-.92, 2.55, z), P(-.92, 2.95, z)], .012, 6); z += 2.4
    for x in (.82, 1.12): b.tube('celik_ciplak', [P(x, 2.56, z0), P(x, 2.56, z1)], .012, 6)
    z = z0 + .2
    while z < z1: b.tube('celik_ciplak', [P(.82, 2.555, z), P(1.12, 2.555, z)], .007, 5); z += .4
    for i in range(6):
        x = .86 + i * .045; b.tube('lastik', [P(x + .008 * math.sin(k * 2.1 + i), 2.572 + .01 * abs(math.sin(k * 1.3 + i)), z0 + (z1 - z0) * k / 16) for k in range(17)], .013, 6)
    return b.done()


DRIFT = dict(b1_koridor=[('W', 27, 29.9, .6, .22), ('E', 24.2, 29.9, .55, .2), ('E', 16.5, 19, .22, .05), ('W', 1, 3.4, .25, .06), ('W', 19.4, 22.6, .3, .07)],
             b1_asansor=[('W', -5.6, -1, .5, .2), ('E', -3.8, -.6, .45, .16), ('S', -2.9, -1.2, .4, .14)], b1_uyanis=[('W', 23.7, 25.2, .22, .05)], b1_yemekhane=[('S', -9.6, -7.4, .25, .06)])
for name, r in ROOMS.items():
    s = Shell(name + '_kabuk', r)
    for side in 'WESN': s.wall(side)
    s.ceiling(); parts = [s.done(), floor(name, r)]; parts[1].name = name + '_zemin'
    if r['clad']: c = cladding(name, r); c.name = name + '_kaplama'; parts.append(c)
    if name in DRIFT: d = drifts(name, r, DRIFT[name]); d.name = name + '_birikinti'; parts.append(d)
    export(parts, 'Bolum1', name); print('KABUK', name, MODELS[f'Bolum1/{name}']['triangles'], flush=True)
k = ROOMS['b1_koridor']
export([rib('kemer_koridor', k, 0)], 'Bolum1', 'kemer_koridor'); export([rib('kemer_asansor', ROOMS['b1_asansor'], 0)], 'Bolum1', 'kemer_asansor')
export([services('tesisat', 0, 10)], 'Bolum1', 'tesisat')
b = Flat('saft'); x, z0, z1, y0, y1 = 1.15, -8.4, -6.36, -2, 6
for ps, f in (([(-x, y0, z0), (x, y0, z0), (x, y1, z0), (-x, y1, z0)], (0, 0, 1)), ([(-x, y0, z0), (-x, y0, z1), (-x, y1, z1), (-x, y1, z0)], (1, 0, 0)), ([(x, y0, z0), (x, y0, z1), (x, y1, z1), (x, y1, z0)], (-1, 0, 0)), ([(-x, 2.36, z1), (x, 2.36, z1), (x, y1, z1), (-x, y1, z1)], (0, 0, -1))): b.quad('tuz_duvar', ps, f)
export([b.done(recalc=False)], 'Bolum1', 'saft'); write_manifest('kabuk'); print('TAMAM')
