"""Original procedural audio for the episode: every SFX and the music score are synthesised
here from oscillators and noise (no samples, no copyrighted material).
usage: python3 audio/synth.py out/cues.json out/episode.wav
"""
import json, sys, wave
import numpy as np

SR = 48000
RNG = np.random.default_rng(7)


def T(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=None, curve=4.0):
    """attack + exponential decay envelope of n samples"""
    t = np.arange(n) / SR; d = n / SR
    e = np.minimum(1, t / max(a, 1e-4))
    rel = np.exp(-curve * t / d) if r is None else np.exp(-t / r)
    return e * rel
def sweep(f0, f1, d, kind='exp'):
    t = T(d)
    f = f0 * (f1 / f0) ** (t / d) if kind == 'exp' else f0 + (f1 - f0) * t / d
    return np.cumsum(f) / SR * 2 * np.pi, f
def noise(d): return RNG.uniform(-1, 1, int(d * SR))
def fft_filter(x, lo=0, hi=SR / 2):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.clip((f - lo) / (lo * 0.3 + 1), 0, 1) if lo > 0 else np.ones_like(f)
    m *= np.clip((hi - f) / (hi * 0.3 + 1), 0, 1)
    return np.fft.irfft(X * m, len(x))
def tv_filter(x, lo_fn, hi_fn, n=2048, hop=512):
    """time-varying band-pass via windowed overlap-add"""
    out = np.zeros(len(x) + n); w = np.hanning(n); f = np.fft.rfftfreq(n, 1 / SR)
    xp = np.concatenate([x, np.zeros(n)])
    for i in range(0, len(x), hop):
        tt = i / SR; lo, hi = lo_fn(tt), hi_fn(tt)
        m = np.clip((f - lo) / (lo * 0.4 + 1), 0, 1) * np.clip((hi - f) / (hi * 0.4 + 1), 0, 1)
        seg = np.fft.irfft(np.fft.rfft(xp[i:i + n] * w) * m, n)
        out[i:i + n] += seg
    return out[:len(x)] * (hop / (n / 2))
def norm(x, peak=0.9):
    m = np.max(np.abs(x)) + 1e-9; return x / m * peak

# --------------------------------- instruments ---------------------------------
def tone(f, d, harm=(1,), decay=6.0, a=0.004, vib=0.0, vibf=5.5):
    t = T(d); ph = 2 * np.pi * f * t + vib * np.sin(2 * np.pi * vibf * t)
    s = sum(amp * np.sin(ph * (k + 1)) for k, amp in enumerate(harm))
    return s * env(len(t), a, curve=decay)
def pluck(f, d=0.6, bright=1.0):
    t = T(d); s = np.zeros_like(t)
    for k in range(1, 9):
        s += (1 / k) * np.exp(-t * (3 + k * 2.2 / bright)) * np.sin(2 * np.pi * f * k * t)
    return s * np.minimum(1, t / 0.002)
def bell(f, d=1.2):
    t = T(d); s = np.zeros_like(t)
    for ratio, amp, dec in [(1, 1, 2.5), (2.76, 0.5, 4), (5.4, 0.25, 6), (8.9, 0.12, 9)]:
        s += amp * np.exp(-t * dec) * np.sin(2 * np.pi * f * ratio * t)
    return s * np.minimum(1, t / 0.002)
def sqlead(f, d, vib=0.004):
    t = T(d); ph = 2 * np.pi * f * t * (1 + vib * np.sin(2 * np.pi * 5.5 * t))
    s = sum(np.sin(ph * k) / k for k in (1, 3, 5, 7))
    e = np.minimum(1, t / 0.01) * np.minimum(1, (d - t) / 0.04) * (0.75 + 0.25 * np.exp(-t * 6))
    return s * e
def bass(f, d):
    t = T(d); s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    return s * env(len(t), 0.004, curve=5)
def kick(d=0.25):
    ph, _ = sweep(140, 42, d); return np.sin(ph) * env(int(d * SR), 0.002, curve=7)
def snare(d=0.18):
    return (fft_filter(noise(d), 1500, 9000) * 0.8 + tone(190, d, decay=18) * 0.5) * env(int(d * SR), 0.001, curve=9)
def hat(d=0.05): return fft_filter(noise(d), 7000, 16000) * env(int(d * SR), 0.001, curve=10)
def shaker(d=0.07): return fft_filter(noise(d), 4000, 12000) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 2
def pad(freqs, d):
    t = T(d); s = np.zeros_like(t)
    for f in freqs:
        for det in (-0.004, 0.0, 0.005):
            s += sum(np.sin(2 * np.pi * f * (1 + det) * k * t) / k ** 1.6 for k in range(1, 6))
    e = np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4)
    return s * e / len(freqs)

NOTE = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}
def hz(name):
    n, o = name[:-1], int(name[-1]); return 440 * 2 ** ((NOTE[n] + 12 * (o + 1) - 69) / 12)

# --------------------------------- sound effects -------------------------------
def sfx(name):
    if name == 'whoosh' or name == 'whoosh_big' or name == 'whoosh_down':
        d = 0.55 if name == 'whoosh_big' else 0.35
        x = noise(d); up = name != 'whoosh_down'
        y = tv_filter(x, lambda t: 300 + (2500 if up else 800) * np.sin(np.pi * t / d) ** 2, lambda t: 1200 + (5000 if up else 1800) * np.sin(np.pi * t / d) ** 2)
        return y * np.sin(np.linspace(0, np.pi, len(y))) ** 1.5 * (1.4 if name == 'whoosh_big' else 1)
    if name == 'boing_small' or name == 'boing_big' or name == 'step':
        d = {'boing_small': 0.35, 'boing_big': 1.0, 'step': 0.12}[name]; f0 = {'boing_small': 330, 'boing_big': 120, 'step': 420}[name]
        t = T(d); f = f0 * (1 + 0.45 * np.sin(2 * np.pi * (14 if name != 'step' else 0) * t) * np.exp(-t * 5)) * (1 + (1.2 if name == 'boing_big' else 0.5) * (1 - np.exp(-t * 6)))
        if name == 'step': f = f0 * (1.6 - 0.6 * t / d)
        ph = np.cumsum(f) / SR * 2 * np.pi
        return (np.sin(ph) + 0.3 * np.sin(2 * ph)) * env(len(t), 0.002, curve=5 if name != 'step' else 9)
    if name in ('thud', 'stomp', 'land_small'):
        d = 0.35; ph, _ = sweep(110 if name != 'land_small' else 160, 38, d)
        body = np.sin(ph) * env(int(d * SR), 0.001, curve=8)
        click = fft_filter(noise(d), 100, 1800 if name == 'thud' else 3500) * env(int(d * SR), 0.0005, curve=30)
        return body + click * (0.8 if name == 'stomp' else 0.5)
    if name == 'pop':
        ph, _ = sweep(900, 220, 0.07); s = np.sin(ph) * env(len(ph), 0.0005, curve=5)
        return np.concatenate([s, np.zeros(2000)])
    if name == 'ding': return bell(hz('E6'), 1.4) + 0.4 * bell(hz('B6'), 1.4)
    if name == 'tink': return bell(2600, 0.35) * 0.7 + bell(3900, 0.35) * 0.4
    if name == 'ting': return bell(2200, 0.8) + np.pad(bell(3300, 0.6), (0, int(0.2 * SR)))
    if name in ('sparkle', 'twinkle'):
        out = np.zeros(int(1.0 * SR)); notes = ['C6', 'E6', 'G6', 'C7', 'E7', 'G7'] if name == 'sparkle' else ['G6', 'B6', 'D7', 'G7', 'D7', 'G7']
        for i, n in enumerate(notes):
            b = bell(hz(n), 0.5) * 0.5; s = int(i * 0.06 * SR); out[s:s + len(b)] += b[:len(out) - s]
        return out
    if name == 'yank':
        ph, _ = sweep(180, 1400, 0.25); zipx = np.sign(np.sin(ph)) * 0.3
        zipx = fft_filter(zipx, 200, 4000) * env(len(ph), 0.003, curve=3)
        w = sfx('whoosh_big')
        out = np.zeros(max(len(w), len(zipx))); out[:len(w)] += w; out[:len(zipx)] += zipx
        return out
    if name == 'reel':
        d = 1.3; out = np.zeros(int(d * SR)); c = fft_filter(noise(0.006), 2000, 9000) * np.linspace(1, 0, int(0.006 * SR))
        for k in range(int(d * 28)):
            s = int(k / 28 * SR); out[s:s + len(c)] += c * (0.6 + 0.4 * (k % 2))
        return out * np.linspace(1, 0.3, len(out))
    if name == 'gasp':  # cartoon surprise stab: bright chord hit + slide up
        d = 0.6; t = T(d); s = np.zeros_like(t)
        for n in ['C5', 'E5', 'G5', 'C6']:
            s += sum(np.sin(2 * np.pi * hz(n) * k * t) / k for k in range(1, 7))
        s *= env(len(t), 0.003, curve=7) * 0.25
        ph, _ = sweep(500, 1300, 0.3); sl = np.sin(ph) * env(len(ph), 0.005, curve=2) * 0.5
        s[:len(sl)] += sl; return s
    if name == 'sniff':
        out = np.zeros(int(0.5 * SR))
        for st in (0.0, 0.18):
            b = fft_filter(noise(0.13), 1800, 6000) * np.sin(np.linspace(0, np.pi, int(0.13 * SR))); s = int(st * SR); out[s:s + len(b)] += b
        return out
    if name == 'angry':
        d = 0.8; t = T(d); s = np.zeros_like(t)
        for f in (65.4, 92.5, 98):
            s += sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 12))
        return s * (0.7 + 0.3 * np.sin(2 * np.pi * 18 * t)) * env(len(t), 0.02, curve=3) * 0.35
    if name == 'steam':
        d = 0.9; x = fft_filter(noise(d), 3000, 12000); t = T(d)
        return x * np.minimum(1, t / 0.05) * np.exp(-t * 2) * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * t))
    if name == 'jump':
        ph, _ = sweep(280, 780, 0.16); return np.sin(ph) * env(len(ph), 0.003, curve=3)
    if name == 'plop':
        ph, _ = sweep(1000, 260, 0.09); s = np.sin(ph) * env(len(ph), 0.001, curve=4)
        return np.concatenate([s, np.zeros(4000)])
    if name == 'bloop':
        ph, _ = sweep(260, 900, 0.14); return np.sin(ph) * env(len(ph), 0.002, curve=3)
    if name == 'squeak':
        d = 0.35; t = T(d); f = 1300 + 1300 * t / d + 120 * np.sin(2 * np.pi * 30 * t)
        ph = np.cumsum(f) / SR * 2 * np.pi; return (np.sin(ph) + 0.4 * np.sin(2 * ph)) * env(len(t), 0.01, curve=3) * 0.6
    if name == 'slide_up':
        d = 0.85; t = T(d); f = 480 * (3.6 ** (t / d)) * (1 + 0.012 * np.sin(2 * np.pi * 6 * t))
        ph = np.cumsum(f) / SR * 2 * np.pi; return (np.sin(ph) + 0.15 * np.sin(2 * ph)) * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.08) * 0.6
    if name == 'bomb_whistle':
        d = 2.3; t = T(d); f = 2100 * (0.28 ** (t / d)) * (1 + 0.006 * np.sin(2 * np.pi * 7 * t))
        ph = np.cumsum(f) / SR * 2 * np.pi; return np.sin(ph) * (0.2 + 0.8 * t / d) * np.minimum(1, (d - t) / 0.05) * 0.5
    if name == 'record_stop':
        d = 0.4; t = T(d); f = 300 * np.exp(-t * 6); ph = np.cumsum(f) / SR * 2 * np.pi
        return np.sign(np.sin(ph)) * 0.25 * np.exp(-t * 3) + fft_filter(noise(d), 200, 2000) * np.exp(-t * 6) * 0.3
    if name in ('splash_big', 'splash_small'):
        big = name == 'splash_big'; d = 1.6 if big else 0.7
        x = fft_filter(noise(d), 200, 7000 if big else 6000); t = T(d)
        s = x * np.minimum(1, t / 0.005) * np.exp(-t * (2.5 if big else 6))
        for i in range(30 if big else 10):
            st = RNG.uniform(0.02, d * 0.8); f0 = RNG.uniform(700, 2600); ph, _ = sweep(f0, f0 * 1.8, 0.03)
            b = np.sin(ph) * env(len(ph), 0.001, curve=4) * 0.25; i0 = int(st * SR); s[i0:i0 + len(b)] += b[:len(s) - i0]
        if big: th = sfx('thud'); s[:len(th)] += th * 0.8
        return s
    if name == 'slowmo':
        d = 2.0; t = T(d); ph, _ = sweep(160, 50, d)
        return np.sin(ph) * np.sin(np.pi * t / d) * 0.6 + tv_filter(noise(d), lambda x: 80, lambda x: 300 + 500 * np.sin(np.pi * x / d)) * np.sin(np.pi * t / d) * 0.8
    if name in ('crash', 'clang'):
        d = 1.2 if name == 'crash' else 1.4; t = T(d); s = np.zeros_like(t)
        for f, a, dec in [(420, 1, 4), (1130, 0.7, 5), (1760, 0.5, 6), (2650, 0.35, 7), (3420, 0.25, 9), (5100, 0.15, 12)]:
            s += a * np.exp(-t * dec * (1.6 if name == 'crash' else 1)) * np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 7 * t))
        s *= 0.35
        if name == 'crash': s += fft_filter(noise(d), 300, 9000) * np.exp(-t * 5) * 0.9; th = sfx('thud'); s[:len(th)] += th
        return s
    if name == 'creak':
        d = 0.9; t = T(d); f = 90 + 40 * np.sin(2 * np.pi * 1.3 * t) + 15 * np.sin(2 * np.pi * 11 * t)
        ph = np.cumsum(f) / SR * 2 * np.pi; x = (ph / (2 * np.pi)) % 1 * 2 - 1
        return fft_filter(x, 300, 2500) * np.sin(np.pi * t / d) * 0.8
    if name == 'deflate':
        d = 2.8; t = T(d); f = 95 + 60 * t / d + 14 * np.sin(2 * np.pi * 17 * t) + RNG.normal(0, 4, len(t))
        ph = np.cumsum(f) / SR * 2 * np.pi; buzz = ((ph / (2 * np.pi)) % 1 * 2 - 1)
        s = fft_filter(buzz, 60, 2500) * 0.6 + fft_filter(noise(d), 1500, 7000) * 0.25
        return s * (0.75 + 0.25 * np.sin(2 * np.pi * 23 * t)) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.3)
    if name == 'dizzy':
        out = np.zeros(int(1.6 * SR))
        for k in range(10):
            st = k * 0.16; f0 = 2400 + 400 * np.sin(k * 2.1); ph, _ = sweep(f0, f0 * 1.35, 0.07)
            b = np.sin(ph) * np.sin(np.linspace(0, np.pi, len(ph))) * 0.5; i0 = int(st * SR); out[i0:i0 + len(b)] += b
        return out
    if name == 'zap':
        d = 0.8; t = T(d); buzz = np.sign(np.sin(2 * np.pi * 60 * t)) * 0.3 + fft_filter(noise(d), 2000, 9000) * 0.6
        return buzz * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 26 * t))) * np.sin(np.pi * t / d)
    if name == 'sigh':
        d = 0.7; t = T(d); ph, _ = sweep(700, 380, d)
        return (tv_filter(noise(d), lambda x: 300, lambda x: 1800 - 1200 * x / d) * 0.6 + np.sin(ph) * 0.15) * np.sin(np.pi * t / d)
    if name == 'pluck': return pluck(hz('A5'), 0.6, 2)
    if name == 'aww':
        out = np.zeros(int(1.6 * SR))
        for i, n in enumerate(['C5', 'E5', 'G5', 'B5', 'E6']):
            b = bell(hz(n), 1.2) * 0.4; s = int(i * 0.08 * SR); out[s:s + len(b)] += b[:len(out) - s]
        return out
    if name == 'munch':
        out = np.zeros(int(0.25 * SR))
        for st in (0.0, 0.09):
            b = fft_filter(noise(0.06), 600, 5000) * (RNG.uniform(-1, 1, int(0.06 * SR)) > 0.2) * env(int(0.06 * SR), 0.001, curve=4)
            s = int(st * SR); out[s:s + len(b)] += b
        return out
    if name == 'sneak':
        out = np.zeros(int(1.4 * SR))
        for i, n in enumerate(['A2', 'C3', 'E3', 'D#3']):
            b = pluck(hz(n), 0.4, 0.6); s = int(i * 0.28 * SR); out[s:s + len(b)] += b
        return out
    if name == 'iris':
        d = 0.75; t = T(d); f = 1500 * (0.25 ** (t / d)) * (1 + 0.012 * np.sin(2 * np.pi * 6 * t)); ph = np.cumsum(f) / SR * 2 * np.pi
        return np.sin(ph) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.05) * 0.6
    if name == 'button':
        d = 1.2; t = T(d); s = np.zeros_like(t)
        for n in ['C4', 'G4', 'C5', 'E5']:
            s += sum(np.sin(2 * np.pi * hz(n) * k * t) / k for k in range(1, 9))
        s *= env(len(t), 0.004, curve=4) * 0.18
        k = kick(); s[:len(k)] += k * 0.9; s += fft_filter(noise(d), 5000, 15000) * np.exp(-t * 3) * 0.25
        return s

    # ---------------- winter / episode 2 ----------------
    if name == 'snow_splat':  # soft wet crunch + low thump
        d = 0.45; t = T(d)
        body = fft_filter(noise(d), 200, 3500) * env(len(t), 0.001, curve=12)
        grit = fft_filter(noise(d), 2500, 9000) * (RNG.uniform(0, 1, len(t)) > 0.97) * np.exp(-t * 9) * 3
        ph, _ = sweep(140, 50, d); thump = np.sin(ph) * env(len(t), 0.001, curve=14)
        return body * 1.2 + grit * 0.6 + thump * 0.9
    if name == 'crunch':  # snow footstep: granular bursts
        d = 0.16; t = T(d); g = (RNG.uniform(0, 1, len(t)) > 0.9) * RNG.uniform(-1, 1, len(t))
        return fft_filter(g, 900, 7000) * np.sin(np.pi * t / d) ** 0.7 * 2.5
    if name == 'squish':
        d = 0.25; t = T(d); f = 500 - 300 * t / d + 60 * np.sin(2 * np.pi * 30 * t)
        return np.sin(np.cumsum(f) / SR * 2 * np.pi) * env(len(t), 0.004, curve=6) * 0.7 + fft_filter(noise(d), 300, 2500) * env(len(t), 0.002, curve=10) * 0.5
    if name == 'block':  # snow brick pops into place
        d = 0.3; t = T(d); ph, _ = sweep(260, 120, d)
        return np.sin(ph) * env(len(t), 0.001, curve=10) + fft_filter(noise(d), 500, 5000) * env(len(t), 0.0005, curve=25) * 0.8
    if name == 'sad_trombone':
        out = []
        for i, (n, dd) in enumerate([('D4', 0.28), ('C#4', 0.28), ('C4', 0.28), ('B3', 0.9)]):
            t = T(dd); f = hz(n) * (1 + (0.02 * np.sin(2 * np.pi * 6 * t) if i == 3 else 0))
            ph = np.cumsum(f * np.ones_like(t)) / SR * 2 * np.pi
            out.append(sum(np.sin(k * ph) / k ** 0.8 for k in range(1, 7)) * env(len(t), 0.02, curve=2.5 if i == 3 else 1.5) * 0.3)
        return np.concatenate(out)
    if name == 'raspberry':
        d = 0.7; t = T(d); f = 90 + 15 * np.sin(2 * np.pi * 7 * t)
        buzz = np.sign(np.sin(np.cumsum(f) / SR * 2 * np.pi)) * (0.6 + 0.4 * np.sin(2 * np.pi * 23 * t))
        return fft_filter(buzz + 0.3 * noise(d), 80, 2500) * np.sin(np.pi * t / d) ** 0.5 * 0.6
    if name == 'rumble':  # wooden wheels rolling in
        d = 0.7; t = T(d); x = fft_filter(noise(d), 40, 400) * (0.6 + 0.4 * np.sin(2 * np.pi * 16 * t) ** 2)
        return x * np.sin(np.pi * t / d) * 2
    if name == 'click':
        d = 0.05; t = T(d); return (fft_filter(noise(d), 2000, 9000) + np.sin(2 * np.pi * 1800 * t)) * env(len(t), 0.0002, curve=40)
    if name == 'catapult':  # wooden twang + whip
        d = 0.6; t = T(d); tw = sum(np.sin(2 * np.pi * 110 * k * t) * np.exp(-t * (6 + k)) / k for k in range(1, 6))
        wh = tv_filter(noise(d), lambda u: 600 + 3000 * np.exp(-u * 8), lambda u: 2500 + 6000 * np.exp(-u * 8)) * np.exp(-t * 10)
        k = sfx('thud')[:len(t)]; out = tw * 0.8 + wh * 0.7; out[:len(k)] += k * 0.6
        return out
    if name == 'laugh_hits':  # cartoon "heh-heh-heh" of short vowel blips
        out = np.zeros(int(0.9 * SR))
        for i in range(5):
            dd = 0.11; t = T(dd); f = 260 - i * 12 + 40 * np.sin(np.pi * t / dd)
            ph = np.cumsum(f) / SR * 2 * np.pi; v = sum(np.sin(k * ph) * (1 / k) * (1.6 if k in (3, 4) else 1) for k in range(1, 9))
            v = fft_filter(v + 0.2 * noise(dd), 150, 3000) * np.sin(np.pi * t / dd) ** 2 * 0.6
            s0 = int(i * 0.15 * SR); out[s0:s0 + len(v)] += v
        return out
    if name == 'shake':  # rattling shake-off
        d = 0.5; t = T(d); return fft_filter(noise(d), 1500, 8000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 18 * t))) * np.sin(np.pi * t / d)
    if name == 'cheer_chime':
        out = np.zeros(int(1.1 * SR))
        for i, n in enumerate(['C5', 'E5', 'G5', 'C6']):
            b = bell(hz(n), 0.7) * 0.6; s0 = int(i * 0.09 * SR); out[s0:s0 + len(b)] += b[:len(out) - s0]
        return out
    if name == 'sizzle':
        d = 1.2; t = T(d); return fft_filter(noise(d), 3000, 12000) * (0.5 + 0.5 * RNG.uniform(0, 1, len(t))) * np.sin(np.pi * t / d) ** 0.5 * 0.7
    if name == 'magic_rise':
        d = 1.2; t = T(d); ph, _ = sweep(200, 1600, d)
        return (np.sin(ph) * 0.4 + tv_filter(noise(d), lambda u: 300 + 3000 * u / d, lambda u: 1200 + 6000 * u / d) * 0.7) * np.sin(np.pi * t / d * 0.98) ** 0.8
    if name == 'scramble':  # tiny feet spinning on ice
        d = 0.6; out = np.zeros(int(d * SR))
        for i in range(12):
            s = sfx('step')[: int(0.06 * SR)] * 0.6; s0 = int(i * 0.045 * SR); out[s0:s0 + len(s)] += s[:len(out) - s0]
        return out
    if name == 'boom':
        d = 1.4; t = T(d); ph, _ = sweep(90, 28, d)
        return np.sin(ph) * env(len(t), 0.002, curve=4) * 1.2 + fft_filter(noise(d), 40, 1500) * env(len(t), 0.001, curve=5) + fft_filter(noise(d), 1500, 8000) * env(len(t), 0.0005, curve=14) * 0.5
    if name == 'mmph':  # muffled voice inside snow
        d = 0.35; t = T(d); f = 180 + 60 * np.sin(np.pi * t / d)
        ph = np.cumsum(f) / SR * 2 * np.pi; v = sum(np.sin(k * ph) / k for k in range(1, 6))
        return fft_filter(v, 80, 600) * np.sin(np.pi * t / d) ** 1.5
    if name == 'droop':
        d = 0.6; t = T(d); ph, _ = sweep(700, 180, d)
        return (np.sin(ph) + 0.3 * np.sin(2 * ph)) * env(len(t), 0.01, curve=3) * 0.7
    # ---------------- christmas / episode 3 ----------------
    if name == 'spring_pop':  # jack-in-the-box: metallic coil twang + pop
        d = 0.7; t = T(d); f = 320 * (1 + 0.5 * np.exp(-t * 6) * np.sin(2 * np.pi * 14 * t))
        tw = sum(np.sin(np.cumsum(f * k) / SR * 2 * np.pi) / k for k in range(1, 6)) * env(len(t), 0.002, curve=5) * 0.5
        p = sfx('pop'); tw[:len(p)] += p[:len(tw)] * 0.8
        return tw
    if name == 'paper_rustle':  # crinkly wrapping paper: sparse filtered crackles
        d = 0.45; t = T(d); g = (RNG.uniform(0, 1, len(t)) > 0.94) * RNG.uniform(-1, 1, len(t))
        return fft_filter(g + 0.15 * noise(d), 1500, 11000) * np.sin(np.pi * t / d) ** 0.6 * 2.2
    if name == 'paper_rip':
        d = 0.5; t = T(d); g = noise(d) * (0.4 + 0.6 * (RNG.uniform(0, 1, len(t)) > 0.6))
        return tv_filter(g, lambda u: 800 + 2500 * u, lambda u: 5000 + 6000 * u) * np.minimum(1, t / 0.02) * np.exp(-t * 3) * 1.6
    if name == 'glitter':  # shower of tiny high bells
        d = 1.2; out = np.zeros(int(d * SR)); r = np.random.default_rng(11)
        for i in range(22):
            b = bell(2000 + r.uniform(0, 3500), 0.35) * 0.18; s0 = int(r.uniform(0, 0.8) * SR); out[s0:s0 + len(b)] += b[:len(out) - s0]
        return out + fft_filter(noise(d), 7000, 15000) * np.exp(-T(d) * 3) * 0.15
    if name == 'sneeze':  # "ah-ah-CHOO": rising vowel then noise burst
        a = T(0.45); f = 220 + 160 * a / 0.45; ph = np.cumsum(f) / SR * 2 * np.pi
        ah = fft_filter(sum(np.sin(k * ph) / k for k in range(1, 8)), 150, 2500) * np.sin(np.pi * a / 0.45) ** 2 * 0.4
        c = T(0.4); choo = fft_filter(noise(0.4), 1200, 8000) * env(len(c), 0.003, curve=6) * 1.2
        return np.concatenate([ah, np.zeros(int(0.08 * SR)), choo])
    if name == 'musicbox':  # original little tune on a music box comb
        mel = ['E6', 'G6', 'C7', 'B6', 'G6', 'A6', 'G6', 'E6']; out = np.zeros(int(2.4 * SR))
        for i, n in enumerate(mel):
            b = bell(hz(n), 0.9) * 0.3; s0 = int(i * 0.22 * SR); out[s0:s0 + len(b)] += b[:len(out) - s0]
        return out
    if name == 'hum':  # happy closed-mouth hum, three notes
        out = []
        for n in ('E4', 'G4', 'C5'):
            t = T(0.28); ph = 2 * np.pi * hz(n) * t + 0.03 * np.sin(2 * np.pi * 5.5 * t)
            out.append(fft_filter(sum(np.sin(k * ph) / k ** 1.5 for k in range(1, 6)), 100, 1200) * np.sin(np.pi * t / 0.28) ** 1.5 * 0.5)
        return np.concatenate(out)
    if name == 'tiptoe':  # four soft pizzicato steps
        out = np.zeros(int(0.9 * SR))
        for i, n in enumerate(('C5', 'E5', 'C5', 'G5')):
            p = pluck(hz(n), 0.25) * 0.35; s0 = int(i * 0.2 * SR); out[s0:s0 + len(p)] += p[:len(out) - s0]
        return out
    if name == 'jingle':
        out = np.zeros(int(0.6 * SR))
        for i in range(4):
            j = jingle(0.14); s0 = int(i * 0.11 * SR); out[s0:s0 + len(j)] += j * (1 - i * 0.15)
        return out
    if name == 'plug':  # plug into socket: click + small electric zap
        d = 0.35; t = T(d); c = sfx('click'); z = np.sign(np.sin(2 * np.pi * 120 * t)) * fft_filter(noise(d), 2000, 8000) * np.exp(-t * 14) * 0.4
        z[:len(c)] += c * 1.2; return z
    if name == 'lights_on':  # warm power-up swell + sparkle
        d = 1.4; t = T(d); ph, _ = sweep(110, 440, 0.5); up = np.zeros_like(t)
        up[:len(ph)] = np.sin(ph) * np.linspace(0, 1, len(ph)) * 0.4
        ch = pad([hz('C5'), hz('E5'), hz('G5'), hz('C6')], d) * 0.35 * np.minimum(1, t / 0.4)
        return up + ch + bell(hz('C7'), d) * 0.15
    # ---------------- noisy neighbour / episode 4 ----------------
    if name == 'bass_hit':  # deep sub drop that rattles the walls
        d = 1.3; t = T(d); ph, _ = sweep(75, 32, d)
        sub = np.sin(ph) * env(len(t), 0.003, curve=3.5) * 1.3
        return sub + np.tanh(sub * 3) * 0.25 + fft_filter(noise(d), 60, 600) * env(len(t), 0.001, curve=8) * 0.5
    if name == 'rattle':  # frames and books rattling on the shelf
        d = 0.6; t = T(d); g = (RNG.uniform(0, 1, len(t)) > 0.985) * RNG.uniform(-1, 1, len(t))
        return fft_filter(g, 1500, 9000) * np.exp(-t * 4) * 4 + sum(np.sin(2 * np.pi * f * t) for f in (2200, 3100)) * (np.sin(2 * np.pi * 28 * t) > 0.6) * np.exp(-t * 5) * 0.15
    if name == 'fan_whir':  # electric fan: motor hum + blade swish (1 s, chain them; pitch = speed)
        d = 1.0; t = T(d); ph = 2 * np.pi * 120 * t
        hum = (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph)) * 0.25
        swish = fft_filter(noise(d), 500, 3500) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * t) ** 2)
        return (hum + swish) * np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.08)
    if name == 'freeze':  # ice crystals racing over a surface, ending in a glassy ting
        d = 1.0; t = T(d); out = np.zeros(int(d * SR)); rs = np.random.RandomState(5)
        for k in range(40):
            a = rs.uniform(0, 0.75) ** 0.7; b = bell(2500 + 3500 * a + rs.uniform(0, 600), 0.25) * 0.25; i = int(a * SR); out[i:i + len(b)] += b[:len(out) - i]
        out += fft_filter(noise(d), 3000, 12000) * np.minimum(1, t / 0.6) * np.exp(-np.maximum(0, t - 0.75) * 12) * 0.3
        tg = bell(3100, 0.6) * 0.8; i = int(0.72 * SR); out[i:i + len(tg)] += tg[:len(out) - i]
        return out
    if name == 'shatter':  # ice block bursting into shards
        d = 1.1; t = T(d); out = fft_filter(noise(d), 1800, 11000) * np.exp(-t * 7) * 1.1; rs = np.random.RandomState(9)
        for k in range(18):
            b = bell(1800 + rs.uniform(0, 4200), 0.3) * 0.3; i = int(rs.uniform(0, 0.7) * SR); out[i:i + len(b)] += b[:len(out) - i]
        th = sfx('thud'); out[:len(th)] += th * 0.6
        return out
    if name == 'chatter':  # teeth chattering from the cold (0.8 s)
        d = 0.8; out = np.zeros(int(d * SR))
        for k in range(14):
            c = fft_filter(noise(0.012), 2000, 7000) * env(int(0.012 * SR), 0.0003, curve=10); i = int((k * 0.055 + 0.01 * np.sin(k)) * SR); out[i:i + len(c)] += c
        return out
    if name == 'coin':  # bright coin clink with a short ringing tail
        d = 0.5; t = T(d); out = np.zeros(len(t))
        for k, (f, t0) in enumerate([(2637, 0.0), (3520, 0.07)]):
            i = int(t0 * SR); tt = t[:len(t) - i]; out[i:] += (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.76 * tt)) * np.exp(-tt * 9) * (0.8 if k else 1)
        return out + fft_filter(noise(d), 4000, 12000) * env(len(t), 0.0003, curve=60) * 0.5
    if name == 'slurp':  # sucking a drink through a straw: gurgly band noise with bubbles
        d = 0.6; t = T(d); g = tv_filter(noise(d), lambda tt: 500 + 900 * tt, lambda tt: 2200 + 1800 * tt) * (0.55 + 0.45 * np.sin(2 * np.pi * 23 * t)) * np.sin(np.pi * t / d) ** 0.6
        for k in range(5): ph, _ = sweep(300 + k * 60, 900 + k * 80, 0.04); c = np.sin(ph) * np.sin(np.linspace(0, np.pi, len(ph))) * 0.5; i = int((0.08 + k * 0.1) * SR); g[i:i + len(c)] += c
        return g * 1.4
    if name == 'spit':  # spit-take: plosive burst + wet spray
        d = 0.55; t = T(d); b = fft_filter(noise(d), 150, 1500) * env(len(t), 0.001, curve=22) * 1.6
        return b + fft_filter(noise(d), 2500, 9000) * np.minimum(1, t / 0.02) * np.exp(-t * 6) * 0.9
    if name == 'pour':  # liquid pouring into a cup: gurgle whose pitch rises as it fills
        d = 0.9; t = T(d); out = fft_filter(noise(d), 300, 2500) * 0.35 * np.sin(np.pi * t / d) ** 0.5; rs = np.random.RandomState(7)
        for k in range(16): f0 = 350 + 700 * k / 16 + rs.uniform(-60, 60); ph, _ = sweep(f0, f0 * 1.8, 0.035); c = np.sin(ph) * np.sin(np.linspace(0, np.pi, len(ph))) * 0.45; i = int(rs.uniform(0, d - 0.05) * SR); out[i:i + len(c)] += c
        return out
    if name == 'tractor':  # small farm tractor engine: putt-putt chug (1 s, chain them; pitch = revs)
        d = 1.0; t = T(d); out = np.zeros(len(t))
        for k in range(9):
            i = int(k / 9 * SR); n = int(0.09 * SR); tt = np.arange(n) / SR
            b = (np.sin(2 * np.pi * 70 * tt) + 0.5 * np.sin(2 * np.pi * 140 * tt)) * np.exp(-tt * 40) + fft_filter(noise(0.09), 80, 900)[:n] * np.exp(-tt * 50) * 0.8
            out[i:i + n] += b[:len(out) - i]
        return out * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.05) * 0.9
    if name == 'carrot_pop':  # vegetable ripping out of the soil: earthy tear + cork pop
        d = 0.5; t = T(d); tear = fft_filter(noise(d), 200, 2500) * np.exp(-t * 14) * 0.9
        ph, _ = sweep(300, 900, 0.06); pp = np.sin(ph) * env(len(ph), 0.001, curve=6)
        out = tear.copy(); out[:len(pp)] += pp; return out
    if name == 'mud_splat':  # heavy wet slap into mud with a glug
        d = 0.8; t = T(d); slap = fft_filter(noise(d), 100, 1800) * np.exp(-t * 9) * 1.1
        ph, _ = sweep(160, 60, 0.5); gl = np.sin(ph) * env(len(ph), 0.01, curve=4) * 0.6
        out = slap; out[int(0.08 * SR):int(0.08 * SR) + len(gl)] += gl; return out
    if name == 'egg_crack':  # eggshell crack: dry brittle snap with tiny shell tinkles
        d = 0.35; t = T(d); snap = fft_filter(noise(d), 1800, 9000) * np.exp(-t * 60) * 1.2
        for k, f0 in enumerate([3200, 4100, 2700]):
            i = int((0.03 + k * 0.05) * SR); tt = np.arange(int(0.06 * SR)) / SR; c = np.sin(2 * np.pi * f0 * tt) * np.exp(-tt * 70) * 0.3; snap[i:i + len(c)] += c[:len(snap) - i]
        return snap
    if name == 'vortex':  # mini black hole: swirling low roar with a rising whistle (1 s, chainable; pitch = power)
        d = 1.0; t = T(d); x = noise(d)
        y = tv_filter(x, lambda tt: 180 + 120 * np.sin(2 * np.pi * 3 * tt), lambda tt: 900 + 500 * np.sin(2 * np.pi * 3 * tt))
        wh = np.sin(2 * np.pi * np.cumsum(700 + 200 * np.sin(2 * np.pi * 3 * t)) / SR) * 0.18
        return (y * 1.3 + wh) * np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.08)
    if name == 'domino':  # hard wooden tile clacking onto the next
        d = 0.09; t = T(d); return (np.sin(2 * np.pi * 1350 * t) * 0.6 + np.sin(2 * np.pi * 2900 * t) * 0.3 + fft_filter(noise(d), 1500, 7000) * 0.9) * env(len(t), 0.0002, curve=45)
    if name == 'knock':  # knuckles on a wall
        d = 0.18; t = T(d); ph, _ = sweep(320, 140, d)
        return np.sin(ph) * env(len(t), 0.0005, curve=18) + fft_filter(noise(d), 400, 3000) * env(len(t), 0.0003, curve=40) * 0.8
    if name == 'knob':  # ratchety volume knob click
        d = 0.12; t = T(d); return (fft_filter(noise(d), 2500, 9000) * 0.7 + np.sin(2 * np.pi * 900 * t) * 0.4) * env(len(t), 0.0003, curve=30)
    if name == 'cloth':  # sheet yanked off
        d = 0.6; t = T(d); return tv_filter(noise(d), lambda u: 500 + 3000 * u, lambda u: 3000 + 7000 * u) * np.sin(np.pi * t / d) ** 0.6 * 1.4
    if name == 'clap':  # dusting hands
        d = 0.1; t = T(d); return fft_filter(noise(d), 800, 6000) * env(len(t), 0.0005, curve=25)
    if name == 'scrape':  # heavy shelf pushed across the floor
        d = 0.9; t = T(d); f = 90 + 25 * np.sin(2 * np.pi * 7 * t)
        groan = np.sign(np.sin(np.cumsum(f) / SR * 2 * np.pi)) * 0.3 + fft_filter(noise(d), 150, 1800) * 0.8
        return fft_filter(groan, 70, 2500) * np.sin(np.pi * t / d) ** 0.5 * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * t))
    if name == 'book_flutter':  # pages flapping as books fly
        d = 0.6; t = T(d); return fft_filter(noise(d), 1200, 7000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * t))) * np.sin(np.pi * t / d) * 0.9
    if name == 'vent':  # metal vent grate clank
        d = 0.5; t = T(d); s = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((540, 9), (1310, 12), (2270, 16), (3480, 20)))
        return s * np.minimum(1, t / 0.001) * 0.4 + fft_filter(noise(d), 2000, 8000) * env(len(t), 0.0005, curve=30) * 0.4
    if name == 'yawn':  # big sleepy yawn: rising then falling vowel
        d = 1.2; t = T(d); f = 180 + 140 * np.sin(np.pi * t / d) ** 1.5 - 60 * t / d
        ph = np.cumsum(f) / SR * 2 * np.pi; v = sum(np.sin(k * ph) / k ** 0.9 for k in range(1, 9))
        return fft_filter(v + 0.25 * noise(d), 120, 2600) * np.sin(np.pi * t / d) ** 1.2 * 0.6
    if name == 'snore':  # one snore cycle: rumbling inhale, whistling exhale
        a = T(1.0); inh = fft_filter(noise(1.0), 60, 500) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 32 * a))) * np.sin(np.pi * a) ** 1.5 * 1.2
        b = T(0.9); ph, _ = sweep(900, 1500, 0.9); exh = (np.sin(ph) * 0.25 + fft_filter(noise(0.9), 800, 3000) * 0.3) * np.sin(np.pi * b / 0.9) ** 2
        return np.concatenate([inh, np.zeros(int(0.15 * SR)), exh])
    if name == 'snap':  # string snaps
        d = 0.25; t = T(d); return (fft_filter(noise(d), 3000, 12000) + np.sin(2 * np.pi * 2600 * t) * 0.4) * env(len(t), 0.0002, curve=35)
    if name == 'bonk':  # hollow mirror-ball bonk on a head
        d = 0.6; t = T(d); s = sum(np.sin(2 * np.pi * 420 * r * t) * np.exp(-t * (8 + 4 * i)) / (i + 1) for i, r in enumerate((1, 2.4, 3.9)))
        k = kick(0.3) * 0.6; s[:len(k)] += k; return s
    if name == 'beep':  # robot two-tone chirp
        out = np.zeros(int(0.34 * SR))
        for i, f in enumerate((1320, 1760)):
            t = T(0.12); b = np.sign(np.sin(2 * np.pi * f * t)) * 0.4 + np.sin(2 * np.pi * f * t) * 0.6
            b *= np.minimum(1, t / 0.004) * np.minimum(1, (0.12 - t) / 0.01); a = int(i * 0.17 * SR); out[a:a + len(b)] += b
        return out
    if name == 'vac_run':  # robot vacuum motor whir (1 s, chain them)
        d = 1.0; t = T(d); hum = sum(np.sin(2 * np.pi * f * t) / k for k, f in enumerate((180, 360, 540, 1080), 1))
        air = fft_filter(noise(d), 900, 5000)
        return (hum * 0.35 + air * 0.5) * (1 + 0.15 * np.sin(2 * np.pi * 9 * t)) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.03)
    if name == 'vac_turbo':  # rising jet whine
        d = 1.6; t = T(d); ph, f = sweep(300, 2400, d); whine = np.sin(ph) + 0.4 * np.sin(2 * ph)
        air = tv_filter(noise(d), lambda tt: 600 + 1250 * tt, lambda tt: 3000 + 3750 * tt)
        return (whine * 0.4 + air * 0.7) * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.08)
    if name == 'suck':  # gulp into the intake
        d = 0.32; t = T(d); ph, _ = sweep(900, 140, d); return (np.sin(ph) * 0.7 + fft_filter(noise(d), 300, 3000) * 0.4) * np.sin(np.pi * t / d)
    if name == 'burp':  # mechanical hiccup/burp out of the intake
        d = 0.5; t = T(d); ph, _ = sweep(120, 70, d); s = np.sign(np.sin(ph)) * 0.4 + np.sin(ph) * 0.6
        return s * (1 + 0.5 * np.sin(2 * np.pi * 34 * t)) * env(len(t), 0.01, curve=3)
    if name == 'glitch':  # stuttering robot chirps
        d = 0.9; t = T(d); out = np.zeros(len(t)); rs = np.random.RandomState(7)
        for i in range(12):
            a = int(i * 0.07 * SR); n = int(0.05 * SR); f = rs.choice([600, 900, 1400, 2200, 3100])
            tt = np.arange(n) / SR; out[a:a + n] += np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 * rs.uniform(0.4, 1)
        return out + fft_filter(noise(d), 3000, 9000) * 0.15
    if name == 'powerdown':
        d = 0.9; t = T(d); ph, _ = sweep(900, 60, d); return (np.sin(ph) + 0.3 * np.sign(np.sin(ph))) * (1 - t / d)
    # ---- garden-30-days set ----
    if name == 'door_slam':
        d = 0.6; t = T(d); ph, _ = sweep(90, 40, d); body = np.sin(ph) * env(len(t), 0.001, curve=7)
        return body + fft_filter(noise(d), 80, 2500) * env(len(t), 0.0005, curve=18) * 0.9 + 0.3 * np.pad(sfx('pop'), (0, len(t)))[:len(t)]
    if name == 'lock':
        out = np.zeros(int(0.35 * SR))
        for a, f in ((0.0, 3200), (0.12, 2400)): c = fft_filter(noise(0.03), f * 0.6, f * 1.6) * env(int(0.03 * SR), 0.0003, curve=12); i = int(a * SR); out[i:i + len(c)] += c
        return out
    if name == 'scratch':
        d = 0.32; t = T(d); return fft_filter(noise(d), 1500, 7000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * t / d)
    if name == 'wind':
        d = 2.6; return tv_filter(noise(d), lambda tt: 200 + 300 * np.sin(np.pi * tt / d), lambda tt: 600 + 900 * np.sin(np.pi * tt / d) ** 2) * np.sin(np.linspace(0, np.pi, int(d * SR))) * 1.4
    if name == 'drip':
        d = 0.22; ph, _ = sweep(700, 2200, 0.06); s = np.sin(ph) * env(len(ph), 0.001, curve=6); return np.pad(s, (0, int(d * SR) - len(s)))
    if name == 'hammer':
        d = 0.25; t = T(d); return (np.sin(2 * np.pi * 1800 * t) * 0.5 + np.sin(2 * np.pi * 2700 * t) * 0.3) * env(len(t), 0.0005, curve=14) + fft_filter(noise(d), 200, 3000) * env(len(t), 0.0003, curve=25)
    if name == 'drill':  # drill pod motor + grinding rock (1 s, chain them)
        d = 1.0; t = T(d); hum = sum(np.sin(2 * np.pi * f * t) / k for k, f in enumerate((95, 190, 285, 570), 1))
        grit = fft_filter(noise(d), 200, 2500) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 23 * t)))
        return (hum * 0.4 + grit * 0.6) * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.03)
    if name == 'dig':  # claws scraping dirt fast (0.5 s)
        d = 0.5; t = T(d); return fft_filter(noise(d), 300, 3000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 14 * t))) * np.sin(np.pi * t / d) ** 0.6
    if name == 'lava_blub':  # thick lava bubble pop
        d = 0.45; t = T(d); ph, _ = sweep(90, 260, d); return np.sin(ph) * np.exp(-t * 7) * 0.9 + fft_filter(noise(d), 100, 900) * np.exp(-t * 12) * 0.5
    if name == 'echo_grr':  # growl with cave echoes
        d = 1.6; t = T(d); base = fft_filter(noise(0.4), 80, 700) * np.sin(np.pi * T(0.4) / 0.4); out = np.zeros(len(t))
        for k, a in enumerate((1, 0.5, 0.28, 0.15)):
            i0 = int(k * 0.32 * SR); n = min(len(base), len(out) - i0); out[i0:i0 + n] += base[:n] * a
        return out
    if name == 'flaps':  # many bat wings
        d = 1.2; t = T(d); return fft_filter(noise(d), 600, 4000) * (0.3 + 0.7 * np.abs(np.sin(2 * np.pi * 11 * t)) ** 3) * np.sin(np.pi * t / d) ** 0.5
    if name == 'rails':  # mine cart on rails (1 s, chain them)
        d = 1.0; t = T(d); clack = np.zeros(len(t))
        for c in (0.0, 0.12, 0.5, 0.62):
            i0 = int(c * SR); n = min(int(0.05 * SR), len(t) - i0); clack[i0:i0 + n] += np.sin(2 * np.pi * 700 * T(0.05)[:n]) * np.exp(-T(0.05)[:n] * 60)
        return clack * 0.8 + fft_filter(noise(d), 1500, 6000) * 0.25
    if name == 'magnet':  # magnetic hum swelling
        d = 1.0; t = T(d); return (np.sin(2 * np.pi * 120 * t) * 0.5 + np.sin(2 * np.pi * 240 * t) * 0.3) * (0.5 + 0.5 * np.sin(2 * np.pi * 6 * t)) * np.sin(np.pi * t / d)
    if name == 'clang':  # metal sticks to metal
        d = 0.6; t = T(d); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * dc) for f, dc in ((520, 6), (1310, 9), (2210, 14))) * 0.5
    if name == 'xylo':  # bone xylophone note (pitch via the cue)
        d = 0.5; t = T(d); return (np.sin(2 * np.pi * 880 * t) + 0.3 * np.sin(2 * np.pi * 2640 * t)) * np.exp(-t * 10) * 0.8
    if name == 'geyser':  # huge eruption roar
        d = 2.5; t = T(d); return tv_filter(noise(d), lambda u: 60 + 600 * u / d, lambda u: 800 + 4000 * u / d) * np.minimum(1, t / 0.1) * np.minimum(1, (d - t) / 0.6) * 1.6
    if name == 'saw':
        d = 0.3; t = T(d); return fft_filter(noise(d), 800, 5000) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 40 * t))) * np.sin(np.pi * t / d) ** 0.7
    if name == 'spray':
        d = 1.4; t = T(d); return fft_filter(noise(d), 1500, 9000) * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.3) * (0.85 + 0.15 * np.sin(2 * np.pi * 13 * t))
    if name == 'blower':
        d = 2.2; t = T(d); ph, _ = sweep(180, 260, d); return (np.sign(np.sin(ph)) * 0.15 + fft_filter(noise(d), 400, 4000) * 0.8) * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.4)
    if name == 'chirp':
        out = np.zeros(int(0.45 * SR))
        for k in range(3): ph, _ = sweep(2600, 4200 if k % 2 == 0 else 3000, 0.07); c = np.sin(ph) * np.sin(np.linspace(0, np.pi, len(ph))); i = int(k * 0.11 * SR); out[i:i + len(c)] += c
        return out
    if name == 'tap':
        d = 0.08; t = T(d); return np.sin(2 * np.pi * 1300 * t) * env(len(t), 0.0003, curve=20) + fft_filter(noise(d), 1000, 5000) * env(len(t), 0.0002, curve=40) * 0.5
    if name == 'swish':   # ball through a net: a soft airy rush with a rising net rustle (Hoop Shot)
        d = 0.42; t = T(d)
        air = tv_filter(noise(d), lambda tt: 1500 + 3000 * tt / d, lambda tt: 4000 + 6000 * tt / d) * np.sin(np.pi * t / d) ** 1.2
        rust = fft_filter(noise(d), 3000, 9000) * (0.5 + 0.5 * np.sin(2 * np.pi * 38 * t)) * np.exp(-((t - 0.22) / 0.09) ** 2)
        return (air * 1.3 + rust * 0.8)
    if name == 'twang':
        d = 0.5; t = T(d); f = 180 * (1 + 0.3 * np.exp(-t * 20)); ph = np.cumsum(f) / SR * 2 * np.pi; return (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)) * env(len(t), 0.001, curve=6) * (1 + 0.3 * np.sin(2 * np.pi * 25 * t))
    if name == 'crackle':
        d = 2.0; out = np.zeros(int(d * SR)); rs = np.random.RandomState(3)
        for k in range(26): c = fft_filter(noise(0.01), 1500, 8000) * rs.uniform(0.2, 1); i = int(rs.uniform(0, d - 0.02) * SR); out[i:i + len(c)] += c
        return out + fft_filter(noise(d), 100, 600) * 0.15
    if name == 'gush':
        d = 2.4; t = T(d); return tv_filter(noise(d), lambda tt: 150 + 100 * tt, lambda tt: 1800 - 400 * tt) * np.minimum(1, t / 0.04) * np.exp(-t * 0.8) * 1.5
    if name == 'thunder':
        d = 3.0; t = T(d); rum = fft_filter(noise(d), 30, 220) * np.exp(-t * 1.1) * (1 + 0.6 * np.sin(2 * np.pi * 3 * t)); crack = fft_filter(noise(d), 500, 6000) * np.exp(-t * 14)
        return rum * 2.2 + crack * 0.8
    if name == 'rain':
        d = 2.8; t = T(d); return fft_filter(noise(d), 1200, 9000) * 0.6 * np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4)
    if name == 'rewind':
        d = 1.6; t = T(d); ph, _ = sweep(400, 2400, d); return (np.sign(np.sin(ph)) * 0.15 + np.sin(ph * 1.5) * 0.3) * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * t)) + fft_filter(noise(d), 2000, 8000) * 0.25
    if name == 'growl':  # hungry tummy rumble
        d = 1.1; t = T(d); f = 70 + 25 * np.sin(2 * np.pi * 2.2 * t); ph = np.cumsum(f) / SR * 2 * np.pi
        return (np.sin(ph) + 0.6 * np.sign(np.sin(ph)) * 0.4) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t)) * np.sin(np.pi * t / d) + fft_filter(noise(d), 60, 400) * 0.3 * np.sin(np.pi * t / d)
    if name == 'giggle_soft':
        out = np.zeros(int(0.8 * SR))
        for k in range(5): ph, _ = sweep(900 - k * 30, 760 - k * 30, 0.08); c = np.sin(ph) * np.sin(np.linspace(0, np.pi, len(ph))) * 0.6; i = int(k * 0.12 * SR); out[i:i + len(c)] += c
        return out
    raise KeyError(name)

# --------------------------------- music ---------------------------------------
PROG_CHASE = [('C', ['C4', 'E4', 'G4'], 'C2'), ('A', ['A3', 'C4', 'E4'], 'A1'), ('F', ['F3', 'A3', 'C4'], 'F1'), ('G', ['G3', 'B3', 'D4'], 'G1')]
MEL_CHASE = ['E5', 'G5', 'A5', 'G5', 'E5', 'C5', 'D5', 'E5', 'C5', 'E5', 'A5', 'G5', 'E5', 'D5', 'C5', 'D5',
             'A4', 'C5', 'F5', 'E5', 'C5', 'A4', 'C5', 'D5', 'B4', 'D5', 'G5', 'F5', 'D5', 'B4', 'C5', 'D5']
PROG_HAPPY = [(['C4', 'E4', 'G4'], 'C2'), (['G3', 'B3', 'D4'], 'G1'), (['A3', 'C4', 'E4'], 'A1'), (['F3', 'A3', 'C4'], 'F1')]
MEL_HAPPY = ['G5', 'E5', 'C5', 'E5', 'D5', 'B4', 'G4', 'B4', 'C5', 'E5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5']

def place(buf, x, t, g=1.0):
    i = int(t * SR)
    if i >= len(buf): return
    n = min(len(x), len(buf) - i); buf[i:i + n] += x[:n] * g

def jingle(d=0.12):  # one sleigh-bell shake: clustered metallic partials + bright noise
    t = T(d); x = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate((4200, 5350, 6100, 7300, 8900)))
    return (x * 0.15 + fft_filter(noise(d), 6000, 14000)) * env(len(t), 0.001, curve=9)

# ---- phase-locked tracks: one long take per family, sliced per section so cuts never restart the beat
MEL_LULL = ['G5', 'E5', 'G5', 'C6', 'B5', 'A5', 'G5', 'E5', 'C5', 'D5', 'E5', 'D5',
            'E5', 'F5', 'A5', 'G5', 'E5', 'C5', 'D5', 'B4', 'G4', 'C5', 'C5', 'C5']
PROG_LULL = [['C4', 'E4', 'G4'], ['A3', 'C4', 'E4'], ['F3', 'A3', 'C4'], ['G3', 'B3', 'D4']]
def party_track(d):
    out = np.zeros(int((d + 2) * SR)); b = 0.5
    roots = ['A1', 'A1', 'F1', 'G1']; riff = ['A4', 'C5', 'E5', 'A5', 'G5', 'E5', 'C5', 'E5']
    for i in range(int(d / b) + 1):
        t = i * b; bar = (i // 4) % 4
        place(out, kick(0.32) * 0.9, t)
        place(out, bass(hz(roots[bar]), b * 0.45) * 0.7, t + b / 2)
        place(out, hat() * 0.3, t + b / 2)
        if i % 2 == 1: place(out, snare(0.15) * 0.45, t)
        for h in range(2):
            n = riff[(i * 2 + h) % 8]
            place(out, sqlead(hz(n) * (2 ** (-2 / 12) if bar == 2 else 1), b / 2 * 0.6, vib=0) * 0.12, t + h * b / 2)
    return out
def lullaby_track(d):
    out = np.zeros(int((d + 3) * SR)); beat = 60 / 84
    for i in range(int(d / beat) + 1):
        t = i * beat; bar = (i // 3) % 4
        place(out, bell(hz(MEL_LULL[i % len(MEL_LULL)]), 1.4) * 0.42, t)
        if i % 3 == 0:
            place(out, pad([hz(n) for n in PROG_LULL[bar]], beat * 3 + 0.4) * 0.2, t)
            place(out, bell(hz(PROG_LULL[bar][0]) / 2, 2.0) * 0.25, t)
        else: place(out, bell(hz(PROG_LULL[bar][(i % 3)]) * 2, 0.8) * 0.12, t + beat * 0.5)
    return out
_TRACKS = {}
def phased(style, t0, d, anchor):
    fam = 'party' if style.startswith('party') else 'lullaby'
    if fam not in _TRACKS: _TRACKS[fam] = (party_track if fam == 'party' else lullaby_track)(48)
    x = _TRACKS[fam]; i0 = int((t0 - anchor) * SR); seg_ = x[i0:i0 + int(d * SR)].copy()
    if fam == 'party': seg_ = np.tanh(seg_ / (np.max(np.abs(x)) + 1e-9) * 3.0)  # pumped, club-loud
    if style.endswith('_muf'): seg_ = fft_filter(seg_, 0, 380) * 1.1          # heard through the wall
    if style.endswith('_big'):                                                 # cranked: louder with a room echo
        e = np.zeros_like(seg_); k = int(0.18 * SR); e[k:] = seg_[:-k] * 0.45; seg_ = np.tanh((seg_ + e) * 1.6) * 0.9
    seg_ *= {'party': 1.8, 'party_muf': 0.85, 'lullaby': 0.75, 'lullaby_big': 0.95, 'lullaby_muf': 0.7}.get(style, 1)
    n = int(0.02 * SR); seg_[:n] *= np.linspace(0, 1, n); seg_[-n:] *= np.linspace(1, 0, n)
    return seg_

def music_section(style, d):
    if style.startswith('w_'):  # winter flavour: the base style plus sleigh bells on the off-beats
        base = style[2:]; out = music_section(base, d)
        b = 60 / {'chase': 152, 'frantic': 172, 'happy': 108, 'sneaky': 112}.get(base, 120)
        for i in range(int(d / (b / 2)) + 1): place(out, jingle() * (0.32 if i % 2 else 0.18), i * b / 2)
        L = int(d * SR); out[L:] = 0
        return out
    out = np.zeros(int((d + 2) * SR))
    if style == 'sweet':
        for i, n in enumerate(['C6', 'E6', 'G6', 'C7', 'G6', 'E6']):
            place(out, bell(hz(n), 0.8) * 0.35, i * 0.18)
    elif style == 'sneaky':
        bpm = 112; b = 60 / bpm; walk = ['A2', 'C3', 'E3', 'D#3', 'D3', 'C3', 'B2', 'G#2']
        for i in range(int(d / (b / 2)) + 1):
            t = i * b / 2
            if i % 2 == 0: place(out, pluck(hz(walk[(i // 2) % 8]), 0.3, 0.7) * 0.9, t)
            place(out, shaker() * 0.25, t + 0.02)
            if i % 8 == 6: place(out, sqlead(hz(['E4', 'F4', 'E4', 'D#4'][(i // 8) % 4]), b * 0.4) * 0.18, t)
    elif style == 'tension':
        t = T(d); s = np.zeros_like(t)
        for f in (hz('A2'), hz('D#3')):
            s += sum(np.sin(2 * np.pi * f * (1 + 0.15 * t / d) * k * t) / k for k in range(1, 7))
        s *= (0.6 + 0.4 * np.sin(2 * np.pi * 14 * t)) * np.minimum(1, t / 0.05) * 0.22
        out[:len(s)] += s
    elif style in ('chase', 'frantic'):
        bpm = 152 if style == 'chase' else 172; b = 60 / bpm; tr = 1.0 if style == 'chase' else 2 ** (2 / 12)
        nb = int(d / b) + 2
        for i in range(nb):
            t = i * b; ch, notes, root = PROG_CHASE[(i // 4) % 4]
            place(out, bass(hz(root) * tr * (1 if i % 2 == 0 else 1.5), b * 0.9) * 0.55, t)
            if i % 2 == 1:
                for n in notes: place(out, pluck(hz(n) * tr, b * 0.8, 1.5) * 0.12, t)
                place(out, snare() * 0.35, t)
            else: place(out, kick() * 0.6, t)
            place(out, hat() * 0.22, t); place(out, hat() * 0.14, t + b / 2)
            for h in range(2):
                n = MEL_CHASE[(i * 2 + h) % len(MEL_CHASE)]
                if (i * 2 + h) % 8 != 7: place(out, sqlead(hz(n) * tr, b / 2 * 0.85) * 0.16, t + h * b / 2)
    elif style == 'hang':
        place(out, pad([hz('G4'), hz('C5'), hz('D5')], d) * 0.18, 0)
        for i in range(int(d / 0.15)): place(out, bell(hz(['C6', 'D6', 'G6', 'C7'][i % 4]), 0.4) * 0.12, i * 0.15)
    elif style == 'lounge':
        b = 60 / 96
        for i in range(int(d / b) + 1):
            ch = [['F4', 'A4', 'C5', 'E5'], ['E4', 'G4', 'B4', 'D5']][(i // 4) % 2]
            for j, n in enumerate(ch): place(out, pluck(hz(n), 0.8, 1.2) * 0.1, i * b + j * 0.02 + (0.5 * b if i % 2 else 0))
            place(out, bass(hz(['F2', 'E2'][(i // 4) % 2]), b * 0.8) * 0.4, i * b)
            place(out, shaker() * 0.18, i * b + b / 2)
    elif style == 'slowmo':
        place(out, pad([hz('D3'), hz('A3'), hz('F4')], d) * 0.25, 0)
        for i in range(int(d / 0.75) + 1): place(out, kick(0.35) * 0.5, i * 0.75); place(out, kick(0.3) * 0.3, i * 0.75 + 0.22)
    elif style == 'night':
        place(out, pad([hz('A3'), hz('C4'), hz('E4')], d) * 0.12, 0)
        for i in range(int(d / 0.9) + 1): place(out, bell(hz(['E6', 'C6', 'A5', 'B5', 'G5', 'A5'][i % 6]), 1.2) * 0.12, i * 0.9)
    elif style == 'sad':
        place(out, pad([hz('D3'), hz('F3'), hz('A3')], d) * 0.16, 0)
        for i in range(int(d / 0.8) + 1): place(out, pluck(hz(['A4', 'F4', 'E4', 'D4'][i % 4]), 0.9, 0.6) * 0.22, i * 0.8)
    elif style == 'build':
        bpm = 124; b = 60 / bpm
        for i in range(int(d / b) + 1):
            t = i * b; notes, root = PROG_HAPPY[(i // 4) % 4]
            place(out, bass(hz(root), b * 0.5) * 0.45, t); place(out, kick() * 0.45, t) if i % 2 == 0 else place(out, snare() * 0.25, t)
            for h in range(2): place(out, pluck(hz(notes[(i + h) % 3]) * 2, b * 0.4, 1.6) * 0.12, t + h * b / 2)
            place(out, hat() * 0.18, t + b / 2)
    elif style == 'storm':
        t = T(d); s = fft_filter(noise(d), 40, 300) * 0.5
        for f in (hz('D2'), hz('A2'), hz('F3')): s += np.sin(2 * np.pi * f * t) * 0.18 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * t))
        s *= np.minimum(1, t / 0.4); out[:len(s)] += s * 0.6
        for i in range(int(d / 1.6) + 1): place(out, kick(0.4) * 0.35, i * 1.6)
    elif style == 'happy':
        bpm = 108; b = 60 / bpm
        for i in range(int(d / b) + 1):
            t = i * b; notes, root = PROG_HAPPY[(i // 4) % 4]
            place(out, bass(hz(root), b * 0.9) * 0.45, t)
            for j, n in enumerate(notes): place(out, pluck(hz(n), b * 1.2, 1.3) * 0.14, t + j * 0.025 + (b / 2 if i % 2 else 0))
            place(out, bell(hz(MEL_HAPPY[i % len(MEL_HAPPY)]), 0.7) * 0.22, t)
            place(out, shaker() * 0.15, t + b / 2)
            if i % 2 == 0: place(out, kick() * 0.35, t)
    fade = np.ones(len(out)); n_in = int(0.05 * SR); n_out = int(0.12 * SR); L = int(d * SR)
    fade[:n_in] = np.linspace(0, 1, n_in); fade[L - n_out:L] *= np.linspace(1, 0, n_out); fade[L:] = 0
    return out * fade

def pitch(x, p):
    if abs(p - 1) < 1e-3: return x
    idx = np.arange(0, len(x) - 1, p); return np.interp(idx, np.arange(len(x)), x)

# --------------------------------- voices --------------------------------------
# Nonverbal cartoon voices from syllables sent by actions.js Track.vo():
#   v = {who, syl: [[dt, d, vowel, f0a, f0b, amp?, fx?], ...]}   (pitch multipliers of the speaker's f0)
# Additive synthesis: harmonics of a gliding f0 weighted by gaussian formants.
VOX = {'a': [(800, 1, 110), (1250, 0.6, 130), (2600, 0.22, 180)], 'o': [(500, 1, 90), (880, 0.55, 100), (2500, 0.12, 170)],
       'u': [(330, 1, 80), (760, 0.3, 100), (2300, 0.08, 170)], 'e': [(480, 1, 90), (1900, 0.55, 140), (2600, 0.28, 180)],
       'i': [(300, 1, 80), (2300, 0.5, 150), (3100, 0.32, 200)], 'm': [(260, 1, 70), (1000, 0.06, 200), (2500, 0.02, 200)],
       'h': [(700, 1, 220), (1500, 0.7, 280), (2600, 0.4, 320)]}
# Speaker presets. tilt = harmonic roll-off exponent, form = how much the vowel formants shape the tone
# (1 = speech-like, 0 = pure whistle), vib = vibrato depth/rate, scoop = pitch rise into each syllable.
VOICE_STYLES = {
    # A: speech-like formant voice (episode 6, first render)
    'formant': {'pip': dict(f0=330, fs=1.3, tilt=0.0, form=1.0, vib=0.012, vibf=5.5, scoop=0.0, growl=0.0, breath=0.05),
                'grim': dict(f0=118, fs=0.86, tilt=0.0, form=1.0, vib=0.012, vibf=5.5, scoop=0.0, growl=0.3, breath=0.08)},
    # B: sped-up speech ("chipmunk"): high pitch, formants raised
    'chip': {'pip': dict(f0=1150, fs=1.9, tilt=0.6, form=1.0, vib=0.03, vibf=6.5, scoop=0.08, growl=0.0, breath=0.03),
             'grim': dict(f0=520, fs=1.5, tilt=0.6, form=1.0, vib=0.03, vibf=6.0, scoop=0.08, growl=0.15, breath=0.04)},
    # C: squeaky creature voice: high, near-pure tone with a few harmonics, wide vibrato and scoops
    'squeak': {'pip': dict(f0=1200, fs=1.9, tilt=1.7, form=0.35, vib=0.045, vibf=7.0, scoop=0.12, growl=0.0, breath=0.02),
               'grim': dict(f0=560, fs=1.5, tilt=1.4, form=0.35, vib=0.04, vibf=6.0, scoop=0.1, growl=0.12, breath=0.03)},
    # D: C tuned against the reference measurements (pitch range ×1.7, brighter Pip, lower Grim)
    'squeak2': {'pip': dict(f0=1250, fs=1.9, tilt=0.95, form=0.3, vib=0.045, vibf=7.0, scoop=0.12, growl=0.0, breath=0.02, range=1.7),
                'grim': dict(f0=420, fs=1.4, tilt=1.15, form=0.35, vib=0.04, vibf=6.0, scoop=0.1, growl=0.12, breath=0.03, range=1.6),
                # Super Squad heroes (episode 30+) and giant Grim
                'volt': dict(f0=1000, fs=1.8, tilt=0.9, form=0.3, vib=0.06, vibf=9.0, scoop=0.12, growl=0.0, breath=0.02, range=1.7),
                'mochi': dict(f0=620, fs=1.35, tilt=1.2, form=0.4, vib=0.05, vibf=5.0, scoop=0.14, growl=0.0, breath=0.04, range=1.5),
                'bloop': dict(f0=1450, fs=2.0, tilt=0.9, form=0.3, vib=0.05, vibf=6.0, scoop=0.2, growl=0.0, breath=0.03, range=1.8),
                'giant': dict(f0=170, fs=0.95, tilt=0.9, form=0.45, vib=0.04, vibf=5.0, scoop=0.1, growl=0.3, breath=0.05, range=1.4)},
}
VOICE_STYLE = 'squeak2'
def voice(v, style=None):
    w = VOICE_STYLES[style or v.get('style') or VOICE_STYLE].get(v.get('who'), None) or VOICE_STYLES['formant']['pip']; syls = v['syl']
    out = np.zeros(int((max(s[0] + s[1] for s in syls) + 0.2) * SR))
    for s in syls:
        dt, d, vow, fa, fb = s[:5]; amp = s[5] if len(s) > 5 else 1; fx = s[6] if len(s) > 6 else ''
        n = int(d * SR); tt = np.arange(n) / SR; k = tt / d
        rg = w.get('range', 1); fa, fb = 1 + (fa - 1) * rg, 1 + (fb - 1) * rg
        f0 = w['f0'] * (fa + (fb - fa) * k) * (1 + w['vib'] * np.sin(2 * np.pi * w['vibf'] * tt) * np.minimum(1, tt / 0.08))
        if w['scoop']: f0 = f0 * (1 - w['scoop'] * np.exp(-tt / 0.035))
        if fx == 'shake': f0 = f0 * (1 + 0.05 * np.sin(2 * np.pi * 13 * tt))
        if fx == 'wave': f0 = f0 * (1 + 0.09 * np.sin(2 * np.pi * 6.5 * tt))
        ph = 2 * np.pi * np.cumsum(f0) / SR; sig = np.zeros(n)
        forms = [(F * w['fs'], g, bw * w['fs']) for F, g, bw in VOX.get(vow, VOX['a'])]
        for h in range(1, int(9000 / f0.min()) + 1):
            fh = h * f0; fm = sum(g * np.exp(-((fh - F) / bw) ** 2 * 0.5) for F, g, bw in forms)
            a = (w['form'] * fm + (1 - w['form'])) / (1 + h * 0.04) / h ** w['tilt']
            if vow == 'm': a = a + 0.25 / h ** 1.5
            sig += a * np.sin(h * ph)
        br = fft_filter(RNG.uniform(-1, 1, n), 1500, 7000) * w['breath'] * 3
        if vow == 'h': sig = sig * 0.12 + fft_filter(RNG.uniform(-1, 1, n), 600, 4000) * 2.0
        if vow == 'm' and w['form'] < 1: sig = fft_filter(sig, 0, w['f0'] * 2.2)          # hum: closed mouth, darker
        if w['growl']: sig = sig * (1 + w['growl'] * np.sin(2 * np.pi * 31 * tt)) + np.tanh(sig * 3) * w['growl'] * 0.3
        e = np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
        a0 = int(dt * SR); seg_ = (sig / (np.max(np.abs(sig)) + 1e-9) + br) * e * amp
        out[a0:a0 + n] += seg_[:len(out) - a0]
    return out

def main(cues_path, out_path):
    d = json.load(open(cues_path)); dur = d['duration']
    N = int((dur + 0.5) * SR); L = np.zeros(N); R = np.zeros(N); M = np.zeros(N)
    cache = {}
    for c in d['cues']:
        if c['n'] == 'voice': x = norm(voice(c['v']), 0.9) * c['g']
        else:
            if c['n'] not in cache: cache[c['n']] = norm(np.asarray(sfx(c['n']), dtype=float), 0.9)
            x = pitch(cache[c['n']], c['p']) * c['g']
        pan = 0.5 + 0.18 * np.sin(c['t'] * 7.3)
        place(L, x * np.sqrt(1 - pan) * 1.2, c['t']); place(R, x * np.sqrt(pan) * 1.2, c['t'])
    anchors = {}
    for m in d['music']:
        fam = 'party' if m['style'].startswith('party') else 'lullaby' if m['style'].startswith('lullaby') else None
        if fam and fam not in anchors: anchors[fam] = m['t0']
    for m in d['music']:
        if m['style'] == 'none': continue
        fam = 'party' if m['style'].startswith('party') else 'lullaby' if m['style'].startswith('lullaby') else None
        x = phased(m['style'], m['t0'], m['t1'] - m['t0'], anchors[fam]) if fam else music_section(m['style'], m['t1'] - m['t0'])
        place(M, x, m['t0'])
    M = M / (np.max(np.abs(M)) + 1e-9) * 0.42
    # side-chain style ducking of music under loud SFX
    sfx_env = np.abs(L) + np.abs(R); win = int(0.08 * SR)
    sm = np.convolve(sfx_env, np.ones(win) / win, mode='same')
    duck = 1 - 0.55 * np.clip(sm / 0.5, 0, 1)
    L += M * duck; R += M * duck
    st = np.stack([L, R], 1)
    st = np.tanh(st * 1.1) * 0.92  # soft limiter
    end = int((dur - 0.05) * SR); st[end:] *= np.linspace(1, 0, len(st) - end)[:, None]
    pcm = (np.clip(st, -1, 1) * 32767).astype(np.int16)
    with wave.open(out_path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print('wrote', out_path, f'{len(pcm) / SR:.2f}s', 'cues', len(d['cues']))

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
