// Automated QA: samples an episode's pure state functions (no pixels) and reports problems.
//   node render/qa.js <episodeDir> [--json out.json] [--fps 60]
// Optional per-episode config in story.js:
//   window.QA = { surfaces: [{ x0, x1, y, name }], ignore: [{ check, who, t0, t1 }], teleport: 140 }
// Severities: critical (exit code 1) · major · minor. Each issue carries a suggested fix.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const HINT = {
  'page-error': 'Fix the JavaScript error first; frames after it may be blank.',
  teleport: 'Position jumps between two frames inside one shot. Chain the move (track().hopTo/jumpTo) or add a hard cut to CUTS at this time.',
  'camera-cut': 'Hard camera cut in an episode without CUTS (fine without motion blur; declare CUTS if you add renderBlurred).',
  'camera-jump': 'Camera jumps without a CUTS entry: add the time to CUTS (so motion blur does not smear) or ease the camera.',
  floating: 'Character is not airborne and not on the ground or a surface. Set air: true during arcs, land on LANE, or declare the surface in window.QA.surfaces / jumpTo(..., { on }).',
  sunk: 'Character contact point is below the ground line. Clamp y to LANE or mark it as intentional in window.QA.ignore.',
  tiny: 'Strict: the character is under ~230 px tall on screen for over 1 s. Use a medium or close shot, or follow the action.',
  'grip-gap': 'Strict: a hand takes a box from more than 30 px away. Move the hand pose or the character to the box before the take.',
  offscreen: 'Character is outside the frame. Reframe cam(t) or hide the character while it is meant to be away.',
  cropped: 'Character is partly cut by the frame edge. Widen the shot (lower z) or move cam x/y toward the character.',
  overlap: 'Characters overlap. Keep at least one body width apart unless it is a deliberate hit (then add an impact).',
  static: 'Nothing moves for a long time (dead air). Add an idle action, an expression change or a camera move.',
  'sfx-no-impact': 'Impact sound plays with no visible impact nearby. Move the cue to the impact time or add an impact/shake.',
  'silent-impact': 'Strong impact without a sound. Add a cue at this time.',
  'prop-floating': 'Prop rests in mid-air. Put it on the ground (defineProp y = ground) or declare the surface in window.QA.surfaces.',
  'grab-reach': 'Character grabs a prop that is not near its hand: stop the character closer (hand reach is about 1.4 R in front) or pass grab({ reach }).',
  'prop-teleport': 'Prop jumps between frames. Use grab/throw/place so it travels, or hide it during the jump.',
  frozen: 'A visible character holds the same spot and expression for over 2.5 s. Give it a reaction (look, expression, small hop) or enable RIG.acting for idle life.',
  repetitive: 'Four or more identical moves in a row look mechanical. Vary distance, timing or the verb (run / slide / jumpTo).',
  'gaze-none': 'A reaction (shock, laugh, anger…) with no look target: .look(trackId | [x, y] | "prop:id") 0.15 s before the expression.',
  'gaze-away': 'Face turned one way, eyes the other: set({ faceLook: true }) so the face turns with the gaze, or .face(dir) toward the target.',
  'gaze-offframe': 'Looking at a point outside the frame for > 0.5 s: re-aim at the real cause or show it in the shot.',
  'gaze-snap': 'Pupils jump in one frame: change the target before a blink or a cut, or ease it.',
  'hand-jitter': 'A hand moves > 35 px relative to the body in one frame: RIG.acting = true, longer hand ramp, or fewer hand keys.',
  'body-jitter': 'The body vibrates back and forth: two overlapping moves or a noisy path; remove the extra motion.',
  'weak-hook': 'Nothing much happens in the first 1.5 s. Open on motion, a hit or a strong expression.',
  'weak-ending': 'The last 2.5 s have no impact or sound. End on a gag (hit, pop, laugh) rather than a fade.',
};
const SEV = { 'gaze-none': 'major', 'hand-jitter': 'major', 'gaze-away': 'minor', 'gaze-offframe': 'minor', 'gaze-snap': 'minor', 'body-jitter': 'minor', 'page-error': 'critical', teleport: 'critical', 'camera-jump': 'major', floating: 'major', sunk: 'major', 'prop-floating': 'major', 'prop-teleport': 'major', 'grab-reach': 'major',
  offscreen: 'minor', cropped: 'minor', frozen: 'minor', repetitive: 'minor', 'weak-hook': 'major', 'weak-ending': 'major', overlap: 'minor', static: 'minor', 'sfx-no-impact': 'minor', 'silent-impact': 'minor' };

(async () => {
  const args = process.argv.slice(2), epDir = args[0];
  const opt = k => { const i = args.indexOf(k); return i > 0 ? args[i + 1] : null; };
  const fps = +(opt('--fps') || 60);
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const errors = []; page.on('pageerror', e => errors.push(String(e))); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + path.resolve(epDir, 'index.html'));
  try { await page.waitForFunction('window.ready === true', null, { timeout: 60000 }); } catch (e) { errors.push('page never became ready: ' + e.message); }
  let raw = [];
  if (!errors.length) raw = await page.evaluate(fps => {
    const g = n => { try { return eval(n); } catch (e) { return undefined; } };
    const QA = window.QA || {}, lane = g('LANE'), T = g('T_TOTAL') || window.T_TOTAL, cuts = g('CUTS') || [], noCuts = g('CUTS') === undefined, camf = g('cam'), cues = g('CUES') || [];
    const props = g('PROPS') || {}, propEv = g('PROP_EVENTS') || [], shakes = g('SHAKES') || [];
    const ids = Object.keys(CHARS), dt = 1 / fps, tolY = 6, out = [];
    const surf = QA.surfaces || [];
    const onSurface = (x, y) => (lane != null && Math.abs(y - lane) <= tolY) || surf.some(s => x >= s.x0 && x <= s.x1 && Math.abs(y - s.y) <= tolY);
    const cutBetween = (a, b) => cuts.some(c => c > a + 1e-6 && c <= b + 1e-6);
    const add = (check, who, t, detail) => out.push({ check, who, t: +t.toFixed(3), detail });
    let prev = null, still = null; const froz = {}, hookMove = {};
    for (let f = 0; f <= Math.round(T * fps); f++) {
      const t = Math.min(f / fps, T - 1e-4), cur = {};
      for (const id of ids) { const s = evalChar(id, t); cur[id] = s; }
      const c = camf ? camf(t) : null;
      const pst = {}; for (const pid in props) pst[pid] = propState(pid, t);
      for (const id of ids) {
        const s = cur[id]; if (s.hidden) continue; const R = s.R;
        if (prev && prev.chars[id] && !prev.chars[id].hidden && !cutBetween(prev.t, t)) {
          const d = Math.hypot(s.x - prev.chars[id].x, s.y - prev.chars[id].y);
          if (d > (QA.teleport || 140)) add('teleport', id, t, `${d.toFixed(0)} px in one frame`);
        }
        if (!s.air && !s.on && lane != null && Math.abs(s.vy || 0) < 150 && !onSurface(s.x, s.y)) add(s.y < lane ? 'floating' : 'sunk', id, t, `y=${s.y.toFixed(0)} lane=${lane}`);
        if (c) {
          const sx = (s.x - c.x) * c.z + W / 2, sy = (s.y - R - c.y) * c.z + H / 2, r = R * c.z * 1.2;
          if (sx + r < 0 || sx - r > W || sy + r < 0 || sy - r > H) add('offscreen', id, t, '');
          else if (sx - r < 0 || sx + r > W || sy - r * 1.3 < 0 || sy + r > H) add('cropped', id, t, '');
          else if (QA.strict && R * c.z * 2 < (QA.minSize || 230)) add('tiny', id, t, `${(R * c.z * 2).toFixed(0)} px tall on screen`);
        }
      }
      for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
        const a = cur[ids[i]], b = cur[ids[j]]; if (a.hidden || b.hidden) continue;
        if (Math.hypot(a.x - b.x, (a.y - a.R) - (b.y - b.R)) < 0.8 * (a.R + b.R)) add('overlap', ids[i] + '+' + ids[j], t, '');
      }
      for (const pid in pst) {
        const p = pst[pid], P = props[pid]; if (p.hidden) continue;
        if (prev && prev.props[pid] && !prev.props[pid].hidden && !cutBetween(prev.t, t)) { const d = Math.hypot(p.x - prev.props[pid].x, p.y - prev.props[pid].y); if (d > 220) add('prop-teleport', pid, t, `${d.toFixed(0)} px in one frame`); }
        if (p.mode === 'world') { const bot = p.y + P.h / 2; if (!onSurface(p.x, bot) && Math.abs(bot - P.ground) > tolY) add('prop-floating', pid, t, `bottom=${bot.toFixed(0)}`); }
      }
      if (prev && c && prev.cam && !cutBetween(prev.t, t)) { const d = Math.hypot((c.x - prev.cam.x) * c.z, (c.y - prev.cam.y) * c.z) + Math.abs(c.z - prev.cam.z) * 1000; if (d > 120) add(noCuts ? 'camera-cut' : 'camera-jump', 'cam', t, `${d.toFixed(0)} px`); }
      // dead air: nothing (characters, expressions, props, camera) changes
      const sig = ids.map(id => { const s = cur[id]; return s.hidden ? 'h' : `${s.x.toFixed(0)},${s.y.toFixed(0)},${s.ex.name},${(s.rot || 0).toFixed(2)}`; }).join('|') + '|' + Object.values(pst).map(p => `${p.x.toFixed(0)},${p.y.toFixed(0)}`).join('|') + (c ? `|${c.x.toFixed(0)},${c.y.toFixed(0)},${c.z.toFixed(3)}` : '');
      if (still && still.sig === sig) { if (t - still.t0 > 1.5) add('static', 'scene', t, ''); } else still = { sig, t0: t };
      for (const id of ids) { const s = cur[id]; if (s.hidden) { delete froz[id]; continue; } const k = `${s.x.toFixed(0)},${s.y.toFixed(0)},${s.ex.name}`;
        if (froz[id] && froz[id].k === k) { if (t - froz[id].t0 > 2.5) add('frozen', id, t, ''); } else froz[id] = { k, t0: t };
        if (t <= 1.5) { const h = hookMove[id] || (hookMove[id] = { x0: s.x, y0: s.y, d: 0, ex: new Set() }); h.d = Math.max(h.d, Math.hypot(s.x - h.x0, s.y - h.y0)); h.ex.add(s.ex.name); } }
      prev = { t, chars: cur, props: pst, cam: c };
    }
    // grabs must happen within reach of the hand
    for (const e of propEv) if (e.type === 'grab') { const p0 = propState(e.prop, e.t - 1e-3), h = handWorld(e.by, e.t, TRACKS[e.by].ev('grab') ? TRACKS[e.by].events.find(q => q.type === 'grab' && q.prop === e.prop && Math.abs(q.t - e.t) < 1e-6).hand : 0), d = Math.hypot(p0.x - h[0], p0.y - h[1]); if (d > 85) add('grab-reach', e.prop, e.t, `${e.by} grabs from ${d.toFixed(0)} px away`); }
    // sound ↔ impact sync
    const IMP = /thud|stomp|land|bonk|crash|splat|boom|block|knock|bass_hit|clap|crunch|squish/;
    const impacts = []; for (const id of ids) for (const [ti, a] of CHARS[id].impacts) impacts.push([ti, Math.abs(a)]);
    for (const e of propEv) if (e.type === 'land') impacts.push([e.t, 0.3]);
    for (const [ts, amp] of shakes) impacts.push([ts, amp / 40]);
    for (const q of cues) if (IMP.test(q.n) && q.g > 0.2 && !impacts.some(([ti]) => Math.abs(ti - q.t) <= 0.12)) add('sfx-no-impact', q.n, q.t, `cue ${q.n} at ${q.t}s`);
    for (const id of ids) for (const [ti, a] of CHARS[id].impacts) if (a >= 0.25 && ti <= T && !cues.some(q => Math.abs(q.t - ti) <= 0.12)) add('silent-impact', id, ti, `impact ${a}`);
    // story shape: hook and ending
    const busy = (a, b) => cues.filter(q => q.t >= a && q.t <= b).length + ids.reduce((n, id) => n + CHARS[id].impacts.filter(([ti, x]) => ti >= a && ti <= b && Math.abs(x) >= 0.15).length, 0);
    const moved = Object.values(hookMove).some(h => h.d > 120 || h.ex.size > 1);
    if (busy(0, 1.5) < 2 && !moved) add('weak-hook', 'story', 0, 'no hit, sound or big move before 1.5 s');
    if (busy(T - 2.5, T) < 1) add('weak-ending', 'story', T - 2.5, 'no hit or sound in the last 2.5 s');
    // repetitive move segments (identical duration and distance, 4+ in a row)
    const TR = g('TRACKS') || {};
    for (const id in TR) { const sg = TR[id].segs || []; let run = 1;
      for (let i = 1; i < sg.length; i++) { const a = sg[i - 1], b = sg[i], la = a.f(a.t1).x - a.f(a.t0).x, lb = b.f(b.t1).x - b.f(b.t0).x;
        const same = Math.abs((a.t1 - a.t0) - (b.t1 - b.t0)) < 0.02 && Math.abs(la - lb) < 10 && Math.abs(lb) > 30;
        run = same ? run + 1 : 1; if (run === 4) add('repetitive', id, b.t0, '4 identical moves in a row'); } }
    for (const ci of (window.CONTACT_ISSUES || [])) add(ci.check, ci.who, ci.t, ci.detail);
    // ignore rules
    return out.filter(i => !(QA.ignore || []).some(r => (!r.check || r.check === i.check) && (!r.who || r.who === i.who) && i.t >= (r.t0 ?? -1) && i.t <= (r.t1 ?? 1e9)));
  }, fps);
  const strict = args.includes('--strict') || (!errors.length && await page.evaluate(() => !!(window.QA && window.QA.strict)));
  await browser.close();
  // merge consecutive samples into ranges
  const issues = errors.map(e => ({ check: 'page-error', who: 'page', t0: 0, t1: 0, detail: e.split('\n')[0], n: 1 }));
  const gap = 2.5 / fps, open = {};
  for (const r of raw.sort((a, b) => a.t - b.t)) {
    const k = r.check + '|' + r.who, o = open[k];
    if (o && r.t - o.t1 <= gap) { o.t1 = r.t; o.n++; if (r.detail && o.detail.length < 60 && r.check === 'teleport') o.detail += '; ' + r.detail; continue; }
    const n = { check: r.check, who: r.who, t0: r.t, t1: r.t, detail: r.detail || '', n: 1 }; open[k] = n; issues.push(n);
  }
  // engine upgrade E: acting + motion audit (render/audit.js) merged in; skip with --no-acting
  if (!args.includes('--no-acting') && !errors.length) {
    try { const tmp = path.join(require('os').tmpdir(), `qa_audit_${process.pid}.json`);
      require('child_process').execFileSync('node', [path.join(__dirname, 'audit.js'), epDir, '--fps', String(fps), '--json', tmp], { stdio: 'ignore' });
      for (const a of JSON.parse(fs.readFileSync(tmp, 'utf8'))) issues.push({ check: a.check, who: a.who, t0: a.t0, t1: a.t1, detail: a.detail || '', n: a.n });
      fs.unlinkSync(tmp);
    } catch (e) { issues.push({ check: 'page-error', who: 'audit', t0: 0, t1: 0, detail: 'audit.js failed: ' + String(e.message).split('\n')[0], n: 1 }); }
  }
  for (const i of issues) { i.severity = SEV[i.check] || 'minor'; i.fix = HINT[i.check]; }
  // strict mode (--strict or window.QA.strict, episode 26+): framing and contact defects block the render
  if (strict) for (const i of issues) { const d = i.t1 - i.t0;
    if ((i.check === 'cropped' && d >= 0.4) || (i.check === 'tiny' && d >= 1) || i.check === 'grip-gap') i.severity = 'major'; }
  // static ranges start 1.5 s earlier than detected
  for (const i of issues) if (i.check === 'static') i.t0 = +(i.t0 - 1.5).toFixed(2); else if (i.check === 'frozen') i.t0 = +(i.t0 - 2.5).toFixed(2);
  const order = { critical: 0, major: 1, minor: 2 };
  issues.sort((a, b) => order[a.severity] - order[b.severity] || a.t0 - b.t0);
  const count = s => issues.filter(i => i.severity === s).length;
  console.log(`QA ${epDir}: ${count('critical')} critical, ${count('major')} major, ${count('minor')} minor`);
  for (const i of issues) console.log(`  [${i.severity}] ${i.check.padEnd(14)} ${String(i.who).padEnd(10)} ${i.t0.toFixed(2)}–${i.t1.toFixed(2)}s ${i.detail}`);
  const fixes = [...new Set(issues.map(i => i.check))];
  if (fixes.length) { console.log('Suggested fixes:'); for (const c of fixes) console.log(`  ${c}: ${HINT[c]}`); }
  const j = opt('--json'); if (j) fs.writeFileSync(j, JSON.stringify(issues, null, 1));
  process.exitCode = count('critical') ? 1 : 0;
})();
