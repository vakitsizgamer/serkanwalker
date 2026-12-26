"""Renders the level in Blender from the same layout, FBX files and material list that Unity uses.
Run: blender -b -P onizle.py -- <output.png> x y z yaw pitch fov [width height samples] [state,state...]"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from ortak import *
a = sys.argv[sys.argv.index('--') + 1:]; out = a[0]; x, y, z, yaw, pitch, fov = (float(v) for v in a[1:7]); W, H, S = (int(v) for v in (a[7:10] or (960, 540, 24))); on = set(a[10].split(',')) if len(a) > 10 else set()
reset(); L = json.loads((ROOT / 'Bolum1/bolum1_yerlesim.json').read_text()); MATS = json.loads((ROOT / 'malzemeler.json').read_text())


def build(m):
    e = MATS.get(m.name.split('.')[0]); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; o = N('ShaderNodeOutputMaterial'); p = N('ShaderNodeBsdfPrincipled'); nt.links.new(p.outputs[0], o.inputs[0])
    if e is None: p.inputs['Base Color'].default_value = (1, 0, 1, 1); print('MALZEME YOK', m.name); return
    def tex(k, data):
        t = N('ShaderNodeTexImage'); t.image = bpy.data.images.load(str(ROOT / 'Doku' / e[k]), check_existing=True); t.image.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
        if k == 'mask': t.image.alpha_mode = 'CHANNEL_PACKED'
        return t
    c = e.get('color', [1, 1, 1]); p.inputs['Roughness'].default_value = 1 - e.get('smooth', .5); p.inputs['Metallic'].default_value = e.get('metal', 0)
    if 'base' in e:
        t = tex('base', False); nt.links.new(t.outputs[0], p.inputs['Base Color'])
        if 'cutout' in e: nt.links.new(t.outputs[1], p.inputs['Alpha'])
    else: p.inputs['Base Color'].default_value = (*c[:3], 1)
    if len(c) > 3: p.inputs['Alpha'].default_value = c[3]
    if 'normal' in e: t = tex('normal', True); n = N('ShaderNodeNormalMap'); nt.links.new(t.outputs[0], n.inputs['Color']); nt.links.new(n.outputs[0], p.inputs['Normal'])
    if 'mask' in e:
        t = tex('mask', True); s = N('ShaderNodeSeparateColor'); i = N('ShaderNodeInvert'); nt.links.new(t.outputs[0], s.inputs[0]); nt.links.new(s.outputs[0], p.inputs['Metallic']); nt.links.new(t.outputs[1], i.inputs['Color']); nt.links.new(i.outputs[0], p.inputs['Roughness'])
    if 'glow' in e:
        p.inputs['Emission Color'].default_value = (*e['glow'], 1); p.inputs['Emission Strength'].default_value = 1.2
        if 'glowMap' in e: nt.links.new(tex('glowMap', False).outputs[0], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = 3


def active(cond):
    """Only simple conditions are needed for a still picture."""
    neg = cond.startswith('!'); return (cond.lstrip('!') in on) != neg


lib = {}
def model(name):
    if name not in lib:
        before = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=str(ROOT / 'Model' / f'{name}.fbx'), use_custom_normals=True); new = [o for o in bpy.data.objects if o not in before]
        lib[name] = [(o.data, o.matrix_world.copy()) for o in new if o.type == 'MESH' and '_LOD1' not in o.name]
        for o in new: bpy.data.objects.remove(o)
    return lib[name]


near = Vector((x, y, z))
for e in L['models']:
    if not e['model'].startswith('Bolum1/') and (Vector(e['position']) - near).length > 17: continue
    rot, pos, hide = unity_rotation(e['rotation']), Vector(e['position']), False
    for s in e.get('story', []):
        t = active(s['when'])
        if s['mode'] in ('Show', 'Hide'): hide |= t == (s['mode'] == 'Hide')
        if s['mode'] == 'Turn' and t: rot = unity_rotation([p + q for p, q in zip(e['rotation'], s['amount'])])
        if s['mode'] == 'Slide' and t: pos = Vector(to_blender(pos)); pos += rot @ to_blender(s['amount']); pos = Vector((-pos.x, pos.z, -pos.y))
    if hide: continue
    m = Matrix.Translation(to_blender(pos)) @ rot.to_4x4() @ Matrix.Scale(e['scale'], 4)
    for me, mw in model(e['model']): o = bpy.data.objects.new(e['name'], me); o.matrix_world = m @ mw; bpy.context.collection.objects.link(o)
for m in bpy.data.materials: build(m)
for e in L['lights']:
    if any(s['mode'] == 'Light' and not active(s['when']) for s in e.get('story', [])): continue
    l = bpy.data.lights.new('l', 'POINT'); l.energy = e['intensity'] * 39.5; l.color = e['color']; l.shadow_soft_size = .07; o = bpy.data.objects.new('l', l); o.location = to_blender(e['position']); bpy.context.collection.objects.link(o)
w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.01, .012, .016, 1)
cam = bpy.data.cameras.new('c'); cam.sensor_fit = 'VERTICAL'; cam.angle = math.radians(fov); cam.clip_start = .03; co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co)
co.matrix_world = Matrix.Translation(to_blender((x, y, z))) @ unity_rotation((pitch, yaw, 0)).to_4x4() @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X')
sc = bpy.context.scene; sc.camera = co; sc.render.engine = 'CYCLES'; sc.cycles.samples = S; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 6; sc.cycles.transparent_max_bounces = 12; sc.view_settings.view_transform = 'AgX'; sc.view_settings.exposure = .6
sc.render.resolution_x, sc.render.resolution_y = W, H; sc.render.filepath = str(pathlib.Path(out).resolve()); sc.render.threads_mode = 'FIXED'; sc.render.threads = 2; bpy.ops.render.render(write_still=True); print('BITTI', out)
