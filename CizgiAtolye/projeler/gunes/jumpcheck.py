"""Bitmiş videoda ani sıçrama / pırpır / donma taraması (videoyu kare kare "izler").
Kullanım: python3 jumpcheck.py video.mp4 [kat=4]
Her kareyi 108x192 griye indirir, ardışık kare farkını ölçer:
  - SIÇRAMA: fark, çevresindeki 1 sn'lik medyanın 'kat' katından büyük (kamera kesmesi değilse hata: karakter/eşya bir karede zıplamış)
  - DONMA : 0.5 sn'den uzun tamamen aynı kareler (animasyon durmuş)
Kamera kesmeleri, POP/flaş gibi bilinçli anlar da listede çıkar; listeyi zaman çizelgesiyle karşılaştır.
"""
import sys, subprocess, numpy as np
src = sys.argv[1]; K = float(sys.argv[2]) if len(sys.argv) > 2 else 4.0
W, H = 108, 192
fps = eval(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', src]).decode().strip())
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'])
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
d = np.abs(np.diff(F, axis=0)).mean((1, 2))
win = int(fps)
print(f'{len(F)} kare, {fps:.0f} fps, ortalama kare farkı {d.mean():.2f}')
spikes = []
for i in range(len(d)):
    a, b = max(0, i - win // 2), min(len(d), i + win // 2)
    med = np.median(d[a:b]) + .15
    if d[i] > K * med and d[i] > 1.5: spikes.append((i + 1) / fps)
frz, run = [], 0
for i, v in enumerate(d):
    run = run + 1 if v < .02 else 0
    if run == int(fps * .5): frz.append((i + 1 - run) / fps)
def grp(ts):
    out = []
    for t in ts:
        if out and t - out[-1][1] < .1: out[-1][1] = t
        else: out.append([t, t])
    return ', '.join(f'{a:.2f}' if b - a < .02 else f'{a:.2f}-{b:.2f}' for a, b in out) or 'yok'
print('SIÇRAMA anları:', grp(spikes))
print('DONMA başlangıçları:', grp(frz))
