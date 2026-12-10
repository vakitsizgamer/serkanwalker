# Dimensional style selection (2D / 2.5D / selective 3D)

2D is the series identity. Choose the simplest technique that gives the best picture, scene by scene, and record
the choice in `production_history.json`.

## Decision per scene
1. Would plain 2D read best? (characters acting, gags, close-ups) → **2D**. This is the default.
2. Does depth or camera travel add meaning? (a long tracking shot through a room or garden, an object coming toward
   camera, a fall into depth) → **2.5D**: parallax planes, perspective floor, depth scaling.
3. Does one object need convincing 3D rotation? (a fan head turning, a lid or door swinging, a machine spinning,
   a robot turning in perspective) → **selective 3D** for that object only, projected in the same 2D style
   (outlines, flat colours, same palette). Never the characters.
4. Would the heavier technique cost render time without a visible gain? → stay with the simpler one.

## Rules
- Pip and Grim are always drawn by the 2D rig (`engine/characters.js`), in every technique.
- No photorealism; 3D parts keep the 6–9 px outline and the cartoon palette.
- Do not switch technique inside a shot; switch at a cut or keep the set's planes constant.
- 2.5D planes: far plane (sky, city) p ≈ 0.3–0.45; world p = 1. No blurred foreground plane (the user found it tiring).
- Selective 3D in Canvas2D: project the object's points from a real angle (see `hwFan` in `engine/heatwave.js`)
  rather than loading a 3D engine; it renders at the same speed as the rest.

## Tools in the engine
- `parallax(cam, p, fn)` (backgrounds.js), `hwPar(cam, p, refX, refY, fn)` (heatwave.js): parallax planes.
- `hwFloor(cam)`: plank floor whose perspective follows the camera.
- `hwFan(x, y, { phi, spin, speed })`: projected 3D fan head (yaw, blades, grille, blur).

## Set look (standing rule from the user)
The redressed Heat Wave room (episode 12) is the reference: vivid colours, a full environment, many props. Every
new set, whatever its theme or technique, is at least that colourful and full: saturated patterned wall, lower
band, dense props at several heights, rich floor and rug, light tints only. No blurred foreground objects on the screen edges.
Never plain or sparse. See CLAUDE.md "Set look".
