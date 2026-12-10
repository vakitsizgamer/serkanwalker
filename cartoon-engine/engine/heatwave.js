'use strict';
// ---------------------------------------------------------------------------
// heatwave.js — sunny living room for "Heat Wave" (episode 12) and later hot-day episodes.
//   2.5D where it helps: the city behind the window and the foreground plant/lamp sit on their own
//   parallax planes, and the floor planks converge toward the camera (the perspective shifts as the
//   camera travels). Characters and props stay flat 2D on the lane.
//   Selective 3D: hwFan() projects the fan head (grille, blades, motor) from a real yaw angle, so the
//   head can turn toward and away from camera and swing over Grim's head without breaking its shape.
// Room: wall base y = HW.wallBase, lane 1600, window 1020–1520, freezer around x 2460.
// ---------------------------------------------------------------------------
// parallax plane anchored at a reference camera position (the plane lines up with the world when the camera is there)
function hwPar(cam, p, rx, ry, fn) { X.save(); X.translate((cam.x - rx) * (1 - p), (cam.y - ry) * (1 - p) * 0.6); fn(); X.restore(); }
const HW = { lane: 1600, wallBase: 1450, win: { x0: 1020, x1: 1520, y0: 820, y1: 1250 }, thermo: [420, 940], left: -900, right: 3600 };

// ------------------------------- back plane ----------------------------------
function hwBack(t, cam, heat = 1) {
  const w = HW.win, L = HW.left - 1500, WD = HW.right - HW.left + 3000, WT = 1300;
  // wall: deep summer teal with a faint sun pattern (a rich, saturated set like the Christmas room)
  X.fillStyle = lgrad(0, -800, 0, WT, ['#0f6f7c', '#168e9a', '#127e8a']); X.fillRect(L, -1600, WD, WT + 1600);
  for (let x = L + 100; x < HW.right + 1400; x += 110) { X.fillStyle = 'rgba(255,255,255,.05)'; X.fillRect(x, -1600, 48, WT + 1600); }
  for (let r = 0; r < 14; r++) for (let x = L + 100 + (r % 2) * 55; x < HW.right + 1400; x += 110) star(x + 24, 40 + r * 100, 9, 'rgba(255,224,130,.2)', 0, 0, 8, 0.55);
  rr(L, 170, WD, 34, 0, '#ffe8c0', 6);
  // bunting across the wall
  const BC = ['#ff4a5a', '#ffd23a', '#4ad8ff', '#7dff7a', '#ff8af0', '#ff9a3a'];
  for (let x0 = -600; x0 < 3600; x0 += 640) {
    const x1 = x0 + 640, yA = 640, sag = 90; X.beginPath(); X.moveTo(x0, yA); X.quadraticCurveTo((x0 + x1) / 2, yA + sag * 2, x1, yA); X.strokeStyle = OL; X.lineWidth = 5; X.stroke();
    for (let i = 1; i < 8; i++) { const u = i / 8, px = lerp(x0, x1, u), py = yA + sag * 2 * 2 * u * (1 - u) * 1, sw = Math.sin(t * 2 + i + x0) * 0.06; X.save(); X.translate(px, py); X.rotate(sw); poly([-28, 0, 28, 0, 0, 62], BC[(i + x0 / 640 | 0) % 6 < 0 ? 0 : (i + Math.abs(x0 / 640 | 0)) % 6], 5); X.restore(); }
  }
  // window: bright sky, palms and a colourful city on their own plane (parallax 0.35), clipped to the glass
  X.save(); X.beginPath(); X.rect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0); X.clip();
  X.fillStyle = lgrad(0, w.y0, 0, w.y1, ['#2aa8ff', '#6cc8ff', '#c4ecff']); X.fillRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0);
  hwPar(cam, 0.35, (w.x0 + w.x1) / 2, 1100, () => {
    const cx = (w.x0 + w.x1) / 2 + 120, sy = w.y0 + 110;
    const g = X.createRadialGradient(cx, sy, 10, cx, sy, 280); g.addColorStop(0, 'rgba(255,250,200,.95)'); g.addColorStop(1, 'rgba(255,240,180,0)'); X.fillStyle = g; X.fillRect(cx - 300, sy - 300, 600, 600);
    circ(cx, sy, 64, lgrad(0, sy - 64, 0, sy + 64, ['#fff7a0', '#ffd23a']), 5);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.4, r0 = 82 + 6 * Math.sin(t * 5 + i); line(cx + Math.cos(a) * r0, sy + Math.sin(a) * r0, cx + Math.cos(a) * (r0 + 28), sy + Math.sin(a) * (r0 + 28), '#ffd23a', 9); }
    const R = rng(21), BCOL = ['#ff8a5a', '#ffcf4a', '#ff6a8a', '#9a7aff', '#4ad8b0', '#ff5a4a'];
    for (let i = 0; i < 16; i++) { const bx = w.x0 - 420 + i * 95 + R() * 40, bh = 120 + R() * 190, bw = 90 + R() * 50; rr(bx, w.y1 - bh, bw, bh + 40, 4, BCOL[i % 6], 4); for (let j = 0; j < 3; j++) for (let k = 0; k < Math.floor(bh / 46); k++) X.fillStyle = 'rgba(255,255,240,.7)', X.fillRect(bx + 14 + j * 24, w.y1 - bh + 16 + k * 46, 12, 18); }
    for (const [px, s] of [[w.x0 + 60, 1], [w.x1 - 40, 0.85]]) { X.save(); X.translate(px, w.y1 + 10); X.scale(s, s); line(0, 0, 20, -260, OL, 18); line(0, 0, 20, -260, '#b8783a', 10); for (let i = 0; i < 6; i++) { X.save(); X.translate(20, -260); X.rotate(-2.6 + i * 0.5 + 0.05 * Math.sin(t * 2 + i)); ell(70, 0, 80, 20, '#2aa84a', 5); X.restore(); } X.restore(); }
  });
  if (heat > 0.3) for (let i = 0; i < 6; i++) withAlpha(0.22 * heat, () => { X.beginPath(); const x0 = w.x0 + 40 + i * 80; for (let y = w.y1; y > w.y0; y -= 20) X.lineTo(x0 + Math.sin(y * 0.03 + t * 4 + i) * 10, y); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.stroke(); });
  X.restore();
  X.lineWidth = 22; X.strokeStyle = '#fff8ee'; X.strokeRect(w.x0 - 6, w.y0 - 6, w.x1 - w.x0 + 12, w.y1 - w.y0 + 12);
  X.lineWidth = 6; X.strokeStyle = OL; X.strokeRect(w.x0 - 17, w.y0 - 17, w.x1 - w.x0 + 34, w.y1 - w.y0 + 34); X.strokeRect(w.x0 + 4, w.y0 + 4, w.x1 - w.x0 - 8, w.y1 - w.y0 - 8);
  line((w.x0 + w.x1) / 2, w.y0, (w.x0 + w.x1) / 2, w.y1, '#fff8ee', 16); line((w.x0 + w.x1) / 2, w.y0, (w.x0 + w.x1) / 2, w.y1, OL, 4);
  rr(w.x0 - 40, w.y1 + 14, w.x1 - w.x0 + 80, 26, 8, '#fff8ee', 6);
  // curtains (orange/yellow stripes) + rod
  rr(w.x0 - 200, w.y0 - 70, w.x1 - w.x0 + 400, 18, 9, '#c8783a', 5); circ(w.x0 - 204, w.y0 - 61, 16, '#ffd23a', 5); circ(w.x1 + 204, w.y0 - 61, 16, '#ffd23a', 5);
  for (const side of [-1, 1]) {
    const xa = side < 0 ? w.x0 - 170 : w.x1 + 40, xb = xa + 130, sway = Math.sin(t * 1.3 + side) * 6;
    X.beginPath(); X.moveTo(xa, w.y0 - 60); X.lineTo(xb, w.y0 - 60); X.quadraticCurveTo(xb - side * 40 + sway, (w.y0 + w.y1) / 2, xb + sway, w.y1 + 80); X.lineTo(xa + sway, w.y1 + 80); X.quadraticCurveTo(xa - side * 10, (w.y0 + w.y1) / 2, xa, w.y0 - 60); X.closePath();
    sty('#ff9a3a', 6); X.fill(); X.save(); X.clip(); for (let x = xa - 20; x < xb + 20; x += 44) { X.fillStyle = '#ffd23a'; X.fillRect(x, w.y0 - 70, 20, w.y1 - w.y0 + 170); } X.restore(); X.stroke();
    rr(xa - 6 + sway * 0.5, (w.y0 + w.y1) / 2 + 40, 142, 22, 10, '#ff4a5a', 5);
  }
  // shelf with summer things (above the fan corner)
  rr(600, 1100, 330, 22, 6, '#c8783a', 6);
  X.save(); X.translate(660, 1100); for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(0, -44); X.arc(0, -44, 44, i * Math.PI / 3, (i + 1) * Math.PI / 3); X.closePath(); sty(['#ff4a5a', '#ffffff', '#4ad8ff', '#ffffff', '#ffd23a', '#ffffff'][i], 0); X.fill(); } circ(0, -44, 44, null, 6); X.restore();
  rr(735, 1020, 40, 80, 10, '#ff8ab0', 5); rr(743, 1004, 24, 20, 5, '#ffffff', 4);
  X.save(); X.translate(840, 1100); rr(-34, -46, 68, 46, 8, '#ff6a3a', 5); ell(0, -80, 22, 40, '#3aa84a', 5); ell(-26, -78, 10, 20, '#3aa84a', 5, -0.5); X.restore();
  X.save(); X.translate(905, 1100); poly([-22, 0, 22, 0, 28, -46, -28, -46], '#4ad8ff', 5); X.restore();
  // a snowy-mountain picture (the joke of a hot room)
  X.save(); X.translate(1960, 980); rr(-130, -100, 260, 190, 8, '#ff9a3a', 7); rr(-110, -80, 220, 150, 4, '#8fd8ff', 5);
  poly([-110, 70, -40, -40, 10, 30, 60, -60, 110, 70], '#4a7ad8', 5); poly([-58, -12, -40, -40, -22, -12], '#ffffff', 0); poly([44, -34, 60, -60, 76, -34], '#ffffff', 0); X.restore();
  // sun clock
  X.save(); X.translate(2330, 900); for (let i = 0; i < 12; i++) { X.save(); X.rotate(i * TAU / 12); poly([-14, -62, 14, -62, 0, -92], '#ffd23a', 5); X.restore(); } circ(0, 0, 64, '#fff3b0', 6); line(0, 0, 0, -40, OL, 7); line(0, 0, 30, 10, OL, 7); X.restore();
  // pink swim ring on a hook
  X.save(); X.translate(2760, 1060); line(0, -90, 0, -70, OL, 6); circ(0, 0, 76, '#ff6aa0', 7); circ(0, 0, 34, '#127e8a', 6); for (let i = 0; i < 4; i++) { X.save(); X.rotate(i * Math.PI / 2 + 0.4); rr(-12, -76, 24, 42, 4, '#ffffff', 0); X.restore(); } circ(0, 0, 76, null, 7); X.restore();
  // wainscot (warm wood panels)
  X.fillStyle = lgrad(0, WT, 0, HW.wallBase, ['#d98a48', '#b86a32']); X.fillRect(L, WT, WD, HW.wallBase - WT);
  for (let x = L + 40; x < HW.right + 1400; x += 230) rr(x, WT + 24, 190, HW.wallBase - WT - 90, 10, 'rgba(0,0,0,0)', 4, 'rgba(90,40,10,.45)');
  rr(L, WT - 12, WD, 24, 4, '#f0a860', 6);
  // surfboard leaning on the wall (left) and a potted palm (right of the window)
  X.save(); X.translate(150, HW.wallBase - 10); X.rotate(-0.12); ell(0, -260, 62, 270, '#4ad8ff', 7); rr(-10, -520, 20, 510, 6, '#ff4a5a', 0); ell(0, -260, 62, 270, null, 7); X.restore();
  X.save(); X.translate(1700, HW.wallBase); for (let i = 0; i < 7; i++) { X.save(); X.translate(0, -230); X.rotate(-2.7 + i * 0.4 + 0.04 * Math.sin(t * 1.5 + i)); ell(90, 0, 100, 26, i % 2 ? '#2aa84a' : '#3fc05a', 6); X.restore(); } line(0, -40, 0, -230, OL, 16); line(0, -40, 0, -230, '#b8783a', 8); rr(-70, -80, 140, 80, 12, '#ff6a3a', 6); X.restore();
  // baseboard
  X.fillStyle = '#fff4e6'; X.fillRect(L, HW.wallBase - 40, WD, 40); line(L, HW.wallBase - 40, HW.right + 1500, HW.wallBase - 40, OL, 5);
}
// thermometer on the wall: level 0..1 (fill height), pop = 0..1 the top bursting
function hwThermo(t, level, pop = 0) {
  const [x, y] = HW.thermo, h = 300;
  rr(x - 34, y - 20, 68, h + 40, 30, '#ffffff', 6);
  rr(x - 12, y, 24, h - 30, 12, '#f2f2f2', 4);
  const top = y + (h - 30) * (1 - clamp(level));
  rr(x - 8, top, 16, y + h - 30 - top, 8, '#e8303a', 0);
  circ(x, y + h - 14, 26, '#e8303a', 5);
  for (let i = 1; i < 6; i++) line(x + 16, y + i * 44, x + 26, y + i * 44, OL, 3);
  if (pop > 0) { // mercury squirts out of the top
    const k = clamp(pop); withAlpha(1 - seg(pop, 0.7, 1), () => { for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; circ(x + Math.cos(a) * 90 * k, y - 10 + Math.sin(a) * 120 * k + 200 * k * k, 10 * (1 - k * 0.5), '#e8303a', 3); } });
    star(x, y - 6, 34 * (1 - k) + 6, '#fff36a', 4, 0.3);
  }
}
// floor: planks converging toward the camera (2.5D: the perspective follows the camera x)
function hwFloor(cam) {
  const y0 = HW.wallBase, y1 = 2600;
  X.fillStyle = lgrad(0, y0, 0, y1, ['#b8662e', '#d98a48', '#a8582a']); X.fillRect(HW.left - 1500, y0, HW.right - HW.left + 3000, y1 - y0);
  const k = 0.55; // how much the near end spreads away from the camera centre
  for (let x = HW.left - 1400; x < HW.right + 1400; x += 150) {
    const xf = x + (x - cam.x) * k;
    X.beginPath(); X.moveTo(x, y0); X.lineTo(xf, y1); X.strokeStyle = 'rgba(80,30,8,.45)'; X.lineWidth = 4; X.stroke();
    X.beginPath(); X.moveTo(x + 8, y0); X.lineTo(xf + 14, y1); X.strokeStyle = 'rgba(255,220,170,.12)'; X.lineWidth = 6; X.stroke();
  }
  for (const [yy, a] of [[1500, 0.32], [1580, 0.3], [1700, 0.28], [1880, 0.25], [2150, 0.22]]) line(HW.left - 1500, yy, HW.right + 1500, yy, `rgba(80,30,8,${a})`, 3);
  line(HW.left - 1500, y0, HW.right + 1500, y0, OL, 5);
}
// flat things lying on the floor in perspective (rug, towel): trapezoid around x
function hwRug(x, w, col, stripe, cam) {
  const yb = HW.lane - 50, yf = HW.lane + 60, k = 0.55 * (yf - HW.wallBase) / (2600 - HW.wallBase);
  const xb0 = x - w / 2, xb1 = x + w / 2, xf0 = xb0 + (xb0 - cam.x) * k * 0.5, xf1 = xb1 + (xb1 - cam.x) * k * 0.5;
  poly([xb0, yb, xb1, yb, xf1, yf, xf0, yf], col, 6);
  if (stripe) for (let i = 1; i < 4; i++) { const u = i / 4; X.beginPath(); X.moveTo(lerp(xb0, xb1, u), yb); X.lineTo(lerp(xf0, xf1, u), yf); X.strokeStyle = stripe; X.lineWidth = 16; X.stroke(); }
}
// foreground plane (screen space, blurred like a shallow depth of field, parallax faster than the set):
// a beach ball bottom-left and palm leaves top-right, kept at the frame edges so they never cover the characters
function hwFront(t, cam) {
  const px = -(cam.x - 1300) * 0.5 * cam.z, py = -(cam.y - 1250) * 0.25 * cam.z;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'blur(6px)';
  X.save(); X.translate(40 + ((px * 0.6) % 1400 + 1400) % 1400 - 200, 1900 + py); X.rotate(t * 0.2);
  for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 150, i * Math.PI / 3, (i + 1) * Math.PI / 3); X.closePath(); X.fillStyle = ['#ff4a5a', '#ffffff', '#4ad8ff', '#ffffff', '#ffd23a', '#ffffff'][i]; X.fill(); }
  circ(0, 0, 150, null, 8); X.restore();
  X.save(); X.translate(1100 + px * 0.3, -60 + py * 0.5); for (let i = 0; i < 4; i++) { X.save(); X.rotate(1.9 + i * 0.32 + 0.04 * Math.sin(t * 1.2 + i)); ell(230, 0, 240, 56, i % 2 ? '#2a9a44' : '#3fbc58', 8); X.restore(); } X.restore();
  X.restore();
}
// warm/cool screen grade: heat 1 = light sun haze, cold 0..1 = blue chill (kept light so the set stays saturated)
function hwGrade(heat, cold = 0) {
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0);
  if (heat > 0) { X.globalCompositeOperation = 'soft-light'; X.globalAlpha = 0.35 * heat; X.fillStyle = '#ffb040'; X.fillRect(0, 0, W, H); }
  if (cold > 0) { X.globalCompositeOperation = 'source-over'; X.globalAlpha = 0.09 * cold; X.fillStyle = '#7ac8ff'; X.fillRect(0, 0, W, H); }
  X.restore();
}
// ------------------------------- the fan (selective 3D) ---------------------
// x, baseY: foot of the stand. o.phi: head yaw (0 = facing camera, -0.9 = facing left/3-4 view, +0.9 right).
// o.spin: blade angle (rad), o.speed: 0..3+ (blur above ~1.4), o.frost 0..1, o.head: [hx, hy] to override the
// head position (carried), o.noStand: draw head + neck only, o.tilt: head roll
const FAN = { r: 78, headH: 262, poleH: 200 };
function hwFanHeadPos(x, baseY) { return [x, baseY - FAN.headH]; }
function hwFan(x, baseY, o = {}) {
  const phi = o.phi || 0, c = Math.cos(phi), s = Math.sin(phi), r = FAN.r;
  const [hx, hy] = o.head || hwFanHeadPos(x, baseY);
  if (!o.noStand) {
    ell(x, baseY - 10, 74, 20, lgrad(0, baseY - 30, 0, baseY + 10, ['#7ad8d0', '#3aa8a0']), 6);
    rr(x - 12, baseY - FAN.poleH, 24, FAN.poleH - 14, 10, '#e8f4f2', 6);
    // speed dial on the base (front left)
    circ(x - 44, baseY - 16, 13, '#ffffff', 4); X.save(); X.translate(x - 44, baseY - 16); X.rotate(-1.2 + clamp((o.speed || 0) / 3.2) * 2.4); line(0, 0, 0, -9, OL, 4); X.restore();
  }
  // neck from the pole top to the motor
  const mx = hx - s * 46, my = hy + 4;
  if (!o.noStand) { line(x, baseY - FAN.poleH + 6, mx, my + 30, OL, 18); line(x, baseY - FAN.poleH + 6, mx, my + 30, '#e8f4f2', 10); }
  X.save(); X.translate(hx, hy); X.rotate(o.tilt || 0); X.translate(-hx, -hy);
  // motor housing behind the disc
  ell(mx, my, 40 * Math.max(0.55, Math.abs(c)) + 6, 38, lgrad(mx - 40, my - 30, mx + 40, my + 30, ['#ffffff', '#cfe6e4']), 6);
  const P = (a, b, dz = 0) => [hx + a * c + dz * s, hy + b];      // disc coords (a across, b up, dz forward) → screen
  // blades
  const sp = o.speed || 0, spin = o.spin || 0;
  if (sp > 1.4) { // blur disc + ghost blades
    withAlpha(clamp((sp - 1.4) / 1.2) * 0.55, () => ell(hx + 6 * s, hy, r * 0.92 * Math.abs(c), r * 0.92, 'rgba(160,230,240,.8)', 0));
  }
  const bladeA = sp > 1.4 ? 1 - clamp((sp - 1.4) / 1.4) * 0.7 : 1;
  withAlpha(bladeA, () => {
    for (let k = 0; k < 3; k++) {
      const a0 = spin + k * TAU / 3, pts = [];
      for (let i = 0; i <= 10; i++) { const u = i / 10, ang = a0 - 0.45 + u * 0.9, rad = r * (0.2 + 0.68 * Math.sin(u * Math.PI) ** 0.4); const q = P(Math.cos(ang) * rad, Math.sin(ang) * rad, 6); pts.push(q[0], q[1]); }
      const q0 = P(0, 0, 6); pts.push(q0[0], q0[1]);
      poly(pts, k === 0 ? '#ffe36a' : '#ffd23a', 4);
    }
  });
  const hub = P(0, 0, 14); ell(hub[0], hub[1], 16 * Math.max(0.45, Math.abs(c)), 16, '#ff8a3a', 5);
  // grille: rim + rings + spokes, projected
  X.beginPath(); X.ellipse(hx + 10 * s, hy, r * Math.abs(c), r, 0, 0, TAU); X.strokeStyle = OL; X.lineWidth = 9; X.stroke(); X.strokeStyle = '#e8f4f2'; X.lineWidth = 4; X.stroke();
  for (const f of [0.68, 0.38]) { X.beginPath(); X.ellipse(hx + 14 * s, hy, r * f * Math.abs(c), r * f, 0, 0, TAU); X.strokeStyle = 'rgba(42,20,32,.55)'; X.lineWidth = 3; X.stroke(); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, p0 = P(Math.cos(a) * 18, Math.sin(a) * 18, 14), p1 = P(Math.cos(a) * r, Math.sin(a) * r, 10); line(p0[0], p0[1], p1[0], p1[1], 'rgba(42,20,32,.45)', 2.5); }
  if (o.frost > 0) withAlpha(o.frost, () => {
    X.beginPath(); X.ellipse(hx + 10 * s, hy, r * Math.abs(c), r, 0, 0, TAU); X.strokeStyle = '#ffffff'; X.lineWidth = 10; X.stroke();
    for (let i = 0; i < 5; i++) { const a = Math.PI * (0.25 + i * 0.125), p = P(Math.cos(a) * r, Math.sin(a) * r, 10), L = 14 + 18 * hash(i + 3); poly([p[0] - 6, p[1], p[0] + 6, p[1], p[0], p[1] + L * o.frost], '#e8f8ff', 3); }
  });
  X.restore();
}
// air leaving the fan: streaks along dir (±1) from (x, y), speed 0..3, col for icy air
function hwWind(x, y, dir, t, speed, len = 620, col = '255,255,255', a = 1) {
  if (speed <= 0.05) return;
  const n = 7 + Math.round(speed * 3);
  for (let i = 0; i < n; i++) {
    const ph = (t * (0.9 + speed * 0.7) + hash(i * 7.3)) % 1, yy = y + (hash(i * 3.1) - 0.5) * 130 + Math.sin(t * 6 + i) * 8;
    const x0 = x + dir * ph * len, L = 60 + speed * 40;
    withAlpha(a * Math.sin(ph * Math.PI) * clamp(speed) * 0.8, () => { X.beginPath(); X.moveTo(x0, yy); X.quadraticCurveTo(x0 + dir * L * 0.5, yy - 10 * Math.sin(t * 9 + i), x0 + dir * L, yy); X.strokeStyle = `rgba(${col},.9)`; X.lineWidth = 7; X.lineCap = 'round'; X.stroke(); });
  }
}
// snow blown along dir from a source (x, y): flakes spread vertically, rate scales with speed
function hwSnow(x, y, dir, t, speed, len = 520, spread = 150, a = 1) {
  if (speed <= 0.05 || a <= 0) return;
  const n = Math.round(10 + speed * 12);
  for (let i = 0; i < n; i++) {
    const ph = (t * (0.6 + speed * 0.55) + hash(i * 5.7)) % 1, yy = y + (hash(i * 2.3) - 0.5) * spread * (0.5 + ph) + Math.sin(t * 5 + i * 1.3) * 12;
    const xx = x + dir * ph * len, r = 5 + 5 * hash(i * 9.1);
    withAlpha(a * Math.min(1, Math.sin(ph * Math.PI) * 2), () => { circ(xx, yy, r, '#ffffff', 2.5, '#9cc8e8'); });
  }
}

// ------------------------------- ice ------------------------------------------
// ice block standing on baseY (2.5D: top and side faces), melt 0..1 lowers it, frost mist on top
function hwIce(x, baseY, w, h, t, o = {}) {
  const hh = h * (1 - 0.25 * (o.melt || 0)), d = 22, x0 = x - w / 2, top = baseY - hh;
  if (o.puddle) ell(x + 10, baseY + 4, w * 0.6 + 40 * o.puddle, 16 + 6 * o.puddle, 'rgba(140,210,255,.55)', 3, 0, 'rgba(60,120,180,.6)');
  poly([x0 + w, top, x0 + w + d, top - d, x0 + w + d, baseY - d, x0 + w, baseY], 'rgba(120,200,240,.9)', 6);
  poly([x0, top, x0 + d, top - d, x0 + w + d, top - d, x0 + w, top], 'rgba(230,250,255,.95)', 6);
  rr(x0, top, w, hh, 6, 'rgba(170,228,255,.92)', 6);
  line(x0 + 18, top + 20, x0 + 18, baseY - 24, 'rgba(255,255,255,.8)', 8); line(x0 + 36, top + 20, x0 + 36, top + hh * 0.4, 'rgba(255,255,255,.6)', 5);
  for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; withAlpha(0.5 * (1 - k), () => puff(x0 + w * (0.3 + 0.3 * i), top - d - k * 70, 22 + k * 24, 1, '#ffffff')); }
}
// the ice shell around a frozen character: (x, baseY) centre bottom, crack 0..1, a = alpha
function hwIceShell(x, baseY, w, h, crack = 0, a = 1) {
  withAlpha(a, () => {
    const x0 = x - w / 2, top = baseY - h, d = 24;
    poly([x0 + w, top, x0 + w + d, top - d, x0 + w + d, baseY - d, x0 + w, baseY], 'rgba(150,215,245,.55)', 6);
    poly([x0, top, x0 + d, top - d, x0 + w + d, top - d, x0 + w, top], 'rgba(235,250,255,.75)', 6);
    rr(x0, top, w, h, 8, 'rgba(180,232,255,.42)', 7);
    line(x0 + 22, top + 26, x0 + 22, baseY - 30, 'rgba(255,255,255,.85)', 10); line(x0 + 44, top + 26, x0 + 44, top + h * 0.35, 'rgba(255,255,255,.6)', 6);
    ell(x0 + w - 40, top + 40, 22, 10, 'rgba(255,255,255,.7)', 0, -0.5);
    if (crack > 0) { // cracks spreading from the top centre
      const R = rng(17); X.strokeStyle = 'rgba(255,255,255,.95)'; X.lineWidth = 5; X.lineJoin = 'round';
      for (let b = 0; b < 5; b++) { X.beginPath(); let px = x + (R() - 0.5) * 40, py = top + 10; X.moveTo(px, py); const n = Math.ceil(6 * crack); for (let i = 0; i < n; i++) { px += (R() - 0.5) * 70; py += 30 + R() * 30; X.lineTo(px, Math.min(py, baseY - 6)); } X.stroke(); }
    }
  });
}
// flying ice shards (burst at t0 from (x, y))
function hwShards(x, y, t0, t, n = 14) {
  const a = t - t0; if (a < 0 || a > 1.3) return;
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + (hash(i * 4.1) - 0.5) * 3.2, sp = 500 + 700 * hash(i * 1.7);
    const px = x + Math.cos(ang) * sp * a, py = y + Math.sin(ang) * sp * a + 1800 * a * a, s = 14 + 18 * hash(i * 6.3);
    if (py > HW.lane + 30) continue;
    withAlpha(1 - a / 1.3, () => { X.save(); X.translate(px, py); X.rotate(a * 9 + i); poly([-s, 0, 0, -s * 0.7, s * 0.9, 0, 0, s * 0.6], 'rgba(200,240,255,.95)', 4); X.restore(); });
  }
}

// ------------------------------- chest freezer --------------------------------
// part 'back' (lid + dark opening + mist) before the characters, 'front' (body) after them.
// lid: 0 closed .. 1 open (hinge on the right), shake: px jitter
const FRZ = { w: 300, h: 230 };
function hwFreezer(x, baseY, lid, t, part, shake = 0) {
  const w = FRZ.w, h = FRZ.h, x0 = x - w / 2, top = baseY - h, d = 26, j = shake ? Math.sin(t * 60) * shake : 0;
  X.save(); X.translate(j, 0);
  if (part === 'back') {
    poly([x0, top, x0 + d, top - d, x0 + w + d, top - d, x0 + w, top], lid > 0.05 ? '#3a5a7a' : '#f4f8fc', 6);
    if (lid > 0.05) { // ice inside + cold mist pouring over the front edge
      for (let i = 0; i < 5; i++) rr(x0 + 20 + i * 54, top - 18, 46, 26, 5, 'rgba(200,240,255,.9)', 3);
      for (let i = 0; i < 6; i++) { const k = (t * 0.45 + i / 6) % 1; withAlpha(0.55 * lid * Math.sin(k * Math.PI), () => puff(x0 + 30 + i * 48 + Math.sin(t + i) * 10, top - 10 + k * 160, 26 + 26 * k, 1, '#eaf8ff')); }
    }
    // lid (rotates about the right hinge)
    const a = lid * 1.72; X.save(); X.translate(x0 + w + d * 0.5, top - d * 0.5); X.rotate(a);
    rr(-w - d * 0.5, -22, w + d * 0.5, 28, 8, '#ffffff', 6); rr(-w * 0.6, -36, 70, 16, 5, '#7ac0e8', 4); X.restore();
  } else {
    poly([x0 + w, top, x0 + w + d, top - d, x0 + w + d, baseY - d, x0 + w, baseY], '#d8e6f2', 6);
    rr(x0, top, w, h, 10, lgrad(0, top, 0, baseY, ['#ffffff', '#e4eef8']), 7);
    rr(x0 + 16, top + 20, w - 32, 20, 8, '#7ac0e8', 4);
    circ(x0 + w - 36, top + 70, 9, '#7dff8a', 3);
    // snowflake sticker
    X.save(); X.translate(x0 + 70, top + 120); for (let i = 0; i < 3; i++) { X.rotate(Math.PI / 3); line(-26, 0, 26, 0, '#7ac0e8', 6); } X.restore();
  }
  X.restore();
}

// ------------------------------- small props ---------------------------------
function hwRemote(x, y, rot = 0, s = 1, glow = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  rr(-16, -38, 32, 76, 10, '#3a3a4a', 5); circ(0, -20, 8, glow ? '#ff5a5a' : '#e83a3a', 3); circ(-6, 4, 4, '#cfd8e0', 0); circ(6, 4, 4, '#cfd8e0', 0); circ(0, 18, 4, '#cfd8e0', 0);
  if (glow) withAlpha(glow, () => circ(0, -20, 14, 'rgba(255,120,120,.5)', 0));
  X.restore();
}
// folded paper hand fan: open 0..1, rot = flap angle
function hwPaperFan(x, y, rot = 0, s = 1) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const n = 9, R2 = 92; X.beginPath(); X.moveTo(0, 0);
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 - 0.9 + i / n * 1.8; X.lineTo(Math.cos(a) * R2 * (i % 2 ? 0.95 : 1), Math.sin(a) * R2 * (i % 2 ? 0.95 : 1)); }
  X.closePath(); sty('#ff8ab0', 5); X.fill(); X.stroke();
  for (let i = 1; i < n; i++) { const a = -Math.PI / 2 - 0.9 + i / n * 1.8; line(0, 0, Math.cos(a) * R2 * 0.95, Math.sin(a) * R2 * 0.95, 'rgba(42,20,32,.35)', 2.5); }
  rr(-6, -4, 12, 34, 5, '#c97a3a', 4);
  X.restore();
}
// sun glare beams from the window across the room (screen-additive feel)
function hwBeams(t, heat) {
  if (heat <= 0) return;
  const w = HW.win;
  withAlpha(0.12 * heat, () => { X.fillStyle = '#fff3c0'; X.beginPath(); X.moveTo(w.x0, w.y0); X.lineTo(w.x1, w.y0); X.lineTo(w.x1 + 700, HW.lane + 80); X.lineTo(w.x0 - 200, HW.lane + 80); X.closePath(); X.fill(); });
}
