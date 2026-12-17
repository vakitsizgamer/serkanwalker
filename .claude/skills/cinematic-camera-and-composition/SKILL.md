---
name: cinematic-camera-and-composition
description: Use when setting up or fixing the camera in a Pip & Grim cartoon-engine episode - shot lists with shots(), framing sizes, follow and lead, eased glides vs hard cuts, close-ups for reactions, wide shots for geography, shakes and punches, and vertical 1080x1920 composition. Also use when QA reports camera-jump, cropped or offscreen, or stills show tiny, hidden or badly placed characters.
---

# Cinematic camera and composition (Pip & Grim)

Format: **1080x1920 vertical** for Shorts (default). 1920x1080 only for long episodes the user asks for
(`window.FRAME_W/FRAME_H` in index.html; see `episodes/garden-30-days`, `episodes/journey-to-core`).

## The camera system (`cartoon-engine/engine/framing.js`)
```js
const SHOT = shots([
  { t: 0,   on: ['pip'], size: 'close', follow: 0.12 },                   // hook
  { t: 2.4, on: ['pip', 'grim'], props: ['ball'], size: 'medium', ease: 0.8 },   // glide, no cut
  { t: 9,   pts: t => [[vac(t).x, LANE - 40]], on: ['grim'], size: 'wide', follow: 0.4, lead: 0.3 },
  { t: 20,  x: 900, y: 1300, z: 1.2 },                                    // manual
], { end: T_END });
const cam = SHOT.cam, CUTS = SHOT.cuts;
```
- `size`: `close` ≈ 30 % of frame height per character, `medium` 21 %, `wide` 14 %, `extreme` 42 %, or a number.
- `follow` = seconds of lag; `lead` = look-ahead; `ease` = glide seconds from the previous shot (no CUTS entry);
  `curve` = glide easing; `push` = slow zoom-in; `at: [fx, fy]` = where the subjects sit (default [0.5, 0.56]).
- A shot without `ease` is a hard cut and is added to `CUTS` (motion blur and QA respect it).
- Accents: `addShake(t, amp, dur, angle)`, `camPunch(t, 0.08)`.
- Rate limiting: `episodes/journey-to-core/s9_render.js` wraps `SHOT.cam` in a table that limits motion to ~90
  screen px per frame except at CUTS. That cleared all 19 camera-jump warnings there. Copy it into a new episode
  when glides between distant subjects are unavoidable.

## Shot choice
| Beat | Shot |
|---|---|
| Hook | close or medium on the moving thing, camera already moving (whip-follow `follow` 0.6–0.8 worked: Thin Ice hook 2.0x) |
| Setup / geography | one wide shot (both characters + the key prop) for ≥ 1 s, early |
| Reaction, emotion | close on the face, eyes in the upper third (`at: [0.5, 0.5]`), hold ≥ 0.6 s |
| Action across the set | medium with `follow` + `lead` on the mover; the other character can sit at the frame edge |
| Impact | punch-in (`camPunch`) + directional `addShake` along the hit |
| Backfire / payoff | medium-wide so cause and victim are both in frame, then close on Grim's face |

## Vertical composition rules (1080x1920)
- Characters fill the frame: a single character ≥ 20 % of frame height except deliberate wides. Wide two-shots
  with characters far apart leave them tiny: follow the one who moves.
- The eyes of the main character sit between 35 % and 55 % of the height; the top ~12 % and bottom ~10 % are covered by
  the Shorts UI. Nothing important there.
- Keep arcs < ~500 px or the framing zooms out until characters are tiny; cut instead.
- A prop or set piece must never cover a face in a reaction shot (Lemonade: the pitcher at 0.85 scale hid Pip).
- Leave look-room: a character looking right sits left of centre (`at: [0.42, 0.56]`).

## Movement rules
- Prefer travelling camera + eased glides (the user's taste: energetic, few hard cuts), but a glide between two
  different subjects far apart is a jump: use `ease` ≥ 0.8 s, lower `follow`, or a hard cut.
- `follow` on a bouncing/hopping character in a close shot jitters: `follow` ≤ 0.12 or frame a fixed `pts`.
- Follow lag samples the subject in the past: if the subject jumps (re-emerges from another hole, respawns), clamp
  the sampled time to after the jump (Journey to the Core worm shots: 1635 px jump fixed this way).
- Cut on action (mid-jump, at impact) rather than on stillness; never cut during a reaction take.

## Checks
- `node cartoon-engine/render/qa.js …`: `camera-jump` (> 120 screen px/frame without CUTS), `cropped`, `offscreen`.
- Stills at every shot start, mid-glide and every impact; a contact sheet
  (`python3 cartoon-engine/render/contact.py out/<dir> out/<sheet>.jpg 6`): faces readable, no tiny wides, nothing hidden.
- Phone test: look at the sheet scaled to 25 %: can you tell who feels what?

## After the episode
Add new framing lessons to `cartoon-engine/learning/animation_lessons.md` ("Staging and camera") and update the
shot table here.
