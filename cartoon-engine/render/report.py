#!/usr/bin/env python3
"""Post-render quality report.  python3 render/report.py out/<slug>.mp4 [episodes/<slug>]
Writes out/<slug>_report.md and out/<slug>_report_sheet.jpg: stream info, clean decode, loudness,
frozen / black runs, motion energy per 2-second window (the calmest windows are the weakest-scene
candidates), plus the QA summary when the episode dir is given."""
import json, os, re, subprocess, sys
import numpy as np
from PIL import Image

mp4 = sys.argv[1]; ep = sys.argv[2] if len(sys.argv) > 2 else None
slug = os.path.splitext(os.path.basename(mp4))[0]; base = os.path.join(os.path.dirname(mp4) or '.', slug)
run = lambda *a: subprocess.run(a, capture_output=True, text=True)
L = [f'# Render report: {slug}', '']
info = json.loads(run('ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,duration', '-show_entries', 'format=size,duration', '-of', 'json', mp4).stdout)
v = next(s for s in info['streams'] if s['codec_type'] == 'video'); a = next((s for s in info['streams'] if s['codec_type'] == 'audio'), None)
dur = float(info['format']['duration']); size = int(info['format']['size']) / 1e6
ok_fmt = v['width'] == 1080 and v['height'] == 1920 and v['r_frame_rate'] == '60/1'
L += ['## File', f"- {v['codec_name']} {v['width']}x{v['height']} @ {v['r_frame_rate']} · audio {a['codec_name'] if a else 'MISSING'} · {dur:.2f} s · {size:.1f} MB",
      f"- format check (1080x1920, 60/1): {'OK' if ok_fmt else 'FAIL'} · under 100 MB (GitHub): {'yes' if size < 100 else 'NO'}"]
dec = run('ffmpeg', '-v', 'error', '-i', mp4, '-f', 'null', '-').stderr.strip()
L.append(f"- full decode: {'clean' if not dec else 'ERRORS: ' + dec[:200]}")
lu = run('ffmpeg', '-nostats', '-i', mp4, '-filter_complex', 'ebur128=peak=true', '-f', 'null', '-').stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', lu); TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', lu)
L.append(f"- loudness: {I[-1] if I else '?'} LUFS (target -14) · true peak {TP[-1] if TP else '?'} dBFS")
fr = run('ffmpeg', '-i', mp4, '-vf', 'freezedetect=n=0.001:d=1.2,blackdetect=d=0.3', '-an', '-f', 'null', '-').stderr
frz = re.findall(r'freeze_start: ([\d.]+).*?\n.*?freeze_end: ([\d.]+)', fr, re.S); blk = re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', fr)
L.append(f"- frozen runs > 1.2 s: {', '.join(f'{float(s):.1f}–{float(e):.1f}' for s, e in frz) or 'none'} · black runs: {', '.join(f'{float(s):.1f}–{float(e):.1f}' for s, e in blk) or 'none'}")
# motion energy at 10 fps, 120x214 grey
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp4, '-vf', 'fps=10,scale=120:214,format=gray', '-f', 'rawvideo', '-'], capture_output=True)
fr = np.frombuffer(p.stdout, np.uint8).reshape(-1, 214, 120).astype(np.float32)
en = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))
win = [(i / 10, en[i:i + 20].mean()) for i in range(0, max(1, len(en) - 19), 10)]
med = float(np.median([e for _, e in win])) or 1
L += ['', '## Pacing (motion energy per 2 s window, 1.0 = episode median)', '```']
L += [f"{t:5.1f}s {'#' * int(min(40, e / med * 10)):<40} {e / med:4.2f}" for t, e in win] + ['```']
weak = sorted(win, key=lambda w: w[1])[:3]
L += ['', '## Weakest scenes (calmest windows: check they are deliberate pauses or reactions)']
L += [f"- {t:.1f}–{t + 2:.1f} s: energy {e / med:.2f}× median" for t, e in sorted(weak)]
hook = en[:15].mean() / med if len(en) > 15 else 0; end = en[-25:].mean() / med
L += [f"- hook (0–1.5 s) energy {hook:.2f}× median · ending (last 2.5 s) {end:.2f}× median"]
if ep:
    q = run('node', 'render/qa.js', ep).stdout.strip().splitlines()
    L += ['', '## Automated QA', '```'] + q[:40] + ['```']
# contact sheet: 12 frames
n = 12; tiles = []
for i in range(n):
    t = dur * (i + 0.5) / n
    tiles.append(Image.frombytes('RGB', (270, 480), subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.2f}', '-i', mp4, '-frames:v', '1', '-vf', 'scale=270:480', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout))
sheet = Image.new('RGB', (270 * 6, 480 * 2))
for i, im in enumerate(tiles): sheet.paste(im, (270 * (i % 6), 480 * (i // 6)))
sheet.save(base + '_report_sheet.jpg', quality=85)
L += ['', f'Contact sheet: {base}_report_sheet.jpg (12 frames, evenly spaced)']
open(base + '_report.md', 'w').write('\n'.join(L) + '\n'); print('\n'.join(L))
