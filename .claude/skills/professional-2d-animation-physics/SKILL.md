---
name: professional-2d-animation-physics
description: Use when animating Pip & Grim movement in cartoon-engine - jumps, hops, runs, falls, slides, knockbacks, collisions, thrown props, squash and stretch, landings, and surfaces such as ice, water, snow, mud or lava. Also use when a render looks floaty, weightless, jittery, sunk into the floor or physically inconsistent.
---

# Professional 2D animation physics (Pip & Grim)

Everything is a pure function of time. Motion comes from track verbs (`cartoon-engine/engine/actions.js`),
scripted `path`s, props (`engine/objects.js`), and precomputed sims (`engine/physics.js`). The rig adds squash from
`impacts`, air stretch and follow-through (`engine/characters.js`, smoothed by `engine/acting.js`).

## What the engine already does (use it, don't duplicate it)
| Verb | Physics built in |
|---|---|
| `hopTo(x, {n, h, stride, d})` | crouch anticipation, n parabolic hops, landing squash per hop, step cues |
| `walkTo`, `run(x)` | flatter, longer strides; `run` leans via acting.js |
| `jumpTo(x, y, {h, big, on})` | crouch (bigger with `big`), parabola `arc()` (true constant-gravity shape), landing squash + cue |
| `fall(x, y, {g})` | gravity drop, default g = 2800 px/s², stretch while falling, landing squash |
| `knockback(dx, {h, bounces, spin, dizzy})` | hit squash, tumble in whole turns, 2 decaying bounces, settles on `lane` |
| `slide(x, {backwards, lean})` | ease-out deceleration, leans back, squashed, scrape cue, `slide` event for dust |
| `tumble(dx, {turns, bounces})` | rolling with shrinking bounces |
| `push(prop, x)` | lean, braced hands, tiny effort jitter, scrape cues; the prop follows |
| `throw / catch / drop / place` | props fly on arcs; `predictRest(id)` tells where they stop |
| `simBodies({ground, bodies})` | bouncing/rolling/colliding circles with restitution `e`, friction `mu`; `SIM.events` for cues |
| `hitStop(t, 0.08)`, `impactFrame`, `camPunch`, `addShake(t, amp, dur, angle)` | impact accents (timing.js, camera) |

Profiles (`PROFILES` in actions.js): Pip is lighter and quicker (hopH 1.1, speed 1.08); Grim heavier (hopH 0.85,
crouch 0.17, land 0.3, `heavy` → thud). Keep that difference: Grim lands harder and starts slower.

## Gravity: keep it consistent
- A parabola of height h over duration d implies g = 8h / d².
- **Set `PHYS.g = 3000` at the top of every new episode** (the template does; engine upgrade C, kept after episode 20):
  `jumpTo`, `knockback` legs and `fall` then all use one gravity (d = √(8h/g)). Without it (old episodes) `jumpTo`'s
  default `0.42 + √h·0.018` gives g ≈ 3200 for h 176 but ≈ 5500 for h 440, and `fall()` uses 2800.
- Remember `jumpTo` multiplies h by the character's `hopH` (Pip 1.1, Grim 0.85): to get a real apex height H pass
  `h: H / hopH`. Plan timing with `jd(H) = √(8H/g)`; the apex is at the middle of the air time (after the antic).
- Small hops (`hopTo`) are snappy skips by design (very high implied g); don't use them for real airtime.
- Anything thrown, falling or bouncing in one shot uses the same g. A prop in a `propPath` should use
  `y = y0 + v0·t + ½·g·t²`, not an ease curve. `episodes/hoop-shot/story.js` has reusable helpers: `lob(p0, p1, h)`,
  `lobD(p0, p1, d)` (solve the arc for a duration), `chain(t0, from, legs)` + `regChain` (lob / line / fall / roll /
  hold / fn legs, bounce cues, blended from the real hand), `handEst` (plan a hand point before the tracks are built).
- Blocks, catches and swats are planned backwards: take the ball point at the contact time, then place the other
  character's apex (hand pose included) exactly there.

## The four beats of every physical action
1. **Anticipation**: crouch opposite to the move (built into hop/jump; add `.wait(0.1)` + `expr` before big ones; for a
   throw, pull the hand back first with `.hands(...)`).
2. **Action**: fast, on an arc; stretch along the motion only while airborne (`air: true` in a custom path).
3. **Contact**: landing squash (`impact(amount)` or the verb's own), a cue on the same frame, dust if hard.
4. **Follow-through / settle**: hands drag and settle (acting.js), a small bounce or wobble, then a hold ≥ 0.3 s.

## Contact and ground
- Feet sit on the contact point `y`. On the floor, `y = LANE` (or the set's lane); on anything raised, land with
  `jumpTo(x, y, { on: 'name' })` and declare `window.QA.surfaces` so QA doesn't call it floating.
- A custom `path` must set `air: true` while off the ground, or QA flags floating and the rig won't stretch.
- A track that starts on a raised surface needs `lane: LANE` so a later knockback lands on the floor.
- No sliding feet: during a `push` or `slide` the x speed must match the surface (ice: long `slide`, low lean, no
  steps; mud: short slide, heavy squash; snow: sink 10–20 px with `y` and add puffs).

## Environment recipes (from shipped episodes)
- **Ice** (Thin Ice, ep 18): skating = `slide` with `lean 0.15`; slips = `slide({ backwards })` + `knockback` with
  small h; cracks grow with each impact (cause → effect), creak cue before the break.
- **Water / lava** (Journey to the Core): clip the character at the surface line and draw the front lip over him;
  bob with `sin(t·3)·6`; a splash on entry; buoyancy = slow decelerating rise, never instant.
- **Snow** (snowball war): softer landings (impact 0.15–0.2), puff particles, short sinking.
- **Collisions** between characters: the lighter one (Pip) flies farther; use `knockback` on both with dx ratio
  ≈ 1.4 : 1 and the same start time; cue `bonk` / `thud`.

## Checks
- `node cartoon-engine/render/qa.js cartoon-engine/episodes/<slug>`: teleport, floating, sunk, prop-floating,
  silent-impact, sfx-no-impact must be clean (or ignored with a reason).
- `node .claude/skills/animation-quality-assurance-and-self-correction/scripts/audit.js cartoon-engine/episodes/<slug>`:
  `hand-jitter` (> 35 px per frame relative to the body) and `body-jitter` (vibration).
- A still strip of the action at 1/30 s steps (`render.js … stills` at t, t+0.033 …) through takeoff and landing:
  squash on the landing frame, stretch only in the air, no one-frame pops.

## After the episode
Record what read well or badly in `cartoon-engine/learning/animation_lessons.md` and update this skill if a recipe
or a number changed.
