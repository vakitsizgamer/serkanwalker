/* ===== pofi-lipsync: Rhubarb ağız şekilleri -> Pofi/Pıtır ağız elipsi =====
   generic.js'den SONRA yüklenir. DATA.VIS yoksa eski amp() davranışı aynen kalır.
   Rhubarb şekilleri: A=M/B/P kapalı, B=hafif açık dişler, C=açık (E), D=çok açık (A),
   E=yuvarlak (O), F=büzük (U/W), G=F/V üst diş, H=L dil, X=sessiz. */
const VSH={X:null,A:{rx:30,ry:4},B:{rx:34,ry:12,teeth:1},C:{rx:40,ry:24},D:{rx:44,ry:40},E:{rx:28,ry:30},F:{rx:18,ry:16},G:{rx:36,ry:10,teeth:1},H:{rx:38,ry:26,tongue:1}};
function visAt(w,t){if(!DATA.VIS||!DATA.VIS[w])return undefined;const f=Math.round(t*30);return DATA.VIS[w][f]||'X'}
/* iki kare arası yumuşak geçiş (pop yapmasın): önceki şekille %35 karıştır */
function visShape(w,t){const v=visAt(w,t);if(v===undefined)return undefined;const s=VSH[v];if(!s)return null;const p=VSH[visAt(w,t-1/30)]||{rx:30,ry:4};return {rx:p.rx*.35+s.rx*.65,ry:p.ry*.35+s.ry*.65,teeth:s.teeth,tongue:s.tongue}}
/* generic.js'deki amp() yerine ağız açıklığı: VIS varsa ondan, yoksa amp */
const _ampOrig=amp;
amp=function(w,t){const s=visShape(w,t);if(s===undefined)return _ampOrig(w,t);if(!s)return 0;return Math.min(1,Math.max(.12,(s.ry-4)/36))};
/* Şekli doğrudan uygula — drawPofi/drawPitir'de ağız açıkken çağır (yuvarlak/büzük için rx'i de değiştirir) */
function applyVisPofi(t){const s=visShape('P',t);if(!s)return;$('PmoE').setAttribute('rx',s.rx);$('PmoE').setAttribute('ry',Math.max(4,s.ry));$('PmoE').setAttribute('cy',500+s.ry*.25);$('PmoT').setAttribute('rx',s.rx*.55);$('PmoT').setAttribute('ry',Math.max(3,s.ry*.35));$('PmoT').style.display=s.ry>14||s.tongue?'':'none'}
function applyVisPitir(t){const s=visShape('T',t);if(!s)return;const cy=540+s.ry*.2;$('TmE').setAttribute('rx',s.rx*.9);$('TmE').setAttribute('ry',Math.max(4,s.ry*.85));$('TmE').setAttribute('cy',cy);$('TmClipE').setAttribute('rx',s.rx*.9-4);$('TmClipE').setAttribute('ry',Math.max(2,s.ry*.85-4));$('TmClipE').setAttribute('cy',cy)}
