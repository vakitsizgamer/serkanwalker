---
name: "cizgi-atolye-sahne-kutuphanesi"
description: "Çizgi Atölye (Pofi & Pıtır) videoları için hazır 12 mekân, parallax, ışık katmanı ve efekt kütüphanesi. Her yeni Pofi/Pıtır videosunda arka planı sıfırdan çizmek yerine bunu kullan."
---

# Çizgi Atölye Sahne + Işık + Efekt Kütüphanesi

Kullanıcı "ev küçücük", "etraf çok kötü", "sahneler basit" diye şikâyet etti; çözüm her videoda aynı kalitede hazır mekân. **Yeni Pofi/Pıtır videosunda arka planı elle çizme; buradan kur, gerekirse üstüne sahneye özel prop ekle.** Mekânlar: salon, mutfak, yatak, sinif, bahce, park, orman, plaj, kis, gece, sehir, uzay.

## Kurulum (cizgi-atolye-animator-v2 motoruna)
1. Aşağıdaki iki dosyayı `src/scenes.js` ve `src/fxlib.js` olarak yaz.
2. `build.py`:
   - BG svg yerine `<g id="setL"></g>` (ör. `room.svg` içeriği bu satır).
   - `<g id="fx"></g>` önüne `<g id="near"></g>` (ön plan, karakterlerin önünde).
   - Vinyet rect'inden önce, dünya grubunun DIŞINA `<g id="lightOv"></g>` (ekran uzayı ışık).
   - Script sırası: `... dino.js → scenes.js → fxlib.js → scene.js`.
3. `scene.js`:
   - setup: `SET.mount('salon',{F:1450,L:-1600,R:2800,C:600})` (dikey) / yatay `{F:1880,L:-2600,R:3800,C:900}`. Birden çok mekân mount edilebilir.
   - render: `SET.show(id)` (ışık modunu da ayarlar); kamera sonrası `SET.anim(t,cm)` (parallax, bulut, yıldız, dalga, salıncak) ve `LIGHT.anim(t)`.
   - Efekt: setup `FXL.init($('fx'))`, olay `FXL.add(type,t0,x,y,{k,col,dur,dir,n})`, render `FXL.draw(t)`. Tipler: dust, sparkle, stars, smoke, splash, confetti, hearts, ring, speed, zzz, snow.
   - Işık elle: `LIGHT.set('day'|'warm'|'sunset'|'night'|'space'|'snow')`.

## Yerleşim kuralları
- F = duvar/zemin çizgisi. Karakterler duvardan uzakta, önde dursun: dikeyde F=1450 iken P 1980, T 1990, köpek/dino 2130, kedi 2160 (arka sıra eşyalar böylece kafaların üstünde kalır).
- Dikey kamera: `Z(600,1500,.85)`; alt %20 boş zemin Shorts arayüzü için iyidir.
- Arka sıra eşyalar F'de (duvar dibinde) durur; zeminin ortasına karakter hizasına eşya koyma. Ön plan (near) eşyaları C±520, F+700..F+900; hayvanların üstüne denk getirme.
- İç mekânlarda (interior:1) uzak katman HİÇ parallax almaz — aksi halde duvar dibinde siyah boşluk açılır.
- Karakterin arkasındaki eşya yüz hizasını kapatmaz; gerekirse kaydır.
- İç mekânda far katmanı sadece yatay parallax alır.
- Sahne geçişlerinde whoosh sfx.

## src/scenes.js
```js
/* SET.build(name,{F,L,R,C}) -> {far,mid,near,light}; SET.mount/show/anim. LIGHT.set/anim. */
const SET = (() => {
const K = '#1B1B1F', OK = `stroke="${K}" stroke-linejoin="round" stroke-linecap="round"`;
let UID = 0; const uid = p => p + (UID++);
const R0 = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
const rect = (x, y, w, h, f, rx = 0, sw = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${sw ? OK + ` stroke-width="${sw}"` : ''}/>`;
const circ = (x, y, r, f, sw = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${sw ? OK + ` stroke-width="${sw}"` : ''}/>`;
const ell = (x, y, rx, ry, f, sw = 8) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${sw ? OK + ` stroke-width="${sw}"` : ''}/>`;
const path = (d, f, sw = 8, extra = '') => `<path d="${d}" fill="${f}" ${sw ? OK + ` stroke-width="${sw}"` : ''} ${extra}/>`;
const lg = (id, stops, v = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const rg = (id, stops) => `<radialGradient id="${id}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const defs = s => `<defs>${s}</defs>`;
function wall(o, c1, c2, wain, pat) { const g = uid('w'); let s = defs(lg(g, [[0, c1], [1, c2]])) + rect(o.L, o.F - 2600, o.R - o.L, 2600, `url(#${g})`, 0, 0);
  if (pat === 'stripe') for (let x = o.L; x < o.R; x += 120) s += rect(x, o.F - 2600, 54, 2600, 'rgba(255,255,255,.07)', 0, 0);
  if (pat === 'dots') for (let i = 0; i < 160; i++) s += circ(o.L + R0(i) * (o.R - o.L), o.F - 1500 + R0(i + 9) * 1300, 7, 'rgba(255,255,255,.12)', 0);
  if (pat === 'tile') for (let x = o.L; x < o.R; x += 110) for (let y = o.F - 640; y < o.F - 280; y += 110) s += rect(x + 4, y + 4, 102, 102, 'rgba(255,255,255,.35)', 10, 0);
  if (wain) { s += rect(o.L, o.F - 380, o.R - o.L, 380, wain, 0, 0) + `<path d="M${o.L} ${o.F - 380} H${o.R}" stroke="${K}" stroke-width="8"/>`; for (let x = o.L + 40; x < o.R; x += 220) s += rect(x, o.F - 330, 170, 270, 'rgba(255,255,255,.12)', 14, 0); }
  return s + rect(o.L, o.F - 30, o.R - o.L, 34, '#FFFFFF', 0, 7) + rect(o.L, o.F - 40, o.R - o.L, 12, 'rgba(0,0,0,.12)', 0, 0); }
function planks(o, c) { const g = uid('f'); let s = defs(lg(g, [[0, c], [1, shade(c, -.25)]])) + rect(o.L, o.F, o.R - o.L, 1600, `url(#${g})`, 0, 0);
  for (let i = 1; i < 9; i++) { const y = o.F + i * i * 14; s += `<path d="M${o.L} ${y} H${o.R}" stroke="${shade(c, -.3)}" stroke-width="4" opacity=".6"/>`; }
  for (let x = o.L; x < o.R; x += 260) s += `<path d="M${o.C + (x - o.C) * .55} ${o.F} L${x} ${o.F + 1600}" stroke="${shade(c, -.3)}" stroke-width="4" opacity=".45"/>`;
  return s + AO(o) + `<path d="M${o.L} ${o.F} H${o.R}" stroke="${K}" stroke-width="8"/>`; }
function tiles(o, c1, c2) { let s = rect(o.L, o.F, o.R - o.L, 1600, c1, 0, 0); for (let r = 0; r < 8; r++) { const y0 = o.F + r * r * 16 + r * 30, y1 = o.F + (r + 1) * (r + 1) * 16 + (r + 1) * 30;
    for (let x = o.L - 400 + (r % 2) * 150; x < o.R + 400; x += 300) { const k0 = .6 + r * .05, k1 = .6 + (r + 1) * .05; const ax = o.C + (x - o.C) * k0, bx = o.C + (x + 150 - o.C) * k0, cx = o.C + (x + 150 - o.C) * k1, dx = o.C + (x - o.C) * k1; s += path(`M${ax} ${y0} L${bx} ${y0} L${cx} ${y1} L${dx} ${y1}Z`, c2, 0); } }
  return s + AO(o) + `<path d="M${o.L} ${o.F} H${o.R}" stroke="${K}" stroke-width="8"/>`; }
function win(x, y, w, h, mode) { const g = uid('ws'); const sky = { day: ['#7CC8FF', '#CFEFFF'], sunset: ['#FF8A5B', '#FFD27A'], night: ['#121648', '#2E3A8A'] }[mode] || ['#7CC8FF', '#CFEFFF'];
  let s = defs(lg(g, [[0, sky[0]], [1, sky[1]]])) + rect(x - 22, y - 22, w + 44, h + 44, '#FFFFFF', 18, 8) + rect(x, y, w, h, `url(#${g})`, 8, 6);
  if (mode === 'night') { s += circ(x + w * .72, y + h * .28, h * .12, '#FFF3C4', 5); for (let i = 0; i < 8; i++) s += circ(x + R0(i + 3) * w, y + R0(i + 7) * h * .7, 4, '#FFF6B0', 0); }
  else { s += ell(x + w * .3, y + h * .3, w * .16, h * .07, '#FFFFFF', 0) + ell(x + w * .45, y + h * .26, w * .12, h * .08, '#FFFFFF', 0); s += path(`M${x} ${y + h} Q${x + w * .3} ${y + h * .72} ${x + w * .6} ${y + h * .82} Q${x + w * .85} ${y + h * .7} ${x + w} ${y + h * .8} V${y + h} Z`, '#7ED957', 0); }
  s += `<path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#FFFFFF" stroke-width="16"/>` + rect(x - 40, y + h + 18, w + 80, 30, '#F0E6DC', 10, 7);
  s += path(`M${x - 70} ${y - 50} Q${x - 10} ${y + h * .5} ${x - 40} ${y + h + 30} L${x - 110} ${y + h + 30} Q${x - 120} ${y + h * .5} ${x - 110} ${y - 50}Z`, '#E86AA8', 7) + path(`M${x + w + 70} ${y - 50} Q${x + w + 10} ${y + h * .5} ${x + w + 40} ${y + h + 30} L${x + w + 110} ${y + h + 30} Q${x + w + 120} ${y + h * .5} ${x + w + 110} ${y - 50}Z`, '#E86AA8', 7);
  return s + rect(x - 140, y - 70, w + 280, 24, '#B07A45', 10, 6); }
function frame(x, y, w, h, art) { let s = rect(x, y, w, h, '#C98A4B', 12, 8) + rect(x + 18, y + 18, w - 36, h - 36, '#FFF3E0', 6, 5);
  if (art === 'pofi') s += circ(x + w * .4, y + h * .55, h * .22, '#3EC7B6', 5) + circ(x + w * .66, y + h * .6, h * .17, '#FF9EC4', 5);
  else s += path(`M${x + 18} ${y + h - 18} L${x + w * .4} ${y + h * .4} L${x + w * .6} ${y + h * .6} L${x + w * .75} ${y + h * .45} L${x + w - 18} ${y + h - 18}Z`, '#7ED6C9', 5) + circ(x + w * .72, y + h * .3, h * .1, '#FFD23F', 4);
  return s; }
function shelf(x, y, w) { let s = rect(x, y, w, 28, '#B07A45', 8, 7); const cols = ['#FF6F91', '#5BC0FF', '#FFD23F', '#7ED957', '#B38CFF'];
  for (let i = 0, cx = x + 20; cx < x + w * .55; i++) { const bw = 34 + (i % 3) * 8, bh = 90 + (i * 23) % 40; s += rect(cx, y - bh, bw, bh, cols[i % 5], 4, 6); cx += bw + 6; }
  return s + plantPot(x + w * .8, y, .7); }
function plantPot(x, F, k = 1) { return path(`M${x - 50 * k} ${F - 90 * k} L${x + 50 * k} ${F - 90 * k} L${x + 38 * k} ${F} L${x - 38 * k} ${F}Z`, '#E86AA8', 7) + [-.6, -.2, .2, .6].map((a, i) => path(`M${x} ${F - 90 * k} Q${x + a * 140 * k} ${F - (200 + i * 30) * k} ${x + a * 170 * k} ${F - (150 + i * 40) * k}`, 'none', 0, `stroke="#3E8E4A" stroke-width="${16 * k}" stroke-linecap="round"`)).join('') + [-.6, -.2, .2, .6].map((a, i) => ell(x + a * 170 * k, F - (150 + i * 40) * k, 34 * k, 20 * k, '#5CC45A', 6)).join(''); }
function lampFloor(x, F) { return `<path d="M${x} ${F} V${F - 620}" stroke="${K}" stroke-width="12"/>` + ell(x, F - 4, 70, 16, '#5B6478', 7) + path(`M${x - 110} ${F - 600} L${x + 110} ${F - 600} L${x + 70} ${F - 760} L${x - 70} ${F - 760}Z`, '#FFE7A8', 8); }
function sofa(x, F, col) { return rect(x - 380, F - 330, 760, 210, col, 60, 9) + rect(x - 430, F - 230, 120, 210, shade(col, -.1), 50, 9) + rect(x + 310, F - 230, 120, 210, shade(col, -.1), 50, 9) + rect(x - 330, F - 170, 330, 120, shade(col, .12), 30, 8) + rect(x, F - 170, 330, 120, shade(col, .12), 30, 8) + rect(x - 380, F - 60, 760, 60, shade(col, -.2), 20, 8) + ell(x - 180, F - 250, 70, 45, '#FFD23F', 7); }
function rug(x, F, w, col) { return ell(x, F + 210, w, w * .2, col, 9) + ell(x, F + 210, w * .8, w * .15, 'none', 0).replace('fill="none"', `fill="none" stroke="${shade(col, .3)}" stroke-width="10" stroke-dasharray="30 20"`); }
function table(x, F, w, col = '#C98A4B') { return rect(x - w / 2, F - 300, w, 36, col, 14, 8) + rect(x - w / 2 + 40, F - 264, 30, 264, shade(col, -.2), 8, 7) + rect(x + w / 2 - 70, F - 264, 30, 264, shade(col, -.2), 8, 7); }
function clock(x, y) { return circ(x, y, 70, '#FFFFFF', 9) + `<path d="M${x} ${y} V${y - 45} M${x} ${y} H${x + 32}" stroke="${K}" stroke-width="8" stroke-linecap="round"/>` + circ(x, y, 8, K, 0); }
function bed(x, F) { return rect(x - 520, F - 520, 60, 520, '#B07A45', 20, 9) + rect(x - 480, F - 260, 960, 170, '#FFFFFF', 30, 9) + rect(x - 120, F - 300, 600, 180, '#7ED6C9', 40, 9) + rect(x - 440, F - 340, 230, 110, '#FFF3C4', 50, 8) + rect(x - 480, F - 100, 960, 100, '#B07A45', 16, 9); }
function wardrobe(x, F) { return rect(x - 230, F - 900, 460, 900, '#C98A4B', 20, 9) + `<path d="M${x} ${F - 880} V${F - 20}" stroke="${K}" stroke-width="7"/>` + circ(x - 30, F - 460, 12, '#FFD23F', 5) + circ(x + 30, F - 460, 12, '#FFD23F', 5); }
function fridge(x, F) { return rect(x - 200, F - 900, 400, 900, '#E8F2FA', 40, 9) + `<path d="M${x - 200} ${F - 560} H${x + 200}" stroke="${K}" stroke-width="7"/>` + rect(x + 140, F - 820, 22, 180, '#9AA4B0', 10, 5) + rect(x + 140, F - 500, 22, 220, '#9AA4B0', 10, 5) + circ(x - 90, F - 760, 22, '#FF6F91', 5) + circ(x - 30, F - 720, 22, '#FFD23F', 5); }
function counter(x0, x1, F) { let s = rect(x0, F - 400, x1 - x0, 44, '#F6F0E8', 12, 8) + rect(x0 + 10, F - 356, x1 - x0 - 20, 356, '#7FBFB0', 10, 8); for (let x = x0 + 30; x < x1 - 160; x += 210) s += rect(x, F - 330, 190, 300, '#90D0C0', 14, 6) + rect(x + 75, F - 300, 40, 12, '#F2C14E', 6, 4); return s; }
function stove(x, F) { return rect(x - 170, F - 400, 340, 400, '#FFFFFF', 16, 8) + rect(x - 150, F - 330, 300, 230, '#3A3F55', 14, 7) + ell(x - 70, F - 410, 50, 12, '#555', 6) + ell(x + 70, F - 410, 50, 12, '#555', 6) + path(`M${x + 20} ${F - 430} h120 v-80 h-120z`, '#FF6F61', 7); }
function hood(x, F) { return path(`M${x - 200} ${F - 900} L${x + 200} ${F - 900} L${x + 120} ${F - 1200} L${x - 120} ${F - 1200}Z`, '#C9D3E0', 8); }
function board(x, F) { return rect(x - 520, F - 1150, 1040, 560, '#2F5D46', 18, 12) + rect(x - 540, F - 600, 1080, 30, '#B07A45', 8, 7) + `<text x="${x - 420}" y="${F - 1010}" font-size="70" fill="#FFFFFF" opacity=".9">2 + 2 = 4</text><text x="${x - 420}" y="${F - 880}" font-size="60" fill="#FFE14D" opacity=".9">A B C Ç</text>` + circ(x + 300, F - 900, 90, 'none', 0).replace('fill="none"', 'fill="none" stroke="#FFFFFF" stroke-width="8" opacity=".8"'); }
function desk(x, F, col) { return rect(x - 170, F - 250, 340, 30, '#C98A4B', 10, 7) + rect(x - 150, F - 220, 24, 220, '#8A5A30', 6, 6) + rect(x + 126, F - 220, 24, 220, '#8A5A30', 6, 6) + rect(x - 60, F - 290, 120, 40, col, 8, 6); }
function sky(o, c1, c2, top = -2600) { const g = uid('s'); return defs(lg(g, [[0, c1], [1, c2]])) + rect(o.L - 2000, top, o.R - o.L + 4000, o.F - top + 200, `url(#${g})`, 0, 0); }
function sun(x, y, r, col = '#FFE14D') { const g = uid('sg'); return defs(rg(g, [[0, '#FFF6C8', .9], [.45, col, .35], [1, col, 0]])) + circ(x, y, r * 3, `url(#${g})`, 0) + circ(x, y, r, col, 8); }
function moon(x, y, r) { const g = uid('mg'); return defs(rg(g, [[0, '#FFF6C8', .5], [1, '#FFF6C8', 0]])) + circ(x, y, r * 2.6, `url(#${g})`, 0) + circ(x, y, r, '#FFF3C4', 8) + circ(x - r * .3, y - r * .2, r * .2, '#EADFB0', 0) + circ(x + r * .35, y + r * .3, r * .14, '#EADFB0', 0); }
function stars(o, n, y0, y1) { let s = ''; for (let i = 0; i < n; i++) s += `<circle class="tw" data-i="${i}" cx="${o.L + R0(i + 1) * (o.R - o.L)}" cy="${y0 + R0(i + 5) * (y1 - y0)}" r="${2 + R0(i + 9) * 4}" fill="#FFF6B0"/>`; return s; }
function cloud(x, y, k = 1, col = '#FFFFFF') { return `<g class="cl" data-x="${x}" data-y="${y}">` + ell(0, 0, 170 * k, 55 * k, col, 0) + circ(-70 * k, -30 * k, 70 * k, col, 0) + circ(40 * k, -50 * k, 85 * k, col, 0) + circ(120 * k, -10 * k, 55 * k, col, 0) + `</g>`; }
function hills(o, y, col, amp, seed) { let d = `M${o.L - 2000} ${y}`; for (let x = o.L - 2000; x <= o.R + 2000; x += 400) d += ` Q${x + 200} ${y - amp * (.5 + R0(x * .01 + seed))} ${x + 400} ${y}`; return path(d + ` V${o.F + 300} H${o.L - 2000}Z`, col, 8); }
function tree(x, F, k = 1, col = '#5CC45A') { return rect(x - 30 * k, F - 330 * k, 60 * k, 330 * k, '#8A5A30', 10, 8) + circ(x - 90 * k, F - 380 * k, 120 * k, shade(col, -.08), 8) + circ(x + 90 * k, F - 390 * k, 120 * k, shade(col, -.08), 8) + circ(x, F - 500 * k, 160 * k, col, 8) + circ(x - 50 * k, F - 560 * k, 30 * k, 'rgba(255,255,255,.25)', 0) + circ(x + 70 * k, F - 430 * k, 18 * k, '#FF6F61', 5) + circ(x - 60 * k, F - 470 * k, 16 * k, '#FF6F61', 5); }
function pine(x, F, k = 1, col = '#2F7D4A', snow = false) { let s = rect(x - 22 * k, F - 120 * k, 44 * k, 120 * k, '#7A4A2A', 6, 7); for (let i = 0; i < 3; i++) { const y = F - 110 * k - i * 150 * k, w = (230 - i * 55) * k; s += path(`M${x - w} ${y} L${x} ${y - 260 * k} L${x + w} ${y}Z`, col, 8); if (snow) s += path(`M${x - w * .45} ${y - 150 * k} L${x} ${y - 260 * k} L${x + w * .45} ${y - 150 * k} Q${x} ${y - 120 * k} ${x - w * .45} ${y - 150 * k}Z`, '#FFFFFF', 0); } return s; }
function bush(x, F, k = 1, col = '#4FB050') { return circ(x - 70 * k, F - 50 * k, 70 * k, col, 8) + circ(x + 60 * k, F - 55 * k, 75 * k, col, 8) + circ(x, F - 95 * k, 85 * k, shade(col, .08), 8) + rect(x - 150 * k, F - 30 * k, 300 * k, 34 * k, col, 0, 0) + circ(x - 30 * k, F - 120 * k, 12 * k, '#FFD23F', 4) + circ(x + 50 * k, F - 80 * k, 12 * k, '#FF6FA3', 4); }
function flowers(o, F, n) { let s = ''; for (let i = 0; i < n; i++) { const x = o.L + R0(i + 20) * (o.R - o.L), y = F + 40 + R0(i + 21) * 300, c = ['#FFD23F', '#FF6FA3', '#FFFFFF', '#B38CFF'][i % 4]; s += `<path d="M${x} ${y} V${y - 40}" stroke="#3E8E4A" stroke-width="6"/>` + circ(x, y - 46, 14, c, 4) + circ(x, y - 46, 5, '#FF8A3D', 0); } return s; }
function fence(o, F) { let s = rect(o.L, F - 200, o.R - o.L, 26, '#FFFFFF', 6, 7) + rect(o.L, F - 110, o.R - o.L, 26, '#FFFFFF', 6, 7); for (let x = o.L; x < o.R; x += 110) s += path(`M${x} ${F} V${F - 250} L${x + 30} ${F - 285} L${x + 60} ${F - 250} V${F}Z`, '#FFFFFF', 7); return s; }
function grass(o, F, c1, c2) { const g = uid('g'); let s = defs(lg(g, [[0, c1], [1, c2]])) + rect(o.L - 2000, F, o.R - o.L + 4000, 1600, `url(#${g})`, 0, 0) + `<path d="M${o.L - 2000} ${F} H${o.R + 2000}" stroke="${K}" stroke-width="8"/>`;
  for (let i = 0; i < 70; i++) { const x = o.L + R0(i + 40) * (o.R - o.L), y = F + 30 + R0(i + 41) * 700; s += `<path d="M${x - 12} ${y} l6 -24 l6 18 l6 -26 l6 32" fill="none" stroke="${shade(c1, -.18)}" stroke-width="5" stroke-linejoin="round"/>`; } return s; }
function house(x, F, k = 1, col = '#FFB3D9') { return rect(x - 300 * k, F - 520 * k, 600 * k, 520 * k, col, 12, 9) + path(`M${x - 360 * k} ${F - 500 * k} L${x} ${F - 820 * k} L${x + 360 * k} ${F - 500 * k}Z`, '#E8505B', 9) + rect(x - 70 * k, F - 260 * k, 140 * k, 260 * k, '#8A5A30', 60, 8) + rect(x - 240 * k, F - 420 * k, 130 * k, 110 * k, '#FFF3A8', 10, 7) + rect(x + 110 * k, F - 420 * k, 130 * k, 110 * k, '#FFF3A8', 10, 7) + rect(x + 150 * k, F - 780 * k, 70 * k, 140 * k, '#B0457E', 6, 7); }
function bench(x, F) { return rect(x - 230, F - 190, 460, 34, '#C98A4B', 10, 8) + rect(x - 230, F - 300, 460, 34, '#C98A4B', 10, 8) + rect(x - 200, F - 156, 26, 156, '#5B6478', 6, 6) + rect(x + 174, F - 156, 26, 156, '#5B6478', 6, 6); }
function swing(x, F) { return `<path d="M${x - 320} ${F} L${x - 220} ${F - 640} L${x + 220} ${F - 640} L${x + 320} ${F}" fill="none" stroke="${K}" stroke-width="30" stroke-linejoin="round"/><path d="M${x - 320} ${F} L${x - 220} ${F - 640} L${x + 220} ${F - 640} L${x + 320} ${F}" fill="none" stroke="#FF6F61" stroke-width="16" stroke-linejoin="round"/>` + `<g class="sw" data-x="${x}" data-y="${F - 640}"><path d="M-80 0 V420 M80 0 V420" stroke="${K}" stroke-width="7"/>` + rect(-110, 410, 220, 30, '#FFD23F', 10, 7) + `</g>`; }
function slide(x, F) { return rect(x + 120, F - 520, 30, 520, '#5B6478', 6, 7) + rect(x + 260, F - 520, 30, 520, '#5B6478', 6, 7) + rect(x + 100, F - 540, 210, 30, '#5BC0FF', 10, 7) + path(`M${x + 110} ${F - 520} Q${x - 80} ${F - 380} ${x - 240} ${F - 20} L${x - 150} ${F - 10} Q${x - 10} ${F - 340} ${x + 160} ${F - 470}Z`, '#FFB347', 8); }
function sea(o, y) { const g = uid('sea'); let s = defs(lg(g, [[0, '#2FA8E0'], [1, '#7FD6F5']])) + rect(o.L - 2000, y, o.R - o.L + 4000, 600, `url(#${g})`, 0, 0); for (let i = 0; i < 4; i++) s += `<path class="wave" data-i="${i}" d="M${o.L - 2000} ${y + 40 + i * 70} ${[...Array(30)].map(() => `q60 -18 120 0 t120 0`).join(' ')}" fill="none" stroke="#FFFFFF" stroke-width="7" opacity=".7"/>`; return s; }
function sand(o, F) { const g = uid('sd'); let s = defs(lg(g, [[0, '#FFE2A8'], [1, '#F3C77A']])) + path(`M${o.L - 2000} ${F - 40} Q${o.C} ${F - 90} ${o.R + 2000} ${F - 30} V${F + 1600} H${o.L - 2000}Z`, `url(#${g})`, 8); for (let i = 0; i < 40; i++) s += circ(o.L + R0(i + 60) * (o.R - o.L), F + 40 + R0(i + 61) * 600, 5, '#E0B060', 0); return s; }
function umbrella(x, F) { return `<path d="M${x} ${F} L${x + 40} ${F - 600}" stroke="${K}" stroke-width="14"/>` + path(`M${x - 300} ${F - 560} Q${x + 40} ${F - 860} ${x + 380} ${F - 620} Q${x + 40} ${F - 650} ${x - 300} ${F - 560}Z`, '#FF6F61', 9) + path(`M${x - 120} ${F - 600} Q${x + 40} ${F - 860} ${x + 40} ${F - 628}`, '#FFFFFF', 0) + path(`M${x + 200} ${F - 640} Q${x + 40} ${F - 860} ${x + 40} ${F - 628}`, '#FFFFFF', 0) + ell(x - 200, F + 40, 200, 34, '#5BC0FF', 7); }
function palm(x, F, k = 1) { let s = path(`M${x - 30 * k} ${F} Q${x - 10 * k} ${F - 400 * k} ${x + 80 * k} ${F - 760 * k} L${x + 120 * k} ${F - 750 * k} Q${x + 40 * k} ${F - 400 * k} ${x + 30 * k} ${F}Z`, '#B07A45', 8); const tx = x + 100 * k, ty = F - 760 * k; for (const a of [-2.6, -2.0, -1.2, -.5, .2]) s += path(`M${tx} ${ty} Q${tx + Math.cos(a) * 200 * k} ${ty + Math.sin(a) * 200 * k - 60 * k} ${tx + Math.cos(a) * 340 * k} ${ty + Math.sin(a) * 200 * k + 80 * k} Q${tx + Math.cos(a) * 170 * k} ${ty + Math.sin(a) * 140 * k} ${tx} ${ty}Z`, '#3FAE5A', 8); return s + circ(tx - 20 * k, ty + 30 * k, 26 * k, '#8A5A30', 6) + circ(tx + 25 * k, ty + 34 * k, 26 * k, '#8A5A30', 6); }
function snowman(x, F) { return circ(x, F - 150, 150, '#FFFFFF', 9) + circ(x, F - 380, 110, '#FFFFFF', 9) + circ(x, F - 560, 80, '#FFFFFF', 9) + circ(x - 28, F - 580, 10, K, 0) + circ(x + 28, F - 580, 10, K, 0) + path(`M${x} ${F - 560} L${x + 90} ${F - 545} L${x} ${F - 535}Z`, '#FF8A3D', 5) + rect(x - 90, F - 650, 180, 26, '#E8505B', 8, 6) + rect(x - 60, F - 760, 120, 120, '#3A3F55', 10, 7) + circ(x, F - 400, 12, K, 0) + circ(x, F - 340, 12, K, 0); }
function lampPost(x, F) { return rect(x - 16, F - 760, 32, 760, '#3A3F55', 6, 7) + path(`M${x - 60} ${F - 760} L${x + 60} ${F - 760} L${x + 40} ${F - 860} L${x - 40} ${F - 860}Z`, '#FFE7A8', 8) + `<ellipse cx="${x}" cy="${F - 780}" rx="160" ry="160" fill="#FFE7A8" opacity=".18"/>`; }
function buildings(o, F, night) { let s = ''; for (let i = 0, x = o.L - 400; x < o.R + 400; i++) { const w = 260 + (i * 97) % 160, h = 700 + (i * 173) % 600, c = ['#7A8BC8', '#9C7AC8', '#6FA8C8', '#C88A9C'][i % 4]; s += rect(x, F - h, w, h, night ? shade(c, -.45) : c, 10, 8); for (let wy = F - h + 60; wy < F - 120; wy += 110) for (let wx = x + 40; wx < x + w - 60; wx += 90) s += rect(wx, wy, 50, 60, (night ? R0(wx + wy) > .4 : true) ? '#FFF3A8' : '#3A3F55', 4, 4); x += w + 30; } return s; }
function road(o, F) { return rect(o.L - 2000, F + 540, o.R - o.L + 4000, 1200, '#C9D3E0', 0, 0) + rect(o.L - 2000, F + 120, o.R - o.L + 4000, 420, '#5B6478', 0, 0) + rect(o.L - 2000, F, o.R - o.L + 4000, 120, '#C9D3E0', 0, 8) + [...Array(40)].map((_, i) => rect(o.L - 2000 + i * 300, F + 320, 160, 20, '#FFE14D', 6, 0)).join(''); }
function planet(x, y, r, c1, c2, ring) { const g = uid('pl'); return defs(rg(g, [[0, c1], [1, c2]])) + (ring ? ell(x, y, r * 1.7, r * .35, 'none', 0).replace('fill="none"', `fill="none" stroke="${ring}" stroke-width="${r * .12}" opacity=".85"`) : '') + circ(x, y, r, `url(#${g})`, 8) + circ(x - r * .35, y - r * .3, r * .18, 'rgba(255,255,255,.25)', 0); }
function nebula(x, y, rx, ry, col) { const g = uid('nb'); return defs(rg(g, [[0, col, .45], [.6, col, .12], [1, col, 0]])) + `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${g})"/>`; }
function AO(o) { const g = uid('ao'); return defs(lg(g, [[0, '#000', .22], [1, '#000', 0]])) + rect(o.L, o.F, o.R - o.L, 90, `url(#${g})`, 0, 0); }
function shadowE(x, y, w) { return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .12}" fill="#000" opacity=".16"/>`; }
function beam(x, y, w, F, a = .16) { return `<path d="M${x} ${y} L${x + w} ${y} L${x + w + 520} ${F + 700} L${x + 260} ${F + 700}Z" fill="#FFF6D0" opacity="${a}"/>`; }
function toys(x, y) { return circ(x, y - 50, 50, '#FF6F61', 7) + `<path d="M${x - 50} ${y - 50} Q${x} ${y - 20} ${x + 50} ${y - 50}" fill="none" stroke="#FFFFFF" stroke-width="8"/>` + rect(x + 70, y - 80, 80, 80, '#5BC0FF', 10, 7) + rect(x + 160, y - 60, 60, 60, '#FFD23F', 8, 7) + `<text x="${x + 110}" y="${y - 28}" font-size="40" text-anchor="middle" fill="#FFFFFF">A</text>`; }
function books(x, y) { return rect(x - 90, y - 40, 180, 40, '#FF6F91', 6, 7) + rect(x - 80, y - 80, 160, 40, '#7ED957', 6, 7) + rect(x - 70, y - 115, 140, 35, '#5BC0FF', 6, 7); }
function rock(x, y, k = 1, c = '#A8A0BC') { return path(`M${x - 90 * k} ${y} Q${x - 100 * k} ${y - 70 * k} ${x - 20 * k} ${y - 90 * k} Q${x + 80 * k} ${y - 100 * k} ${x + 95 * k} ${y}Z`, c, 7); }
function shell(x, y) { return path(`M${x - 50} ${y} Q${x} ${y - 90} ${x + 50} ${y}Z`, '#FFB3D9', 6) + `<path d="M${x} ${y} L${x} ${y - 60} M${x - 25} ${y} L${x - 12} ${y - 55} M${x + 25} ${y} L${x + 12} ${y - 55}" stroke="${K}" stroke-width="4"/>` + circ(x + 120, y - 20, 22, '#FFFFFF', 5); }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = c => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k))); return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1); }
const S = {
 salon: (o) => ({ light: 'warm',
   far: wall(o, '#8FD3C8', '#B8E6DE', '#6FB8AC', 'stripe') + win(o.C - 760, o.F - 1100, 380, 420, 'day') + frame(o.C + 120, o.F - 1080, 260, 200, 'pofi') + frame(o.C + 440, o.F - 1040, 180, 150) + clock(o.C - 180, o.F - 1000) + shelf(o.C + 620, o.F - 640, 420),
   mid: planks(o, '#D9A36A') + rug(o.C, o.F, 760, '#B38CFF') + sofa(o.C, o.F - 10, '#FF8FA3') + lampFloor(o.C - 620, o.F) + plantPot(o.C + 640, o.F + 40, 1.1),
   near: plantPot(o.L + 120, o.F + 900, 1.6) }),
 mutfak: (o) => ({ light: 'day',
   far: wall(o, '#FFF4D6', '#FFE9B8', null, 'tile') + win(o.C - 200, o.F - 1150, 380, 360, 'day') + hood(o.C + 520, o.F) + shelf(o.C - 760, o.F - 760, 380) + clock(o.C + 960, o.F - 1050),
   mid: tiles(o, '#F2E2C8', '#E2CFAE') + counter(o.C - 1300, o.C + 340, o.F) + stove(o.C + 520, o.F) + fridge(o.C + 960, o.F) + table(o.C - 200, o.F + 260, 520) + `<g transform="translate(${o.C - 200} ${o.F - 40})">` + ell(0, 0, 90, 20, '#FFFFFF', 6) + circ(-30, -40, 30, '#FF6F61', 6) + circ(25, -36, 26, '#FFD23F', 6) + `</g>`,
   near: '' }),
 yatak: (o) => ({ light: 'night',
   far: wall(o, '#5A4B9C', '#3B3270', '#4A3D85', 'dots') + win(o.C + 380, o.F - 1150, 360, 400, 'night') + frame(o.C - 520, o.F - 1050, 220, 180, 'pofi') + shelf(o.C - 980, o.F - 700, 360),
   mid: planks(o, '#9C6A45') + rug(o.C, o.F, 640, '#E86AA8') + bed(o.C - 150, o.F + 20) + wardrobe(o.C + 980, o.F) + `<g transform="translate(${o.C + 520} ${o.F})">` + rect(-90, -260, 180, 260, '#C98A4B', 10, 8) + path('M-70 -260 L70 -260 L40 -420 L-40 -420Z', '#FFE7A8', 8) + `</g>`,
   near: '' }),
 sinif: (o) => ({ light: 'day',
   far: wall(o, '#FFE7B0', '#FFD98A', '#E8B86A', null) + board(o.C, o.F) + win(o.C - 1000, o.F - 1100, 320, 380, 'day') + win(o.C + 700, o.F - 1100, 320, 380, 'day') + clock(o.C + 620, o.F - 1300),
   mid: planks(o, '#C99A6A') + desk(o.C - 520, o.F + 120, '#5BC0FF') + desk(o.C + 520, o.F + 120, '#FF6F91') + rect(o.C - 110, o.F - 260, 220, 260, '#8A5A30', 10, 8) + `<g transform="translate(${o.C} ${o.F - 300})">` + rect(-50, -70, 100, 70, '#FF6F61', 8, 6) + `</g>`,
   near: '' }),
 bahce: (o) => ({ light: 'day',
   far: sky(o, '#6EC6FF', '#CFF0FF') + sun(o.C + 700, o.F - 1250, 110) + cloud(o.C - 500, o.F - 1300, 1) + cloud(o.C + 200, o.F - 1450, .7) + hills(o, o.F - 200, '#8ED46F', 260, 1) + hills(o, o.F - 60, '#6CC25A', 180, 2) + house(o.C - 700, o.F - 30, 1.1),
   mid: fence(o, o.F + 10) + grass(o, o.F, '#7ED957', '#4FA845') + tree(o.C + 760, o.F + 40, 1.2) + bush(o.C - 1050, o.F + 60, 1) + flowers(o, o.F, 26),
   near: bush(o.L + 200, o.F + 980, 1.6) }),
 park: (o) => ({ light: 'day',
   far: sky(o, '#7FD0FF', '#E0F6FF') + sun(o.C - 800, o.F - 1300, 100) + cloud(o.C + 300, o.F - 1350, 1.1) + cloud(o.C - 300, o.F - 1500, .7) + hills(o, o.F - 160, '#9ADB7A', 220, 4) + [...Array(6)].map((_, i) => tree(o.L + 300 + i * 700, o.F - 120, .7, '#6CC25A')).join(''),
   mid: grass(o, o.F, '#8ED46F', '#58A84A') + `<path d="M${o.C - 200} ${o.F} Q${o.C} ${o.F + 400} ${o.C + 700} ${o.F + 1500} L${o.C + 1100} ${o.F + 1500} Q${o.C + 200} ${o.F + 400} ${o.C + 100} ${o.F}Z" fill="#F3D9A6"/>` + swing(o.C - 700, o.F + 60) + slide(o.C + 760, o.F + 60) + bench(o.C + 80, o.F + 40) + flowers(o, o.F, 20),
   near: '' }),
 orman: (o) => ({ light: 'warm',
   far: sky(o, '#A8E0B8', '#E8F8D8') + [...Array(10)].map((_, i) => pine(o.L + i * 380, o.F - 150, .9, '#5FA866')).join('') + `<g opacity=".25">${[...Array(4)].map((_, i) => `<path d="M${o.C - 700 + i * 400} ${o.F - 1600} L${o.C - 900 + i * 400} ${o.F} L${o.C - 700 + i * 400} ${o.F}Z" fill="#FFF6C8"/>`).join('')}</g>`,
   mid: grass(o, o.F, '#6FB85A', '#3E8E4A') + pine(o.C - 900, o.F + 40, 1.3) + pine(o.C + 900, o.F + 60, 1.4) + tree(o.C + 300, o.F + 20, 1, '#4FB050') + `<g transform="translate(${o.C - 350} ${o.F + 80})">` + rect(-16, -110, 32, 110, '#FFF3E0', 8, 6) + path('M-90 -100 Q0 -220 90 -100Z', '#E8505B', 7) + circ(-30, -140, 12, '#FFFFFF', 0) + circ(30, -130, 10, '#FFFFFF', 0) + `</g>` + flowers(o, o.F, 14),
   near: bush(o.R - 200, o.F + 980, 1.5, '#3E8E4A') }),
 plaj: (o) => ({ light: 'day',
   far: sky(o, '#4DB8FF', '#BDEBFF') + sun(o.C + 600, o.F - 1300, 120) + cloud(o.C - 600, o.F - 1250, .9) + sea(o, o.F - 260),
   mid: sand(o, o.F) + umbrella(o.C - 600, o.F + 80) + palm(o.C + 900, o.F + 40, 1.2) + `<g transform="translate(${o.C + 300} ${o.F + 160})">` + path('M-80 0 L80 0 L60 -90 L-60 -90Z', '#FFD23F', 7) + rect(-70, -110, 140, 24, '#FF6F61', 8, 6) + `</g>` + path(`M${o.C - 100} ${o.F + 260} l40 -30 l40 30 l-40 30z`, '#FF8FA3', 6),
   near: '' }),
 kis: (o) => ({ light: 'snow',
   far: sky(o, '#9FC4E8', '#E6F2FF') + hills(o, o.F - 220, '#FFFFFF', 280, 7) + [...Array(8)].map((_, i) => pine(o.L + 200 + i * 460, o.F - 150, .75, '#3E7B5A', true)).join('') + house(o.C - 760, o.F - 40, 1, '#C9A0E8') + path(`M${o.C - 1130} ${o.F - 560} L${o.C - 760} ${o.F - 900} L${o.C - 390} ${o.F - 560} Q${o.C - 760} ${o.F - 640} ${o.C - 1130} ${o.F - 560}Z`, '#FFFFFF', 7),
   mid: rect(o.L - 2000, o.F, o.R - o.L + 4000, 1600, '#F4F8FF', 0, 0) + `<path d="M${o.L - 2000} ${o.F} H${o.R + 2000}" stroke="${K}" stroke-width="8"/>` + [...Array(30)].map((_, i) => ell(o.L + R0(i + 80) * (o.R - o.L), o.F + 60 + R0(i + 81) * 600, 60, 10, '#DDE8F8', 0)).join('') + snowman(o.C + 720, o.F + 60) + pine(o.C - 1000, o.F + 60, 1.2, '#3E7B5A', true),
   near: '' }),
 gece: (o) => ({ light: 'night',
   far: sky(o, '#0C1036', '#2E2F7A') + stars(o, 90, o.F - 1900, o.F - 400) + moon(o.C + 650, o.F - 1300, 110) + hills(o, o.F - 180, '#24485A', 220, 9) + buildings({ L: o.C - 600, R: o.C + 1600, F: o.F - 160 }, o.F - 160, true),
   mid: grass(o, o.F, '#2E6A4A', '#1E4A36') + lampPost(o.C - 520, o.F + 40) + lampPost(o.C + 560, o.F + 40) + tree(o.C + 1100, o.F + 40, 1.1, '#2E7A4A'),
   near: '' }),
 sehir: (o) => ({ light: 'day',
   far: sky(o, '#8ED2FF', '#E8F7FF') + cloud(o.C - 300, o.F - 1450, 1) + buildings(o, o.F - 30, false),
   mid: road(o, o.F) + lampPost(o.C - 700, o.F + 60) + lampPost(o.C + 900, o.F + 60) + `<g transform="translate(${o.C + 300} ${o.F + 80})">` + rect(-90, -230, 180, 230, '#E8505B', 20, 8) + rect(-60, -200, 120, 80, '#FFF3E0', 10, 6) + `</g>` + bush(o.C - 1100, o.F + 60, .8),
   near: '' }),
 uzay: (o) => ({ light: 'space',
   far: rect(o.L - 2000, o.F - 3000, o.R - o.L + 4000, 5000, '#07051C', 0, 0) + nebula(o.C - 500, o.F - 900, 900, 600, '#FF5FA2') + nebula(o.C + 700, o.F - 500, 1000, 650, '#5BC0FF') + nebula(o.C + 100, o.F - 1500, 700, 420, '#9B5DE5') + stars(o, 140, o.F - 2200, o.F + 600) + planet(o.C + 700, o.F - 1150, 200, '#FFD08A', '#E8823A', '#FFE9B8') + planet(o.C - 820, o.F - 600, 110, '#9FE7FF', '#3F8FD8'),
   mid: path(`M${o.L - 2000} ${o.F + 80} Q${o.C} ${o.F - 60} ${o.R + 2000} ${o.F + 80} V${o.F + 2000} H${o.L - 2000}Z`, '#C9C3D8', 9) + [...Array(12)].map((_, i) => ell(o.L + R0(i + 90) * (o.R - o.L), o.F + 140 + R0(i + 91) * 500, 60 + R0(i) * 60, 16 + R0(i) * 10, '#A8A0BC', 5)).join('') + `<g transform="translate(${o.C - 900} ${o.F + 40})"><path d="M0 0 V-260" stroke="${K}" stroke-width="10"/>` + path('M0 -260 L170 -220 L0 -170Z', '#FF5F5F', 7) + `</g>`,
   near: '' }),
};
/* v2: düzeltilmiş yerleşim (S içindeki eski tanımların yerine geçer) */
Object.assign(S, {
 salon: (o) => ({ light: 'warm',
   interior: 1, far: wall(o, '#8FD3C8', '#B8E6DE', '#6FB8AC', 'stripe') + win(o.C - 640, o.F - 920, 340, 380, 'day') + frame(o.C + 60, o.F - 900, 240, 190, 'pofi') + frame(o.C + 360, o.F - 860, 170, 140) + clock(o.C - 180, o.F - 820) + shelf(o.C + 560, o.F - 560, 380),
   mid: planks(o, '#D9A36A') + beam(o.C - 640, o.F - 540, 340) + rug(o.C, o.F + 330, 820, '#B38CFF') + shadowE(o.C, o.F, 420) + sofa(o.C, o.F - 10, '#FF8FA3') + shadowE(o.C - 600, o.F, 90) + lampFloor(o.C - 600, o.F) + plantPot(o.C + 640, o.F + 40, 1.1),
   near: toys(o.C - 520, o.F + 820) + books(o.C + 500, o.F + 830) }),
 mutfak: (o) => ({ light: 'day',
   interior: 1, far: wall(o, '#FFF4D6', '#FFE9B8', null, 'tile') + win(o.C - 260, o.F - 980, 340, 320, 'day') + hood(o.C + 470, o.F) + shelf(o.C - 760, o.F - 720, 360) + clock(o.C + 880, o.F - 900),
   mid: tiles(o, '#F2E2C8', '#E2CFAE') + beam(o.C - 260, o.F - 640, 340, .12) + shadowE(o.C - 480, o.F, 820) + counter(o.C - 1300, o.C + 300, o.F) + stove(o.C + 470, o.F) + shadowE(o.C + 900, o.F, 210) + fridge(o.C + 900, o.F) + `<g transform="translate(${o.C - 120} ${o.F - 400})">` + ell(0, 0, 90, 20, '#FFFFFF', 6) + circ(-30, -40, 30, '#FF6F61', 6) + circ(25, -36, 26, '#FFD23F', 6) + circ(-2, -70, 24, '#7ED957', 6) + `</g>`,
   near: rect(o.C - 600, o.F + 720, 160, 120, '#C98A4B', 14, 8) + circ(o.C - 560, o.F + 710, 26, '#FF6F61', 6) + circ(o.C - 500, o.F + 710, 26, '#FFD23F', 6) }),
 yatak: (o) => ({ light: 'night',
   interior: 1, far: wall(o, '#5A4B9C', '#3B3270', '#4A3D85', 'dots') + win(o.C + 300, o.F - 960, 340, 380, 'night') + frame(o.C - 470, o.F - 880, 220, 180, 'pofi') + shelf(o.C - 900, o.F - 620, 340) + `<g opacity=".9">${[0, 1, 2, 3, 4].map(i => `<path d="M${o.C - 700 + i * 300} ${o.F - 1080} l0 40" stroke="#FFE7A8" stroke-width="4"/>` + circ(o.C - 700 + i * 300, o.F - 1030, 14, ['#FFE14D', '#FF8FD0', '#7FE7FF', '#FFE14D', '#B38CFF'][i], 4)).join('')}</g>`,
   mid: planks(o, '#9C6A45') + beam(o.C + 300, o.F - 580, 340, .1) + rug(o.C, o.F + 330, 700, '#E86AA8') + shadowE(o.C - 150, o.F, 500) + bed(o.C - 150, o.F + 20) + shadowE(o.C + 940, o.F, 240) + wardrobe(o.C + 940, o.F) + `<g transform="translate(${o.C + 500} ${o.F})">` + rect(-90, -260, 180, 260, '#C98A4B', 10, 8) + path('M-70 -260 L70 -260 L40 -420 L-40 -420Z', '#FFE7A8', 8) + `<ellipse cx="0" cy="-340" rx="220" ry="200" fill="#FFE7A8" opacity=".18"/></g>`,
   near: `<g transform="translate(${o.C - 500} ${o.F + 830})">` + ell(0, -40, 110, 60, '#C9A0E8', 7) + circ(-60, -95, 34, '#C9A0E8', 7) + circ(60, -95, 34, '#C9A0E8', 7) + circ(-25, -60, 8, K, 0) + circ(25, -60, 8, K, 0) + `</g>` + books(o.C + 500, o.F + 840) }),
 sinif: (o) => ({ light: 'day',
   interior: 1, far: wall(o, '#FFE7B0', '#FFD98A', '#E8B86A', null) + `<g transform="translate(0 200)">` + board(o.C, o.F) + `</g>` + win(o.C - 1000, o.F - 920, 300, 360, 'day') + win(o.C + 720, o.F - 920, 300, 360, 'day') + clock(o.C + 640, o.F - 1050) + [...Array(7)].map((_, i) => `<path d="M${o.C - 900 + i * 300} ${o.F - 1120} Q${o.C - 750 + i * 300} ${o.F - 1060} ${o.C - 600 + i * 300} ${o.F - 1120}" fill="none" stroke="#FF6F91" stroke-width="5"/>` + path(`M${o.C - 780 + i * 300} ${o.F - 1090} l40 0 l-20 50z`, ['#5BC0FF', '#FFD23F', '#7ED957'][i % 3], 4)).join(''),
   mid: planks(o, '#C99A6A') + beam(o.C - 1000, o.F - 560, 300, .12) + shadowE(o.C - 760, o.F + 40, 180) + desk(o.C - 760, o.F + 40, '#5BC0FF') + shadowE(o.C + 760, o.F + 40, 180) + desk(o.C + 760, o.F + 40, '#FF6F91') + shadowE(o.C, o.F, 150) + rect(o.C - 130, o.F - 240, 260, 240, '#8A5A30', 10, 8) + rect(o.C - 60, o.F - 300, 120, 60, '#FF6F61', 10, 6) + circ(o.C + 80, o.F - 270, 28, '#FF5F5F', 5),
   near: books(o.C - 500, o.F + 840) + `<g transform="translate(${o.C + 500} ${o.F + 820})">` + circ(0, -60, 60, '#5BC0FF', 7) + `<path d="M-60 -60 H60 M0 -120 V0" stroke="#7ED957" stroke-width="10"/></g>` }),
 bahce: (o) => ({ light: 'day',
   far: sky(o, '#6EC6FF', '#CFF0FF') + sun(o.C + 700, o.F - 1250, 110) + cloud(o.C - 500, o.F - 1300, 1) + cloud(o.C + 200, o.F - 1450, .7) + hills(o, o.F - 200, '#8ED46F', 260, 1) + hills(o, o.F - 60, '#6CC25A', 180, 2) + house(o.C - 560, o.F - 30, 1.0),
   mid: fence(o, o.F + 10) + grass(o, o.F, '#7ED957', '#4FA845') + tree(o.C + 760, o.F + 40, 1.2) + bush(o.C - 1050, o.F + 60, 1) + flowers(o, o.F, 26),
   near: bush(o.C - 560, o.F + 880, 1.1) + flowers({ L: o.C + 450, R: o.C + 700 }, o.F + 560, 5) }),
 park: (o) => ({ light: 'day',
   far: sky(o, '#7FD0FF', '#E0F6FF') + sun(o.C - 800, o.F - 1300, 100) + cloud(o.C + 300, o.F - 1350, 1.1) + cloud(o.C - 300, o.F - 1500, .7) + hills(o, o.F - 160, '#9ADB7A', 220, 4) + [...Array(6)].map((_, i) => tree(o.L + 300 + i * 700, o.F - 120, .7, '#6CC25A')).join(''),
   mid: grass(o, o.F, '#8ED46F', '#58A84A') + `<path d="M${o.C - 200} ${o.F} Q${o.C} ${o.F + 400} ${o.C + 700} ${o.F + 1500} L${o.C + 1100} ${o.F + 1500} Q${o.C + 200} ${o.F + 400} ${o.C + 100} ${o.F}Z" fill="#F3D9A6"/>` + swing(o.C - 680, o.F + 60) + slide(o.C + 760, o.F + 60) + shadowE(o.C + 80, o.F + 40, 230) + bench(o.C + 80, o.F + 40) + flowers(o, o.F, 20),
   near: bush(o.C + 560, o.F + 880, 1.1, '#58A84A') }),
 orman: (o) => ({ light: 'warm',
   far: sky(o, '#A8E0B8', '#E8F8D8') + [...Array(10)].map((_, i) => pine(o.L + i * 380, o.F - 150, .9, '#5FA866')).join('') + `<g opacity=".25">${[...Array(4)].map((_, i) => `<path d="M${o.C - 700 + i * 400} ${o.F - 1600} L${o.C - 900 + i * 400} ${o.F} L${o.C - 700 + i * 400} ${o.F}Z" fill="#FFF6C8"/>`).join('')}</g>`,
   mid: grass(o, o.F, '#6FB85A', '#3E8E4A') + pine(o.C - 900, o.F + 40, 1.3) + pine(o.C + 900, o.F + 60, 1.4) + tree(o.C + 300, o.F + 20, 1, '#4FB050') + `<g transform="translate(${o.C - 120} ${o.F + 60})">` + rect(-16, -110, 32, 110, '#FFF3E0', 8, 6) + path('M-90 -100 Q0 -220 90 -100Z', '#E8505B', 7) + circ(-30, -140, 12, '#FFFFFF', 0) + circ(30, -130, 10, '#FFFFFF', 0) + `</g>` + flowers(o, o.F, 14),
   near: bush(o.C + 560, o.F + 900, 1.1, '#3E8E4A') + rock(o.C - 520, o.F + 860, 1, '#9C9C8A') }),
 plaj: (o) => ({ light: 'day',
   far: sky(o, '#4DB8FF', '#BDEBFF') + sun(o.C + 600, o.F - 1300, 120) + cloud(o.C - 600, o.F - 1250, .9) + sea(o, o.F - 260),
   mid: sand(o, o.F) + umbrella(o.C - 600, o.F + 80) + palm(o.C + 900, o.F + 40, 1.2) + `<g transform="translate(${o.C + 120} ${o.F + 80})">` + path('M-110 0 L110 0 L80 -120 L-80 -120Z', '#F3C77A', 7) + path('M-60 -120 L60 -120 L45 -200 L-45 -200Z', '#F3C77A', 7) + `<path d="M0 -200 V-270" stroke="${K}" stroke-width="6"/>` + path('M0 -270 L60 -250 L0 -230Z', '#FF6F61', 5) + `</g>`,
   near: shell(o.C - 520, o.F + 860) + `<path d="M${o.C + 440} ${o.F + 860} q30 -60 60 0 q30 -60 60 0" fill="none" stroke="#E0B060" stroke-width="14"/>` }),
 kis: (o) => ({ light: 'snow',
   far: sky(o, '#9FC4E8', '#E6F2FF') + hills(o, o.F - 220, '#FFFFFF', 280, 7) + [...Array(8)].map((_, i) => pine(o.L + 200 + i * 460, o.F - 150, .75, '#3E7B5A', true)).join('') + house(o.C - 760, o.F - 40, 1, '#C9A0E8') + path(`M${o.C - 1130} ${o.F - 560} L${o.C - 760} ${o.F - 900} L${o.C - 390} ${o.F - 560} Q${o.C - 760} ${o.F - 640} ${o.C - 1130} ${o.F - 560}Z`, '#FFFFFF', 7),
   mid: rect(o.L - 2000, o.F, o.R - o.L + 4000, 1600, '#F4F8FF', 0, 0) + `<path d="M${o.L - 2000} ${o.F} H${o.R + 2000}" stroke="${K}" stroke-width="8"/>` + [...Array(30)].map((_, i) => ell(o.L + R0(i + 80) * (o.R - o.L), o.F + 60 + R0(i + 81) * 600, 60, 10, '#DDE8F8', 0)).join('') + snowman(o.C + 480, o.F + 40) + pine(o.C - 1000, o.F + 60, 1.2, '#3E7B5A', true),
   near: ell(o.C - 520, o.F + 860, 150, 56, '#FFFFFF', 7) + ell(o.C + 520, o.F + 870, 140, 50, '#FFFFFF', 7) }),
 gece: (o) => ({ light: 'night',
   far: sky(o, '#0C1036', '#2E2F7A') + stars(o, 90, o.F - 1900, o.F - 400) + moon(o.C + 300, o.F - 900, 90) + hills(o, o.F - 180, '#24485A', 220, 9) + buildings({ L: o.C - 600, R: o.C + 1600, F: o.F - 160 }, o.F - 160, true),
   mid: grass(o, o.F, '#2E6A4A', '#1E4A36') + lampPost(o.C - 420, o.F + 40) + lampPost(o.C + 460, o.F + 40) + `<ellipse cx="${o.C - 420}" cy="${o.F + 60}" rx="260" ry="40" fill="#FFE7A8" opacity=".22"/><ellipse cx="${o.C + 460}" cy="${o.F + 60}" rx="260" ry="40" fill="#FFE7A8" opacity=".22"/>` + tree(o.C + 1100, o.F + 40, 1.1, '#2E7A4A'),
   near: bush(o.C - 540, o.F + 890, 1.0, '#24584A') }),
 sehir: (o) => ({ light: 'day',
   far: sky(o, '#8ED2FF', '#E8F7FF') + cloud(o.C - 300, o.F - 1450, 1) + buildings(o, o.F - 30, false),
   mid: rect(o.L - 2000, o.F + 540, o.R - o.L + 4000, 1200, '#C9D3E0', 0, 0) + road(o, o.F) + lampPost(o.C - 700, o.F + 60) + lampPost(o.C + 900, o.F + 60) + `<g transform="translate(${o.C - 20} ${o.F + 60})">` + rect(-80, -210, 160, 210, '#E8505B', 20, 8) + rect(-55, -185, 110, 70, '#FFF3E0', 10, 6) + `</g>` + bush(o.C - 1100, o.F + 60, .8),
   near: path(`M${o.C - 560} ${o.F + 880} L${o.C - 500} ${o.F + 720} L${o.C - 440} ${o.F + 880}Z`, '#FF8A3D', 7) + rect(o.C - 520, o.F + 780, 40, 26, '#FFFFFF', 0, 0) + path(`M${o.C + 440} ${o.F + 880} L${o.C + 500} ${o.F + 720} L${o.C + 560} ${o.F + 880}Z`, '#FF8A3D', 7) + rect(o.C + 480, o.F + 780, 40, 26, '#FFFFFF', 0, 0) }),
 uzay: (o) => ({ light: 'space',
   far: rect(o.L - 2000, o.F - 3000, o.R - o.L + 4000, 5000, '#07051C', 0, 0) + nebula(o.C - 500, o.F - 900, 900, 600, '#FF5FA2') + nebula(o.C + 700, o.F - 500, 1000, 650, '#5BC0FF') + nebula(o.C + 100, o.F - 1500, 700, 420, '#9B5DE5') + stars(o, 140, o.F - 2200, o.F + 600) + planet(o.C + 330, o.F - 900, 170, '#FFD08A', '#E8823A', '#FFE9B8') + planet(o.C - 420, o.F - 560, 90, '#9FE7FF', '#3F8FD8'),
   mid: path(`M${o.L - 2000} ${o.F + 80} Q${o.C} ${o.F - 60} ${o.R + 2000} ${o.F + 80} V${o.F + 2000} H${o.L - 2000}Z`, '#C9C3D8', 9) + [...Array(12)].map((_, i) => ell(o.L + R0(i + 90) * (o.R - o.L), o.F + 140 + R0(i + 91) * 500, 60 + R0(i) * 60, 16 + R0(i) * 10, '#A8A0BC', 5)).join('') + `<g transform="translate(${o.C - 900} ${o.F + 40})"><path d="M0 0 V-260" stroke="${K}" stroke-width="10"/>` + path('M0 -260 L170 -220 L0 -170Z', '#FF5F5F', 7) + `</g>`,
   near: rock(o.C - 520, o.F + 870, 1) + rock(o.C + 520, o.F + 880, .8) }),
});
const mounted = {};
function mount(name, o) { o = Object.assign({ F: 1450, L: -1600, R: 2800, C: 600 }, o); const s = S[name](o);
  const fg = el('g', { 'data-set': name }, $('setL')); fg.innerHTML = `<g class="far" data-p=".35">${s.far}</g><g class="mid">${s.mid}</g>`;
  const ng = el('g', { 'data-set': name }, $('near')); ng.innerHTML = `<g class="nr" data-p="1.18">${s.near}</g>`; fg.dataset.qaok = '1'; ng.dataset.qaok = '1';
  mounted[name] = { fg, ng, o, light: s.light, interior: !!s.interior }; fg.style.display = ng.style.display = 'none'; return mounted[name]; }
let cur = null;
function show(name) { if (cur === name) return; for (const k in mounted) { const on = k === name; mounted[k].fg.style.display = mounted[k].ng.style.display = on ? '' : 'none'; } cur = name; if (mounted[name]) LIGHT.set(mounted[name].light); }
function anim(t, cam) { const m = mounted[cur]; if (!m) return; const o = m.o;
  const far = m.fg.querySelector('.far'), nr = m.ng.querySelector('.nr');
  if (cam) { const dx = cam.cx - o.C, dy = cam.cy - (o.F + 200); if (!m.interior) far.setAttribute('transform', `translate(${dx * .65} ${dy * .3})`); nr.setAttribute('transform', `translate(${-dx * .18} ${-dy * .05})`); }
  m.fg.querySelectorAll('.cl').forEach((c, i) => c.setAttribute('transform', `translate(${+c.dataset.x + ((t * 14 + i * 400) % 3000) - 1500} ${c.dataset.y})`));
  m.fg.querySelectorAll('.tw').forEach((s, i) => s.setAttribute('opacity', .35 + .65 * Math.abs(Math.sin(t * (1 + (i % 5) * .4) + i))));
  m.fg.querySelectorAll('.wave').forEach((w, i) => w.setAttribute('transform', `translate(${((t * (30 + i * 12)) % 240) - 240} ${Math.sin(t * 1.4 + i) * 6})`));
  m.fg.querySelectorAll('.sw').forEach(w => w.setAttribute('transform', `translate(${w.dataset.x} ${w.dataset.y}) rotate(${Math.sin(t * 1.8) * 12})`)); }
return { build: (n, o) => S[n](Object.assign({ F: 1450, L: -1600, R: 2800, C: 600 }, o)), mount, show, anim, names: Object.keys(S), shade };
})();
const LIGHT = (() => { let g = null, mode = null;
 const M = { day: { tint: '#FFF4D6', ta: .10, bm: 'soft-light', topA: .18, vig: .25 }, warm: { tint: '#FFB866', ta: .16, bm: 'soft-light', topA: .22, vig: .32 },
  sunset: { tint: '#FF7A45', ta: .22, bm: 'soft-light', topA: .25, vig: .38 }, night: { tint: '#2A2F7A', ta: .32, bm: 'multiply', topA: .10, vig: .5 },
  space: { tint: '#3A1F7A', ta: .18, bm: 'soft-light', topA: .12, vig: .55 }, snow: { tint: '#CFE6FF', ta: .16, bm: 'soft-light', topA: .25, vig: .22 } };
 function init() { if (g) return; g = $('lightOv'); const W_ = +$('stage').getAttribute('width'), H_ = +$('stage').getAttribute('height');
  g.innerHTML = `<defs><radialGradient id="lvig" cx=".5" cy=".45" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0A0614" stop-opacity="1"/></radialGradient><linearGradient id="ltop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="lleak" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".9"/><stop offset=".4" stop-color="#FFF3C4" stop-opacity="0"/></linearGradient></defs>
   <rect class="tint" width="${W_}" height="${H_}"/><rect class="top" width="${W_}" height="${H_}" fill="url(#ltop)" style="mix-blend-mode:soft-light"/><rect class="leak" width="${W_}" height="${H_}" fill="url(#lleak)" style="mix-blend-mode:screen"/><rect class="vig" width="${W_}" height="${H_}" fill="url(#lvig)"/>`; }
 function set(m) { init(); mode = m; const p = M[m] || M.day; const tn = g.querySelector('.tint'); tn.setAttribute('fill', p.tint); tn.setAttribute('opacity', p.ta); tn.style.mixBlendMode = p.bm;
  g.querySelector('.top').setAttribute('opacity', p.topA); g.querySelector('.vig').setAttribute('opacity', p.vig); g.querySelector('.leak').setAttribute('opacity', m === 'night' || m === 'space' ? 0 : .22); }
 function anim(t) { if (!g) return; g.querySelector('.leak').setAttribute('transform', `translate(${Math.sin(t * .4) * 40} 0)`); }
 return { set, anim, init };
})();
```

## src/fxlib.js
```js
const FXL = (() => { const K = '#1B1B1F'; let root = null; const L = [];
 const R0 = i => { const x = Math.sin(i * 91.3 + 7.1) * 43758.5453; return x - Math.floor(x) };
 const DUR = { dust: .8, sparkle: .9, smoke: 2.2, splash: 1.0, confetti: 2.6, hearts: 1.8, ring: .55, speed: .6, zzz: 2.4, stars: 1.6, snow: 3 };
 function init(p) { root = el('g', {}, p || $('fx')); root.dataset.qaok = '1'; }
 function add(type, t0, x, y, o = {}) { if (!root) init(); const n = o.n || { dust: 7, sparkle: 8, smoke: 6, splash: 12, confetti: 26, hearts: 6, ring: 1, speed: 9, zzz: 3, stars: 4, snow: 60 }[type];
  const g = el('g', {}, root); const col = o.col; let h = '';
  for (let i = 0; i < n; i++) {
   if (type === 'dust' || type === 'smoke') h += `<circle r="10" fill="${col || (type === 'dust' ? '#F2E6D0' : '#E8EEF6')}" stroke="${K}" stroke-width="5"/>`;
   else if (type === 'sparkle' || type === 'stars') h += `<path d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7Z" fill="${col || ['#FFE14D', '#FFFFFF', '#7FE7FF'][i % 3]}" stroke="${K}" stroke-width="4"/>`;
   else if (type === 'splash') h += `<ellipse rx="11" ry="15" fill="${col || '#6CC8FF'}" stroke="${K}" stroke-width="4"/>`;
   else if (type === 'confetti') h += `<rect x="-10" y="-6" width="20" height="12" rx="3" fill="${['#FF5F8F', '#FFD23F', '#5BC0FF', '#7ED957', '#B38CFF'][i % 5]}"/>`;
   else if (type === 'hearts') h += `<path d="M0 14 C-34 -12 -16 -40 0 -20 C16 -40 34 -12 0 14Z" fill="${col || '#FF5F8F'}" stroke="${K}" stroke-width="5"/>`;
   else if (type === 'ring') h += `<ellipse rx="10" ry="4" fill="none" stroke="${col || '#FFFFFF'}" stroke-width="14"/>`;
   else if (type === 'speed') h += `<path stroke="${col || '#FFFFFF'}" stroke-width="8" stroke-linecap="round"/>`;
   else if (type === 'snow') h += `<circle r="${6 + (i % 4) * 3}" fill="#FFFFFF" opacity=".9"/>`;
   else if (type === 'zzz') h += `<text font-size="60" fill="#FFFFFF" stroke="${K}" stroke-width="8" paint-order="stroke">z</text>`; }
  g.innerHTML = h; L.push({ type, t0, x, y, o, g, dur: o.dur || DUR[type] }); }
 function draw(t) { for (const f of L) { const a = t - f.t0, k = a / f.dur, on = a >= 0 && k < 1; f.g.style.display = on ? '' : 'none'; if (!on) continue; const s = f.o.k || 1;
  [...f.g.children].forEach((e, i) => { const r1 = R0(i + f.t0 * 13), r2 = R0(i * 3 + f.t0 * 7);
   if (f.type === 'dust') { const dir = i % 2 ? 1 : -1; e.setAttribute('cx', f.x + dir * (40 + MK.ease.o4(k) * (120 + r1 * 120)) * s); e.setAttribute('cy', f.y - MK.ease.o4(k) * (20 + r2 * 60) * s); e.setAttribute('r', (18 + k * 34 + r1 * 10) * s); e.setAttribute('opacity', 1 - k); }
   else if (f.type === 'smoke') { const kk = ((k + i / f.g.children.length) % 1); e.setAttribute('cx', f.x + Math.sin(kk * 5 + i) * 30 * s); e.setAttribute('cy', f.y - kk * 320 * s); e.setAttribute('r', (16 + kk * 46) * s); e.setAttribute('opacity', (1 - kk) * .9 * Math.min(1, (1 - k) * 4)); }
   else if (f.type === 'sparkle') { const an = i / f.g.children.length * 6.283 + r1, d = MK.ease.o4(k) * (110 + r2 * 80) * s; e.setAttribute('transform', `translate(${f.x + Math.cos(an) * d} ${f.y + Math.sin(an) * d}) rotate(${a * 200}) scale(${Math.sin(k * Math.PI) * s})`); }
   else if (f.type === 'stars') { const an = a * 5 + i * 1.571; e.setAttribute('transform', `translate(${f.x + Math.cos(an) * 90 * s} ${f.y + Math.sin(an) * 26 * s}) scale(${.7 * s})`); e.setAttribute('opacity', Math.min(1, (1 - k) * 4)); }
   else if (f.type === 'splash') { const vx = (i - f.g.children.length / 2) * 38 * s, vy = -(420 + r1 * 260) * s; e.setAttribute('transform', `translate(${f.x + vx * a} ${f.y + vy * a + 1500 * s * a * a}) rotate(${vx * .1})`); e.setAttribute('opacity', 1 - k); }
   else if (f.type === 'confetti') { const x0 = f.x + (r1 - .5) * 900 * s, fall = a * (260 + r2 * 200); e.setAttribute('transform', `translate(${x0 + Math.sin(a * 3 + i) * 60} ${f.y - 300 * s * Math.max(0, 1 - a * 3) + fall}) rotate(${a * 300 * (r2 - .5) * 4}) scale(${s})`); e.setAttribute('opacity', Math.min(1, (1 - k) * 3)); }
   else if (f.type === 'hearts') { const kk = Math.min(1, k * 1.1 + i * .02); e.setAttribute('transform', `translate(${f.x + (r1 - .5) * 260 * s + Math.sin(a * 4 + i) * 20} ${f.y - kk * 360 * s}) scale(${Math.sin(kk * Math.PI) * 1.3 * s})`); }
   else if (f.type === 'ring') { e.setAttribute('cx', f.x); e.setAttribute('cy', f.y); e.setAttribute('rx', (20 + MK.ease.o4(k) * 260) * s); e.setAttribute('ry', (8 + MK.ease.o4(k) * 70) * s); e.setAttribute('opacity', 1 - k); e.setAttribute('stroke-width', 14 * (1 - k) + 2); }
   else if (f.type === 'speed') { const dir = f.o.dir || -1, y = f.y + (i - 4) * 46 * s, x = f.x + dir * (r1 * 120 + k * 200) * s, len = (120 + r2 * 140) * s * (1 - k); e.setAttribute('d', `M${x} ${y} L${x + dir * len} ${y}`); e.setAttribute('opacity', 1 - k); }
   else if (f.type === 'snow') { const sp = 120 + r2 * 160; e.setAttribute('cx', f.x + (r1 - .5) * 1800 + Math.sin(a * 1.5 + i) * 40); e.setAttribute('cy', f.y - 900 + ((r2 * 1600 + a * sp) % 1600)); }
   else if (f.type === 'zzz') { const kk = (a * .5 + i / 3) % 1; e.setAttribute('x', f.x + kk * 70 + i * 8); e.setAttribute('y', f.y - kk * 140); e.setAttribute('font-size', 40 + kk * 30); e.setAttribute('opacity', Math.sin(Math.PI * kk)); } }); } }
 return { init, add, draw };
})();
```