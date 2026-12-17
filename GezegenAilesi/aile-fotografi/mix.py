# Seslendirme + gerçek enstrümanlı müzik (GeneralUser GS) + kodla üretilmiş efektler → out wav
import json, sys, wave, numpy as np
sys.path.insert(0, '../../cartoon-engine/audio'); sys.path.insert(0, '../../CizgiAtolye/motor')
import synth
from score import cue as mcue, stinger
SR = 44100
cues = json.load(open(sys.argv[1])); TL = json.load(open('voice/timeline.json')); out = sys.argv[2]
dur = cues['duration']; N = int((dur + 1) * SR)
V = np.zeros(N); M = np.zeros(N); FX = np.zeros((N, 2))
def place(buf, x, t, g=1.0):
    i = int(t * SR);
    if i >= len(buf) or i < 0: return
    n = min(len(x), len(buf) - i); buf[i:i + n] += x[:n] * g
def rd(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
    if w.getframerate() != SR: x = np.interp(np.arange(0, len(x), w.getframerate() / SR), np.arange(len(x)), x)
    return x
# ses: hafif oda yankısı + sıkıştırma
for L in TL['LINES']:
    x = rd(f"voice/{L['id']}.wav"); x = x / (np.max(np.abs(x)) + 1e-9) * 0.8
    place(V, x, L['t0'])
d1 = int(0.045 * SR); d2 = int(0.083 * SR); V = V + 0.12 * np.roll(V, d1) + 0.07 * np.roll(V, d2)
# efektler (synth.py), sesle aynı kanalda değil
cache = {}
for c in cues['cues']:
    if c['n'] not in cache: cache[c['n']] = synth.norm(np.asarray(synth.sfx(c['n']), float), 0.9)
    x = synth.pitch(cache[c['n']], c['p']) * c['g'] * 0.55
    pan = 0.5 + 0.2 * np.sin(c['t'] * 7.3)
    place(FX[:, 0], x * np.sqrt(1 - pan), c['t']); place(FX[:, 1], x * np.sqrt(pan), c['t'])
# müzik: bölümler gerçek enstrümanla
MOOD = {'sweet': ('sleepy', 90, 67), 'happy': ('happy', 112, 60), 'sneaky': ('sneaky', 112, 57), 'hang': ('sleepy', 72, 62)}
for m in cues['music']:
    if m['style'] not in MOOD: continue
    mood, bpm, key = MOOD[m['style']]; t0, t1 = m['t0'], m['t1']
    x = mcue(mood, t0, t1, bpm, key)
    n = len(x); f = np.ones(n); a = int(0.15 * SR); b = int(0.4 * SR); f[:a] = np.linspace(0, 1, a); f[-b:] = np.linspace(1, 0, b)
    place(M, x * f, t0)
ev = {e['n']: e['t'] for e in cues['cues']}
def T(n): return [c['t'] for c in cues['cues'] if c['n'] == n]
for t in T('stomp')[:1]: place(M, stinger('hit', 48), t, 0.9)
for t in T('sad_trombone'): place(M, stinger('sadtrombone', 60), t, 0.9)
for t in T('magic_rise'): place(M, stinger('rise', 62), t - 0.3, 0.8)
for t in T('click'): place(M, stinger('fanfare', 60), t + 0.25, 0.9)
for t in T('cheer_chime'): place(M, stinger('fanfare', 65), t, 0.6)
for t in T('dizzy'): place(M, stinger('fall', 72), t, 0.6)
for t in T('iris'): place(M, stinger('elephant', 60), t + 0.1, 0.5)
# seviye: müzik konuşmanın ~14 dB altında, konuşma yokken yükselir
def rms(x): return np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2)) if np.any(np.abs(x) > 1e-4) else 1e-9
M = M / rms(M) * rms(V) * 10 ** (-9 / 20)
env = np.abs(V); w = int(0.25 * SR); sm = np.convolve(env, np.ones(w) / w, 'same'); act = np.clip(sm / (np.max(sm) * 0.08), 0, 1)
duck = 10 ** (-7 * act / 20)
FXm = FX / (rms(FX[:, 0] + FX[:, 1]) + 1e-9) * rms(V) * 10 ** (-6 / 20)
FXm *= (10 ** (-4 * act / 20))[:, None]
L = V + M * duck + FXm[:, 0]; R = V + M * duck + FXm[:, 1]
st = np.stack([L, R], 1); st = np.tanh(st / np.max(np.abs(st)) * 1.4) * 0.9
end = int((dur - 0.1) * SR); st[end:] *= np.linspace(1, 0, len(st) - end)[:, None]; st = st[:int(dur * SR)]
pcm = (np.clip(st, -1, 1) * 32767).astype(np.int16)
with wave.open(out, 'wb') as wv: wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes(pcm.tobytes())
print('yazıldı', out, round(len(pcm) / SR, 2), 's; ses/müzik/efekt rms', [round(20 * np.log10(rms(x)), 1) for x in (V, M * duck, FXm[:, 0])])
