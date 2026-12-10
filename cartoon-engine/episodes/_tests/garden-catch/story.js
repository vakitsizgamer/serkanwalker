'use strict';
// Engine test 1 (garden): grab · throw · catch · throw to the ground with bounces · fetch.
RIG.aura = true; RIG.breath = true;
const T_END = 9.5; window.T_TOTAL = T_END;
const LANE = GAR.lane;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const BR = 40;
defineProp('ball', { x: 1010, y: LANE, r: BR, draw: (x, y, rot, t, s) => beachBall(x, y, BR, rot), spin: 1.5, landSfx: 'boing_small' });

const P = track('pip', 640, LANE, { expr: 'happy', set: { faceX: 0.3 } }).look('grim');
const G = track('grim', 1480, LANE, { expr: 'evil', set: { faceX: -0.3 } }).look('pip');
P.wait(0.6).expr('excited').hopToReach(1010).grab('ball');
P.wait(0.25).expr('determined').throw('ball', { char: 'grim' });
const tCatch1 = P.ev('throw').t + 0.75;
G.at(tCatch1).catch('ball').expr('evil').wait(0.35).hopTo(1380, { n: 1 }).wait(0.2);
G.throw('ball', { char: 'pip' });
const tCatch2 = G.ev('throw').t + 0.7;
P.at(tCatch2).catch('ball').expr('joy').wait(0.4).expr('evil');
P.throw('ball', [1760, LANE], { h: 330, d: 0.95 });
const REST = predictRest('ball', P.x, [1760, LANE], { h: 330, d: 0.95 });
G.at(P.ev('throw').t).expr('shock').wait(0.5).expr('angry').hopToReach(REST.x, { n: 2 });
G.at(Math.max(G.t, P.ev('throw').t + REST.dt) + 0.1).grab('ball', { reach: [1.4, 0.55] }).expr('happy').wait(0.6);
P.wait(0.3).expr('laugh').walkTo(1250).wait(0.8).expr('happy');
P.build(); G.build(); linkProps();
window.QA = {};

const CUTS = [];
function cam(t) { return autoCam(t, ['pip', 'grim'], { props: ['ball'], zmin: 0.85, zmax: 1.3, ground: LANE, groundAt: 0.18 }); }
const MUSIC = [{ t0: 0, t1: T_END - 0.3, style: 'happy' }];
window.CUES = CUES; window.MUSIC = MUSIC;

function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  skyScreen(c); applyCam(c, t); gardenBack(t, c);
  const p = evalChar('pip', t), g = evalChar('grim', t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  drawProps(t, ['ball'], { shadow: LANE });
  drawActor('grim', t, g); drawActor('pip', t, p);
  for (const e of PROP_EVENTS) if (e.type === 'land') dust(e.x, LANE, e.t, t, 4, 34);
  gardenFront(t, c);
  X.setTransform(1, 0, 0, 1, 0, 0); grade(t, 0);
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
