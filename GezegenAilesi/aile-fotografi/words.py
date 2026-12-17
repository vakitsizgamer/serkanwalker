# Her satır için kelime zamanları (whisper) + kare başına ağız açıklığı (RMS) → voice/voice.json
from faster_whisper import WhisperModel
import wave, json, numpy as np
from lines import LINES
m = WhisperModel('small', device='cpu', compute_type='int8')
out = {}
for lid, who, text, _ in LINES:
    w = wave.open(f'voice/{lid}.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    x16 = np.interp(np.arange(0, len(x), sr / 16000), np.arange(len(x)), x).astype(np.float32)
    segs, _ = m.transcribe(x16, language='tr', word_timestamps=True, initial_prompt=text)
    ww = [(round(wd.start, 3), round(wd.end, 3), wd.word.strip()) for s in segs for wd in s.words]
    # ağız: 60 fps RMS, 0..1
    hop = sr // 60; n = len(x) // hop
    rms = np.array([np.sqrt(np.mean(x[i * hop:(i + 1) * hop] ** 2)) for i in range(n)])
    env = np.clip(rms / (np.percentile(rms, 95) + 1e-6), 0, 1.2)
    # parlaklık (spektral merkez) → geniş/yuvarlak ağız
    cen = []
    for i in range(n):
        seg = x[i * hop:(i + 1) * hop]; sp = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))); f = np.fft.rfftfreq(len(seg), 1 / sr)
        cen.append(float((sp * f).sum() / (sp.sum() + 1e-9)))
    cen = np.array(cen); cn = np.clip((cen - 600) / 2400, 0, 1)
    out[lid] = dict(who=who, text=text, dur=round(len(x) / sr, 3), words=ww, mouth=[round(float(v), 2) for v in env], wide=[round(float(v), 2) for v in cn])
    print(lid, ww)
json.dump(out, open('voice/voice.json', 'w'), ensure_ascii=False)
