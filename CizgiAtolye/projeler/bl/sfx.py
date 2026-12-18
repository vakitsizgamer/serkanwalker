#!/usr/bin/env python3
"""Çizgi film ses efekti + müzik sentez kütüphanesi (numpy, telifsiz, internet gerektirmez).
Kullanım:
    from sfx import *
    M = Mix(30.0)                       # 30 sn
    M.fx(boing(), 7.05); M.fx(pop(), 9.25)
    M.music(0, 30, 'happy', bpm=120)
    M.voice('voice.wav')                # varsa; müzik otomatik alçalır (ducking)
    M.save('mix.wav')                   # ~-14 LUFS'e yakın normalize
"""
import numpy as np, wave
SR = 44100
_rng = np.random.default_rng(7)
def _t(d): return np.arange(int(SR * d)) / SR
def _env(n, a=.005, r=.08):
    e = np.ones(n); ai = max(1, int(SR * a)); ri = max(1, min(n, int(SR * r)))
    e[:ai] = np.linspace(0, 1, ai); e[-ri:] *= np.linspace(1, 0, ri); return e
def _sweep(f0, f1, d, curve='exp'):
    k = np.linspace(0, 1, int(SR * d))
    f = f0 * (f1 / f0) ** k if curve == 'exp' else f0 + (f1 - f0) * k
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def noise(d, lo=20, hi=20000):
    x = _rng.uniform(-1, 1, int(SR * d)); X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X[(f < lo) | (f > hi)] = 0; x = np.fft.irfft(X, len(x)); return x / (np.abs(x).max() + 1e-9)
# ---------- çizgi film efektleri ----------
def boing(v=.5, f0=180, f1=520, d=.5):          # trambolin / yay
    k = np.linspace(0, 1, int(SR * d)); f = f0 + (f1 - f0) * np.sin(k * np.pi * .8) * (1 + .15 * np.sin(k * 60))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-k * 4) * v
def pop(v=.5):                                   # yakalama, belirme
    t = _t(.09); return np.sin(2 * np.pi * (900 - 6000 * t) * t) * np.exp(-t * 60) * v
def bonk(v=.6):                                  # kafaya çarpma
    t = _t(.35); return (np.sin(2 * np.pi * 220 * t) + .6 * np.sin(2 * np.pi * 557 * t) + .3 * np.sin(2 * np.pi * 1011 * t)) / 1.9 * np.exp(-t * 14) * v
def slide_up(v=.35, d=.7):  return _sweep(400, 1600, d) * _env(int(SR * d), .02, .1) * v   # kayan düdük yukarı
def slide_down(v=.35, d=.9): return _sweep(1500, 300, d) * _env(int(SR * d), .02, .1) * v   # düşüş
def whoosh(v=.4, d=.5):                          # hızlı geçiş, fırlatma
    n = noise(d, 300, 5000); k = np.linspace(0, 1, len(n)); return n * np.sin(np.pi * k) ** 2 * v
def zip_(v=.3, d=.25): return _sweep(300, 2400, d) * _env(int(SR * d), .002, .05) * v          # anında kaçış
def squeak(v=.3):                                # oyuncak gıcırtısı
    t = _t(.18); f = 1400 + 600 * np.sin(t * 40); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .18) * v
def thud(v=.5, d=.25):                           # yere iniş
    k = _t(d); return noise(d, 40, 450) * np.exp(-k * 18) * v
def step_patter(v=.2, n=8, gap=.11):             # koşma ayak sesleri
    out = np.zeros(int(SR * (n * gap + .1)))
    for i in range(n):
        s = thud(v * (.8 + .4 * (i % 2)), .08); j = int(i * gap * SR); out[j:j + len(s)] += s
    return out
def splash(v=.4, d=.8):
    k = _t(d); return noise(d, 400, 9000) * np.exp(-k * 5) * (1 + np.sin(k * 90) * .3) * v
def sparkle(v=.25):                              # taç, sihir, ödül
    out = np.zeros(int(SR * .9))
    for i, f in enumerate([1568, 2093, 2637, 3136]):
        t = _t(.5); s = np.sin(2 * np.pi * f * t) * np.exp(-t * 9) * v; j = int(i * .08 * SR); out[j:j + len(s)] += s
    return out
def tada(v=.3):                                  # final
    out = np.zeros(int(SR * 1.4))
    for i, f in enumerate([523, 659, 784, 1047]):
        t = _t(1.0 if i == 3 else .25); s = sum(np.sin(2 * np.pi * f * h * t) / h for h in (1, 2, 3)) * np.exp(-t * (2 if i == 3 else 8)) * v; j = int(i * .12 * SR); out[j:j + len(s)] += s
    return out
def bark(v=.3, base=820):
    m = int(SR * .17); k = np.linspace(0, 1, m); f = np.where(k < .22, base * (1 + .55 * k / .22), base * 1.55 - base * .6 * np.clip((k - .22) / .78, 0, 1) ** .7)
    ph = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(h * ph) / h ** .8 for h in range(1, 8)); return x / np.abs(x).max() * np.minimum(1, k * 40) * np.clip((1 - k) / .3, 0, 1) * v
def meow(v=.25, d=.55):
    m = int(SR * d); k = np.linspace(0, 1, m); f = 600 + 500 * np.sin(k * np.pi) ** .8 - 200 * k; ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(h * ph) / h for h in range(1, 6)); return x / np.abs(x).max() * np.sin(np.pi * k) ** .7 * v
def purr(v=.2, d=1.5):
    k = _t(d); return noise(d, 30, 200) * (.5 + .5 * np.sin(2 * np.pi * 24 * k)) * _env(len(k), .2, .3) * v
def gasp(v=.3):  return _sweep(500, 900, .25, 'lin') * noise(.25, 1000, 6000) * .3 * _env(int(SR * .25), .01, .1) * v + noise(.25, 2000, 7000) * _env(int(SR * .25), .01, .1) * v * .3
def tick(v=.3):  t = _t(.04); return np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 120) * v
# ---------- müzik ----------
F = lambda m: 440 * 2 ** ((m - 69) / 12)
def _pluck(f, d, v):
    t = _t(d); return sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * dc) for h, (a, dc) in enumerate([(1, 6), (.5, 9), (.25, 13)], 1)) * np.minimum(1, t / .003) * v
def _bell(f, d, v):
    t = _t(d); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * dc) for r, a, dc in [(1, 1, 4), (2.76, .4, 7)]) * v
MOODS = {
 'happy':   ([[60,64,67],[65,69,72],[67,71,74],[65,69,72]], [72,76,79,76,74,72,74,76]),
 'sky':     ([[62,66,69],[67,71,74],[64,67,71],[69,73,76]], [74,78,81,78,76,74,76,None]),
 'sneaky':  ([[57,60,64],[53,57,60],[55,59,62],[52,56,59]], [69,None,72,None,71,None,69,None]),
 'suspense':([[57,60,64],[53,57,60]], [76,None,74,None,72,None,None,None]),
 'party':   ([[60,64,67],[57,60,64],[65,69,72],[67,71,74]], [79,79,76,79,84,83,79,76]),
}
class Mix:
    def __init__(self, D):
        self.D = D; self.n = int(SR * D); self.mus = np.zeros(self.n); self.fxb = np.zeros(self.n); self.v = np.zeros(self.n)
    def _add(self, b, s, t):
        i = int(t * SR)
        if i < 0: s = s[-i:]; i = 0
        m = min(len(s), self.n - i)
        if m > 0: b[i:i + m] += s[:m]
    def fx(self, s, t): self._add(self.fxb, s, t)
    def music(self, t0, t1, mood='happy', bpm=120, vol=.85, drums=True):
        prog, mel = MOODS[mood]; beat = 60 / bpm; b = 0
        while t0 + b * 4 * beat < t1:
            s0 = t0 + b * 4 * beat; ch = prog[b % len(prog)]
            for k in range(4):
                tk = s0 + k * beat
                if tk >= t1: break
                self._add(self.mus, _pluck(F(ch[0] - 12), beat * .9, .11 * vol), tk); self._add(self.mus, _pluck(F(ch[1 + k % 2]), .25, .035 * vol), tk + beat / 2)
                if drums:
                    kt = _t(.2); self._add(self.mus, np.sin(2 * np.pi * np.cumsum(120 * np.exp(-kt * 20) + 45) / SR) * np.exp(-kt * 12) * .16 * vol, tk)
                    self._add(self.mus, noise(.05, 6000, 12000) * np.exp(-_t(.05) * 80) * .035 * vol, tk + beat / 2)
            if b % 2 == 0:
                for k, m in enumerate(mel):
                    if m and s0 + k * beat / 2 < t1: self._add(self.mus, _bell(F(m), .35, .02 * vol), s0 + k * beat / 2)
            b += 1
    def silence(self, t0, t1):                  # iklim öncesi duraklama: müziği kes
        a, b = int(t0 * SR), int(t1 * SR); self.mus[a:b] *= np.linspace(1, 0, b - a) ** 8
    def voice(self, path, gain=1.05):
        w = wave.open(path); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
        if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
        if w.getframerate() != SR: x = np.interp(np.arange(0, len(x), w.getframerate() / SR), np.arange(len(x)), x)
        self.v[:min(self.n, len(x))] += x[:self.n] * gain
    def save(self, path, lufs=-14.0):
        fade = np.minimum(1, np.arange(self.n) / SR / .3) * np.clip((self.D - np.arange(self.n) / SR) / 1.2, 0, 1)
        env = np.convolve(np.abs(self.v), np.ones(int(SR * .25)) / int(SR * .25), 'same'); duck = 1 - np.clip(env * 9, 0, .6)
        out = self.v + self.mus * fade * duck * .8 + self.fxb * .9
        rms = np.sqrt(np.mean(out ** 2)) + 1e-9; out *= 10 ** ((lufs + 3) / 20) / rms   # yaklaşık LUFS
        out = np.tanh(out * 1.1) / np.tanh(1.1); out /= max(1, np.abs(out).max() / .97)
        wo = wave.open(path, 'w'); wo.setnchannels(1); wo.setsampwidth(2); wo.setframerate(SR); wo.writeframes((out * 32767).astype(np.int16).tobytes()); wo.close()
if __name__ == '__main__':
    M = Mix(8); M.music(0, 8, 'happy')
    for i, f in enumerate([boing(), pop(), bonk(), slide_up(), slide_down(), whoosh(), zip_(), squeak(), splash(), sparkle(), tada(), bark(), meow(), gasp()]): M.fx(f, .3 + i * .5)
    M.save('sfx_demo.wav'); print('sfx_demo.wav')
