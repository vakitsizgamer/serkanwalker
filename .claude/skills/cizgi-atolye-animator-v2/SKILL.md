---
name: "cizgi-atolye-animator-v2"
description: "(GÜNCEL SÜRÜM — eski cizgi-atolye-animator yerine bunu kullan) Çizgi Atölye YouTube kanalı (Pofi, Pıtır, Fıstık, Mırmır) için 2D SVG çizgi film Shorts/uzun video üretim motoru, kuralları ve QA. Kullanıcı Pofi/Pıtır videosu, ses dosyası gönderip \"video yap\", kapak veya kanal metadata'sı istediğinde kullan."
---

# Çizgi Atölye Animator

Hazır motor: `engine/`. Önce bu klasörü çalışma dizinine kopyala (`cp -r engine /home/claude/proj`), sonra yalnızca `scene.js` yaz.

## 3B PERSPEKTİF KAMERA (varsayılan sahne yöntemi — kullanıcı "artık hep böyle yap" dedi)
Sahte paralaks katmanları KULLANMA (kullanıcı "perspektif hatalı, havada duruyor" diye reddetti). Her şey 3B konumda yaşar ve gerçek projeksiyonla çizilir:
- Kamera `{x, y(göz yüksekliği), z, h(ufkun ekran y'si)}`, F=1000. `P3(X,Y,Z)`: d=Z-cam.z (≥40), s=F/d, sx=540+(X-cam.x)*s, sy=cam.h+(cam.y-Y)*s.
- Yardımcılar: `poly` (zemin/duvar/çatı/yol), `cub` (kutu/sandık: görünen yan + üst + ön yüz), `gdisc` (meydan, gölge), `bill` (ağaç/mantar/tabela; tabanı Y=0), `shadow` (her ayakta duran nesneye zemin gölgesi).
- Kırpma: kameraya 450'den yakın billboard, near-plane'i geçen disk/gölge çizilmez; yol şeritleri cam.z+140'tan başlar.
- Karakterler 3B (X,Y,Z): ayak noktası projekte edilir, rig ölçeği = taban*s; çizim sırası s'ye göre (uzak→yakın). Zıplama/uçuş 3B yay.
- İç mekân: oda kutusu (zemin tahtaları Z boyunca, kirişler, arka duvarda pencere/portal, ışık huzmesi + toz). Dış mekân: gökyüzü + Z=30000 dağ silueti + zemin + yollar (pati izleri derinlikle küçülür) + gölgeli billboard'lar + rastgele çim/çiçek öbekleri.
- Çekimler: `[t, fn(t)->camLerp(a,b,sm(...))]`; yakın plan kamerayı 3B'de yaklaştırır; diğer karakterler ya tamamen kadrajda ya tamamen dışında olur. Dikeyde ufuk ~700-900 px, üst 300 px altyazıya ayrılır.
- Hazır referans proje: /home/claude/kd/src/scene.js (Kayıp Diyarlar 1 v2).

## ATMOSFER STANDARDI (Aralık 2026'dan itibaren her videoda zorunlu — kullanıcı onayladı)
Referans proje: `/mnt/user-data/outputs/projeler/at_atmosfer_testi_proje.zip` (atm.js + build_at.py). Diğer yedekler aynı klasörde (dk_ doktor hastane seti + Pofi önlüğü, yp_, kr_ Bıdık/Dino çizimleri lib3d.js içinde). İşe başlamadan önce ilgili zip'i aç; motoru/karakterleri sıfırdan çizme.
- Tek uyumlu renk paleti (sahneye göre: gece mavisi, gün ışığı vb.); sıcak vurgu rengi sadece önemli noktalarda (lamba, vitrin, kahraman obje).
- Işık katmanı: ışık konileri, haleler (mix-blend-mode:screen + blur), hafif titreşen lambalar, zeminde ışık yansımaları.
- Karakterlere kenar ışığı + yumuşak gölge filtresi (rimF); ortam ışığına göre ısınır/soğur.
- Katmanlı parallax sahne: uzak silüet (0.25), detaylı orta katman (1.0), koyu ön plan silüeti (1.35); kamera yana kayarak karakterleri takip eder, final yaklaşma.
- Hava/atmosfer efektleri (yağmur, toz, kar, ışık zerreleri), renk derecelendirme (multiply) + vinyet.
- 60 fps render (rmiss.py içinde *60 ve /60).
- Pofi doktor videolarında beyaz önlük + kafa aynası + stetoskop rig'e gömülü olmalı (dk_ projesinde Pcoat/Psteth/Pmirror).
- Elde tutulan eşya: el gövdenin ÖNÜNDE çizilir (Bıdık front/held), obje tutuş noktasına bağlı olur.
- Her projeyi bitince `/mnt/user-data/outputs/projeler/` altına zip olarak yedekle.

## Değişmez kurallar (kullanıcının standartları)
- **Kusursuz**: hiçbir şey üst üste binmez — eller gövdeye/prop'a/kenara girmez, yüz altyazı altında kalmaz, sade görünüm yok.
- **Mırmır (kedi) ve Fıstık (köpek) her videoda** görünür.
- Göz bebekleri konuşana/nesneye bakar; işaret eden el hedefe doğru gider (`point`/`pointL` + `len` ile kısalt).
- Dönüşler 2.5D yaw (`c.yaw` 0→2π), asla düz flip değil. Arkadan görünümde eller gizli.
- Stil: Doktor Pofi 5 (sade yüzler). Ağır emotion-FX motoru KULLANMA (reddedildi).
- Kanal 2D. Shorts 1080x1920, uzun video 1920x1080.
- Teslim: kısa açıklama + kopyalanabilir kod bloklarında Başlık / Açıklama / Etiketler / Sabit yorum + "Kitle: Hayır, çocuklara özel değil". Shorts'a kapak yok; uzun videoya 1280x720 kapak (gerçek video karesinden, çizim değil).
- Kullanıcı kısa cevap ve düşük kullanım ister: gereksiz ekran görüntüsü yok, tek grid ile kontrol.
- Dino da her videoda (sesleri `dino_sfx.py`). Pofi/Pıtır kol sistemine kullanıcı söylemeden dokunma.
- Sadece bu motor kullanılır; Zippy cartoon_kit motoru reddedildi. FPS 30 (sadece çok hızlı aksiyonda 60).

## Kullanıcının yakaladığı hatalar — teslimden önce hepsini kontrol et
- **Gözler**: konuşurken veya gülümserken asla kapalı/mutlu (∩) göz yok. Kapalı-mutlu göz yalnız sarılma ve kısa kahkaha anında. Uyuyan karakterle bitiş yapma.
- **Duygu–replik uyumu**: "üzgünüm/özledim/gitmek istemiyorum" gibi satırlarda `closed:'sad'` + worried; üzgün satırda gülümseme hatası.
- **Boş bakışma yasak**: replikler arası 1.5 sn'den uzun her boşluğa olay koy (arama, kovalamaca, şaka, giriş/çıkış, kamera değişimi). `data.json` boşluk listesini çıkar, her birini doldur.
- **Fizik**: zıplayan karakter zıpladığı nesnenin ÜSTÜNDEN zıplar (önce tırmanır). Yörüngede dönen nesne gezegenin arkasındayken arkada çizilir. Meteor vb. camdan içeri girmez, pencere içinde kırpılır (clipPath).
- **Süsler/figüranlar havada durmaz**: afiş direklere asılı, figüranlar ayaklı ve zemin/tepe üstünde (eğri y'sini hesapla), yerde uçuşan nokta yok.
- **Ölçek ve mekân**: roket/ev karakterlere göre büyük, kapısı olur; karakterler kapıdan sırayla girer (kapı pervazı önde, kısa solma). Açılışta mekânı gösteren geniş çekim.
- **Bıdık gözlüğü**: gözlük sap çizgileri yüzün içine girmesin (kaldırıldı).
- **Kostüm**: astronot = üniforma + koltuk + kemer; akvaryum kask yok. Uzay araçlarında konsol/joystick ile kullanıyor hissi.
- **Anne rig'i**: iki kol aynı katmanda (ikisi de gövde arkasında) ve simetrik; sarılmada ayrı ön kol, yüzün altından (bel hizası) geçer.
- **Karakterler birbirine/prop'a binmez**: yürürken aralar ≥ (yarıçap1+yarıçap2). Masa/prop ağız ve göz hizasını kapatmaz.
- **Kadraj**: yakın çekimde başka karakterin yarısı kenardan kesik kalmasın (kamera cx'ini kaydır); kamera kaymasıyla (dx) karakter çerçeveden çıkmasın. Shorts altyazısı satır başı ≤30 karakter, uzun satırları `#` ile parçala.
- **Gizli kalıntı**: hiç kullanılmayan mkTxt yazıları (0,0)'da görünür kalır — her fx yazısını ya popT'le ya gizle.
- **ElevenLabs metni**: BÜYÜK HARF yok (SAKIN→sakin okunur), ı/i/ş/ğ kontrolü, etiketler İngilizce.
- **Kontrol yöntemi**: tüm videoyu 3.5 sn aralıkla contact sheet (3 grid) ile tara + ifade durumunu `PS/TS` ile sorgula; kullanıcıya "sıfır hata" deme, neyin kontrol edildiğini söyle.
- **Kapak**: video karesi + büyük okunur Türkçe yazı (Poppins Bold, kalın kontur), yazı kesilmez.

## DÜŞÜK LİMİT MODU (her işte zorunlu)
- Cevaplar kısa. Ara anlatım yok; sadece sonuç + kısa liste.
- Görsel kontrol: video başına EN FAZLA 2 görsel okuma (1 kontak grid + 1 düzeltme sonrası grid). Tek tek ekran görüntüsü açma.
- Hata kontrolünü önce kodla yap (otomatik QA: konuşanın yüzü kadrajda mı, karakterler üst üste mi, siyah alan var mı); görsele sadece sonra bak.
- Dosyaları tekrar tekrar okuma; düzenlemeyi tek seferde toplu yap (python replace).
- Render arka planda; bekleme döngülerini uzun aralıklı yap, ara durum mesajı atma.
- Metin/başlık/açıklama işlerinde araç kullanma, direkt yaz.

## Güncel kanal kuralları (Kasım–Aralık 2026)
- Karakterler: Pofi (turkuaz), Pıtır (pembe), Fıstık (sarı köpek, konuşmaz, HAV), Mırmır (gri kedi, konuşmaz, sadece miyav/mırlama), Dino (yeşil yavru dinozor, kendi sesleri), Bıdık (yeni: lila yumurta gövde #B48CFF, açık lila göbek #D9C4FF, büyük yuvarlak gözlük, mavi pervaneli şapka #3F8FE0, sarı papyon #FFD23F, ayak yok; kollar Pofi/Pıtır ile birebir aynı: gövdenin ARKASINDAN çıkar, dış çizgi 40px #1B1B1F + iç 22px gövde rengi, el r26 gövde rengi; boyu Pofi'den biraz kısa; ukala mucit, "Hesaplarım asla yanılmaz!", korkunca pervane döner, gözlük kayar).
- Her şey 2.5D: arka plan nesneleri kutu/yan yüz/perspektif zemin, gölgeler, DOF. Görsel şölen ama sade arka plan yok.
- Pofi gereksiz gülümsemez; ama rahatladığı/başardığı/sevindiği anlarda gülümser. İfade her zaman replikle uyumlu.
- Göz bebekleri doğru hedefe bakar; tutulan nesneler ele bağlı ve fiziksel olarak doğru (taşınan şey ellerin üstünde, gaga/ağızla tutulan şey gerçekten ağızda).
- İlk saniye kanca; sürekli hareket (kamera açısı her replikte değişir, konuşan hafif eğilir, dinleyen tepki verir); statik sahne yok.
- Ekranın önünde hızlı kayan bulanık ön plan nesnesi KULLANMA (kullanıcı reddetti).
- Fon müziği belirgin; konuşmada kısılır, olay büyürken hızlanır, iklimden önce kısa sessizlik.
- Motion Canvas ve Blender kullanma; sadece bu motor.
- Shorts ≤58 sn (genelde 45–50); uzun video yatay 1920x1080, istenen süreden kısa olamaz.
- Uzun videoda bölüm geçişi: renkli perde silme + "BÖLÜM X" kartı; beyaz flaş yok.
- Etiketler Türkçe + İngilizce karışık; başlık sonu ele vermez (merak bırakır); sabit yorum direkt abonelik çağrısı.
- Paylaşım saati önerisi: 17:30–18:00 (izleyici yoğunluğu 18:00–21:00; hafta sonu 11:00 da iyi).

## Ses bölme (cümle kesilme hatası olmasın)
- Her karakter tek dosya gönderir. Cümle sınırlarını sadece genel whisper zamanlarına göre KESME.
- Doğru yöntem: önce kaba sınır → her (i, i+1) çifti için o pencereyi whisper(word_timestamps) ile ayrıca yazıya dök → i'nin son kelimesi ile i+1'in ilk kelimesi arasındaki en düşük enerji noktasından kes.
- Doğrulama zorunlu: her cümle klibini tek başına yazıya döküp metinle karşılaştır (ilk ve son kelime doğru mu). Hata kalırsa render etme.
- Baş kısmı kırpma (yumuşak başlangıçlar kesiliyor); sadece sondaki sessizliği kırp.

## Pipeline
1. **Ses varsa**: `pip install faster_whisper --break-system-packages` → `tools/seg.py` (kelime zamanları, satır sınırları) → `tools/build_audio.py` → `data.json` (L satırlar, AMP ağız genliği, D süre) + `voice.wav`.
   **Ses yoksa**: `data.json` = `{"L":[],"AMP":{"P":[],"T":[]},"D":30}`, `tools/mix_novoice.py` örneğini kullan.
2. `src/scene.js` yaz (örnekler: `scenes/trambolin_scene.js` diyaloglu, `scenes/zincirleme_top_scene.js` diyalogsuz). İçerik: POS(t) konumlar, faceOf, PS/TS/DS/CS durumları, boxOf, SHOTS `[t, fn, 'cut']`, order() derinlik, render(t). `S('P1')/E()/W('T2','kelime')` satır/kelime zamanları.
3. `cd src && python3 build.py` → html. Hata kontrolü + kareler: `python3 tools/shot.py 1.5 6 12 ...` (tek grid'e birleştir, bir kez bak).
4. **QA**: `python3 tools/qa.py 0.2` → yüz–altyazı/fx/diğer gövde/el çakışması ve KENAR. Sadece kasıtlı giriş/çıkış tek kareleri kalmalı. Elleri ayrıca kontrol et (trambolin kenarı, diğer gövdeler).
5. Render: `python3 tools/rmiss.py 0 2 & python3 tools/rmiss.py 1 2` (yolları projeye göre düzelt) → `tools/mix.py` → `ffmpeg -framerate 30 -i fr/%05d.jpg -i mix.wav -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -shortest out.mp4`.

## v2 eklentileri (her projede kullan)
- `motion.js` (MK.*): squash/stretch, anticipation, follow-through, settle, arc, yürüme döngüsü, abartılı tepki — ayrıntı: pofi-motion-kit skilli.
- `handguard.js` (HG.guard): eller gövdeye/prop'a giremez; generic.js'de zaten bağlı. Sahne engelleri için scene.js'de `OBST(t,kind)` tanımla.
- `visemes.js` + `tools/lipsync.py`: Rhubarb ağız senkronu (`python3 tools/lipsync.py data.json P=p16.wav T=t16.wav`).
- `tools/sfx.py`: çizgi film efekt + müzik kütüphanesi (`Mix` sınıfı) — mix.py yerine kullan.
- İlgili skiller: pofi-motion-kit, pofi-lipsync, pofi-cartoon-sfx, pofi-shorts-story, disney-12-principles, character-rig-pose-qa, comedy-writers-room.

## Motor notları
- `generic.js`: helpers (kp/kv, arc, ramp, easeIO, back, B=bounce), handsLocal modları (point, pointL, pointDown, up, head, hips, shrug, wave, wave2, salute, grip, run, dismiss, count, relax, throw, hide, cup, catch, fling), handsW geçiş karışımı, drawPofi/drawPitir/drawDog/drawCat, mkTxt+popT efekt yazıları, frame0/frameOf (yarım görünen yüzleri otomatik kadraja alır), buildCam/camAt, drawCap (üst altyazı + isim hapı).
- Derinlik: zemin y'sine göre sırala; y>1785 olanlar `stageFront`'a (front.svg önüne) gider.
- Ölçek: Pofi S=.9, Pıtır S=.74, köpek DSc=.56, kedi sc=.5.
- Ortamlar: `yard.svg`+`front.svg` (bahçe, ev, ağaç, trambolin), `beach.svg` (plaj).

## Hareket (motion-doctrine özeti)
- Nedensel zincir: her hareket bir öncekiyle başlar; tepki aynı karede.
- Filmin tek bir akış yönü olsun (varsayılan sola); yön değişimi ancak görünür bir sebeple (fırlatma, çarpma).
- Boşta sallanma/nefes alma ile süre doldurma yok — her saniye bir şey olsun (kamera niyetli hareket eder, olay sahnelenir).
- İklim öncesi 0.3–0.75 sn duraklama (müziği de kes).
- Başlık/yazılar waterfall giriş: kelime kelime ~130px sağdan, power4.out .8s, .12s arayla; çıkış sola power4.in.
- Final için kamera geri açılır ("varış").