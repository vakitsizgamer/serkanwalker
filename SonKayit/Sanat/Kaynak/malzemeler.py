#!/usr/bin/env python3
"""Merges every material of the props, the surfaces and the plain colours into malzemeler.json, read by Unity and by the preview."""
import ast, json, pathlib
here = pathlib.Path(__file__).parent; root = here.parents[1] / 'Assets/_SonKayit/Sanat'
m = {}
for f in sorted((here / 'cikti').glob('malzeme_*.json')): m.update(json.loads(f.read_text()))
for f in sorted((root / 'Doku').glob('*_renk.jpg')):
    n = f.name[:-9]; m[n] = dict(base=f'{n}_renk.jpg', normal=f'{n}_normal.jpg', mask=f'{n}_maske.png', source='Poly Haven, işlenmiş')
m['etiketler'] = dict(base='etiketler_renk.png', smooth=.25, cutout=.5, source='özgün')
tree = ast.parse((here / 'ortak.py').read_text())
plain = next(n.value for n in tree.body if isinstance(n, ast.Assign) and n.targets[0].id == 'PLAIN')
for k in plain.keywords: m[k.arg] = {q.arg: ast.literal_eval(q.value) for q in k.value.keywords} | dict(source='özgün')
for n, e in m.items():
    if len(e.get('color', ())) == 4 and e['color'][3] < 1: e['transparent'] = True
    for k in ('base', 'normal', 'mask', 'glowMap'): assert k not in e or (root / 'Doku' / e[k]).exists(), (n, e[k])
used = {x for f in (here / 'cikti').glob('*.json') if not f.name.startswith('malzeme') for d in json.loads(f.read_text()).values() for x in d['materials']}
print(len(m), 'malzeme; eksik:', sorted(used - m.keys())); (root / 'malzemeler.json').write_text(json.dumps(m, indent=1, ensure_ascii=False))
