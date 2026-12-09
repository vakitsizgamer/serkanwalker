// Headless renderer: drives the canvas episode in Chromium and pipes frames into FFmpeg.
//   node render/render.js <episodeDir> stills <out_dir> t1 t2 ...
//   node render/render.js <episodeDir> video <startFrame> <endFrame> <out.mp4>
//   node render/render.js <episodeDir> cues <out.json>
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
(async () => {
  const [epDir, mode, ...rest] = process.argv.slice(2);
  const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--disable-web-security', '--allow-file-access-from-files'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  const errors = []; page.on('pageerror', e => errors.push(String(e))); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + path.resolve(epDir, 'index.html'));
  await page.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const fps = await page.evaluate(() => FPS);
  await page.setViewportSize(await page.evaluate(() => ({ width: W, height: H })));
  const grab = f => page.evaluate(f => { renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, f);
  const dec = d => Buffer.from(d.slice(d.indexOf(',') + 1), 'base64');
  if (mode === 'cues') {
    const data = await page.evaluate(() => ({ fps: FPS, duration: T_TOTAL, cues: CUES, music: MUSIC }));
    fs.writeFileSync(rest[0], JSON.stringify(data, null, 1));
  } else if (mode === 'stills') {
    const out = rest[0]; fs.mkdirSync(out, { recursive: true });
    for (const ts of rest.slice(1)) { const f = Math.round(parseFloat(ts) * fps); fs.writeFileSync(path.join(out, `t${ts.padStart(5, '0')}.jpg`), dec(await grab(f))); }
  } else if (mode === 'video') {
    const a = +rest[0], b = +rest[1], out = rest[2];
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const t0 = Date.now();
    for (let f = a; f < b; f++) {
      const buf = dec(await grab(f));
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if ((f - a) % 60 === 0) console.log(`[${out}] frame ${f}/${b} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  if (errors.length) { console.error('PAGE ERRORS:\n' + errors.slice(0, 10).join('\n')); process.exitCode = 2; }
  await browser.close();
})();
