# Pip & Grim engine overhaul: analysis, defects, architecture, roadmap

Written for the user's "Professional Animation Engine Overhaul" directive (episode 26). This covers phases 1–3. It also records the first implementation stage and the checks it passed.
Every defect below is marked **C** (confirmed: seen in frames and/or measured) or **S** (suspected: not yet proven).

## 1. Method
- Frames from each local video (`videolar/`) at 1 fps, shown as contact sheets.
- Frame-to-frame motion at 60 fps (72x128 grey difference), used to find hard cuts, very fast pans, single-frame pops and still stretches.
- The engine QA (`render/qa.js`) run again on each episode's source.
- I did **not** inspect every 0.5 s by eye, given the budget. Some motion-level defects may still be undetected.

## 2. Defect list

### Christmas Cookies (38.3 s)
| t (s) | Defect | Sev. | C/S | Root cause | Component | Fix | Verify |
|---|---|---|---|---|---|---|---|
| 2, 5, 7–11, 18–19, 25, 27–29 | Grim hangs from the tree top on a fishing line again and again: the same staging 8+ times | High | C | Story repeats one gag location; no novelty check | story | rule: one staging ≤ 2 times; QA `shot-repeat` (roadmap) | contact sheet |
| 2, 10, 19, 26 | A beige horizontal bar at the frame top: the camera shows above the set's top edge | Medium | C | Camera y goes higher than the set is drawn | camera/set | clamp cam y to the set bounds | stills at those times |
| 21, 30, 37 | Pip small or cut at the frame edge in wide shots; last frame crops Pip | Medium | C | Shots without `follow`, wide sizes | framing | strict QA `tiny`/`cropped` (done) | QA |
| 1–25 | Very fast camera moves (frame difference > 12 for 0.2–0.7 s at 1.1, 5.3, 6.6, 8.6, 9.1, 23.5 s) | Medium | C | Long glides squeezed into short times | camera | `smoothCam` maxPx (exists, not used there) | motion scan |

### Roller Coaster (39.7 s)
| t (s) | Defect | Sev. | C/S | Root cause | Component | Fix | Verify |
|---|---|---|---|---|---|---|---|
| 3–6, 13–14, 19–20 | The same booth shot (same angle and size) 3 times | Medium | C | Shot list reuses one setup | camera | vary size/angle per return | sheet |
| 9–12, 21–26 | Riders tiny in wide track shots (~1/10 frame) | High | C | Wide shots to show the track | framing | follow the car at medium; show the track in a short establishing shot only | strict QA `tiny` |
| 27–33 | Fluff-covered Grim small and hard to read | Medium | C | Size and colour merge with the pink pile | framing/art | closer shot, rim light | sheet |
| 4.7–5.5, 10.5–11.3, 22.2–24.9 | Very fast camera travel | Low | C | Fast cars | camera | intended; add motion blur check | motion scan |

### Ice Cream (36.0 s)
| t (s) | Defect | Sev. | C/S | Root cause | Component | Fix | Verify |
|---|---|---|---|---|---|---|---|
| 4–6, 8–11, 14–16 | Both characters tiny (~120 px on screen) in 2-character wide shots, 1000 px apart | High | C | `shots({on:[pip,grim]})` fits both: zoom drops | framing | separate shots, or move characters closer; strict `tiny` | QA: tiny 5.15–6.28 s style ranges |
| 19, 23 | Camera does not follow: Grim leaves frame (run, served arc) | High | C | Shots without `follow` frame the subject only at the shot start | framing | `follow: true` by default for moving subjects | QA offscreen/cropped |
| 24–35 | Pip cut by the bottom frame edge for 11 s | High | C | Shot frames Grim on the sign; Pip partly in | framing | strict `cropped` ≥ 0.4 s = major (done) | QA |
| 24–35 | Grim reads grey behind the ice shell: his red identity colour is lost | Medium | C | 55 % opaque blue shell over him | art | keep shell ≤ 30 %, keep red rim | still |
| 0–14 | Cone, tray, magnifier drawn with hand-coordinate offsets outside the rig: no hand-over-prop grip, risk of gaps | Medium | C | Bypassed the engine's `hold` hook (`drawActor` + `defineProp.grip`) | props | use `hold` (contact.js does) | stills |
| 23–35 | Same amusement-park planes as episodes 23 and 24: third park video in a row | High | C | Reuse for budget | environment | environment catalog + rotation rule | catalog |
| 30.1–30.4 | Very fast camera move into the sneeze shot | Low | C | Glide too short | camera | longer ease or a cut | motion scan |

### Cross-episode (QA output on the three sources)
- 42–75 minor issues per episode, including real framing defects: `offscreen`, `cropped` and `frozen`. QA marked them all **minor**, so the render gate passed them. **Root cause:** the severity table was too lenient for framing (confirmed). QA also had **no check** for character size on screen, nor for hand-object contact on custom-drawn props.
- Gaze checks pass: no `gaze-none` majors. Eye direction is mostly right. The remaining minors are `gaze-offframe` (looking at a target outside the shot). **S:** some of these may read as "looking at nothing" to viewers.

## 3. Existing architecture map
- `engine/core.js`: canvas, maths, easing.
- `characters.js`: the 2D rig (`SPEC`, `EXPR`, drawChar, `hold` hook before the hands).
- `acting.js`: blinks, eye darts, takes, hand smoothing.
- `actions.js`: tracks (hop/jump/run/slide/fall/path, hands, expr, vo, cues).
- `objects.js`: props with grab/throw/place and `drawActor`.
- `physics.js`: `simBodies` circles, dominoes.
- `timing.js`: hitStop, impact frames.
- `framing.js`: `shots` / `smoothCam`.
- `camera.js`: applyCam, shake, punch.
- `lighting.js`, `fx.js`: effects.
- Sets: one file per set: `heatwave`, `farm`, `arcade`, `icepond`, `coaster`, `xmas`, `bowling` with `deep.js` (2.5D), and others.
- `render/`:
  - `qa.js` + `audit.js`: state sampling QA;
  - `render.js`, `render_all.sh`, `patch.sh`: chunked Playwright → ffmpeg;
  - `report.py`: format, loudness and pacing.
- `audio/synth.py`: all sounds are synthesised (no licensed audio).
- `learning/`: history, lessons, engine notes, style rules.
- `.claude/skills/`: 7 skills (6 areas plus the workflow).
- **Strengths:** everything is a pure function of time (deterministic, reproducible). Chunked rendering with patching. A QA that already samples the real state.
- **Fragile points:**
  - Episodes draw props by hand, outside the grip system.
  - Framing defects are only minor in QA.
  - There is no box/rigid-body physics; circles only.
  - Sets get reused for budget.
  - All scripts share one global scope (name clashes).

## 4. Proposed architecture (incremental, opt-in, nothing rewritten)
1. **Contact layer** (`engine/contact.js`, NEW, done): deterministic box world.
   - Grip: a 2-hand box sits between the hands, or a 1-hand box uses a grip offset.
   - Carry; release keeps the hand's velocity; stacking with a support test.
   - Slow drag carries the boxes on top (friction); a fast yank slides out from under them (inertia).
   - Rigid column topple about the leading edge, then break-up.
   - Heads act as round supports.
   - Materials (`MAT`: card, wood, rubber, ice).
   - Writes `CONTACT_ISSUES` (grip-gap) for QA.
   - Held items are drawn through the rig's `hold` hook, so the hands are drawn over the box (visible grip).
2. **Strict QA** (`render/qa.js --strict` or `window.QA.strict`, done; opt-in, old episodes unchanged):
   - `tiny` (character under 230 px on screen for 1 s or more);
   - `cropped` for 0.4 s or more → major;
   - `grip-gap` → major.
3. **Environment catalog** (`learning/ENVIRONMENT_CATALOG.md`, done) with a rotation rule. Next: per-video variation parameters for each set (time of day, palette shift, prop layout seed).
4. **Next layers** (roadmap):
   - a `shot-repeat` check;
   - a camera bounds clamp;
   - a prop-contact check for `defineProp` props;
   - a story novelty check against SERIES.md;
   - an ambient sound bed per set.

## 5. Skills (six areas)
The project already has six detailed skills. The directive's list overlaps them, so I extended rather than duplicated (the directive says no duplicates or empty skills):

| Directive skill | Project skill |
|---|---|
| character-acting-and-eye-direction | `character-acting-and-eye-direction` (exists) |
| contact-aware-object-interaction | **NEW** `contact-aware-object-interaction` |
| professional-cartoon-physics | `professional-2d-animation-physics` (exists) + the material table in `PHYSICS_RULES.md` |
| procedural-environment-and-art-direction | **NEW** `procedural-environment-and-art-direction` |
| cinematic-storytelling-and-camera | `cinematic-storytelling-and-comedy` + `cinematic-camera-and-composition` (exist) |
| animation-qa-and-self-correction | `animation-quality-assurance-and-self-correction` (exists; strict mode added) |

The orchestration is `pip-grim-production-workflow` (updated with the two new skills).

## 6. Roadmap (priority order)
| # | Item | Status |
|---|---|---|
| 1 | Contact-aware boxes + strict QA + new set | **done in episode 26 and checked** |
| 2 | Move the remaining hand-drawn props of new episodes onto `hold` / `defineProp` with grip points; add a contact check for them | next |
| 3 | `shot-repeat` and camera-bounds checks; motion-scan script (`render/motion.py`) into `report.py` | next |
| 4 | Set variation parameters (palette, time of day, layout seed) + catalog usage log | next |
| 5 | Story novelty check (SERIES.md keywords, set, climax type) before a beat sheet | next |
| 6 | Ambient sound bed per set (shop hum, birds, wind) in `synth.py` | later |
| 7 | Test scenes: stacking, drag vs yank, topple, materials (`episodes/_tests/contact`) | later |

## 7. Implemented and checked in this stage (episode 26 "Grim vs the Box Tower")
**Checks run**
- Strict QA: 0 critical, 0 major. Before the fixes it found 14, then 8 majors: tiny characters in a two-shot, Pip cropped for 1–2 s in three shots, cart grip jitter.
- Report: decode clean, −14.5 LUFS, hook 1.72x, ending 0.74x.
- Stills and frames from the final file.

**Simulation results**
- Fast yanks: the tower drops intact.
- Slow drag: friction carries the tower.
- Topple: the column falls onto Grim. Two boxes come to rest on his head, then a third is stacked on them, and they ride along with him.
- Every grip is under 30 px. The `grip-gap` list is empty.

**Bugs found and fixed during the stage**
- Fast pulls dragged the stack along; fixed with the slip speed rule and a smoothed hand speed.
- Falling boxes passed through each other; fixed with falling-stack contact.
- Held boxes were invisible; fixed in the hold hook.
- A staircase floor pattern; fixed.

**Still open (C)**
- Grim slides through two boxes lying on the floor at 28.0–28.4 s (characters are not obstacles for resting boxes).
- The first 0.25 s: the box rises from the chest to overhead while the hands blend in.
- Weakest windows: 3–5 s (0.48x), 15–17 s (0.46x), 29–31 s (0.53x).
