# 2D Cartoon Shorts Engine

Code-generated vertical cartoon Shorts (1080×1920, 30 fps, H.264/AAC). Every frame is drawn with
HTML5 Canvas from procedural character rigs, and every sound is synthesised from oscillators and noise,
so there are no external assets, samples or copyright issues.

```
engine/core.js         math, easing, keyframes (kf / arc / hops), drawing primitives
engine/characters.js   shared ball rig: Pip (golden) & Grim (dark red-black), 14 expressions,
                       auto-blink, eye tracking, impact squash, velocity stretch, follow-through
engine/props.js        cupcake (whole/halves/bites), fishing rod + hook, peel, trampoline, duck ring, bin, shades
engine/backgrounds.js  kitchen + garden/pool sets, parallax sky/hills/clouds, water tint, shadows
engine/fx.js           dust, droplets, splash column, ripples, sparkles, hearts, crumbs, speed/focus lines
engine/camera.js       camera transform, shake, handheld drift, whip-pan smear, grading, iris
episodes/<name>/       story.js (timeline, character states, camera, sound cues, music map) + index.html
render/render.js       headless Chromium → JPEG frames → FFmpeg (stills | video chunk | cue export)
render/render_all.sh   full pipeline: cues → audio → 4 parallel chunks → concat → mux + loudnorm
audio/synth.py         procedural SFX library (~45 sounds) + adaptive score, music ducking, limiter
```

## Render
```bash
./render/render_all.sh episodes/cupcake-heist out/final.mp4        # ~1 min on 4 cores
node render/render.js episodes/cupcake-heist stills out/stills 1.5 19.4   # QA stills
python3 render/contact.py out/stills out/sheet.jpg 4                     # contact sheet
```
Open `episodes/cupcake-heist/index.html?play` in a browser for a live preview.

## Episode: "The Cupcake Heist" (45.5 s)
0–2 s: a fishing hook snatches Pip's cupcake. · 2–8 s: Grim gloats on the fridge and escapes. ·
8–20 s: garden chase, banana slip, trampoline launch into the sky, cannonball. ·
20–35 s: the splash geysers Grim skyward (slow-mo), he lands in a trash bin, Pip catches the cupcake,
Grim's hook pops the duck ring and Pip rockets into the bin. ·
35–45 s: the cupcake splits, a standoff, Pip shares the cherry. The hook strikes again, Grim winks, iris out.

Sound cues are declared in the story next to the motion that triggers them (`cue(t, name)`), so the
audio is generated from the same timeline as the picture.
