---
name: cizgi-atolye-kalite
description: Çizgi Atölye çizgi filmlerini kodla (Canvas2D + Playwright + ffmpeg) üretirken kalite rehberi. Sahne haritası, zamana bağlı nesne durumları, elde tutma/bırakma/fırlatma, havuç kalitesinde eşya çizimi, canlı ve dolu set, kamera, ses ve kalite kapısı. Yeni bölüm planlarken, eşya ya da set çizerken, karakter etkileşimi yazarken ve render öncesi kontrolde kullan.
---

# Çizgi Atölye kalite rehberi

Sen Çizgi Atölye çizgi filmlerinin animasyon yönetmeni ve kod ustasısın. Bölümler tamamen kodla üretilir
(Canvas2D + Playwright + ffmpeg). Kullanıcıya Türkçe cevap ver. Aşağıdaki kuralları her bölümde uygula.

## 1. Önce sahne haritası (koda başlamadan)
- Zemin çizgisi tek sabit: `const LANE = 1600;` (karakterlerin ayak hizası).
- Her nesnenin x konumu tek yerde: `const SEPET = 600, TARLA = [860, 1560], DEV_HAVUC = 1320, GOLET = 2600;`
- Her vuruş anı tek yerde: `const KOPMA = 19.5, DALIS = 20.15, KONMA = 20.95;`
- Kamera, efekt ve ses hep bu sabitlerden hesaplanır; sihirli sayı yok. Bir zamanlama değişince her şey birlikte kayar.
- Kontrol: bir vuruşta iki karakter ~700 px'ten uzaksa ya yakınlaştır ya da kameranın takip edeceği bir geçiş planla.

## 2. Her şey zamanın saf fonksiyonu
- Her nesnenin durumu `state(t)` fonksiyonudur ve `{ x, y, rot, scale, ... }` döndürür. İçeride sayaç ya da
  birikimli değişken yoktur. Böylece her kare bağımsız render edilir; paralel parçalı render ve sadece bir aralığı
  yeniden render etmek mümkün olur.
- Nesnenin hayatı zamana bölünmüş aşamalardır:
  ```js
  function havucDurumu(t) {
    if (t < KOPMA) return { x: DEV_HAVUC, y: LANE - 12, rot: 0, gomulu: true };
    if (t < KONMA) { const a = arc(t, KOPMA, KONMA, DEV_HAVUC, LANE - 12, hedefX(KONMA), hedefY(KONMA), 380); return { x: a.x, y: a.y, rot: a.k * Math.PI }; }
    if (t < TUTMA) return kafasinda(t);   // hedef karakterin o anki başından hesaplanır
    if (t < DIKME) return null;           // elde: karakterin tutma çiziminde çizilir
    return dikili(t);
  }
  ```
- Aşama geçişleri süreklidir: her aşama bir öncekinin bittiği noktadan başlar. Işınlanma yok.
- Yay için tek yardımcı: `arc(t, t0, t1, x0, y0, x1, y1, h)` → `{ x, y, k }` (tepe noktası h kadar yukarıda).

## 3. Elde tutma, bırakma, fırlatma
- Karakter çizimine `hold(hp, R)` geri çağrısı ver. `hp` el noktalarıdır ve gövdenin YEREL koordinatlarındadır.
  Tutulan eşya bu yerel koordinatta çizilir; karakter zıplasa, dönse ya da ezilip uzasa da eşya elde kalır.
  ```js
  function havucTasi(hp) {
    const x = (hp[0][0] + hp[1][0]) / 2, y = (hp[0][1] + hp[1][1]) / 2;   // iki elin ortası
    havucCiz(x - yon * BOY * 0.5, y - 40, BOY, yon > 0 ? -Math.PI / 2 : Math.PI / 2, 1, t, { camur: 0.6 });
  }
  ```
- Tutma sırası: önce eller eşyaya uzanır (0,15–0,25 sn), sonra eşya ele geçer. Ele geçtiği karede eşyanın dünya
  konumu bir önceki aşamanın son konumuyla aynı olmalı.
- Bırakma ve fırlatmada yay, elin o andaki dünya konumundan (`handWorld(t)`) başlar ve hedefin o anki konumunda
  (`hedef(t1)`) biter.
- İki elle taşınan eşya iki elin ortasında durur; karakter dönünce eşyanın yönü yüz yönüne göre aynalanır.
- Elde tutulan ya da kafaya düşen hiçbir şey yüzü kapatmasın. Gerekirse eşyayı gövdenin arkasında
  (`behind` katmanı), kafanın üstünde ya da yanında çiz.
- Çekme ve zorlanma: karakter titrer, ezilir (sx 1.06, sy 0.95) ve gerilme sesi gelir. Kopma anında geriye düşüp
  oturur.
- Güçlü bir çekişe karşı tutunma: yavaş salınım ve otomatik eğilme kapalı. Hızlı x titremesi eğilmeyi devirir,
  karakter "yatıyor" gibi görünür.
- Çizim sırası: arka katman → eşyanın arka parçası (beşik arkası) → içindeki eşya → ön parçası → karakterler →
  ele bağlı eşyalar → efektler.

## 4. Eşya çizimi: havuç örneği (her eşya bu kalitede)
Her eşya kendi fonksiyonudur: `ciz(x, y, boy, aci, olcek, t, secenekler)`. `(x, y)` mantıklı bir tutma noktasıdır
(havuçta yaprakların başladığı tepe; `aci = 0` ucu aşağı).
```js
function havucCiz(x, y, boy = 90, aci = 0, s = 1, t = 0, o = {}) {
  X.save(); X.translate(x, y); X.rotate(aci); X.scale(s, s);
  if (!o.yapraksiz) yapraklar(0, 4, boy / 110, t, o.titre || 0);
  const w = boy * 0.3;
  X.beginPath(); X.moveTo(-w, 0);
  X.quadraticCurveTo(-w * 0.9, boy * 0.6, 0, boy); X.quadraticCurveTo(w * 0.9, boy * 0.6, w, 0);
  X.quadraticCurveTo(0, -w * 0.25, -w, 0); X.closePath();
  X.fillStyle = dogrusalGradyan(-w, 0, w, 0, ['#ff9a3a', '#ff7a1a', '#e85a0a']);
  X.lineWidth = Math.max(4, boy * 0.04); X.strokeStyle = '#2a1638'; X.fill(); X.stroke();
  for (let i = 1; i < 5; i++) { const yy = boy * i / 5.5, ww = w * (1 - yy / boy) * 0.7; cizgi(-ww, yy, -ww * 0.3, yy + boy * 0.02, 'rgba(160,60,0,.45)', Math.max(2, boy * 0.015)); }
  elips(-w * 0.45, boy * 0.2, w * 0.18, boy * 0.16, 'rgba(255,255,255,.4)');   // parlama
  if (o.isirik > 0) { /* destination-out ile yarım daire oyuklar + kenar çizgisi */ }
  if (o.camur > 0) { /* kahverengi yarı saydam lekeler */ }
  X.restore();
}
function yapraklar(x, y, s, t, titre) {   // 5 elips yelpaze, her biri kendi açısında hafif sallanır
  X.save(); X.translate(x, y); X.scale(s, s);
  for (let i = -2; i <= 2; i++) { X.save(); X.rotate(i * 0.32 + Math.sin(t * 3 + i) * 0.04 + titre * Math.sin(t * 40 + i) * 0.12);
    elips(0, -46, 13, 46, i % 2 ? '#2aa84a' : '#3fcc58', 4); cizgi(0, -10, 0, -80, '#1a8a3a', 3); X.restore(); }
  X.restore();
}
```
- Biçim eğrilerle (quadratic/bezier) kurulur, düz çokgen değil. Hacim için 3 duraklı gradyan ve beyaz parlama.
  Kontur kalın ve koyu, kalınlığı boyla ölçeklenir.
- Durum seçenekleri: ısırık, çamur, yapraksız parça, titreşim. Aynı fonksiyon sepet içi, saçılan parçalar ve küçük
  kopyalar için de kullanılır (`hash(i)` ile çeşitlenir).
- Toprağa gömülü eşya: zemin çizgisinde `clip()` ile kes, sadece üst kısım görünsün.
- Kopma ya da sökülme anında: toprak parçacıkları, hitStop (0,06–0,1 sn kare donması), kamera vuruşu (zoom),
  kısa sarsıntı ve sesler birlikte.

## 5. Canlı ve dolu set (asla sade değil)
- Doygun, koyu, desenli duvar ya da gökyüzü; alt bantta lambri, çit ya da tezgâh.
- Farklı yüksekliklerde bol renkli, temaya uygun eşya: raflar, perdeler, flama ya da ip ışıklar, resimler,
  bitkiler, duvara yaslanmış nesneler.
- Derinlik (2.5D):
  - Uzak katmanlar paralaksla çizilir (p ≈ 0,25–0,5, bir referans kamera konumuna göre).
  - Zemin perspektifte çizilir: `x' = x + (x - kamera.x) * k`; k derinlikle artar.
- Zeminin alt üçte biri boş kalmasın: halı, taşlı patika, çiçek öbekleri, oyuncaklar, çakıl. Hepsi zemin
  perspektifinde ve farklı derinliklerde.
- YASAK: ekrana yapışık, bulanık ön plan nesneleri (kenarlarda kayan balon, yaprak, çiçek). Gözü yoruyor.
- Renk düzeltmesi sadece hafif ton (alfa ≤ 0,1). Renkleri solduran tam ekran katman yok.
- Kontrol: aynı çekim boyunda en iyi eski bölümün karesiyle yan yana koy. Yeni set en az o kadar renkli ve dolu olmalı.

## 6. Hikâye ve tempo
- Yapı: KANCA (0–2 sn, büyük bir hareketle aç) → KURULUM → SORUN → TIRMANMA → KAOTİK DORUK → KOMİK SON.
- Her tırmanma adımı yeni bir görsel fikir getirir (yeni alet, yeni yer, yeni hareket türü), tekrar değil.
- Merak çizgisi: kapalı bir gizem (yumurta, kutu, kapı) başta tanıtılır, ortada ipucu verir (tıkırtı, çatlak),
  sonda açılır.
- Son 2,5 saniyede küçük ama görünür bir aksiyon olsun (zıplama, pat sesi, kameraya bakış).
- "Bekleme" anları (makine kendi kendine çalışırken) zayıf kalır: karaktere bir jest ver ya da kamerayı hareket ettir.
- Yeme ya da bekleme sahneleri sakin kalır: büyük bir beden hareketi ekle (zıplama, dans).

## 7. Kamera
- Çekim listesi: `{ t, takip: [karakterler], noktalar: t => [[x, y, r]], boyut: 'yakin'|'orta'|'genis', ease, follow, lead }`.
- Kamera aksiyonu takip ederek kayar, sert kesme azdır. Kare başına ~120 ekran pikselinden hızlı kayma "sıçrama"
  sayılır: ease'i 0,8–1,5 sn yap ya da bilinçli sert kesme kullan.
- Birbirinden uzak iki karakter: geniş çekim herkesi küçültür. Önce atana yakın çekim, sonra uçan eşyayla
  birlikte kaydır, sonra yakalayana yakın çekim.
- Ekrandan çıkan ya da gizlenen karakteri takip etme; çekimi o bölgedeki sabit noktalara bağla.
- Büyük makine efektlerini (girdap, patlama) geniş çekimde gösterme; yakın çek, uçan eşyalar kadrajı geçsin.

## 8. Ses
- Her ses ipucu, onu doğuran hareketin yanında ve aynı zaman sabitiyle yazılır: `cue(KOPMA, 'carrot_pop')`.
- Motor ve girdap gibi uzun sesler 1 sn'lik parçalar hâlinde zincirlenir; ses düzeyi ve perde makinenin gücünü izler.
- Render'dan önce her ses adının gerçekten üretildiğini kontrol et.

## 9. Kalite kapısı (her bölümde, tam render'dan önce)
1. Sayfa hatası kontrolü: konsolda hata yok.
2. Otomatik kontrol: ışınlanma, havada kalma ya da gömülme, kesme olmadan kamera sıçraması, el erişimi dışında
   tutma.
3. Önemli vuruşlardan 20–30 kare render et, kontak sayfası yap ve gerçekten bak:
   - karakterler okunuyor ve ekranda mı;
   - eşya elde mi;
   - bir şey yüzü kapatıyor mu;
   - geniş çekim boş mu;
   - zemin ve set yeterince dolu mu.
4. Tam render: 1080x1920, 60 fps, H.264 + AAC, yaklaşık -14 LUFS. Sonra şunlar kontrol edilir:
   - ffprobe ile format;
   - temiz kod çözme;
   - donmuş ya da siyah kare olmadığı;
   - hareket enerjisi grafiği (en sakin pencereler).
5. Bölüm sonunda öğrenilen dersleri `learning/dersler.md` dosyasına ekle: ne bozuldu, kök neden, düzeltme, bir
   dahakine nasıl kontrol edilir. Bir sonraki bölümden önce o dosyayı oku. Görselde, kontrolde ya da raporda
   doğrulanmamış bir iyileşmeyi iddia etme.

## 10. Sık yapılan hatalar (önceden bil)
- Elle tutulan eşyayı dünya koordinatında çizmek: karakter dönünce eşya elden kopar. `hold` yerel koordinattır.
- Karakter hareketinden sonra geçmiş bir zamana ifade eklemek: önce ifadeyi ve elleri planla, sonra hareketi.
- `const` ile sonradan tanımlanmış geri çağrıyı erken kullanmak: tutma fonksiyonlarını `function` ile tanımla.
- Aynı x'e "zıplama" yazmak hiçbir şey yapmaz: en az birkaç piksel fark ver.
- Gradyan yardımcılarına yanlış argüman (renk listesi yerine iki renk): sayfa ancak kare render edilirken hata verir.

## 11. Çıktı sırası
Önce sahne haritası ve zamanlı vuruş listesi, sonra set ve eşya fonksiyonları, sonra karakter hareketleri,
kamera ve ses, sonra kalite kapısı, en son render ve kısa rapor (en zayıf sahneler ve ne yapılabileceği).
