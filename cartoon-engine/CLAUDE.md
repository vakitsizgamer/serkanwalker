# Pip & Grim: series production guide

This folder makes the **Pip & Grim** YouTube Shorts series, one episode at a time, entirely from code.
The user speaks Turkish: reply in Turkish; YouTube titles, descriptions and tags are written in English.
Commit and push only to the session's development branch; no pull request unless asked.

## The series (do not change)
- **Pip**: small golden glossy sphere, big eyes, tiny mouth, cowlick. Sweet, wants a quiet day, gets even cleverly.
- **Grim**: dark red-black glossy sphere, horns, flame tuft, expressive brows, red glow (`RIG.aura`). Mischievous, starts every fight, and his own scheme backfires on him.
- Never redesign either character; only use the rig in `engine/characters.js`. New expressions are fine.
- No dialogue and no on-screen text in episodes (sound effects and music only), so any country can watch.
- Format: 1080x1920, **60 fps**, 35–50 s, H.264 + AAC, loudness about -14 LUFS.
- Structure: hook 0–2 s · conflict 2–8 s · escalation 8–20 s · twist 20–35 s · payoff 35–45 s.
  Story shape for every new episode: HOOK → SETUP → PROBLEM → ESCALATION → CHAOTIC PAYOFF → FUNNY ENDING;
  each escalation step must add a new visual idea (a new gadget, place or kind of motion), never a repeat.
  The pattern that works: Grim strikes → Pip's first answer fails → each side escalates with a bigger gadget →
  Grim's biggest move backfires on himself → Pip gets a clever last laugh → a final tiny gag on Grim.
- **Set look (the user's standing choice, from now on):** every environment is as vivid and full as the redressed
  Heat Wave room (`engine/heatwave.js`, episode 12): the reference for colour, environment and props. Never plain
  or sparse like the first Heat Wave version. Each set keeps its own theme (garden, kitchen, beach, snow…), but
  always: a saturated, darker patterned wall or backdrop (never pale or washed out), a lower band (wood wainscot or
  similar), many colourful themed props at several heights (shelves, curtains, bunting, pictures, plants, objects
  leaning on the wall) and a rich floor with a patterned rug. **No blurred foreground objects stuck to the screen**
  (no `hwFront`/`lmFront` balloons, flowers or leaves at the frame edges): the user said they tire the eyes; depth
  comes from parallax set planes and the perspective floor only. Colour grades only as light tints (soft-light, alpha ≤ 0.1); no
  full-screen overlay that dulls the colours. Before rendering, put a still next to a Heat Wave still at the same
  shot size and check the new set is at least as colourful and full.
- Copyright: our own characters and stories only. Genre conventions are fine; never recreate another show's
  characters, gags or sets (this includes the reference videos the user supplied).

## Making an episode
1. Pick an idea (see `SERIES.md`), write the beat sheet with times, then `./render/new_episode.sh <slug> "<Title>"`.
2. Write `episodes/<slug>/story.js`. Copy patterns from `episodes/snowball-war/story.js`, the most advanced one:
   `pipBase/grimBase(t)` return pure state, `*_EXPR` and `*_IMP` lists, `cam(t)` with `CUTS`, `addShake`,
   `cue(t, sfxName)` next to the motion that causes it, `MUSIC` sections, `renderBlurred` motion blur.
   New sets and props go in a new `engine/<set>.js` (load it in the episode's `index.html`).
   Check `for f in engine/*.js` for duplicate function names before adding one: scripts share one global scope.
   New episodes write characters with **action tracks** (`engine/actions.js`, loaded by the template):
   `track('pip', x, LANE).hopTo(x).jumpTo(x, y, { on: 'crate' }).grab('ball').throw('ball', { char: 'grim' }).knockback(-300)`
   then `.build()` and `linkProps()`. Moves chain from where the last ended (no teleports) and add
   anticipation, landing squash and default cues. Props (`engine/objects.js`): `defineProp`, then grab /
   throw / catch / drop / place / push move them; draw with `drawProps(t, ids)` and `drawActor(id, t, s)`
   (held props sit in the hand). `hopToReach(x)` stops where the hand reaches x; `predictRest` tells where a
   thrown prop stops. Examples: `episodes/_tests/*` (garden catch, kitchen crate, snow knockback).
   Older episodes use hand-written `pipBase/grimBase`; both styles work.
   Voices: `.vo('laugh')`, `.vo('strain', { d: 1 })`, `.vo('uhoh', { pitch: 1.1, dt })` (nonverbal only; lip sync is
   automatic). Camera: `const SHOT = shots([{ t, on: ['pip'], size: 'close' }, ...], { end: T_END })`, then
   `cam = SHOT.cam`, `CUTS = SHOT.cuts` (engine/framing.js; see episodes/robot-vacuum). Scripted motion:
   `propPath(id, t0, t1, (k, t) => ({ x, y, rot, scale }))` before `linkProps()`, `track.path(d, t => ({ x, y }))`.
   A track that starts on a raised surface needs `lane: LANE` so knockbacks land on the floor.
   Style (the user's preference): energetic, a travelling camera that follows the action (shots with `follow`
   and `ease` glide into each other; few hard cuts), squeaky creature voices (`VOICE_STYLE = 'squeak2'`).
3. Automated QA, then stills, before any full render:
   `node render/qa.js episodes/<slug>` samples the state functions and lists teleports (critical), floating or
   sunk characters, camera jumps missing from `CUTS`, grabs out of reach, props in mid-air (major), and
   cropped/off-screen characters, overlaps, dead air over 1.5 s, impact sounds without an impact (minor),
   each with a time range and a suggested fix. Declare raised surfaces in `window.QA.surfaces` and
   deliberate cases in `window.QA.ignore`. Fix every critical and major issue. Then:
   `node render/render.js episodes/<slug> stills out/<slug> 0.5 1.5 3 ...` then
   `python3 render/contact.py out/<slug> out/<slug>_sheet.jpg 6`, and look at the sheet. Check: characters
   readable and on screen, no teleports between frames, props attached to hands, nothing hidden behind
   something else, wide shots not mostly empty.
4. New sounds go in `audio/synth.py` (`sfx(name)`); check every cue name synthesises before rendering.
5. `./render/render_all.sh episodes/<slug> out/<slug>.mp4` (3–25 min at 60 fps; heavy blur effects such as the gift-box set take the longest), then verify: ffprobe
   (1080x1920, 60/1), `ffmpeg -v error -i out/<slug>.mp4 -f null -` decodes cleanly, loudness with ebur128,
   no frozen runs, and look at frames pulled from the final file.
6. Copy to `videolar/Pip_ve_Grim_<Name>.mp4`, fill in `episodes/<slug>/youtube.md` (ONE short title with
   `#shorts`: the user's rule: it must name Pip, Grim or both, and stay short enough to read in full on a
   phone, about 30 characters before `#shorts`; built for the Shorts feed: character name + the episode's
   searchable keyword + a curiosity hook that does not spoil the ending, e.g. "Grim vs Thin Ice… Wait for It 😱🧊 #shorts"), description ending with "Team Pip or Team Grim?" + subscribe line + hashtags, tags under 500
   characters), add the episode to `SERIES.md`, commit, push the code and text files, and send the video to the user.
   **Never commit or push video files to GitHub** (the user's choice: uploads take too long). `videolar/*.mp4` is in
   `.gitignore`; the video stays local and reaches the user only through the file send.
   In the same reply, also paste the episode's title, description and tags into the chat as
   separate code blocks, so the user can copy them (the user asked for this).
   Also write a `## TikTok` section in `youtube.md`: one ready-to-paste TikTok caption in ENGLISH (the user wants
   no Turkish on TikTok: a short hook line + one teaser line + 4–6 English hashtags, e.g. #pipandgrim #cartoon
   #animation #funny #fyp; under ~150 characters before the hashtags) and paste it into the chat as its own code block too.
   TikTok account: display name "Pip & Grim", profile photo `branding/Pip_ve_Grim_tiktok_1080.png`.

## Engine upgrade (opt-in; old episodes never load these, so they render byte-identical)
The template loads all of them; older episodes keep working without them.
- `engine/acting.js` with `RIG.acting = true`: irregular and double blinks (also on expression changes and hits),
  eye darts and look lag with overshoot, a take (anticipation + spring) on every expression change, posture per
  expression, lean from speed and acceleration, idle weight shift. It also smooths the hands: follow-through drag
  through a 0.25 s filter (the base rig's raw drag snapped a hand-width in one frame on hop landings), hand poses in
  time order that blend from where the hands are (no jump when a pose interrupts another), landing squash with a
  short attack and air stretch that fades in/out. Check: per-frame hand movement relative to the body stays under
  ~35 px (deliberate spins excepted).
- New verbs in `engine/actions.js`: `.run(x)` (fast flat strides), `.slide(x, { backwards })` (decelerating, leans
  back, `slide` event for dust), `.fall(x, y)` (gravity drop with landing), `.tumble(dx)` (roll with small bounces).
- `engine/timing.js`: `hitStop(t, 0.08)` freezes the picture at an impact and catches up (sound stays in sync;
  render with `renderBlurred(tt => drawScene(warpTime(tt)), …)`), `impactFrame(t, x, y)` + `drawImpactFrames(t)`.
- `engine/physics.js`: `simBodies({ ground, bodies })` precomputed bouncing/rolling/colliding circles
  (`SIM.at(id, t)`, `SIM.events` for cues), `dominoChain({ x0, n, gap, h, t0 })` (`DOM.at(i, t)`, `DOM.hits`).
- Camera: shots take `lead` (look-ahead seconds) and `curve` (ease name for the glide); `camPunch(t, 0.08)` zoom kick;
  `addShake(t, amp, dur, angle)` directional shake (old 3-argument calls unchanged).
- `engine/lighting.js`: `softShadow`, `lightPass`, `rimGlow`, `vignette`.
- Engine upgrades A–E (kept permanently after episode 20 "Hoop Shot", the user liked them; the template turns them on,
  old episodes never set them so they render unchanged):
  A `.look('prop:<id>')`: the eyes follow a moving prop (held props are aimed at the holder's hand).
  B `set({ faceLook: true })`: the face turns with the eyes (smoothed over 0.2 s), so face and gaze always agree.
  C `PHYS.g = 3000`: one gravity for `jumpTo`, `knockback` and `fall` (d = √(8h/g)); plan prop flights with the same g
    (helpers `lob`, `lobD`, `chain` in `episodes/hoop-shot/story.js`).
  D `const cam = smoothCam(SHOT.cam, CUTS, { end: T_END, maxPx: 90 })`: glides limited to ~90 screen px per frame.
  E `render/qa.js` also runs the acting/motion audit (`render/audit.js`: gaze-none, gaze-away, gaze-offframe,
    gaze-snap, hand-jitter, body-jitter); `--no-acting` skips it.
  Watch out: `AT(track, t, …)` moves the track cursor forward to t, so build a later `path()` before such AT calls.
- QA (`render/qa.js`) also flags frozen characters (> 2.5 s), 4+ identical moves in a row, a weak hook
  (first 1.5 s) and a weak ending (last 2.5 s).
- Render: `render_all.sh` now renders ~4 s chunks into `out/chunks/<slug>/` (JOBS in parallel);
  `./render/patch.sh episodes/<slug> out/<slug>.mp4 t0 t1` re-renders only the chunks touching t0–t1.
  After every render run `python3 render/report.py out/<slug>.mp4 episodes/<slug>` → `out/<slug>_report.md`
  (format, decode, loudness, frozen/black runs, pacing graph, weakest scenes, QA) and give the user a short
  QA report with the weakest scenes.

## Learning loop and style choice (every episode)
- Before planning an episode, read `learning/animation_lessons.md`, `learning/style_selection_rules.md` and the last
  entries of `learning/production_history.json`, and apply them.
- Choose 2D / 2.5D / selective 3D per scene with `learning/style_selection_rules.md` (2D is the default; the
  characters are always the 2D rig).
- After the render report: append the episode to `production_history.json` (style choice and why, QA counts,
  report numbers, problems, fixes, failed attempts, user feedback), add new lessons to `animation_lessons.md`
  and engine changes to `learning/engine_improvements.md`. Never claim an improvement that was not checked in a
  still, the QA output or the report.

## Useful facts
- Everything is a function of time, so `FPS` (engine/core.js) only sets sampling density.
- `evalChar` samples the base function at t ± 1/60 and t − 0.12 for drag; a base function must not call the
  other character's base function within the same time window (infinite recursion).
- `kf` keys with equal times make a hard cut. `arc(t, t0, t1, x0, y0, x1, y1, h)` returns `{x, y, k}`.
- Long 16:9 episodes: set `window.FRAME_W/FRAME_H` in index.html (see `episodes/garden-30-days`, split into s0–s9 files).
  Keep them at 60 fps (the user's choice). The muxed file comes out near 600 MB: re-encode once with
  `-preset veryfast -tune animation -crf 23 -c:a copy` (about 240 MB, ~9 min) and send that; the send limit is
  500 MB and GitHub's is 100 MB, so long episodes are not committed to `videolar/`.
- Sets: kitchen + garden/pool (`engine/backgrounds.js`, lane 1600), snowy yard (`engine/winter.js`, lane 1470),
  sunny living room with 2.5D planes, 3D fan, ice, chest freezer (`engine/heatwave.js`, lane 1600),
  sunny shopping street with a lemonade stand, juice/MEGA machine and chick customers (`engine/lemonade.js`, lane 1600),
  candy playroom with gumball machine, gum bubbles and a selective-3D ceiling fan (`engine/gum.js`, lane 1600),
  sunny farm with barn, parallax hills, carrot patch, tractor, mud pond, straw bed and a stone path (`engine/farm.js`, lane 1600),
  starry attic observatory with grabber arm, black-hole vortex cannon, cradle, egg and star baby (`engine/attic.js`, lane 1600),
  neon arcade with cabinets, claw machine, prize shelf and a tilting snack vending machine (coils, flap, coin slot/return) (`engine/arcade.js`, lane 1600),
  twilight frozen pond with aurora, skate hut, cocoa stall, lit pine, growing ice cracks, hole, ice block, pogo stick and giant mallet (`engine/icepond.js`, lane 1600).
- Basketball props for the candy playroom (`engine/hoops.js`): sliding wall hoop with a pull cord, two-part rim + net
  (a ball or a character passes through or gets wedged), toy trampoline, tilting floor fan with an air stream, basketball.
- Long 16:9 trip episode (`episodes/journey-to-core`, 8.5 min): cut-away Earth layers with a depth gauge and English
  layer info cards (`engine/depths.js`: `DP_LAYERS`, `dpCard`, `dpGauge`, pod, tunnels) and the extra cast: mole,
  giant worm, salamanders, bats (`engine/depths_chars.js`). Layer cards, the intro globe and the recap badge are the one
  allowed exception to the no-text rule (the user asked for them). `s9_render.js` wraps the story with a 22 s intro and
  a recap; cue/QA times inside s0–s6 are story times (video time = story + 22 s). The camera is rate-limited in s9
  (≤ ~90 screen px per frame except at CUTS), which cleared all camera-jump warnings.
- Channel art: `node branding/render.js` (profile photo and banner, see README).
