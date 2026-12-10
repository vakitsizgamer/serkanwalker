// node branding/render.js  -> branding/out/{avatar,banner}.png (+ *_guides.png for checking crops)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  for (const q of (process.argv[2] ? process.argv.slice(2) : ['avatar', 'banner', 'chase', 'avatar&guides', 'banner&guides', 'chase&guides'])) {
    const p = await b.newPage({ viewport: { width: 2560, height: 1440 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.goto('file://' + path.join(__dirname, 'index.html') + '?' + q); await p.waitForFunction('window.ready === true', null, { timeout: 30000 });
    const d = await p.evaluate(() => document.getElementById('c').toDataURL('image/png'));
    const f = path.join(out, q.replace('&', '_') + '.png'); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
    console.log(f, errs.length ? 'ERRORS ' + errs.join(' | ') : 'ok'); await p.close();
  }
  await b.close();
})();
