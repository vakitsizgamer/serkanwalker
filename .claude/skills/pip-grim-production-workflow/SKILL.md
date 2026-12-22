---
name: pip-grim-production-workflow
description: Use at the start of any Pip & Grim episode work in cartoon-engine (new episode, long video, rework, or fixing a rendered video) - the central production workflow that says which of the six Pip & Grim animation skills to activate at each stage, in order, and what must be true before moving on.
---

# Pip & Grim production workflow

The detailed rules live in `cartoon-engine/CLAUDE.md` (format, set look, publishing, YouTube text). This file says
**when** to use each skill. Read `cartoon-engine/learning/animation_lessons.md`, `style_selection_rules.md` and the
last entries of `production_history.json` first.

| Stage | Activate | Gate before the next stage |
|---|---|---|
| 1. Idea and beat sheet | `cinematic-storytelling-and-comedy` | beat sheet with times; every escalation a new visual idea; backfire from Grim's scheme; one open question |
| 2. Set and props | `procedural-environment-and-art-direction` + CLAUDE.md "Set look" + `style_selection_rules.md` | a still next to a Heat Wave still: at least as colourful and full; no screen-edge foreground |
| 3. Blocking (tracks, moves) | `professional-2d-animation-physics` + `scene-and-character-continuity` + `contact-aware-object-interaction` (any handled object) | QA: 0 teleport, 0 floating/sunk; moves chain; surfaces declared |
| 4. Acting pass | `character-acting-and-eye-direction` | audit: every reaction has a target; face and eyes agree; expressions held ≥ 0.6 s |
| 5. Camera | `cinematic-camera-and-composition` | QA: 0 camera-jump; contact sheet: faces readable at 25 % size |
| 6. Sound | CLAUDE.md step 4 | every cue synthesises; impacts and cues within 0.12 s |
| 7. Pre-render QA (`window.QA.strict = true` from episode 26) | `animation-quality-assurance-and-self-correction` | 0 critical, 0 major (or each ignored with a reason); stills checked |
| 8. Render + report | same | format, decode, loudness ≈ −14 LUFS; weakest windows read |
| 9. Frame inspection + fixes | same (plus the skill for the defect's area) | each defect fixed in the smallest place, re-rendered with `patch.sh`, re-checked in new frames |
| 10. Publish | CLAUDE.md step 6 | video sent (never committed); title/description/tags/TikTok pasted; SERIES.md updated |
| 11. Learn | QA skill "Self-improvement" | history, lessons, engine notes updated; any reusable rule written back into the relevant skill |

Fixing a reported problem in an existing video: start at stage 9 with the skill for that area (eyes → acting;
weight/landing → physics; jumps/props/sides → continuity; framing → camera; pacing/joke → storytelling), then 11.

Global rules (all stages): never redesign Pip or Grim (`SPEC` in `engine/characters.js`); 1080x1920 at 60 fps unless the
user asks for a long 16:9 video; no dialogue; no unnecessary dependencies; no destructive or engine-wide change
without explaining it to the user first; old episodes must keep rendering unchanged (new engine features opt-in).
