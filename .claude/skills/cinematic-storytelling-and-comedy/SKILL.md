---
name: cinematic-storytelling-and-comedy
description: Use when planning or rewriting a Pip & Grim episode story in cartoon-engine - the idea, beat sheet with times, hook, escalation, gags, comedic timing, reaction pauses, cause and effect, the backfire and the final payoff. Also use when a report shows a weak hook, weak ending or a flat stretch, or when the user asks for a new episode idea.
---

# Cinematic storytelling and comedy (Pip & Grim)

No dialogue, no on-screen text (except the long-episode info cards the user asked for). Every idea must read from
action, expression, sound and camera alone, for any country. Original stories only; genre conventions are fine,
never another show's characters, gags or sets (this includes reference videos the user sends).

## The series formula (cartoon-engine/CLAUDE.md, proven over 19 episodes)
HOOK → SETUP → PROBLEM → ESCALATION → CHAOTIC PAYOFF → FUNNY ENDING.
Grim strikes → Pip's first answer fails → each side escalates with a bigger gadget → Grim's biggest move backfires
on himself → Pip gets a clever last laugh → a final tiny gag on Grim.

Shorts timing (1080x1920, 35–50 s): hook 0–2 s · conflict 2–8 s · escalation 8–20 s · twist 20–35 s · payoff 35–45 s.
Long 16:9 (only when asked): repeat a mini-formula per location/layer, ~25–40 s each, with one open question
running across the whole video (Journey to the Core: "who gets the gem at the centre?").

## Writing the beat sheet (before any code)
Write it at the top of `story.js` / `s0_setup.js` as a comment with times, one line per beat:
`t – who does what – why (cause) – what we see (visual idea) – sound`.
- **Every escalation step adds a new visual idea** (new gadget, place or kind of motion). Never the same gag twice
  at a bigger size; QA flags 4 identical moves in a row (`repetitive`).
- **Cause and effect is visible.** Each beat is caused by something on screen in the beat before (a look, a prop,
  a sound). If you can't point at the cause in a still, the audience can't either.
- **The backfire uses Grim's own gadget or greed** (his mallet cracks his ice, his magnet buries him, his worm lasso
  drags him through rock). Pip wins by being clever, never by being mean.
- **One open question** kept until the end ("will the donut fall?", "who falls through the ice?") and re-raised by
  every beat, answered only near the end (user request, episodes 16–18: "sonuna kadar hook").

## Comedy timing (in seconds, at 60 fps)
| Moment | Timing |
|---|---|
| Anticipation before a gag | 0.15–0.35 s (crouch, wind-up, eyes to the target) |
| The hit | 1–3 frames, cue on the same frame, `hitStop(t, 0.06–0.1)` for the big ones |
| Reaction take after a hit | 0.25–0.5 s hold, then the take (expression change + body take) |
| "Beat" pause before a reveal | 0.4–0.8 s of stillness with a small sign of life (blink, sweat, a creak) |
| Rule of three | two similar setups, the third breaks the pattern |
| Last gag | inside the final 1 s; never end on a fade or a still card alone |

A pause is not dead air: give the waiting character a micro-action (blink, glance, sweat, tiny hop), QA flags
`static` > 1.5 s.

## Hooks that worked (report numbers: motion energy vs the episode median)
- Opening on motion or an object flying into frame: Thin Ice 2.0x (Pip spins in, whip-follow camera),
  Giant Carrot 1.72x, Mystery Egg 1.66x.
- Weak: a small hand action in close-up (Lemonade 0.56x), a slow title over a still globe (Journey to the Core
  intro 0.03x for 14 s — the weakest opening in the series; for long videos, open on the most exciting moment,
  then show the globe/title).

## Endings that worked
- A final action in the last second (Lemonade 0.96x, Mystery Egg 0.99x). Weak: a calm final 2.5 s (Heat Wave 0.16x,
  Journey to the Core end card 0.24x).

## Flat stretches to avoid (from reports)
Machines working by themselves, characters waiting, climbing inside an enclosure (Vending Machine 18–20 s, 0.33x),
wide shots where the action is small (Mystery Egg 19–21 s, 0.25x). Fix: give the owner a gesture, move closer,
or cut the beat shorter.

## Checklist before coding
- [ ] Hook in the first 1.5 s has a big move, a hit or a strong expression (QA `weak-hook`).
- [ ] Each escalation is a new visual idea; list them and check for repeats.
- [ ] Every beat's cause is on screen; the backfire comes from Grim's own scheme.
- [ ] Each reaction has a target (see `character-acting-and-eye-direction`).
- [ ] The last second has an action and a sound (QA `weak-ending`).
- [ ] Copyright: our own characters, sets and gags only.

## After the episode
Add pacing lessons (with the report's numbers) to `cartoon-engine/learning/animation_lessons.md` ("Pacing") and
update the tables here when a new hook/ending pattern beats the old ones.
