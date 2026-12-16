'use strict';
// ---------------------------------------------------------------------------
// pofi.js — Çizgi Atölye karakterleri Pip & Grim motorunda:
//   Pofi (turkuaz, iki göz, doktor önlüğü) ve Pıtır (pembe, tek göz, antenler) parlak top rig'i;
//   Fıstık / Mırmır / Dino orijinal SVG rig'lerinden alınmış poz görselleri (sprites/*.png).
//   Ayrıca klinik iç mekânı ve elektrik süpürgesi.
// ---------------------------------------------------------------------------
SPEC.pofi = { R: 112, body: ['#c8fff6', '#4fd6c4', '#2da594', '#17695e'], lid: '#3ec7b6', rim: 'rgba(210,255,250,.8)', hand: ['#a8f5ea', '#2fae9c'], arm: '#3ec7b6', cheek: 'rgba(255,143,163,.8)', mouthY: 0.4 };
SPEC.pitir = { R: 96, body: ['#ffe4f0', '#ff9ec4', '#f27baa', '#b8487a'], lid: '#ff9ec4', rim: 'rgba(255,225,240,.85)', hand: ['#ffd0e4', '#f27baa'], arm: '#ff9ec4', cheek: 'rgba(255,95,143,.55)', mouthY: 0.45 };
const INKP = '#1B1B1F';

// ------------------------------ sprites --------------------------------------
const SPR = {}; let _sprLeft = 0;
function loadSprites(dir, names, done) {
  _sprLeft = names.length;
  for (const n of names) { const im = new Image(); im.onload = () => { if (--_sprLeft === 0) done(); }; im.onerror = () => { console.error('sprite ' + n); if (--_sprLeft === 0) done(); }; im.src = dir + '/' + n + '.png'; SPR[n] = im; }
}
// (x,y) = ground contact (bottom centre); h = world height of the image
function drawSprite(n, x, y, h, o = {}) {
  const im = SPR[n]; if (!im || !im.width) return;
  const w = h * im.width / im.height;
  X.save(); X.translate(x, y); if (o.rot) { X.translate(0, -h * 0.5); X.rotate(o.rot); X.translate(0, h * 0.5); }
  X.scale((o.flip ? -1 : 1) * (o.sx || 1), o.sy || 1);
  if (o.alpha != null) X.globalAlpha *= o.alpha;
  X.drawImage(im, -w / 2, -h, w, h);
  // Pip&Grim parlaklığı: yumuşak tepe parlaması
  if (o.gloss === true) { const gx = -w * 0.18, gy = -h * (o.glossY || 0.8); withAlpha(0.35, () => ell(gx, gy, w * 0.13, h * 0.05, '#ffffff', 0, -0.5)); }
  X.restore();
}

// ------------------------------ ball rig (Pofi / Pıtır) -----------------------
// Pofi / Pıtır: ORİJİNAL rig görselleri (CizgiAtolye gf/sprites6.py), orijinal 2.5D dönüş sistemiyle:
//   gövde (P_body/T_body) + yalnız yüz (<ifade>[_oN]_f) + Pıtır arka (T_back). Dönüş açısı yaw (rad, 0 = kameraya, ±π/2 = profil,
//   π = arka): yüz küre üzerinde o tarafa kayar ve daralır, gövde çizgisinde kırpılır; göz bebekleri yüzle birlikte döner ve
//   ayrıca hedefe bakar. s.yaw verilmezse karakter bakış yönüne (lx) doğru döner. Kollar/eller/göz bebeği/antenler kodla.
const RIGS = {
  pofi: { pre: 'P_', cx: 401, base: 729, half: 221.5, arm: '#3EC7B6', ow: 40, iw: 22, hr: 26, hs: 9, sh: [[232, 530], [572, 530]], look: 16, eyeK: 0.95, noShrink: 1, front: 1, talkMap: { excited: 'happy', laugh: 'happy', shock: 'scared', confused: 'neutral', bored: 'neutral', sad: 'scared', bite: 'scared' }, body: [400, 500, 213, 222], faceR: 205,
    eyes: [{ c: [340, 440], r: [48, 60], p: [340, 442], pr: 21, g: [[347, 434, 6]], lid0: 374, lidF: 130 }, { c: [460, 432], r: [52, 66], p: [460, 434], pr: 23, g: [[468, 425, 7]], lid0: 360, lidF: 144 }], wide: 1.12,
    closedPath: [[295, 448, 340, 472, 385, 448], [410, 440, 460, 466, 510, 440]],
    X: { neutral: { lid: .12 }, shock: { wide: 1 }, determined: { lid: .38 }, confused: { lid: .15 }, bored: { lid: .52 }, happy: {}, scared: { wide: 1 }, strain: { closed: 1 }, bite: { wide: 1 }, sad: { lid: .42 }, laugh: {}, excited: {} } },
  pitir: { pre: 'T_', cx: 400, base: 727, half: 219, arm: '#FF9EC4', ow: 36, iw: 19, hr: 21, hs: 8, sh: [[212, 550], [588, 550]], look: 22, noShrink: 1, talkMap: { laugh: 'happy', neutral: 'excited' }, body: [400, 525, 212, 195], faceR: 205, ant: 1,
    eyes: [{ c: [400, 475], r: [80, 88], p: [400, 480], pr: 36, g: [[412, 466, 11], [388, 494, 6]], lid0: 386, lidF: 176 }], wide: 1.1,
    closedPath: [[335, 485, 400, 528, 465, 485]],
    X: { excited: {}, determined: { lid: .35 }, happy: {}, scared: { wide: 1 }, shock: { wide: 1 }, confused: { lid: .18 }, laugh: {}, neutral: { lid: .1 } } },
};
// Göz kapağı tuvali: yüz sprite'ının göz beyazı pikselleri (göz merkezine yakın, açık renk) maske olur,
// gövde renginde üstten ışıklı degrade ile boyanır. Sprite başına bir kez hesaplanır.
const _LID = {};
function lidCanvas(id, key) {
  if (key in _LID) return _LID[key];
  const G = RIGS[id], im = SPR[key]; if (!im || !im.width) return null;
  let out = null;
  try {
    const cv = document.createElement('canvas'); cv.width = cv.height = 800; const c = cv.getContext('2d'); c.drawImage(im, 0, 0, 800, 800);
    const d = c.getImageData(0, 0, 800, 800), a = d.data, M = new Uint8Array(800 * 800), cen = [];
    // her göz için: merkeze en yakın beyaz pikselden başlayıp sadece BAĞLI beyaz pikselleri doldur (ağız/diğer göz karışmaz)
    const wh = i => { const o = i * 4; return a[o + 3] > 200 && a[o] > 200 && a[o + 1] > 200 && a[o + 2] > 190; };
    for (const e of G.eyes) { let seed = -1;
      for (let rr = 0; rr < 40 && seed < 0; rr += 2) for (let dy = -rr; dy <= rr && seed < 0; dy += 2) for (let dx = -rr; dx <= rr; dx += 2) { const i = (e.c[1] + dy) * 800 + e.c[0] + dx; if (wh(i)) { seed = i; break; } }
      if (seed < 0) { cen.push(null); continue; }
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0; const st = [seed]; M[seed] = 1;
      while (st.length) { const i = st.pop(), x = i % 800, y = (i / 800) | 0; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (const j of [i - 1, i + 1, i - 800, i + 800]) if (j > 0 && j < 640000 && !M[j] && wh(j)) { M[j] = 1; st.push(j); } }
      cen.push(n > 200 && x1 - x0 < 300 ? [(x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2] : null); }
    // 2 px genişlet: kenar yumuşatma pikselleri de örtülsün (siyah çerçeve kalır)
    const D = new Uint8Array(M); for (let it = 0; it < 2; it++) { const S = new Uint8Array(D); for (let y = 1; y < 799; y++) for (let x = 1; x < 799; x++) { const i = y * 800 + x; if (!S[i] && (S[i - 1] || S[i + 1] || S[i - 800] || S[i + 800])) { const o = i * 4; if (a[o] + a[o + 1] + a[o + 2] > 240) D[i] = 1; } } M.set(D); }
    const sp = SPEC[id]; c.clearRect(0, 0, 800, 800); const id2 = c.createImageData(800, 800), b = id2.data;
    for (let i = 0; i < M.length; i++) if (M[i]) b[i * 4 + 3] = 255; c.putImageData(id2, 0, 0);
    // source-in TEK dolgu ile (ayrı dolgular birbirini siler): tüm gözleri kapsayan dikey degrade
    let ya = 1e9, yb = -1e9; cen.forEach(m => { if (m) { ya = Math.min(ya, m[1] - m[3]); yb = Math.max(yb, m[1] + m[3]); } });
    c.globalCompositeOperation = 'source-in'; if (ya < yb) { const g = c.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, sp.lid); g.addColorStop(0.55, sp.body[1]); g.addColorStop(1, sp.body[2]); c.fillStyle = g; c.fillRect(0, 0, 800, 800); }
    out = { cv, cen };
  } catch (err) { out = null; }
  return (_LID[key] = out);
}
function drawBall(id, t, s) {
  if (!s || s.hidden) return;
  const G = RIGS[id], R = s.R, k = R / G.half;
  const L = (px, py) => [(px - G.cx) * k, (py - G.base) * k + R];   // görsel pikseli → gövde merkezli yerel
  const tl = CHARS[id].exprTL; let nm = 'neutral'; const tq = Math.round(t * FPS) / FPS + 1e-6; for (const [ti, n] of tl) if (tq >= ti) nm = n;
  if (!G.X[nm]) nm = 'neutral';
  // yukarı bakarken ağır kapaklı ifade göz bebeğini örter → kapaksız eşdeğerine geç (göz teması kaybolmasın)
  if ((G.X[nm].lid || 0) > 0.2 && (s.ly || 0) < -0.3) nm = G.pre === 'P_' ? 'neutral' : 'excited';
  let xo = G.X[nm];
  X.save(); X.translate(s.x, s.y);
  const sqx = (s.sx || 1) * (1 + s.q * 0.85), sqy = (s.sy || 1) * (1 - s.q);
  X.scale(sqx, sqy); X.translate(0, -R); X.rotate(s.rot || 0);
  if (s.st) { X.rotate(s.dir); X.scale(1 + s.st, 1 / (1 + s.st)); X.rotate(-s.dir); }
  // kollar (gövdenin arkasında, rig'deki gibi: siyah kontur + renkli iç)
  const hands = s.hands || [[-1.05, 0.45], [1.05, 0.45]];
  const hp = hands.map(([hx, hy]) => [(hx + s.drag[0] * 0.6) * R, (hy + s.drag[1] * 0.6) * R]);
  let th = s.yaw != null ? s.yaw : G.front ? 0 : clamp((s.lx || 0) / 0.6, -1, 1) * 0.28;   // Pofi: eski motordaki gibi yüz hep karşıda th = Math.atan2(Math.sin(th), Math.cos(th));
  const cth = Math.cos(th), back = cth < 0, Rb = G.body[2] * k;
  const yawX = x => { const ph = Math.asin(clamp(x / Rb, -1, 1)); return Rb * Math.sin(ph + th); };
  for (let i = 0; i < 2; i++) { let [ax, ay] = L(G.sh[i][0], G.sh[i][1]); ax = yawX(ax); const [bx, by] = hp[i]; const mx = (ax + bx) / 2 + (i ? 30 : -30) * k, my = (ay + by) / 2 + 30 * k;
    for (const [c, w] of [[INKP, G.ow * k], [G.arm, G.iw * k]]) { X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, bx, by); X.strokeStyle = c; X.lineWidth = w; X.lineCap = 'round'; X.stroke(); } }
  // Pıtır antenleri (gövdenin arkasında, dönüşle küre üzerinde kayar; arka görünümde görselin içinde)
  if (G.ant && !back) { const aw = Math.sin(t * 3.2) * 0.12; for (const ph0 of [-0.67, 0.67]) { const bx = 89 * k * Math.sin(ph0 + th), tx = 173 * k * Math.sin(ph0 + th) + aw * 40 * k * Math.sign(ph0), by = L(0, 348)[1], ty = L(0, 236)[1];
    line(bx, by, tx, ty, INKP, 12 * k); circ(tx, ty - 4 * k, 25 * k, '#FF6FA3', 10 * k, INKP); circ(tx - 8 * k, ty - 12 * k, 7 * k, 'rgba(255,255,255,.8)', 0); } }
  // gövde (arkası dönükse Pıtır'ın arka görseli)
  const bim = SPR[back && G.ant ? 'T_back' : G.pre + 'body']; if (bim && bim.width) X.drawImage(bim, -G.cx * k, -G.base * k + R, 800 * k, 800 * k);
  // yüz: küre üzerinde dönüş yönüne kayar + daralır, gövde içinde kırpılır
  if (s.talk != null && !SPR[G.pre + nm + '_o' + s.talk + '_f'] && G.talkMap && G.talkMap[nm]) nm = G.talkMap[nm];   // konuşurken ağız hep oynar
  let key = G.pre + nm; const talkOK = s.talk == null || !!SPR[key + '_o' + s.talk + '_f']; if (s.talk != null && talkOK) key = key + '_o' + s.talk; key += '_f';
  xo = G.X[nm] || xo;
  const faceOn = !back && cth > 0.04;
  if (faceOn) { X.save(); const [bcx, bcy] = L(G.body[0], G.body[1]); X.beginPath(); X.ellipse(bcx, bcy, G.body[2] * k * 0.97, G.body[3] * k * 0.97, 0, 0, TAU); X.clip();
    X.translate(G.faceR * k * Math.sin(th), 0); X.scale(Math.max(0.05, cth), 1);
    const im = SPR[key]; if (im && im.width) X.drawImage(im, -G.cx * k, -G.base * k + R, 800 * k, 800 * k);
  // gözbebekleri (bakış yönü) + göz kırpma
  const wide = xo.wide ? G.wide : 1, lid = xo.lid || 0;
  // göz geometrisi sprite'ın gerçek göz beyazından okunur (her ifadede göz bebeği tam göz çukurunun ortasında, kapak tam oturur)
  const LC = lidCanvas(id, key), EE = G.eyes.map((e, i) => { const m = LC && LC.cen[i]; return m ? Object.assign({}, e, { c: [m[0], m[1]], p: [m[0] + e.p[0] - e.c[0], m[1] + e.p[1] - e.c[1]], r: [m[2] / wide, m[3] / wide] }) : e; });
  if (!xo.closed) for (const e of EE) {
    const [ex, ey] = L(e.c[0], e.c[1]);
    if (s.blink > 0.5) {
      // göz kapağı: sprite'ın KENDİ göz beyazı maskesiyle boyanır → kapak tam göz çukuruna oturur, gövdeye bağlı görünür
      const lc = lidCanvas(id, key); if (lc) { X.drawImage(lc.cv, -G.cx * k, -G.base * k + R, 800 * k, 800 * k); }
      else { X.save(); X.beginPath(); X.ellipse(ex, ey, (e.r[0] * wide - 2) * k, (e.r[1] * wide - 2) * k, 0, 0, TAU); X.fillStyle = G.arm; X.fill(); X.restore(); }
      continue;
    }
    X.save(); X.beginPath(); X.ellipse(ex, ey, (e.r[0] - 5) * k * wide, (e.r[1] - 5) * k * wide, 0, 0, TAU); X.clip();
    const ly0 = L(0, e.lid0 + lid * e.lidF)[1]; if (lid > 0.02) { X.beginPath(); X.rect(-999, ly0 + 6 * k, 1998, 999); X.clip(); }
    const [px0, py0] = L(e.p[0], e.p[1]), ps = xo.wide && !G.noShrink ? 0.62 : 1;   // noShrink: göz bebeği boyutu hiçbir ifadede değişmez
    // göz bebeği: iki gözde AYNI kayma (paralel bakış, şaşı durmaz); en küçük gözün boş alanına göre yatay %60, dikey %40
    const pr = e.pr * (G.pupK || 1) * k * ps * wide; let dx, dy;
    { let mx = 1e9, my = 1e9; for (const f of EE) { const fr = f.pr * (G.pupK || 1) * k * ps * wide; mx = Math.min(mx, (f.r[0] * wide - 6) * k - fr); my = Math.min(my, (f.r[1] * wide - 6) * k - fr); } mx = Math.max(1, mx); my = Math.max(1, my);
      dx = clamp(s.lx || 0, -1, 1) * 0.6 * mx; dy = clamp(s.ly || 0, -1, 1) * 0.4 * my;
      // Pofi: iki gözde aynı, belirgin kayma (göz teması okunur), kenara yapışmaz
      if (G.eyeK) { const n = Math.hypot(s.lx || 0, s.ly || 0), f = n > 0.01 ? Math.min(1, n * 1.6) / n : 0; dx = (s.lx || 0) * f * G.eyeK * mx; dy = (s.ly || 0) * f * G.eyeK * 0.55 * my; } const m = Math.hypot(dx / mx, dy / my); if (!G.eyeK && m > 0.6) { dx *= 0.6 / m; dy *= 0.6 / m; } }
    const ox = px0 + (px0 - ex) * (wide - 1) + dx, oy = py0 + (py0 - ey) * (wide - 1) + dy;
    if (e === EE[0]) { const W_ = window.__eye || (window.__eye = {}); W_[id] = { t, nm, talkOK, travel: Math.hypot(dx / Math.max(1, (e.r[0] * wide - 6) * k - pr), dy / Math.max(1, (e.r[1] * wide - 6) * k - pr)), want: Math.hypot(s.lx || 0, s.ly || 0), lidHide: lid > 0.02 && oy - pr * 0.3 < ly0 + 6 * k, px: dx / Math.max(1, (e.r[0] * wide - 6) * k - pr), py: dy / Math.max(1, (e.r[1] * wide - 6) * k - pr) }; }
    circ(ox, oy, pr, INKP, 0);
    { const pk = G.pupK || 1; for (const [gx, gy, gr] of e.g) circ(ox + (gx - e.p[0]) * k * ps * pk, oy + (gy - e.p[1]) * k * ps * pk, gr * k * ps * pk, "#ffffff", 0); }
    X.restore();
  }
  if (!xo.closed && s.blink > 0.5) { const lc = lidCanvas(id, key); G.closedPath.forEach((c, ci) => { const m = lc && lc.cen[ci], e = G.eyes[ci], ox_ = m ? m[0] - e.c[0] : 0, oy_ = m ? m[1] - e.c[1] : 0, sc = m ? m[2] / e.r[0] : 1, cx_ = c[2], cy_ = e.c[1];
    const P = (x, y) => L(e.c[0] + ox_ + (x - e.c[0]) * sc, e.c[1] + oy_ + (y - e.c[1]) * sc); const [x0, y0] = P(c[0], c[1]), [x1, y1] = P(c[2], c[3]), [x2, y2] = P(c[4], c[5]); X.beginPath(); X.moveTo(x0, y0); X.quadraticCurveTo(x1, y1, x2, y2); sty(null, 12 * k, INKP); X.stroke(); }); }
  X.restore(); }
  if (s.soot) { X.save(); X.beginPath(); X.arc(0, 0, R * 0.97, 0, TAU); X.clip(); withAlpha(s.soot * 0.8, () => { for (let i = 0; i < 6; i++) { const yy = Math.cos(i * 1.7) * R * 0.5; if (Math.abs(yy + R * 0.25) < R * 0.18 && i % 2) continue; ell(Math.sin(i * 2.3) * R * 0.62, yy + R * 0.35, R * 0.2, R * 0.12, '#2a2228', 0, i); } }); X.restore(); }
  if (s.hold) s.hold(hp, R);
  for (const [hx, hy] of hp) circ(hx, hy, G.hr * k, G.arm, G.hs * k, INKP);
  if (s.front) s.front(R, hp);
  if (s.dizzy) for (let i = 0; i < 4; i++) { const a = t * 5 + i * TAU / 4; withAlpha(s.dizzy, () => star(Math.cos(a) * R * 0.85, -R * 1.25 + Math.sin(a) * R * 0.22, R * 0.14, '#ffe14a', 4, a)); }
  X.restore();
}

// ------------------------------ klinik (iç mekân, yandan) ----------------------
const CLN = { floor: 1600, table: { x0: 700, x1: 1100, top: 1420 }, cab: { x0: 1150, x1: 1450, top: 760, bot: 1200 }, lamp: { x: 860, y: 640 }, win: { x0: 230, x1: 560, y0: 620, y1: 1000 }, door: { x0: 1900, x1: 2180, top: 1000 } };
function clinicBack(t, cam, lampSwing = 0) {
  X.fillStyle = lgrad(0, -400, 0, 1600, ['#d8f6ef', '#bfeadf']); X.fillRect(-900, -900, 4200, 2500);
  for (let x = -900; x < 3300; x += 110) { X.fillStyle = 'rgba(255,255,255,.22)'; X.fillRect(x, -900, 48, 2150); }
  // fayans alt duvar
  X.fillStyle = lgrad(0, 1250, 0, 1600, ['#ffffff', '#e4f2f6']); X.fillRect(-900, 1250, 4200, 350);
  for (let x = -900; x < 3300; x += 80) line(x, 1250, x, 1600, 'rgba(150,190,200,.45)', 3);
  for (let y = 1330; y < 1600; y += 80) line(-900, y, 3300, y, 'rgba(150,190,200,.45)', 3);
  rr(-900, 1236, 4200, 20, 6, '#4fb8a6', 6);
  // pencere
  const w = CLN.win;
  rr(w.x0 - 24, w.y0 - 24, w.x1 - w.x0 + 48, w.y1 - w.y0 + 48, 16, '#ffffff', 7);
  X.save(); X.beginPath(); X.rect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0); X.clip();
  X.fillStyle = lgrad(0, w.y0, 0, w.y1, ['#5db8f5', '#cdeeff']); X.fillRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0);
  for (let i = 0; i < 2; i++) cloud(w.x0 + ((i * 220 + t * 14) % 480) - 60, w.y0 + 90 + i * 90, 0.5);
  ell(400, w.y1 + 60, 300, 130, '#7fd068', 0); bgTree(470, w.y1 + 10, 0.5, '#5fb84f');
  X.restore();
  line((w.x0 + w.x1) / 2, w.y0, (w.x0 + w.x1) / 2, w.y1, '#ffffff', 14); X.strokeStyle = OL; X.lineWidth = 6; X.strokeRect(w.x0, w.y0, w.x1 - w.x0, w.y1 - w.y0);
  for (const sg of [-1, 1]) { const cx = sg < 0 ? w.x0 - 30 : w.x1 + 30; X.beginPath(); X.moveTo(cx - 55, w.y0 - 50); X.lineTo(cx + 55, w.y0 - 50); X.quadraticCurveTo(cx + 20 + Math.sin(t * 1.3) * 5, w.y0 + 220, cx + 45, w.y1 + 30); X.lineTo(cx - 45, w.y1 + 30); X.quadraticCurveTo(cx - 20, w.y0 + 200, cx - 55, w.y0 - 50); sty(lgrad(cx - 55, 0, cx + 55, 0, ['#ff8fa3', '#ffb3c1', '#e8737f']), 6); X.fill(); X.stroke(); }
  rr(w.x0 - 110, w.y0 - 70, w.x1 - w.x0 + 220, 22, 10, '#b07a4a', 6);
  // göz tablosu
  rr(650, 560, 170, 250, 10, '#ffffff', 6); rr(650, 560, 170, 40, 10, '#e8413c', 6);
  [[0, 42], [1, 30], [2, 22], [3, 16]].forEach(([i, fs]) => { for (let k = 0; k <= i; k++) rr(735 - (i + 1) * fs * 0.7 + k * fs * 1.4, 625 + i * 44, fs, fs * 0.9, 3, '#2a1420', 0); });
  // saat
  circ(1060, 560, 62, '#ffffff', 7); line(1060, 560, 1060 + Math.cos(t * 0.5 - 1.6) * 40, 560 + Math.sin(t * 0.5 - 1.6) * 40, OL, 6); line(1060, 560, 1088, 572, OL, 6); circ(1060, 560, 7, OL, 0);
  // poster: diş
  rr(1560, 700, 170, 200, 12, '#fff4d6', 6); X.save(); X.translate(1645, 800); X.beginPath(); X.moveTo(-40, -40); X.quadraticCurveTo(0, -60, 40, -40); X.quadraticCurveTo(52, 10, 28, 55); X.lineTo(10, 20); X.lineTo(-10, 20); X.lineTo(-28, 55); X.quadraticCurveTo(-52, 10, -40, -40); sty('#ffffff', 6); X.fill(); X.stroke(); ell(-14, -10, 5, 7, OL, 0); ell(14, -10, 5, 7, OL, 0); X.beginPath(); X.arc(0, 4, 12, 0.2, Math.PI - 0.2); sty(null, 4); X.stroke(); X.restore();
  // ilaç dolabı (üstünde Mırmır)
  const c = CLN.cab;
  rr(c.x0, c.top, c.x1 - c.x0, c.bot - c.top, 14, lgrad(0, c.top, 0, c.bot, ['#ffffff', '#e2e8ec']), 7);
  for (const k of [0, 1]) { const x0 = c.x0 + 22 + k * (c.x1 - c.x0 - 44) / 2, x1 = x0 + (c.x1 - c.x0 - 44) / 2 - 10; rr(x0, c.top + 30, x1 - x0, c.bot - c.top - 60, 8, 'rgba(190,230,245,.85)', 5);
    for (let r = 0; r < 3; r++) { const yy = c.top + 140 + r * 120; line(x0 + 6, yy, x1 - 6, yy, '#9ab', 4); for (let b = 0; b < 3; b++) rr(x0 + 18 + b * 46, yy - 60, 30, 58, 8, ['#e8413c', '#3dd66b', '#ffd23f', '#3b7fe0', '#ff8fa3'][(r + b + k) % 5], 4); } }
  rr(c.x0 - 14, c.top - 18, c.x1 - c.x0 + 28, 26, 8, '#c9ced8', 6);
  X.save(); X.translate((c.x0 + c.x1) / 2, c.top - 70); rr(-32, -32, 64, 64, 10, '#ffffff', 5); rr(-10, -24, 20, 48, 3, '#e8413c', 0); rr(-24, -10, 48, 20, 3, '#e8413c', 0); X.restore();
  // kapı (bahçeye açılır)
  const d = CLN.door;
  X.fillStyle = lgrad(0, d.top, 0, 1600, ['#8fd8ff', '#d6f4ff']); X.fillRect(d.x0, d.top, d.x1 - d.x0, 1600 - d.top);
  X.save(); X.beginPath(); X.rect(d.x0, d.top, d.x1 - d.x0, 1600 - d.top); X.clip(); ell(2040, 1640, 420, 200, '#7fd068', 0); bgTree(2120, 1500, 0.6, '#5fb84f'); for (let x = d.x0; x < d.x1; x += 50) poly([x, 1520, x, 1440, x + 16, 1424, x + 32, 1440, x + 32, 1520], '#fff', 4); X.restore();
  X.strokeStyle = OL; X.lineWidth = 7; X.strokeRect(d.x0, d.top, d.x1 - d.x0, 1600 - d.top);
  poly([d.x1, d.top, d.x1 + 110, d.top - 30, d.x1 + 110, 1630, d.x1, 1600], lgrad(d.x1, 0, d.x1 + 110, 0, ['#4fb8a6', '#7ad8c6']), 7); circ(d.x1 + 80, 1320, 11, '#ffd24a', 4);
  // tavan lambası (sallanabilir)
  const L = CLN.lamp; X.save(); X.translate(L.x, -400); X.rotate(lampSwing);
  line(0, 0, 0, L.y + 400 - 60, OL, 6);
  X.beginPath(); X.moveTo(-110, L.y + 400); X.quadraticCurveTo(0, L.y + 400 - 150, 110, L.y + 400); X.closePath(); sty(lgrad(0, L.y + 250, 0, L.y + 400, ['#ffe58a', '#f0a830']), 7); X.fill(); X.stroke();
  ell(0, L.y + 404, 40, 18, '#fff8d0', 5); X.restore();
  // zemin
  X.fillStyle = lgrad(0, 1600, 0, 2600, ['#e6f6fb', '#b9e0ec', '#9ccfe0']); X.fillRect(-900, 1600, 4200, 1100);
  for (let i = -10; i < 40; i++) { X.fillStyle = i % 2 ? 'rgba(255,255,255,.35)' : 'rgba(120,180,200,.12)'; X.beginPath(); const x = i * 160; X.moveTo(x, 1600); X.lineTo(x + 160, 1600); X.lineTo(x + 160 + 260, 2600); X.lineTo(x + 260, 2600); X.fill(); }
  line(-900, 1602, 3300, 1602, OL, 6);
  // muayene masası
  const tb = CLN.table;
  for (const x of [tb.x0 + 40, tb.x1 - 40]) { rr(x - 14, tb.top + 40, 28, 1600 - tb.top - 40, 8, lgrad(x - 14, 0, x + 14, 0, ['#b8c2cc', '#8c99a6']), 6); }
  rr(tb.x0 + 30, 1540, tb.x1 - tb.x0 - 60, 22, 8, '#c9ced8', 5);
  rr(tb.x0, tb.top, tb.x1 - tb.x0, 48, 18, lgrad(0, tb.top, 0, tb.top + 48, ['#9ff0e0', '#3ea894']), 7);
  rr(tb.x0 + 60, tb.top - 10, tb.x1 - tb.x0 - 200, 16, 8, '#ffffff', 5);
  ell(tb.x0 + 110, tb.top + 12, 60, 8, 'rgba(255,255,255,.5)', 0);
  // saksı bitkisi
  plant(110, 1600, 1.0);
}
function clinicFront(t, cam) {
  // ön plan: alet arabası (paralaks 1.2) — ekranın altı boş kalmasın
  parallax(cam, 1.2, () => {
    rr(-260, 1900, 380, 26, 10, '#dfe7ee', 6); rr(-250, 2060, 360, 26, 10, '#dfe7ee', 6);
    line(-240, 1910, -240, 2240, '#8c99a6', 12); line(100, 1910, 100, 2240, '#8c99a6', 12);
    rr(-200, 1820, 70, 80, 10, 'rgba(200,240,255,.8)', 5); circ(-30, 1870, 32, '#f6f0e0', 5); rr(30, 1856, 70, 20, 8, '#e8413c', 4);
    for (const ox of [1400, 2600]) { rr(ox - 260, 1900, 380, 26, 10, '#dfe7ee', 6); line(ox - 240, 1910, ox - 240, 2240, '#8c99a6', 12); line(ox + 100, 1910, ox + 100, 2240, '#8c99a6', 12); rr(ox - 200, 1820, 70, 80, 10, 'rgba(200,240,255,.8)', 5); circ(ox - 30, 1870, 32, '#f6f0e0', 5); }
    for (const [x, sc] of [[560, 1.5], [2000, 1.4]]) plant(x, 2260, sc);
    for (let i = 0; i < 6; i++) { const x = 300 + i * 420; rr(x, 2180, 110, 90, 14, lgrad(x, 2180, x, 2270, ['#ffd27a', '#f0a830']), 6); rr(x + 10, 2160, 90, 26, 8, '#e8413c', 5); }
  });
}

// ------------------------------ elektrik süpürgesi -------------------------------
// (x,gy) gövde tabanı; k şişme; broke patlamış
function vacuumBody(x, gy, k = 1, broke = false, t = 0, on = false) {
  X.save(); X.translate(x, gy);
  ell(0, 6, 150, 20, 'rgba(0,0,0,.18)', 0);
  if (!broke) {
    X.scale(k, 1 + (k - 1) * 1.2);
    rr(-125, -175, 250, 160, 70, lgrad(0, -175, 0, -15, ['#ff8a80', '#e8413c', '#b02a26']), 8);
    ell(-50, -135, 50, 16, 'rgba(255,255,255,.5)', 0, -0.1);
    rr(-80, -205, 130, 44, 16, '#3a3f52', 7); circ(70, -110, 16, on ? '#3dd66b' : '#ffd23f', 5);
  } else {
    poly([-125, -15, -125, -95, -95, -72, -70, -125, -35, -82, 0, -140, 35, -82, 70, -120, 95, -70, 125, -100, 125, -15], lgrad(0, -140, 0, -15, ['#e8413c', '#7a1a18']), 8);
    withAlpha(0.6, () => { for (let i = 0; i < 4; i++) ell(-70 + i * 45, -60, 26, 16, '#2a2228', 0, i); });
  }
  for (const sx of [-80, 80]) { circ(sx, -10, 28, '#3a3f52', 7); circ(sx, -10, 9, '#8c99a6', 0); }
  X.restore();
}
// hortum: gövde ağzından (ax,ay) ele (bx,by)
function vacuumHose(ax, ay, bx, by, sag = 160) {
  const mx = (ax + bx) / 2, my = Math.max(ay, by) + sag;
  for (const [c, w] of [[OL, 34], ['#3b7fe0', 22]]) { X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, bx, by); X.strokeStyle = c; X.lineWidth = w; X.lineCap = 'round'; X.stroke(); }
  X.setLineDash([10, 16]); X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, bx, by); X.strokeStyle = '#8fc0ff'; X.lineWidth = 5; X.stroke(); X.setLineDash([]);
}
function vacuumNozzle(x, y, ang, s = 1) {
  X.save(); X.translate(x, y); X.rotate(ang); X.scale(s, s);
  poly([-20, -20, 90, -40, 90, 40, -20, 20], lgrad(0, -40, 0, 40, ['#ff8a80', '#e8413c', '#b02a26']), 7);
  rr(82, -46, 22, 92, 8, '#5a6070', 6); X.restore();
}
function duckToy(x, y, s = 1, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  ell(0, 10, 46, 32, rgrad(0, 10, 46, ['#fff7b0', '#ffd23f', '#e0a400']), 6); ell(-18, -26, 24, 24, rgrad(-18, -26, 24, ['#fff7b0', '#ffd23f', '#e0a400']), 6);
  poly([-40, -28, -66, -20, -40, -12], '#ff8a1a', 5); ell(-24, -32, 5, 6, OL, 0); ell(-26, -34, 2, 2, '#fff', 0);
  X.beginPath(); X.moveTo(8, 0); X.quadraticCurveTo(30, -14, 40, 6); sty(null, 5); X.stroke();
  ell(-8, -2, 12, 6, 'rgba(255,255,255,.6)', 0, -0.3);
  X.restore();
}
function featherProp(x, y, rot, s = 1) {
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(-36, -80, -10, -170); X.quadraticCurveTo(36, -100, 0, 0); sty(lgrad(0, -170, 0, 0, ['#ffd0dc', '#ff8fa3']), 5); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(-8, -80, -10, -170); sty(null, 3); X.stroke();
  X.restore();
}
function chestpiece(x, y, s = 1) { circ(x, y, 24 * s, '#c9ced8', 6 * s); circ(x, y, 12 * s, '#8c99a6', 0); ell(x - 8 * s, y - 8 * s, 7 * s, 4 * s, 'rgba(255,255,255,.7)', 0); }
