---
name: "cartoon-score-sfx"
description: "Make cartoon music with real instruments (free GeneralUser GS soundfont) synced to animation events, plus CC0/synth SFX, ducking and mastering to -14 LUFS. Use for any animation soundtrack."
---

# Cartoon score + SFX (real instruments, $0, offline)

Replaces pure sine-synth music. Instruments come from the free GeneralUser GS SoundFont (GitHub), rendered with tinysoundfont, mastered with Spotify's pedalboard. Verified working in this workspace.

## Setup (once per session, ~1 min)
```bash
pip install --break-system-packages -q pedalboard
pip install --break-system-packages -q --no-deps tinysoundfont   # --no-deps: pyaudio can't build here, not needed
git clone -q --depth 1 https://github.com/mrbumpy409/GeneralUser-GS /tmp/gugs   # /tmp/gugs/GeneralUser-GS.sf2
SFX=$(find / -path /proc -prune -o -type d -path '*editing-videos/library/sfx' -print 2>/dev/null | head -1)   # 113 CC0 wavs
```

## Engine (tested)
```python
import numpy as np, tinysoundfont as tsf
from pedalboard import Pedalboard, Reverb, Compressor, Limiter, HighpassFilter
SR = 44100
def render_score(events, dur, programs, sf2='/tmp/gugs/GeneralUser-GS.sf2', bends=()):
    """events: (t, ch, note, vel, len_s); programs {ch:(bank,preset)}; bends: (t, ch, value 0..16383, 8192=center)"""
    s = tsf.Synth(samplerate=SR); sid = s.sfload(sf2)
    for ch, (bank, pre) in programs.items(): s.program_select(ch, sid, bank, pre)
    ev = [(t, 1, ch, n, v) for t, ch, n, v, L in events] + [(t + L, 0, ch, n, 0) for t, ch, n, v, L in events] + [(t, 2, ch, b, 0) for t, ch, b in bends]
    ev.sort(key=lambda e: (e[0], e[1])); out, cur = [], 0.0
    for t, kind, ch, n, v in ev:
        k = int((t - cur) * SR)
        if k > 0: out.append(np.frombuffer(s.generate(k), dtype=np.float32).reshape(-1, 2)); cur += k / SR
        if kind == 1: s.noteon(ch, n, v)
        elif kind == 0: s.noteoff(ch, n)
        else: s.pitchbend(ch, n)
    k = int((dur - cur) * SR)
    if k > 0: out.append(np.frombuffer(s.generate(k), dtype=np.float32).reshape(-1, 2))
    return np.concatenate(out)[:int(dur * SR)]
master = Pedalboard([HighpassFilter(30), Compressor(threshold_db=-16, ratio=3, attack_ms=5, release_ms=120), Reverb(room_size=0.25, wet_level=0.08), Limiter(threshold_db=-1.5)])
# y = master(x.T.astype(np.float32), SR).T   then final ffmpeg loudnorm=I=-14:TP=-1.5
```
`generate(n)` returns interleaved stereo float32. Raw output is quiet: gain ×2–3 before the master chain. Set pitchbend range for slides with `s.pitchbend_range(ch, 12)`.

## General MIDI cheat sheet (bank 0 preset numbers)
Melodic: 0 piano, 8 celesta, 9 glockenspiel, 11 vibraphone, 12 marimba, 13 xylophone, 24 nylon guitar, 32 acoustic bass, 40 violin, 45 pizzicato strings, 47 timpani, 48 strings, 56 trumpet, 57 trombone, 58 tuba, 60 french horn, 61 brass section, 70 bassoon, 71 clarinet, 72 piccolo, 73 flute, 78 whistle, 88/89 pads, 114 steel drums, 115 woodblock, 116 taiko.
Drums: channel 9, bank 128 preset 0 — 36 kick, 38 snare, 39 clap, 42 closed hat, 46 open hat, 49 crash, 51 ride, 56 cowbell, 75 claves, 76/77 woodblocks, 81 triangle.

## Scoring rules (cartoon "Mickey-mousing")
- ONE timeline.json drives animation, music and SFX → perfect sync. Snap big hits to the beat when you design the timeline (choose bpm so key events land on 8th notes).
- Palette by mood: sneaky = staccato pizzicato in minor + bassoon, tiptoe on woodblock; chase/escalation = 150–170 bpm xylophone + snare 16ths + tuba bass; wonder/space = vibraphone/celesta + warm pad 89 + soft timpani; triumph = brass section 61 fanfare + crash; sad = trombone 57 four falling notes, last one with pitch-bend wobble (wah-wah); comedy fall = descending xylophone glissando; rise = ascending harp/glock run.
- Raise key (+2 semitones) at each act for escalation; drop to half-time + silence 0.3 s before the punchline (stillness before climax).
- Leave space: melody rests when a caption appears; music −12 dB under SFX peaks.
- Hit points: timpani or orchestra hit (55) on every big reveal, cymbal swell (reverse) leading into cuts.

## SFX
- CC0 library (`$SFX`): pop-1/2, whoosh-short/medium/long/reverse, impact-soft-1..3, dry-thud, stamp-thud, riser-short/medium/long, reverse-cymbal-2s, downlifter-2s, swell-soft-3s, glitch-soft-1/2, stinger-win-brass/strings/piano/vibraphone, stinger-fanfare-short, stinger-pizzicato-short, success-chime, coin-*, appear/disappear, slide-1/2, clock-tick, countdown-beeps. Load with `wave` → float, resample if needed, place at event times, vary pitch ±3% and gain ±2 dB for repeats so they don't sound copy-pasted.
- Cartoon-only sounds not in the library (boing, slide whistle, bonk, zip, squeak, gulp, ricochet): synthesize (see `pofi-cartoon-sfx` skill) or use GM whistle 78 with pitchbend for slide whistle, woodblock 115 for bonks.
- Layer impacts: low thump (<120 Hz) + mid click + high sparkle; 10–20 ms pre-delay on the music duck.

## Mix & master
- Duck music −4 dB for 150 ms around each SFX (sidechain envelope from event times).
- Stereo: pan SFX by screen x of the event (−0.6..0.6); music centered.
- Master chain above, then `ffmpeg -af loudnorm=I=-14:TP=-1.5:LRA=7`. Check with `ffmpeg -af ebur128 -f null -`.
- End: let the final chord ring 1 s, fade last 0.6 s; loopable Shorts end on the tonic.
- Claude can't listen: verify by numbers (LUFS, peaks, event alignment) and ask the user to check the balance.