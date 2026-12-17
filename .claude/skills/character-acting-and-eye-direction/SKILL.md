---
name: character-acting-and-eye-direction
description: Use when writing or fixing Pip & Grim character acting in cartoon-engine episodes - where a character looks (look targets, faceX), which expression plays when, blinks, takes, eyebrow and mouth timing, and reactions to an object or the other character. Also use when a still or audit shows unfocused, wrong-way or contradictory eyes.
---

# Character acting and eye direction (Pip & Grim)

The characters are drawn only by the rig in `cartoon-engine/engine/characters.js`. Never change `SPEC` (colours,
`R`, eye size/position, iris colours, brows), never add new body parts. New expressions may be added to `EXPR`
(same fields), and only after the user agrees, because every episode shares that table.

## How the eyes really work in this engine
- A character's state comes from its track (`engine/actions.js`). `.look(target)` sets `lookAt`:
  - a track id string (`'grim'`, `'pip'`) → the eyes follow that character's head (`posAt(t).y - R`) every frame;
  - an array `[wx, wy]` in **world** coordinates → a fixed point;
  - `'prop:<id>'` (e.g. `.look('prop:ball')`) → the eyes follow a moving prop every frame (a held prop is aimed at the
    holder's front hand from the holder's raw position, so two characters can watch each other's ball without
    recursion). Use it for anything flying, rolling or carried.  (Engine upgrade A, kept after episode 20.)
  - `.look(null)` clears it → pupils centre on the camera (a stare). Use that only for a deliberate "look at camera".
- `evalChar` turns the target into `lx, ly` ∈ [-1, 1] from an eye origin `(x + faceX·R·0.3, y − R)`. Both pupils get
  the same offset (no vergence), so the rig can't cross eyes: "crossed" or "unfocused" in a render always means a
  wrong target, a target too close (inside ~120 px the offset shrinks toward centre), or pupils fighting `faceX`.
- `set({ faceLook: true })` (on in the template; engine upgrade B): the face turns toward the look target, averaged
  over the last 0.2 s so it eases instead of flipping. With it, face and eyes agree automatically; turn it off with
  `set({ faceLook: undefined })` for a deliberate side-eye.
- `faceX` (±0.35 from `.face(dir)`) turns the whole face; `faceY` tilts it up/down. **Face and eyes must agree**:
  if `lx` points left, `faceX` must be ≤ 0, unless a side-eye is intended (then keep it short, ≤ 0.6 s, and say so in
  a comment).
- With `RIG.acting = true` (`engine/acting.js`): look lag with overshoot (≈0.1 s), tiny idle saccades (±0.11),
  irregular blinks plus a blink on every expression change and every impact ≥ 0.25, a body "take" on each expression
  change, posture per expression. Do not add your own blinks or takes on top; use `noLookLag`, `noTake` only for
  a deliberate snap.

## Rules for every beat
1. **Every reaction has a target.** For shock, scared, laugh, angry, evil, excited, confused, determined, set a
   `look` at the cause (the other character, the prop, the impact point) at least 0.15 s before the expression starts
   (eyes lead, then face, then body). Exception: closed-eye expressions (`joy`, `laugh`, `chew`, `strain`, `sleep`).
2. **Look at the real thing.** Aim at the head of a character (track id), the centre of a prop (`propState(id,t)`),
   or the contact point of an impact. Never a hard-coded point left over from an older layout: after moving a set
   piece, re-check every `look([x, y])` near it.
3. **The target must be on screen** or just leaving it. If the cause is off-screen on purpose (a sound, something
   coming), keep it under ~1 s and follow with a shot that reveals it.
4. **Order of a reaction** (cartoon take): eyes (0 s) → brows/expression (+0.05–0.1 s) → body take (acting.js does it)
   → hands (`.hands(pose, 0.15–0.25)`) → voice (`.vo`) on or just after the expression.
5. **Expression changes need a reason** (a cue, an impact, a look). Avoid more than one change per 0.4 s except in a
   panic run; hold a strong expression ≥ 0.6 s so it reads on a phone.
6. **Identity:** Pip reacts sweet/clever (`happy, excited, touched, confused, determined, shock`), Grim smug/angry
   (`evil, tongue, angry, laugh, scared` when it backfires). Grim's `rage` raises the aura glow.
7. **Hands support the eyes:** point/reach toward the same target (`hands([[...],[...]], ramp)` in R units).

## Patterns (copy)
```js
// Grim notices Pip's cake: eyes first, then the grin and a rub of the hands
G.at(t0).look('pip').wait(0.12).expr('evil').hands([[-0.5, 0.1], [0.5, 0.1]], 0.2).vo('laugh', { n: 2 });
// Pip watches a thrown prop land: aim at where it will stop
const rest = predictRest('ball'); P.at(tThrow).look([rest.x, rest.y]).face(rest.x > P.x ? 1 : -1);
// the face turns with the eyes
P.at(t).face(-1).look('grim');
```

## Check before rendering
- `node .claude/skills/animation-quality-assurance-and-self-correction/scripts/audit.js cartoon-engine/episodes/<slug>`
  lists `gaze-none`, `gaze-away` (face vs eyes), `gaze-offframe`, `gaze-snap`. Fix each or add a `QA.ignore`
  entry with a reason. Then look at a close still of each reaction (`render/render.js … stills`).
- Measured baseline (Thin Ice, Vending Machine): 16–25 face-vs-eyes ranges and 9–13 off-frame gaze ranges per
  episode, e.g. Thin Ice 6.5 s: Pip's eyes go up-right to an off-screen point while the snowballs pile up on his
  left. New episodes should get these near zero.

## After the episode
Add any new acting lesson to `cartoon-engine/learning/animation_lessons.md` (section "Hands and acting"), and if a
rule here turned out wrong or incomplete, update this file in the same commit.
