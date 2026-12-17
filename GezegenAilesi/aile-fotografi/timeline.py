# Seslendirme → gerçek zaman çizelgesi. Eski hikâye zamanını (S) gerçek zamana (R) bağlayan
# parça parça doğrusal warp üretir; her replik kendi çapasında başlar. Çıktı: voice.js
import json
from lines import LINES
V = json.load(open('voice/voice.json'))
GAP = 0.2
SYNC = {'l14', 'l24'}           # bu kelime çapadaki olaya denk gelsin (hapşırık = flaş/toz)
REALTIME = {'l08', 'l10', 'l14', 'l24', 'l05'}  # replik sırasında hikâye gerçek hızda akar
S_END = 45.0
pts = [(0.0, 0.0)]; R = S = 0.0; out = []
for i, (lid, who, text, a) in enumerate(LINES):
    d = V[lid]['dur']
    if lid in SYNC: w = V[lid]['words']; a = a - (w[-1][0] if len(w) > 1 else V[lid]['dur'] * 0.4)
    if a > S: R += a - S; S = a; pts.append((R, S))
    nextA = LINES[i + 1][3] if i + 1 < len(LINES) else S_END
    need = d + GAP
    adv = need if lid in REALTIME else min(need, max(0.0, nextA - S))
    out.append(dict(id=lid, who=who, text=text, t0=round(R, 3), **{k: V[lid][k] for k in ('dur', 'words', 'mouth', 'wide')}))
    R += need; S += adv; pts.append((round(R, 4), round(S, 4)))
R += S_END - S; pts.append((round(R, 4), S_END))
T_REAL = round(R, 3)
json.dump(dict(T_REAL=T_REAL, WARP=pts, LINES=out), open('voice/timeline.json', 'w'), ensure_ascii=False)
open('voice.js', 'w').write('window.VO = ' + json.dumps(dict(T_REAL=T_REAL, WARP=pts, LINES=out), ensure_ascii=False) + ';\n')
print('gerçek süre', T_REAL)
for o in out: print(o['id'], o['who'], o['t0'], o['dur'], o['text'])
