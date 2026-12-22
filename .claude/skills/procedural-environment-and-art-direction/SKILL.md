---
name: procedural-environment-and-art-direction
description: Use when choosing or building the set for a new Pip & Grim episode in cartoon-engine, when a video looks like a previous one, or when colour, lighting or depth feels flat. Covers the environment catalog, the rotation rule, set planes, palettes and per-episode variation.
---

# Procedural environment and art direction (Pip & Grim)

## Purpose
Each video gets its own place and visual identity, in the approved vivid style (CLAUDE.md "Set look"):
- a saturated patterned backdrop;
- a lower band;
- props at several heights;
- a rich floor;
- depth from parallax planes only. **No** blurred screen-edge foreground objects; grades are light tints only.

## When to activate
- Stage 2 of every episode (set and props).
- When a report or the user says the scenery repeats.

## Workflow
1. Read `cartoon-engine/learning/ENVIRONMENT_CATALOG.md`.
2. **Rotation rule:** do not reuse a set used in either of the last 3 episodes. Prefer categories not yet built (see the catalog's wish list).
3. **Reuse assets, not compositions.** Reuse a set file's drawing functions, but change at least two of: palette, time of day, prop layout seed, camera side, weather.
4. A new set goes in `engine/<set>.js` with its own prefix (check `grep` for name clashes; one global scope). It must provide:
   - a back plane (parallax 0.3–0.4);
   - a mid plane (0.7–0.8);
   - a world-space floor at the lane;
   - 2–4 interactive props with known surfaces (declare them in `window.QA.surfaces`).
5. **Palette:** pick one dominant backdrop hue that no recent episode used, a contrasting accent, and warm product/prop colours. Pip (gold) and Grim (dark red) must stand out. Avoid a gold backdrop behind Pip and a deep red backdrop behind Grim.
6. Add the set to the catalog (id, file, lane, palette, props, episodes used).

## Failure modes seen
- Three park episodes in a row (23–25).
- A staircase floor pattern from rows of different widths (market.js, fixed: use one tile width per row).
- An ice shell hid Grim's identity colour (keep overlays on characters ≤ 30 % opacity).
- The camera showed the top edge of a set (clamp the camera to the set bounds).

## Validation checklist
- [ ] A still next to a Heat Wave still at the same shot size: at least as colourful and full.
- [ ] Characters separate clearly from the backdrop.
- [ ] No set edge visible in any shot.
- [ ] Catalog updated.
