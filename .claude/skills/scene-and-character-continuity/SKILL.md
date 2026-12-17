---
name: scene-and-character-continuity
description: Use when building or editing a Pip & Grim episode in cartoon-engine to keep characters, props and sets consistent from frame to frame and shot to shot - positions, facing, held items, damage and mess states, surfaces, hidden/visible states, and teleport-free movement. Also use when QA reports teleport, prop-teleport, floating or overlap, or a still shows something that changed without a cause.
---

# Scene and character continuity (Pip & Grim)

## The character model (never changes)
Only `cartoon-engine/engine/characters.js` draws Pip and Grim. `SPEC` holds identity: Pip R 95, golden gradient,
brown iris, cowlick; Grim R 90, red-black, amber iris, horns, flame tuft, red aura (`RIG.aura`). Size changes only
through the camera or a deliberate, motivated `scale` (shrink ray, perspective far away), never to "fit a shot".
Never recolour them for a grade or a set: light tints only (soft-light ≤ 0.1).

## Why continuity holds in this engine — and how it breaks
- **Track cursors chain moves**: every verb starts where the previous one ended (`this.x, this.y`), so a teleport
  can only come from `teleport()`, `placeAt()`, a `path` whose first sample is not the current position, or a
  `set({hidden})` window.
  - A `path(d, fn)` must start at the cursor: read `const x0 = tr.x, y0 = tr.y` first and blend from it
    (`lerp(x0, target, E.o(seg(t, t0, t0 + 0.3)))`). Journey to the Core: a worm-yank path started 862 px away and
    a cart flight started 272 px off because the ride offset was rotated in one segment and not the next.
  - `ride(tr, kt, …)` offsets must be expressed the same way (rotated or not) in the following path.
  - `at(t)` cannot move backward; use `AT(tr, t, fn)` / `set(o, t)` with explicit times for reactions out of order
    (heat-wave hit this three times).
- **Hidden windows**: a character hidden during an off-screen move must reappear where the story says (a hole, a
  door) and the reappearance should be on a cut or inside an effect (puff, splash).
- **Held items**: `grab / throw / catch / drop / place` keep props in the hand. A scripted `item()` swap must be
  explained on screen (put down, eaten, broken). After a throw, the hand must be empty.
- **State props** (cracks, mess, damage, paint, a melted popsicle): drive them from a time-keyed state (`kf`, Kt
  `set/get`), never from the shot. Once broken, broken in every later shot; a state can only reset with a visible
  cause.
- **Facing**: moves face their direction (`_facing`); after a stop, set `.face()` toward the next target so the
  next shot doesn't flip without reason.
- **Surfaces**: what a character stands on (`on`) must exist in that frame (a raft that already sailed, a plate that
  rotated away). Journey to the Core: the raft passed through Grim until it waited for his pop.

## Shot-to-shot rules
- **180° rule**: keep Pip and Grim on the same screen sides across a cut unless the camera visibly travels around.
- **Screen direction**: a chase that goes left→right keeps going left→right after a cut.
- **Eyelines across a cut**: if Pip looks screen-right at Grim, Grim's next close-up looks screen-left.
- **Set geography**: props keep their world x between shots; check a wide shot after any set change.
- **Hard cuts** go in `CUTS` (framing.js builds them from shots without `ease`); position jumps are allowed only on a
  cut, and still need a story reason.

## Tools
- `node cartoon-engine/render/qa.js cartoon-engine/episodes/<slug>`: `teleport` (critical, > 140 px/frame),
  `prop-teleport` (> 220 px), `floating`/`sunk`, `overlap`, `prop-floating`, `grab-reach`.
- Print positions at any time without rendering: in a Playwright page, `evalChar(id, t)`, `TRACKS[id].posAt(t)`,
  `propState(id, t)` (see the QA skill's `scripts/audit.js` for a template).
- Stills straddling each cut: `t_cut − 1/60` and `t_cut + 1/60` side by side: same characters, same props, same
  states, sides kept.

## Checklist
- [ ] QA: 0 teleport / prop-teleport, or each one is on a cut with a story reason in `QA.ignore`.
- [ ] Every `path`, `ride`, `teleport` and hidden window starts/ends at the real current position.
- [ ] Held props, mess and damage carry over every cut.
- [ ] Facing and eyelines agree across cuts.

## After the episode
Log any continuity break and its cause in `cartoon-engine/learning/animation_lessons.md`; if it was a new kind of
break, add it to "how it breaks" above.
