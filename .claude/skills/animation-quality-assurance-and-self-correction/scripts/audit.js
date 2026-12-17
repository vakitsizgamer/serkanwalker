// Acting + motion audit for a Pip & Grim episode (adds checks that render/qa.js does not make).
//   node .claude/skills/animation-quality-assurance-and-self-correction/scripts/audit.js cartoon-engine/episodes/<slug> [--fps 60] [--json out.json]
// Checks, per visible character (times are the episode's own clock, the same as render/qa.js):
//   gaze-none        reaction expression (shock, scared, laugh, angry, evil, excited, confused, determined) with no look target
//   gaze-away        face turned one way (|faceX| > 0.15) while the pupils look the other way (|lx| > 0.35)
//   gaze-offframe    looking at a point outside the frame for > 0.5 s (fine only if the thing is off-screen on purpose)
//   gaze-snap        pupils jump more than 0.9 (in eye units) in one frame without a blink or a cut
//   hand-jitter      a hand moves > 35 px relative to the body in one frame (CLAUDE.md limit), outside spins
//   body-jitter      position reverses direction 3+ times within 0.1 s by 2–40 px (vibration, not a deliberate shake)
// It only reads state functions; it changes nothing. Exit code 0 always: read the list and judge each item.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const args = process.argv.slice(2), dir = args[0], opt = k => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : null; };
  const fps = +(opt('--fps') || 60);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + path.resolve(dir, 'index.html')); await p.waitForFunction('window.ready === true', null, { timeout: 120000 });
  const raw = await p.evaluate(fps => {
    const g = n => { try { return eval(n); } catch (e) { return undefined; } };
    const T = Math.min(g('T_STORY_END') || g('T_END') || window.T_TOTAL, window.T_TOTAL), cuts = g('CUTS') || [], camf = g('cam');
    const QA = window.QA || {}, out = [], dt = 1 / fps, ids = Object.keys(CHARS);
    const add = (check, who, t, detail) => out.push({ check, who, t: +t.toFixed(3), detail });
    const cutBetween = (a, c) => cuts.some(x => x > a + 1e-6 && x <= c + 1e-6);
    const REACT = new Set(['shock', 'scared', 'laugh', 'angry', 'evil', 'excited', 'confused', 'determined']);
    const prev = {}, hist = {}, off = {};
    for (let f = 0; f <= Math.round(T * fps); f++) {
      const t = Math.min(f / fps, T - 1e-4), c = camf ? camf(t) : null;
      for (const id of ids) {
        const s = evalChar(id, t); if (s.hidden) { delete prev[id]; continue; }
        const base = CHARS[id].base(t), R = s.R, name = s.ex && s.ex.name, fx = s.faceX || 0, lx = s.lx || 0, ly = s.ly || 0;
        const closed = (s.ex && (s.ex.closed || s.ex.eo < 0.12)) || s.closedEyes || (s.blink || 0) > 0.5;
        if (!closed && REACT.has(name) && !base.look) add('gaze-none', id, t, name);
        if (!closed && base.look && Math.abs(fx) > 0.15 && Math.abs(lx) > 0.35 && Math.sign(fx) !== Math.sign(lx)) add('gaze-away', id, t, `faceX ${fx.toFixed(2)} lx ${lx.toFixed(2)}`);
        if (c && base.look && !closed) {
          const W = window.FRAME_W || 1080, H = window.FRAME_H || 1920, sx = (base.look[0] - c.x) * c.z + W / 2, sy = (base.look[1] - c.y) * c.z + H / 2;
          const o = sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40;
          if (o) { off[id] = off[id] ?? t; if (t - off[id] > 0.5) add('gaze-offframe', id, t, `target ${base.look.map(Math.round)}`); } else delete off[id];
        }
        const q = prev[id];
        if (q && !cutBetween(q.t, t)) {
          if (!closed && !q.closed && Math.hypot(lx - q.lx, ly - q.ly) > 0.9) add('gaze-snap', id, t, `${Math.hypot(lx - q.lx, ly - q.ly).toFixed(2)}`);
          const hands = s.hands || [[-1.12, 0.32], [1.12, 0.32]], qh = q.hands || [[-1.12, 0.32], [1.12, 0.32]];
          const spin = Math.abs((s.rot || 0) - (q.rot || 0)) > 0.25;
          for (let i = 0; i < 2; i++) {
            const a = [(hands[i][0] + s.drag[0] + fx * 0.12) * R, (hands[i][1] + s.drag[1]) * R], bq = [(qh[i][0] + q.drag[0] + q.fx * 0.12) * q.R, (qh[i][1] + q.drag[1]) * q.R];
            const d = Math.hypot(a[0] - bq[0], a[1] - bq[1]); if (d > 35 && !spin) add('hand-jitter', id, t, `hand ${i} ${d.toFixed(0)} px`);
          }
        }
        const h = hist[id] || (hist[id] = []); h.push([t, s.x, s.y]); while (h.length && t - h[0][0] > 0.1) h.shift();
        if (h.length >= 5) { let rev = 0, amp = 0; for (let k = 2; k < h.length; k++) { const d1 = h[k - 1][1] - h[k - 2][1], d2 = h[k][1] - h[k - 1][1]; if (d1 * d2 < 0 && Math.abs(d1) > 0.5) rev++; amp = Math.max(amp, Math.abs(h[k][1] - h[0][1])); }
          if (rev >= 3 && amp > 2 && amp < 40 && !s.air) add('body-jitter', id, t, `${rev} reversals, ${amp.toFixed(0)} px`); }
        prev[id] = { t, lx, ly, closed, hands: s.hands, drag: s.drag, R, fx, rot: s.rot };
      }
    }
    return out.filter(i => !(QA.ignore || []).some(r => (!r.check || r.check === i.check) && (!r.who || r.who === i.who) && i.t >= (r.t0 ?? -1) && i.t <= (r.t1 ?? 1e9)));
  }, fps);
  await b.close();
  const gap = 3 / fps, list = [], open = {};
  for (const r of raw) { const k = r.check + '|' + r.who, o = open[k]; if (o && r.t - o.t1 <= gap) { o.t1 = r.t; o.n++; continue; } const n = Object.assign({ t0: r.t, t1: r.t, n: 1 }, r); open[k] = n; list.push(n); }
  list.sort((a, c) => a.t0 - c.t0);
  const cnt = {}; for (const i of list) cnt[i.check] = (cnt[i.check] || 0) + 1;
  console.log(`audit ${dir}: ${list.length} ranges ${JSON.stringify(cnt)}${errs.length ? ' PAGE ERRORS: ' + errs.join(' | ') : ''}`);
  for (const i of list) console.log(`  ${i.check.padEnd(13)} ${i.who.padEnd(6)} ${i.t0.toFixed(2)}–${i.t1.toFixed(2)}s ${i.detail}`);
  const j = opt('--json'); if (j) fs.writeFileSync(j, JSON.stringify(list, null, 1));
})();
