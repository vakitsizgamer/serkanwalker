#!/usr/bin/env python3
"""Checks that the UI Toolkit files and the C# views agree. Needs no Unity. Exit code 1 if anything is wrong."""
import pathlib, re, sys
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parents[2] / 'Assets/_SonKayit'
UXML, CODE = ROOT / 'Resources/Arayuz', ROOT / 'Runtime/Arayuz'
bad = []
uss = re.sub(r'/\*.*?\*/', '', (UXML / 'SonKayit.uss').read_text(), flags=re.S)
styled = {c for sel in re.findall(r'([^{}]+)\{', uss) for c in re.findall(r'\.([A-Za-z_][\w-]*)', sel)}
documents, used = {}, set()
for f in UXML.glob('*.uxml'):
    tree = ET.parse(f).getroot()
    names = [e.get('name') for e in tree.iter() if e.get('name')]
    for n in {n for n in names if names.count(n) > 1}: bad.append(f'{f.name}: "{n}" adı iki kez kullanılmış')
    for e in tree.iter():
        if e.get('style'): bad.append(f'{f.name}: satır içi stil var')
        used |= set((e.get('class') or '').split())
        tag = e.tag.split('}')[-1]
        if tag not in {'UXML', 'Style', 'VisualElement', 'Label', 'Button', 'ScrollView', 'TextField', 'Toggle', 'Slider', 'DropdownField'}: bad.append(f'{f.name}: bilinmeyen öğe {tag}')
    documents[f.stem] = set(names)
for f in CODE.glob('*.cs'):
    text = f.read_text()
    for part in re.split(r'(?=public (?:sealed )?class )', text)[1:]:
        m = re.search(r'base\(app, parent, "(\w+)"\)', part)
        if not m: continue
        if m[1] not in documents: bad.append(f'{f.name}: {m[1]}.uxml yok'); continue
        asked = set(re.findall(r'\bQ<\w+>\("(\w+)"\)', part)) | set(re.findall(r'\b(?:Hold|Tap)\("(\w+)"', part)) | set(re.findall(r'Root\.Q\("(\w+)"\)', part))
        for n in sorted(asked - documents[m[1]]): bad.append(f'{f.name}: {m[1]}.uxml içinde "{n}" yok')
    used |= set(re.findall(r'(?:AddToClassList|RemoveFromClassList|EnableInClassList|ClassListContains)\("([\w-]+)"', text))
    used |= {c for args in re.findall(r'Make(?:Label|Button)\((.*)\)', text) for c in re.findall(r'"([a-z_]+(?:-[a-z_-]+)?)"', args)}
IDS = {'dokunma'}
for c in sorted(used - styled - IDS): bad.append(f'"{c}" sınıfının USS kuralı yok')
for p in ('gap', 'z-index', 'box-shadow', 'grid-template', 'line-height', 'text-transform'):
    if re.search(rf'(?<![\w-]){p}\s*:', uss): bad.append(f'USS "{p}" özelliğini desteklemez')
for v in set(re.findall(r'var\((--[\w-]+)', uss)):
    if not re.search(rf'{v}\s*:', uss): bad.append(f'{v} değişkeni tanımlı değil')
for path in re.findall(r'(?:url|resource)\(["\']?([^"\')]+)', uss):
    p = path.replace('project://database/', '')
    if not ((UXML / p).exists() or list(UXML.glob(p.split('/')[-1] + '*')) or list(UXML.glob('Yazi/' + p.split('/')[-1] + '*'))): bad.append(f'USS dosyası bulunamadı: {path}')
unused = sorted(c for c in styled - used if not c.startswith('unity-'))
print('\n'.join(bad) or f'Tamam: {len(documents)} ekran, {len(styled)} stil sınıfı')
if unused: print('Kullanılmayan sınıflar:', ', '.join(unused))
sys.exit(bool(bad))
