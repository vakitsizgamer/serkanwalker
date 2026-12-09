// node render/thumb.js episodes/<slug> out.png  -> renders episodes/<slug>/thumb.html (1920x1080)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const [dir, out] = process.argv.slice(2); const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto('file://' + path.resolve(dir, 'thumb.html')); await p.waitForFunction('window.thumbReady === true', null, { timeout: 120000 });
  const d = await p.evaluate(() => document.getElementById('c').toDataURL('image/png'));
  fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); console.log(out, errs.length ? 'ERRORS ' + errs.join(' | ') : 'ok'); await b.close();
})();
