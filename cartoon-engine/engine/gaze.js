'use strict';
// ---------------------------------------------------------------------------
// gaze.js — tekrar kullanılabilir bakış + duygu sistemi (Pofi/Pıtır bölümleri)
//   makeLook(LOOK, headOf): her karakterin bakış hedefi = o anki GERÇEK konum (headOf).
//     lead: göz eylemden önce davranır (atış/konuşma başlamadan hedefe döner),
//     glide: hedef değişince 0.26 sn yumuşak geçiş (ani sıçrama yok), iki göz aynı hedef.
//   EMO: hikâyedeki duygu adı → rig'de var olan yüz (yeni yüz çizilmez, kimlik korunur).
// ---------------------------------------------------------------------------
function makeLook(LOOK, headOf, lead = 0.12, glide = 0.26) {
  return function lookAt(w, t) {
    const L = LOOK[w], tt = t + lead; let i = 0; for (let j = 0; j < L.length; j++) if (tt >= L[j][0]) i = j;
    const cur = headOf(L[i][1], t); if (i === 0) return cur;
    const k = E.sm(seg(tt, L[i][0], L[i][0] + glide)); if (k >= 1) return cur;
    const prv = headOf(L[i - 1][1], t); return [lerp(prv[0], cur[0], k), lerp(prv[1], cur[1], k)];
  };
}
// büyük bakış değişiminde (hedef yönü > 80° döner) 0.18 sn göz kırpma: göz bir yandan öbür yana sıçramaz
function makeGazeBlink(LOOK, headOf, lead = 0.12, glide = 0.26) {
  return function (w, t, from) {
    const L = LOOK[w], tt = t + lead;
    for (let j = 1; j < L.length; j++) { const a = tt - L[j][0]; if (a < -0.06 || a > glide + 0.04) continue;
      const p0 = headOf(L[j - 1][1], t), p1 = headOf(L[j][1], t), a0 = Math.atan2(p0[1] - from[1], p0[0] - from[0]), a1 = Math.atan2(p1[1] - from[1], p1[0] - from[0]);
      let d = Math.abs(a1 - a0); if (d > Math.PI) d = 2 * Math.PI - d; if (d > 1.4) return Math.min(1, 3 * Math.sin(clamp((a + 0.06) / (glide + 0.1)) * Math.PI)); }
    return 0; };
}
// duygu → yüz (P: Pofi, T: Pıtır). Pofi'de göz kapağı inik yüzler (neutral/determined/bored/sad) kullanılmaz: göz teması kaybolur.
const EMO = {
  P: { happy: 'happy', excited: 'excited', surprise: 'shock', shock: 'shock', fear: 'scared', nervous: 'scared', sad: 'scared', disappointed: 'scared',
       anger: 'excited', confused: 'excited', curious: 'excited', suspicious: 'excited', relief: 'happy', mischief: 'laugh', laugh: 'laugh', focus: 'excited', strain: 'strain' },
  T: { happy: 'happy', excited: 'excited', surprise: 'shock', shock: 'shock', fear: 'scared', nervous: 'scared', sad: 'confused', disappointed: 'confused',
       anger: 'determined', confused: 'confused', curious: 'excited', suspicious: 'determined', relief: 'happy', mischief: 'laugh', laugh: 'laugh', focus: 'determined' },
};
const emoTL = (who, list) => list.map(([t, e]) => [t, EMO[who][e] || e]);
