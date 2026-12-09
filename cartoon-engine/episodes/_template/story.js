'use strict';
// ===========================================================================
//  EPISODE TEMPLATE — copy with ./render/new_episode.sh <slug> "<Title>"
//  Everything is a pure function of t (seconds), so frames render in any order.
//  Replace each block below; keep the window.* exports at the bottom.
// ===========================================================================
RIG.aura = true; RIG.breath = true;            // Grim's red glow + idle breathing (series look)
const T_END = 45.0; window.T_TOTAL = T_END;     // 35–50 s
const LANE = GAR.lane;                          // ground line of the set (garden set: 1600)
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });

// ------------------------------- beats --------------------------------------
// hook 0–2 · conflict 2–8 · escalation 8–20 · twist 20–35 · payoff 35–45
const B = { hook: 0, conflict: 2, escalation: 8, twist: 20, payoff: 35 };

// ------------------------------- PIP ----------------------------------------
function pipBase(t) {
  const b = { x: 1250, y: LANE, look: [1650, LANE - 150], faceX: 0.3 };
  if (t >= 0.3 && t < 0.8) { const a = arc(t, 0.3, 0.8, 1250, LANE, 1250, LANE, 160); b.y = a.y; b.air = true; }
  return b;
}
const PIP_EXPR = [[0, 'happy'], [2.0, 'confused']];
const PIP_IMP = [[0.8, 0.3]];                    // [landing time, squash amount]

// ------------------------------- GRIM ---------------------------------------
function grimBase(t) {
  return { x: 1650, y: LANE, look: [1250, LANE - 150], faceX: -0.3 };
}
const GRIM_EXPR = [[0, 'evil']];
const GRIM_IMP = [];

defineChar('pip', pipBase, PIP_EXPR, PIP_IMP);
defineChar('grim', grimBase, GRIM_EXPR, GRIM_IMP);

// ------------------------------- camera -------------------------------------
const WIDE = [1450, 1380, 1.2];
const CUTS = [2.0];                              // hard cuts: motion blur is skipped across them
function cam(t) {
  let c;
  if (t < 2.0) c = kf(t, [[0, [1250, 1450, 2.0]], [2.0, [1250, 1450, 2.1]]]);
  else c = kf(t, [[2.0, WIDE], [T_END, [1450, 1380, 1.25]]]);
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}

// ------------------------------- shakes / sound / music ---------------------
addShake(0.8, 6);
cue(0.3, 'jump', 0.6); cue(0.8, 'land_small', 0.6); cue(2.0, 'whoosh', 0.5);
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
  drawChar('grim', t, g);
  drawChar('pip', t, p);
  dust(1250, LANE, 0.8, t, 5, 50);
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0);
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame;
window.ready = true;
