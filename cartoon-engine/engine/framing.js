'use strict';
// ---------------------------------------------------------------------------
// framing.js — shot list → camera. Each shot names what it frames and how big;
// the zoom is worked out from the subjects so characters fill the vertical frame
// (older episodes often left them small, with a lot of empty floor).
//
//   const SHOT = shots([
//     { t: 0,   on: ['pip'], size: 'close' },
//     { t: 2.4, on: ['pip', 'grim'], props: ['ball'], size: 'medium', push: 0.06 },
//     { t: 9,   pts: t => [[vac(t).x, LANE - 40]], on: ['grim'], size: 'wide', follow: 0.4 },
//     { t: 20,  x: 900, y: 1300, z: 1.2 },               // manual shot
//   ], { end: T_END });
//   cam = SHOT.cam; CUTS = SHOT.cuts;
//
// size: 'close' (a character ≈ 30 % of frame height), 'medium' (≈ 21 %), 'wide' (≈ 14 %) or a number.
// at: [fx, fy] screen position of the subjects' centre (default [0.5, 0.56]).
// follow: seconds of lag to track moving subjects (false = frame them as they are at the shot start).
// push: slow zoom-in over the shot (0.08 = 8 %). dx / dy: world offsets. zmin / zmax clamp.
// ease: seconds to glide from the previous framing instead of cutting (no CUTS entry, the camera travels).
// lead: seconds of look-ahead (frames where moving subjects are going). curve: ease name for the glide (default 'io').
// Every other shot start is a hard cut; following only samples times inside the current shot, so cuts stay crisp.
// ---------------------------------------------------------------------------
const SHOT_SIZE = { close: 0.3, medium: 0.21, wide: 0.14, extreme: 0.42 };

function shots(list, o = {}) {
  list = list.map(s => Object.assign({}, s, { t: Math.round(s.t * 1000) / 1000 })).sort((a, b) => a.t - b.t);   // ms-rounded so cuts land on frames
  const end = o.end || 60;
  function box(sh, t) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, ch = 0;
    const add = (x, yTop, yBot, hw) => { x0 = Math.min(x0, x - hw); x1 = Math.max(x1, x + hw); y0 = Math.min(y0, yTop); y1 = Math.max(y1, yBot); };
    for (const id of sh.on || []) {
      const tr = TRACKS[id], p = tr.posAt(t), R = tr.R; ch = Math.max(ch, R * 2.4);
      add(p.x, p.y - R * 2.25, p.y + R * 0.1, R * 1.4);
    }
    for (const pid of sh.props || []) { const s = propState(pid, t); if (s.hidden) continue; const P = PROPS[pid]; add(s.x, s.y - P.h / 2, s.y + P.h / 2, P.w / 2); }
    if (sh.pts) for (const [x, y, r = 80] of sh.pts(t)) add(x, y - r, y + r * 0.4, r);
    if (x0 > x1) return null;
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, ch: ch || (y1 - y0) };
  }
  function frame(i, t) {
    const sh = list[i], t0 = sh.t, t1 = i + 1 < list.length ? list[i + 1].t : end;
    const k = E.sm(seg(t, t0, t1));
    if (sh.x != null && !sh.on && !sh.pts) return { x: sh.x, y: sh.y, z: sh.z * (1 + (sh.push || 0) * k), r: sh.r || 0 };
    // average the subject box over the lag window, never before the shot start
    const lag = sh.follow === false || sh.follow == null ? 0 : sh.follow === true ? 0.35 : sh.follow;
    const tt = sh.follow === false || sh.follow == null ? t0 : t, n = lag > 0 ? 8 : 1;
    let cx = 0, cy = 0, w = 0, h = 0, ch = 0, m = 0;
    for (let j = 0; j < n; j++) { const b = box(sh, Math.max(t0, tt - lag * j / n)); if (!b) continue; cx += b.cx; cy += b.cy; w += b.w; h += b.h; ch += b.ch; m++; }
    if (!m) return { x: W / 2, y: H / 2, z: 1, r: 0 };
    cx /= m; cy /= m; w /= m; h /= m; ch /= m;
    if (sh.lead) { const b2 = box(sh, Math.max(t0, tt) + sh.lead); if (b2) cx += (b2.cx - box(sh, Math.max(t0, tt)).cx) * 0.6; }   // look-ahead
    const frac = typeof sh.size === 'number' ? sh.size : SHOT_SIZE[sh.size || 'medium'];
    let z = Math.min(H * frac / ch, W * 0.86 / Math.max(1, w), H * 0.8 / Math.max(1, h));
    z = clamp(z, sh.zmin || o.zmin || 0.55, sh.zmax || o.zmax || 2.6) * (sh.z || 1) * (1 + (sh.push || 0) * k);
    const [fx, fy] = sh.at || o.at || [0.5, 0.56];
    const x = cx - (fx - 0.5) * W / z + (sh.dx || 0), y = cy - (fy - 0.5) * H / z + (sh.dy || 0);
    return { x, y, z, r: sh.r || 0 };
  }
  function blended(i, t) {
    const sh = list[i];
    if (!sh.ease || i === 0) return frame(i, t);
    const k = (E[sh.curve] || E.io)(seg(t, sh.t, sh.t + sh.ease)); if (k >= 1) return frame(i, t);
    const a = blended(i - 1, t), b = frame(i, t);
    return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), z: a.z * Math.pow(b.z / a.z, k), r: lerp(a.r || 0, b.r || 0, k) };
  }
  function idx(t) { let i = 0; for (let j = 0; j < list.length; j++) if (t >= list[j].t) i = j; return i; }
  return { list, cuts: list.slice(1).filter(s => !s.ease).map(s => s.t), cam: t => blended(idx(t), t), index: idx };
}

// smoothCam (engine upgrade D): rate-limited camera. Wraps a cam(t) so no glide moves more than maxPx screen px per frame (hard cuts in
// `cuts` still snap). Precomputed once at 1/120 s, so it stays a pure function of t.
//   const cam = smoothCam(SHOT.cam, CUTS, { end: T_END, maxPx: 90 });
function smoothCam(camf, cuts, o = {}) {
  const dt = 1 / 120, end = o.end || 60, lim = (o.maxPx || 90) / 2, n = Math.ceil(end / dt) + 2, A = new Float64Array(n * 3), cs = cuts.slice().sort((a, b) => a - b);
  let p = null, ci = 0;
  for (let i = 0; i < n; i++) { const t = i * dt, c = camf(t);
    let cut = false; while (ci < cs.length && cs[ci] <= t) { if (cs[ci] > t - dt) cut = true; ci++; }
    if (!p || cut) p = { x: c.x, y: c.y, z: c.z };
    else { const d = Math.hypot((c.x - p.x) * c.z, (c.y - p.y) * c.z) + Math.abs(c.z - p.z) * 1000;
      if (d <= lim) p = { x: c.x, y: c.y, z: c.z }; else { const k = lim / d; p = { x: lerp(p.x, c.x, k), y: lerp(p.y, c.y, k), z: lerp(p.z, c.z, k) }; } }
    A[i * 3] = p.x; A[i * 3 + 1] = p.y; A[i * 3 + 2] = p.z; }
  return t => { const f = clamp(t / dt, 0, n - 1.001), i = Math.floor(f), j = i + 1, c = cs.find(x => x > i * dt && x <= j * dt);
    const k = c != null ? (t >= c ? 1 : 0) : f - i;
    return Object.assign({}, camf(t), { x: lerp(A[i * 3], A[j * 3], k), y: lerp(A[i * 3 + 1], A[j * 3 + 1], k), z: lerp(A[i * 3 + 2], A[j * 3 + 2], k) }); };
}
