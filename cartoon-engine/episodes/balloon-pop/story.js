'use strict';
// ===========================================================================
//  Episode 24 — GRIM VS THE BALLOONS (amusement park, reuses engine/coaster.js park planes)
//  0.0  HOOK: Pip skips in with a red balloon; a dart whizzes in: POP.
//  2.2  Grim behind the dart-game counter, darts in hand, laughing.
//  4.6  Pip takes two balloons and a shiny foil star from the balloon cart.
//  8.2  Dart, POP · dart, POP · the third dart hits the foil star, bounces back and BONKS Grim.
//  11.5 Grim fills himself from the helium tank, swells up, floats over Pip and steals the star.
//  17.5 Pip blows a party horn: it unrolls and pokes Grim → PFFFT, Grim zips around the sky like a let-go balloon,
//       crashes into his own dart board (every balloon pops), the star drifts back down to Pip.
//  25+  Grim peels off flat as a pancake, fumes; one last squeaky puff of air shoots him into the air: flop.
// ===========================================================================
RIG.aura = true; RIG.breath = true; RIG.acting = true; PHYS.g = 3000;
const LANE = CS.ground, PR = SPEC.pip.R, GR = SPEC.grim.R;
const CUES = []; const cue = (t, n, g = 1, p = 1) => CUES.push({ t: +t.toFixed(3), n, g, p });
const AT = (tr, t, f) => { const s = tr.t; tr.t = t; f(tr); tr.t = Math.max(s, tr.t); };
const STAND = { x0: 1380, x1: 1820, top: 1360, step: 1450 }, CART = 260, TANK = 1980, PIPX = 720;
// ------------------------------- Pip --------------------------------------------------------------
const P = track('pip', 330, LANE, { expr: 'happy', set: { faceX: 0.3, faceLook: true } });
P.hopTo(PIPX, { n: 3, h: 40, d: 1.2 }).face(1);
const POP1 = 1.62;
P.wait(1.0).hopTo(CART + 1.4 * PR, { n: 3, h: 30, d: 1.0 }).face(-1);
const TAKE = P.t + 0.3;
P.wait(0.9).hopTo(PIPX, { n: 3, h: 30, d: 1.1 }).face(1);
const D = [8.2, 9.0, 9.8], BONK = 10.35;
const INFL = [12.25, 13.5], FLOAT = [13.6, 15.7], STEAL = 15.75, IDEA = 17.0, HORN = 18.2, POKE = 18.45, ZIP = [18.5, 21.9], CRASH = 21.9;
const STAR_DOWN = [22.4, 24.9], PEEL = 25.6, FLAT = 26.05, PUFF = 30.2, FLOP = 31.05;
const T_END = 33.4; window.T_TOTAL = T_END;
P.at(BONK + 0.4).jumpTo(PIPX, LANE, { h: 70 });                             // giggle hop
P.at(STAR_DOWN[1] - 0.1).jumpTo(PIPX, LANE, { h: 90 });                     // catches the star
P.at(27.5).hopTo(PIPX + 180, { n: 2, h: 26, d: 0.6 });
P.at(FLOP + 0.3).jumpTo(PIPX + 180, LANE, { h: 120 }).wait(T_END + 0.3 - P.t);
// ------------------------------- Grim ------------------------------------------------------------------
const GSTEP = [1640, STAND.step];
const G = track('grim', GSTEP[0], GSTEP[1], { expr: 'evil', set: { faceX: -0.3, faceLook: true }, lane: LANE });
G.face(-1);
G.at(11.0).jumpTo(TANK - 1.2 * GR, LANE, { h: 160 }).face(1);
const gIn = G.t;
const floatPath = t => { const k = E.io(seg(t, FLOAT[0], FLOAT[1])); return { x: lerp(TANK - 1.2 * GR, PIPX + 40, k), y: lerp(LANE, 1150, k) + Math.sin(t * 3) * 14 }; };
const zipPath = t => { const u = seg(t, ZIP[0], ZIP[1]), a = floatPath(ZIP[0] - 0.01);   // let-go balloon: loops and zig-zags, ends in the dart board
  const x = lerp(a.x, 1600, E.i2(u)) + Math.sin(u * 14) * 320 * (1 - u), y = lerp(a.y - 200 * Math.sin(Math.PI * u), 1250, E.i2(u)) - Math.abs(Math.cos(u * 11)) * 260 * (1 - u); return { x, y }; };
G.at(INFL[0]).path(FLOAT[0] - INFL[0], t => ({ x: TANK - 1.2 * GR, y: LANE, scale: 1 + 0.8 * E.back(seg(t, INFL[0] + 0.2, INFL[1])), noLean: true }));
G.path(ZIP[0] - FLOAT[0], t => { const p = t < FLOAT[1] ? floatPath(t) : { x: PIPX + 40, y: lerp(1150, 980, seg(t, STEAL, ZIP[0])) + Math.sin(t * 3) * 14 }; return { x: p.x, y: p.y, air: true, scale: 1.8, noLean: true, rot: 0.06 * Math.sin(t * 2) }; });
G.path(CRASH - ZIP[0], t => { const p = zipPath(t), q = zipPath(t + 0.02); return { x: p.x, y: p.y, air: true, scale: lerp(1.8, 1.0, seg(t, ZIP[0], ZIP[1])), rot: Math.atan2(q.y - p.y, q.x - p.x) + Math.PI / 2, noLean: true }; });
G.path(PEEL - CRASH, t => ({ x: 1600, y: 1250, air: true, sx: 1.35, sy: 0.6, noLean: true }));
G.path(FLAT - PEEL, t => { const k = seg(t, PEEL, FLAT); return { x: 1600 - 140 * k, y: 1250 + (LANE - 1250) * k * k, air: k < 1, sx: 1.35, sy: 0.6, rot: -0.3 * k, noLean: true }; });
G.path(PUFF - FLAT, t => ({ x: 1460, y: LANE, sx: lerp(1.5, 1.25, seg(t, FLAT, FLAT + 1)), sy: lerp(0.5, 0.75, seg(t, FLAT, FLAT + 1)), noLean: true }));
G.path(FLOP - PUFF, t => { const a = arc(t, PUFF, FLOP, 1460, LANE, 1300, LANE, 330); return { x: a.x, y: a.y, air: t < FLOP, rot: -TAU * 1.25 * seg(t, PUFF, FLOP), sx: 1.1, sy: 0.9, noLean: true }; }, { land: 0.5 });
G.path(T_END + 0.3 - FLOP, t => ({ x: 1300, y: LANE, rot: -Math.PI / 2 * E.o(seg(t, FLOP, FLOP + 0.2)), sx: 1.25, sy: 0.75, noLean: true }));
// ------------------------------- acting ---------------------------------------------------------------
const HOLD = [REST_HANDS[0], [1.0, -0.6]];
AT(P, 0, p => p.hands(HOLD, 0.01).look([PIPX + 300, 1100]).vo('hum', { pitch: 1.25 }));
AT(P, POP1 + 0.05, p => p.impact(0.3).expr('shock').look([PIPX + 60, 1180]).hands(null, 0.2));
AT(P, POP1 + 0.7, p => p.expr('sad').vo('aww', { pitch: 1.3 }));
AT(P, 2.5, p => p.look('grim').expr('angry').vo('hmph', { pitch: 1.25 }));
AT(P, 4.6, p => p.look([CART, 1100]).expr('happy'));
AT(P, TAKE - 0.2, p => p.hands(p.handPose(1, 1.2, -0.8), 0.2));
AT(P, TAKE + 0.2, p => p.hands(HOLD, 0.3).expr('joy').vo('yay', { pitch: 1.3 }));
AT(P, 7.5, p => p.look([PIPX + 80, 1050]).expr('happy'));
for (const t of D) AT(P, t + 0.06, p => p.impact(0.2).expr('shock'));
AT(P, D[1] + 0.4, p => p.expr('angry').look('grim'));
AT(P, BONK + 0.15, p => p.expr('laugh').vo('giggle', { n: 4, pitch: 1.3 }));
AT(P, INFL[0] + 0.3, p => p.expr('confused').look('grim'));
AT(P, STEAL - 0.4, p => p.expr('shock'));
AT(P, STEAL + 0.05, p => p.hands(null, 0.2).expr('sad').vo('aww', { pitch: 1.3 }));
AT(P, IDEA, p => p.expr('excited').cue('ding', 0.6, 1.4));
AT(P, IDEA + 0.6, p => p.hands([[0.55, -0.15], [0.75, -0.1]], 0.25).expr('evil'));
AT(P, HORN, p => p.expr('bite').look('grim'));
AT(P, POKE + 0.3, p => p.hands(null, 0.3).expr('shock'));
AT(P, CRASH + 0.2, p => p.expr('laugh').vo('laugh', { n: 4, pitch: 1.3 }));
AT(P, STAR_DOWN[0] + 0.3, p => p.look([PIPX + 30, 1000]).expr('excited'));
AT(P, STAR_DOWN[1] - 0.15, p => p.hands(HOLD, 0.2).expr('joy').vo('yay', { pitch: 1.35 }));
AT(P, FLAT + 0.3, p => p.look('grim').expr('laugh').vo('giggle', { n: 3, pitch: 1.3 }));
AT(P, PUFF + 0.1, p => p.expr('shock'));
AT(P, FLOP + 0.2, p => p.expr('laugh').vo('laugh', { n: 3, pitch: 1.35 }));
AT(G, 0, g => g.look([PIPX + 60, 1200]).hands([[-1.0, 0.1], [1.1, -0.9]], 0.01));
for (const t of [1.3, ...D]) { AT(G, t - 0.3, g => g.hands([[-1.0, 0.1], [0.4, -1.5]], 0.15)); AT(G, t - 0.05, g => g.hands([[-1.0, 0.1], [-1.3, -0.5]], 0.07).cue('whoosh', 0.5, 1.5)); }
AT(G, 2.2, g => g.expr('laugh').vo('laugh', { n: 4 }).hands(null, 0.3).look('pip'));
AT(G, 4.6, g => g.expr('evil').vo('giggle', { n: 2 }));
AT(G, D[1] + 0.2, g => g.expr('laugh').vo('laugh', { n: 2 }));
AT(G, BONK, g => g.impact(0.35).expr('strain').vo('oof'));
AT(G, BONK + 0.5, g => g.expr('angry').set({ steam: 1 }).vo('grr', { d: 0.5 }));
AT(G, gIn, g => g.set({ steam: undefined }).look([TANK, 1350]).expr('evil').hands([[-0.6, 0.0], [1.1, -0.1]], 0.2));
AT(G, INFL[0] + 0.3, g => g.expr('strain').vo('strain', { d: 1.0 }));
AT(G, INFL[1], g => g.hands(null, 0.3).expr('excited').look('pip'));
AT(G, FLOAT[0] + 0.4, g => g.expr('evil').vo('giggle', { n: 3, pitch: 0.85 }));
AT(G, STEAL - 0.25, g => g.hands([[-1.0, 0.2], [0.6, 0.9]], 0.2));
AT(G, STEAL + 0.1, g => g.hands(HOLD.map(([x, y]) => [-x, y]), 0.3).expr('laugh').vo('laugh', { n: 5, pitch: 0.85 }));
AT(G, POKE, g => g.impact(0.4).expr('shock').hands([[-1.4, -1.2], [1.4, -1.2]], 0.1).vo('scream', { d: 1.6, pitch: 1.2 }));
AT(G, CRASH, g => g.impact(0.5).expr('strain').hands(null, 0.2));
AT(G, PEEL - 0.4, g => g.expr('confused').set({ dizzy: 1 }));
AT(G, FLAT, g => g.set({ dizzy: undefined }).expr('angry').look('pip').set({ steam: 1 }).vo('grr', { d: 0.6 }));
AT(G, 28.3, g => g.expr('sad').set({ sweat: 1 }));
AT(G, 29.4, g => g.expr('angry').set({ sweat: undefined }).vo('hmph'));
AT(G, PUFF, g => g.expr('shock').set({ steam: undefined }).vo('whoa'));
AT(G, FLOP, g => g.impact(0.5).expr('strain').vo('oof'));
P.build(); G.build(); linkProps();
// ------------------------------- balloons, darts, horn ---------------------------------------------------
const BCOL = { red: '#ff2a4a', blue: '#3a8aff', green: '#5ad84a' };
const pipB = [{ col: 'red', t0: 0, t1: POP1, dx: 20, L: 250 }, { col: 'blue', t0: TAKE, t1: D[0] + 0.3, dx: -50, L: 270 }, { col: 'green', t0: TAKE, t1: D[1] + 0.3, dx: 60, L: 240 }];
const pipBy = t => t < TAKE ? null : null;
const DARTS = [[1.3, POP1, 'red'], [D[0], D[0] + 0.3, 'blue'], [D[1], D[1] + 0.3, 'green']];
function handOf(id, t, i) { const s = evalChar(id, t); return handWorld(id, t, i, s); }
function balloonPos(b, t) { const h = handOf('pip', t, 1); return [h[0] + b.dx + Math.sin(t * 1.7 + b.dx) * 12, h[1] - b.L]; }
function starPos(t) {   // foil star: Pip's hand → Grim's hand → drifts down to Pip
  if (t < TAKE) return [CART + 20, 1180]; if (t < STEAL) { const h = handOf('pip', t, 1); return [h[0] - 10, h[1] - 300]; }
  if (t < POKE) { const h = handOf('grim', t, 0); return [h[0], h[1] - 320]; }
  if (t < STAR_DOWN[0]) { const h = handOf('grim', POKE, 0); return [h[0], h[1] - 320 - (t - POKE) * 60]; }
  const h0 = handOf('grim', POKE, 0), hp = handOf('pip', STAR_DOWN[1], 1), k = seg(t, STAR_DOWN[0], STAR_DOWN[1]);
  if (t < STAR_DOWN[1]) return [lerp(h0[0], hp[0] - 10, E.io(k)) + Math.sin(t * 4) * 40 * (1 - k), lerp(h0[1] - 320 - (STAR_DOWN[0] - POKE) * 60, hp[1] - 300, E.io(k))];
  const h = handOf('pip', t, 1); return [h[0] - 10, h[1] - 300]; }
function dartAt(t) {   // [x, y, rot] of the dart in flight
  for (const [t0, t1, col] of DARTS) if (t >= t0 && t < t1) { const h = handOf('grim', t0, 1), b = col === 'red' ? balloonPos(pipB[0], t1) : balloonPos(pipB[col === 'blue' ? 1 : 2], t1), k = seg(t, t0, t1); return [lerp(h[0], b[0], k), lerp(h[1], b[1], k) - 60 * Math.sin(Math.PI * k), Math.PI]; }
  if (t >= D[2] && t < BONK) { const h = handOf('grim', D[2], 1), s = starPos(D[2] + 0.28), g = evalChar('grim', BONK), k = seg(t, D[2], D[2] + 0.28);
    if (t < D[2] + 0.28) return [lerp(h[0], s[0] + 40, k), lerp(h[1], s[1], k), Math.PI]; const k2 = seg(t, D[2] + 0.28, BONK); return [lerp(s[0] + 40, g.x - 20, k2), lerp(s[1], g.y - 2 * GR, k2) - 140 * Math.sin(Math.PI * k2), k2 * 8]; }
  return null;
}
function drawDart(x, y, r) { X.save(); X.translate(x, y); X.rotate(r); line(-40, 0, 40, 0, '#ffd23f', 7); poly([40, 0, 56, -6, 56, 6], '#c8c8d8', 3); poly([-40, 0, -58, -14, -50, 0, -58, 14], '#ff3d7f', 3); X.restore(); }
function drawBalloon(x, y, hx, hy, col, r = 1) { X.beginPath(); X.moveTo(hx, hy); X.quadraticCurveTo((x + hx) / 2 + 20, (y + hy) / 2, x, y + 70 * r); X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.stroke();
  ell(x, y, 54 * r, 64 * r, col, 6); ell(x - 18 * r, y - 22 * r, 10 * r, 18 * r, 'rgba(255,255,255,.6)', 0, 0.4); poly([x - 9, y + 62 * r, x + 9, y + 62 * r, x, y + 74 * r], col, 4); }
function drawStar(x, y, hx, hy, t) { X.beginPath(); X.moveTo(hx, hy); X.quadraticCurveTo((x + hx) / 2 - 20, (y + hy) / 2, x, y + 70); X.strokeStyle = '#ffffff'; X.lineWidth = 3; X.stroke();
  star(x, y, 80, lgrad(x - 80, y - 80, x + 80, y + 80, ['#ffffff', '#c8d8ff', '#a8a8d8', '#ffffff']), 7, Math.sin(t * 2) * 0.1); glowDot(x - 20, y - 20, 50, '#ffffff', 0.5 + 0.3 * Math.sin(t * 5)); }
function popFx(x, y, t0, t, col) { const a = t - t0; if (a < 0 || a > 0.5) return; withAlpha(1 - a / 0.5, () => { star(x, y, 40 + a * 260, '#fff6a0', 0, a * 3, 8, 0.4); const R = rng(Math.round(x)); for (let i = 0; i < 8; i++) { const an = R() * TAU; rr(x + Math.cos(an) * a * 500, y + Math.sin(an) * a * 500 + 900 * a * a, 22, 12, 4, col, 3); } }); }
// dart-game board balloons (they all pop when Grim crashes in)
const BOARD = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) BOARD.push([STAND.x0 + 60 + c * 80 + (r % 2) * 40, 960 + r * 110, ['red', 'blue', 'green'][(r + c) % 3], CRASH + Math.hypot(c - 2.2, r - 1) * 0.11]);
function drawStand(t) {   // dart game: back board with balloons, striped awning, counter (front drawn separately)
  const S = STAND; rr(S.x0, 880, S.x1 - S.x0, 400, 12, '#2a3a8a', 6);
  for (const [x, y, col, tp] of BOARD) { if (t < tp) { ell(x, y, 34, 40, BCOL[col], 5); ell(x - 10, y - 14, 7, 11, 'rgba(255,255,255,.6)', 0, 0.4); } popFx(x, y, tp, t, BCOL[col]); }
  for (const x of [S.x0 - 10, S.x1 - 20]) rr(x, 760, 30, LANE - 760, 6, '#ffffff', 5);
  rr(S.x0 - 50, 720, S.x1 - S.x0 + 100, 60, 12, '#ff3d7f', 6); for (let x = S.x0 - 50, i = 0; x < S.x1 + 50; x += 64, i++) { X.beginPath(); X.moveTo(x, 780); X.arc(x + 32, 780, 32, 0, Math.PI); sty(i % 2 ? '#ffffff' : '#ffd23f', 5); X.fill(); X.stroke(); }
}
function drawCounter() { const S = STAND; rr(S.x0 - 20, S.top, S.x1 - S.x0 + 40, LANE - S.top, 10, '#ffb21f', 6); for (let i = 0; i < 6; i++) star(S.x0 + 40 + i * 75, S.top + 120, 22, CS_COL[i], 4); rr(S.x0 - 30, S.top - 10, S.x1 - S.x0 + 60, 30, 8, '#ff6a2a', 5); }
function drawCart(t) { const x = CART; rr(x - 110, LANE - 200, 220, 140, 16, '#3ad1ff', 6); for (const dx of [-70, 70]) circ(x + dx, LANE - 50, 30, OL, 0);
  if (t < TAKE) for (const [i, c] of ['blue', 'green'].entries()) drawBalloon(x - 40 + i * 80, 1150 - i * 40, x - 10 + i * 20, LANE - 200, BCOL[c], 0.9);
  for (const [i, c] of ['red', 'blue', 'green', 'red'].entries()) drawBalloon(x - 90 + i * 60, 1060 + (i % 2) * 70, x - 20 + i * 12, LANE - 200, BCOL[c], 0.8); }
function drawTank(t) { const x = TANK; rr(x - 45, LANE - 330, 90, 330, 40, '#c8d8e8', 6); rr(x - 18, LANE - 370, 36, 50, 8, '#8a8aa8', 5); circ(x, LANE - 380, 16, '#ff3d7f', 4);
  const g = evalChar('grim', t), on = t > INFL[0] && t < INFL[1]; if (t > 11.6 && t < FLOAT[0] + 0.2) { const h = handWorld('grim', t, 1, g); X.beginPath(); X.moveTo(x, LANE - 370); X.quadraticCurveTo(x - 40, LANE - 470, h[0], h[1]); X.strokeStyle = OL; X.lineWidth = 12; X.stroke(); X.strokeStyle = '#ff6a2a'; X.lineWidth = 6; X.stroke(); }
  if (on) for (let i = 0; i < 3; i++) { const k = (t * 3 + i / 3) % 1; withAlpha(1 - k, () => circ(x + 10, LANE - 400 - k * 60, 8 + k * 10, '#e8f4ff', 3)); } }
function drawHorn(t) { if (t < IDEA + 0.6 || t > POKE + 0.8) return; const h = handOf('pip', t, 1), k = t < HORN ? 0 : t < POKE ? E.o(seg(t, HORN, POKE)) : 1 - seg(t, POKE + 0.3, POKE + 0.8);
  const g = evalChar('grim', POKE), tip = [g.x - 30, g.y - 10], L = Math.hypot(tip[0] - h[0], tip[1] - h[1]) * k, a = Math.atan2(tip[1] - h[1], tip[0] - h[0]);
  X.save(); X.translate(h[0], h[1]); X.rotate(a); poly([-10, -14, 40, -8, 40, 8, -10, 14], '#ffd23f', 5);
  if (L > 30) { X.beginPath(); X.moveTo(40, 0); X.lineTo(40 + L, 0); X.strokeStyle = OL; X.lineWidth = 26; X.stroke(); X.strokeStyle = '#ff3d7f'; X.lineWidth = 18; X.stroke(); for (let s = 60; s < L; s += 40) line(40 + s, -9, 40 + s, 9, '#ffffff', 4); }
  else { X.beginPath(); X.arc(48, 10, 14, -Math.PI / 2, Math.PI * 1.4); X.strokeStyle = '#ff3d7f'; X.lineWidth = 12; X.stroke(); } X.restore(); }
// ------------------------------- sound / camera -----------------------------------------------------------
cue(POP1, 'pop', 1.0, 1.0); hitStop(POP1, 0.07); for (const t of D.slice(0, 2)) { cue(t + 0.3, 'pop', 1.0, 1.1); camPunch(t + 0.3, 0.05); }
cue(D[2] + 0.28, 'ting', 0.9, 1.2); cue(BONK, 'bonk', 1.0, 1.0); hitStop(BONK, 0.07); camPunch(BONK, 0.07);
cue(INFL[0], 'steam', 0.6, 1.4); cue(INFL[0] + 0.3, 'slide_up', 0.7, 0.8); cue(INFL[1] - 0.2, 'boing_big', 0.6, 1.2); cue(STEAL, 'yank', 0.7, 1.2);
cue(HORN, 'beep', 0.8, 0.7); cue(HORN + 0.05, 'reel', 0.6, 1.6); cue(POKE, 'pop', 0.7, 1.6); hitStop(POKE, 0.08);
for (let t = ZIP[0]; t < ZIP[1]; t += 0.55) cue(t, 'raspberry', 0.8, 0.9 + (t - ZIP[0]) * 0.15);
cue(CRASH, 'crash', 0.8, 1.1); addShake(CRASH, 18, 0.4); camPunch(CRASH, 0.09); for (const [, , , tp] of BOARD) cue(tp, 'pop', 0.45, 0.9 + (tp - CRASH) * 2);
cue(STAR_DOWN[0], 'glitter', 0.5); cue(FLAT, 'squish', 0.9, 0.8); cue(PUFF, 'raspberry', 1.0, 1.3); cue(FLOP, 'thud', 0.8, 1.0); addShake(FLOP, 10, 0.3);
const MUSIC = [{ t0: 0, t1: POP1, style: 'happy' }, { t0: 2.2, t1: D[0], style: 'sneaky' }, { t0: D[0], t1: INFL[0], style: 'chase' }, { t0: INFL[0], t1: POKE, style: 'tension' }, { t0: CRASH + 0.4, t1: T_END - 0.3, style: 'party' }];
window.CUES = CUES; window.MUSIC = MUSIC;
const SHOT = shots([
  { t: 0, on: ['pip'], size: 'medium', follow: true }, { t: 2.2, on: ['grim'], size: 'close' }, { t: 4.4, on: ['pip'], size: 'medium', follow: true },
  { t: 7.6, on: ['pip', 'grim'], size: 'wide' }, { t: 10.1, on: ['grim'], size: 'close' }, { t: 11.3, on: ['grim'], size: 'medium', follow: true },
  { t: 13.6, on: ['pip', 'grim'], size: 'wide', follow: true }, { t: 16.9, on: ['pip'], size: 'close' }, { t: 18.1, on: ['pip', 'grim'], size: 'wide', follow: true },
  { t: CRASH + 0.4, on: ['pip', 'grim'], size: 'wide' }, { t: FLAT + 0.2, on: ['grim'], size: 'close' }, { t: 27.4, on: ['pip', 'grim'], size: 'wide' },
], { end: T_END });
const CUTS = SHOT.cuts; const cam = smoothCam(SHOT.cam, CUTS, { end: T_END, maxPx: 90 });
window.QA = { surfaces: [{ name: 'step', y: STAND.step, x0: STAND.x0, x1: STAND.x1 }], ignore: [{ check: 'floating', who: 'grim', t0: INFL[0], t1: FLOP }, { check: 'prop-floating' }, { check: 'hand-jitter', t0: 0, t1: 0.3 }, { check: 'hand-jitter', who: 'grim', t0: POKE - 0.1, t1: POKE + 0.2 },
  ...[1.3, ...D].map(t => ({ check: 'hand-jitter', who: 'grim', t0: t - 0.1, t1: t + 0.1 }))] };   // dart throws: deliberate 4-frame snap
// ------------------------------- render ---------------------------------------------------------------------
function drawScene(t) {
  const c = cam(t), p = evalChar('pip', t), g = evalChar('grim', t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  csSky(c, t); csFarLayer(c, t); csMidLayer(c, t); applyCam(c, t);
  csGround(c, t, c.x - W / c.z, c.x + W / c.z);
  drawStand(t); drawCart(t); drawTank(t);
  const behind = t < 11.0;                                        // Grim behind the counter until he hops out
  if (behind) drawActor('grim', t, g);
  drawCounter();
  shadow(p.x, LANE + 4, LANE - p.y, 110, 0.25); if (!behind) shadow(g.x, LANE + 4, LANE - g.y, 110 * (g.scale || 1), 0.25);
  if (!behind) drawActor('grim', t, g);
  drawActor('pip', t, p);
  const hp = handOf('pip', t, 1);
  for (const b of pipB) { if (t >= b.t0 && t < b.t1) { const [x, y] = balloonPos(b, t); drawBalloon(x, y, hp[0], hp[1], BCOL[b.col]); } popFx(...balloonPos(b, b.t1), b.t1, t, BCOL[b.col]); }
  if (t >= TAKE - 0.01 || true) { const s = starPos(t), h = t < TAKE ? [CART, LANE - 200] : t < STEAL ? hp : t < POKE ? handOf('grim', t, 0) : t < STAR_DOWN[1] ? [s[0], s[1] + 120] : hp; drawStar(s[0], s[1], h[0], h[1], t); }
  const d = dartAt(t); if (d) drawDart(d[0], d[1], d[2]);
  drawHorn(t);
  if (t > ZIP[0] && t < ZIP[1]) for (let i = 1; i < 6; i++) { const q = zipPath(t - i * 0.05); withAlpha(0.5 - i * 0.08, () => puff(q.x, q.y - GR, 30 + i * 8, 1)); }
  if (t > PUFF && t < PUFF + 0.6) for (let i = 0; i < 4; i++) puff(1460 + 40 + i * 30, LANE - 40 - i * 20, 30 + i * 10, 1 - seg(t, PUFF, PUFF + 0.6));
  drawImpactFrames(t);
  for (const e of P.events) if (e.type === 'land') dust(e.x, LANE, e.t, t, 4, 44);
  X.setTransform(1, 0, 0, 1, 0, 0); grade(t, 0);
}
function renderFrame(f) { renderBlurred(tt => drawScene(warpTime(tt)), f / FPS, CUTS, 3); }
window.renderFrame = renderFrame; window.ready = true;
