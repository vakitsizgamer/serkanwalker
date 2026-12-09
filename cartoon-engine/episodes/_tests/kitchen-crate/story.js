'use strict';
// Engine test 2 (kitchen): push a heavy crate · jump onto it (surface) · jump off · rival lands on it.
RIG.aura = true; RIG.breath = true;
const T_END = 8.2; window.T_TOTAL = T_END;
const LANE = KIT.floor;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const CW = 220, CH = 190, C0 = 1080, C1 = 700;           // crate size, start/end centre x
defineProp('crate', { x: C0, y: LANE, w: CW, h: CH, draw: (x, y) => woodCrate(x, y, CW, CH), landSfx: 'thud' });
const TOP = LANE - CH;                                   // crate top surface

const G = track('grim', C0 + CW / 2 + 92, LANE, { expr: 'determined', set: { faceX: -0.3 } }).look('pip');
const P = track('pip', 420, LANE, { expr: 'happy', set: { faceX: 0.3 } }).look('grim');
G.wait(0.6).expr('strain').push('crate', C1 + CW / 2 + 92, { d: 2.4 }).expr('evil').wait(0.4);
P.at(0.8).expr('confused').wait(1.6).expr('excited');
P.at(G.t + 0.1).jumpTo(C1 - 10, TOP, { on: 'crate' }).expr('joy').wait(0.7);
G.at(P.t - 0.4).expr('angry').wait(0.4).jumpTo(C1 + 40, TOP, { on: 'crate', big: true });
P.at(G.ev('land', -1).t - 0.35).expr('shock').jumpTo(C1 - 360, LANE, { h: 120 }).expr('laugh').wait(0.8);
G.wait(0.15).expr('happy').pose({ rot: 0.12 }, 0.3).pose({ rot: -0.12 }, 0.3).wait(0.4);
G.build(); P.build(); linkProps();
window.QA = { surfaces: [{ x0: C1 - CW / 2, x1: C1 + CW / 2, y: TOP, name: 'crate' }] };

const CUTS = [];
function cam(t) { return autoCam(t, ['pip', 'grim'], { props: ['crate'], zmin: 0.85, zmax: 1.3, ground: LANE, groundAt: 0.18 }); }
const MUSIC = [{ t0: 0, t1: T_END - 0.3, style: 'sneaky' }];
window.CUES = CUES; window.MUSIC = MUSIC;

function drawScene(t) {
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  applyCam(c, t); kitchenBack(t, c); kitchenFloor();
  const p = evalChar('pip', t), g = evalChar('grim', t);
  const cs = propState('crate', t);
  for (const s of [p, g]) { const onC = s.on === 'crate' || Math.abs(s.x - cs.x) < CW / 2 && s.y <= TOP + 2; const gy = onC ? TOP : LANE; shadow(s.x, gy + 4, gy - s.y, 110, 0.25); }
  drawProps(t, ['crate'], { shadow: LANE });
  if (cs.mode === 'pushed') dust(cs.x + CW / 2, LANE, Math.floor(t * 4) / 4, t, 3, 26);
  drawActor('grim', t, g); drawActor('pip', t, p);
  for (const id of ['pip', 'grim']) for (const e of TRACKS[id].events) if (e.type === 'land' && e.y < LANE) dust(e.x, e.y, e.t, t, 4, 30);
  X.setTransform(1, 0, 0, 1, 0, 0); grade(t, 0);
}
function renderFrame(f) { renderBlurred(drawScene, f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
