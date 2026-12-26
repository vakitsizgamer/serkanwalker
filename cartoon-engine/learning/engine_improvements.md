# Engine improvements log

Newest first. Each entry: what changed, why, how it was tested, and whether old episodes still render identically.

## Lemonade Stand (episode 13)
- New opt-in set `engine/lemonade.js` (prefix `lm`): sunny shopping street with patterned shop fronts, tiled lower
  band, string lights, bike/hydrant/pots, perspective sidewalk tiles, gingham mats, blurred foreground; Pip's
  stand (awning, pitcher, sugar jar, salt shaker, cups, coin jar), Grim's juice machine that grows into the MEGA
  machine (hopper, pistons, pipes, gauge, lever that follows Grim's hand, safety valve), lemonade jets/pours,
  a drench overlay, and original chick customers (`lmChick`).
- `lmFront` blurs its layer once through an offscreen canvas instead of a filter on every draw call (render time
  per frame 5.3 s → 0.3 s, measured in the chunk logs).
- `audio/synth.py`: new sounds `coin`, `slurp`, `spit`, `pour`.
- Old episodes: none of them load `lemonade.js`; the sounds are only added names.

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

## Bubble Gum (episode 14)
- New set `engine/gum.js` (prefix `gm`): candy playroom with perspective ceiling (`gmBack`), checker floor
  (`gmFloor`), round rugs (`gmRug`), gumball machine with removable globe (`gmMachine`, `gmGlobe`, `gmChute`,
  `gmCrank`), gum bubble / pop / face goo / body splats / stretchy strand (`gmBubble`, `gmPop`, `gmGoo`,
  `gmSplats`, `gmStrand`), selective-3D ceiling fan drawn in two passes so a character can pass behind and in
  front of the hub (`gmFan(..., { front })`, `gmBladeTip`), pushpin, broom, wall switch.
- Fan angle precomputed by integrating the speed curve; the switch-off deceleration length is solved so the
  blade stops at a chosen angle (story.js `FAND`). Checked in stills (30.4 s, Grim stops left of the hub).

## Giant Carrot (episode 15)
- New set `engine/farm.js` (prefix `fm`): sky, sun, parallax hills with a windmill, barn, silo, coop, scarecrow,
  fence, sunflowers, hay bales, milk cans (`fmBack`); grass floor with a winding stone path, flower clumps,
  mushrooms and pebbles in floor perspective (`fmFloor`); perspective carrot patch with a wet patch (`fmPatch`);
  carrots with leaves, bites and mud (`fmCarrot`, `fmLeaves`), basket, dirt burst, mud pond, mud splash, mud on
  a face (`fmMudFace`), tractor with a hitch, seat and exhaust points and nose-dive (`fmTractor`, `fmTractorPts`),
  rope, watering can, straw bed and straw mound over a sitting character (`fmStrawBed`, `fmStraw`).
- New sounds in `audio/synth.py`: `tractor`, `carrot_pop`, `mud_splat`.

## Mystery Egg (episode 16)
- New set `engine/attic.js` (prefix `ob`): starry indigo wall, sloped ceiling, string lights, round night window with
  parallax and opening shutters, shelves, posters, telescope, armchair, plant, toy chest, Grim's gadget bench, support
  post, perspective plank floor with scattered toys, ringed space rug (`obBack`, `obFloor`, `obRug`).
- Props: glowing egg with cracks and shell halves (`obEgg`, `obShellBottom`, `obShellTop`), cradle in back/front
  passes (`obCradle`), extending scissor grabber (`obGrabber`), vortex cannon with a mini black hole, flip, bulge,
  lever, button and `inside` callback (`obCannon`, `obCannonMouth`), beanbag, loose items (`obItem`), planet mobile,
  lamp, star baby creature (`obBaby`), sparkles and hearts.
- New sounds in `audio/synth.py`: `egg_crack`, `vortex` (1 s chainable).

## Vending Machine (episode 17)
- New set `engine/arcade.js` (prefix `ac`): magenta wall with zigzag/star stencil, neon tubes and neon signs
  (`acNeon`), checker wainscot, arcade cabinets with animated screens, claw machine, prize shelf, gumball machine,
  posters, plants, perspective arcade carpet with tokens/tickets/popcorn/plush/soda cups, prize-wheel rug.
- Props: snack vending machine with tilt around either bottom corner (`acMachine`, `acMachineXform`,
  `acMachineToWorld`), coils (`acCoil`), glass/bin clip callbacks, flap, lit buttons, coin slot and return; snacks
  (`acSnack`), donut with bite marks via an even-odd clip (`acDonut`), spinning coin (`acCoin`).
- Fix: `render/patch.sh` re-rendered no chunks (the job list and the python heredoc both used stdin, so the list was
  empty). It now passes the job file as an argument; checked: "re-rendering: c000" and "c007 c008 c009" on episode 17.

## Thin Ice (episode 18)
- New set `engine/icepond.js` (prefix `ip`): twilight sky with stars, aurora ribbons and moon (parallax), hills with a
  village, pines, fence band with string lights and bunting, skate hut, lanterns, benches, sled, skis, lit pine tree,
  cocoa stall; perspective ice with light reflections, a painted snowflake ring, scratches; front snowbank with a plaid
  blanket and props (`ipBack`, `ipFloor`, `ipBank`).
- Props: growing line and star cracks with seep (`ipCrack`, `ipStar`), hole with back/front passes (`ipHole`), ice
  shards, splash, ice block, icicles, cocoa mug, marshmallow, ice pick, pogo stick (`ipPogo`, `ipPogoPegs`), mallet.

## Episode 19 (journey-to-core)
- `engine/depths.js` + `engine/depths_chars.js`: layered chambers, tunnels, pod, depth gauge, layer cards; mole, giant
  worm, salamanders, bats.
- s9 camera: precomputed rate-limited camera (≤ 90 screen px per frame, snaps at CUTS). Checked: QA camera-jump 19 → 0.
- Kt.get picks the latest key with time ≤ t, so out-of-order sets work (checked: s3 runs with AT reactions).

## Episode 20 (hoop-shot) — TRIAL features A–E in use (commit b1ba46d; revert it if the user rejects the trial)
- New set props `engine/hoops.js` (prefix `hp`): wall rail + sliding backboard with a pull cord (`hpBoard`, handle can
  follow a hand via `o.end`), rim in two halves + net (swish wobble, stretch) so a character or ball passes through,
  toy trampoline with mat sag, big floor fan with tilting head and air-stream streaks, basketball.
- New sfx `swish` (ball through the net) in `audio/synth.py`.
- Trial A `look('prop:ball')`, B `faceLook`, C `PHYS.g = 3000`, D `smoothCam(..., { maxPx: 90 })`, E acting audit
  inside `qa.js`: all used. Checked: QA 0 critical / 0 major; 0 camera-jump; gaze audit only minor items.
- User feedback on episode 20: liked → upgrades A–E kept permanently (no revert of b1ba46d). Template
  (`episodes/_template/story.js`) now sets `PHYS.g = 3000`, `faceLook: true` on both tracks and wraps the camera in
  `smoothCam`. Checked: a fresh template episode loads and passes QA (only the placeholder's weak-ending), Thin Ice
  0 critical / 0 major, Hoop Shot 0 critical / 0 major. "trial" labels removed from engine comments.

## Episode 21 (christmas-cookies)
- New prop file `engine/cookies.js` (prefix `ck`): armchair, wall shelf with a gingerbread jar and snow globe, gingerbread
  man, gift pile, pendulum clock, coffee table with a cloth, plate, cookie with bites, milk glass with a level, glass cake
  dome, candy-cane hook and line, Christmas cracker that snaps in two, paper crown, coal lump, bauble, fireplace flare,
  soot puffs and confetti. Works with `engine/xmas.js`; the fireplace can move by setting `XM.fire` before drawing.
- No engine core changes. Checked: QA 0 critical / 0 major; report: decode clean, −14.1 LUFS, hook 1.50x, ending 0.62x.

## Episode 22 (bowling-strike) — opt-in, one-off
- `engine/deep.js` (new, loaded ONLY by episodes/bowling-strike): pinhole camera `{x, y, cz}` with `DEEP.F = 1000`,
  horizon lens-shifted to `DEEP.HY`; `dTo(c, z, t)` sets a depth card's transform, `dQuad/dLine/dFloor` draw 3D polygons,
  `dPush/dFlush` depth-sort, `dFrame(x, z, S)` frames a depth plane at a given scale, `dCam2D` gives qa.js a 2D camera.
  The user asked for full 2.5D "tek seferlik": it is NOT a default and the template does not load it.
- `engine/bowling.js` (prefix `bw`): neon alley (back wall, pinsetter masks, ceiling tubes, side walls, 3 lanes with
  gutters/arrows), pins, balls, ball-return hood + rack (hood lane-side), hand dryer, sweep bar, toy ramp, bumpers, monitor.
- qa.js `camera-jump` measures the z = 0 plane and gives meaningless numbers for dolly moves; for deep.js episodes ignore it
  and check a 3D per-frame metric instead (done: peaks ~99 at the chase dolly only).
- Checked: QA 0 critical / 0 major; report decode clean, −14.3 LUFS, no frozen/black runs, hook 1.02x, ending 0.86x.

## Episode 23 (roller-coaster)
- New set file `engine/coaster.js` (prefix `cs`, loaded only by episodes/roller-coaster): `csBuildTrack` (line / turn / loop
  turtle path, tangent-continuous, `at(s)`, `curv(s)`, `findTag`), `csSimCar` (gravity, drag, chain, boosters, brakes, exact
  stop, launch), `csSeat` (rider placement), cars with lap bar (open / closed / popped), parallax park (ferris wheels, drop
  towers, tents, balloons, bunting), station, cutaway control booth with see-through window, desk with lever / dial / red
  button, trapdoor and chute, safety signal, launcher, brake fins, exit deck, cutaway tunnel mountain, cotton candy stand,
  pile, fluff puffs and fluff coat.
- No engine core changes. Checked: QA 0 critical / 0 major; report decode clean, −14.2 LUFS, hook 3.05x, ending 0.62x.

## Episode 26 (Box Tower): engine overhaul stage 1 (opt-in, old episodes unchanged)
- NEW `engine/contact.js` `boxWorld()`:
  - deterministic 240 Hz box world: grip (2-hand or 1-hand + offset), 0.08 s grip blend, carry, release with hand velocity;
  - stacking with a support test, slow drag carries the stack / fast yank slides out, rigid column topple, heads as round supports;
  - materials `MAT`; events for sound; `CONTACT_ISSUES` for QA; held boxes drawn through the rig's `hold` hook (hands over the box).
- NEW `engine/market.js` (mk): supermarket aisle set, cart, fruit stand, bucket, puddle, ripples, wet-floor sign.
- `render/qa.js`: opt-in strict mode (`--strict` or `window.QA.strict`):
  - `tiny` (< 230 px for ≥ 1 s), `cropped` ≥ 0.4 s and `grip-gap` become major;
  - reads `CONTACT_ISSUES`.
  - Without strict, output for old episodes is unchanged (checked: christmas-cookies, roller-coaster and ice-cream gave the same counts as before).
- Checked: strict QA 0/0 on episode 26; frames from the final file show the grips, the intact drops, the topple and the head stack.

## Floor stability (user report: the supermarket checker floor shifted, changed perspective and showed bands)
- **Root cause.** `mkFloor` was a flat world-space rectangle with vertical checker columns and rows that grew 1.18× in world y.
  - The shelves move with the 0.75 parallax plane, so the floor's top edge slid against the shelf base and covered the red baseboard. That is the band.
  - Rows and columns had no perspective, so every zoom or pan changed the apparent perspective.
- **Fix** (`engine/market.js`, mk set only): a world-locked ground plane.
  - `mkFloorWorld(c, L, f)` places a floor point from its lateral world coordinate L and its depth factor f (f = 1 at the lane, 0.75 at the shelf base, matching the shelf plane).
  - Tile rows are uniform in depth and tile columns are fixed in L. The grid is built once and never depends on the camera; only the camera transform moves it.
  - Rows continue to the screen bottom at any zoom.
  - `window.FLOOR_MODEL` exposes the model for QA.
  - The lane line is unchanged (f = 1 gives y = MK.ground), so characters, shadows, props and boxes keep their contact points.
- **New tools:** `render/floor_dump.js` and `render/floor_check.py` (see QUALITY_CONTROL_RULES.md).
- **Acceptance tests** (`episodes/_tests/floor-static`, `floor-pan`, story `_tests/floor/story.js`, 10 s): Pip walks, runs, jumps and carries a box; Grim pushes a cart.
  - Static camera: 9015 comparisons, 0 over the limit, 0 holes.
  - Moving camera (pan + zoom + vertical drift): 9083 comparisons, 0 over the limit, 0 holes.
  - Box Tower re-rendered: 14664 comparisons, 0 over the limit, 0 holes. Strict QA still 0/0.
- **Regression of my own, caught by the checker.** The first version of the new floor ended above the screen bottom in close shots (a dark teal band). The hole check found it and longer rows fixed it.

## Episode 27 (Red Button 1)
- NEW `engine/space.js` (sp): room box with a wall plane and floor + ceiling ground planes locked to it. A wall item that must line up with lateral position L is drawn at x = L * SP.f0.
- KNOWN ISSUE in `smoothCam` (not changed, so old episodes render the same): a cut time that falls exactly on a 1/120 s step can be missed by rounding; the camera then glides and ghosts. Workaround: add 3 ms to that cut. Check: compare `cam(c + 0.02)` with `SHOT.cam(c + 0.02)` for every cut.
- `render/floor_check.py` reports "holes" when a rug, wall or tint fills the screen bottom; look at those frames before trusting the FAIL.

## Episode 28 (Red Button 2)
- `engine/space.js` additions (Part 1 stills compared with its mp4: same picture apart from compression): `spRoom({ hatch: 0..1 })` opens the airlock at wall x 60, `spBlip` (baby alien), `spLever`, `spLeverBase`, `spStation` (exterior), `spEye({ bare: true })`.
- A non-rig creature can be a pure function (`blip(t)`: hop list, size keys, chomp list) with `PROPS.blip` + a `propState` override, so `.look('prop:blip')` works without recursion.
- A hidden teleport followed by a sudden start makes the hands snap (drag filter). Teleport right after `hide()` and start the next motion before the character is shown.

## Episode 29 (Red Button 3)
- `engine/space.js` additions (append-only): `spMum`, `spMouthRoom`, `spUvulaEnd`, `spMolar`, `spGlaze` (icing on a ball character), `spBigDonut` (ring with a character-sized hole).
- A hidden character has no pose (`evalChar` gives non-finite values when drawn): to draw a small copy of it elsewhere, evaluate it at a time when it is visible.
- Shell: `pgrep -f name` in a wait loop can match the waiting shell itself and never end. Use a bracket pattern (`pgrep -f 'patch[.]sh'`).

## Episode 30 (Super Squad 1)
- NEW `engine/heroes.js` (hq): rooftop set, hero characters as normal rig characters (added to `SPEC`, so tracks, acting, voices and QA all work), `hqSuit` costumes through the rig's `behind` / `front` hooks, mask drawn under the eyes by wrapping `drawFace` (only when `s.mask` is set). New voices volt, mochi, bloop, giant in `audio/synth.py` (existing voices untouched).
- `E.back(0)` is not exactly 0: gate "k > 0" effects at 0.03 or they show too early (Pip wore his costume from frame 1).
- `render/floor_check.py --norm`: hue-only colour matching for floors with two similar colours. Without it a vignette-darkened light tile was read as the dark tile (false FAIL). `--shift 40` is a self-test that must FAIL. It still flags rows under a coloured glow or light rays.
- NEW `render/floor_edges.py`: compares tile EDGE positions instead of colours, for exactly those rows (Ep 30: all within 3 px).
- `floor_dump.js` calls FLOOR_MASK for every frame pair: compute the camera once per time, not once per point.

## Episode 31 (Super Squad 2)
- NEW `engine/herobase.js` (hb): base room, robot `hbMech` (takes any evaluated track state), `hbHand` (open / grip / pinch, two palettes), `hbClip` (things fall through or reach through a hole), cockpit, `hbCity`, `hbRift`. Opt-in additions in heroes.js: `hqTower(..., part)`, `hqSuit({ noStar })`.
- A character shown after a cut: hide it, teleport and set the hands at least 0.15 s earlier, then show; otherwise the smoothed hands sweep across the screen.
- floor_check with two floors in one episode: run once per set with `--t0/--t1` and that set's colours (its "hole" list ignores the time range, so read the row count).

## Episode 32 (Super Squad 3)
- NEW `engine/nursery.js` (nb): `nbBaby` works at any size and has an eyes-only mode for the dark; `nbArm` + `nbFingers` = a hand that holds a character (palm behind, fingers in front).
- A track that looks at `prop:x` must not also carry prop x through `evalChar` (endless recursion): look at a person instead.
- Do not name a story constant `top`, `name` or `status` (browser globals).
- floor_edges.py over more than ~16 s of video can run out of memory next to other jobs: use windows of 8 s.

## Episode 33 (Giant Firework)
- NEW `engine/fireworks.js` (fw): town square, rocket, fuse spark, firework bursts, a face made of fireworks, hand props.
- Clipped stripes must not reuse the current path for the outline (the last stripe gets the stroke): keep the shape in a Path2D.
- A set layer may be skipped only when it is off screen for its own parallax factor, not at one camera height for all layers.

## Episode 34 (Snow Globe)
- NEW `engine/toyshop.js` (ts): shop, toys, vector village `tsInside`, `tsGlobe` / `tsGlass`, suction beam `tsBeam`, `tsSparks`.
- Tiny / giant characters: draw through a canvas scaled by `scale` (see `actor` in the story), so outlines keep their proportion; `scale` alone only changes R.
- Zoom into an object: interpolate 1/z, not position by time, so the target stays still on screen (`outerCam`). Scene in scene: two offscreen pictures (normal and wide) inside the clip circle.
- A const used by the cue section must stand above it (story files run top to bottom).
- floor_edges.py is unreliable when fewer than two tile edges are in view (zoom > 3): look at consecutive frames instead.

- gelato.js (ep 35, new file, opt-in): shop, hill town, sky and frozen beach plus `gtSun` face rig.
- After changing a prop, patch every shot in which that prop is visible, not only the shot that was edited.
- Blending orange to blue passes through khaki: switch the colour within 1-2 frames on a sound, or go through white.

- outbreak.js (ep 36, new file, opt-in): zombie-able props with one `z` value; `zbFace` can turn any object into a character.
- Zombie Grim is an overlay drawn through `s.front` (green tint + spiral eyes): the character spec is untouched.
- Avoid a colour flash while the camera also moves over tiles: the floor check cannot match colours and the eye reads a flicker.
