// Göz/ifade kalite taraması: node render/eyeqa.js episodes/<ep> [adım=0.05]
// Her karede iki top karakter için: konuşurken ağız oynuyor mu, göz bebeği kapak altında mı,
// hedef uzaktayken göz bebeği yeterince dönüyor mu (boş bakış), ani göz sıçraması var mı.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const ep = process.argv[2], step = +(process.argv[3] || 0.05);
  const b = await chromium.launch(); const p = await b.newPage(); await p.setViewportSize({ width: 1080, height: 1920 });
  await p.goto('file://' + path.resolve(ep, 'index.html')); await p.waitForFunction(() => window.ready);
  const res = await p.evaluate(step => { const out = [], prev = {}; const cuts = window.CUTS_QA || [];
    for (let t = 0; t < T_TOTAL; t += step) { window.__eye = {}; drawFrame ? drawFrame(t) : renderFrame(Math.round(t * FPS));
      for (const id of ['pofi', 'pitir']) { const e = window.__eye[id]; if (!e) { prev[id] = { blink: 1 }; continue; } const s = evalChar(id, t), bad = [];
        if (!e.talkOK) bad.push('konuşurken ağız oynamıyor (' + e.nm + ')');
        if (e.lidHide) bad.push('göz bebeği kapak altında (' + e.nm + ')');
        if (s.blink < 0.5 && e.want > 0.6 && e.travel < 0.3) bad.push('boş bakış: hedef uzak ama göz bebeği dönmüyor');
        const q = prev[id]; if (q && Math.hypot(e.px - q.px, e.py - q.py) > 0.45 * (step / 0.05) && s.blink < 0.5 && q.blink < 0.5) bad.push('ani göz sıçraması');
        prev[id] = { px: e.px, py: e.py, blink: s.blink };
        if (bad.length) out.push([+t.toFixed(2), id, bad.join('; ')]); } }
    return out; }, step);
  // aralıklara grupla
  const g = []; for (const r of res) { const l = g[g.length - 1]; if (l && l.id === r[1] && l.m === r[2] && r[0] - l.t1 <= step * 1.6) l.t1 = r[0]; else g.push({ id: r[1], m: r[2], t0: r[0], t1: r[0] }); }
  if (!g.length) console.log('GÖZ QA: sorun bulunmadı'); else for (const x of g) console.log(`${x.t0.toFixed(2)}–${x.t1.toFixed(2)} sn  ${x.id}: ${x.m}`);
  await b.close();
})();
