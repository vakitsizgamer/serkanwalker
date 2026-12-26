"""Turns Poly Haven scans into game props. Run: blender -b -P esyalar.py -- <download folder> [part of parts]"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from ortak import *
import numpy as np

SRC = pathlib.Path(sys.argv[sys.argv.index('--') + 1]); PART, OF = (int(x) for x in (sys.argv[-2:] if len(sys.argv) - sys.argv.index('--') > 3 else (0, 1)))
OUT = ROOT / 'Doku/Esya'; OUT.mkdir(parents=True, exist_ok=True)
# output name: source, options. "only" picks nodes by name, "height" rescales to a real height in metres,
# "base" says where the origin goes: the floor, the wall behind it, or the ceiling above it.
PROPS = dict(
    yatak_demir=dict(src='old_bed_frame', tris=9000), kanepe=dict(src='vintage_day_bed'), masa_metal=dict(src='metal_office_desk'), cekmeceli_raf=dict(src='drawer_cabinet'),
    ecza_kutusu=dict(src='medical_box', tris=2500), bant=dict(src='medical_tape', tris=500), celik_raf=dict(src='steel_frame_shelves_01', height=2.0), tabure_katlanir=dict(src='folding_wooden_stool', tris=2500),
    tabure_metal=dict(src='metal_stool_01', height=.72, tris=4000), teyp=dict(src='portable_cassette_player', only=['portable_cassette_player', 'portable_cassette_player_lid'], tris=3000), kaset=dict(src='portable_cassette_player', only=['portable_cassette_player_casette'], tris=700), radyo_kaset=dict(src='boombox', tris=5000),
    alici_radyo=dict(src='vintage_radio_transceiver', tris=11000), tavan_lambasi=dict(src='caged_hanging_light', base='ceiling', tris=4500), duvar_lambasi=dict(src='industrial_wall_lamp', base='wall', tris=2500),
    sigorta_kutusu=dict(src='power_box_01', base='wall', tris=6000), asansor_panosu=dict(src='utility_box_01'), kamera=dict(src='security_camera_01', base='wall', tris=3500), masa_yemek=dict(src='painted_wooden_table', height=.76),
    sandalye_mavi=dict(src='painted_wooden_chair_02', height=.95), sandalye_beyaz=dict(src='painted_wooden_chair_01'), su_isitici=dict(src='vintage_electric_kettle', tris=3500), cerceve_ayakli=dict(src='standing_picture_frame_01'),
    cerceve_duvar=dict(src='hanging_picture_frame_01', base='wall'), dosya_altligi=dict(src='clipboard', tris=2000), tekerlekli_sandalye=dict(src='wheelchair_01', tris=9000),
    gemici_feneri=dict(src='Lantern_01', tris=5000), cop_kovasi=dict(src='metal_trash_can', only=['metal_trash_can_rust', 'metal_trash_can_rust_handle_left', 'metal_trash_can_rust_handle_right'], tris=4000), koli=dict(src='cardboard_box_01', tris=2500), gaz_maskesi=dict(src='old_gas_mask', tris=5000),
    boyali_dolap=dict(src='painted_wooden_cabinet'), alet_sandigi=dict(src='metal_tool_chest', tris=5000), el_feneri=dict(src='vintage_flashlight', tris=3000), sehpa=dict(src='WoodenTable_01'),
    kitaplar=dict(src='book_encyclopedia_set_01', tris=4000), servis_arabasi=dict(src='industrial_storage_cart', height=1.05, tris=7000), masa_yuvarlak=dict(src='round_wooden_table_01', height=.74, tris=4000),
    duvar_rafi=dict(src='painted_wooden_shelves', base='wall'), bidon=dict(src='metal_jerrycan', tris=3500), defter=dict(src='binder_notebook', only=['binder_notebook'], tris=3000), saat=dict(src='wall_clock', base='wall', clock=(3, 12), tris=3000))


def pixels(img, size=None):
    if size and img.size[0] > size: img.scale(size, size)
    a = np.empty(len(img.pixels), np.float32); img.pixels.foreach_get(a); return a.reshape(img.size[1], img.size[0], 4)


def save(a, path, fmt, quality=88):
    im = bpy.data.images.new('t', a.shape[1], a.shape[0], alpha=fmt == 'PNG'); im.colorspace_settings.name = 'Non-Color'
    if fmt == 'PNG': im.alpha_mode = 'CHANNEL_PACKED'
    im.pixels.foreach_set(a.astype(np.float32).ravel()); im.file_format = fmt; im.save(filepath=str(path), quality=quality) if fmt == 'JPEG' else im.save(filepath=str(path)); bpy.data.images.remove(im)


def textures(mat, small):
    """Writes the maps of one glTF material and returns its entry for the material list."""
    nt = mat.node_tree; bsdf = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None); size = 512 if small else 1024
    def source(sock):
        stack = [l.from_node for l in bsdf.inputs[sock].links]
        while stack:
            n = stack.pop()
            if n.type == 'TEX_IMAGE': return n.image
            stack += [l.from_node for i in n.inputs for l in i.links]
    name = mat.name.split('.')[0]; e = {}
    colour, nor, arm = source('Base Color'), source('Normal'), source('Roughness')
    for im in (colour, nor, arm):
        if im: im.colorspace_settings.name = 'Non-Color'
    if colour: save(pixels(colour, size), OUT / f'{name}_renk.jpg', 'JPEG'); e['base'] = f'Esya/{name}_renk.jpg'
    else: e['color'] = [round(v, 3) for v in bsdf.inputs['Base Color'].default_value]
    if nor: save(pixels(nor, size), OUT / f'{name}_normal.jpg', 'JPEG', 90); e['normal'] = f'Esya/{name}_normal.jpg'
    if arm:
        a = pixels(arm, 256 if small else 512); m = np.stack([a[..., 2], a[..., 0], a[..., 0] * 0, 1 - a[..., 1]], -1); save(m, OUT / f'{name}_maske.png', 'PNG'); e['mask'] = f'Esya/{name}_maske.png'
    glass = 'glass' in name or bsdf.inputs['Transmission Weight'].default_value > .5
    if glass: e = dict(color=[.8, .85, .85, .16], smooth=.95)
    glow = bsdf.inputs['Emission Strength'].default_value > 0 and source('Emission Color')
    if glow: glow.colorspace_settings.name = 'Non-Color'; save(pixels(glow, 512), OUT / f'{name}_isik.jpg', 'JPEG'); e['glowMap'] = f'Esya/{name}_isik.jpg'; e['glow'] = [1, 1, 1]
    e['source'] = f'Poly Haven, {mat["src"]}'
    return name, e


def set_clock(objs, hour, minute):
    """The scan shows ten past ten. Each hand is turned from where its tip is now to where it should be."""
    want = dict(hour=(hour % 12 + minute / 60) * 30, minute=minute * 6, second=214)
    for o in objs:
        kind = next((k for k in want if k in o.name), None)
        if not kind: continue
        far = max((v.co for v in o.data.vertices), key=lambda c: math.hypot(c.x, c.z)); now = math.degrees(math.atan2(far.x, far.z))
        # Clockwise as seen from the front (-Y looking +Y).
        o.data.transform(Matrix.Rotation(math.radians(want[kind] - now), 4, 'Y'))


entries = {}
for name, p in list(PROPS.items())[PART::OF]:
    reset(); bpy.ops.import_scene.gltf(filepath=str(next((SRC / p['src']).glob('*.gltf'))))
    objs = [o for o in bpy.data.objects if o.type == 'MESH']
    for o in objs: mw = o.matrix_world.copy(); o.parent = None; o.data = o.data.copy(); o.data.transform(mw); o.matrix_world = Matrix()
    if 'only' in p: objs = [o for o in objs if o.name in p['only']]
    if 'clock' in p: set_clock(objs, *p['clock'])
    for o in list(bpy.data.objects):
        if o not in objs: bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active; o.name = name
    vs = o.data.vertices; lo = Vector([min(v.co[i] for v in vs) for i in range(3)]); hi = Vector([max(v.co[i] for v in vs) for i in range(3)])
    k = p['height'] / (hi.z - lo.z) if 'height' in p else 1; c = (lo + hi) / 2; base = p.get('base')
    o.data.transform(Matrix.Scale(k, 4) @ Matrix.Translation((-c.x, -hi.y if base == 'wall' else -c.y, -c.z if base == 'wall' else -hi.z if base == 'ceiling' else -lo.z)))
    small = max(hi - lo) * k < .6
    for m in o.data.materials: m['src'] = p['src']; n, e = textures(m, small); entries[n] = e; m.name = n
    n, budget = triangles(o), p.get('tris', 6000); a = lod(o, budget, '_LOD0'); b = lod(o, max(200, min(budget, n) // 6), '_LOD1'); bpy.data.objects.remove(o)
    export([a, b], 'Esya', name); print('ESYA', name, n, '->', MODELS[f'Esya/{name}']['triangles'], MODELS[f'Esya/{name}']['size'], flush=True)
write_manifest(f'esya_{PART}')
(pathlib.Path(__file__).parent / 'cikti' / f'malzeme_{PART}.json').write_text(json.dumps(entries, indent=1))
