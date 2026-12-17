import json, subprocess, wave, os, sys
from lines import LINES, VOICE
M = sys.argv[1]  # piper .onnx
os.makedirs('voice', exist_ok=True); out = {}
for lid, who, text, _ in LINES:
    v = VOICE[who]; raw = f'voice/{lid}_raw.wav'; fin = f'voice/{lid}.wav'
    subprocess.run(['python3', '-m', 'piper', '-m', M, '-f', raw, '--length-scale', str(v['ls']), '--noise-scale', '0.7', '--noise-w-scale', '0.9'], input=text.encode(), check=True, capture_output=True)
    r = 2 ** (v['semi'] / 12)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'rubberband=pitch={r}:formant={v.get("formant","shifted")},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,aresample=44100', '-ac', '1', fin], check=True)
    os.remove(raw)
    with wave.open(fin) as w: out[lid] = round(w.getnframes() / w.getframerate(), 3)
    print(lid, who, out[lid], text)
json.dump(out, open('voice/durations.json', 'w'), indent=1)
