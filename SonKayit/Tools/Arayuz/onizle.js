// Approximate preview of the UI Toolkit screens in Chromium. Layout rules are close to Unity's (both are flexbox) but not identical.
// Usage: node onizle.js <output folder> [background image]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ui = path.join(__dirname, '../../Assets/_SonKayit/Resources/Arayuz'), data = path.join(ui, '../Veri');
const out = path.resolve(process.argv[2] || '.'), back = process.argv[3];
const json = f => JSON.parse(fs.readFileSync(path.join(data, f + '.json'), 'utf8'));
const fonts = fs.readdirSync(path.join(ui, 'Yazi')).filter(f => f.endsWith('.ttf'));
const align = { left: 'flex-start', center: 'center', right: 'flex-end' };
const css = fonts.map(f => `@font-face{font-family:"${f.slice(0, -4)}";src:url(data:font/ttf;base64,${fs.readFileSync(path.join(ui, 'Yazi', f)).toString('base64')})}`).join('')
  + `*{box-sizing:border-box;border:0 solid;margin:0}body{margin:0;background:#1a1d22 ${back ? `url(data:image/jpeg;base64,${fs.readFileSync(back).toString('base64')}) center/cover` : ''}}div{display:flex;flex-direction:column;position:relative;min-width:0;min-height:0}.t{display:block;white-space:nowrap;padding:1px 2px}.b{display:flex;justify-content:center;white-space:nowrap}`
  + fs.readFileSync(path.join(ui, 'SonKayit.uss'), 'utf8')
    .replace(/-unity-font-definition: resource\("Arayuz\/Yazi\/([^"]+)"\)/g, 'font-family:"$1"')
    .replace(/-unity-text-align: \w+-(\w+)/g, (_, a) => `text-align:${a};align-items:${align[a]}`)
    .replace(/-unity-font-style/g, 'font-style').replace(/:disabled/g, '.kapali').replace(/:focus/g, '.odak');
const html = f => fs.readFileSync(path.join(ui, f + '.uxml'), 'utf8').replace(/<\/?ui:(UXML|Style)[^>]*>/g, '')
  .replace(/<ui:(\w+)([^>]*?)(\/?)>/g, (_, tag, a, end) => {
    const g = k => (a.match(new RegExp(`\\b${k}="([^"]*)"`)) || [])[1] || '';
    const c = { Label: 't', Button: 'b' }[tag] || '';
    return `<div id="${g('name')}" class="${c} ${g('class')}">${tag === 'TextField' ? '<div class="unity-text-field__input t">Kendi sözlerinle yaz</div>' : g('text')}${end ? '</div>' : ''}`;
  }).replace(/<\/ui:\w+>/g, '</div>');
const items = json('esyalar'), item = id => (items.esyalar || items.items || items).find(i => i.id === id);
const L = (t, c = '') => `<div class="t ${c}">${t}</div>`, B = (t, c = '') => `<div class="b dugme ${c}">${t}</div>`;
const row = (n, v, d = '') => `<div class="ayar"><div class="ayar__ad">${L(n, 'sar')}${d ? L(d, 'ayar__aciklama') : ''}</div><div class="ayar__deger t">${v}</div></div>`;
const all = i => i.esyalar || i.items || i, byKind = k => all(items).find(i => i.kind === k);
// Each step: [element id, inner HTML or null, classes to add, classes to remove]
const hud = [['gorev', null, '', 'solmus'], ['gorevMetin', 'Koridoru geç, ışığı yanan odaya bak'], ['yer', 'Koridor', '', 'solmus']];
const prompt = [['istem', null, '', 'gizli'], ['istemTus', 'E'], ['istemMetin', 'Hasan ile konuş']];
const talk = [['altyazi', null, '', 'gizli'], ['altyaziKutu', null, 'hud-altyazi__kutu--zemin'], ['altyaziAd', 'Hasan'], ['altyaziMetin', 'Sen kimin kızısın? Yok, söyleme. Bulurum ben.'],
  ['yanitlar', ['Adımı bilmiyorum.', 'Burada kaç kişi kaldı?', 'Zeynep kim?'].map((t, i) => `<div class="b konusma__yanit ${i ? '' : 'odak'}">${t}</div>`).join('')]];
const paper = (i, c) => [['kagit', null, c], ['baslik', i.name], ['metin', (i.body || i.description).replace(/\n/g, '<br>')], ['dinle', null, i.kind === 'kaset' ? '' : 'gizli'], ['dusunce', i.kind === 'kaset' ? '' : 'Bunu ben yazmadım.']];
const missions = json('gorevler'), first = (missions.gorevler || missions.missions || missions)[0];
const screens = {
  menu: [['AnaMenu'], [['devam', null, 'odak'], ['surum', 'Sürüm 0.1.0']]],
  hud: [['Hud'], [...hud, ...prompt]],
  konusma: [['Hud', 'Konusma'], [...hud, ...talk]],
  konusma_buyuk: [['Hud', 'Konusma'], [...hud, ...talk], 'yazi-buyuk'],
  levha: [['Okuyucu'], paper(byKind('not'), byKind('not').printed ? 'kagit--basili' : '')],
  not: [['Okuyucu'], paper(all(items).find(i => i.kind === 'not' && !i.printed && i !== byKind('not')), '')],
  kaset: [['Okuyucu'], paper(byKind('kaset'), 'kagit--kaset')],
  tuslar: [['TusTakimi'], [['ekran', '23––'], ['izgara', '123456789'.split('').concat('Sil', '0', 'Gir').map(k => `<div class="b tuslar__tus sayi">${k}</div>`).join('')]]],
  canta: [['Canta'], [['sekmeGorev', null, 'dugme--secili'], ['liste', L(`Bölüm 1: ${first.title}`, 'kalin') + first.objectives.slice(0, 5).map((o, i) => L((i < 2 ? 'Tamamlandı: ' : '') + o.text, 'sar ' + (i < 2 ? 'gorev-tamam' : 'ayar__ad'))).join('') + B('İpucu göster', 'dugme--kucuk')]]],
  ayarlar: [['Ayarlar'], [['sekmeErisim', null, 'dugme--secili'], ['liste', row('Altyazı', 'Açık') + row('Yazı boyutu', 'Normal') + row('Hareketi azalt', 'Kapalı', 'Kamera sarsıntısını ve koşarken görüş açısı değişimini kapatır.') + row('Basılı tutmak yerine bas', 'Kapalı')]]],
  bolum_sonu: [['BolumSonu'], [['ozet', 'İki kristal beyazladı. Hasan\'a bir söz verdin. İkinci bölüm henüz yapım aşamasında.']]],
  dokunma: [['Hud', 'Dokunma'], [...hud, ['istem', null, '', 'gizli'], ['istemTus', null, 'gizli'], ['istemMetin', 'Hasan ile konuş']], '', 2400],
};
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  await Promise.all(Object.entries(screens).map(async ([name, [files, steps, cls = '', w = 1920]]) => {
    const p = await b.newPage({ viewport: { width: w, height: 1080 } });
    await p.setContent(`<style>${css}</style><div class="kok ${cls}">${files.map(f => `<div class="tam">${html(f)}</div>`).join('')}</div>`);
    await p.evaluate(steps => steps.forEach(([id, inner, add = '', drop = '']) => {
      const e = document.getElementById(id);
      if (inner !== null) e.innerHTML = inner;
      add.split(' ').filter(Boolean).forEach(c => e.classList.add(c));
      if (drop) e.classList.remove(drop);
    }), steps);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, name + '.png') });
  }));
  await b.close();
})();
