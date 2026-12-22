"""floor_check.py — temporal floor stability check on a RENDERED video (consecutive frames, not single stills).

For every pair of consecutive frames, and of frames 0.5 s apart (slow drift), skipping hard cuts, and several floor rows, the next frame's row is mapped back
with the camera's exact transform (render/floor_dump.js) and the floor pixels are compared tile colour by tile colour.
A floor that slides, re-aligns, flips its checker, changes perspective or shows extra bands no longer matches.
Pixels must be close to a floor colour in BOTH frames. Characters (with their shadow and landing dust, 0.7 s trail) and
the scene's window.FLOOR_MASK(t) world rects (e.g. a see-through cart) are masked out; the rest of the floor is compared.

  node render/floor_dump.js episodes/<slug> /tmp/floor.json [--flat]
  python3 render/floor_check.py out/<slug>.mp4 /tmp/floor.json [--colors fff4d6,9ee6c8] [--t0 0 --t1 99]
  --norm: brightness-independent colours (two similar floor colours)   --shift 40: self-test, must FAIL
Pass: no pair over the mismatch limit (default 6 % of matched floor pixels). Prints the worst pairs and a verdict.
"""
import sys, json, subprocess, numpy as np
args = sys.argv[1:]; video, dump = args[0], args[1]
def opt(k, d): return args[args.index(k) + 1] if k in args else d
cols = [tuple(int(c[i:i + 2], 16) for i in (0, 2, 4)) for c in opt('--colors', 'fff4d6,9ee6c8').split(',')]
limit, t0, t1 = float(opt('--limit', 0.06)), float(opt('--t0', 0)), float(opt('--t1', 1e9))
D = json.load(open(dump)); W, H = 1080, 1920
proc = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', video, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
def frame():
    b = proc.stdout.read(W * H * 3); return None if len(b) < W * H * 3 else np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.int16)
C = np.array(cols, np.int16)
def is_floor_dim(row):   # floor colour at 70-100 % brightness (the grade's vignette darkens the screen edges)
    p = row[:, None, :].astype(float); Cf = C[None].astype(float)
    k = np.clip((p * Cf).sum(2) / (Cf * Cf).sum(2), 0.7, 1.0)
    return (np.abs(p - k[..., None] * Cf).sum(2).min(axis=1) < 60)
NORM, SHIFT = '--norm' in args, float(opt('--shift', 0))
CN = C / C.sum(axis=1, keepdims=True)
def classify(row):   # -1 = not floor, else index of the nearest floor colour
    if NORM:   # compare hue only: for floors whose two colours are close, where a vignette-darkened light tile looks like the dark one
        s = np.maximum(row.sum(axis=1), 1); d = np.abs((row / s[:, None])[:, None, :] - CN[None]).sum(axis=2); i = d.argmin(axis=1); q = s / C.sum(axis=1)[i]
        return np.where((d.min(axis=1) < 0.06) & (q > 0.6) & (q < 1.12), i, -1)
    d = np.abs(row[:, None, :] - C[None, :, :]).sum(axis=2); i = d.argmin(axis=1); return np.where(d.min(axis=1) < 60, i, -1)
buf = []; results = []; checked = 0; holes = []
pairs = {}
for fr in D['frames']: pairs.setdefault(fr['k'] + fr.get('lag', 1), []).append(fr)
MAXLAG = max(fr.get('lag', 1) for fr in D['frames'])
k1 = 0
while True:
    cur = frame()
    if cur is None: break
    buf.append(cur); buf = buf[-(MAXLAG + 1):]
    # holes: the bottom screen rows must be floor (or a masked object), never the backdrop showing through
    if k1 % 6 == 0:
        cov = float(is_floor_dim(cur[H - 12]).mean())
        if cov < 0.25: holes.append((round(k1 / D['fps'], 2), cov))
    for fr in pairs.get(k1, []):
        lag = fr.get('lag', 1); t = k1 / D['fps']
        if fr['cut'] or not (t0 <= t <= t1) or lag >= len(buf): continue
        prev = buf[-1 - lag]
        for sy, sy2, a, b in fr['rows']:
            y0, y1 = int(round(sy)), int(round(sy2))
            if not (2 <= y0 < H - 2 and 2 <= y1 < H - 2): continue
            b += SHIFT   # self-test: pretend the floor slid by SHIFT px; the check must then fail
            r0 = classify(prev[y0]); xs = np.arange(W); xm = np.round(a * xs + b).astype(int); ok = (xm >= 1) & (xm < W - 1)
            # ±1 px tolerance (tile edges: antialiasing and video compression); a sliding or flipped floor moves by whole tiles
            R1 = [classify(cur[yy]) for yy in (y1 - 1, y1, y1 + 1)]
            for x0, y0_, x1, y1_ in fr.get('m0', []):
                if y0_ <= y0 <= y1_: r0[max(0, x0):max(0, min(W, x1))] = -1
            for x0, y0_, x1, y1_ in fr.get('m1', []):
                if y0_ <= y1 <= y1_:
                    for r1 in R1: r1[max(0, x0):max(0, min(W, x1))] = -1
            c0 = r0[ok]; xk = xm[ok]
            cand = np.stack([r1[xk + dx] for r1 in R1 for dx in (-1, 0, 1)])   # 3x3 neighbourhood in the later frame
            valid = (cand >= 0).any(axis=0) & (c0 >= 0) & (R1[1][xk] >= 0)
            if valid.sum() < 150: continue
            match = ((cand == c0[None, :]) & (cand >= 0)).any(axis=0)
            mis = float((~match[valid]).mean()); checked += 1; results.append((mis, t, sy, lag))
    k1 += 1
bad = [r for r in results if r[0] > limit]; bad.sort(reverse=True)
print(f'floor_check {video}: {checked} row comparisons over consecutive frames, {len(bad)} over the {limit:.0%} limit')
for mis, t, sy, lag in bad[:12]: print(f'  t={t:6.3f}s  row y={sy:7.1f}  lag {lag:2d} frames  mismatch {mis:.1%}')
ts = sorted(set(round(r[1], 1) for r in bad)); print('  flagged times (s):', ts[:40])
print('  median mismatch: %.2f%%' % (100 * np.median([r[0] for r in results])) if results else '  no floor found')
print(f'  floor holes at the screen bottom: {len(holes)} sampled frames', [h[0] for h in holes[:15]])
print('VERDICT:', 'PASS' if checked and not bad and not holes else 'FAIL')
