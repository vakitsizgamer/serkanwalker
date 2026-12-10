'use strict';
// Shared helpers for the engine test scenes (not used by real episodes).
// autoCam: frames every listed character (and prop) with a lagged, pure follow.
function autoCam(t, ids, o = {}) {
  const box = tt => {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const addP = (x, y, r, up) => { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - up); y1 = Math.max(y1, y + r * 0.3); };
    for (const id of ids) { const p = TRACKS[id].posAt(tt), R = TRACKS[id].R; addP(p.x, p.y, R * 1.7, R * 2.8); }
    for (const pid of o.props || []) { const s = propState(pid, tt); if (!s.hidden) addP(s.x, s.y, 90, 120); }
    return [x0, x1, y0, y1];
  };
  let sx = 0, sy = 0, sw = 0, sh = 0; const n = 10, lag = o.lag || 0.6;
  for (let i = 0; i < n; i++) { const [x0, x1, y0, y1] = box(Math.max(0, t - lag * i / n)); sx += (x0 + x1) / 2; sy += (y0 + y1) / 2; sw += x1 - x0; sh += y1 - y0; }
  sx /= n; sy /= n; sw /= n; sh /= n;
  const z = clamp(Math.min(W * 0.92 / sw, H * 0.5 / sh), o.zmin || 0.7, o.zmax || 1.5);
  const y = o.ground != null ? o.ground - (o.groundAt || 0.1) * H / z : sy + (o.dy || 140) / z; // groundAt: ground line below screen centre (fraction of H)
  return { x: sx, y, z, r: 0 };
}
function beachBall(x, y, r, rot) {
  X.save(); X.translate(x, y); X.rotate(rot);
  ell(0, 0, r, r, '#ffffff', 6);
  X.save(); X.beginPath(); X.arc(0, 0, r - 2, 0, TAU); X.clip();
  for (const [a, c] of [[0, '#ff4a5a'], [2.1, '#3aa0ff'], [4.2, '#ffd23a']]) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, a, a + 1.05); X.closePath(); X.fillStyle = c; X.fill(); }
  ell(-r * 0.35, -r * 0.4, r * 0.28, r * 0.16, 'rgba(255,255,255,.7)', 0, -0.6);
  X.restore(); circ(0, 0, r, null, 6); circ(0, 0, r * 0.14, '#fff', 4); X.restore();
}
function woodCrate(x, y, w, h) {
  X.save(); X.translate(x, y);
  rr(-w / 2, -h / 2, w, h, 10, '#d39a55', 7);
  for (const yy of [-h / 6, h / 6]) line(-w / 2 + 8, yy, w / 2 - 8, yy, '#9a6430', 5);
  line(-w / 2 + 10, -h / 2 + 10, w / 2 - 10, h / 2 - 10, '#9a6430', 9);
  rr(-w / 2, -h / 2, w, h, 10, null, 7);
  X.restore();
}
