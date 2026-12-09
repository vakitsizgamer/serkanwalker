"""Çizgi Atölye — gerçek enstrümanlı müzik (GeneralUser GS soundfont + tinysoundfont).
Kurulum (oturum başına bir kez):
  pip install --break-system-packages -q pedalboard
  pip install --break-system-packages -q --no-deps tinysoundfont
  git clone -q --depth 1 https://github.com/mrbumpy409/GeneralUser-GS /tmp/gugs
Kullanım (sfx.Mix ile):
  from score import cue, stinger
  m.mus += place(cue('sneaky',0,12.6,112), 0, m.n)   # ya da add(m, cue(...), t0)
Her fonksiyon mono float numpy dizi döndürür (SR=44100), t0'dan başlar.
"""
import numpy as np, os
SR = 44100
SF2 = os.environ.get('SF2', '/tmp/gugs/GeneralUser-GS.sf2')

def render(events, dur, programs, bends=(), bend_range=None):
    """events: (t,ch,note,vel,len); programs {ch:(bank,preset)}; bends (t,ch,0..16383)."""
    import tinysoundfont as tsf
    s = tsf.Synth(samplerate=SR); sid = s.sfload(SF2)
    for ch, (bank, pre) in programs.items(): s.program_select(ch, sid, bank, pre)
    if bend_range:
        for ch in programs: s.pitchbend_range(ch, bend_range)
    ev = [(t, 1, ch, n, v) for t, ch, n, v, L in events] + [(t + L, 0, ch, n, 0) for t, ch, n, v, L in events] + [(t, 2, ch, b, 0) for t, ch, b in bends]
    ev.sort(key=lambda e: (e[0], e[1])); out, cur = [], 0.0
    for t, kind, ch, n, v in ev:
        k = int((t - cur) * SR)
        if k > 0: out.append(np.frombuffer(s.generate(k), dtype=np.float32).reshape(-1, 2)); cur += k / SR
        if kind == 1: s.noteon(ch, int(n), int(v))
        elif kind == 0: s.noteoff(ch, int(n))
        else: s.pitchbend(ch, int(n))
    k = int((dur - cur) * SR)
    if k > 0: out.append(np.frombuffer(s.generate(k), dtype=np.float32).reshape(-1, 2))
    x = np.concatenate(out)[:int(dur * SR)].mean(1) * 2.6
    return x

# akor dereceleri (kök yarım ton, minör/majör)
MAJ = [0, 4, 7]; MIN = [0, 3, 7]
DR = 9  # davul kanalı

def _prog(key, minor):
    return ([(0, MIN), (8, MAJ), (3, MAJ), (7, MAJ)] if minor else [(0, MAJ), (5, MAJ), (7, MAJ), (0, MAJ)])

def cue(mood, t0, t1, bpm=120, key=60, vol=1.0, end_hit=False):
    """Ruh hâline göre müzik parçası. mood: sneaky | march | happy | tense | sleepy"""
    dur = t1 - t0; b = 60 / bpm; E = []; P = {}
    nbar = int(np.ceil(dur / (4 * b)))
    if mood == 'sneaky':          # pizzicato + fagot + tahta blok (parmak ucu)
        P = {0: (0, 45), 1: (0, 70), DR: (128, 0)}
        mel = [0, None, 3, None, 7, 6, 5, None, 3, None, 2, None, 0, None, -2, None]
        for br in range(nbar):
            r, q = _prog(key, True)[br % 4]
            for k in range(8):
                t = br * 4 * b + k * b / 2
                n = key - 12 + r + q[[0, 2, 1, 2][k % 4]]
                E.append((t, 0, n, 92 if k % 2 == 0 else 70, b * .3))
                E.append((t, DR, 76 if k % 2 == 0 else 77, 55, .05))
            if br % 2 == 0:
                for k, m in enumerate(mel):
                    if m is not None: E.append((br * 4 * b + k * b / 2, 1, key - 12 + m + 12, 80, b * .45))
    elif mood == 'march':         # tuba oom-pah + trampet + ksilofon (fil geçidi / kovalamaca)
        P = {0: (0, 58), 1: (0, 13), 2: (0, 61), DR: (128, 0)}
        mel = [0, 4, 7, 12, 11, 7, 9, 7, 5, 4, 2, 4, 7, None, 7, None]
        for br in range(nbar):
            r, q = _prog(key, False)[br % 4]
            for k in range(4):
                t = br * 4 * b + k * b
                if k % 2 == 0: E.append((t, 0, key - 24 + r, 100, b * .6))
                else: E.append((t, 2, key - 12 + r + q[1], 55, b * .3)); E.append((t, 2, key - 12 + r + q[2], 55, b * .3))
                E.append((t, DR, 36 if k % 2 == 0 else 38, 90 if k % 2 else 75, .1))
                E.append((t + b / 2, DR, 38, 45, .05))
            for k, m in enumerate(mel):
                if m is not None: E.append((br * 4 * b + k * b / 4 * (16 / len(mel)), 1, key + r + m, 88, b * .22))
    elif mood == 'happy':         # marimba + pizz bas + hafif davul
        P = {0: (0, 12), 1: (0, 45), 2: (0, 9), DR: (128, 0)}
        mel = [7, 9, 12, 9, 7, 4, 7, None, 5, 7, 9, 7, 4, 2, 0, None]
        for br in range(nbar):
            r, q = _prog(key, False)[br % 4]
            for k in range(4):
                t = br * 4 * b + k * b
                E.append((t, 1, key - 24 + r + (q[2] if k % 2 else 0), 95, b * .4))
                E.append((t, DR, 36 if k == 0 else (39 if k % 2 else 42), 70, .1)); E.append((t + b / 2, DR, 42, 40, .05))
            for k, m in enumerate(mel):
                if m is not None: E.append((br * 4 * b + k * b / 4 * (16 / len(mel)), 0, key + r * 0 + m, 92, b * .3))
            if br % 2 == 1:
                for k in range(3): E.append((br * 4 * b + 3 * b + k * b / 3, 2, key + 12 + q[k] + r, 60, .4))
    elif mood == 'tense':         # gerilim: tremolo yaylı + timpani
        P = {0: (0, 44), 1: (0, 47)}
        for br in range(nbar):
            t = br * 4 * b
            for n in (key - 12, key - 9, key - 6): E.append((t, 0, n + br, 70, 4 * b))
            E.append((t, 1, key - 24, 90, b)); E.append((t + 2 * b, 1, key - 24, 80, b))
    elif mood == 'sleepy':        # celesta + pad
        P = {0: (0, 8), 1: (0, 89)}
        for br in range(nbar):
            r, q = _prog(key, False)[br % 2]
            E += [(br * 4 * b, 1, key - 12 + r + x, 50, 4 * b) for x in q]
            for k, m in enumerate([12, 7, 4, 7]): E.append((br * 4 * b + k * b, 0, key + r + m, 60, b))
    E = [e for e in E if e[0] < dur - .02]
    x = render(E, dur + (1.2 if end_hit else .4), P) * vol
    if end_hit: x[int(dur * SR):] *= np.linspace(1, 0, len(x) - int(dur * SR)) ** 2
    else:
        f = int(.25 * SR); x[int(dur * SR) - f:int(dur * SR)] *= np.linspace(1, 0, f); x[int(dur * SR):] = 0
    return x

def stinger(kind, key=60, vol=1.0):
    """Tek seferlik müzik vuruşları: fanfare | sadtrombone | hit | rise | fall | elephant | drumroll"""
    E = []; P = {}; B = []; br = None; d = 1.5
    if kind == 'fanfare':
        P = {0: (0, 61), DR: (128, 0)}; d = 1.8
        for i, (dt, n) in enumerate([(0, 0), (.12, 4), (.24, 7), (.36, 12)]): E.append((dt, 0, key + n, 110, .12 if i < 3 else 1.0))
        E += [(.36, 0, key + 4, 100, 1.0), (.36, 0, key + 7, 100, 1.0), (.36, DR, 49, 110, 1), (0, DR, 38, 90, .1), (.36, DR, 36, 110, .2)]
    elif kind == 'sadtrombone':
        P = {0: (0, 57)}; d = 2.4; br = 2
        for i, n in enumerate([3, 2, 1]): E.append((i * .35, 0, key - 12 + n, 100, .33))
        E.append((1.05, 0, key - 12, 100, 1.1))
        B = [(1.05 + k * .05, 0, int(8192 + np.sin(k * 1.6) * 2400)) for k in range(22)]
    elif kind == 'hit':
        P = {0: (0, 55), 1: (0, 47)}; d = 1.4
        E = [(0, 0, key, 120, .4), (0, 0, key + 7, 120, .4), (0, 1, key - 24, 120, .8)]
    elif kind == 'rise':
        P = {0: (0, 46)}; d = 1.0
        E = [(k * .06, 0, key + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][k], 80, .2) for k in range(12)]
    elif kind == 'fall':
        P = {0: (0, 13)}; d = 1.0
        E = [(k * .05, 0, key + 24 - [0, 1, 3, 5, 7, 8, 10, 12, 13, 15, 17, 19, 20, 22, 24][k], 90, .15) for k in range(15)]
    elif kind == 'elephant':      # trompet + trombon, sesi yukarı kaydırarak "PÖÖÖT"
        P = {0: (0, 56), 1: (0, 57)}; d = 1.4; br = 12
        E = [(0, 0, key + 7, 125, 1.1), (0, 1, key - 5, 120, 1.1)]
        B = [(k * .02, ch, int(8192 + min(1, k / 12) * 2700 - max(0, k - 45) * 120 + np.sin(k * 1.3) * 300)) for k in range(60) for ch in (0, 1)]
    elif kind == 'drumroll':
        P = {DR: (128, 0)}; d = 1.2
        E = [(k * .04, DR, 38, 40 + k * 2, .03) for k in range(25)] + [(1.0, DR, 49, 110, .5)]
    return render(E, d, P, B, br) * vol

def add(mix, x, t, gain=1.0, music=True):
    """Diziyi sfx.Mix içine yerleştir (music=True: müzik kanalı, konuşmada kısılır)."""
    mix._add(mix.mus if music else mix.fxb, x * gain, t)
