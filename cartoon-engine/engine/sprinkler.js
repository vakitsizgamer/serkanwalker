'use strict';
// ---------------------------------------------------------------------------
// sprinkler.js — lawn sprinkler, garden hose, tap and water effects (episode: sprinkler-showdown).
// All functions draw in world coordinates; aim is in radians from straight up (−π/2 = left, +π/2 = right).
// ---------------------------------------------------------------------------
const SPK = { headY: 150, nozzle: 46, knobY: 62 };

function spkHeadPos(x, gy) { return [x, gy - SPK.headY]; }
function spkNozzle(x, gy, aim) { return [x + Math.sin(aim) * SPK.nozzle, gy - SPK.headY - Math.cos(aim) * SPK.nozzle]; }

// the sprinkler itself. o: { aim, knob (0 = gone), knobRot, shake, t }
function spkDraw(x, gy, o = {}) {
  const aim = o.aim || 0, sh = o.shake || 0, t = o.t || 0;
  const jx = sh * Math.sin(t * 70) * 5, jy = sh * Math.cos(t * 53) * 3;
  X.save(); X.translate(jx, jy);
  // ground spike base
  ell(x, gy + 2, 62, 16, '#2f7a34', 6);
  rr(x - 40, gy - 26, 80, 30, 12, '#3aa04a', 6);
  // pipe
  rr(x - 12, gy - SPK.headY + 10, 24, SPK.headY - 30, 6, lgrad(x - 12, 0, x + 12, 0, ['#c98a20', '#ffd56a', '#b8761a']), 5);
  // valve knob on the front of the pipe
  if (o.knob !== 0) spkKnob(x, gy - SPK.knobY, o.knobRot || 0);
  // head + nozzle
  X.save(); X.translate(x, gy - SPK.headY); X.rotate(aim);
  rr(-11, -SPK.nozzle - 6, 22, SPK.nozzle + 6, 6, lgrad(-11, 0, 11, 0, ['#8a96a6', '#e4ebf2', '#7a8696']), 5);
  rr(-15, -SPK.nozzle - 14, 30, 14, 5, '#5a6676', 5);
  X.restore();
  circ(x, gy - SPK.headY, 22, rgradSafe(x, gy - SPK.headY, 22, '#fff2a0', '#e0a020'), 5);
  circ(x - 7, gy - SPK.headY - 8, 6, 'rgba(255,255,255,.7)', 0);
  X.restore();
}
function rgradSafe(x, y, r, c0, c1) { const g = X.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; }
function spkKnob(x, y, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot);
  circ(0, 0, 24, '#e8343a', 6);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; line(0, 0, Math.cos(a) * 18, Math.sin(a) * 18, '#ffffff', 5); }
  circ(0, 0, 7, '#ffd24a', 4);
  X.restore();
}

// gentle shower: arcs from the nozzle landing between x0 + dir·r0 and x0 + dir·r1 (amt 0..1)
function spkShower(nx, ny, gy, dir, r0, r1, t, amt = 1, seed = 1) {
  if (amt <= 0) return;
  X.save(); X.globalAlpha *= amt;
  const n = 6;
  for (let i = 0; i < n; i++) {
    const L = lerp(r0, r1, i / (n - 1)), h = 260 + 60 * Math.sin(i * 1.7), x1 = nx + dir * L;
    // faint stream line
    X.beginPath(); for (let j = 0; j <= 24; j++) { const k = j / 24; X.lineTo(lerp(nx, x1, k), lerp(ny, gy - 20, k) - 4 * h * k * (1 - k)); }
    X.strokeStyle = 'rgba(170,225,255,.35)'; X.lineWidth = 10; X.stroke();
    // drops travelling along it
    for (let j = 0; j < 7; j++) {
      const k = ((t * 1.3 + j / 7 + i * 0.13) % 1);
      const px = lerp(nx, x1, k) + Math.sin(j * 3 + i) * 8, py = lerp(ny, gy - 20, k) - 4 * h * k * (1 - k);
      ell(px, py, 7, 11, 'rgba(150,215,255,.95)', 3, Math.atan2(1, dir) * 0);
    }
    // splashes on landing
    const k2 = (t * 2.2 + i * 0.31) % 1;
    withAlpha(1 - k2, () => { for (let s = -1; s <= 1; s += 2) circ(x1 + s * 22 * k2, gy - 26 - 40 * k2 * (1 - k2) * 2, 5, 'rgba(180,230,255,.9)', 0); });
  }
  X.restore();
}

// strong jet from the nozzle at angle aim, len px long (gravity droop), ends in a spray burst.
function spkJet(nx, ny, aim, len, t, amt = 1, gy = 1e9) {
  if (amt <= 0) return null;
  const dx = Math.sin(aim), dy = -Math.cos(aim), pts = [];
  for (let j = 0; j <= 30; j++) {
    const s = j / 30 * len, droop = 0.00022 * s * s;
    let px = nx + dx * s, py = ny + dy * s + droop;
    if (py > gy - 8) { pts.push([px, gy - 8]); break; }
    pts.push([px + Math.sin(j * 1.3 - t * 40) * 2, py]);
  }
  X.save(); X.globalAlpha *= amt;
  X.beginPath(); pts.forEach(([px, py], i) => i ? X.lineTo(px, py) : X.moveTo(px, py));
  X.lineCap = 'round'; X.lineJoin = 'round';
  X.strokeStyle = OL; X.lineWidth = 34; X.stroke();
  X.strokeStyle = '#5ab8f0'; X.lineWidth = 26; X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 8; X.stroke();
  const [ex, ey] = pts[pts.length - 1];
  for (let i = 0; i < 10; i++) { const k = (t * 4 + i / 10) % 1, a = i * 2.39; circ(ex + Math.cos(a) * 80 * k, ey + Math.sin(a) * 60 * k + 90 * k * k, 10 * (1 - k) + 3, 'rgba(170,225,255,.95)', 0); }
  X.restore();
  return [ex, ey];
}

// fountain straight up from the nozzle
function spkFountain(nx, ny, h, t, amt = 1) {
  if (amt <= 0) return;
  X.save(); X.globalAlpha *= amt;
  X.beginPath(); X.moveTo(nx - 10, ny); X.quadraticCurveTo(nx, ny - h * 1.1, nx + 10, ny); X.closePath();
  X.fillStyle = 'rgba(120,200,250,.75)'; X.fill();
  for (let i = 0; i < 16; i++) {
    const k = (t * 1.1 + i / 16) % 1, s = i % 2 ? 1 : -1, sp = 40 + (i * 37 % 90);
    const px = nx + s * sp * k * 2, py = ny - h + 4 * h * (k - 0.5) * (k - 0.5) * 1.0 + (k > 0.5 ? 0 : 0);
    circ(px, ny - h * (1 - Math.pow(2 * k - 1, 2)) * 0.9 - h * 0.1 * (1 - k), 7, 'rgba(160,220,255,.95)', 3);
  }
  X.restore();
}

// a hose lying on the lawn from (x0, y0) to the tap; bulge = { x, r } swells the hose at x
function spkHose(x0, y0, x1, y1, t, bulge = null) {
  const pts = [];
  for (let j = 0; j <= 60; j++) { const k = j / 60, x = lerp(x0, x1, k); let y = lerp(y0, y1, E.i(k)) + Math.sin(k * 11) * 6; pts.push([x, y]); }
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  X.beginPath(); pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y));
  X.strokeStyle = OL; X.lineWidth = 24; X.stroke(); X.strokeStyle = '#4aa84a'; X.lineWidth = 15; X.stroke();
  X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 4; X.stroke();
  if (bulge && bulge.r > 0) {
    const j = Math.sin(t * 60) * bulge.r * 0.06;
    ell(bulge.x, y0 - bulge.r * 0.5, bulge.r * 1.25 + j, bulge.r * 0.75 - j, '#4aa84a', 6);
    ell(bulge.x - bulge.r * 0.4, y0 - bulge.r * 0.85, bulge.r * 0.3, bulge.r * 0.15, 'rgba(255,255,255,.45)', 0);
  }
  X.restore();
}
function spkTap(x, gy) {
  rr(x - 22, gy - 210, 44, 214, 8, '#a8b4c0', 6);
  rr(x - 50, gy - 170, 50, 26, 8, '#a8b4c0', 5);
  spkKnob(x, gy - 236, 0.3);
}

// geyser column from the ground at x up to yTop (width w)
function spkGeyser(x, gy, yTop, t, w = 190, amt = 1) {
  if (amt <= 0 || yTop >= gy) return;
  X.save(); X.globalAlpha *= amt;
  X.beginPath(); X.moveTo(x - w * 0.35, gy);
  for (let y = gy; y >= yTop; y -= 40) X.lineTo(x - w / 2 + Math.sin(y * 0.02 + t * 18) * 10, y);
  for (let y = yTop; y <= gy; y += 40) X.lineTo(x + w / 2 + Math.sin(y * 0.02 - t * 16) * 10, y);
  X.lineTo(x + w * 0.35, gy); X.closePath();
  X.fillStyle = lgrad(x - w / 2, 0, x + w / 2, 0, ['#3aa0e0', '#8ad8ff', '#3aa0e0']); X.fill();
  X.strokeStyle = OL; X.lineWidth = 6; X.stroke();
  for (let i = 0; i < 6; i++) { const yy = gy - ((t * 900 + i * 170) % Math.max(1, gy - yTop)); line(x - 30 + i * 12, yy, x - 30 + i * 12, yy - 60, 'rgba(255,255,255,.6)', 5); }
  // foamy crown
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + t * 6; circ(x + Math.cos(a) * w * 0.55, yTop + 10 + Math.sin(a) * 18, 26 + 6 * Math.sin(t * 20 + i), '#e8f8ff', 4); }
  for (let i = 0; i < 14; i++) { const k = (t * 1.4 + i / 14) % 1, s = i % 2 ? 1 : -1; circ(x + s * (60 + k * 260), yTop + 20 - 160 * k + 420 * k * k, 9 * (1 - k) + 3, 'rgba(160,220,255,.9)', 0); }
  X.restore();
}

// wet sheen on the lawn (amt 0..1) between x0 and x1
function spkWetLawn(x0, x1, gy, amt) {
  if (amt <= 0) return;
  withAlpha(amt, () => { const R = rng(5); for (let i = 0; i < 14; i++) { const x = lerp(x0, x1, R()), w = 70 + R() * 110; ell(x, gy + 14 + R() * 26, w, w * 0.14, 'rgba(120,200,255,.45)', 0); ell(x - w * 0.3, gy + 10 + R() * 20, w * 0.3, 4, 'rgba(255,255,255,.55)', 0); } });
}

// heat haze: wavy rising lines in screen space (a 0..1)
function spkHeat(t, a) {
  if (a <= 0) return;
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 0.28 * a;
  for (let i = 0; i < 9; i++) {
    const x = 80 + i * 120, k = (t * 0.35 + i * 0.37) % 1, y = H * 0.85 - k * H * 0.6;
    X.beginPath(); for (let j = 0; j < 12; j++) X.lineTo(x + Math.sin(j * 0.9 + t * 5 + i) * 14, y - j * 14);
    X.strokeStyle = '#ffffff'; X.lineWidth = 5; X.lineCap = 'round'; X.stroke();
  }
  X.restore();
  X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = `rgba(255,150,40,${0.12 * a})`; X.fillRect(0, 0, W, H); X.restore();
}
// a single big drop (falling) with a highlight
function spkDrop(x, y, s = 1) { X.save(); X.translate(x, y); X.scale(s, s); X.beginPath(); X.moveTo(0, -30); X.quadraticCurveTo(22, 6, 0, 16); X.quadraticCurveTo(-22, 6, 0, -30); X.fillStyle = '#8fd8ff'; X.fill(); X.lineWidth = 5; X.strokeStyle = OL; X.stroke(); ell(-6, 0, 4, 7, 'rgba(255,255,255,.8)', 0); X.restore(); }
