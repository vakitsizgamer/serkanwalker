'use strict';
// ===========================================================================
//  EPISODE TEMPLATE — copy with ./render/new_episode.sh <slug> "<Title>"
//  Everything is a pure function of t (seconds), so frames render in any order.
//  Replace each block below; keep the window.* exports at the bottom.
// ===========================================================================
RIG.aura = true; RIG.breath = true;            // Grim's red glow + idle breathing (series look)
RIG.acting = true;                              // engine/acting.js: irregular blinks, eye darts, takes, lean, idle weight shift
const T_END = 9.0; window.T_TOTAL = T_END;     // 35–50 s
const LANE = GAR.lane;                          // ground line of the set (garden set: 1600)
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });

// ------------------------------- beats --------------------------------------
// hook 0–2 · conflict 2–8 · escalation 8–20 · twist 20–35 · payoff 35–45
const B = { hook: 0, conflict: 2, escalation: 8, twist: 20, payoff: 35 };

// ------------------------------- characters ---------------------------------
// Chained action tracks (engine/actions.js): every move starts where the last one ended,
// with anticipation, landing squash and default sound cues. Props: engine/objects.js.
const P = track('pip', 1250, LANE, { expr: 'happy', set: { faceX: 0.3 } }).look('grim');
const G = track('grim', 1650, LANE, { expr: 'evil', set: { faceX: -0.3 } }).look('pip');
P.wait(0.3).run(1750).slide(2050).wait(0.3).expr('shock').at(3.0).tumble(-600).wait(0.4).expr('happy');
G.wait(0.5).expr('angry', 0).jumpTo(1700, LANE - 300, { h: 200, on: 'box' }).wait(0.5).fall(1900, LANE).wait(0.4).expr('evil');
const SIM = simBodies({ ground: LANE, T: T_END, bodies: [ { id: 'ball', x: 900, y: LANE - 300, r: 40, kicks: [[1.0, 700, -900]] }, { id: 'b2', x: 1500, y: LANE - 40, r: 40, mass: 2 } ] });
const DOM = dominoChain({ x0: 1000, n: 10, gap: 60, h: 140, t0: 5.0 });
for (const e of SIM.events) cue(e.t, 'land_small', 0.4);
hitStop(4.0, 0.1); impactFrame(4.0, 1700, LANE - 100); camPunch(4.0, 0.08); addShake(4.0, 30, 0.4, 0);
P.build(); G.build(); linkProps();
window.QA = { surfaces: [{ x0: 1600, x1: 1800, y: LANE - 300, name: 'box' }] };                    // run: node render/qa.js episodes/<slug>

// ------------------------------- camera -------------------------------------
const WIDE = [1450, 1380, 1.2];
const CUTS = [];                              // hard cuts: motion blur is skipped across them
function cam(t) {
  let c;
  c = [1500, 1350, 0.75];
  return { x: c[0], y: c[1], z: c[2], r: 0 };
}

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
  for (const id of ['ball', 'b2']) { const b = SIM.at(id, t); X.save(); X.translate(b.x, b.y); X.rotate(b.rot); X.scale(1 + b.sq, 1 - b.sq); ell(0, 0, 40, 40, '#4ab0ff'); line(-30, 0, 30, 0); X.restore(); }
  for (let i = 0; i < DOM.n; i++) { const d = DOM.at(i, t); X.save(); X.translate(d.x, LANE); X.rotate(d.angle); rr(-9, -140, 18, 140, 4, '#fff'); X.restore(); }
  drawImpactFrames(t);                           // engine/timing.js impactFrame(t, x, y)
  for (const e of P.events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 5, 50);
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }   // warpTime: hitStop() freezes
window.renderFrame = renderFrame;
window.ready = true;
