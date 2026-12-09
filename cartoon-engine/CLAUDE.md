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
  The pattern that works: Grim strikes → Pip's first answer fails → each side escalates with a bigger gadget →
  Grim's biggest move backfires on himself → Pip gets a clever last laugh → a final tiny gag on Grim.
- Copyright: our own characters and stories only. Genre conventions are fine; never recreate another show's
  characters, gags or sets (this includes the reference videos the user supplied).

## Making an episode
1. Pick an idea (see `SERIES.md`), write the beat sheet with times, then `./render/new_episode.sh <slug> "<Title>"`.
2. Write `episodes/<slug>/story.js`. Copy patterns from `episodes/snowball-war/story.js`, the most advanced one:
   `pipBase/grimBase(t)` return pure state, `*_EXPR` and `*_IMP` lists, `cam(t)` with `CUTS`, `addShake`,
   `cue(t, sfxName)` next to the motion that causes it, `MUSIC` sections, `renderBlurred` motion blur.
   New sets and props go in a new `engine/<set>.js` (load it in the episode's `index.html`).
   Check `for f in engine/*.js` for duplicate function names before adding one: scripts share one global scope.
3. QA with stills before any full render:
   `node render/render.js episodes/<slug> stills out/<slug> 0.5 1.5 3 ...` then
   `python3 render/contact.py out/<slug> out/<slug>_sheet.jpg 6`, and look at the sheet. Check: characters
   readable and on screen, no teleports between frames, props attached to hands, nothing hidden behind
   something else, wide shots not mostly empty.
4. New sounds go in `audio/synth.py` (`sfx(name)`); check every cue name synthesises before rendering.
5. `./render/render_all.sh episodes/<slug> out/<slug>.mp4` (3–25 min at 60 fps; heavy blur effects such as the gift-box set take the longest), then verify: ffprobe
   (1080x1920, 60/1), `ffmpeg -v error -i out/<slug>.mp4 -f null -` decodes cleanly, loudness with ebur128,
   no frozen runs, and look at frames pulled from the final file.
6. Copy to `videolar/Pip_ve_Grim_<Name>.mp4`, fill in `episodes/<slug>/youtube.md` (3 title options with
   `#shorts`, description ending with "Team Pip or Team Grim?" + subscribe line + hashtags, tags under 500
   characters), add the episode to `SERIES.md`, commit, push, and send the video to the user.
   In the same reply, also paste the episode's title options, description and tags into the chat as
   separate code blocks, so the user can copy them (the user asked for this).

## Useful facts
- Everything is a function of time, so `FPS` (engine/core.js) only sets sampling density.
- `evalChar` samples the base function at t ± 1/60 and t − 0.12 for drag; a base function must not call the
  other character's base function within the same time window (infinite recursion).
- `kf` keys with equal times make a hard cut. `arc(t, t0, t1, x0, y0, x1, y1, h)` returns `{x, y, k}`.
- Sets: kitchen + garden/pool (`engine/backgrounds.js`, lane 1600), snowy yard (`engine/winter.js`, lane 1470).
- Channel art: `node branding/render.js` (profile photo and banner, see README).
