---
name: contact-aware-object-interaction
description: Use when a Pip & Grim episode in cartoon-engine has a character picking up, carrying, placing, stacking, pulling, throwing or catching an object, or when a video shows props floating near hands, passing through hands or teleporting. Covers engine/contact.js (boxes), the rig's hold hook and the strict QA grip checks.
---

# Contact-aware object interaction (Pip & Grim)

## Purpose
Objects never teleport or float near a hand. Every interaction goes through one lifecycle:

**target → reach → contact → grip → carry → place → release → settle.**

The characters have floating hands (no arms or fingers). A grip is therefore shown by:
- the object sitting **between the two hands**, or held at **one hand plus a grip offset**;
- the hands drawn **over** the object, which is what the rig's `hold` hook does.

Never claim finger-level precision.

## When to activate
- Beat sheets with handling verbs: take, carry, stack, pull, toss, catch.
- Stills or reports that show a gap between a hand and an object.

## Inputs
- Object size and material (`MAT`: card, wood, rubber, ice).
- Who holds it, and with which hand(s).
- Times of the take and the release.
- Where it must end up.

## Workflow
1. **Boxes and stackable blocks:** use `boxWorld()` (`engine/contact.js`). Load `contact.js` in the episode's `index.html`. List the boxes **bottom-up**.
2. **Choose the pose.** The character's hands decide the box position, so plan the hand poses first:
   - 2-hand side carry: hands at the box faces, e.g. `[[-2.55,-0.3],[-1.45,-0.3]]` (R units, raw local), box centre at −2.0R.
   - Overhead: `[[-0.6,-1.75],[0.6,-1.75]]`.
   - Floor pick-up: hand y at +0.5R.
   - One-hand pull: hand at the box face plus `grip: [-45, 0]`, or `[-45, 15]` to keep the box on the floor while dragging.
3. **Build the tracks first.** Call `P.build(); G.build()` before `boxWorld()`, because the sim reads the hands.
4. **Take:** `{ t, id, take: 'pip' }` blends the box into the grip over 0.08 s. The take must happen where the hands already are: QA `grip-gap` (more than 30 px) is major in strict mode.
5. **Release:** `{ t, id, put: true, v: [vx, vy] }`. The box keeps the hand's velocity. To place it on a stack, release at the top of a jump with the box 0–90 px above the support; gravity finishes the placement.
6. **Physics rules the sim already applies:**
   - A fast yank (smoothed hand speed > 450 px/s) slides out from under a stack, so the stack drops straight down (inertia).
   - A slow drag carries the stack (friction).
   - `topple` makes a rigid column pivot about its leading edge.
   - Heads act as round supports; boxes resting on a head ride along with it.
7. **Draw:**
   - `BX.hold(who, state, t)` for every box, before `drawActor` (held boxes are drawn inside the rig, under the hands).
   - `BX.draw(t)` for the loose boxes.
   - Cue sounds from `BX.events` (land / hit), so sound and contact always agree.
8. **Other props** (cones, tools, cups): use `defineProp({ grip, heldRot })` and the track verbs `grab`/`place`/`throw`. Do **not** draw them at `handWorld()` + offset outside the rig. That was the cause of the gaps in the Ice Cream episode.

## Failure modes seen
- Fast pull dragged the stack along: fixed by the slip rule.
- Falling boxes overlapped, then popped sideways: fixed by falling-stack contact.
- Held box invisible: the hold hook needs the character id.
- Hands lag about 0.25 s (acting.js filter): start poses earlier, e.g. `hands(pose, ramp, -0.05)`.
- Characters are not obstacles for resting boxes: keep walking paths clear of boxes on the floor (open defect, episode 26).

## Validation checklist
- [ ] Strict QA: no `grip-gap` and no `hand-jitter` (except deliberate yanks, ignored with a reason).
- [ ] Stills at take, carry, release and settle: hands visibly on the object.
- [ ] Every landing has a sound from `BX.events`, and the stacks sit flat with only the settle wobble.

## Example (episode 26, `episodes/box-tower/story.js`)
The hook places the sixth box at the top of a 415 px jump. Then come two fast yanks (the tower drops intact) and a slow drag, then a yank (the tower topples onto Grim). Finally Pip stacks a box on the two boxes resting on Grim's head.
