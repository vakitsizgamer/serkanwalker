# 2D Cartoon Shorts Engine

Series rules and the step-by-step episode workflow: `CLAUDE.md`. Episode list and idea bank: `SERIES.md`. New episode: `./render/new_episode.sh <slug> "<Title>"`.

Code-generated vertical cartoon Shorts (1080×1920, 60 fps, H.264/AAC; episodes 1–2 were rendered at 30 fps). Every frame is drawn with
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

## Episode 2: "Grim Started a Snowball War" (45 s)
`./render/render_all.sh episodes/snowball-war out/snowball.mp4` → `videolar/Pip_ve_Grim_Snowball_War.mp4`

One snowy backyard set, tit-for-tat escalation: Grim snipes the snowman's head, Pip's throw flops, Grim builds a fort, a catapult barrage buries Pip, Pip's seesaw launch blows up the fort, Grim's mega-shot falls straight back onto himself, and Pip rolls him up as the snowman's new head.

New in the engine for this episode:
- `engine/winter.js`: snow set (sky, hills, house with icicles, fence, pines, layered snowfall) and props (snowman, snow balls and blocks, fort wall, flag, catapult, seesaw, remote, puddle, snow bursts).
- Character rig: `RIG.breath` (idle breathing), `RIG.aura` (Grim's red glow, boosted by `rage`), `snowCap` / `snowCover` states, and new expressions `laugh`, `tongue`, `bored`, `strain`.
- Motion blur: `renderBlurred()` blends 3 sub-frames per frame and skips frames whose shutter crosses a cut listed in `CUTS`.
- Audio: 18 new synthesized SFX (snow splat, crunch, catapult, boom, muffled voice, …) and `w_*` music styles that add sleigh bells.

## Episode 3: "Grim Swapped Pip's Present" (45 s, 60 fps)
`./render/render_all.sh episodes/gift-box out/gift-box.mp4` → `videolar/Pip_ve_Grim_Gift_Box.mp4`

A Christmas living room. Pip's present is a boxing glove on a spring, because Grim swapped it. Pip re-wraps the joke box with glitter and Grim gets glittered. Grim rolls in a giant crank joke box with the real present on top as bait. Pip hides in Grim's sack and gives the crank its last turn, which launches Grim onto the tree top. Pip gets his present (a cupcake) and plugs in the lights, so Grim glows as the star.

New in the engine for this episode:
- `engine/xmas.js`: living-room set (window, fireplace with stockings, wreath, rug, tree with switchable lights, poinsettia) and props (gift boxes with detachable lids, spring glove, crank, sack, glitter jar, plug and cord). Effects: glitter coat and burst, paper swirl, light rays, and a blurred foreground layer (`frontDOF`) for depth.
- Audio: 11 new synthesized SFX (spring pop, paper rustle and rip, glitter, sneeze, an original music-box tune, hum, tiptoe, jingle, plug, lights on).

## Episode 4: "Grim Threw a Party Next Door" (45 s, 60 fps)
`./render/render_all.sh episodes/noisy-neighbor out/noisy-neighbor.mp4` → `videolar/Pip_ve_Grim_Noisy_Neighbor.mp4`

Two flats in a "dollhouse" cross-section that share one wall. Pip tries to sleep while Grim parties next door. Every complaint gets the music turned up: the bass throws Pip around, blasts off his earmuffs and buries him under his own books. Pip squeezes through the air vent and swaps Grim's phone for his music box, so the party becomes a lullaby. Sleepy Grim turns the knob the wrong way and falls asleep; the bass-loosened disco ball lands on his head.

New in the engine for this episode:
- `engine/apartment.js`: the two-room cross-section set (sky, roof, shared wall with a vent duct, Pip's bedroom, Grim's party room) and props (bed, picture, bookshelf on legs, lamp, music box, earmuffs, nightcap, party hat, amp with knob and button, speakers, dust sheet, disco ball, phone). Effects: disco light spots, party beams, sound waves, notes, Z's, snore bubble.
- Audio: 13 new SFX (bass hit, knock, knob, snore, yawn, …) and phase-locked music: `party` / `lullaby` styles are generated once and sliced per section, so the beat never restarts at a cut; `_muf` = heard through the wall, `_big` = cranked up.

## Episode 5: "Grim Ruined Pip's Fresh Paint" (44 s, 60 fps)
`./render/render_all.sh episodes/wet-paint out/wet-paint.mp4` → `videolar/Pip_ve_Grim_Wet_Paint.mp4`
The first episode written with action tracks (`engine/actions.js`) and props (`engine/objects.js`);
set pieces in `engine/paint.js`. `node render/qa.js episodes/wet-paint` reports 0 critical / 0 major.

## Episode 6: "Grim Hacked the Robot Vacuum" (40.6 s, 60 fps)
`./render/render_all.sh episodes/robot-vacuum out/robot-vacuum.mp4` → `videolar/Pip_ve_Grim_Robot_Vacuum.mp4`
First episode with voices, auto-framed shots and scripted prop paths:
- `Track.vo(kind)` (engine/actions.js): nonverbal voices (hum, yay, huh, gasp, laugh, giggle, strain,
  scream, uhoh, achoo…) that move the mouth in sync and become one `voice` cue, synthesised per speaker in
  `audio/synth.py` (`voice()`: harmonics of a gliding pitch shaped by vowel formants; Grim lower, with growl).
- `shots([...])` (engine/framing.js): each shot names its subjects (`on`, `props`, `pts`) and a size
  (close / medium / wide); the zoom is computed so characters fill the frame. Returns `cam` and `cuts`.
- `propPath(id, t0, t1, fn)` (engine/objects.js): scripted prop motion (suction, burps, toppling stacks);
  `Track.path(d, fn)` does the same for characters (riding, hanging on); `Track.placeAt` places at a jump's apex.
- Set pieces: robot vacuum, toy blocks (`engine/vacuum.js`). New sounds: beep, vac_run, vac_turbo, suck, burp, glitch, powerdown.

## Episode 7: "The Robot Vacuum Came Back" (38.5 s, 60 fps)
`./render/render_all.sh episodes/robot-vacuum-2 out/robot-vacuum-2.mp4` → `videolar/Pip_ve_Grim_Robot_Vacuum_2.mp4`
Part 2: one long chase through the garden at dusk with a travelling camera (shots glide into each other
with `ease` instead of cutting; only five hard cuts). New: `engine/dusk.js` (sunset sky, dusk grade,
doormat, draining pool, fireflies), robot moods `happy` and `puff` (swelling).

## Long episode: "30 Days Locked Out in the Garden" (9 min 13 s, 16:9, 60 fps)
`./render/render_all.sh episodes/garden-30-days out/garden-30-days.mp4` → `videolar/Pip_ve_Grim_30_Days_Garden.mp4`
An original long-form survival story (1920x1080). Grim locks Pip out on day 1; Pip lives in a cardboard
box, then builds a treehouse; Grim attacks on days 7–26 and every scheme backfires; a storm on day 30
floods the house, and on day 31 Pip finds the lost key and locks Grim out. Days are shown with a sky
clock (sun, moon, stars), time-lapses and a tally board on the tree, with no on-screen text.
- **16:9 support**: set `window.FRAME_W = 1920; window.FRAME_H = 1080` in the episode's `index.html` before
  `core.js`; `W`/`H`, the renderer viewport, QA and framing follow. Vertical episodes are unchanged.
- **Split story files**: `s0_setup.js` (state timelines `ST`, clock, helpers), `s1`–`s3` (days), `s9_render.js`
  (cold open + rewind, world drawing, effects). `ST` keys are sorted in `s9`, so scenes may add keys in any order.
- **Engine additions**: `engine/yard30.js` (sky clock, house with a window you can see into, treehouse built
  in stages, tally board, weather, flood, props), `GARDEN_HOUSE(t)` hook in `gardenBack`, `track.teleport(x, y)`
  (only while hidden or at a cut), the `sleep` expression, opt-in `ACT_SET_SCALE` so `set({ sx, sy })` holds
  after a move, and landscape contact sheets in `render/contact.py`.

## Voices
`audio/synth.py` has four voice styles (`VOICE_STYLES`); the default is `squeak2`: a high, near-pure
creature voice (Pip about 1250 Hz, Grim about 420 Hz) with vibrato and pitch scoops, chosen by
`audio/voice_compare.py`, which measures pitch, harmonics, brightness and wobble against a reference
recording and ranks the styles. Episode 6 was re-voiced with it.

## 60 fps
`FPS` in `engine/core.js` is now 60, and the renderer reads it from the page (stills, video chunks and the ffmpeg frame rate). All motion is a function of time, so episodes need no changes; motion blur keeps a 180° shutter (`0.5 / FPS`). New renders take about twice as long as at 30 fps.

## Channel art ("Pip & Grim")
`node branding/render.js` draws the channel art with the same character rig as the episodes:
- `branding/Pip_ve_Grim_profile_800.png`: 800x800 profile photo (YouTube shows it as a circle).
- `branding/Pip_ve_Grim_banner_2560x1440.png`: 2560x1440 banner; the title and both characters sit inside the 1546x423 area that every device shows.
- `branding/Pip_ve_Grim_banner_v2_2560x1440.png`: banner v2 (dusk garden: the robot vacuum chasing Grim, Pip laughing); `node branding/render.js chase` redraws only it.
- `branding/out/*_guides.png`: the same images with the crop areas marked, for checking only.
Fonts: Luckiest Guy (Apache 2.0) and Fredoka (OFL 1.1), licences in `branding/fonts/`.
