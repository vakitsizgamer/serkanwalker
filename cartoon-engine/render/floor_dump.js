// floor_dump.js — for render/floor_check.py: per frame, where floor rows are on screen and how they map to the next frame.
// Uses the episode's own camera, warpTime, shake and zoom punch (applyCam → canvas transform), and the set's floor model
// (window.FLOOR_MODEL.world(c, L, f)). --flat uses a flat world-locked floor model (rows at world y) for sets without one.
//   node render/floor_dump.js episodes/<slug> out.json [--flat]
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
(async () => {
  const [epDir, out] = process.argv.slice(2), flat = process.argv.includes('--flat');
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }), pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + path.resolve(epDir, 'index.html')); await pg.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const res = await pg.evaluate(flat => {
    const T = window.T_TOTAL, n = Math.round(T * 60), cuts = (typeof CUTS !== 'undefined' ? CUTS : []), M = window.FLOOR_MODEL;
    const world = flat ? (c, L, f) => [L, f] : M.world;
    const fs = flat ? [1500, 1560, 1640, 1720, 1800, 1900, 2000, 2150, 2300] : M.rows;
    // sample tile-row centres only, and skip rows under 6 screen px tall (near the horizon the video codec blurs them)
    const rowH = (S, f) => { if (flat) return 99; const k = M.rows.indexOf(f); return Math.abs(S.P(S.c.x, M.edges[k + 1])[1] - S.P(S.c.x, M.edges[k])[1]); };
    const screen = t => { const tt = typeof warpTime === 'function' ? warpTime(t) : t, c = cam(tt); applyCam(c, tt); const m = X.getTransform(); X.setTransform(1, 0, 0, 1, 0, 0);
      return { c, W: (wx, wy) => [m.a * wx + m.c * wy + m.e, m.b * wx + m.d * wy + m.f], P: (L, f) => { const [wx, wy] = world(c, L, f); return [m.a * wx + m.c * wy + m.e, m.b * wx + m.d * wy + m.f]; } }; };
    const frames = [];
    // lag 1: consecutive frames (sudden jumps, flicker, bands); lag 30: frames 0.5 s apart (slow drift that stays
    // under the per-frame tolerance but adds up, e.g. 40 px/s)
    for (const lag of [1, 30]) for (let k = 0; k < n - lag; k++) {
      const t0 = k / 60, t1 = (k + lag) / 60, A = screen(t0), B = screen(t1), rows = [];
      const cut = cuts.some(q => q > t0 + 1e-6 && q <= t1 + 1e-6);
      for (const f of fs) { const L1 = A.c.x - 250, L2 = A.c.x + 250, p1 = A.P(L1, f), p2 = A.P(L2, f), q1 = B.P(L1, f), q2 = B.P(L2, f);
        const sy = (p1[1] + p2[1]) / 2; if (sy < 0 || sy > 1919 || rowH(A, f) < 6) continue;
        const a = (q2[0] - q1[0]) / (p2[0] - p1[0]), bb = q1[0] - a * p1[0]; rows.push([+sy.toFixed(2), +((q1[1] + q2[1]) / 2).toFixed(2), +a.toFixed(6), +bb.toFixed(3)]); }
      // moving things over the floor (characters + their shadow and landing dust, plus FLOOR_MASK rects from the scene):
      // their pixels are skipped, the rest of the floor is still compared
      const masks = (t, S) => { const out = [], rects = [];
        for (const id of Object.keys(CHARS)) for (let dt = 0; dt <= 0.7; dt += 0.05) { const s = evalChar(id, Math.max(0, t - dt)); if (s.hidden) continue; const R = s.R; rects.push([s.x - 2.4 * R, s.y - 2.6 * R, s.x + 2.4 * R, (typeof LANE !== 'undefined' ? LANE : s.y) + 70]); }
        if (typeof window.FLOOR_MASK === 'function') for (const r of window.FLOOR_MASK(t)) rects.push(r);
        for (const [x0, y0, x1, y1] of rects) { const a = S.W(x0, y0), b = S.W(x1, y1); out.push([Math.min(a[0], b[0]) | 0, Math.min(a[1], b[1]) | 0, Math.max(a[0], b[0]) + 1 | 0, Math.max(a[1], b[1]) + 1 | 0]); }
        return out; };
      frames.push({ k, lag, cut, rows, m0: masks(t0, A), m1: masks(t1, B) });
    }
    return { fps: 60, frames };
  }, flat);
  fs.writeFileSync(out, JSON.stringify(res)); await b.close(); console.log('floor dump:', res.frames.length, 'frame pairs');
})();
