'use strict';
// ===========================================================================
//  EPISODE TEMPLATE — copy with ./render/new_episode.sh <slug> "<Title>"
//  Everything is a pure function of t (seconds), so frames render in any order.
//  Replace each block below; keep the window.* exports at the bottom.
// ===========================================================================
RIG.aura = true; RIG.breath = true;            // Grim's red glow + idle breathing (series look)
RIG.acting = true;                              // engine/acting.js: irregular blinks, eye darts, takes, lean, idle weight shift
PHYS.g = 3000;                                  // one gravity for jumpTo, knockback and fall (prop flights: plan with the same g)
const T_END = 45.0; window.T_TOTAL = T_END;     // 35–50 s
const LANE = GAR.lane;                          // ground line of the set (garden set: 1600)
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });

// ------------------------------- beats --------------------------------------
// hook 0–2 · conflict 2–8 · escalation 8–20 · twist 20–35 · payoff 35–45
const B = { hook: 0, conflict: 2, escalation: 8, twist: 20, payoff: 35 };

// ------------------------------- characters ---------------------------------
// Chained action tracks (engine/actions.js): every move starts where the last one ended,
// with anticipation, landing squash and default sound cues. Props: engine/objects.js.
const P = track('pip', 1250, LANE, { expr: 'happy', set: { faceX: 0.3, faceLook: true } }).look('grim');   // faceLook: face turns with the eyes; look('prop:<id>') follows a prop
const G = track('grim', 1650, LANE, { expr: 'evil', set: { faceX: -0.3, faceLook: true } }).look('pip');
P.wait(0.2).jumpTo(1250, LANE, { h: 160 }).at(B.conflict).expr('confused');
P.build(); G.build(); linkProps();
window.QA = { surfaces: [] };                    // run: node render/qa.js episodes/<slug>

// ------------------------------- camera -------------------------------------
const WIDE = [1450, 1380, 1.2];
const CUTS = [2.0];                              // hard cuts: motion blur is skipped across them
function camRaw(t) {
  let c;
  if (t < 2.0) c = kf(t, [[0, [1250, 1450, 2.0]], [2.0, [1250, 1450, 2.1]]]);
  else c = kf(t, [[2.0, WIDE], [T_END, [1450, 1380, 1.25]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}
const cam = smoothCam(camRaw, CUTS, { end: T_END, maxPx: 90 });   // rate-limited glides (≤ 90 screen px/frame), snaps at CUTS

// ------------------------------- shakes / sound / music ---------------------
cue(2.0, 'whoosh', 0.5);
const MUSIC = [{ t0: 0, t1: 2.0, style: 'sweet' }, { t0: 2.0, t1: T_END - 0.5, style: 'happy' }];
window.CUES = CUES; window.MUSIC = MUSIC;

// ------------------------------- render -------------------------------------
function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  skyScreen(c);
  applyCam(c, t);
  gardenBack(t, c);
  const p = evalChar('pip', t), g = evalChar('grim', t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  drawProps(t, Object.keys(PROPS), { shadow: LANE });
  drawActor('grim', t, g);
  drawActor('pip', t, p);
  drawImpactFrames(t);                           // engine/timing.js impactFrame(t, x, y)
  for (const e of P.events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 5, 50);
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }   // warpTime: hitStop() freezes
window.renderFrame = renderFrame;
window.ready = true;
