'use strict';
// ===========================================================================
//  s9 · build the tracks, the camera, and draw each frame.
// ===========================================================================
var T_END = T_STORY_END;
P.build(); G.build(); linkProps();
window.T_TOTAL = T_END;
const SHOT = shots(SH, { end: T_END, at: [0.5, 0.56], zmin: 0.3 });
const CUTS = SHOT.cuts;
// rate-limited camera: no glide moves more than ~100 screen px in one frame (hard cuts still snap)
const cam = (() => {
  const dt = 1 / 120, n = Math.ceil(T_END / dt) + 2, A = new Float64Array(n * 3), cuts = CUTS.slice().sort((a, b) => a - b);
  let p = Object.assign({}, SHOT.cam(0)), ci = 0;
  for (let i = 0; i < n; i++) { const t = i * dt, c = SHOT.cam(t);
    let cut = false; while (ci < cuts.length && cuts[ci] <= t) { if (cuts[ci] > t - dt) cut = true; ci++; }
    const d = Math.hypot((c.x - p.x) * c.z, (c.y - p.y) * c.z) + Math.abs(c.z - p.z) * 1000;
    if (cut || i === 0 || d <= 45) p = { x: c.x, y: c.y, z: c.z }; else { const k = 45 / d; p = { x: lerp(p.x, c.x, k), y: lerp(p.y, c.y, k), z: lerp(p.z, c.z, k) }; }
    A[i * 3] = p.x; A[i * 3 + 1] = p.y; A[i * 3 + 2] = p.z; }
  return t => { const f = clamp(t / dt, 0, n - 1.001), i = Math.floor(f), k = f - i, j = i + 1;
    const near = cuts.some(c => c > i * dt && c <= j * dt); const kk = near ? (t >= cuts.find(c => c > i * dt && c <= j * dt) ? 1 : 0) : k;
    return Object.assign({}, SHOT.cam(t), { x: lerp(A[i * 3], A[j * 3], kk), y: lerp(A[i * 3 + 1], A[j * 3 + 1], kk), z: lerp(A[i * 3 + 2], A[j * 3 + 2], kk) }); };
})();

function drawFx(t) {
  for (const f of FX) { if (t < f.t0 || t >= f.t1) continue; const d = FXD[f.type]; if (d) d(f, t, t - f.t0, seg(t, f.t0, f.t1)); }
}
function drawCast(t) {
  // Grim's pod, Grim, the mole, Pip (riders follow their vehicles)
  const gs = evalChar('grim', t), ps = evalChar('pip', t), pv = POD.get('vis', t), pp = POD.pos(t);
  const podO = { spin: t * 9 * (POD.get('spin', t) || 0), lights: POD.get('lights', t), dmg: POD.get('dmg', t), rot: pp.rot };
  for (const fn of CAST_BACK) fn(t, gs, ps);
  if (pv) dpPod(pp.x, pp.y, t, 'back', podO);
  if (!gs.hidden && !gs.buried) drawActor('grim', t, gs);
  if (pv) dpPod(pp.x, pp.y, t, 'front', podO);
  for (const fn of CAST_MID) fn(t, gs, ps);
  const m = moleAt(t); if (m.vis) dpMole(m.x, m.y, t, { rot: m.rot, expr: m.expr, hands: m.hands, flip: m.flip, lamp: m.lamp, sx: m.sx });
  if (!ps.hidden) drawActor('pip', t, ps);
  for (const fn of CAST_FRONT) fn(t, gs, ps);
}
function drawScene(t) {
  NOW = t;
  const c = cam(t);
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.fillStyle = '#140806'; X.fillRect(0, 0, W, H);
  applyCam(c, t);
  dpRock(c, t);
  for (let i = 0; i < LN.length; i++) dpChamber(i, c, t);
  dpTunnels(t); dpTunnels(t, true);
  for (const fn of BACK) fn(t, c);
  drawCast(t);
  for (const fn of FRONT) fn(t, c);
  drawFx(t);
  X.setTransform(1, 0, 0, 1, 0, 0);
  grade(t, 0);
}
function hud(t) {
  const c = cam(t);
  let ga = 0; for (const [a, b] of GAUGE) ga = Math.max(ga, seg(t, a, a + 0.5) * (1 - seg(t, b - 0.6, b)));
  dpGauge(dpMetres(c.y + 200), ga, t);
  for (const [t0, li, n] of CARDS) { const a = t - t0; if (a < 0 || a > 6.2) continue; dpCard(li, a < 0.7 ? a / 0.7 : a < 5.5 ? 1 : 1 + (a - 5.5) / 0.7, t, n); }
}
// ------------------------------- the long-video frame: intro (Earth cut-away) · story · recap ------
const T_PRE = 22, T_S = T_END;
const REC_SRC = [0.2, T_AVA - 1.0, T_PULL - 0.6, T_LIFT - 0.6, T_FLY - 1.6, T_WORM - 0.4, T_POP - 2.4, T_BREAK - 2.2, T_A8 + 6.0, T_YK - 1.0, T_POPS - 0.4, T_ATT3 + 0.2];
const REC_D = 4.6, REC_END = 6.4, T_REC = REC_SRC.length * REC_D + REC_END, T_R0 = T_PRE + T_S;
window.T_TOTAL = T_PRE + T_S + T_REC;
// sound for the long video: story cues shift by the intro; the recap replays each clip's own sounds
{
  const story = CUES.splice(0, CUES.length);
  for (const c of story) CUES.push(Object.assign({}, c, { t: +(c.t + T_PRE).toFixed(3) }));
  for (const [i, s0] of REC_SRC.entries()) { const v0 = T_R0 + i * REC_D; CUES.push({ t: +v0.toFixed(3), n: 'whoosh', g: 0.7, p: 1 });
    for (const c of story) if (c.t >= s0 && c.t < s0 + REC_D - 0.15) CUES.push(Object.assign({}, c, { t: +(v0 + c.t - s0).toFixed(3), g: c.g * 0.8 })); }
  CUES.push({ t: T_R0 + REC_SRC.length * REC_D + 0.3, n: 'cheer_chime', g: 1, p: 1 });
  CUES.push({ t: 0.3, n: 'magic_rise', g: 0.8, p: 1 }, { t: 1.2, n: 'whoosh_big', g: 0.7, p: 1 });
  for (let k = 0; k < 5; k++) CUES.push({ t: 6 + k * 1.1, n: 'tink', g: 0.8, p: 1 + k * 0.12 });
  CUES.push({ t: 4.0, n: 'crunch', g: 0.7, p: 1 }, { t: 12.4, n: 'drill', g: 0.6, p: 1 }, { t: 15.6, n: 'whoosh_down', g: 0.9, p: 1 }, { t: 19.6, n: 'pop', g: 0.7, p: 1 });
  CUES.sort((a, b) => a.t - b.t);
  const mus = MUSIC.splice(0, MUSIC.length);
  MUSIC.push({ t0: 0, t1: T_PRE, style: 'build' });
  for (const m of mus) MUSIC.push({ t0: m.t0 + T_PRE, t1: Math.min(m.t1, T_S) + T_PRE, style: m.style });
  MUSIC.push({ t0: T_R0, t1: window.T_TOTAL, style: 'happy' });
}
// the Earth cut-away (screen space): a quarter wedge shows the layers
const EARTH = [[1.0, '#8a5530', 'CRUST', '0 – 35 km'], [0.955, '#ff7a2a', 'UPPER MANTLE', 'to 660 km'], [0.88, '#d8501a', 'LOWER MANTLE', 'to 2,900 km'], [0.546, '#ffb030', 'OUTER CORE', 'to 5,150 km'], [0.19, '#fff2a0', 'INNER CORE', 'to 6,371 km']];
function drawEarth(cx, cy, R, v, open, labels, o = {}) {
  // globe
  X.save(); X.beginPath(); X.arc(cx, cy, R, 0, TAU); X.clip();
  X.fillStyle = rgrad(cx - R * 0.3, cy - R * 0.3, R * 1.4, ['#6ac8ff', '#2a7ae8', '#123a8a']); X.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  for (let i = 0; i < 9; i++) { const x = cx + ((hash(i * 3) * 2.6 + v * 0.06) % 2.6 - 1.3) * R, y = cy + (hash(i * 7) - 0.5) * 1.5 * R; ell(x, y, R * (0.16 + 0.14 * hash(i)), R * (0.1 + 0.1 * hash(i * 5)), '#5ec04a', 6, hash(i) * 3); }
  ell(cx - R * 0.35, cy - R * 0.45, R * 0.3, R * 0.14, 'rgba(255,255,255,.25)', 0, -0.5);
  X.restore();
  X.beginPath(); X.arc(cx, cy, R, 0, TAU); X.strokeStyle = '#1a0a20'; X.lineWidth = 10; X.stroke();
  // wedge (top-right quarter) opens
  if (open > 0) {
    const a0 = -Math.PI / 2, a1 = a0 + Math.PI / 2 * open;
    for (const [i, [r, col]] of EARTH.entries()) { X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, R * r, a0, a1); X.closePath(); X.fillStyle = col; X.fill(); X.strokeStyle = '#1a0a20'; X.lineWidth = 5; X.stroke(); }
    dpGlowDot(cx, cy, R * 0.3, '255,240,180', 0.6 * open);
  }
  // labels: one by one
  for (const [i, [r, col, name, dep]] of EARTH.entries()) {
    const k = clamp(labels - i); if (k <= 0) continue; const rr2 = R * (i < 4 ? (r + EARTH[i + 1][0]) / 2 : r / 2), ang = -Math.PI / 4 + (i - 2) * 0.1;
    const px = cx + Math.cos(ang) * rr2, py = cy + Math.sin(ang) * rr2, lx = cx + R + 120, ly = cy - R * 0.85 + i * R * 0.38;
    X.save(); X.globalAlpha = k; line(px, py, lx - 20, ly, '#ffffff', 5); circ(px, py, 10, '#ffffff', 4, '#1a0a20');
    rr(lx - 10, ly - 46, 560, 92, 22, 'rgba(24,12,40,.85)', 5, '#ffffff'); rr(lx + 4, ly - 32, 16, 64, 8, col, 0);
    dpText(name, lx + 40, ly - 12, 44, '#ffffff', DP_FONT.title); dpText(dep, lx + 40, ly + 26, 28, col, DP_FONT.body); X.restore();
  }
  // the route: from the garden on top, straight down to the centre
  if (o.route > 0) { X.setLineDash([18, 14]); line(cx, cy - R, cx, lerp(cy - R, cy, o.route), '#ffffff', 8); X.setLineDash([]);
    circ(cx, cy - R - 26, 24, '#ffd42a', 5, '#1a0a20'); circ(cx + 52, cy - R - 26, 22, '#6e1a26', 5, '#1a0a20'); circ(cx, lerp(cy - R, cy, o.route), 14, '#e8203a', 4, '#ffffff'); }
}
function drawPre(v) {
  X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1;
  X.fillStyle = rgrad(W / 2, H / 2, W * 0.8, ['#2a1a5a', '#120a30', '#06030f']); X.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) { const tw = 0.5 + 0.5 * Math.sin(v * 3 + i); circ(hash(i * 5) * W, hash(i * 9) * H, 2 + 2 * hash(i), `rgba(255,255,255,${0.4 + 0.5 * tw})`, 0); }
  const z = 1 + 30 * E.i(seg(v, 15.6, 19.8)), cx0 = W * 0.33, cy0 = H * 0.58, R = 360 * E.back(seg(v, 0.2, 1.6));
  X.save(); X.translate(cx0, cy0 - R); X.scale(z, z); X.translate(-cx0, -(cy0 - R));
  drawEarth(cx0, cy0, Math.max(1, R), v, E.o(seg(v, 3.8, 5.4)), seg(v, 6, 11.5) * 5, { route: E.io(seg(v, 12.2, 15.0)) });
  X.restore();
  const ta = seg(v, 1.0, 1.8) * (1 - seg(v, 15.4, 16.2));
  if (ta > 0) { X.save(); X.globalAlpha = ta; dpText('JOURNEY TO THE CENTRE OF THE EARTH', W / 2, 92, 78, '#ffd24a', DP_FONT.title, 14, 'center'); X.restore(); }
  const sa = seg(v, 12.6, 13.4) * (1 - seg(v, 15.4, 16.2));
  if (sa > 0) { X.save(); X.globalAlpha = sa; dpText('6,371 km straight down!', W * 0.33, H - 70, 52, '#ffffff', DP_FONT.title, 10, 'center'); X.restore(); }
  flash(seg(v, 18.6, 19.8));
}
function renderStory(t) { renderBlurred(drawScene, t, CUTS, 2); hud(t); }
function renderRecap(r, v) {
  const i = Math.floor(r / REC_D);
  if (i < REC_SRC.length) {
    const u = r - i * REC_D, src = REC_SRC[i] + u;
    renderBlurred(drawScene, src, CUTS, 2);
    const k = u < 0.6 ? u / 0.6 : u < REC_D - 0.5 ? 1 : 1 + (u - (REC_D - 0.5)) / 0.5;
    dpCard(i, k, v, i); dpGauge(DP_LAYERS[i].m, 1, v);
    X.save(); X.setTransform(1, 0, 0, 1, 0, 0); rr(W / 2 - 190, H - 96, 380, 64, 30, 'rgba(24,12,40,.85)', 5, '#ffffff'); dpText('THE WHOLE TRIP', W / 2, H - 64, 38, '#ffd24a', DP_FONT.title, 0, 'center'); X.restore();
    flash(0.7 * (1 - seg(u, 0, 0.18)));
    return;
  }
  const e = r - REC_SRC.length * REC_D;
  X.setTransform(1, 0, 0, 1, 0, 0);
  X.fillStyle = rgrad(W / 2, H / 2, W * 0.8, ['#2a1a5a', '#120a30', '#06030f']); X.fillRect(0, 0, W, H);
  for (let j = 0; j < 90; j++) circ(hash(j * 5) * W, hash(j * 9) * H, 2 + 2 * hash(j), 'rgba(255,255,255,.7)', 0);
  drawEarth(W * 0.33, H * 0.56, 360 * E.back(seg(e, 0, 0.8)), v, 1, 5, { route: 1 });
  X.save(); X.globalAlpha = seg(e, 0.6, 1.2); dpText('THE END', W / 2, 96, 96, '#ffd24a', DP_FONT.title, 14, 'center'); X.restore();
  flash(1 - seg(e, 0, 0.3)); flash(seg(e, REC_END - 0.8, REC_END), '0,0,0');
}
function renderFrame(f) {
  const v = f / FPS;
  if (v < T_PRE) { drawPre(v); if (v > 19.8) { renderStory(0); flash(1 - seg(v, 19.8, 21.4)); } return; }
  if (v < T_R0) { renderStory(v - T_PRE); return; }
  renderRecap(v - T_R0, v);
}
window.renderFrame = renderFrame;
window.CUES = CUES; window.MUSIC = MUSIC;
window.QA = { surfaces: LN.map((y, i) => ({ x0: DP.x0, x1: DP.x1, y, name: 'floor' + i })), ignore: QA_IGNORE };
document.fonts.load('40px Lucky').then(() => document.fonts.load('30px Fredoka')).then(() => { window.ready = true; });
