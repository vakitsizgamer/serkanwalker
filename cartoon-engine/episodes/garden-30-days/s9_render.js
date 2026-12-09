'use strict';
// ===========================================================================
//  Render: cold open (the storm knock, then a fast rewind to day 1), world drawing, effects, sound export.
// ===========================================================================
const byT = (a, b) => a[0] - b[0];
for (const k in ST) ST[k].sort(byT);
for (const k in HOSE) HOSE[k].sort(byT);
for (const k of ['vis', 'x', 'dir', 'mood', 'eyes', 'shake', 'turbo', 'y']) VAC[k].sort(byT);
P.build(); G.build(); linkProps();
window.T_TOTAL = T_END;

// ------------------------------- cold open ------------------------------------
const HOOK = 10.4, D1T = D1, REW = D1T - HOOK, REW_SPAN = 9.6;
function srcT(t) {
  if (t < HOOK) return HOOK_SRC + t;
  if (t < D1T) return HOOK_SRC + HOOK - REW_SPAN * E.io(seg(t, HOOK, D1T));
  return t;
}
{ const extra = [];
  for (const c of CUES) if (c.t >= HOOK_SRC && c.t < HOOK_SRC + HOOK) extra.push(Object.assign({}, c, { t: +(c.t - HOOK_SRC).toFixed(3) }));
  CUES.push(...extra); cue(HOOK + 0.02, 'rewind', 0.9); cue(D1T - 0.05, 'pop', 0.6, 0.8);
  MUSIC.push({ t0: 0, t1: HOOK, style: 'storm' }); }

// ------------------------------- tally: one mark per morning ----------------------
const TALLY_T = [TALLY0];
for (let d = 2; d <= 30; d++) { const tc = timeOfHour((d - 1) * 24 + 6, TALLY_T[TALLY_T.length - 1] + 0.01); if (tc == null) break; TALLY_T.push(tc); }
function tallyAt(t) { let n = 0; for (const tc of TALLY_T) n += clamp((t - tc) / 0.35); return n; }

// ------------------------------- camera ---------------------------------------
const SHOT = shots(SH, { end: T_END, at: [0.5, 0.58] });
const CUTS = SHOT.cuts, cam = SHOT.cam;

// ------------------------------- world helpers --------------------------------
function vacAt(t) {
  const x = kf(t, VAC.x), v = (kf(t + 0.03, VAC.x) - kf(t - 0.03, VAC.x)) / 0.06;
  let sq = 0; for (const tb of VAC.sq) if (t >= tb) sq += 0.2 * Math.exp(-(t - tb) * 8) * Math.cos((t - tb) * 30);
  return { x, y: kf(t, VAC.y), dir: step(t, VAC.dir), mood: step(t, VAC.mood), eyes: kf(t, VAC.eyes), shake: Math.max(kf(t, VAC.shake), Math.abs(v) > 300 ? 0.3 : 0), turbo: step(t, VAC.turbo), tilt: Math.abs(v) > 300 ? -Math.sign(v) * 0.05 : 0, sq, t, vis: step(t, VAC.vis) };
}
const fxOn = (type, t) => FXL.filter(f => f.type === type && t >= f.t0 && t < f.t1);
function swingAngle(t) { return (SWING_FN ? SWING_FN(t) : 0) + 0.02 * Math.sin(t * 1.3) + stv('storm', t) * 0.22 * Math.sin(t * 2.2); }
function floodY(t) { return stv('flood', t); }
function drawInside(t) {
  for (const id of ['grim', 'pip']) { const s = evalChar(id, t); if (!s.hidden && s.inside) drawActor(id, t, s); }
}
const GARDEN_HOUSE = t => house30(t, { door: stv('door', t), light: stv('light', t), tv: stv('tv', t), curtain: stv('curt', t), water: stv('water', t), gush: stv('gush', t), inside: drawInside });
function umbrellaClosed(x, gy) { X.save(); X.translate(x, gy); X.rotate(0.12); line(0, 0, 0, -190, '#6a4a2a', 7); poly([-16, -60, 16, -60, 6, -200, -6, -200], '#ff5a7a', 5); X.beginPath(); X.arc(-12, -10, 12, 0, Math.PI); X.strokeStyle = '#6a4a2a'; X.lineWidth = 6; X.stroke(); X.restore(); }
function nozzleTip(t) {
  if (step(t, HOSE.loose)) { const a = Math.sin(t * 7) * 0.9 + Math.sin(t * 3.1) * 0.5, x = 790 + Math.sin(t * 5) * 20, y = 1580; return { x, y, a: Math.PI + a * 0.6 - 0.3, hand: [x, y] }; }
  const s = evalChar('grim', t), h = handWorld('grim', t, 1, s), hold = s.hold;
  const tilt = hold && hold === s.hold ? null : null;
  // the nozzle angle used by the HOLD factory at this time (approximate: aim up while spraying, at the face at the blast)
  const tg = step(t, HOSE.tgt), self = tg === 'face';
  const a = self ? Math.PI - 0.5 : -0.55;
  return { x: h[0] + Math.cos(a) * 70, y: h[1] + Math.sin(a) * 70, a, hand: h };
}
function hoseTarget(t, tip) {
  const tg = step(t, HOSE.tgt);
  if (Array.isArray(tg)) return tg;
  if (tg === 'pip') { const s = evalChar('pip', t); return [s.x, s.y - PR]; }
  if (tg === 'umb') { const h = handWorld('pip', t, 0); return [h[0] - 110, h[1] - 200]; }
  if (tg === 'face' || tg === 'grim') { const s = evalChar('grim', t); return [s.x, s.y - GR]; }
  return [tip.x + 300, tip.y];
}
function drawHose(t) {
  if (!step(t, HOSE.vis)) return;
  const tip = nozzleTip(t);
  hoseLine30(Y30.reel, 1540, tip.hand[0], tip.hand[1]);
  if (step(t, HOSE.loose)) nozzle30(tip.hand[0], tip.hand[1], tip.a);
  const amt = kf(t, HOSE.amt); if (amt <= 0.01) return;
  const [tx, ty] = hoseTarget(t, tip), self = step(t, HOSE.tgt) === 'face';
  hoseStream30(tip.x, tip.y, tx, ty, t, amt, self ? 0 : Math.min(220, Math.abs(tx - tip.x) * 0.25));
  if (step(t, HOSE.tgt) === 'umb') withAlpha(amt, () => { for (let i = 0; i < 10; i++) { const k = (t * 3 + i / 10) % 1; circ(tx + 40 + k * 160 * Math.cos(i), ty - 60 * k + 300 * k * k, 7 * (1 - k) + 2, 'rgba(170,225,255,.9)', 0); } });
}
function plankHeap(t) {
  for (const [tc, x] of PLANKS) { if (t < tc) continue;
    for (let i = 0; i < 6; i++) { const k = clamp((t - tc - i * 0.08) / 0.55), x0 = Y30.wood - 110 + (i % 3) * 110, y0 = LANE - 30 - Math.floor(i / 3) * 30, x1 = x - 120 + i * 48, y1 = LANE - 18 - (i % 3) * 22 - (i > 2 ? 26 : 0);
      if (k <= 0) { plank30(x0, y0, 0, 200); continue; }
      const a = arc(k, 0, 1, x0, y0, x1, y1, 160 + i * 30); plank30(a.x, a.y, lerp(0, (hash(i) - 0.5) * 1.4 + (i % 2 ? 0.3 : -0.3), k) + (1 - k) * i * 2, 200); } }
}
function drawFx(t) {
  for (const f of FXL) { if (t < f.t0 || t >= f.t1) continue; const k = seg(t, f.t0, f.t1), a = t - f.t0;
    switch (f.type) {
      case 'water': { const h = handWorld(f.who, t, 1), sx = h[0] + 100, sy = h[1] - 60; for (let i = 0; i < 9; i++) { const q = (a * 1.8 + i / 9) % 1; circ(sx + 20 * q + Math.sin(i * 3) * 8, sy + q * (LANE - 20 - sy), 7 - 3 * q, 'rgba(120,200,255,.9)', 0); } break; }
      case 'sparkles': sparkles(f.x, f.y, f.t0, t, 12, 380, f.t1 - f.t0); break;
      case 'bubbles': { const s = evalChar(f.who, t); withAlpha(1 - seg(t, f.t1 - 0.6, f.t1), () => { for (let i = 0; i < 12; i++) { const q = (a * 0.5 + hash(i)) % 1; X.beginPath(); X.arc(s.x + Math.sin(i * 2.4 + a * 2) * 110, s.y - PR - 60 - q * 260, 10 + 12 * hash(i + 3), 0, TAU); X.fillStyle = 'rgba(255,255,255,.25)'; X.fill(); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 3; X.stroke(); } }); break; }
      case 'smoke': for (let i = 0; i < 6; i++) { const q = (a * 0.7 + i / 6) % 1; puff(f.x + Math.sin(i * 2 + a) * 30, f.y - q * 260 * (f.s || 1), (40 + 60 * q) * (f.s || 1), 0.55 * (1 - q) * (1 - k * 0.8), '#b8b8c0'); } break;
      case 'leaves': for (let i = 0; i < 14; i++) { const q = (a * 0.45 + hash(i)) % 1; X.save(); X.translate(f.x - 900 + q * 1800 + Math.sin(i) * 200, f.y + Math.sin(q * 8 + i) * 120 + i * 18 - 120); X.rotate(a * 6 + i); ell(0, 0, 16, 8, i % 2 ? '#4aa84a' : '#7ac84a', 3); X.restore(); } break;
      case 'blowerFly': { const q = seg(t, f.t0, f.t1 - 0.2), ar = arc(q, 0, 1, f.x0, LANE - 120, f.x1, 1650, 420); if (q < 1) { X.save(); X.translate(ar.x, ar.y); X.rotate(q * 9); blower30(0, 0, -1, 0, t); X.restore(); } break; }
      case 'splash': droplets(f.x, f.y, f.t0, t, 18, 700, f.t0 * 7 % 97, 1.3, 2600, 1.2); ripples(f.x, f.y + 10, f.t0, t, 3, 300); break;
      case 'sparks': for (let i = 0; i < 5; i++) { const q = (a * 3 + i / 5) % 1; withAlpha(1 - q, () => zigzag(f.x + (hash(i) - 0.5) * 80, f.y - 10, f.x + (hash(i + 4) - 0.5) * 160, f.y - 60 - q * 80, t, 1, '#ffe84a')); } break;
      case 'hearts': { const v = vacAt(t); hearts(v.x, v.y - 140, f.t0, t, 4); break; }
      case 'crumbs': crumbs(f.x, f.y, f.t0, t, 10, 5); break;
      case 'aroma': for (let j = 0; j < 3; j++) { const q = clamp(a * 0.35 - j * 0.12); if (q <= 0) continue; withAlpha(0.55 * Math.sin(Math.PI * Math.min(1, q * 1.1)) * (1 - seg(t, f.t1 - 0.8, f.t1)), () => { X.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30 * q, x = lerp(f.x0, f.x1, u), y = lerp(f.y0, f.y1, u) - Math.sin(u * Math.PI) * 220 + Math.sin(u * 30 - a * 4 + j) * 16 + j * 24; i ? X.lineTo(x, y) : X.moveTo(x, y); } X.strokeStyle = '#fff4d8'; X.lineWidth = 9; X.lineCap = 'round'; X.stroke(); }); } break;
      case 'dirt': droplets(f.x, f.y, f.t0, t, 14, 520, 31, 0.9, 2600, 1.1); for (let i = 0; i < 8; i++) { const q = clamp(a / 0.9), d = hash(i * 3 + 1); withAlpha(1 - q, () => circ(f.x + (d - 0.5) * 300 * q, f.y - 200 * q * (1 - q) * 3 * hash(i), 9, '#7a5030', 0)); } break;
      case 'bucketPeek': { const q = E.back(clamp(a / 0.5)), sink = seg(t, f.t1 - 0.6, f.t1); X.save(); X.translate(f.x - 20, LANE - 70 - 70 * q + 90 * sink); X.rotate(Math.sin(a * 3) * 0.12); bucket30(0, 0, Math.PI, 0); if (a > 0.5 && a < 2.4) { circ(-16, 52, 6, '#ff4a4a', 0); circ(16, 52, 6, '#ff4a4a', 0); } X.restore(); break; }
      case 'pour': { const h = handWorld(f.who, t, 0), g = evalChar('grim', t); for (let i = 0; i < 12; i++) { const q = (a * 1.6 + i / 12) % 1; circ(lerp(h[0] - 70, g.x, q) + Math.sin(i * 3) * 10, lerp(h[1] + 20, g.y - GR * 1.6, q), 8 - 3 * q, 'rgba(120,200,255,.9)', 0); } break; }
      case 'bushFly': { const q = clamp(a / 1.0), ar = arc(q, 0, 1, f.x, LANE - GR, f.x + 500, LANE - 40, 300); withAlpha(1 - seg(q, 0.8, 1), () => { X.save(); X.translate(ar.x, ar.y); X.rotate(q * 7); for (const [x, y, r] of [[-50, 0, 60], [50, 0, 60], [0, 20, 66]]) ell(x, y, r, r * 0.85, '#4aa84a', 6); X.restore(); }); break; }
      case 'slingFly': { const q = clamp(a / 0.5), ar = arc(q, 0, 1, f.x, LANE - GR - 60, f.x - 200, LANE - 30, 160); X.save(); X.translate(ar.x, ar.y); X.rotate(q * 12); line(0, 0, 0, 60, '#8a5a2a', 9); line(0, 0, -22, -50, '#8a5a2a', 8); line(0, 0, 22, -50, '#8a5a2a', 8); X.restore(); break; }
      case 'suck': { const v = vacAt(t), [ix, iy] = vcIntake(v.x, LANE, v.dir); vcSuction(ix, iy, v.dir, 1, t, 300); break; }
      case 'glint': { const s = 0.6 + 0.4 * Math.sin(a * 9); withAlpha(1 - seg(t, f.t1 - 0.3, f.t1), () => { X.save(); X.translate(f.x + 20, f.y - 14); X.rotate(a * 2); X.scale(s, s); poly([0, -40, 8, -8, 40, 0, 8, 8, 0, 40, -8, 8, -40, 0, -8, -8], '#fff8c0', 3); X.restore(); }); break; }
    }
  }
}
function drawFlyers(t) {
  // falling apples (bounce off the head, roll away)
  for (const [t0, t1, x0, y0, x1, y1, kind, h] of APPLES) { if (t < t0 || t > t1 + 0.8 || (kind === 'caught' && t > t1)) continue;
    let x, y; if (h && t <= t1) { const a = arc(t, t0, t1, x0, y0, x1, y1, h); x = a.x; y = a.y; } else if (kind === 'wall') { const q = (t - t1) / 0.8; x = x1 - 80 * q; y = Math.min(LANE - 20, y1 + 900 * q * q + 100 * q); } else if (t <= t1) { const q = seg(t, t0, t1); x = lerp(x0, x1, q); y = lerp(y0, y1, E.i(q)); } else { const q = (t - t1) / 0.8; x = x1 - 260 * q; y = y1 - 220 * q + 900 * q * q * 0.6; if (y > LANE - 20) y = LANE - 20; }
    withAlpha(1 - seg(t, t1 + 0.5, t1 + 0.8), () => { if (kind === 'core') { rr(x - 10, y - 26, 20, 52, 8, '#fff0c8', 4); circ(x, y - 26, 12, '#e8343a', 4); circ(x, y + 26, 12, '#e8343a', 4); } else { circ(x, y, 22, '#e8343a', 5); line(x, y - 20, x + 4, y - 32, '#5a3a1a', 4); } }); }
  // marshmallow: blown off the stick, flies to Pip, eaten
  for (const m of MARSH) { const [t0, , tc, te] = m; if (t < t0 || t >= te) continue;
    if (!m.p0) { const h = handWorld('pip', t0, 1); m.p0 = [h[0] + 165, h[1] - 60]; }
    let x, y; if (t < tc) { const h = handWorld('pip', tc, 0), a = arc(t, t0, tc, m.p0[0], m.p0[1], h[0], h[1] - 20, 420); x = a.x; y = a.y; } else { const h = handWorld('pip', t, 0); x = h[0]; y = h[1] - 20; }
    X.save(); X.translate(x, y); X.rotate((t - t0) * (t < tc ? 8 : 0)); rr(-20, -16, 40, 32, 10, '#e8c890', 5); X.restore(); }
  // the house key: flies out of Grim's hand, sinks in a puddle, waits for Pip
  if (t >= KEYFLY.t0 && t < KEYP) {
    let x = KEYFLY.x, y = LANE - 8, r = 0.4;
    if (t < KEYFLY.t1) { const a = arc(t, KEYFLY.t0, KEYFLY.t1, KEYFLY.x0, KEYFLY.y0, KEYFLY.x, floodY(KEYFLY.t1), 260); x = a.x; y = a.y; r = (t - KEYFLY.t0) * 14; }
    key30(x, y, r, 0.9);
    if (t > KEYFLY.t1 && t < KEYFLY.t1 + 1) ripples(KEYFLY.x, floodY(t), KEYFLY.t1, t, 2, 160);
  }
  for (const [t0, t1, x, y0, y1] of DROPS) if (t >= t0 && t < t1) { const y = lerp(y0, y1, E.i(seg(t, t0, t1))); ell(x, y, 9, 14, 'rgba(140,210,255,.95)', 4); }
  for (const [t0, t1, fn] of BIRD) if (t >= t0 && t < t1) { const b = fn(t); bird30(b.x, b.y, t, b.flap, 0.9); }
}
function hangingBucket(t) {
  if (!step(t, BUCKET.hang)) return;
  const x = 1360, top = PL + 34;
  if (!BUCKET.fall || t < BUCKET.fall[0]) { line(x, top, x, 1250, '#d8c098', 6); bucket30(x, 1300, 0, 1); return; }
  line(x, top, x + Math.sin((t - BUCKET.fall[0]) * 6) * 10 * Math.exp(-(t - BUCKET.fall[0])), 1190, '#d8c098', 6);
  if (t < BUCKET.fall[1]) { const q = seg(t, BUCKET.fall[0], BUCKET.fall[1]); X.save(); X.translate(x, lerp(1300, LANE - GR * 1.6, E.i(q))); X.rotate(Math.PI * q); bucket30(0, 0, 0, 1); X.restore(); }
}

// ------------------------------- the frame ------------------------------------
function drawScene(t) {
  NOW = t;
  const c = cam(t), hc = hourAt(t), storm = stv('storm', t), nightA = 1 - daylight(hc), fy = floodY(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H);
  sky30(c, hc, storm);
  applyCam(c, t);
  gardenBack(t, c);
  treeBack30(t, { apples: stv('apples', t), swing: swingAngle(t) });
  tally30(Math.min(30, tallyAt(t)), t);
  treehouse30(t, { plat: stv('plat', t), walls: stv('walls', t), roof: stv('roof', t), ladder: stv('ladder', t), deco: stv('deco', t), lamp: stv('lamp', t), thDoor: stv('thDoor', t), patch: stv('patch', t) > 0.5 });
  hangingBucket(t);
  // lawn props
  if (t >= MAT0) doorMat(MAT[0], MAT[1], LANE + 6);
  vegPatch30(stv('veg', t), t);
  fire30(Y30.fire, LANE, stv('fire', t), t);
  woodpile30(Y30.wood, LANE, Math.round(stv('wood', t)));
  { const bx = stv('boxX', t), bob = fy < 1640 ? Math.sin(t * 2.4) * 8 : 0, sh = fxOn('boxShiver', t).length ? Math.sin(t * 47) * 3 : 0;
    box30(bx + sh, Math.min(LANE, fy + 30) + bob, { sag: stv('boxSag', t), wet: stv('boxWet', t), deco: stv('boxDeco', t) > 0.5 }); }
  for (const [t0, t1, x] of UMB_STAND) if (t >= t0 && t < t1) umbrellaClosed(x, LANE);
  puddle30(KEYFLY.x, LANE, 120, t > KEYFLY.t1 ? 1 - seg(t, KEYP + 2, KEYP + 4) : 0);
  drawHose(t);
  if (typeof AMMO !== 'undefined' && step(t, AMMO)) for (let i = 0; i < 7; i++) { const x = PILE26 - 40 + (i % 4) * 30 + (i > 3 ? 15 : 0), y = LANE - 16 - (i > 3 ? 28 : 0); circ(x, y, 18, '#e8343a', 4); }
  const v = vacAt(t); if (v.vis) vcDraw(v.x, v.y + (v.y < LANE - 1 ? Math.sin(t * 3.2) * 6 : 0), v);
  // characters
  const ps = evalChar('pip', t), gs = evalChar('grim', t);
  for (const [s, w] of [[ps, 100], [gs, 110]]) if (!s.hidden && !s.inside && !s.air && s.on !== 'water' && s.on !== 'robot') shadow(s.x, (s.on === 'plat' ? PL : LANE) + 4, 0, w, 0.25);
  if (!gs.inside) drawActor('grim', t, gs);
  if (gs.on === 'water' && gs.x > 3200) waterOver(1655, 0.5);
  if (!ps.inside) drawActor('pip', t, ps);
  for (const id of ['pip', 'grim']) for (const e of TRACKS[id].events) if (e.type === 'land' && Math.abs(e.y - LANE) < 2 && fy > 1700 && t - e.t < 0.7) dust(e.x, LANE, e.t, t, 4, 36);
  plankHeap(t);
  drawFlyers(t);
  drawFx(t);
  treeFront30(t);
  flood30(fy, t);
  for (const [tb, x] of BOLTS) if (t >= tb && t < tb + 0.22) bolt30(x, c.y - H / (2 * c.z) - 100, 1500, Math.round(tb * 10));
  gardenFront(t, c);
  // night grade, then lights
  X.setTransform(1, 0, 0, 1, 0, 0);
  night30(hc, storm);
  applyCam(c, t);
  if (nightA > 0.02) {
    const L = stv('light', t) * (1 - 0.6 * stv('curt', t));
    glow30(-290, 890, 520, '255,205,130', L * nightA);
    glow30(1470, 880, 300, '255,200,120', stv('lamp', t) * nightA); glow30(1680, 950, 220, '255,200,120', stv('lamp', t) * nightA * (0.4 + 0.6 * stv('thDoor', t)));
    const fa = stv('fire', t); if (fa > 0) glow30(Y30.fire, LANE - 80, 520, '255,150,60', fa * nightA * (0.9 + 0.1 * Math.sin(t * 17)));
    if (v.vis && v.eyes > 0.5) glow30(v.x, v.y - 90, 140, v.mood === 'angry' ? '255,60,60' : '90,240,255', 0.5 * nightA);
  }
  X.setTransform(1, 0, 0, 1, 0, 0);
  rain30(t, stv('rain', t), 0.3);
  flash(0.75 * lightning30(t, LIGHTNING), '230,240,255');
  rainbow30(stv('rainbow', t));
  grade(t, 0);
  if (IRIS && t >= IRIS[0]) { const [sx, sy] = toScreen(c, IRIS[2], IRIS[3]); iris(sx, sy, lerp(W * 0.9, 0, E.io(seg(t, IRIS[0], IRIS[1])))); }
}
function vhs(t) {   // rewind look for the cold-open transition
  const k = seg(t, HOOK, HOOK + 0.15) * (1 - seg(t, D1T - 0.1, D1T));
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  X.globalAlpha = 0.22 * k; X.fillStyle = '#6a8aff'; X.fillRect(0, 0, W, H);
  X.globalAlpha = 0.5 * k; for (let i = 0; i < 4; i++) { const y = ((t * 900 + i * 300) % (H + 80)) - 40; X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(0, y, W, 10 + 8 * hash(i)); }
  X.globalAlpha = 0.18 * k; for (let y = 0; y < H; y += 6) { X.fillStyle = '#000'; X.fillRect(0, y, W, 2); }
  X.restore();
}
function renderFrame(f) {
  const t = f / FPS, tt = srcT(t);
  renderBlurred(drawScene, tt, t < D1T ? [] : CUTS, 2);
  if (t >= HOOK && t < D1T) vhs(t);
  if (t >= D1T && t < D1T + 0.25) flash(0.8 * (1 - (t - D1T) / 0.25));
  if (t < 0.12) flash(0.6 * (1 - t / 0.12));
}
window.renderFrame = renderFrame;
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: [{ x0: Y30.px0 - 10, x1: Y30.px1 + 25, y: PL, name: 'platform' }, { x0: -560, x1: -40, y: INY, name: 'inside' }],
  ignore: [{ check: 'camera-jump', t0: REC, t1: SPL10 }, { check: 'camera-jump', t0: POPC, t1: LAND25 + 0.3 }] };   // deliberate whip-follows
window.ready = true;
