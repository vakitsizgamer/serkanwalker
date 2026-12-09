# Compare synthesized voice styles with a reference recording and report the closest one.
#   python3 audio/voice_compare.py <reference.wav (48 kHz mono)> <pip a-b,a-b,...> <grim a-b,...>
#   e.g. python3 audio/voice_compare.py ref.wav 3.4-4.9,11.6-12.5 44.9-45.9
# Features: median pitch, 2nd/3rd harmonic level, spectral centroid, pitch wobble. Only numbers are
# compared; nothing from the reference is copied into the output.
import sys, os, wave, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import synth
SR = 48000; n = 4096; win = np.hanning(n); F = np.fft.rfftfreq(n, 1 / SR)
def load(p):
    w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768.
def feats(x, lo, hi):
    f0s, h2, h3, cent = [], [], [], []
    cands = np.arange(lo, hi, 5.0)
    for i in range(0, len(x) - n, 1024):
        m = np.abs(np.fft.rfft(x[i:i + n] * win))
        if m.max() < 1: continue
        amp = lambda f: m[min(len(m) - 1, int(round(f / (SR / n))))]
        sc = [sum(amp(c * h) / h ** 0.5 for h in range(1, 5)) for c in cands]
        c = cands[int(np.argmax(sc))]; a1 = max(amp(c), 1e-9)
        if a1 < 0.15 * m[(F > lo) & (F < hi * 4)].max(): continue
        f0s.append(c); h2.append(20 * np.log10(amp(2 * c) / a1 + 1e-9)); h3.append(20 * np.log10(amp(3 * c) / a1 + 1e-9))
        band = (F > 300) & (F < 9000); cent.append((F[band] * m[band] ** 2).sum() / (m[band] ** 2).sum())
    f0s = np.array(f0s)
    jit = np.median(np.abs(np.diff(f0s)) / f0s[1:]) if len(f0s) > 2 else 0
    return dict(f0=float(np.median(f0s)), f0_iqr=float(np.subtract(*np.percentile(f0s, [75, 25]))), h2=float(np.median(h2)), h3=float(np.median(h3)), cent=float(np.median(cent)), wobble=float(jit))
ref = load(sys.argv[1])
seg = lambda a, b: ref[int(a * SR):int(b * SR)]
ranges = lambda s: np.concatenate([seg(*map(float, r.split('-'))) for r in s.split(',')])
R = {'pip': feats(ranges(sys.argv[2]), 800, 2200), 'grim': feats(ranges(sys.argv[3]), 300, 900)}
phrase = [[0, 0.28, 'a', 0.92, 1.4], [0.35, 0.16, 'e', 1.05, 1.2], [0.5, 0.4, 'a', 1.3, 1.55], [1.0, 0.6, 'a', 1.2, 0.85, 0.8]] + [[1.7 + i * 0.16, 0.12, 'a', 1.3 - i * 0.05, 1.2 - i * 0.05] for i in range(5)]
def dist(a, r):
    return abs(np.log2(a['f0'] / r['f0'])) * 4 + abs(a['h2'] - r['h2']) / 10 + abs(a['h3'] - r['h3']) / 10 + abs(np.log2(a['cent'] / r['cent'])) * 2 + abs(a['wobble'] - r['wobble']) * 40
print('reference', {k: {q: round(v, 3) for q, v in R[k].items()} for k in R})
best = {}
for who in ('pip', 'grim'):
    lo, hi = (800, 2200) if who == 'pip' else (300, 900)
    for st in synth.VOICE_STYLES:
        x = synth.voice({'who': who, 'syl': phrase}, st)
        fa = feats(x / np.abs(x).max() * 0.5, 80 if st == 'formant' else lo, hi)
        d = dist(fa, R[who]); best.setdefault(who, []).append((d, st))
        print(who, st.ljust(8), 'dist', round(d, 2), {q: round(v, 3) for q, v in fa.items()})
for who in best: print(who, 'closest:', min(best[who])[1])
