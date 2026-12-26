#!/usr/bin/env python3
"""Downloads the CC0 Poly Haven models and surface scans used by the asset scripts. Usage: indir.py <target folder>"""
import json, sys, pathlib, urllib.request, concurrent.futures as cf
UA={'User-Agent':'asset-fetch/1.0'}
out=pathlib.Path(sys.argv[1]); out.mkdir(exist_ok=True)
models='''old_bed_frame vintage_day_bed wall_clock metal_office_desk drawer_cabinet medical_box medical_tape steel_frame_shelves_01 folding_wooden_stool metal_stool_01 portable_cassette_player boombox vintage_radio_transceiver mounted_fluorescent_lights caged_hanging_light industrial_wall_lamp modular_industrial_pipes_01 modular_electric_cables modular_airduct_circular_01 power_box_01 utility_box_01 security_camera_01 korean_fire_extinguisher_01 painted_wooden_table painted_wooden_chair_01 painted_wooden_chair_02 tea_set_01 vintage_electric_kettle russian_food_cans_01 standing_picture_frame_01 hanging_picture_frame_01 clipboard binder_notebook wheelchair_01 Lantern_01 vintage_oil_lamp metal_trash_can cardboard_box_01 old_gas_mask painted_wooden_cabinet metal_tool_chest rock_07 rock_09 moon_rock_01 signal_flashlight vintage_flashlight Megaphone_01 metal_jerrycan plastic_crate_01 WoodenTable_01 book_encyclopedia_set_01 korean_public_payphone_01 vintage_telephone_wall_clock industrial_storage_cart lightbulb_01 round_wooden_table_01 painted_wooden_shelves'''.split()
tex='''white_plaster_rough_01 white_plaster_rough_02 white_rough_plaster snow_02 snow_04 marble_rock_01 marble_rock_03 rock_face_03 rock_wall_10 rock_wall_08 old_linoleum_flooring_01 worn_tile_floor long_white_tiles concrete_floor_worn_001 peeling_painted_wall green_metal_rust rusty_painted_metal metal_plate_02 rubber_tiles painted_metal_shutter denim_fabric rough_concrete volcanic_rock_tiles seaside_rock coast_sand_05 rock_pitted_mossy'''.split()
def get(u,p):
    if p.exists() and p.stat().st_size: return
    p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=90).read())
def one(a):
    kind,n=a
    try:
        f=json.load(urllib.request.urlopen(urllib.request.Request('https://api.polyhaven.com/files/'+n,headers=UA),timeout=60))
        jobs=[]
        if kind=='m':
            g=f['gltf']['1k']['gltf']; jobs=[(g['url'],out/n/(n+'.gltf'))]+[(v['url'],out/n/k) for k,v in g['include'].items()]
        else:
            for m,key in (('Diffuse','renk'),('nor_gl','normal'),('Rough','puruz'),('AO','ao'),('Displacement','yukseklik')):
                if m in f: jobs.append((f[m]['2k']['jpg']['url'], out/'doku'/f'{n}_{key}.jpg'))
        for u,p in jobs: get(u,p)
        return f'ok {n} {sum(p.stat().st_size for _,p in jobs)//1024}K'
    except Exception as e: return f'HATA {n} {e!r}'
with cf.ThreadPoolExecutor(8) as ex:
    for r in ex.map(one,[('m',x) for x in models]+[('t',x) for x in tex]): print(r,flush=True)
