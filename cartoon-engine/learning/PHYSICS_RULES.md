# Physics rules

- **Gravity:** one gravity, `PHYS.g = 3000`, for characters, props and boxes. Jump time is d = √(8h/g).
- **Materials** (`MAT` in `engine/contact.js`):

  | Material | Bounce | Friction | Use |
  |---|---|---|---|
  | card | 0.2 | 0.75 | boxes |
  | wood | 0.12 | 0.6 | |
  | rubber | 0.6 | 0.8 | |
  | ice | 0.1 | 0.04 | slides |

  - Wet floor or ice: characters and carts keep their speed (low deceleration); slips spin.
- **Stacks:** a box is stable while its centre of mass is over its support interval. Otherwise it tips toward the outside edge.
  - A fast yank (> 450 px/s) slides out (inertia: the stack drops straight down).
  - A slow drag carries the stack (friction).
  - A stack moving sideways that stops topples in its direction of motion (rigid pivot about the leading edge).
- **Cartoon exaggeration** is fine, but the cause must stay readable. Show the yank speed (whoosh, blur) and the slow drag (strain voice, small steps).
- Cue sounds from the simulation's events, not from guesses.
