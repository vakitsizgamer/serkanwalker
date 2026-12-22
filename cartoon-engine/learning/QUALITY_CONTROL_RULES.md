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
