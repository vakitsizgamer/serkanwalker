# Quality control rules (from episode 26)

**Gate.** New episodes set `window.QA.strict = true`. A render may start only at **0 critical, 0 major**. Every ignore needs a reason written next to it.

**Strict QA majors**
- `tiny`: a character under 230 px tall on screen for 1 s or more.
- `cropped`: for 0.4 s or more.
- `grip-gap`: a take more than 30 px from the hand.
- Plus the normal majors: teleport, floating or sunk, camera-jump, prop-floating, grab-reach, hand-jitter, gaze-none, weak hook, weak ending.

**After the render**
1. Run `render/report.py`.
2. Pull frames **from the final mp4**: hook, each gag, ending.
3. Read the weakest windows. Fix in the smallest place, re-render with `patch.sh`, and inspect again.

**Never**
- Mark a defect fixed before new frames show it.
- Lower a threshold to pass.

**Motion scan for old or outside videos**
Use the grey-difference scan (scratch script in the overhaul report, method section):
- frame difference > 12 for several frames: a very fast pan;
- isolated spikes: pops.

## Floor stability gate (from the supermarket floor defect, episode 26)
Any set with a patterned floor must pass `render/floor_check.py` on the **rendered mp4** before publishing:
```
node render/floor_dump.js episodes/<slug> /tmp/f.json        # --flat for sets without window.FLOOR_MODEL
python3 render/floor_check.py out/<slug>.mp4 /tmp/f.json
```
- **What it checks.** Floor rows are mapped to the next frame (lag 1) and to 0.5 s later (lag 30) with the episode's exact camera transform. Tile colours must still match there. It also checks that the screen bottom is floor, not the backdrop showing through.
- **Masking.** Characters (their swept path over 0.7 s, shadow and dust) are masked automatically. Animated floor decals (puddles, ripples) and see-through props (carts) go in `window.FLOOR_MASK = t => [[x0, y0, x1, y1], …]` (world rects).
- **Tolerance.** The limit is 6 % mismatch per row with a ±1 px tolerance. Rows thinner than 6 px are skipped (codec blur).
- **Verified against controls.**
  - Wrong camera data: FAIL.
  - A floor drifting 40 px/s: FAIL (801 of 1875 comparisons). The lag-1 test alone passed it, which is why lag 30 exists.
  - The old flat box-tower floor: FAIL (759 of 10334 comparisons).
- **Never** blur, shake or mask the floor to pass.
