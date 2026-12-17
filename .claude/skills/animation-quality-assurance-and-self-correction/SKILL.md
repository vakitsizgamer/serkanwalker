---
name: animation-quality-assurance-and-self-correction
description: Use before and after every Pip & Grim render in cartoon-engine - automated QA, acting/motion audit, frame-by-frame inspection of the rendered video, locating each defect by timestamp and character, fixing the smallest possible part, re-rendering only the affected chunks and verifying the fix in the new render, then recording the lesson. Also use when the user reports something wrong in a video.
---

# Animation QA and self-correction (Pip & Grim)

**Never call a problem fixed until you have seen it fixed in a new render or still, and say what you checked.**

## Tools (all exist; paths from the repo root)
| Step | Command | Finds |
|---|---|---|
| State QA | `node cartoon-engine/render/qa.js cartoon-engine/episodes/<slug>` | teleport, floating/sunk, camera-jump, grab-reach, prop-floating, cropped/offscreen, overlap, dead air, frozen, repetitive, sound/impact sync, weak hook/ending |
| Acting + motion audit | runs inside `qa.js` (engine upgrade E; skip with `--no-acting`), or alone: `node cartoon-engine/render/audit.js cartoon-engine/episodes/<slug>` (the skill's `scripts/audit.js` wraps it) | gaze-none and hand-jitter (> 35 px/frame) = major; gaze-away, gaze-offframe, gaze-snap, body-jitter = minor |
| Stills from state | `node cartoon-engine/render/render.js cartoon-engine/episodes/<slug> stills out/<dir> t1 t2 …` + `python3 cartoon-engine/render/contact.py out/<dir> out/<sheet>.jpg 6` | look before rendering |
| Full render | `cartoon-engine/render/render_all.sh episodes/<slug> out/<slug>.mp4` (run from `cartoon-engine/`) | ~4 s chunks in `out/chunks/<slug>/` |
| Report | `python3 cartoon-engine/render/report.py out/<slug>.mp4 episodes/<slug>` | format, decode, loudness, frozen/black runs, pacing graph, weakest windows, QA |
| Frames from the video | `.claude/skills/animation-quality-assurance-and-self-correction/scripts/frames.sh <mp4> <dir> t1 t2 …` or `--strip t n step` | what the viewer really sees, frame by frame |
| Partial re-render | `cartoon-engine/render/patch.sh episodes/<slug> out/<slug>.mp4 t0 t1` | re-renders only the chunks touching t0–t1 |

Long 16:9 episodes with an intro: QA and audit use **story time**, the video uses **video time** (Journey to the
Core: video = story + 22 s). Convert before pulling frames.

## The loop
1. **Before rendering**: QA + audit. Fix every critical and major issue; judge each audit item (fix, or add a
   `QA.ignore` entry with a one-line reason). Stills at every beat on a contact sheet.
2. **Render**, then the report. Read the weakest windows and the QA section.
3. **Inspect the video**: frames at every beat, a `--strip` through every impact, jump and expression change,
   and frames around every cut (t − 1/60, t + 1/60). For each frame, check:
   - eyes on the right target, face and eyes agree, expression matches the moment;
   - no clipping (a character through a prop, wall or the other character), nothing hiding a face;
   - contact: feet on the surface, held props in the hand;
   - motion: squash on landing frames, no one-frame pops, no jitter;
   - continuity across cuts; camera framing readable at phone size;
   - sound lands on the impact frame (report + listen to the cue list around it).
4. **Write the defect precisely**: `t (video) / t (story) – character – expected – seen – likely cause (file:line)`.
5. **Smallest fix**: change one value, one key time, one `look`, one shot — not a rewrite. Prefer changing episode
   files over engine files. Do not touch other episodes. Explain any engine change before making it.
6. **Re-verify**: re-run QA + audit (the count for that check must drop), re-render only the affected range with
   `patch.sh`, pull the same frames from the new video, and compare old vs new side by side.
7. **Report honestly** to the user: what was wrong, what changed, what you checked, what is still weak.
8. **Learn** (see below).

## Severity guide
- Critical: teleports, page errors, broken format (fps/resolution), audio/video desync.
- Major: wrong gaze on a key reaction, floating/sunk character, camera jump, a face hidden in a reaction, a prop
  leaving the hand, weak hook or ending.
- Minor: brief side-eye, a crop at the frame edge during a fast move, small jitter.

## Self-improvement (after every episode)
- Append the episode to `cartoon-engine/learning/production_history.json`: QA and audit counts, report numbers,
  problems, root causes, fixes, failed attempts, user feedback.
- Add reusable lessons to `cartoon-engine/learning/animation_lessons.md`, engine changes to
  `learning/engine_improvements.md`.
- If a lesson is reusable, edit the relevant skill in `.claude/skills/` in the same commit (a rule, a number, a
  recipe). Before starting a new episode, read the lessons and do not repeat a documented mistake without a reason
  written in the code.
- Never record an improvement that was not checked in a still, the QA/audit output or the report.
