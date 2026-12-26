#!/usr/bin/env python3
"""Everything that stands in Chapter 1, in Unity space (x right, y up, z forward, yaw clockwise from +z).
Running this file writes bolum1_yerlesim.json, which both the Unity scene builder and the Blender preview read."""
import json, math, pathlib, random
from plan import ROOMS, SURFACE
from etiketler import REGIONS
OUT = pathlib.Path(__file__).resolve().parents[2] / 'Assets/_SonKayit/Sanat/Bolum1'
rnd = random.Random(3)
L = dict(models=[], lights=[], interactables=[], places=[], spots=[], sounds=[], probes=[], people=[], start={})
MOUNTS = []  # wall points that must be chiselled flat
YAW = dict(W=90, E=-90, S=0, N=180)


def put(model, x, z, yaw=0, y=0, name=None, solid='box', scale=1, rot=None, when=None, surface=''):
    """Solid: box, mesh or none. When: a story-driven change (condition, mode, amount, seconds, sound)."""
    e = dict(name=name or f"{model.split('/')[-1]}_{len(L['models'])}", model=model if '/' in model else ('Esya/' if model in PROPS else 'Ozel/') + model, position=[round(v, 3) for v in (x, y, z)], rotation=rot or [0, yaw, 0], scale=scale, solid=solid)
    if when: e['story'] = when if isinstance(when, list) else [when]
    if surface: e['surface'] = surface
    L['models'].append(e); return e


def story(condition, mode, amount=(0, 0, 0), seconds=0.0, sound=''): return dict(when=condition, mode=mode, amount=list(amount), seconds=seconds, sound=sound)


def on_wall(model, room, side, s, y, solid='none', out=0.0, scale=1, high=.4, **k):
    """Hangs something on a wall: on the cladding if it is lower than its top, otherwise on a flattened patch of salt."""
    r = ROOMS[room]; low = r['clad'] and y - high / 2 < r['clad_h']; d = (.062 if low else 0) + out
    x, z = (r['x0'] + d, s) if side == 'W' else (r['x1'] - d, s) if side == 'E' else (s, r['z0'] + d) if side == 'S' else (s, r['z1'] - d)
    if not low: MOUNTS.append((room, side, s, y))
    return put(model, x, z, YAW[side], y, solid=solid, scale=scale, **k)


def light(x, y, z, color, power, reach, nerves=.4, shadows=False, when=None, name='isik', fixture=None):
    e = dict(name=f"{name}_{len(L['lights'])}", position=[round(v, 3) for v in (x, y, z)], color=list(color), intensity=power, range=reach, nerves=nerves, shadows=shadows)
    if when: e['story'] = [when]
    L['lights'].append(e)


AMBER, COLD, WARM, VIOLET = (1, .7, .34), (.86, .95, 1), (1, .8, .55), (.5, .24, 1)
def wall_lamp(room, side, s, y=2.02, power=1.5, nerves=.5, shadows=False):
    e = on_wall('duvar_lambasi', room, side, s, y, high=.43); a = math.radians(YAW[side]); x, _, z = e['position']; light(x + math.sin(a) * .28, y, z + math.cos(a) * .28, AMBER, power, 7, nerves, shadows)
def tube(room, x, z, yaw=0, power=2.6, nerves=.3, shadows=True, color=COLD):
    top = ROOMS[room]['apex']; put('floresan', x, z, yaw, top - .22, solid='none'); light(x, top - .4, z, color, power, 9, nerves, shadows)


def thing(ids, x, y, z, reach=1.7): L['interactables'].append(dict(ids=ids if isinstance(ids, list) else [ids], position=[round(v, 3) for v in (x, y, z)], reach=reach))
def spot(place, x, z, yaw, actions=(), pose='Stand', y=0, approach=(0, 0, 0), owner='hasan'): L['spots'].append(dict(place=place, owner=owner, actions=list(actions), pose=pose, position=[x, y, z], yaw=yaw, approach=list(approach)))
def speaker(room, x, z): put('hoparlor', x, z, 0, ROOMS[room]['apex'] - .16, solid='none'); L['sounds'].append(dict(id='hoparlor', position=[x, round(ROOMS[room]['apex'] - .3, 3), z]))


PROPS = {'yatak_demir', 'kanepe', 'masa_metal', 'cekmeceli_raf', 'ecza_kutusu', 'bant', 'celik_raf', 'tabure_katlanir', 'tabure_metal', 'teyp', 'kaset', 'radyo_kaset', 'alici_radyo', 'tavan_lambasi', 'duvar_lambasi', 'sigorta_kutusu', 'asansor_panosu',
         'kamera', 'masa_yemek', 'sandalye_mavi', 'sandalye_beyaz', 'su_isitici', 'cerceve_ayakli', 'cerceve_duvar', 'dosya_altligi', 'tekerlekli_sandalye', 'gemici_feneri', 'cop_kovasi', 'koli', 'gaz_maskesi', 'boyali_dolap', 'alet_sandigi', 'el_feneri',
         'sehpa', 'kitaplar', 'servis_arabasi', 'masa_yuvarlak', 'duvar_rafi', 'bidon', 'defter', 'saat'}
BED = .5  # height of the bed springs

# Shells, places, reflection probes
for n, r in ROOMS.items():
    put(f'Bolum1/{n}', 0, 0, name=n, solid='mesh', surface=SURFACE[r['floor']]); cx, cz = (r['x0'] + r['x1']) / 2, (r['z0'] + r['z1']) / 2; w, d = r['x1'] - r['x0'], r['z1'] - r['z0']
    grow = .2 if n != 'b1_koridor' else 0; z0, z1 = (r['z0'] - 2.6, r['z1'] + .2) if n == 'b1_asansor' else (r['z0'] - grow, r['z1'] + grow)
    L['places'].append(dict(id=n, center=[cx, 1.6, (z0 + z1) / 2], size=[w + 2 * grow + (.4 if n == 'b1_koridor' else 0), 3.6, z1 - z0], ambience=n))
    for q in range(3 if n == 'b1_koridor' else 1): L['probes'].append(dict(position=[cx, 1.5, cz if n != 'b1_koridor' else 5 + q * 10], size=[w + 1, 4, d + .6 if n != 'b1_koridor' else 10]))

# Doors
def door(z, side, leaf='kapi_kanat', state=None, sign=None, sign_side=1):
    s = 1 if side == 'E' else -1; put('kapi_kasa', s * 1.8, z, YAW['W' if side == 'W' else 'E'], solid='mesh'); hinge = z - .5 * -s
    e = put(leaf, s * 1.72, hinge, YAW['W' if side == 'W' else 'E'] - (0 if state else 96), solid='mesh', name=f'kapi_{sign}', when=state)
    if state: e['blocks'] = True
    on_wall(f'tabela_{sign}', 'b1_koridor', side, z + sign_side * .98, 1.72, high=.14)
door(26, 'W', state=story('bayrak.odadan_cikti', 'Turn', (0, -104, 0), 1.6, 'kapi_agir'), sign='tasiyici')
door(22, 'E', 'kapi_kanat_cam', story('bayrak.klinik_kapisi_acik', 'Turn', (0, -104, 0), 1.4, 'kapi_agir'), 'klinik', 1)
door(15, 'W', sign='hasan'); door(11, 'E', sign='vardiya'); door(6, 'W', sign='yemekhane')
put('yangin_kasa', 0, -.2, 0, solid='mesh'); e = put('yangin_kanat', .65, -.12, 0, solid='mesh', name='yangin_kapisi', when=story('bayrak.yangin_kapisi_acik', 'Turn', (0, 100, 0), 2.2, 'kapi_agir')); e['blocks'] = True
on_wall('tabela_asansor', 'b1_koridor', 'S', -1.18, 1.72, high=.14); on_wall('yangin_levhasi', 'b1_koridor', 'S', 1.2, 1.72, high=.24)

# Carrier room
R = 'b1_uyanis'
put('yatak_demir', -6.85, 27.2, 90); put('yatak_ortusu_dagin', -6.85, 27.2, 90, BED, solid='none'); put('okuyucu_konsol', -7.55, 25.3, 90, name='konsol')
put('kristal_kucuk', -7.59, 25.13, 25, .9, name='kristal_1', solid='none', when=story('kayit.1.okundu', 'Bleach', seconds=4)); light(-7.4, 1.15, 25.13, VIOLET, .9, 3.2, 0, when=story('!kayit.1.okundu', 'Light', seconds=4), name='kristal_isigi')
put('serum_askisi', -7.6, 26.35, 20, solid='none'); put('tabure_metal', -5.45, 27.55, 15); put('dosya', -5.45, 27.55, 100, .725, name='dosya_ayakucu', solid='none'); put('kaset', -6.5, 26.95, 35, .014, name='kaset_yatak', solid='none', rot=[90, 35, 0], when=story('bayrak.kullanildi.kaset_yatak', 'Hide'))
put('boyali_dolap', -5.2, 23.95, 0); put('ecza_kutusu', -5.4, 23.9, 8, 1.19, solid='none'); put('sandalye_beyaz', -3.5, 27.9, 200); put('cop_kovasi', -2.5, 28.0, 30, scale=.62); put('paravan', -5.0, 25.35, 74, solid='box')
on_wall('ayna_izi', R, 'S', -3.6, 1.62, high=.56); on_wall('saat', R, 'N', -4.6, 2.08, high=.33); on_wall('levha', R, 'E', 24.55, 1.72, high=.42); on_wall('kamera', R, 'E', 28.0, 2.2, high=.3); on_wall('takvim', R, 'N', -6.0, 1.75, high=.36)
tube(R, -5, 26.4, 90, 2.2, .35); speaker(R, -4.0, 25.4); wall_lamp(R, 'W', 27.2, 2.1, .7)
thing('dosya_ayakucu', -5.45, .74, 27.55); thing('levha', -2.1, 1.7, 24.55); thing('kristal_1', -7.55, 1, 25.15); thing('ayna_yeri', -3.6, 1.6, 23.6); thing('saat_oda', -4.6, 2.05, 28.4, 2.2); thing('kaset_yatak', -6.4, .35, 26.8, 1.6); thing('kapi_oda', -2.05, 1.1, 26.0)
L['start'] = dict(position=[-6.0, 0, 26.0], yaw=250)

# Corridor
R = 'b1_koridor'
for z in (3.6, 8.6, 13.2, 17.6, 20.2, 24.2): put('Bolum1/kemer_koridor', 0, z, solid='none', name=f'kemer_{z}')
for z in (0, 10, 18): put('Bolum1/tesisat', 0, z, solid='none', name=f'tesisat_{z}')
put('gocuk', 0, 30, 180, name='gocuk', solid='mesh')
for x, z, k, a in ((-.9, 26.9, 2, 20), (.6, 26.6, 3, 80), (1.1, 25.6, 3, 10), (-.2, 27.1, 3, 200), (1.2, 27.2, 1, 40), (-1.2, 28.0, 1, 100)): put(f'tuz_blok_{k}', x, z, a, solid='box' if k < 3 else 'none')
for side, s, p, n, sh in (('W', 23.7, 1.6, .6, True), ('E', 19.0, 1.5, .4, False), ('W', 12.2, 1.6, .5, True), ('E', 7.2, 1.4, .8, False), ('W', 2.4, 1.5, .4, True)): wall_lamp(R, side, s, 1.98, p, n, sh)
on_wall('telsiz_kutusu', R, 'E', 25.4, 1.62, high=.38); a = put('telsiz', 1.555, 25.4, -90, 1.51, name='telsiz', solid='none', when=story('bayrak.telsiz_var', 'Hide')); on_wall('elektrik', R, 'E', 24.9, 1.62, high=.16)
on_wall('tus_takimi', R, 'E', 21.18, 1.42, high=.1); on_wall('not_kapi', R, 'E', 20.75, 1.56, high=.133); on_wall('saat', R, 'W', 19.6, 1.95, high=.33); on_wall('kamera', R, 'E', 14.2, 2.2, high=.3); on_wall('kamera', R, 'E', 1.0, 2.2, high=.3)
on_wall('ok_asansor', R, 'W', 17.0, 1.72, high=.14); on_wall('ok_klinik', R, 'W', 18.3, 1.72, high=.14); on_wall('yangin_tupu', R, 'E', 12.6, .55, high=.5); on_wall('yangin_tupu', R, 'W', 22.6, .55, high=.5)
put('tekerlekli_sandalye', 1.05, 17.7, 250); put('sehpa', -1.2, 9.6, 90, scale=.95); put('koli', 1.2, 4.4, 12); put('koli', 1.22, 4.95, 80); put('koli', 1.2, 4.6, 30, .345, solid='none'); put('bidon', -1.3, 24.9, 100); put('cop_kovasi', 1.25, 9.3, 0, scale=.62); put('sandalye_beyaz', -1.2, 20.6, 84)
for z in (22.6, 13.6, 4.2): speaker(R, 0, z)
thing('saat_koridor', -1.5, 1.95, 19.6, 2.1); thing('gocuk', 0, 1.2, 27.6, 2.2); thing('telsiz_kutusu', 1.5, 1.55, 25.4); thing('klinik_notu', 1.55, 1.56, 20.75); thing('klinik_tuslari', 1.55, 1.42, 21.18); thing('klinik_cami', 1.65, 1.5, 22.0)

# Clinic
R = 'b1_klinik'
for x, z, a in ((4.0, 24.35, 180), (6.3, 24.35, 180), (4.0, 19.65, 0), (6.3, 19.65, 0)): put('yatak_demir', x, z, a); put('yatak_ortusu_duz', x, z, a, BED, solid='none')
put('paravan', 5.15, 24.3, 84); put('paravan', 5.15, 19.7, 96); put('serum_askisi', 3.3, 25.0, 0, solid='none'); put('serum_askisi', 7.0, 19.0, 40, solid='none'); put('tabure_metal', 3.2, 20.6, 0)
put('okuyucu_konsol', 9.35, 23.2, -90, name='konsol_2'); put('tuz_blok_1', 9.0, 21.75, 30, .02, scale=1.5, solid='box'); put('kristal_buyuk', 9.0, 21.75, 12, .5, name='kristal_2', solid='none', when=story('kayit.2.okundu', 'Bleach', seconds=4))
light(8.75, 1.15, 21.75, VIOLET, 2.6, 6, 0, shadows=True, when=story('!kayit.2.okundu', 'Light', seconds=4), name='kristal_isigi')
on_wall('sigorta_kutusu', R, 'S', 8.6, 1.35, high=.5); on_wall('elektrik', R, 'S', 8.05, 1.45, high=.16); put('sigorta', 8.56, 18.68, 0, 1.33, name='sigorta', solid='none', when=story('bayrak.kullanildi.sigorta_dolabi', 'Hide'))
put('boyali_dolap', 8.4, 25.08, 180, name='ilac_dolabi'); put('ecza_kutusu', 8.15, 25.05, 176, 1.19, solid='none'); put('ecza_kutusu', 8.75, 25.1, 186, 1.19, solid='none'); put('bant', 8.5, 24.95, 0, 1.19, solid='none'); put('kalp', 8.2, 24.85, 180, 1.24, solid='none')
put('servis_arabasi', 7.55, 21.0, 100); put('celik_raf', 9.65, 19.6, -90); put('koli', 9.62, 19.4, 95, 1.0, solid='none', scale=.8); put('tekerlekli_sandalye', 2.8, 24.9, 140); put('cop_kovasi', 2.5, 19.0, 0, scale=.6)
tube(R, 4.2, 22, 90, 2.4, .5); tube(R, 7.2, 22, 90, 1.4, .9, False); speaker(R, 5.6, 22); on_wall('saat', R, 'N', 5.15, 2.15, high=.33); on_wall('kamera', R, 'W', 19.2, 2.25, high=.3)
thing('sigorta_dolabi', 8.6, 1.35, 18.75); thing('kristal_2_bak', 9.0, .9, 21.75, 3.2); thing(['kristal_2', 'kristal_2_beyaz'], 9.0, .8, 21.75, 1.9); thing('ilac_dolabi', 8.4, 1.0, 24.8); thing('klinik_yataklari', 5.2, .8, 22.6, 1.8)

# Hasan's room
R = 'b1_hasan'
put('yatak_demir', -6.4, 16.15, 180); put('yatak_ortusu_duz', -6.4, 16.15, 180, BED, solid='none'); put('masa_metal', -4.7, 13.3, 0, scale=.82); T = .789 * .82
put('alici_radyo', -4.95, 13.2, 184, T, name='radyo', solid='none'); put('vidalar', -4.35, 13.42, 6, T + .001, solid='none'); put('cerceve_ayakli', -5.35, 13.35, 40, T, name='cerceve', solid='none'); put('gemici_feneri', -4.05, 13.15, 0, T, solid='none'); put('cay_bardagi_bos', -4.05, 13.5, 0, T, solid='none')
put('sandalye_mavi', -4.7, 14.05, 180, solid='box', name='hasan_sandalye'); put('tuz_sedir', -3.45, 16.95, 180, name='sedir'); put('tuz_tugla', -3.27, 16.735, 180, .15, name='tugla', solid='none', when=story('bayrak.bolme_acildi', 'Hide', sound='kagit')); put('tuz_tugla', -3.0, 16.35, 214, 0, name='tugla_yerde', solid='none', when=story('bayrak.bolme_acildi', 'Show'))
on_wall('duvar_rafi', R, 'W', 13.9, 1.4, scale=.8, high=.2); put('kitaplar', -6.6, 13.05, 0, .0, solid='none'); on_wall('ilac_karti', R, 'W', 15.0, 1.45, high=.2); on_wall('takvim', R, 'S', -3.0, 1.6, high=.36); on_wall('fotograf', R, 'W', 15.35, 1.5, high=.2); on_wall('cerceve_duvar', R, 'N', -5.3, 1.75, scale=.55, high=.46); on_wall('kamera', R, 'E', 13.2, 2.12, high=.3)
light(-4.05, T + .2, 13.2, WARM, .8, 4.2, .1, name='fener'); put('masa_yuvarlak', -2.75, 13.6, 0, scale=.72); put('cay_bardagi_bos', -2.8, 13.7, 0, .534, solid='none'); tube(R, -4.5, 15.3, 0, 1.5, .5, color=(1, .9, .74)); speaker(R, -5.3, 15.3); put('terlikler', -5.75, 15.7, 95, solid='none')
thing('hasan_ilac_karti', -6.9, 1.45, 15.0); thing('hasan_fotografi', -5.35, T + .12, 13.35); thing('hasan_radyosu', -4.75, T + .15, 13.3); thing('gizli_bolme', -3.27, .3, 16.7)
spot(R, -6.4, 16.15, 180, ['uyur'], 'Lie', BED + .13, (-.95, -BED - .13, 0)); spot(R, -4.7, 14.0, 180, ['radyoyu kurcalar'], 'Sit', 0, (.62, 0, 0)); spot(R, -5.2, 15.2, 60, ['hoparlörle konuşur']); spot(R, -4.2, 15.6, 120)

# Shift room
R = 'b1_vardiya'
for i, n in enumerate((21, 22, 23, 24)): put(f'dolap_{n}', 6.68, 12.9 - i * .4, -90, name=f'dolap_{n}')
on_wall('mantar_pano', R, 'N', 4.2, 1.86, high=.84); put('cizelge', 4.0, 13.47, 180, 1.88, name='cizelge', solid='none'); put('elektrik', 4.62, 13.47, 184, 1.8, solid='none'); put('masa_metal', 3.6, 9.25, 0); put('sandalye_beyaz', 3.7, 10.0, 190); put('radyo_kaset', 3.0, 9.1, 12, .789, solid='none'); put('dosya_altligi', 3.9, 9.35, 20, .789, solid='none')
put('gemici_feneri', 4.35, 9.1, 0, .789, solid='none'); light(4.3, 1.0, 9.15, WARM, .9, 5, .1, name='fener', shadows=True); put('alet_sandigi', 6.5, 9.2, -90, .0); put('koli', 6.4, 9.9, 10); put('koli', 6.55, 10.35, 70); put('cop_kovasi', 2.5, 9.0, 0, scale=.6); put('gaz_maskesi', 6.62, 8.75, -90, 0, solid='none', scale=.9)
tube(R, 4.5, 11.2, 90, 1.5, .8); speaker(R, 5.4, 11); put('sehpa', 5.55, 12.1, 90, scale=.7); put('cekmeceli_raf', 2.75, 13.1, 180, scale=.9); put('el_feneri', 4.0, 8.95, 110, .789, solid='none')
thing('vardiya_tahtasi', 4.1, 1.8, 13.35, 1.9); thing('dolaplar', 6.4, 1.5, 12.7); thing('zeynep_dolabi', 6.4, 1.3, 12.1, 1.5); thing('sokulmus_dolaplar', 6.5, .8, 10.95)

# Canteen: nine chairs, five of them worn by use, one pulled under the ceiling speaker.
R = 'b1_yemekhane'
for x, z in ((-4.6, 4.7), (-4.6, 7.4), (-7.4, 7.4)): put('masa_yemek', x, z, 0)
for i, (x, z, a) in enumerate(((-5.1, 4.0, 0), (-4.1, 4.02, 6), (-4.6, 5.45, 184), (-5.05, 6.7, 2), (-4.15, 8.12, 176), (-7.9, 6.68, 0), (-6.9, 6.72, -8), (-7.4, 8.13, 182), (-6.6, 5.0, 118))): put('sandalye_mavi', x, z, a, name=f'sandalye_{i + 1}')
put('tezgah', -9.6, 5.6, 90); put('su_isitici', -9.65, 6.3, 70, .915, solid='none'); put('cay_bardagi', -4.35, 4.75, 20, .763, solid='none'); put('cay_bardagi', -4.9, 4.6, 200, .763, solid='none'); put('cay_bardagi_bos', -9.45, 5.0, 0, .915, solid='none'); put('cay_bardagi_bos', -9.6, 4.85, 50, .915, solid='none')
put('celik_raf', -9.65, 8.2, 90); put('koli', -9.62, 8.2, 88, .0, solid='none'); put('cop_kovasi', -9.6, 3.9, 0, scale=.62); put('boyali_dolap', -8.0, 3.42, 0); put('servis_arabasi', -2.7, 8.3, 90); on_wall('saat', R, 'W', 6.6, 2.05, high=.33); on_wall('kamera', R, 'E', 8.6, 2.2, high=.3)
tube(R, -4.6, 6, 90, 2.0, .5, color=(1, .93, .8)); tube(R, -7.6, 6, 90, 1.3, .9, False, (1, .93, .8)); speaker(R, -6.6, 5.0); wall_lamp(R, 'S', -6.2, 2.05, .8)
thing('cay', -4.35, .85, 4.75); thing('sandalyeler', -7.4, .8, 6.9, 1.9); thing('yemekhane_hoparloru', -6.6, 2.4, 5.0, 1.6)
spot(R, -6.6, 5.0, 118, ['çay içer'], 'Sit', 0, (0, 0, .62)); spot(R, -3.2, 5.6, 270)

# Lift hall
R = 'b1_asansor'
put('asansor_kasa', 0, -6.1, 0, solid='mesh'); put('asansor_kabin', 0, -6.36, 0, name='kabin', solid='mesh'); put('Bolum1/saft', 0, 0, solid='none', name='saft')
for s in (-1, 1): e = put('asansor_kapi', s * .85, -6.02, 0 if s > 0 else 180, name=f'asansor_kapi_{"sag" if s > 0 else "sol"}', solid='mesh', when=story('bayrak.asansor_calisiyor', 'Slide', (.72, 0, 0), 2.4, 'kabin_kapi')); e['blocks'] = True
L['sounds'].append(dict(id='asansor', position=[0, 1.6, -7])); light(0, 2.15, -7.1, AMBER, 1.6, 4, .2, when=story('bayrak.asansor_calisiyor', 'Light', seconds=1.2), name='kabin_isigi')
for z in (-1.9, -4.4): put('Bolum1/kemer_asansor', 0, z, solid='none', name=f'kemer_a{z}')
put('asansor_panosu', 1.75, -5.62, 0, name='asansor_panosu'); on_wall('elektrik', R, 'S', 1.75, 1.45, high=.16); on_wall('derinlik', R, 'S', -1.85, 1.75, high=.6); wall_lamp(R, 'W', -3.2, 2.1, 1.3, .9, True); wall_lamp(R, 'E', -1.3, 2.1, .9, .6)
put('defter', -1.05, -.85, 200, .002, name='zeynep_defteri', solid='none'); put('terlikler', -1.5, -.75, 176, 0, name='zeynep_terlikleri', solid='none'); put('kuru_cicek', -1.72, -.95, 40, 0, solid='none'); speaker(R, .9, -3.1); put('tavan_lambasi', -.7, -3.1, 90, 3.35, solid='none'); light(-.7, 2.5, -3.1, (.95, 1, .82), 1.5, 8, 1, True)
put('servis_arabasi', 2.45, -3.2, -90); put('alet_sandigi', 2.45, -3.3, -86, 1.06, solid='none', scale=.8); put('bidon', 2.5, -4.3, 70); put('koli', -2.5, -4.9, 20); put('koli', -2.45, -4.4, 75); put('tuz_blok_2', -2.4, -1.4, 30); put('tuz_blok_3', -2.1, -1.8, 0, solid='none'); on_wall('kamera', R, 'N', 2.3, 2.3, high=.3)
thing('yangin_kapisi', 0, 1.1, .1, 1.7); thing('zeynep_defteri', -1.05, .1, -.85, 1.5); thing('zeynep_terlikleri', -1.55, .1, -.78, 1.4); thing('asansor_panosu', 1.75, .95, -5.35); thing('asansor_kabini', 0, 1.2, -6.3, 1.7)

# Hasan's walk along the corridor, one hand on the wall
for z in (3.0, 9.0, 13.2, 17.4): spot('b1_koridor', -1.05, z, 0, ['duvara dokunarak yürür'])
spot('b1_koridor', .6, 16.4, 200)
L['people'].append(dict(mind='hasan', model='Karakter/Hasan', position=[-5.2, 0, 15.2], yaw=60, speed=.62))

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True); (OUT / 'bolum1_yerlesim.json').write_text(json.dumps(L, ensure_ascii=False, indent=1))
    data = json.loads((OUT.parents[1] / 'Resources/Veri/etkilesimler.json').read_text()); data = data if isinstance(data, list) else next(v for v in data.values() if isinstance(v, list))
    have = {i for t in L['interactables'] for i in t['ids']}; need = {d['id'] for d in data}; files = {str(p.relative_to(OUT.parent / 'Model'))[:-4] for p in (OUT.parent / 'Model').rglob('*.fbx')}
    print(len(L['models']), 'nesne', len(L['lights']), 'ışık', len(L['interactables']), 'etkileşim'); print('eksik etkileşim:', sorted(need - have), 'fazla:', sorted(have - need), 'eksik model:', sorted({m['model'] for m in L['models']} - files), 'kullanılmayan:', sorted(files - {m['model'] for m in L['models']}))
