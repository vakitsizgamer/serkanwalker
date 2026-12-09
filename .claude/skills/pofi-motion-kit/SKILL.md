---
name: pofi-motion-kit
description: Çizgi Atölye SVG motoru için Disney 12 ilkesinin hazır kod karşılıkları (squash/stretch iniş, anticipation, havada uzama, follow-through anten/kulak/kuyruk, settle, arc, yürüme/koşma döngüsü, abartılı tepki) ve EL KORUMASI (ellerin gövdeye, kenara, prop'a girmesini otomatik engeller). Pofi/Pıtır/Fıstık/Mırmır sahnesi yazarken veya "eller içine giriyor / hareket robotik" sorunlarında kullan.
---
# Pofi Motion Kit
Dosyalar: `engine/motion.js` (MK.*), `engine/handguard.js` (HG.*). build.py'de generic.js'den hemen sonra ekle:
`{R('generic.js')}\n{R('motion.js')}\n{R('handguard.js')}`

## El koruması (her projede AÇIK olmalı)
generic.js içinde handsW çağrılarından sonra (cizgi-atolye-animator'daki generic.js'de hazır):
`let [PL,PR]=handsW(p,'P',t,o);if(typeof HG!=='undefined')[PL,PR]=HG.guard(p,'P',[PL,PR],typeof OBST==='function'?OBST(t,'P'):[]);` (Pıtır için 'T').
- Gövde elipsi + el yarıçapı + 6px pay: el içeri girerse dışarı itilir. Bilinçli temas modları: `head`, `hide` (HG.allow).
- Sahneye özel engeller için scene.js'de `function OBST(t,kind){return [{type:'circle',x:BALLX,y:BALLY,r:34},{type:'below',x0:560,x1:1240,y:1575}]}` (top, trambolin kenarı vb.).
- Tutma pozlarında (top tutma) eli hedefin KENARINA koy: el merkezi = hedef merkezi ± (r_hedef + r_el − 3).

## 12 ilke → kod
| İlke | Kullanım |
|---|---|
| Squash & stretch | inişte `[sx,sy]=MK.land(t,tLand)`; havada `MK.stretchV(vy)`; c.sx/c.sy'ye çarp |
| Anticipation | zıplama/fırlatma/koşudan önce `MK.antic(t,tGo)` (0.15-0.2 sn çömelme / geri çekilme) |
| Staging | aynı anda TEK büyük hareket; diğerleri tepki verir (`MK.stagingWarn`) |
| Straight/Pose | anahtar pozlar `kp()` ile, aradaki hareket `MK.ease` |
| Follow-through | anten/kulak/kuyruk: `MK.follow(t=>POS(t).T.b[0],t)` açı; durunca `MK.settle(t,tStop)` |
| Slow in/out | `MK.ease.io/o4/i4/back` — bounce/elastic YASAK |
| Arcs | tüm sıçrama/fırlatmalar `MK.arcPath(a,b,k,h)` |
| Secondary action | göz kırpma, kuyruk — olaya bağla, boşta sinüs sallanma YOK |
| Timing | büyük=yavaş tepki, küçük=hızlı; `MK.beat(t0,süre,.45)` ile aksiyon→duraklama→sonuç |
| Exaggeration | şaşırma: `MK.takeReact(t,t0)` → sx/sy/dy/göz büyüt |
| Solid drawing | dönüşler 2.5D yaw (0→2π), düz flip yok |
| Appeal | sade yüz (Doktor Pofi 5), net silüet, kadrajda yüz kesilmesin |

## Kontrol listesi (render öncesi)
1. Her zıplamada antic + stretch + land var mı? 2. Her durmada settle var mı? 3. Eller HG.guard'dan geçiyor mu, qa.py temiz mi? 4. Sahnede aynı anda iki büyük hareket var mı? 5. Duraklama (0.3-0.75 sn) iklimden önce mi?
