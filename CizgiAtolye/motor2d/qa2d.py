#!/usr/bin/env python3
"""motor2d otomatik kalite kontrolü.
Kullanım: python3 motor2d/qa2d.py <proje_dizini> [adım=0.25] [--sheet]
Her adımda sahneyi çizer, gerçek boyanmış karakter kutularını ölçer ve şunları raporlar:
  kesik (kenardan yarım karakter), küçük (telefonda <200 px ana karakter), çakışma (karakter kutuları %12+ üst üste),
  konuşan_kadraj_dışı, konuşurken_göz_kapalı, altyazı_yüzde, sıçrama (kamera kesmesi olmadan 1/60 sn'de 60 px+ kayma),
  JS hataları ve çözülemeyen kadraj uyarıları.
Aynı sorunun ardışık zamanları tek aralıkta toplanır. --sheet: her sorunun ilk anından kontrol tablosu (qa_sheet.jpg)."""
import sys, os, json, subprocess
from playwright.sync_api import sync_playwright
proj = os.path.abspath(sys.argv[1]); step = float(next((a for a in sys.argv[2:] if not a.startswith('-')), .25))
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium'); pg = b.new_page(viewport={'width': 1920, 'height': 1080} if 'viewBox="-420 840' in open(proj + '/index.html').read() else {'width': 1080, 'height': 1920})
    errs = []; warns = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: (errs if m.type == 'error' else warns).append(m.text) if m.type in ('error', 'warning') else None)
    pg.goto('file://' + proj + '/index.html')
    D = pg.evaluate('typeof END!=="undefined"?END:D')
    hits = {}; t = 0.0
    while t < D - 1e-6:
        r = pg.evaluate(f'DIR_QA({t})')
        for o in r['out']:
            k = (o[0], o[1]); hits.setdefault(k, []).append((round(t, 2), o[2] if len(o) > 2 else ''))
        if t > 0:
            r0 = pg.evaluate(f'DIR_QA({t - 1/60})')
            if not r['cut']:
                for a, c in r['ctr'].items():
                    if a in r0['ctr']:
                        d = ((c[0] - r0['ctr'][a][0])**2 + (c[1] - r0['ctr'][a][1])**2) ** .5
                        if d > 60: hits.setdefault(('sıçrama', a), []).append((round(t, 2), f'{d:.0f}px'))
        t += step
    b.close()
def ranges(ts):
    out = [];
    for x, v in ts:
        if out and x - out[-1][1] <= step + 1e-6: out[-1][1] = x
        else: out.append([x, x, v])
    return out
rep = {'hatalar': errs[:10], 'uyarılar': warns[:10], 'sorunlar': []}
for (k, a), ts in sorted(hits.items(), key=lambda kv: kv[1][0][0]):
    for s, e, v in ranges(ts): rep['sorunlar'].append({'tür': k, 'kim': a, 'başla': s, 'bitir': e, 'not': v})
json.dump(rep, open(os.path.join(proj, 'qa.json'), 'w'), ensure_ascii=False, indent=1)
print('JS hataları:', errs[:5] or 'yok'); print('Uyarılar:', warns[:5] or 'yok')
if not rep['sorunlar']: print('QA: sorun bulunmadı (adım', step, 'sn)')
for s in rep['sorunlar']: print(f"{s['başla']:6.2f}-{s['bitir']:6.2f}  {s['tür']:22s} {s['kim']:8s} {s['not']}")
if '--sheet' in sys.argv and rep['sorunlar']:
    ts = sorted({s['başla'] for s in rep['sorunlar']})[:24]
    subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'render.py'), 'shot', 'qa_sheet.jpg'] + [str(x) for x in ts], cwd=proj, env=dict(os.environ, PROJ=os.path.abspath(proj)))
