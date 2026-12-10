'use strict';
// ---------------------------------------------------------------------------
// vacuum.js — robot vacuum ("Zoomba") and toy blocks for the kitchen set.
// vcDraw(x, ground, o) draws the robot standing on the floor, side view, intake on the `dir` side.
//   o: { dir: -1 | 1 (front side), t, eyes: 0..1 (power), mood: 'calm' | 'angry' | 'swirl' | 'happy' | 'off', puff (swell),
//        look: -1..1 (eyes slide across the dome), suck: 0..1, turbo: 0..1, shake: 0..1, tilt (rad), sq (squash) }
// vcIntake(x, ground, dir) → world point of the intake mouth (where things get sucked to).
// tbBlock(i, w, h) draws toy block i (colour + symbol) centred on 0, 0.
// ---------------------------------------------------------------------------
const VC = { w: 250, h: 66, dome: 50 };
const TB_COL = [['#ff6a5a', '#d8402e'], ['#4fb8ff', '#2a86d0'], ['#ffd24a', '#e0a81a'], ['#6ad27a', '#3aa250'], ['#b98aff', '#8a5ae0']];

function vcIntake(x, ground, dir) { return [x + dir * VC.w * 0.5, ground - VC.h * 0.32]; }

function vcDraw(x, ground, o = {}) {
  const dir = o.dir || -1, t = o.t || 0, w = VC.w, h = VC.h, sh = (o.shake || 0) * Math.sin(t * 70) * 4;
  X.save(); X.translate(x + sh, ground); X.rotate(o.tilt || 0); X.scale(1 + (o.sq || 0) * 0.6, 1 - (o.sq || 0)); if (o.puff) X.scale(1 + o.puff, 1 + o.puff * 1.4);
  // shadow + wheels
  ell(0, 4, w * 0.52, 12, 'rgba(60,30,10,.25)', 0);
  for (const wx of [-w * 0.3, w * 0.3]) { circ(wx, -12, 14, '#3a3a46', 5); line(wx, -12, wx + Math.cos(t * 30) * 9, -12 + Math.sin(t * 30) * 9, '#8a8a9a', 3); }
  // side brush at the front (spins)
  X.save(); X.translate(dir * w * 0.44, -6); for (let i = 0; i < 3; i++) { const a = t * (8 + 20 * (o.turbo || 0)) + i * TAU / 3; line(0, 0, Math.cos(a) * 30, Math.sin(a) * 8, '#5a5a6a', 4); } X.restore();
  // body slab
  rr(-w / 2, -h, w, h - 8, h * 0.42, lgrad(0, -h, 0, -8, ['#ffffff', '#dfe8ee', '#b8c6d0']), 7);
  // bumper band (front half)
  X.save(); X.beginPath(); X.roundRect(-w / 2, -h, w, h - 8, h * 0.42); X.clip();
  X.fillStyle = '#3a3e4c'; X.fillRect(dir > 0 ? w * 0.18 : -w / 2, -h * 0.62, w * 0.32, h * 0.36);
  X.fillStyle = 'rgba(255,255,255,.55)'; X.fillRect(-w * 0.4, -h * 0.9, w * 0.55, 5);
  X.restore();
  // intake mouth (glows while sucking)
  const [ix] = [dir * w * 0.5], s = o.suck || 0;
  ell(ix - dir * 6, -h * 0.32, 10 + s * 6, 13 + s * 6, s > 0 ? `rgba(${Math.round(40 + 200 * (o.turbo || 0))},${Math.round(60 + 60 * (1 - (o.turbo || 0)))},90,1)` : '#2a2e3a', 5);
  // status light strip
  for (let i = 0; i < 4; i++) circ(-w * 0.28 + i * 22, -h * 0.5, 5, (o.eyes || 0) > 0.5 ? (o.turbo ? '#ff4a4a' : '#5af0ff') : '#7a8290', 0);
  // dome turret with the face screen
  const dr = VC.dome, dy = -h + 4;
  X.beginPath(); X.moveTo(-dr, dy); X.arc(0, dy, dr, Math.PI, 0); X.closePath(); sty(lgrad(0, dy - dr, 0, dy, ['#f4f8fa', '#c4d2da']), 7); X.fill(); X.stroke();
  X.save(); X.beginPath(); X.moveTo(-dr + 9, dy - 2); X.arc(0, dy - 2, dr - 9, Math.PI, 0); X.closePath(); X.fillStyle = '#1a1e2a'; X.fill(); X.clip();
  const pw = clamp(o.eyes || 0), mood = pw > 0.05 ? (o.mood || 'calm') : 'off';
  if (mood !== 'off') {
    const col = mood === 'angry' ? '#ff3a3a' : mood === 'swirl' ? '#ffd23a' : mood === 'happy' ? '#7aff9a' : '#5af0ff', look = (o.look || 0) * 14 + dir * 6, ey = dy - dr * 0.42;
    withAlpha(pw, () => {
      X.save(); X.shadowColor = col; X.shadowBlur = 18;
      for (const sx of [-1, 1]) {
        const ex = look + sx * 15;
        if (mood === 'swirl') { X.beginPath(); for (let a = 0; a < 9; a += 0.4) X.lineTo(ex + Math.cos(a + t * 14) * a * 1.2, ey + Math.sin(a + t * 14) * a * 1.2); X.strokeStyle = col; X.lineWidth = 3; X.stroke(); }
        else if (mood === 'angry') { poly([ex - 9, ey - 8 + sx * 0, ex + 9, ey - 8, ex + 9, ey + 6, ex - 9, ey + 6], col, 0); poly([ex - 12, ey - 14 - sx * 5, ex + 12, ey - 14 + sx * 5, ex + 12, ey - 6, ex - 12, ey - 6], '#1a1e2a', 0); }
        else if (mood === 'happy') { X.beginPath(); X.arc(ex, ey + 4, 8, Math.PI * 1.1, Math.PI * 1.9); X.strokeStyle = col; X.lineWidth = 5; X.stroke(); }
        else { const blink = (t % 3.1) < 0.12 ? 0.15 : 1; rr(ex - 6, ey - 10 * blink, 12, 20 * blink, 6, col, 0); }
      }
      X.restore();
    });
  }
  X.restore();
  ell(-dr * 0.4, dy - dr * 0.72, dr * 0.3, dr * 0.09, 'rgba(255,255,255,.7)', 0, -0.3);
  // tiny antenna light
  line(dr * 0.5, dy - dr * 0.8, dr * 0.62, dy - dr * 1.2, OL, 4); circ(dr * 0.62, dy - dr * 1.22, 6, (o.turbo || 0) > 0.5 ? '#ff3a3a' : pw > 0.5 ? '#6aff8a' : '#8a8a9a', 3);
  X.restore();
}

// suction streaks converging on the intake from the front
function vcSuction(ix, iy, dir, amt, t, reach = 520) {
  if (amt <= 0) return;
  withAlpha(amt * 0.8, () => {
    for (let i = 0; i < 12; i++) {
      const k = (t * (1.6 + amt) + hash(i) ) % 1, a = (hash(i + 7) - 0.5) * 1.5, r = reach * (1 - k);
      const x = ix + dir * Math.cos(a) * r, y = iy - Math.abs(Math.sin(a)) * r * 0.55 - 10;
      const x2 = ix + dir * Math.cos(a) * (r + 60), y2 = iy - Math.abs(Math.sin(a)) * (r + 60) * 0.55 - 10;
      withAlpha(Math.sin(Math.PI * k), () => line(x, y, x2, y2, '#ffffff', 5));
    }
    for (let i = 0; i < 8; i++) { const k = (t * 1.3 + hash(i + 30)) % 1, a = (hash(i + 3) - 0.5) * 1.2, r = reach * 0.9 * (1 - k); circ(ix + dir * Math.cos(a) * r, iy - Math.abs(Math.sin(a)) * r * 0.5, 4, '#d8c8b0', 0); }
  });
}

function tbBlock(i, w = 80, h = 66) {
  const [c0, c1] = TB_COL[i % TB_COL.length];
  rr(-w / 2, -h / 2, w, h, 12, lgrad(0, -h / 2, 0, h / 2, [c0, c1]), 7);
  rr(-w / 2 + 8, -h / 2 + 6, w - 16, 7, 4, 'rgba(255,255,255,.45)', 0);
  const s = Math.min(w, h) * 0.26;
  if (i % 5 === 0) star(0, 2, s * 1.1, '#fff6d8', 4);
  else if (i % 5 === 1) circ(0, 2, s, '#fff6d8', 4);
  else if (i % 5 === 2) poly([0, -s + 2, s, s + 2, -s, s + 2], '#fff6d8', 4);
  else if (i % 5 === 3) heart(0, 4, s / 22, '#fff6d8');
  else { X.beginPath(); X.arc(0, 2, s, 0.6, TAU - 0.6); X.arc(s * 0.5, 2, s * 0.75, TAU - 0.9, 0.9, true); X.closePath(); sty('#fff6d8', 4); X.fill(); X.stroke(); }
}
