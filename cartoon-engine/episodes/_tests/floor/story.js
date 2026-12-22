'use strict';
// ===========================================================================
//  Floor stability acceptance test (supermarket set, 10 s). window.CAM_MODE = 'static' | 'pan' (set in index.html).
//  Pip walks, runs, jumps and carries a box (engine/contact.js); Grim pushes a shopping cart, jumps and runs.
//  Check: node render/floor_dump.js episodes/_tests/floor-<mode> f.json && python3 render/floor_check.py <mp4> f.json
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true; PHYS.g = 3000;
const LANE = MK.ground, MODE = window.CAM_MODE || 'static';
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const T_END = 10; window.T_TOTAL = T_END;
const cartX = t => 1500 - 520 * E.io(seg(t, 0.8, 4.2)) + 380 * E.io(seg(t, 5.6, 8.4));
const P = track('pip', 760, LANE, { expr: 'happy', set: { faceLook: true } });
P.face(1).at(0.4).hopTo(900, { n: 3, h: 26, d: 1.0 }).face(1);
P.at(1.7).hands([[0.95, 0.5], [2.05, 0.5]], 0.4);
P.at(2.3).hands([[-0.6, -1.75], [0.6, -1.75]], 0.45);
P.at(3.0).run(1180, { d: 0.7 });
P.at(4.0).jumpTo(1180, LANE, { h: 160 });
P.at(5.0).hands([[0.95, 0.5], [2.05, 0.5]], 0.45);
P.at(6.0).hands(null, 0.3).run(780, { d: 1.0 }).face(1);
P.at(7.6).jumpTo(860, LANE, { h: 220 });
P.at(T_END).wait(0.1);
const G = track('grim', cartX(0) + 262, LANE, { expr: 'evil', set: { faceLook: true } });
G.face(-1).path(T_END + 0.1, t => ({ x: cartX(t) + 262 + (t > 4.6 && t < 5.2 ? 0 : 0), y: LANE - Math.abs(Math.sin(t * 9)) * (t > 0.8 && t < 4.2 || t > 5.6 && t < 8.4 ? 8 : 0), air: true }));
AT(G, 0, g => g.hands([[-1.2, -1.07], REST_HANDS[1]], 0.01, -0.05));
AT(P, 1.0, p => p.look('grim')); AT(P, 2.6, p => p.expr('excited')); AT(P, 6.2, p => p.expr('laugh').vo('giggle', { n: 3, pitch: 1.3 }));
AT(G, 0.5, g => g.look('pip').vo('giggle', { n: 2 })); AT(G, 4.4, g => g.expr('angry')); AT(G, 8.6, g => g.expr('laugh').vo('laugh', { n: 3 }));
P.build(); G.build(); linkProps();
const BX = boxWorld({ ground: LANE, T: T_END + 0.5, boxes: [{ id: 'b0', x: 900 + 190, y: LANE, w: 110, h: 95, col: '#1982c4' }],
  script: [{ t: 2.1, id: 'b0', take: 'pip' }, { t: 5.45, id: 'b0', put: true }] });
for (const e of BX.events) if (e.type === 'land') cue(e.t, 'knock', 0.7, 1.1);
cue(0.8, 'rails', 0.6, 1.3); cue(5.6, 'rails', 0.6, 1.3);
window.CUES = CUES; window.MUSIC = [{ t0: 0, t1: T_END - 0.2, style: 'happy' }];
const CUTS = [];
const cam = MODE === 'pan' ? t => ({ x: 820 + 520 * E.io(seg(t, 0, T_END)), y: 1240 + 60 * Math.sin(t * 0.7), z: 1.05 + 0.2 * E.io(seg(t, 2, 8)) })
  : () => ({ x: 1120, y: 1250, z: 1.0 });
window.QA = { strict: true, surfaces: [] };
window.FLOOR_MASK = t => [[cartX(t) - 120, LANE - 200, cartX(t) + 175, LANE + 10]];   // see-through wire cart
function drawScene(t) {
  const c = cam(t); let p = evalChar('pip', t), g = evalChar('grim', t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  mkBack(c, t); mkShelves(c, t); applyCam(c, t); mkFloor(c, t);
  mkStand(2150, t);
  for (const s of [p, g]) shadow(s.x, LANE + 4, LANE - s.y, 110, 0.25);
  p = BX.hold('pip', p, t, 'b0');
  drawActor('grim', t, g);
  X.save(); X.translate(cartX(t), LANE); X.scale(0.7, 0.7); mkCart(0, 0, 0, t); X.restore();
  drawActor('pip', t, p); BX.draw(t);
  for (const e of P.events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 4, 44);
  X.setTransform(1, 0, 0, 1, 0, 0); grade(t, 0);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
