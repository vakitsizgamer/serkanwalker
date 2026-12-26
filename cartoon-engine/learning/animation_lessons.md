# Animation lessons (read before every episode; add to it after every episode)

Each lesson: what went wrong (or right), the root cause, the fix, and how to check it next time.

## Hands and acting
- **Hands snapping on hop landings** (domino-trap, user: "El hareketleri çok saçma duruyor"). Cause: the base rig's
  drag is raw acceleration, clamped; it jumped a hand-width in one frame. Fix: `RIG.acting = true` (filtered drag,
  ordered hand keys that blend from the current pose). Check: per-frame hand movement relative to the body < ~35 px.
- Hand poses must not reach further than ~1.4 R; a poke at 1.6 R looked like a broken arm.
- A raised hand left without a later `hands(null)` stays up for the rest of the scene. Close every pose.
- Symmetric "no/stop" hands read better than one hand up.
- `tumble` must end on whole turns or the body snaps back.
- Track cursor: `at(t)` cannot go back. Expressions or voices inside loops: use `expr(name, dt)`, `vo(..., { dt })`
  or `set(o, t)` with an explicit time instead of `at()` (heat-wave hit this three times).

## Staging and camera
- Characters hidden behind props (the flick behind Pip, fallen dominoes over Pip): check stills for overlaps at
  every key beat, not only at the start of shots.
- Arcs that fly too high force the camera to zoom out until the characters are tiny. Keep arcs < ~500 px or cut.
- Fast camera glides (> ~120 screen px per frame) are flagged as camera jumps: lengthen `ease` to 0.8–1.5 s or cut.
- Wide shots of two characters far apart leave them tiny: follow the one who moves (`medium`, `follow`, `lead`)
  and keep the other at the frame edge.
- Foreground objects on a parallax plane must stay in the bottom strip (below the lane); a floor lamp pole
  crossed the middle of the frame (heat-wave first stills).
- Parallax planes need a reference camera position (`hwPar(cam, p, refX, refY, fn)`), otherwise far content drifts
  out of its window at large camera x.
- A character behind a counter (lemonade-stand): Pip stands on a hidden step so his eyes clear the counter; to
  duck he steps down to the lane and squashes, and must stay inside the counter's x range, or his body shows
  below or beside it (first stills: Pip's body hung under the table). Check: a still in the middle of every duck.

## Effects and props
- Impact starbursts larger than a character steal the moment; keep r ≤ ~150.
- A secondary prop line (red back row) that is louder than the main action confuses the eye: lower its contrast.
- Carried props: position them from `handWorld` every frame and blend in/out over 0.2–0.25 s at pick-up and
  set-down (fan and ice block in heat-wave) — no pops.
- Rotating parts (lids, levers): check the sign of `X.rotate` in a still; a freezer lid opened downward at first.
- Props on a counter in front of a character must stay below his eye line: a 0.85-scale pitcher covered Pip's
  face in the close-up hook; 0.68 scale and a smaller lift fixed it (lemonade-stand).

## Colour and set dressing
- **Blurred foreground objects at the frame edges tire the eyes** (lemonade-stand, user: "ekranda takılı hareket
  ediyor … çok gözü yoruyor"). Cause: screen-space balloons/flowers/leaves (`lmFront`, `hwFront`) sliding at the
  edges for the whole episode. Fix: removed; depth only from parallax set planes and the perspective floor.
  Check: no object drawn in screen space over the picture except effects that last under a second.
- **Pale, empty sets read as dull** (heat-wave v1, user: "Yılbaşı bölümündeki renkler falan çevre daha canlıydı").
  Cause: light peach wall, few props, and full-screen orange/blue overlays washing out every colour.
  Fix (match the Christmas room): a saturated, darker patterned wall; a wood wainscot; dense themed props at
  several heights (shelf, curtains, bunting, pictures, plants, leaning objects); grades only as light soft-light tints (≤ 0.1 alpha). Check: compare a still next to
  `gift-box` at the same shot size before rendering.

## Sound
- Every cue name must synthesise before rendering (`python3 -c "import synth; synth.sfx(name)"`).
- Long machine hums: chain 1 s chunks with gain/pitch following the machine's speed.

## Pacing
- A calm final 2.5 s (heat-wave 0.19× median) weakens the ending: put one last small visible action (a hop,
  a lid pop, a look to camera) within the last second.
- Hook energy improved when the episode opens on a moving object (thermometer popping: 0.91× vs 0.51× in domino-trap).
- The last-second action worked (lemonade-stand ending 0.96x median, heat-wave 0.16x).
- A close shot of a small hand action (squeezing a lemon) gives a weak hook (0.56x): open on a bigger motion,
  e.g. the juice splash with the camera pushing in, or a prop flying into frame.
- Machines that serve by themselves (Grim's tap, 14–16 s: 0.33x) are waiting beats: give the owner a gesture or
  move the camera.

## Process
- QA (`render/qa.js`) first, then stills, then a full render, then `render/report.py`. Fix every critical and
  major issue before rendering.
- Weakest scenes in reports are usually dialogue-free "waiting" beats (domino-trap 19–21 s, 25–27 s): give the
  waiting character a small action or cut shorter.
- **Render speed** (lemonade-stand): `X.filter = 'blur(6px)'` set once and then ~30 draw calls blurred the full
  frame on every call (5.3 s per frame, a 50 min render). Draw the foreground sharp into an offscreen canvas and
  blur it once with one `drawImage` (0.3 s per frame). Check: time the first chunk (`c000.log`, frame 60) and
  stop the render if it is over ~1 s per frame.

## Bubble Gum (episode 14)
- A big object attached to a character's face (a bubble 2.8x his radius) hides the character when drawn in
  front. Draw it on the `behind` layer and put only a small connector (gum knob + tube at the mouth) on `front`.
  Check: a still at the bubble's largest size shows the face.
- `path()` and `jumpTo()` move the track clock to their end: schedule expressions, hands and voices for that
  time first (`G.at(t).expr(...)`, then `G.t = start` and the paths), or pass `dt` to `hands`/`expr`/`vo`.
- A character orbiting on a fan blade needs a shot framed on the whole orbit (pts at both ends) with `z` ~1.2;
  framing on the character at the shot start leaves him cropped half a turn later.
- A close chewing beat with one small bubble (2–4 s) was the calmest window (0.24x): make the first bubble
  bigger or cut it shorter.

## Giant Carrot (episode 15)
- Outdoor sets leave the lower third as plain ground: give the floor its own props in floor perspective
  (path with stones, flower clumps, mushrooms, pebbles at several depths). Check: a medium still has props below the lane.
- A character sunk in mud/water must keep the mouth above the rim when the gag uses the mouth (chewing): sink
  him only to about 0.3 R and keep face dirt light (alpha ≤ 0.5) so the eyes read.
- A small `AT(track, t, fn)` helper (set the clock to t, run fn, restore the later clock) removes most
  "at() goes back" errors when expressions and hands are scheduled after moves.
- Hold callbacks used in `set({ hold })` must be function declarations (or defined before the tracks).
- A throw between two characters 1400 px apart: close on the thrower, pan with the object, close on the catcher;
  a wide shot makes everything tiny.
- Calm windows this time: crunching the planted carrot (26–28 s, 0.24x) and Grim chewing (32–34 s): eating beats
  need a bigger body action (hops, dance) to keep energy.

## Mystery Egg (episode 16)
- A mystery object kept closed until the end (knocks at 2.4 s, cracks at 26–28 s, hatch at 28.8 s) gives a curiosity
  line through the whole episode; the calm crack beats (0.53x) are fine as deliberate suspense.
- A character held against a strong pull: animate with a slow wobble and `noLean: true`, `air: false`; fast x
  jitter makes the acting lean tip the body over so it reads as lying down.
- Objects that land "on" a character (pile, pot): draw them behind his body or on top of his head, never over the
  face. Check: a still where the face is fully visible.
- A wide shot for a big machine effect (vortex start, 19–21 s, 0.25x) is the calmest window: go closer and let the
  flying items cross the frame near the camera.
- `rgrad(x, y, r, [stops])` takes an array; a 2-colour call gives a non-finite error only when the stills render.

## Vending Machine (episode 17)
- "Hook until the end": one yes/no question (will the donut fall?) re-raised by every beat. Each escalation shakes
  the same object again (tap, pound, tilt, rebound, coin, kick, fall, tap) and it answers only at 27.6 s. Close shots
  on the teetering object at each re-raise; the answer arrives with a bonk on the villain.
- Characters shown small inside a prop (Grim at 0.6 scale behind the glass): draw the actor scaled about its feet
  inside the prop's clip callback; the same callback in two clips (glass, delivery bin) lets him pass between them.
- Camera on a scaled character: `on: ['grim']` frames him at full size, so the shot ends up too wide. Use fixed `pts`
  with a numeric `size` (0.25) around the climb path.
- Camera jumps came from eases between a fast follow shot and a fixed shot (10.6, 11.6, 20.1, 24.0 s): a hard cut
  (no `ease`) or fixed `pts` fixed every one; `follow` on a hopping character in a close shot also jumps.
- A tall machine (5.7 Pip heights) needs a numeric size (~0.095) for the tilt shot to keep both characters and its top.

## Thin Ice (episode 18)
- A growing crack works as an open question that can be re-raised by every gadget (pick, snowballs, pogo, mallet,
  heavy steps): each beat adds cracks, a creak and a short "hold your breath" pause, and the break comes from the
  tiniest thing (a marshmallow), which is the joke. Keep a few line cracks thick (w 10) with a glint at the tip so they
  read in a medium shot.
- A character in water: draw him with a clip above the water line, then the hole's front lip over him; the same clip
  serves the ice block forming in the hole.
- Camera jumps again came from eased transitions between different subjects and from `follow` on a bouncing
  character: hard cuts between subjects, `follow` ≤ 0.12 on a pogo/hop, fixed `pts` for the action spot.

## Journey to the Core (episode 19, long 16:9)
- A long trip needs a fixed rhythm per layer: info card on arrival, one new gag that uses the layer itself (lava tub,
  diamond sack, moving plates, iron sea, floating centre), Grim's grab backfires, Pip moves on. 12 layers held 8.5 min.
- A depth gauge on screen plus a card per layer gave the "where are we" read without dialogue; cards match chapters.
- Follow lag samples the subject in the past: a worm that re-emerges elsewhere makes the camera fly across the set.
  Clamp the sampled time to after the jump.
- Rider offsets must be rotated the same way in every segment (ride with rot vs a free path), or the rider jumps.
- Weakest part: the 14 s intro globe is calm (0.03x); next long video should open on action and show the globe later.

## Hoop Shot (episode 20, first episode on the trial engine features A–E)
- A ball game needs ONE gravity: every ball flight is a parabola with g = PHYS.g (3000), planned from estimated hand
  points (`handEst`) and blended from the real hand over 0.14 s. Swats/blocks are planned backwards: pick the ball
  point at the swat time, then put the blocker's apex (hand pose included) exactly there.
- Draw a loose ball AFTER the characters: dribbled in front of Pip it vanished behind his body (first contact sheet).
- `AT(track, t, …)` moves the track cursor forward to t: a `path()` written after AT calls for later times starts too
  late (Grim never fell through the rim). Add such a segment directly to `segs` (then sort) or write it before the AT calls.
- Wide shots that hold the hoop (y 905), the fan and both characters make the characters tiny in 9:16. Follow one
  subject at 'medium'/'close' and cut between Pip and Grim; the hoop only needs to be in frame when the ball is near it.
- Report: hook 1.16x; ending first 0.15x (still close-up after the last gag) → shortened to 0.95 s after the gag and
  gave Grim an angry wiggle with the ball wobbling on his head. Calmest beat left: 23–25 s (Pip's "idea" look).
- A shot with `props: ['ball']` at the moment of a throw frames thrower AND target: at the cut the ball is still in
  Pip's hand, so the "close" on Grim came out wide (z 1.25). Frame the target by `pts` and let the ball fly in.
  Ending energy after the fixes: 0.28x (from 0.15x).

## Christmas Cookies (episode 21)
- A tall vertical layout (Grim on the tree top, Pip at a low table ~1000 px below) suits 9:16: one shot follows the
  hooked cookie straight up (the hook opening scored 1.50x). Two-shots of both still make the characters small:
  cut between a close on each, and frame the action point (the knob, the hook) with `pts` plus one character.
- A character must not `look('prop:X')` across the moment it `place()`s X: the place mode reads the held state, which
  evaluates the placer, whose gaze reads the prop again (infinite recursion). Look at a fixed point around the place.
- `propPath` functions that use absolute `t` keep running after t1 (the prop rests at fn(1, t) for every later t):
  clamp `t = Math.min(t, t1)` or the prop drifts away (the dome fell through the floor).
- Acting written after all moves: `handPose(i, …)` mirrors by the track's FINAL facing, not the facing at that time.
  Use explicit `[[x, y], [x, y]]` hand arrays there.
- A held small prop needs a grip offset (cookie `grip: [0, 20]`) or the hand circle covers its centre.
- Calmest stretch: Pip eating and sipping (32–36 s, 0.27–0.41x). Next time keep the reward beat under 2 s or put a
  gag in it. Ending energy 0.62x: the coal falling on Grim in the last second works.

## Episode 22 (bowling-strike, full 2.5D one-off)
- A long straight set seen down its axis (bowling lane) is what 2.5D is good at: the ball rolling away from / toward the
  camera and the dolly chase read instantly. Characters stay flat cards; keep them facing the camera (3/4 read is fine).
- In depth, anything between the lens and the action hides it: check every shot for boxes nearer than the characters
  (the ball-return hood first sat in front of the rack and covered both characters). Put tall set pieces behind the action.
- Overhead or near-camera objects must be culled when the dolly passes them (the monitor filled the frame).
- Props that end a beat on the playing area (ramp, a stopped ball) must leave it, or every later shot carries them.
- A carried character should sit where both faces read (over the carrier's head), not behind the carrier.
- Pacing: the calmest windows were waiting beats (Pip waiting for the ball return 11–14 s, 0.21x; Grim curled in the
  rack 23–25 s, 0.27x). Next time cut waiting beats under 1.5 s or give them a gag.

## Episode 23 (roller-coaster)
- Ride physics reads as "convincing" when speed comes from the track itself: simulate the car (gravity along the slope,
  chain lift, boosters, brakes) and drive the rider from the car (lean from acceleration, float on crests, squash in
  loops). Hook energy 3.05x came from the moving car + a pull-back camera.
- Solve a flight backwards from where it must land (pile beside the loop) instead of from the car's exact velocity:
  the shot then frames itself and the landing spot can be set up early in the episode.
- A character covered in the same material as the pile he lands next to disappears: land him clear of it and keep the
  face uncovered (tufts on the head and sides only).
- Tall 9:16 frames of a side-view track leave a big empty band; fill the foreground strip (hedges, lamps, benches, carts,
  patterned paving) and frame riders a little lower.
- Calmest windows: Pip dizzy on the deck (0.51x) and the fuming/laughing close-ups (0.47x). Ending fixed with a final
  jump + steam blast (0.44x → 0.62x).

## Episode 24 (balloon-pop, made on a low usage budget)
- Reusing a finished set file (coaster.js park planes) made a new episode cheap. Hook 2.97x (balloon + dart pop in 1.7 s).
- Weak: 23–26 s (0.18x, Grim stuck flat on the board while the star drifts down) and the ending (0.30x). 33.4 s is
  under the 35 s target and loudness came out at −15.1 LUFS. Not fixed, because the user's usage limit was nearly spent.

- Ep 25 Ice Cream (36 s, hook 0.99x, ending 0.77x, QA 0/0): a sneeze in the last second that sends a prop into the winner's mouth gave a strong ending. The weakest window was 8–12 s (0.40x): the parasol beam-block is a static standoff; next time make the blocker move (Pip dodges/spins the parasol) or cut it shorter.

- Ep 26 Box Tower (35 s, hook 1.72x, ending 0.74x):
  - A real physical rule makes a gag: fast yank = the tower drops intact (twice), the greedy slow drag = it topples onto Grim. Rule of three with a cause the viewer can see.
  - Strict QA caught framing defects the old QA only listed as minor: two-shots with characters 1000 px apart shrink both to ~125 px. Keep a two-shot only when the characters are within ~600 px.
  - Keep the camera on the character doing the punchline: the first cut left Grim's slip off-camera.
- A patterned floor must be a ground plane locked to the same depth as the set plane it meets (the floor's far edge moves with the shelves' parallax). A flat world rectangle under a parallax backdrop slides and makes bands. Check temporal stability on the mp4 over consecutive frames AND 0.5 s apart: slow drift hides under per-frame tolerances.

- Ep 27 Red Button 1: list every payoff time (hits, landings) and check it lies inside the shot that shows it: the mallet and dome first landed on Grim 0.03 s and 0.7 s after the cut away.
- Part system: resolve the part's own story (button fight) first, then open the next question (knock, eye) in the last 7 s.

- Ep 28 Red Button 2: an eater that grows with every bite gives a visual counter without text; each bite must remove a real prop that stays gone.
- "Alone in space" was the flattest beat (0.21x). A lonely beat still needs an action: failed swimming + a drifting prop that bonks him. After a jump to an empty set, plan the gag before the render.
- Two-shots at z < 1.24 make the characters smaller than 230 px: start from z 1.27 (850 px of world) and block the action inside that width.

- Ep 29 Red Button 3: a stretchy thing (tongue, arm) must keep its root attached for its whole life: open the mouth fast and scale the width in and out, or one frame shows it floating free. The contact sheet of the mp4 caught it, the planned stills did not: also sample stills at the start and end of each short move.
- A trilogy finale answers the question physically (the station itself unfolds), then asks one small new question (blue button) and answers it at once.

- Ep 30 Super Squad 1: five characters do not fit one z 1.27 shot. Plan who is OUT of each shot and move them fully away (Grim runs behind the tower before the squad lands); team shots at z 1.12–1.18 with QA.minSize 200.
- One "power" per beat, each breaking a different part of the set (tower, moon, billboard), pays off later: the cut tower becomes the danger, the hole and half moon stay as memories in every later shot.
- False relief before the big reveal works: the villain falls off the roof, everyone cheers, then rises city-sized.

- Ep 31 Super Squad 2: plant and pay off: three gadgets fail on small heroes, then the same three work robot-sized. The glove's CLANG behind the curtain hints at the robot before the reveal.
- Chain reveals by cause: cactus → sore hand flails → grabs the curtain → robot. No beat needs an explanation.
- Hook 2.60x: replaying the last 0.3 s of the previous part, then breaking out of the black. Weakest: 9–11 s (0.43x), the look round the new base before the first gadget; start the first gadget sooner.

- Ep 32 Super Squad 3: the threat of two episodes becomes something harmless and huge (a baby). Every "attack" is then a game, so each beat is new: rattle, squeaky toy, spinning top, ball.
- The helper pair needs a physical reason to cooperate: each end of the seesaw can only lift the other one. A failed first try (three light heroes) teaches the rule without words.
- A prop that lands somewhere new (rift, half moon) must be checked in its first and last visible frames: the heroes started above the rift, and the half moon hovered at the top before the hand came.
- Weakest windows: 22–24 s (the light heroes stack up, 0.42x) and 38–41 s (sneaking in the cot, 0.41x). The dark hook is only 1.02x: open on a bigger movement next time.

- Ep 33 Giant Firework: one burning fuse is a visible clock for the whole video; every gadget acts on the same spark. A false end (pfft) before the real bang gives the villain a reason to climb onto his own rocket.
- The first render measured hook 0.49x: a small character looping in a still, wide frame is not a strong hook, even if he moves fast. Second version: an extra loop and a camera that follows him.
- A quiet payoff (marshmallow) measured 0.22x over 3 s: shortened, and the ending got a chain of causes (pop, snowman crumbles, hat falls back).
- `shots` with explicit x, y uses them as the frame CENTRE (`at` is ignored): for the floor line at 78 % use y = lane - 545 / z.

- Ep 34 Snow Globe: one simple rule (star swallows what is in front of it) is shown in the first second and then used by Pip, Grim, from inside, and by accident. Each use changes who is trapped.
- One big object moving is not enough for a hook (0.39x). A stream of eight toys plus a camera punch-in measured 1.49x.
- A payoff where only one character moves is quiet (0.42x): let the set react too (horse rocks, teddy bounces on the present).
- Seamless loop: the last act draws the first scene at time t - T_END, so frame N equals frame 0 by construction.
- Weakest windows: 6-8 s (the third shot waits for Pip to hide, 0.57x), 21-23 s (0.62x).

- Ep 35 Ice Cream Shop: the biggest customer is part of the set (the sun in the window) and its mood drives the light and the plot; Grim's brain freeze at 2 s plants the sun's brain freeze at 30 s.
- Hook: three thrown scoops 0.71x; twelve scoops, stacked cones and a pull-back from 1.6 to 1.04 measured 1.37x.
- A big calm face in the sky is flat (0.57x): slowly turning light rays, a chewing squash and a closer shot brought it to about 1x.
- Weakest windows: 5-7 s (straw gag and dry bite) and 33-36 s (Pip offers ice cream), both 0.64x: quiet comedy beats.

- Ep 36 Zombie Outbreak: one rule (bitten = zombie) escalates by SIZE and KIND of victim: bunny, lamp, car, door, sofa, Grim, house. The planks that lock the door become its teeth: the defence turns into the threat.
- The cure is planted early (tooth pictures, toothbrush cup) and used small, giant, then on Grim, and it is also his punishment.
- A long beam into a mouth is flat (0.65x) until foam splashes out of it and the holder bounces (0.95x).
- Weakest windows: 14-16 s (sofa brushing, 0.71x) and 29-32 s (zombie Grim rises, a deliberate suspense pause, 0.67x). Hook 1.03x: fine, below eps 34-35.
