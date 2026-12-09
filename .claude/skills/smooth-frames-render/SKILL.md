---
name: "smooth-frames-render"
description: "Frame rate, motion blur, timing and encoding rules for code-rendered animation (Three.js, Remotion, PIL) so motion looks smooth on YouTube Shorts with no judder, aliasing or compression mush."
---

# Smooth frames & delivery quality

## Choose frame rate
- 30 fps default (render time). 60 fps for fast action / chase videos when the user accepts ~2x render time; YouTube Shorts plays 60 fps natively.
- Never mix rates between chunks; all chunks same size, fps, encoder settings.
- Animate in SECONDS (t = f/fps), never per-frame increments, so switching 30→60 needs no retiming.

## Motion blur (biggest realism gain)
- Best: render subframes and average. For frame f at 30 fps with a 180° shutter, render t = f/30 + {0, 1/120} (2 samples) or {−1/180, 0, 1/180} (3 samples) and average in numpy before encoding. Only do it on frames with fast motion (strikes, camera shake, falls) to save time: mark them from timeline.json.
- Cheap alternative: render at 60 fps, then `-vf tmix=frames=2:weights="1 1",fps=30` (true 180° blur at 30 fps).
- Don't blur the HUD/text: render HUD separately or use DOM overlay captured after averaging only the canvas (`canvas.toDataURL` per subframe, average, then composite HUD).
- Avoid ffmpeg `minterpolate` on 3D renders with transparent objects or text — it warps them. Use only for slow drifts.

## Timing & judder rules
- Camera pans: at 30 fps keep horizontal speed < frame width / 7 per second (else strobing); at 60 fps < width / 3.5.
- Camera shake: use seeded noise sampled per frame, or sines ≤ 10 Hz at 30 fps (≤ 20 Hz at 60). Higher frequencies alias into random jitter.
- No 1-frame events: pops/flashes last ≥ 3 frames; key poses hold 6–10 frames (30 fps).
- Ease everything (no linear starts/stops); impacts get 2–4 frames of squash.
- Fast spinning objects: keep rotation < 90° per frame or they appear to spin backwards (wagon-wheel).
- Thin lines/needles/spikes shimmer when small: keep ≥ 2 px wide on screen, MSAA on, or render at 1.5x and downscale.

## Resolution & encoding for YouTube
- YouTube gives more bitrate to 1080p+: upscale final 720x1280 → 1080x1920 before upload: `-vf scale=1080:1920:flags=lanczos`. Render natively at 1080x1920 when time allows (2.25x cost).
- Final encode: `-c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -g <2*fps> -bf 2 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart`; audio AAC 192k 48 kHz (`-ar 48000`).
- Chunk renders: crf 18 veryfast intermediates are fine; concat with `-c copy`, then do the single final slow encode with upscale + audio.
- Gradients/dark space scenes band: add 1–2% film grain noise in a post pass (`-vf noise=alls=3:allf=t`) before encoding.

## Checks
- `ffprobe` fps/size/duration; `freezedetect=n=0.001:d=0.5` for accidental freezes; `signalstats` YAVG for black/white flashes; scrub the 1 fps contact sheet once.