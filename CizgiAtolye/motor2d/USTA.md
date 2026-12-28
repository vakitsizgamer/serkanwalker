> **DURUM: KALICI (22 Aralık 2026, kullanıcı onayladı).** Aşağıda "deneme" ya da "onay bekliyor" diyen eski notlar geçersizdir. `const USTA=` yazan sahnede katman otomatik yüklenir.

# Usta katmanı (DENEME: kullanıcı onayı bekliyor, varsayılan değil)
Serkan'ın "Master Project" belgesine göre. Test: `projeler/kule` (21 Aralık 2026). Kullanıcı "kalıcı olsun" derse CLAUDE.md'ye varsayılan olarak yazılır.
Derleme: `python3 motor2d/build.py projeler/<x> set_*.js sahne.js +matter.js +usta.js` (+ = dir.js'den sonra yüklenir; + yoksa eski videolar aynen çalışır).

- **Fizik** `USTA={size,g,solids,bodies(P),kin(),holds,points,end}`: Matter.js, 240 adım/sn, deterministik. Yerçekimi, sürtünme, denge, çarpma. `kin` = karakter gövdesi/pati gibi hareketli engel.
- **Tutma** `holds:[{o,who,hand,grip:'top'|'left'|'right',reach,grab,rel,path,toss}]`: uzan → temas → kavra → taşı → bırak → doğal poz. El nesnenin önünde çizilir. `toss` atış yolu, sonraki hold yakalama.
- **Temas noktası** `points`: beşlik çakma, balon ipi gibi elin belirli dünya noktasına gitmesi.
- **Olaylar** `FZ.ev=[t,x,y,hız,a,b]`: toz efekti ve ses aynı çarpma anından üretilir (ev.json → mix).
- **Kamera** `fix:{x,z,gs}`: gs ile dikey takip (raf çekimi).
- **Duygu/beden ek**: shock, focus, mischief, deadpan; lift, recoil, windup.
- **QA** `ustaQA()`: el-nesne ayrılması, kol aşırı uzaması, iç içe geçme, zemine girme.
- Yeni set: `set_oyuncakci.js`.

## 2. tur (22 Aralık 2026) — test: `projeler/kule2`, set: `set_vitrin.js`
- **KOL KURALI (kullanıcı):** eldiven/avuç şekli ve gövdenin ÖNÜNDEN geçen kol çizilmez; "çok kötü gözüküyor" dedi. Yalnız rig'in kendi kolu ve yuvarlak eli kullanılır.
- **İki elle tutma** `hand:'both'`: bir el üst yüzde, bir el yakın yan yüzde. Uzak kol gövdenin arkasından çıkar (`backHand`), temas eden el nesnenin önünde.
- **Taşıma**: `xf`/`add` ile nesne yürüyen karaktere bağlı, `da` bırakış açısı (küp fizikle oturur).
- **Ağızlar**: surprise/shock/excited/fear/focus/curiosity/happy artık farklı (`MSH`, grin, purse); konuşma varsa dudak senkronu önceliklidir.
- **Dikkat** `eventAt`: konuşan yokken herkes o an hareket eden nesneye bakar (look yazmak gerekmez).
- **Beden**: `bend` (yüke eğilme), yürürken paytak salınım. Tutarken göz kırpma yok.
- **Kabul testi**: `projeler/kule2/accept.js` (el teması, küp aralığı, kayma, iç içe geçme, bakış açısı, göz sayısı).

## `projeler/kardan` (22 Aralık 2026) — konuşmasız bölüm, set: `set_kar.js`
- Nesne yolu çözümlü olabilir: `USTA.obj:(k,t)=>[x,yükseklik,açı]`; tutma/bakış sistemi aynen çalışır (`holds` içinde `k:1`).
- Düzeltme: O/OO/joy ağızlı duygulara geçerken bir an görünen yanlış gülümseme (usta.js `closed`).
- Kadrajlar karakter aralarına göre elle sabitlendi (A, C, Wd pencereleri).

## Elde tutma (`USTA.tut`, 24 Aralık 2026)
- `tut:[{id,h:0|1,a,b, l:[x,y]|t=>[x,y] (rig yerel) | w:t=>[x,h] (dünya hedefi), max, g:t=>svg, gx,gy (tutma noktası), s, r, on}]`. `a-b` arasında el o noktaya gider, `g` elde çizilir, el eşyanın önünde kalır. Bıdık'ta tutuş kesmeyle başlıyorsa `hz:1` (eşya ilk karede yerinde), kesmeyle bitiyorsa `kes:1` ekle. Bıdık'ın eli `bidikSVG` yerel koordinatındadır (sağ el ör. `[222,-215]`).
- `SCENE.props` sonunda, dünya grubunun dışında `h+=TUTCIZ(t)` çağrılmalı.
- `ELW(id,h,t)` elin dünya konumunu, `ELS` ekran konumunu verir: atış ve yakalama yolları bununla başlar ve biter. `ELD` eli üste yeniden çizer.
- Göz kırpma artık kişiye göre farklı zamanda; `EX([3+ kişi])` tepkileri küçük gecikmelerle yayar.
