# Engine improvements log

Newest first. Each entry: what changed, why, how it was tested, and whether old episodes still render identically.

## Heat Wave (episode 12)
- `engine/heatwave.js` (new set, opt-in): sunny living room with 2.5D planes (`hwPar`, perspective `hwFloor`,
  `hwRug` in perspective, foreground plants), warm/cool grade (`hwGrade`), projected 3D fan (`hwFan`), wind and
  snow streams (`hwWind`, `hwSnow`), ice block and ice shell with cracks and shards, chest freezer with a hinged lid.
- `audio/synth.py`: new sounds `fan_whir`, `freeze`, `shatter`, `chatter`.
- Learning files (`learning/`) and the style-selection rules.
- Old episodes: none of them load `heatwave.js`; the new sounds are only added names.

## Domino Trap (episode 11)
- Acting layer `engine/acting.js` (blinks, eye darts, takes, posture, lean, idle), hand smoothing.
- New verbs `run`, `slide`, `fall`, `tumble`; `hitStop`/`warpTime`, impact frames; `simBodies`, `dominoChain`;
  `camPunch`, directional shake; lighting helpers; QA checks (frozen, repetitive, weak hook/ending);
  chunked render, `patch.sh`, `report.py`.
- Test: stills of 6 older episodes compared by md5 at 5 times each: identical.

## Ideas queued (not yet built)
- QA check for per-frame hand speed (> 35 px relative to the body) so hand snaps are caught without stills.
- QA check for foreground planes covering a character.
- A reusable "carried prop" helper (hand-anchored with pick-up/set-down blends) instead of per-episode code.
