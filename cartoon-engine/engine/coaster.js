'use strict';
// ===========================================================================
//  Amusement park + roller coaster set (episode 23 "Grim Sabotages the Roller Coaster"). Prefix cs.
//  Side view (2D) with parallax planes. The track is a turtle path (line / turn / loop) sampled every ~4 px,
//  so the tangent is continuous everywhere; csSimCar integrates a car along it with gravity, chain lift,
//  booster tires and brakes (realistic acceleration in dips, slow-down on climbs, airtime on crests).
// ===========================================================================
const CS = { ground: 1600, rail: 1450 };
const CS_COL = ['#ff3d7f', '#ffb21f', '#3ad1ff', '#7dff5a', '#b06bff', '#ff6a2a'];

// ------------------------------- track --------------------------------------------------------------
// ops: ['line', L, tag?] | ['turn', r, ang, tag?] (ang < 0 turns upward when heading right) | ['loop', r, drift, tag?]
function csBuildTrack(x0, y0, ops) {
  const P = [{ x: x0, y: y0, a: 0, s: 0, tag: '', loop: -1 }];
  let x = x0, y = y0, a = 0, s = 0;
  const push = (tag, loop) => P.push({ x, y, a, s, tag, loop });
  for (const op of ops) {
    if (op[0] === 'line') { const n = Math.max(1, Math.ceil(op[1] / 4)), ds = op[1] / n; for (let i = 0; i < n; i++) { x += Math.cos(a) * ds; y += Math.sin(a) * ds; s += ds; push(op[2] || ''); } }
    else if (op[0] === 'turn') { const [, r, ang, tag] = op, L = Math.abs(ang) * r, n = Math.max(1, Math.ceil(L / 4)), ds = L / n, da = ang / n;
      for (let i = 0; i < n; i++) { a += da / 2; x += Math.cos(a) * ds; y += Math.sin(a) * ds; a += da / 2; s += ds; push(tag || ''); } }
    else if (op[0] === 'loop') { const [, r, drift, tag] = op, L = TAU * r, n = Math.ceil(L / 4), ds = L / n, da = -TAU / n;
      for (let i = 0; i < n; i++) { a += da / 2; x += Math.cos(a) * ds + drift / n; y += Math.sin(a) * ds; a += da / 2; s += ds; push(tag || 'loop', (i + 1) / n); } }
  }
  const S = Float64Array.from(P.map(p => p.s));
  function idx(s) { let lo = 0, hi = S.length - 1; if (s <= 0) return [0, 0]; if (s >= S[hi]) return [hi, 0]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; } return [lo, (s - S[lo]) / (S[lo + 1] - S[lo])]; }
  function at(s) { const [i, k] = idx(s), p = P[i], q = P[Math.min(i + 1, P.length - 1)]; return { x: lerp(p.x, q.x, k), y: lerp(p.y, q.y, k), a: p.a + (q.a - p.a) * k, tag: p.tag, loop: p.loop }; }
  function curv(s) { const a0 = at(s - 12).a, a1 = at(s + 12).a; return (a1 - a0) / 24; }
  function findTag(tag) { let s0 = null, s1 = null; for (const p of P) if (p.tag === tag) { if (s0 == null) s0 = p.s; s1 = p.s; } return [s0, s1]; }
  return { P, S, len: S[S.length - 1], at, curv, findTag };
}
// Car simulation: returns carAt(t) → { s, v, acc }. o: { s0, v0, t0, t1, g, chain: [[s0, s1, v(t)]], boost: [[s0, s1, acc, vmax]],
//   brake: [[s0, s1, dec, vmin]], stop: sStop (decelerates to rest exactly there), launch: [t0, t1, acc] }
function csSimCar(TR, o) {
  const dt = 1 / 240, n = Math.ceil((o.t1 - o.t0) / dt) + 2, Sa = new Float64Array(n), Va = new Float64Array(n);
  let s = o.s0, v = o.v0 || 0, held = !!o.hold;
  for (let i = 0; i < n; i++) {
    const t = o.t0 + i * dt; Sa[i] = s; Va[i] = v;
    if (o.hold && t < o.hold) continue;
    const p = TR.at(s); let acc = (o.g || 1500) * Math.sin(p.a) - (o.drag || 0.00002) * v * Math.abs(v) - 15;
    if (o.launch && t >= o.launch[0] && t < o.launch[1]) acc += o.launch[2];
    for (const [a, b, A, vm] of o.boost || []) if (s >= a && s < b && v < vm) acc += A;
    for (const [a, b, D, vmin] of o.brake || []) if (s >= a && s < b && v > vmin) acc -= D;
    v += acc * dt;
    for (const [a, b, vf] of o.chain || []) if (s >= a && s < b) { const vc = vf(t); if (v < vc) v = vc; }
    if (o.stop != null && s > o.stop - 900 && v > 0) { const d = Math.max(1, o.stop - s), need = v * v / (2 * d); if (need > 40) v = Math.max(0, v - need * dt * 1.02); }
    if (v < 0 && (o.noBack)) v = 0;
    s += v * dt; if (o.stop != null && s >= o.stop) { s = o.stop; v = 0; }
  }
  return t => { const f = clamp((t - o.t0) / dt, 0, n - 1.001), i = Math.floor(f), k = f - i; const v = lerp(Va[i], Va[i + 1], k);
    const i0 = Math.max(0, i - 4), i1 = Math.min(n - 1, i + 4); return { s: lerp(Sa[i], Sa[i + 1], k), v, acc: (Va[i1] - Va[i0]) / ((i1 - i0) * dt) }; };
}

// ------------------------------- background (parallax) --------------------------------------------------
function csSky(c, t) {
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = lgrad(0, 0, 0, H, ['#2a7bff', '#5fb0ff', '#ffb3d9', '#ffd36a']); X.fillRect(0, 0, W, H);
  const R = rng(7);
  for (let i = 0; i < 9; i++) { const px = ((R() * 3000 - c.x * 0.05 + t * 12) % 3000 + 3000) % 3000 - 600, py = 150 + R() * 700 - (c.y - 900) * 0.04;
    withAlpha(0.9, () => { for (let j = 0; j < 4; j++) ell(px + j * 55, py + Math.sin(j * 2.1) * 12, 70 - Math.abs(j - 1.5) * 10, 38, '#fff6fb', 0); }); }
}
// parallax helper: run fn in world coords scrolled by factor f (0 = fixed to screen, 1 = world)
function csPar(c, t, f, fn) { X.save(); applyCam(c, t); X.translate(c.x * (1 - f), (c.y - 1100) * (1 - f)); fn(); X.restore(); }
function csFerris(x, y, r, t) {
  const n = 12, rot = t * 0.25;
  line(x - r * 0.55, y + r * 1.25, x, y, '#ffffff', 16); line(x + r * 0.55, y + r * 1.25, x, y, '#ffffff', 16);
  ell(x, y, r, r, null, 0); X.beginPath(); X.arc(x, y, r, 0, TAU); X.strokeStyle = '#ff3d7f'; X.lineWidth = 14; X.stroke();
  X.beginPath(); X.arc(x, y, r * 0.8, 0, TAU); X.strokeStyle = '#ffd23f'; X.lineWidth = 6; X.stroke();
  for (let i = 0; i < n; i++) { const a = rot + i * TAU / n; line(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, '#ffffff', 5); }
  for (let i = 0; i < n; i++) { const a = rot + i * TAU / n, gx = x + Math.cos(a) * r, gy = y + Math.sin(a) * r;
    line(gx, gy, gx, gy + 34, '#5a3a6a', 4); rr(gx - 30, gy + 30, 60, 46, 14, CS_COL[i % 6], 5); rr(gx - 20, gy + 38, 40, 16, 6, 'rgba(255,255,255,.7)', 0); }
  circ(x, y, 24, '#ffd23f', 6);
}
function csTent(x, y, w, h, c1, c2) {
  const n = 8; for (let i = 0; i < n; i++) poly([x + (i - n / 2) * w / n, y, x + (i + 1 - n / 2) * w / n, y, x, y - h], i % 2 ? c1 : c2, 5);
  rr(x - w / 2, y, w, h * 0.55, 6, c1, 5); for (let i = 0; i < n; i++) rr(x - w / 2 + i * w / n, y, w / n / 2, h * 0.55, 0, c2, 0);
  poly([x - w * 0.12, y + h * 0.55, x + w * 0.12, y + h * 0.55, x, y + h * 0.12], '#3a1030', 5);
  line(x, y - h, x, y - h - 50, '#5a3a6a', 5); poly([x, y - h - 50, x + 50, y - h - 38, x, y - h - 26], '#ff3d7f', 4);
}
function csDropTower(x, y, h, t) {
  rr(x - 26, y - h, 52, h, 8, '#e8e8ff', 6); for (let i = 1; i < 10; i++) line(x - 26, y - h + i * h / 10, x + 26, y - h + i * h / 10 + 20, '#b8b8e0', 4);
  const k = (Math.sin(t * 0.9) + 1) / 2, cy = y - h * 0.15 - k * h * 0.7; rr(x - 70, cy - 30, 140, 60, 20, '#ff3d7f', 6);
  for (let i = 0; i < 4; i++) circ(x - 48 + i * 32, cy - 8, 9, CS_COL[(i + 2) % 6], 3); circ(x, y - h - 18, 22, '#ffd23f', 6);
}
function csBalloonBunch(x, y, t) { for (let i = 0; i < 5; i++) { const bx = x + (i - 2) * 34 + Math.sin(t * 1.5 + i) * 6, by = y - 90 - (i % 2) * 40; line(x, y, bx, by + 36, 'rgba(255,255,255,.9)', 3); ell(bx, by, 30, 36, CS_COL[i], 5); ell(bx - 10, by - 12, 7, 11, 'rgba(255,255,255,.6)', 0, 0.4); } }
function csTree(x, y, s) { rr(x - 14 * s, y - 120 * s, 28 * s, 120 * s, 6, '#8a5a2a', 5); for (const [dx, dy, r] of [[-50, -150, 70], [50, -150, 70], [0, -210, 85], [0, -140, 80]]) circ(x + dx * s, y + dy * s, r * s, dy < -200 ? '#5fd84a' : '#3ab83a', 5); }
function csBunting(x0, x1, y, sag, t) {
  X.beginPath(); for (let i = 0; i <= 20; i++) { const k = i / 20, xx = lerp(x0, x1, k), yy = y + Math.sin(Math.PI * k) * sag; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.strokeStyle = '#fff'; X.lineWidth = 4; X.stroke();
  for (let i = 1; i < 14; i++) { const k = i / 14, xx = lerp(x0, x1, k), yy = y + Math.sin(Math.PI * k) * sag; poly([xx - 18, yy, xx + 18, yy, xx + Math.sin(t * 3 + i) * 4, yy + 44], CS_COL[i % 6], 4); }
}
function csFarLayer(c, t) {   // f 0.25: skyline of rides
  csPar(c, t, 0.25, () => {
    const R = rng(31), y = 1180;
    X.fillStyle = '#c8a0ff'; for (let i = -4; i < 14; i++) { const x = i * 520; poly([x, y + 80, x + 260, y - 120 - R() * 120, x + 520, y + 80], '#b89cf0', 0); }
    for (let i = -2; i < 7; i++) { const x = i * 1700 + 300; csFerris(x, y - 380, 300, t + i); csDropTower(x + 800, y + 80, 620, t + i * 1.3); }
  });
}
function csMidLayer(c, t) {   // f 0.55: tents, trees, balloons, bunting
  csPar(c, t, 0.55, () => {
    const y = 1420;
    X.fillStyle = '#6ad850'; X.fillRect(-6000, y, 30000, 600);
    for (let i = -6; i < 20; i++) { const x = i * 760; csTent(x + 200, y - 160, 300, 170, CS_COL[i & 3 ? 0 : 2], '#ffffff'); csTree(x + 560, y + 10, 0.9); csBalloonBunch(x + 420, y - 40, t + i); }
    for (let i = -6; i < 20; i++) csBunting(i * 760 + 200, i * 760 + 960, y - 330, 60, t);
  });
}
function csGround(c, t, x0, x1) {   // world plane: grass, paved path with pattern, fence, flowers
  const G = CS.ground;
  rr(x0, G - 30, x1 - x0, 900, 0, '#4cc83a', 0);
  rr(x0, G + 10, x1 - x0, 140, 0, '#ffd9a8', 0); line(x0, G + 10, x1, G + 10, '#e0a870', 6);
  for (let x = Math.floor(x0 / 120) * 120; x < x1; x += 120) { rr(x + 6, G + 24, 108, 50, 10, (x / 120) % 2 ? '#ffc9e0' : '#c9f0ff', 0); rr(x + 66, G + 84, 108, 50, 10, (x / 120) % 2 ? '#fff0a8' : '#d8ffc9', 0); }
  for (let x = Math.floor(x0 / 90) * 90; x < x1; x += 90) { line(x, G - 30, x, G - 110, '#ffffff', 8); ell(x, G - 116, 9, 9, '#ff3d7f', 3); }
  line(x0, G - 95, x1, G - 95, '#ffffff', 6); line(x0, G - 60, x1, G - 60, '#ffffff', 6);
  const R = rng(5); for (let x = Math.floor(x0 / 70) * 70; x < x1; x += 70) { const fx = x + R() * 40; ell(fx, G - 16, 10, 10, CS_COL[Math.floor(R() * 6)], 3); }
  // foreground strip below the path: hedge with flowers, lamp posts, benches, popcorn carts, patterned plaza
  rr(x0, G + 150, x1 - x0, 90, 0, '#3aa830', 0);
  for (let x = Math.floor(x0 / 110) * 110; x < x1; x += 110) { circ(x + 55, G + 165, 62, '#2e9a2a', 5); for (let i = 0; i < 3; i++) circ(x + 30 + i * 25, G + 140 + (i % 2) * 18, 10, CS_COL[(Math.abs(x / 110 | 0) + i) % 6], 3); }
  rr(x0, G + 230, x1 - x0, 1200, 0, '#ffe7c2', 0);
  for (let x = Math.floor(x0 / 160) * 160; x < x1; x += 160) for (let r = 0; r < 6; r++) { const xx = x + (r % 2) * 80, yy = G + 250 + r * 90; poly([xx + 80, yy, xx + 160, yy + 45, xx + 80, yy + 90, xx, yy + 45], ['#ffc9e0', '#c9f0ff', '#fff0a8', '#d8ffc9'][(Math.abs(x / 160 | 0) + r) % 4], 4, true, '#f0c890'); }
  for (let x = Math.floor(x0 / 640) * 640; x < x1; x += 640) {
    const k = Math.abs(x / 640 | 0) % 3, bx = x + 320;
    line(bx - 200, G + 240, bx - 200, G + 20, '#3a3a6a', 14); circ(bx - 200, G + 10, 26, '#fff6a0', 6); glowDot(bx - 200, G + 10, 90, 'rgba(255,240,160,.8)', 0.6);
    if (k === 0) { rr(bx - 20, G + 190, 180, 30, 8, '#ff6a2a', 5); rr(bx - 20, G + 150, 180, 26, 8, '#ff6a2a', 5); for (const dx of [0, 140]) rr(bx + dx - 10, G + 220, 20, 50, 4, '#5a3a2a', 4); }
    else if (k === 1) { rr(bx - 10, G + 110, 160, 150, 14, '#ff3d7f', 6); rr(bx - 10, G + 80, 160, 40, 10, '#ffffff', 5); for (let i = 0; i < 7; i++) circ(bx + 10 + i * 20, G + 78 - (i % 2) * 14, 14, '#fff6c8', 3); for (const dx of [10, 130]) circ(bx + dx, G + 268, 18, OL, 0); }
    else { for (let i = 0; i < 4; i++) { const px = bx + i * 40, py = G + 150 - (i % 2) * 30; line(px, py + 40, px + 10, G + 230, '#fff', 3); ell(px, py, 26, 32, CS_COL[i + 1], 5); } }
  }
}

// ------------------------------- track drawing ----------------------------------------------------------
function csSupports(TR, x0, x1, skip) {
  const G = CS.ground;
  for (let i = 0; i < TR.P.length; i += 55) { const p = TR.P[i]; if (p.x < x0 || p.x > x1 || p.y > G - 120) continue;
    if (p.loop >= 0 && Math.abs(p.loop - 0.5) < 0.32) continue; if (skip && skip(p)) continue;
    const y0 = p.y + 22; line(p.x - 22, y0, p.x - 36, G, '#ffffff', 12); line(p.x + 22, y0, p.x + 36, G, '#ffffff', 12);
    for (let y = y0 + 60; y < G - 40; y += 110) { line(p.x - 26, y, p.x + 28, y + 70, '#c8d8ff', 6); line(p.x + 26, y, p.x - 28, y + 70, '#c8d8ff', 6); }
  }
}
function csTrackPath(TR, i0, i1, off) {
  X.beginPath(); for (let i = i0; i <= i1; i++) { const p = TR.P[i], nx = Math.sin(p.a), ny = -Math.cos(p.a); const x = p.x - nx * off, y = p.y - ny * off; i === i0 ? X.moveTo(x, y) : X.lineTo(x, y); }
}
function csTrack(TR, x0, x1, part = 'all') {   // part: 'all' | [s0, s1]
  let i0 = 0, i1 = TR.P.length - 1;
  if (Array.isArray(part)) { while (i0 < i1 && TR.P[i0].s < part[0]) i0++; while (i1 > i0 && TR.P[i1].s > part[1]) i1--; }
  // spine beam under the rails
  csTrackPath(TR, i0, i1, 26); X.strokeStyle = OL; X.lineWidth = 26; X.lineJoin = 'round'; X.stroke(); X.strokeStyle = '#5a5aa8'; X.lineWidth = 16; X.stroke();
  for (let i = i0; i <= i1; i += 9) { const p = TR.P[i]; if (p.x < x0 || p.x > x1) continue; const nx = Math.sin(p.a), ny = -Math.cos(p.a);
    line(p.x - nx * 2, p.y - ny * 2, p.x + nx * 30, p.y + ny * 30, '#3a2a5a', 7); }
  csTrackPath(TR, i0, i1, 0); X.strokeStyle = OL; X.lineWidth = 20; X.stroke(); X.strokeStyle = '#ff2a55'; X.lineWidth = 12; X.stroke();
  csTrackPath(TR, i0, i1, 3); X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 3; X.stroke();
}
// ------------------------------- cars ----------------------------------------------------------------------
// car frame: origin on the rail, x forward along the track, y up = negative. part 'back' | 'front'.
function csCar(x, y, a, o = {}) {
  const col = o.col || ['#3ad1ff', '#1a7ad8'];
  X.save(); X.translate(x, y); X.rotate(a);
  if (o.part !== 'front') {
    rr(-130, -205, 46, 150, 18, lgrad(0, -205, 0, -55, col), 6);          // tall seat back
    rr(-125, -95, 245, 80, 26, lgrad(0, -95, 0, -15, col), 6);              // tub
  } else {
    // front panel / nose (covers the rider's lower body)
    X.beginPath(); X.moveTo(-120, -20); X.lineTo(-120, -92); X.quadraticCurveTo(10, -104, 92, -96); X.quadraticCurveTo(150, -80, 150, -40); X.lineTo(130, -20); X.closePath();
    sty(lgrad(0, -104, 0, -20, col), 6); X.fill(); X.stroke();
    for (let i = 0; i < 3; i++) star(-70 + i * 55, -60, 13, '#ffd23f', 3, 0.3 * i);
    circ(140, -58, 13, '#fff6a0', 5);                                        // headlight
    rr(-128, -26, 270, 16, 6, '#3a2a5a', 5);
    for (const wx of [-80, 80]) { circ(wx, -6, 17, '#e8e8f0', 5); circ(wx, -6, 6, OL, 0); }
    // lap bar: o.bar 1 closed … 0 open; o.pop (0..1) flung open forward
    const ang = lerp(-1.25, 0, o.bar ?? 1) - (o.pop || 0) * 1.9;
    X.save(); X.translate(-10, -96); X.rotate(ang); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(40, -40, 18, -96); X.strokeStyle = OL; X.lineWidth = 18; X.stroke(); X.strokeStyle = '#ffd23f'; X.lineWidth = 10; X.stroke(); X.restore();
  }
  X.restore();
}
// rider placement in a car: body centre at the seat, rotated with the car. lean = [along, normal] offsets in px
function csSeat(x, y, a, R, lean = [0, 0]) {
  const nx = Math.sin(a), ny = -Math.cos(a), tx = Math.cos(a), ty = Math.sin(a), h = 108 + lean[1];
  const cx = x + nx * h + tx * (-25 + lean[0]), cy = y + ny * h + ty * (-25 + lean[0]);
  return { x: cx, y: cy + R, rot: a };
}

// ------------------------------- station, booth, signal, platform ---------------------------------------------
const BOOTH = { x0: 160, x1: 900, floor: 1000, top: 560, trap: [560, 700], door: 240 };
function csStation(t, x0, x1) {
  const r = CS.rail, roof = 1105;
  rr(x0, r + 10, x1 - x0, CS.ground - r - 10, 0, '#c86ad8', 6);                       // platform base
  for (let x = x0 + 40; x < x1; x += 120) rr(x, r + 40, 60, 80, 8, '#e8a0f0', 4);
  rr(x0 - 10, r - 6, x1 - x0 + 20, 22, 8, '#ffd23f', 5);
  for (const x of [x0 + 20, x1 - 40]) rr(x, roof, 26, r - roof, 6, '#ffffff', 5);
  // roof with striped awning edge
  rr(x0 - 40, roof - 40, x1 - x0 + 80, 50, 10, '#ff3d7f', 6);
  for (let x = x0 - 40, i = 0; x < x1 + 40; x += 60, i++) { X.beginPath(); X.moveTo(x, roof + 10); X.arc(x + 30, roof + 10, 30, 0, Math.PI); sty(i % 2 ? '#ffffff' : '#ff3d7f', 5); X.fill(); X.stroke(); }
  for (let x = x0; x < x1; x += 70) glowDot(x, roof + 52, 26, CS_COL[Math.abs(x / 70 | 0) % 6], 0.9 + 0.1 * Math.sin(t * 6 + x));
}
function csBoothBack(t, o = {}) {   // cutaway control booth: back wall, floor, window on the right, door on the left, console
  const B = BOOTH;
  X.beginPath(); X.roundRect(B.x0, B.top, B.x1 - B.x0, B.floor - B.top, 10); X.roundRect(B.x1 - 210, B.top + 50, 190, 300, 12);   // wall with a see-through window
  sty(lgrad(0, B.top, 0, B.floor, ['#2a3a8a', '#4a2a8a']), 6); X.fill('evenodd'); X.stroke();
  rr(B.x0 - 30, B.top - 50, B.x1 - B.x0 + 60, 60, 14, '#ff3d7f', 6); for (let i = 0; i < 8; i++) glowDot(B.x0 + 20 + i * (B.x1 - B.x0 - 40) / 7, B.top - 20, 30, CS_COL[i % 6], 0.9);
  for (const x of [B.x0 + 40, B.x1 - 60]) rr(x, B.floor + 30, 24, 50, 4, '#ffffff', 4);
  for (let y = B.top + 40; y < B.floor; y += 60) line(B.x0 + 10, y, B.x1 - 10, y, 'rgba(255,255,255,.08)', 4);
  // wall: posters (no text), clock, warning stripes
  rr(B.x0 + 110, B.top + 60, 120, 150, 10, '#ffd23f', 5); csFerris(B.x0 + 170, B.top + 125, 40, t);
  rr(B.x0 + 250, B.top + 70, 110, 110, 55, '#ffffff', 6); line(B.x0 + 305, B.top + 125, B.x0 + 305, B.top + 88, OL, 6); line(B.x0 + 305, B.top + 125, B.x0 + 330, B.top + 125, OL, 6);
  // door (left)
  const dk = o.door || 0;
  rr(B.x0 + 20, B.floor - 260, 110, 260, 8, '#1a1030', 5);
  X.save(); X.translate(B.x0 + 20, B.floor - 260); X.scale(1 - 0.85 * dk, 1); rr(0, 0, 110, 260, 8, '#ff9a2a', 5); circ(92, 140, 9, '#ffd23f', 3); X.restore();
  // right window: glass with a frame, we look through it at the park
  withAlpha(0.22, () => rr(B.x1 - 210, B.top + 50, 190, 300, 12, '#bfe8ff', 0));
  rr(B.x1 - 210, B.top + 50, 190, 300, 12, null, 8); line(B.x1 - 115, B.top + 50, B.x1 - 115, B.top + 350, OL, 6);
  // floor + trapdoor
  const tk = o.trap || 0;
  rr(B.x0, B.floor - 6, B.x1 - B.x0, 40, 4, '#8a5a3a', 6);
  if (tk > 0) { rr(B.trap[0], B.floor - 6, B.trap[1] - B.trap[0], 40, 0, '#0a0410', 4);
    X.save(); X.translate(B.trap[0], B.floor + 10); X.rotate(tk * 1.45); rr(0, -10, B.trap[1] - B.trap[0], 20, 4, '#ffd23f', 5); X.restore(); }
  else { line(B.trap[0], B.floor - 6, B.trap[0], B.floor + 34, OL, 5); line(B.trap[1], B.floor - 6, B.trap[1], B.floor + 34, OL, 5); for (let x = B.trap[0] + 15; x < B.trap[1]; x += 40) poly([x, B.floor, x + 20, B.floor, x + 10, B.floor + 30], '#ffd23f', 0); }
}
// console: sits in front of the character. o.lever 0 (slow) .. 1 (max), o.dial 0..1, o.press 0..1, o.alarm
const CONSOLE = { x0: 700, x1: 880, y: BOOTH.floor, lever: [800, BOOTH.floor - 168], button: [735, BOOTH.floor - 150], dial: [848, BOOTH.floor - 262] };
function csConsole(t, o = {}) {   // desk right of the operator: lever, dial (green→yellow→red), big red button (the wrong control)
  const C = CONSOLE, f = C.y;
  X.beginPath(); X.moveTo(C.x0, f); X.lineTo(C.x0, f - 140); X.lineTo(C.x1, f - 178); X.lineTo(C.x1, f); X.closePath(); sty(lgrad(0, f - 180, 0, f, ['#7a7ad8', '#3a3a8a']), 6); X.fill(); X.stroke();
  for (let i = 0; i < 5; i++) circ(C.x0 + 30 + i * 30, f - 95, 8, CS_COL[(i + Math.floor(t * 3)) % 6], 3);
  const [dx, dy] = C.dial, dk = o.dial || 0;
  line(dx, f - 175, dx, dy + 40, '#5a5a8a', 10);
  circ(dx, dy, 52, '#ffffff', 6);
  for (const [a0, a1, col] of [[Math.PI, Math.PI * 1.45, '#5ad84a'], [Math.PI * 1.45, Math.PI * 1.72, '#ffd23f'], [Math.PI * 1.72, TAU, '#ff2a2a']]) { X.beginPath(); X.arc(dx, dy, 40, a0, a1); X.strokeStyle = col; X.lineWidth = 14; X.stroke(); }
  const na = Math.PI + dk * Math.PI + (dk > 0.95 ? Math.sin(t * 40) * 0.05 : 0); line(dx, dy, dx + Math.cos(na) * 40, dy + Math.sin(na) * 40, OL, 7); circ(dx, dy, 8, OL, 0);
  if (dk > 0.95) glowDot(dx, dy, 80, 'rgba(255,40,40,.9)', 0.5 + 0.4 * Math.sin(t * 20));
  const [bx, by] = C.button, pk = o.press || 0;
  ell(bx, by + 8, 34, 11, '#1a1a2a', 5); ell(bx, by - 4 + pk * 8, 25, 13, '#ff2a2a', 5); ell(bx - 8, by - 9 + pk * 8, 8, 4, 'rgba(255,255,255,.7)', 0);
  if (o.alarm) glowDot(bx, by - 20, 140, 'rgba(255,40,40,.9)', 0.5 + 0.5 * Math.sin(t * 24));
}
function csLever(t, k) {   // lever on top of the console, k 0 (back) .. 1 (pushed to max)
  const [lx, ly] = CONSOLE.lever;
  rr(lx - 30, ly - 10, 60, 24, 8, '#2a2a4a', 5);
  const a = lerp(-0.7, 0.75, k); X.save(); X.translate(lx, ly); X.rotate(a); line(0, 0, 0, -120, OL, 14); line(0, 0, 0, -120, '#d8d8f0', 7); circ(0, -128, 24, '#ff3d7f', 6); X.restore();
}
function csLeverTip(k) { const [lx, ly] = CONSOLE.lever, a = lerp(-0.7, 0.75, k); return [lx + Math.sin(a) * 128, ly - Math.cos(a) * 128]; }
function csChute(x, y0, y1) { withAlpha(0.35, () => rr(x - 80, y0, 160, y1 - y0, 20, '#bfe8ff', 0)); rr(x - 80, y0, 160, y1 - y0, 20, null, 5); for (let y = y0 + 30; y < y1; y += 60) line(x - 76, y, x + 76, y, 'rgba(255,255,255,.4)', 4); }
function csSignal(x, y, state, t) {   // safety signal pole: state 'red' | 'amber' | 'green' (+ siren light on top)
  rr(x - 12, y, 24, CS.ground - y, 6, '#ffffff', 5); rr(x - 40, y - 190, 80, 200, 16, '#2a2a3a', 6);
  for (const [i, col] of ['red', 'amber', 'green'].entries()) { const on = state === col, cc = ['#ff2a2a', '#ffb21f', '#5aff4a'][i]; circ(x, y - 155 + i * 62, 24, on ? cc : '#3a3a4a', 5); if (on) glowDot(x, y - 155 + i * 62, 90, cc, 0.9); }
  if (state === 'green') { const k = Math.sin(t * 18) > 0; ell(x, y - 212, 26, 20, k ? '#5aff4a' : '#2a8a2a', 5); if (k) glowDot(x, y - 212, 120, '#5aff4a', 0.8); }
}
function csLauncher(x, y, k) {   // spring pusher behind a parked car (k 0 rest … 1 fired)
  const px = x + k * 110; for (let i = 0; i < 8; i++) line(x - 120 + i * (px - x + 120) / 8, y - 70, x - 120 + (i + 0.5) * (px - x + 120) / 8, y - 30, '#d8d8f0', 6);
  rr(x - 150, y - 100, 30, 90, 6, '#5a5a8a', 5); rr(px - 10, y - 110, 26, 100, 6, '#ffd23f', 5);
}
function csBrakeFins(TR, s0, s1, t, sparkAt) {
  for (let s = s0; s < s1; s += 70) { const p = TR.at(s); rr(p.x - 22, p.y - 6, 44, 26, 4, '#ff9a2a', 4); }
}
function csPlatform(x0, x1, y) {   // exit deck beside the end of the track, stairs down to the path on the right
  rr(x0, y, x1 - x0, 34, 6, '#c8844a', 6); for (let x = x0 + 30; x < x1 - 20; x += 120) rr(x, y + 34, 30, CS.ground - y - 34, 4, '#a8643a', 5);
  for (let x = x0 + 20; x <= x1 - 10; x += 60) line(x, y, x, y - 90, '#ffffff', 7); line(x0 + 20, y - 90, x1 - 10, y - 90, '#ffffff', 9);
  for (let i = 0; i < 5; i++) rr(x1 + i * 40, y + 34 + i * 26, 40, 26, 3, '#c8844a', 4);
  rr(x0 + 40, y - 40, 120, 40, 8, '#8a5a3a', 4); for (let i = 0; i < 4; i++) circ(x0 + 60 + i * 28, y - 44, 13, CS_COL[i + 1], 3);
}
function csBumperStop(x, y) { rr(x, y - 90, 40, 100, 8, '#ffd23f', 6); for (let i = 0; i < 3; i++) poly([x, y - 80 + i * 32, x + 40, y - 64 + i * 32, x + 40, y - 54 + i * 32, x, y - 70 + i * 32], OL, 0); }

// ------------------------------- tunnel (cutaway mountain) -------------------------------------------------
function csMountainBack(x0, x1, y) {   // rock behind the track + dark tube interior
  const R = rng(3), w = x1 - x0;
  X.beginPath(); X.moveTo(x0 - 220, CS.ground); X.quadraticCurveTo(x0 - 100, y - 420, x0 + w * 0.35, y - 560); X.quadraticCurveTo(x0 + w * 0.7, y - 640, x1 + 120, y - 380); X.quadraticCurveTo(x1 + 260, y - 200, x1 + 300, CS.ground); X.closePath();
  sty(lgrad(0, y - 640, 0, CS.ground, ['#b07cf5', '#7a4ac8', '#5a2a9a']), 8); X.fill(); X.stroke();
  for (let i = 0; i < 14; i++) ell(x0 - 60 + R() * (w + 200), y - 480 + R() * 420, 40 + R() * 40, 24 + R() * 16, 'rgba(255,255,255,.12)', 0, R());
  for (let i = 0; i < 6; i++) { const gx = x0 + R() * w, gy = y - 520 + R() * 200; poly([gx, gy, gx + 18, gy - 50, gx + 36, gy], CS_COL[i % 6], 4); }   // crystals
  rr(x0, y - 230, w, 270, 30, '#140a2a', 6);                                               // tube interior
}
function csTunnelLamps(x0, x1, y, t) { for (let x = x0 + 60; x < x1; x += 160) { circ(x, y - 205, 12, '#ffd23f', 3); glowDot(x, y - 190, 70, 'rgba(255,220,120,.8)', 0.7); } }
function csMountainFront(x0, x1, y) {   // portal arches in front of the track at both ends
  for (const [x, s] of [[x0, -1], [x1, 1]]) {
    X.beginPath(); X.moveTo(x + s * 0, CS.ground); X.lineTo(x, y - 200); X.quadraticCurveTo(x, y - 290, x - s * 0 + s * 90, y - 300); X.lineTo(x + s * 150, y - 300); X.lineTo(x + s * 150, CS.ground); X.closePath();
    sty('#6a3ab8', 7); X.fill(); X.stroke();
    for (let i = 0; i < 4; i++) rr(x + s * 20 + (s < 0 ? -26 : 0), y - 260 + i * 70, 26, 50, 6, '#ffd23f', 4);
  }
}
function csDark(x0, x1, y, a) { withAlpha(a, () => rr(x0, y - 230, x1 - x0, 270, 30, '#0a0420', 0)); }

// ------------------------------- cotton candy ----------------------------------------------------------------
function csCandyStand(x, t) {   // kiosk with a giant spinning cotton candy machine (left of the pile)
  const G = CS.ground;
  rr(x - 150, G - 300, 300, 300, 14, '#ffffff', 6); for (let i = 0; i < 5; i++) rr(x - 150 + i * 60, G - 300, 30, 300, 0, '#ff8ac8', 0); rr(x - 150, G - 300, 300, 300, 14, null, 6);
  for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(x - 180 + i * 60, G - 420); X.arc(x - 150 + i * 60, G - 420, 30, Math.PI, 0, true); sty(i % 2 ? '#ffffff' : '#ff3d7f', 5); X.fill(); X.stroke(); }
  rr(x - 180, G - 470, 360, 56, 10, '#ff3d7f', 6); for (const sx of [-170, 160]) rr(x + sx, G - 420, 14, 130, 4, '#ffffff', 4);
  ell(x, G - 330, 120, 40, '#d8d8f0', 6); const k = t * 8; for (let i = 0; i < 3; i++) ell(x + Math.cos(k + i * 2) * 40, G - 360, 50, 34, '#ffb3dc', 0);
}
function csCandyBlob(x, y, r, seed, shade = 0) {
  const R = rng(seed); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, rr2 = r * (0.42 + R() * 0.1); ell(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.42, rr2, rr2 * 0.85, shade ? '#ff7ac0' : '#ff9ad2', 0); }
  ell(x, y, r * 0.75, r * 0.6, '#ffb3dc', 0); ell(x - r * 0.25, y - r * 0.25, r * 0.3, r * 0.18, 'rgba(255,255,255,.55)', 0, -0.3);
}
// the enormous pile: base sits on the ground at x; wob: wobble amount; dent: crater depth when Grim lands; top: top blob present (0..1)
function csCandyPile(x, t, o = {}) {
  const G = CS.ground, wob = o.wob || 0, w = Math.sin(t * 16) * wob;
  X.save(); X.translate(x, G); X.scale(1 + w * 0.06, 1 - w * 0.06);
  const blobs = [[-260, -80, 150], [260, -80, 150], [-150, -120, 170], [150, -120, 170], [0, -150, 190], [-180, -260, 150], [180, -260, 150], [0, -330, 180], [-90, -440, 130], [90, -440, 130]];
  for (const [i, [bx, by, r]] of blobs.entries()) csCandyBlob(bx, by + (o.dent && Math.abs(bx) < 120 && by < -300 ? o.dent : 0), r, 11 + i, i % 3 === 0);
  if ((o.top ?? 1) > 0) csCandyBlob(0, -540, 150, 40);
  X.restore();
}
function csFluffPuffs(x, y, t0, t, n = 12, sp = 600) {   // pink fluff bits flying out of an impact
  const a = t - t0; if (a < 0 || a > 1.3) return; const R = rng(Math.round(x));
  for (let i = 0; i < n; i++) { const ang = -Math.PI * (0.1 + 0.8 * R()), v = sp * (0.5 + R()); const px = x + Math.cos(ang) * v * a, py = y + Math.sin(ang) * v * a + 900 * a * a;
    withAlpha(1 - a / 1.3, () => csCandyBlob(px, py, 26 + R() * 24, i + 3)); }
}
// fluff coat on a character (drawn over the body in its frame): k 0..1 coverage
function csFluffCoat(s, k, seed = 9) {
  if (k <= 0) return; const R = rng(seed), r = s.R;
  X.save(); X.translate(s.x, s.y - r * (s.sy || 1)); X.rotate(s.rot || 0);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + i / 8 * Math.PI * 1.3 + (R() - 0.5) * 0.3, d = r * (0.88 + R() * 0.15); const ex = Math.cos(a) * d, ey = Math.sin(a) * d;   // tufts on the head and sides; the face stays clear
    withAlpha(0.97, () => csCandyBlob(ex, ey, r * (0.3 + R() * 0.12), seed + i)); }
  withAlpha(0.95, () => csCandyBlob(r * 0.2, -r * 1.05, r * 0.45, seed + 20));
  X.restore();
}
