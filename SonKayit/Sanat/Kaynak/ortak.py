"""Helpers shared by the Blender scripts. Models are built in Blender space with their front facing -Y, which becomes +Z in Unity."""
import json, math, pathlib, sys
import bpy, bmesh
from mathutils import Matrix, Vector

ROOT = pathlib.Path(__file__).resolve().parents[2] / 'Assets/_SonKayit/Sanat'
# Metres covered by one repeat of each surface texture.
TILE = dict(tuz_duvar=3, tuz_zemin=2, boya_yesil=2.5, boya_mavi=2.5, karo_duvar=2, karo_zemin=1.6, musamba=1.5, kaucuk=2, beton=3,
            celik_krem=1.6, celik_yesil=1.6, celik_kirmizi=1.6, celik_kurum=1.6, celik_ciplak=1.5, kumas=2.2, battaniye=1.4)
# Plain materials without textures: colour, metallic, smoothness, extras.
PLAIN = dict(
    plastik_siyah=dict(color=(.03, .03, .035), smooth=.45), plastik_krem=dict(color=(.62, .59, .5), smooth=.4), krom=dict(color=(.72, .73, .75), metal=1, smooth=.75),
    lastik=dict(color=(.05, .05, .05), smooth=.15), cam=dict(color=(.75, .85, .85, .18), smooth=.95), cay=dict(color=(.42, .11, .03, .85), smooth=.9),
    pirinc=dict(color=(.7, .5, .22), metal=1, smooth=.6), kuru_ot=dict(color=(.42, .34, .2), smooth=.1), terlik=dict(color=(.8, .8, .76), smooth=.3),
    halit_mor=dict(color=(.42, .2, .85, .82), smooth=.93, glow=(.34, .12, .95)), halit_beyaz=dict(color=(.93, .93, .9, .9), smooth=.8),
    isik_sari=dict(color=(1, .72, .3), smooth=.5, glow=(3.2, 1.9, .55)), isik_beyaz=dict(color=(.9, .97, 1), smooth=.5, glow=(2.6, 3, 3.1)),
    isik_kirmizi=dict(color=(.9, .1, .05), smooth=.5, glow=(2.6, .15, .06)), isik_yesil=dict(color=(.1, .8, .2), smooth=.5, glow=(.1, 1.6, .3)))
MODELS = {}


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def material(name):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    return m


def to_blender(v):
    """Unity (x right, y up, z forward, left-handed) to Blender."""
    return Vector((-v[0], -v[2], v[1]))


def unity_rotation(euler):
    """Unity euler degrees (applied Z, X, Y) as a Blender rotation matrix."""
    x, y, z = (math.radians(a) for a in euler)
    rx = Matrix(((1, 0, 0), (0, math.cos(x), -math.sin(x)), (0, math.sin(x), math.cos(x))))
    ry = Matrix(((math.cos(y), 0, math.sin(y)), (0, 1, 0), (-math.sin(y), 0, math.cos(y))))
    rz = Matrix(((math.cos(z), -math.sin(z), 0), (math.sin(z), math.cos(z), 0), (0, 0, 1)))
    c = Matrix(((-1, 0, 0), (0, 0, -1), (0, 1, 0)))
    return c @ (ry @ rx @ rz) @ c.inverted()


class Build:
    """Collects simple solids into one mesh with several materials."""
    def __init__(self, name): self.name, self.bm, self.mats = name, bmesh.new(), []

    def slot(self, mat):
        if mat not in self.mats: self.mats.append(mat)
        return self.mats.index(mat)

    def _finish(self, geom_faces, mat, matrix, bevel, segments=2, smooth=False):
        verts = list({v for f in geom_faces for v in f.verts})
        bmesh.ops.transform(self.bm, matrix=matrix, verts=verts)
        i = self.slot(mat)
        for f in geom_faces: f.material_index = i; f.smooth = smooth
        if bevel:
            edges = [e for e in {e for f in geom_faces for e in f.edges} if len(e.link_faces) == 2 and e.calc_face_angle(0) > .6]
            r = bmesh.ops.bevel(self.bm, geom=edges, offset=bevel, segments=segments, profile=.6, affect='EDGES', clamp_overlap=True, material=-1)
            for f in r['faces']: f.material_index = i; f.smooth = True
        return self

    def box(self, mat, size, at=(0, 0, 0), rot=(0, 0, 0), bevel=.004):
        """At is the centre of the bottom face."""
        f = bmesh.ops.create_cube(self.bm, size=1)['verts']
        faces = list({x for v in f for x in v.link_faces})
        m = Matrix.Translation(at) @ euler(rot) @ Matrix.Translation((0, 0, size[2] / 2)) @ Matrix.Diagonal((*size, 1))
        return self._finish(faces, mat, m, bevel)

    def cylinder(self, mat, r, h, at=(0, 0, 0), rot=(0, 0, 0), r2=None, sides=20, bevel=0):
        v = bmesh.ops.create_cone(self.bm, cap_ends=True, segments=sides, radius1=r, radius2=r if r2 is None else r2, depth=h)['verts']
        faces = list({x for q in v for x in q.link_faces})
        self._finish(faces, mat, Matrix.Translation(at) @ euler(rot) @ Matrix.Translation((0, 0, h / 2)), bevel, 1)
        for f in faces:
            if f.is_valid and len(f.verts) == 4: f.smooth = True
        return self

    def lathe(self, mat, profile, at=(0, 0, 0), sides=24, rot=(0, 0, 0)):
        rings = [[self.bm.verts.new((r * math.cos(2 * math.pi * i / sides), r * math.sin(2 * math.pi * i / sides), z)) for i in range(sides)] if r > 1e-5 else [self.bm.verts.new((0, 0, z))] for r, z in profile]
        faces = []
        for a, b in zip(rings, rings[1:]):
            for i in range(sides):
                j = (i + 1) % sides
                q = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]
                q = list(dict.fromkeys(q))
                if len(q) > 2: faces.append(self.bm.faces.new(q))
        return self._finish(faces, mat, Matrix.Translation(at) @ euler(rot), 0, smooth=True)

    def tube(self, mat, points, r, sides=8, closed=False):
        """A pipe or bent wire through the given points."""
        p = [Vector(q) for q in points]; rings = []
        for i, q in enumerate(p):
            a, b = p[i - 1] if i or closed else q, p[(i + 1) % len(p)] if i < len(p) - 1 or closed else q
            d = (b - a).normalized(); side = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((1, 0, 0))).normalized(); up = side.cross(d)
            rings.append([self.bm.verts.new(q + (side * math.cos(t) + up * math.sin(t)) * r) for t in (2 * math.pi * k / sides for k in range(sides))])
        faces = []
        for i in range(len(rings) if closed else len(rings) - 1):
            a, b = rings[i], rings[(i + 1) % len(rings)]
            faces += [self.bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k])) for k in range(sides)]
        if not closed: faces += [self.bm.faces.new(rings[0]), self.bm.faces.new(rings[-1])]
        return self._finish(faces, mat, Matrix(), 0, smooth=True)

    def label(self, region, size, at, rot=(0, 0, 0)):
        """A picture from the label atlas, facing -Y. At is its centre."""
        from etiketler import REGIONS, SIZE
        x, y, w, h = REGIONS[region]
        vs = [self.bm.verts.new((sx * size[0] / 2, 0, sz * size[1] / 2)) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        f = self.bm.faces.new(vs); lay = self.bm.loops.layers.uv.get('atlas') or self.bm.loops.layers.uv.new('atlas')
        for loop, (u, v) in zip(f.loops, ((x, y + h), (x + w, y + h), (x + w, y), (x, y))): loop[lay].uv = (u / SIZE, 1 - v / SIZE)
        return self._finish([f], 'etiketler', Matrix.Translation(at) @ euler(rot), 0)

    def done(self, pivot=(0, 0, 0), recalc=True):
        bm = self.bm
        labels = self.mats.index('etiketler') if 'etiketler' in self.mats else -1
        if recalc: bmesh.ops.recalc_face_normals(bm, faces=[f for f in bm.faces if f.material_index != labels])
        if any(pivot): bmesh.ops.translate(bm, vec=-Vector(pivot), verts=bm.verts)
        me = bpy.data.meshes.new(self.name); bm.normal_update()
        box_uv(bm, self.mats, labels); bm.to_mesh(me); bm.free()
        for m in self.mats: me.materials.append(material(m))
        o = bpy.data.objects.new(self.name, me); bpy.context.collection.objects.link(o)
        return o


def euler(deg): return Matrix.Rotation(math.radians(deg[2]), 4, 'Z') @ Matrix.Rotation(math.radians(deg[1]), 4, 'Y') @ Matrix.Rotation(math.radians(deg[0]), 4, 'X')


def box_uv(bm, mats, labels=-1):
    """World-scale box projection, so every surface has the same texel density."""
    lay = bm.loops.layers.uv.get('UVMap') or bm.loops.layers.uv.new('UVMap'); atlas = bm.loops.layers.uv.get('atlas')
    for f in bm.faces:
        if f.material_index == labels:
            for l in f.loops: l[lay].uv = l[atlas].uv
            continue
        t = TILE.get(mats[f.material_index], 1); n = f.normal; a = max(range(3), key=lambda i: abs(n[i]))
        for l in f.loops:
            c = l.vert.co
            l[lay].uv = ((c.y, c.z) if a == 0 else (c.x, c.z) if a == 1 else (c.x, c.y))[0] / t, ((c.y, c.z) if a == 0 else (c.x, c.z) if a == 1 else (c.x, c.y))[1] / t
    if atlas: bm.loops.layers.uv.remove(atlas)


def triangles(o): o.data.calc_loop_triangles(); return len(o.data.loop_triangles)


def lod(o, budget, suffix):
    c = o.copy(); c.data = o.data.copy(); c.name = o.name.split('_LOD')[0] + suffix; bpy.context.collection.objects.link(c)
    n = triangles(o)
    if n > budget:
        m = c.modifiers.new('d', 'DECIMATE'); m.ratio = budget / n; m.use_collapse_triangulate = True
        apply(c)
    return c


def apply(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me


def export(objects, folder, name):
    """One FBX in Unity's axes: +Y up, +Z forward, metres, no rotation left on the root."""
    path = ROOT / 'Model' / folder / f'{name}.fbx'; path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects: o.select_set(True)
    bpy.context.view_layer.update()
    bpy.ops.export_scene.fbx(filepath=str(path), use_selection=True, object_types={'MESH', 'EMPTY'}, axis_forward='-Z', axis_up='Y', bake_space_transform=True,
                             apply_scale_options='FBX_SCALE_ALL', mesh_smooth_type='FACE', use_tspace=False, add_leaf_bones=False, bake_anim=False, path_mode='STRIP')
    corners = [o.matrix_world @ Vector(c) for o in objects if o.type == 'MESH' for c in o.bound_box]
    lo, hi = [min(c[i] for c in corners) for i in range(3)], [max(c[i] for c in corners) for i in range(3)]
    MODELS[f'{folder}/{name}'] = dict(size=[round(hi[0] - lo[0], 3), round(hi[2] - lo[2], 3), round(hi[1] - lo[1], 3)], triangles=[triangles(o) for o in objects if o.type == 'MESH'],
                                      materials=sorted({m.name.split('.')[0] for o in objects if o.type == 'MESH' for m in o.data.materials if m}))


def write_manifest(part):
    p = pathlib.Path(__file__).parent / 'cikti'; p.mkdir(exist_ok=True)
    (p / f'{part}.json').write_text(json.dumps(MODELS, indent=1, ensure_ascii=False))
