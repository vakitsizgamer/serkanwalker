# Çizgi Atölye — Pofi & Pıtır çizgi film stüdyosu

Bu klasör Serkan'ın YouTube kanalı **Çizgi Atölye** (@cizgiatolyeofficial) için kodla çizilen Türkçe komedi çizgi filmlerinin motorunu, karakterlerini, projelerini ve kurallarını içerir. Her yeni videoda bu dosyadaki kurallara uy. Kullanıcıyla Türkçe konuş, kısa cevap ver, gereksiz ekran görüntüsü alma.

## Klasörler
- `motor/` — en güncel motor (son uzun video "Oyunun İçine Düştü"). Yeni projeye başlarken bunu kopyala: `cp -r motor projeler/<yeni>`.
  - `motor/src/` karakter rig'leri ve kütüphaneler:
    - `pofi.svg`, `pitir.svg`, `cat.svg` (Mırmır), `dog.py` (Fıstık)
    - `lib3d.js`: `bidikSVG` (Bıdık), `dinoSVG` (Dino), 3D oda, `P3` projeksiyon, `poly`/`cub`/`bill`
    - `generic.js` (yardımcılar, el modları, drawPofi/drawPitir/drawDog/drawCat, altyazı), `perf.js` (duygu + nefes), `visemes.js` (dudak senkronu), `grip.js` (prop tutma + fizik), `motion.js`, `handguard.js`, `turn.js`
    - `lv_*.js` sahne dosyaları, `build_lv.py` (html üretir)
  - Araçlar:
    - `words.py` (faster_whisper kelime zamanları), `build_audio3.py` (satır eşleme → voice.wav + data.json), `lipsync.py` (Rhubarb)
    - `rmiss.py` (Playwright kare render), `sfx.py` + `mix.py` (müzik/efekt mix)
    - `grid.py` (kontrol kareleri), `smoke.py` (hata taraması), `ovl.py` (üst üste binme taraması)
    - `render.py` (Shorts/uzun kare render; projeye kopyalanır): `python3 render.py frames <işçi> 4` (4 işçi paralel), `shot out.jpg t1 t2…` contact sheet. `SIZE=1920x1080` uzun video, `ARALIK=10-12` yalnız o saniyeler.
      **Hareket bulanıklığı**: `MB=4` → her kare 1/120 sn deklanşör içinde alt karelerden ortalanır; piksel bazlı doğrusallık maskesi sayesinde yalnız düzgün hareket eden bölgeler bulanır, titreyen yazı/sarsıntı/flaş/kamera kesmesi net kalır. `GUC=.5` karışım oranı. Render ~2,5 kat uzar; final render'da kullan.
    - `storyboard.py <proje>`: her satırın ortasından + her olaydan kare → `storyboard.jpg` (etiketli: no, sn, konuşan, altyazı) + `storyboard.md` tablo. Tam render'dan ÖNCE kullanıcıya gönder.
    - `motion.js` ek: `MK.smear(t,fx,fy,cx,cy)` hızlı harekette yön boyunca esneme (hacim korunur, yavaşta etkisiz), `MK.speedLines(t,fx,fy,r)` hız çizgileri. Hızlı fırlama/kaçış/düşüşte kullan.
- `motor2d/` — **YENİ VİDEOLARDA BUNU KULLAN** (18 Aralık 2026, kullanıcı onayıyla): yönetmen motoru. Sahne yalnız veri yazar (CAST/TL/SHOTS/SCENE); duygu→yüz geçişleri, bakış (konuşana otomatik bakma, sakkad, kafa gecikmesi), konuşurken kırpmama, beden kalıpları (jump/flinch/stomp…), otomatik kadraj (yarım karakter yok), çoklu Pofi, Rhubarb dudak senkronu ve `qa2d.py` otomatik kontrol. Ayrıntı: `motor2d/README.md`, örnek: `projeler/test2d`. Set: `motor2d/src/set_kulube.js` (Çizgi Atölye kulübesi). Eski projeler eski motorla kalır.
  - **USTA SİSTEMİ KALICI (22 Aralık 2026, kullanıcı: "Kalıcı olsun bu özellik çok iyi olmuş")**: her yeni video bununla yapılır. Kaliteyi `videolar/Kardan_Adamin_Burnu_TASLAK.mp4` belirler; örnek kaynak `projeler/kardan`, belge `motor2d/USTA.md`. Eski videolar düzeltilmez.
- `projeler/` — önceki videoların kaynakları (pk Piknik, yb Yılbaşı, kb Son Kurabiye, fs Fişi Çekme, ss Sessiz Sinema, dk Doktor, kr, ts, yp, a3/at atmosfer testleri, eng motor testi). Örnek olarak kullan.
- `.claude/skills/` (repo kökünde) — kanal skill'leri. Video işlerinde `cizgi-atolye-animator-v2`, `pofi-shorts-story`, `pofi-motion-kit`, `pofi-lipsync`, `pofi-cartoon-sfx` önce okunur.
- Bulut oturumunda: Chromium hazır gelir; yeni bir konteynerde `kur.sh` yerine pip paketlerini kur, Rhubarb'ı `~/.rhubarb`'a indir, Poppins'i raw.githubusercontent.com'dan al. faster_whisper modeli huggingface.co kapalı olduğu için inemiyor; kelime zamanları gerekirse ağ izni ister.
- Not: Script'lerdeki mutlak yollar (`/home/claude/lv`, Rhubarb yolu) kendi ortamına göre düzeltilmeli.

## Karakterler (birebir rig dosyalarındaki gibi; tasarımı değiştirme)
- **Pofi**: turkuaz, iki gözlü yuvarlak; sakin "abi"; planı yapar, bedelini öder. Doktor bölümlerinde beyaz doktor önlüğü.
- **Pıtır**: pembe, tek gözlü, antenli; enerjik, saftirik, aceleci; olayı başlatır. Döndüğünde arka görünüm aynı renk, eller kaybolmaz. Tek gözü olduğu için gözlük/vizör tek camlı olur.
- **Bıdık**: mor, pervaneli şapka + gözlük, kısa gövde renginde kollar, ayak yok; ukala mucit. Görünüş `motor/src/lib3d.js` → `bidikSVG` (orijinal hali; 15 Aralık 2026'da kullanıcı isteğiyle geri alındı, değiştirme): lila yumurta, küçük mavi şapka + kısa siper, küçük pervane, kalın çerçeveli gözlük, pembe yanak, açık göbek, sarı papyon, yanlarda yuvarlak eller. Göz yüksekliği -262. "Teknik olarak" sadece ara sıra, running gag olarak.
- **Fıstık** (köpek), **Mırmır** (gri kedi), **Dino** (Fıstık boyunda bebek dinozor. 26 Aralık 2026'da kullanıcı eskisine "çok saçma, elleri çok kötü" dedi; yeni çizim `motor2d/src/dino.js`, `dinoSVG`'nin yerine geçer, kullanıcının onayı bekleniyor: büyük yuvarlak kafa, iri ışıltılı gözler, turuncu yuvarlak dikenler, krem göbek, gövdenin arkasından çıkan kollar ve yuvarlak eller, kıvrık kuyruk. Yeni videolarda bunu kullan): konuşmaz, HER videoda görünür. Mırmır sadece miyav/mırlama; Dino kendine özgü sesler (kedi gibi miyavlamaz). Sesler kodla üretilir.
- **Hoppo Dayı** (22 Aralık 2026): Pofi'nin dayısı, çikolata fabrikasının sahibi. Pofi rig'i + mavi ton (#38A9C4), kasket, pala bıyık, önlük; normal Türkçe konuşur, mahalle dayısı tarzı (yeğenim, yahu, be), Laz şivesi YOK. Çizimi `projeler/cikolata/src/cikolata_post.js`, set `motor2d/src/set_cikolata.js` (minik çikolata işçiler `CKF.mini`).
- **Hoppo Dayı HER videoda olur (24 Aralık 2026, kullanıcı: "Hoppo dayı da olmalı hep")**: her yeni metinde en az 2-3 repliği ve hikâyede işi olsun; kendi ses dosyası `hoppo.mp3`.
- Kol sistemi onaylı (16 Kasım 2026): Pofi/Pıtır kollarına kullanıcı istemeden dokunma.

## Görsel kurallar
- **Kamera (15 Aralık 2026, kullanıcı)**: 3B kamera hareketi (pan/kayma/dolly) YOK: paralaks yüzünden "her şey sağa sola kayıyor". Tamamen sabit kamera da "sıkıcı". Doğrusu **2B kamera**: sahne tek sabit 3B kadrajda çizilir, sonra tüm görüntü birlikte yakınlaşır/uzaklaşır (`dg.js` → `cam2`: geniş / sol ikili / sağ ikili kadraj, 0,3–0,6 sn yumuşak geçiş, basışta küçük zoom vuruşu, iniş/çarpmada sarsıntı). Kadraj sınırları karakter aralarına denk gelmeli (qa3d ile doğrula); kenara yaslı kadrajda yavaş itme kullanma (karakter keser). Sahneye bağlı yazılar (TIK!, MİYAV!) aynı dönüşümle çizilir.
- **Görsel kalite (15 Aralık 2026, kullanıcı)**: Örnek uygulama `projeler/hs/src/hs.js`:
  - Nesneler degrade dolgulu + kalın kontur + parlama (havuç, balya, kasa, ahır, silo); bulut/ağaç tacı dış konturlu (`blob`); düz renkli basit kutu bırakma.
  - Ekranın altı boş çimen kalmaz: ön planda konuya uygun dolu öğeler (sebze tarhları vb.), çimende çiçek/ot, arka planda ince hareket (kelebek, güneş ışınları, bulut).
  - **Parlaklık/ışık katmanı YOK (15 Aralık 2026, kullanıcı)**: tüm ekranı kaplayan sıcak/beyaz ton katmanı, karakterlerin üstüne düşen büyük güneş halesi gibi şeyler renkleri soldurur, "rahatsız edici". Işık efekti yalnız gökyüzünde/arka planda kalır; karakterler ve ön plan tam doygun renkte görünür. `lightsSVG` boş döner.
  - Efektler (`fxWorld`): darbede yıldız patlaması + kısa flaş, inişte toz, fışkırmada kesek/damla, kemirmede kırıntı, büyümede odak çizgileri, sihirde parıltı; karakterlere ezilip-esneme yayı (`sqz`).
- **2.5D zorunlu**: zemin gerçek perspektifle ufka kaçar, bloklar/binalar/mobilya üst-yan yüzlü kutu, hiçbir şey havada durmaz, her şey zemine oturur. Ayrı 3D (Three.js) yok, Motion Canvas yok.
- Atmosfer: uyumlu renk paleti, ışık hüzmeleri/glow, kenar ışığı, katmanlı parallax, detaylı mekân (sade/boş arka plan yok). Mekân konuya uygun.
- **60 fps**. Shorts 1080x1920 (25–35 sn; 3D oda kütüphanesi `lib3d.js` motorda `CXS=960` (uzun video), Shorts projesinde `CXS=540` yap, en fazla 58 sn), uzun video 1920x1080.
- Üst üste binme yok: karakterler birbirine, altyazıya, efekte girmez; eller gövdeye/prop'a girmez. Yakın çekimde başka karakter yarım kesik kalmaz; kamera çok yakın olmaz.
- Gözler: konuşurken/gülümserken kapalı (∩) göz yok. Konuşmayan boş boş kameraya bakmaz; göz bebekleri konuşana/olaya bakar.
- Konuşurken gövde zıplamaz/sallanmaz. İfade olaya uygun (korkarken gülmez). Karakter yürüdüğü yöne döner; arkası dönükken ağız sırtta görünmez.
- Söylenen ile ekranda olan birebir uyuşur.
- Reddedilenler: 5 Kasım duygu efektleri (göze kalp vs.), "ACT" beden dili/kamera punch yükseltmesi.

## Hikâye
- İlk saniyede aksiyon + merak (konuşmalı giriş yok); tuhaf durum → komik sonuç → final esprisi, loop sonu.
- Abone/yorum çağrısı sadece son 2–3 sn'de ve sabit yorumda. Duyuru Shorts'u yok.
- Kitle yaşını yükseltmek hedef; içerik "çocuklara özel" sınıfına düşmesin.
- İzleyiciyi oyuna kat: cevabı/sonucu izleyiciden sakla (ör. sessiz sinemada kartın arkası izleyiciye dönük, cevap ancak DOĞRU anında görünür). "Sen bildin mi?" sorusu ancak izleyici gerçekten tahmin edebildiyse sorulur.
- Her olayın bir sebebi olsun (karakter neden koşuyor/kovalıyor?). Denemeler/tekrarlar her seferinde büyür (üçleme: 1 basit, 2 daha iyi, 3 en çılgın).
- Pandomim/eylem bir bakışta okunmalı: soyut el hareketi yerine eşya kullan (çoraptan hortum, kulak vb.).
- Seri bölümlerde aynı iskeleti kopyalama: mekân yerleşimi, final esprisi ve sahne sırası değişsin.
- Düşünce balonundaki "yanlış" damgası ikonu kapatmaz (köşede küçük çarpı).

## Shorts büyüme kuralları (15 Aralık 2026, kullanıcı: "bundan sonra videolarımı bu kurallara göre ver")
Kanal analizi sonucu: viral dalga (Doktor 3M, Fıstık Eve Geldi 1,9M, Pıtır Uzayda 1M) sönüyor, yeni Shorts ilk testte kaybediyor. Her yeni Short:
- **Süre ~35 sn, en fazla 38 sn** (kullanıcı 15 Aralık 2026 güncelledi; dg 43 sn, hs 42 sn fazlaydı). Senaryo yazarken satır sayısını buna göre kıs.
- **İlk saniye diyalogsuz görsel olay**; fikir tek cümlede anlaşılır (ör. "Doktor Pofi Fıstık'ı muayene ediyor"). Konuşmayla, kural anlatmayla açılma.
- **Az diyalog, dil bağımsız gag**: hikâye sesi kapalı izleyen ve yabancı izleyicide de anlaşılsın; olay ekranda görünsün.
- **Kazanan formatlara öncelik**: Doktor Pofi serisi, Fıstık'ın ilkleri (eve geldi, ilk banyo, ilk kar…), Pıtır uzayda. Yeni fikir önerirken önce bunların devamını öner, sonra aynı kalıpta yeni varyasyon.
- **Başlık**: karakter adı + tek cümlelik durum + bir emoji (ör. "Doktor Pofi Fıstık'ı Muayene Etti 🩺").
- **Sabit yorum**: izleyiciye sonraki bölüm için seçim sorusu ("Doktor Pofi sırada kimi muayene etsin?").
- Abone çağrısı yalnız son 2 sn'de.
- Teslimde kullanıcıya hatırlat: günde en fazla 1 Short; eski videoları silme; toplu ayar değişikliği yapma; bot/recovery paketi alma; "shadowban" sitelerine güvenme.
- Kullanıcı Studio verisi (izlendi/kaydırıldı oranı, ortalama izlenme yüzdesi, elde tutma) paylaşırsa yeni videoyu ona göre ayarla: hangi metrik düşükse onu düzelt.

## Sahne yerleşimi (2.5D oda)
- Seyirci karakterler oyuncunun (kameranın baktığı ana karakterin) ARKASINA dizilmez; kenarlara ve farklı yüksekliklere yay (ör. kedi TV'nin üstünde). Yerleşimi `qa3d.py` ile doğrula.
- Telefonda okunurluk: Pofi/Pıtır ekranda en az ~230 px boyunda; geniş planda ekranın yarısı boş duvar kalmasın.
- SVG içindeki küçük/ölçekli yazılarda Türkçe harfler (Ğ, İ, Ş) bozulabilir; TV/ekran içi yazı yerine ikon kullan ya da render'da kontrol et.

## Ses / ElevenLabs senaryosu
- Her karakter için TEK kod bloğu (pofi.mp3, pıtır.mp3, bıdık.mp3), satır başında numara yok, BÜYÜK HARF yok, etiketler İngilizce ([excited] vb.), konuşma sırası ayrıca verilir.
- İngilizce okunabilecek Türkçe kelimelerden kaçın veya fonetik yaz (son, plan, top, kart, can, level, boss, tren, spor, kral, prize).
- Sesler: Pofi "Teddy Twinkle", Pıtır "Adik M - Playful Cartoon", Bıdık'ı Serkan kendisi seslendirir.
- Müzik belirgin, konuşmada kısılır; ~-14 LUFS.
- Müzik gerçek enstrümanlı: `motor/score.py` (GeneralUser GS soundfont). `cue(mood,t0,t1,bpm,key)` (sneaky, march, happy, tense, sleepy) ve `stinger()` (fanfare, sadtrombone, hit, rise, fall, elephant, drumroll); `add(mix, x, t, gain, music)` ile `sfx.Mix`e eklenir. Kurulum satırları dosyanın başında. Bölüm bölüm RMS ölç, iklim sesi geri kalandan en fazla ~5 dB yüksek olsun.

## Teslim paketi (her videoda)
- MP4 + kısa açıklama + neyin kontrol edildiği ("sıfır hata" deme).
- Başlık, Açıklama, Etiketler, Sabit yorum: HER BİRİ AYRI kod bloğunda, blokta sadece yapıştırılacak metin (etiketler de kendi kod bloğunda: virgülle ayrılmış tek satır, toplam ≤500 karakter, YouTube Studio mobilde "Etiketler" alanına tek seferde yapıştırılır).
  - Başlık orta uzunlukta (6–7 kelime), en az bir karakter adı + komik olay, bir emoji.
  - Açıklama "Komik çizgi film serisi…" ile başlar, #çizgifilm #animasyon #komik önce.
  - Etiketlerde hatalı yazımlar (cizgi film, pofi pitir, cizgi atolye) ve İngilizce etiketler de olur.
- "Kitle: Hayır, çocuklara özel değil".
- TikTok: başlık + hashtag tek satır, tek kod bloğu.
- Uzun videoya 1280x720 kapak: gerçek video karesi (altyazısız), büyük kalın Türkçe yazı, yazı yüzleri/önemli öğeleri kapatmaz. Shorts'a kapak yok.

## Üretim sistemi (Serkan'ın "Professional Animation Production Master System" belgesi, 15 Aralık 2026)
Her yeni videoda bu akışı izle (kanalın mevcut kurallarıyla birlikte):
1. **Fikir analizi**: ana fikir, çatışma, uygun karakterler, görsel/komedi fırsatları, zayıf noktalar.
2. **Hikâye**: kanca (ilk 1–3 sn olay, ilk 5 sn izleme sebebi; hook hikâyeyle bağlı, yanıltıcı değil) → sorun → ilk deneme ters teper → tırmanma → doruk → çözüm (önceki olaylara bağlı) → final esprisi. Kabaca 15–30 sn'de bir yeni gelişme; hikâyeye katkısı olmayan sahne çıkarılır.
3. **Storyboard** (render'dan önce, kullanıcıya kısa tablo): sahne no, süre, mekân, karakterler, amaç, aksiyon, ifade, kamera açısı/hareketi, diyalog, ses/müzik, ışık, geçiş.
4. **Karakter tutarlılığı**: renk, oran, yüz, kıyafet sahneden sahneye aynı; tepkiler karakterin kişiliğine göre farklı (herkes aynı tepkiyi vermez).
5. **Animasyon/kamera**: Disney ilkeleri, rastgele kamera hareketi yok; komedide tepki planı ve vuruş öncesi kısa duraklama; seyirci mekânı hep anlar.
6. **Ses**: efektler kareye senkron, aynı efekt tekrar tekrar kullanılmaz, diyaloğu bastırmaz; telifsiz/kodla üretilmiş ses.
7. **QA**: hikâye akışı, tutarlılık, akıcılık, kadraj, ses senkronu, çözünürlük, gerçek 60 fps; "sıfır hata" denmez, analiz verisi uydurulmaz, viral vaadi verilmez.
8. **YouTube paketi**: 3 başlık seçeneği, 2 kapak (thumbnail) fikri (Shorts'ta yalnızca fikir), açıklama, sabit yorum, hashtag + ayrı kod bloğunda etiketler.
- Belge "her karaktere her videoda yer verme" diyor; kanal kuralı "Fıstık, Mırmır, Dino her videoda görünür". Kullanıcı aksini söyleyene kadar yan karakterler görünür kalır ama yalnızca hikâyeye katkı verdikleri bir gag'le.

## Kalite kontrolü (teslimden önce)
1. `smoke.py` ile JS hatası taraması.
2. `ovl.py` ile 0.25 sn aralıkla karakter çakışması + kenar kesilmesi. 3D oda sahnelerinde `python3 motor/qa3d.py <proje> 0.25 "T-D:14-19,..."`: gerçek boyanmış pikselleri karşılaştırır (üst üste, kenardan kesik, telefonda küçük); bilinçli geçişler/saklanmalar izinli aralık olarak verilir.
3. Tüm videodan 20 sn'de bir kare → tek contact sheet, insan gözüyle bak; hataları düzelt, sonra render. Render öncesi `storyboard.py` çıktısı kullanıcıya gider.
4. Final render `MB=4` ile; sonra `jumpcheck.py` ile donma/sıçrama taraması.
5. Her proje bitince yedekle (zip), hiçbir dosya kaybolmasın.

## Mekân her videoda değişir (18 Aralık 2026, kullanıcı)
- Her videoda aynı mekânı kullanma: mekânı konuya göre seç, arka planı her videoda bir öncekinden daha zengin ve gelişmiş yap.
- motor2d setleri `motor2d/src/set_*.js`: `set_kulube.js` (kulübe içi), `set_senlik.js` (açık hava bahçe şenliği; balon makinesi `SEN_CFG.BONK`), `set_gunes.js` (tepe + roket + buzlu asteroit + yüzlü güneş; örnek `projeler/gunes`), `set_uzay.js` (uzay gemisi kokpiti; örnek `projeler/uzay`), `set_salon.js` (yaz salonu, duvarda klima; `SAL_CFG.temp/cold`). Yeni konu → yeni set dosyası, aynı arayüz (room, sideProps, copier, lights, front).

## Kalıcı üretim standardı — Usta sistemi (22 Aralık 2026, kullanıcı onayı)
Yeni video: `projeler/kardan`'dan `render.py jumpcheck.py sfx.py score.py dbg.py b.sh .gitignore` kopyala (`dbg.py` içindeki proje yolunu değiştir); sahneye `const USTA=` yaz (fizik + usta katmanı `build.py`'de otomatik eklenir).
- **Kollar**: yalnız rig'in kendi kolu ve yuvarlak eli. Eldiven/avuç şekli, gövdenin önünden geçen kol YOK (kullanıcı "çok kötü" dedi).
- **Tutuş**: bak → uzan → dokun → kavra → taşı → koy → bırak (`USTA.holds`). El tuttuğu nesneden ayrılmaz; `ustaQA()` ile ölç. Nesne havada kalmaz.
- **Yüz**: her duygunun kendi ağzı; hep aynı düz ağız yok. Önemli anlarda göz kırpma yok (`USTA.noBlink`).
- **Bakış**: konuşan yoksa herkes o an hareket eden nesneye bakar (otomatik).
- **Kadraj**: pencere kenarları karakter aralarına denk gelsin (`fix:{x,z,gs}`), geniş + orta + yakın planlar karışsın; karakter kesilmesin, geniş planda küçük kalmasın.
- **Hikâye**: ses kapalıyken de anlaşılır; ilk saniyede olay, üçleme, sebep-sonuç zinciri, son kare başa bağlanır.
- **Mekân**: her videoda yeni set, fonda ince hareket ve olaya tepki veren öğeler.
- **Teslim**: bitmiş videoyla birlikte, istenmesini beklemeden başlık, açıklama, etiket, sabit yorum ve TikTok metni verilir.
- **Merak sona kadar (22 Aralık 2026, kullanıcı)**: her video fikri "ne olacak acaba" diye sonuna kadar izletmeli. İlk saniyede açık bir soru doğur (ör. geri sayım), cevabı yalnız son 5 sn'de ver, arada sahte rahatlama + büyüyen tehlike koy, ipucu baştan ekranda dursun.
- **Seslendirme**: kullanıcı ElevenLabs ile kendisi yapar; yeni bölümde önce metni ver, mp3 gelince sahneyi sese göre zamanla (kullanıcı sessiz istemedikçe).
- **Metin uzunluğu (22 Aralık 2026, kullanıcı)**: ses ASLA hızlandırılmaz, videoda geldiği gibi kullanılır. Metni baştan 35–40 sn'ye sığacak yaz: toplam ~55–60 kelime, satır başına 2–8 kelime; kalan süre sessiz aksiyona ayrılır.
- **Uzun video metni (22 Aralık 2026, kullanıcı)**: konuşma toplamı (boşluklar hariç) 9–10 dk, asla 9 dk altı değil. Süreyi `projeler/gunesici/hesap.py` ile ölç (434 gerçek satırdan: Pofi .26+.0621·harf, Pıtır .30+.0655·harf, Bıdık .29+.0657·harf sn). DİKKAT: son videolarda gerçek süre tahminin ~0,90–0,93 katı çıktı, tahmini en az 10 dk 5 sn tut. **27 Aralık 2026 kullanıcı: karakter başına TEK blok, pofi1/pofi2 diye bölme** (Eleven v3 tek seferde 5.000 karakter alır, blok onun altında kalsın). Eski biçim: karakter başına 2 dosya (pofi1/pofi2…).

## Uzun video hattı (motor2d, yatay; 22 Aralık 2026)
Örnek: `projeler/gunesici` ("Güneşin İçine Girdik", 11 dk 32 sn, 190 replik). Yeni uzun videoya onu kopyalayarak başla.
- **Yatay mod**: sahneye `const YATAY=1` yaz. Görünen alan motor x −420..1500, y 840..1920; merkez x=540 ve zemin aynı kalır. Planlar `fix:{x,z,gs,push}` ile verilir. Dikey projeler etkilenmez.
- **Ses**: mp3'leri `ses/P1,P2,T1,T2,B1,B2.mp3` yap → `hizala.py` (satırlara böler, `seg.json`) → `lines.py` (aralar `G`) → `../../motor2d/build_audio.py`. Ses hızlandırılmaz.
- **Oyunculuk**: `senaryo.txt` etiketleri (`src/tags.js`) duygu, el ve dinleyici tepkisini otomatik verir; özel anlar `EX(...)`, satıra özel kadraj `SHX`, ek plan `X.push`.
- **Kontrol**: `sheet.py out.jpg 1-40` (satırlar) veya `sheet.py out.jpg t:1.2,3.4` (anlar). Geçiş anlarına ayrıca bak: hatalar en çok orada çıkıyor.
- **Render**: `cek.sh` (4 işçi, 1920x1080, MB=1; ölçülen hız ~26 kare/sn). Render sürerken `b.sh` çalıştırma.
- **Mix**: `mix_gunesici.py` olay zamanlarını repliklerden hesaplar. **Kapak**: `kapak.py` (`#temiz` altyazısız kare).
- Set: `motor2d/src/set_gunesici.js` (bahçe, uzay, tünel, kaydırak, fabrika, kapı, merdiven, kalp odası, gökkuşağı).

## 3B özel bölüm (tek seferlik)
`projeler/golge3d`: Blender (bpy 5.3.1, Cycles CPU, 6 örnek + gürültü temizleme) ile gerçek 3B Pofi & Pıtır. Yalnız kullanıcı isterse kullanılır; varsayılan üretim motor2d olarak kalır.

## Oyun hamuru (stop-motion) testi (25 Aralık 2026, kullanıcı istedi; onay bekliyor)
`projeler/hamur`: Blender ile hamur görünümü, konuşmasız 10 saniyelik dikey test (tahterevalli, parçaları karışan Pofi, Pıtır, Hoppo Dayı). Yalnız kullanıcı isterse kullanılır.
- Kurulum: `python3 -m venv /opt/bl && /opt/bl/bin/pip install bpy numpy` (~1 GB). Ekran kartı yok; 1080x1920'de poz başına ~21 sn.
- `hamur.py` malzeme (parmak izi, poz başına yüzey titremesi), yüz parçaları, karakterler (ölçüler `kupistan/src/karakter.js` ile aynı); `sahne.py` park seti; `film.py` saniyede 12 poz (`cek 1080 4`, kaldığı yerden sürer); `./bak.sh out.jpg sütun t..` önizleme; `mix.py` ses. Çıkış 24 fps, her poz iki kare.
- Bitmiş test: `videolar/TEST_Hamur_Tahterevalli.mp4` (10,25 sn; 123 poz yaklaşık 45 dk çekildi, 35 saniyelik Short yaklaşık 2,5 saat sürer).

## Defter karalaması testi (25 Aralık 2026; kullanıcı SEVMEDİ, yeniden önerme)
`projeler/defter`: kareli deftere kalemle çizilmiş görünüm, konuşmasız 10,5 sn (dev silgi kovalar). `film.js` tek dosya: `cz()` titreyen çizgi + tarama boyama, `kar()` Pofi/Pıtır/Hoppo, `ufak()` Fıstık/Mırmır/Dino, `silgi()`, `IZ` ile gerçek silinme. `python3 render.py bak out.jpg sütun t..` önizleme, `cek` tüm pozlar (12 poz/sn, 126 poz 15 sn sürer), `mix.py` ses (`../hamur/mix.py` efektlerini kullanır). Bitmiş test: `videolar/TEST_Defter_Silgi.mp4`.

## Altı tarz testi (26 Aralık 2026, kullanıcı istedi; onay bekliyor)
`projeler/tarz`: aynı karakterler altı ayrı malzemeyle, her biri 15 sn ve konuşmasız. `kit.py` ortak kit (`kars(ad,'pelus|jole|folyo|kagit|vinil')`), `film_<ad>.py` sahneler: pelus (ip çekilince küçülen Pofi), minik (dev kurabiye ve dev Mırmır), jole (kaydırakta birleşenler), balon (şişen Pıtır), deniz (yüzgeç ve balina), kagit (karton tiyatro).
- `W=300 /opt/bl/bin/python film_x.py bak out.jpg sütun t..` önizleme; `./cek.sh` `sira.txt` sırasıyla çeker (720x1280, kare başına ~8,5 sn, kaldığı yerden sürer); `mix.py <ad>` ses; `./bitir.sh <ad>..` birleştirir ve 1080x1920'ye büyütür. `gor()` göz kapaklarını da açar: `poz`dan önce çağır.
- **İç içe geçme**: 3B'de büyüyen/uçan karakter ötekinin içinden geçmesin diye derinlik (y) farkı ver; taşınan şey taşıyana değsin (sal balinanın sırtına, su sütunu sala).

## 12 Kat (uzun 2D zombi bölümü, 26 Aralık 2026)
`projeler/onikikat`: 1920x1080, 60 fps, 12:11, 193 replik. Ekranda kat numarası + 12:00'dan geri sayım; her katın rengi, mekânı ve zombi kuralı farklı. Kan yok; zombiler ve Hırıltı Baba kendi tasarımımız. İpuçları: pilot şapkası (3. kat), dolap arkasındaki yazı (5), Pıtır'ın yeşil kolu (4-9), uyuyan Mırmır'a dokunulmaması (6), kırmızı düğme (1 ve 12).
- **Dosyalar**: `src/onikikat.js` (oyunculuk, yollar, kadraj), `src/onikikat_sahne.js` (zaman çizelgesi, çekimler, zombiler, efektler), setler `motor2d/src/set_bina.js` + `set_bina2.js` + `set_bina_zengin.js` (`ZENG(html)`, `zdef`, `BN.kalici()`: ortak gölge/ışık tanımları; `<!--DV-->` duvar, `<!--ZM-->` zemin eki).
- **Ses**: `hizala.py` → `lines.py` (aralar `aralar.json`) → `../../motor2d/build_audio.py .`; `olay.py` + `mix_onikikat.py` → `mix.wav`; `sesqa.py`, `duyulur.py`.
- **Önizleme**: `./bak.sh <önek> "t/t/t/t/t/t" …` (derler + kare sayfası), `yakin.py`, `buyut.py out.jpg "sn@ID"`, `tum.py <klasör> <adım> [a] [b]` (tüm film kare sayfaları), `zaman.py "ifade"` (zaman hesabı).
- **Kontroller** (hepsi paralel, ~2 dk): `zel.py` (zombi elleri), `yer.py` (havada/duvarda/eşya içinde duran), `altyazi.py` (altyazı ve sayaç altında kalan), `cakis.py` (karakter çakışması), `elkafa.py` (baş üstüne gelen el), `cekim.py` (yakın çekim kareleri), `pop.py` + `tara.py 0..3 4` (sıçrama, JS hatası).
- **Kare kare süreklilik**: çekimden önce `el.py 0..3 4` (el, göz, ağız, eğim, dönüş; `*` kesmedeki satır, sayılmaz) ve `tekdurum.py 0..3 4` (konum, kamera, görünürlük); çekimden sonra her parçada `tekkare.py k 8` (tek karelik parlama) ve `kesme.py k out.jpg` (kesmeden sonra tek kare görünen şey), `ani.py k out.jpg` (çekim ortasında tek karede beliren, kaybolan ya da büyüyen şey).
- **Çekim**: `./parca.sh 0 7` (8 parça, ~20 kare/sn) → `pq.sh k sayfa.jpg` (parça kontrolü + kare sayfası) → `birlestir.sh`. Kapak `kapak/kapak.py` (`kapak.jpg`, `kapak2.jpg`).

### Bu bölümde öğrenilenler (her 2D videoda uygula)
1. **Hata yok**: kullanıcı tek örnek verince yalnız onu değil, aynı türden her şeyi tara ve düzelt; sormadan.
2. **Havada durma**: kişi, eşyanın arkasında/önünde olduğunu zemin derinliğiyle göstermeli. Bir karakter dolabın, sepetin veya zombinin tam arkasında durursa "üstünde duruyor" gibi görünür: yana kaydır ya da kesmede yer değiştir.
3. **Zombiler simetrik**: iki kulak, iki göz, iki kol eşit; kollar omuzdan yumuşak iner, eller yuvarlak ve ağzın/gövdenin önüne gelmez. Yön değişimi sürekli (`yon`), aniden dönmez.
4. **Kenar**: arka plandaki kişi kadrajda yarım kalmaz (`KNR` gizler); giren/çıkan yürüyen hariç.
5. **Altyazı payı**: ayak ve gölge isim etiketine değmez (yakın çekimde `gs` ≤ 1772); üstteki sayaç yüz kapatmaz.
6. **Efekt sırası**: toz bulutu (`tozB`, tek konturlu) karakterin ARKASINA ve ayak hizasına çizilir, yüzü kapatmaz.
7. **Çizim düzeyi**: eşyada degrade + kalın kontur + parlama + gölge, duvarda desen, zeminde derz ve yansıma. Kahraman araç (helikopter) ekranda büyük ve ayrıntılı olur. Düz renkli basit kutu bırakma (kullanıcı: "çizimler aşırı çok basit").
8. **Etkileşim ve fizik**: el tuttuğu nesneye değer, basılan düğmeye basılır; düşen hızlanır, ağır olan yavaş kalkar, her şey zemine oturur.
9. **Başın arkası boş**: hiçbir eşya, tabela veya arka plan kişisi bir karakterin başının tam arkasına denk gelmez (şapkasının üstünde duruyor gibi görünür). `cekim.py <klasör>` her yakın çekimden bir kare verir, hepsine bak.
10. **El başın üstünden geçmez**: karşı taraftaki nesneye uzanan el yay çizerek başın üstünden dolanır ya da nesne o elin tarafına konur. `elkafa.py 0..3 4` filmin bütününde ölçer.
11. **Devrilen eşya kutudur**: yere yatınca üst yüzü ve kalınlığı görünür (`DLP`); toz arkasından ve yanlarından çıkar, üstüne köpük gibi oturmaz.
12. **Yer değiştiren iki kişi**: biri havalanmadan öteki altına girmez; kadrajdan çıkan kişi tam çıkar, eli kenarda asılı kalmaz (`cakis.py` "kenar" satırları).
13. **Tek karelik sıçrama yok**: her geçiş (el, bakış, duygu, dönüş) önceki geçiş bitmeden başlarsa o anki yarım hâlden sürer (`motor2d` artık böyle). Kesmeyle aynı ana denk gelen el tutuşu, ışık, altyazı ve balon kesmeden önceki son karede bitmez, sonraki ilk karede zaten yerindedir. İp çekme gibi tekrarlı hareketler aç/kapa değil, yumuşak ağırlıkla başlar ve biter.
14. **Yan kişi ve eşya da sıçramaz**: arka plandaki zombinin pozu (durma/koşma/uzanma) tek karede değişmez, `W:WZ(t,f)` ile 0,2 sn'de karışır. Eşya, balon, tabela, fıskiye birden belirmez ya da yok olmaz: büyür, kayar, düşer ya da kapının/kenarın arkasına girer (`BLN`, `PERDE`, kapı kırpması). Kesmede yeri değişen kalabalık, kesmeden önceki yerinden ve boyundan devam eder. Hızlı yanıp sönen ekran/ışık yok (saniyede en çok 1 kez).
15. **Dekor da havada durmaz**: ampul telin üstündedir ve tel aşağı sarkar (yukarı kemer yapmaz), çiçek dizisi/kepçe çubuğa asılıdır, kablo ve boru eşyada biter, taşıyıcı direk konturun dışına çıkmaz. Tek çizgi kadar ince yaprak çizilmez, iki yanı eşit genişler (`saksi`, sera bitkileri).
16. **Sap, direk, lamba, tablo başın arkasından geçmez**: çiçek sapı kafadan çıkıyor, lamba şapkaya konmuş gibi görünür. Kalabalığın durduğu yerde arka plana yüzlü çiçek/uzun direk koyma; duvar süslerini kişilerin arasına denk getir. Perde sütunla, tabela eşyayla çakışmaz; duvarda boş çerçeve olmaz.
17. **Gergin yüz gülümsemez**: zorlanan (`effort`) ve endişeli (`nervous`) yüzün ağzı aşağı kıvrık ya da dişleri sıkılıdır. Kedi başın üstünde ÖNDE çizilir ve şapkaya değer (`HDH`).
18. **Çekimden önce her kattan 4-5 tam boy kare** (`python3 tam.py <klasör> sn sn…`, 1920x1080) aç ve yalnız arka plana bakarak "bu neye bağlı, neyin önünde, neyin arkasında" diye sor; küçük kare sayfasında bu hatalar görünmüyor.
19. **Yarım kalan çekim**: `render.py` var olan kareyi atlar. Çekim durdurulduysa yeniden başlamadan önce `fr/` boşaltılır, yoksa eski kareler filme karışır.
20. **Başa binen (kedi vb.) başla birlikte hareket eder**: taşıyan zıplayınca, ezilince ya da eğilince üstündeki de aynı anda gider (`onikikat_post.js` içindeki `CSt` sarmalayıcısı, `bodyCommon` ile). Yoksa kedi yüze düşer ya da havada kalır.
21. **Yüksekte duran karakterin altı boş olur**: merdivenin veya direğin dibinde başka biri durursa üstteki onun başında duruyor gibi görünür; o kişiyi nesnenin öbür yanına al.
22. **Aynı kadrajla biten kesmede kimse kaybolmaz**: kayan kamera sonraki planın kadrajında durursa, kenarda yarım kalan eşya kesmede birden yok olur; kamerayı onu tamamen dışarıda bırakacak yere kadar götür.
23. **Ele alınan eşya boyut değiştirmez**: masadaki boyu ile eldeki boyu farklıysa 0,5 sn'de yumuşak geçer; ışık, projektör ve tabela aç/kapa değil, kısılıp açılır.

24. **Ter damlası başın üstünde durur**: yandaki damla araba sapına ve kalkan ele değiyordu; `TERP` (post) damlanın yerini verir, `ter.py` filmin bütününde ölçer.
25. **Başın iki yanından eşya çıkmaz**: arkadaki tava, tabak gibi yuvarlak eşya şapkanın kenarından yarım görünürse kulak gibi durur; yerini değiştir. `arka.py` ana karakterin tam arkasında uzun süre duran zombileri bulur.
26. **Kol gövdenin öbür yanına geçmez**: `H:{m:'both'}` yandaki hedefe iki eli birden uzatır, uzak kol gövdenin altından çıkar; kullanma. İki elle çekilen halat karakterin başının TAM üstünden iner. `capraz.py` filmin bütününde ölçer.
27. **Söylenen ekranda görünür**: çekimden önce bütün replikler tek tek okunur ve o anın karesiyle karşılaştırılır (eşya, sayı, kıyafet, hareket). "Burnunu tutuyorsun" denince burunda mandal, "ağzımda terlik var" denince terlik, "yüzlerce zombi" denince kalabalık olur; soru sorulan kişi kadrajdadır. İyileşen kişi zombiyken giydiği kıyafetle kalır.
28. **Başlık sade kalmaz (26 Aralık 2026, kullanıcı: "başlık çok sade")**: karakter adı + olay + sonucu ("Pıtır Düğmeye Bastı, Zombiler İçeri Daldı!"), en çok ~50 karakter; bölüm adları da merak uyandırır ("Asansördeki Kim?"), sonu ele vermez. Kapakta zombiler zeminde durur, başların arkası boştur (`kapak/kapak.py hizli` yalnız kompozisyonu yeniler).
29. **Dikey fragman kalıbı (26 Aralık 2026, 12 Kat)**: (a) çekimler film sırasıyla dizilir, sayaç geri atlamaz; (b) her katta 1-3 saniye, üstte tek kısa soru yazısı ("ISIRILDI MI?", "KİM BU SES?"), altta tek cümle; (c) cevap verilmez: kötünün kim olduğu, çözüm ve final gösterilmez, duvardaki ipucu yazıları silinir; (d) son çekim ilk çekime bağlanır ("Basayım mı?" → "Sakın basma!"), son 2,4 saniyede filmin adı + "TAM BÖLÜM KANALDA!"; (e) ayaklar y≈1370, altyazı y 1412-1590, üst sayaç y<325, büyük yazı y 400-640. Dikeyde 16:9 için kenarda gizlenen dev oyuncular `kn:1` ile açılır. Konuşan karakter kadrajda yoksa hareketsiz sahne değil, olayın sahnesi konur. Kelime sonları `data.json` tahminidir: kesme yeri 20 ms'lik ses düzeyinden bulunur (`SONU`). Kod: `projeler/onikikat/src/fragman.js`, `fragman.py liste|bak|cek`, `mix_fragman.py`.
30. **Dikey fragman, 2. sürüm (Sıfır Dünyası, `projeler/sifirdunya/src/fragman.js`)**: çekim satırında `d:{PA:-280}` karakteri arkadaki çiçek/kule başa şapka gibi denk gelmesin diye yana alır; `look`/`emo` bakışı ve duyguyu o çekim için değiştirir; `win` büyük sistem penceresini dikey kareye göre yeniden çizer (film pencereleri kapalı); `sil` silinme duvarını koşanın arkasına getirir. Ağız, filmin o anını değil fragmandaki sesi izler (`amp`/`visAt` sarmalı): söz başka çekimin üstüne konabilir. Zemin yolları dikey kare için aşağı uzatılır (`V1500H`→`V2600H`), yoksa altta şerit görünür. "Şuna bak" denen şey, söz başlarken ekranda görünür olmalı (dağ önce durur, sonra kalkar). `[a,b,başlangıç,kelime]`: cümlenin yarısından alınan seste altyazının ilk kelimesi. Oyuncu kopyalarında id kalmaz (`slot_PA`): el/kol saydamlığı id ile değil sıra ve yerle bulunur.
31. **Dikey fragman, 3. sürüm (Sıfır Dünyası 2, `projeler/sifirdunya2/src/fragman.js`)**: yeni alanlar `emo:{T:'fear',PA:'fear'}` (karakter başına duygu: tehlikede gülümseyen yüz kalmasın), `y:.6` (ağır çekim, çekim süresi uzar), `win:'sv'` (sayan seviye penceresi). Setler sayfa açılırken önbelleğe girer (`SETC`): zemin uzatma yaması sonrası `SETC` boşaltılmazsa altta şerit kalır; `V1500 H` ve `V1700 H` ikisi de uzatılır. Kadrajın kenarında kesilen karakter `v` listesinden çıkarılır, kamera kalanlara göre ortalanır. Bir cümle iki çekime bölünecekse kesme yeri 20 ms'lik ses düzeyinden bulunur. Son çekim: göz `ust()` içinde yuvarlak pencereye çizilir ve "tam arkanızda" → ilk çekim "Herkes arkama!" diye başa bağlanır. Vuruş kareden hemen önce kesilir, sonucu gösterilmez. Akış: `fragman.py bak` → `liste | tail -1 > fragman_ses.json` → `mix_fragman.py` → `fragman.py cek 0..3 4` (paralel) → `fragman_bitir.sh`.
32. **Dikey fragman, 4. sürüm (Sıfır Dünyası 3, `projeler/sifirdunya3/src/fragman.js`)**: (a) **omurga göstergesi** `m:[[sn,yüzde],..]`: üstte tek bir sayı (Bıdık'ın gölgesi %100 → %10) çekimden çekime yalnız azalır; sıfır olup olmadığı gösterilmez, izleyici filme gider; (b) **kusursuz döngü**: son çekim (`y:.33` ağır çekim) ilk çekimin film anında ve aynı kamerada biter; (c) `sil` ele veren yazıyı/gözyaşını `dyn` katmanlarında da siler; `iz:'O'` ayağın altına kırmızı kesik halka çizer; `h:23` altyazı satır genişliği; `gz:1` güneşi göstergenin arkasından kaldırır; `ant:1` koyu devin önünde Pıtır'ın anten sapına açık kenar verir; (d) `fl:1` **doruk nesnesi kendi yoluyla uçar**: filmdeki tur dikey kareye sığmadıysa nesne (terlik) fragman katmanında Bezier yolla elden hedefe çizilir, bakış onu izler, film nesnesi kadraj dışındaki bir anda tutulur, çarpmadan kesilir; (e) ikinci Pıtır'ın ağzı için `KM` `CURT` üzerinden `CAST[CURT].amp`'a bakar; (f) `d` ile kaydırılan oyuncunun eşyası (Mırmır'ın sepeti) onunla kaymaz: kamerayı kaydır; (g) kesme başındaki eski kelime kuyruğu 20 ms ses tablosuyla bulunur; (h) yalnız bir bölüm değiştiyse `cek 12..15 16` ile son çeyrek yeniden çekilip `frd/3.mp4`'e birleştirilir.

## "Kahramanlar" serisi (22 Aralık 2026, kullanıcı onayı)
Partlı süper kahraman serisi: Part 1 "Zorgon Geldi" (`projeler/kahraman`, sahne `src/part1.js`), Part 2 Fıstık kovalamacası (Zorgon altıncı taşı alır, kahramanlar küçülür), Part 3 minik kahramanlar güçlerini birleştirir. Her partta gerçek savaş ve bol efekt olur, sonunda "DEVAMI PART X'DE".
- Kostümler `motor2d/src/kahraman.js` (Pofi kalkan, Hoppo Dayı şimşek çekici, Pıtır yeşil dev, Bıdık demir zırh; `KAHR` ile açılır), kötü karakter `zorgon.js` (`ZOR`, onaylı ölçek .62, uçan disk), set `set_sehir.js`.
- **Telif**: başlık, açıklama, etiket ve videoda film/karakter markası (Marvel, Avengers, Thor, Hulk, Thanos…), logo veya film müziği kullanılmaz.
- **Kostüm kararı (22 Aralık 2026, kullanıcı)**: telif riski anlatıldı; kullanıcı Part 1'in ilk kostümleriyle devam etmeyi seçti. Part 2-3 aynı kostümlerle. Daha özgün sürüm git geçmişinde (`tasarim_v2.jpg`, `kahraman.js`/`zorgon.js`).
- **Takım/seri adı: POFENGERS**. Shorts kapağı kullanıcı isteyince `projeler/kahraman/kapak/kapak.py` ile (karakter kesitleri PNG) yapılır; kapak videonun sonuna 0,6 sn eklenir ki mobilde kare olarak seçilebilsin.
- Fıstık'ın kendi tasması çizimde var; üstüne ikinci tasma çizme, yalnız taş eklenir.
- Parçalı kontrol: `on.py out.jpg t1 t2…` (önizleme), `qap.py i n adım` (paralel QA).

## POFENGERS Part 2 (`projeler/kahraman2`) notları
- Derleme `b.sh`, ses `ses.py` (küçülen kahramanların sesi rubberband ile incelir, **süre değişmez**) → `lines.py` → `build_audio.py` → `mix_part2.py`; kapak `kart.py` + `kapak/kapak.py`.
- Yeni set `set_lunapark.js`: `LUN.room/dolap/kapi/makro` (minik dünya). Ortak efektler `kahraman_fx.js` (KF, puf, halka, yazi, isinY…). `ZOR` yeni seçenekler: `kask:°` (yamuk kask), `pamuk:1` (şeker sakal).
- `const USTA=` ayrı satırda yazılmalı: `build.py` bu metni arar, bulamazsa `fix` kameraları sessizce çalışmaz.
- Çekim başına görünen karakterler `SHOTS[].v` listesinde; hareketli kamera `KAM(t)`.

## POFENGERS Part 3 (`projeler/kahraman3`) notları
- "Dev Kedi Zorgon'a Karşı": dosya düzeni Part 2 ile aynı (`src/part3.js`, `src/part3_post.js`, `mix_part3.py`, `kart.py`, `kapak/kapak.py`, `birlestir.sh`). Son kart "ŞİMDİ NE OLACAK?": devamı açık bırakıldı.
- Dev Mırmır: `CSC(t)` ölçek, `CSt` sarmalayıcısı (bakış, göz, ağız), `KAHR.C(t)=6` pati eldiveni (zırh ve kask post'ta gizlenir), `BIN(t)` kahramanlar başında.
- `LUN.makro(t,kay)`: kay verilirse minik dünya sola kayar (koşu). `GUNES(t)` tanımlanırsa set güneşi taşınır ya da gizlenir. `ZOR` yeni seçenek `ciplak:1` (eldivensiz el).
- Kapak yazı tipinde (Luckiest Guy) `İ` yok: kapakta İ içermeyen kelime seç.

## "Yeşil Alarm" serisi (24 Aralık 2026, kullanıcı isteği)
- 3 partlık laboratuvar/virüs serisi (`projeler/yesilalarm1`, metin `metin.md`): bulaşan yeşile döner ve sarılmak ister. İlham alınan filmin adı, logosu, müziği kullanılmaz.
- **Ayla** (laboratuvar bilgisayarı) sesini Claude üretir: `ayla.py` (Supertonic 3, Türkçe `F3` + robot efekti, kullanıcı seçti). Diğer sesleri kullanıcı yükler. Lisans gereği açıklamaya "Ayla'nın sesi yapay zekâ ile üretilmiştir." yazılır.
- huggingface.co artık açılıyor: `faster_whisper` çalışıyor (dosya yolu yerine 16 kHz float32 numpy dizisi ver).
- **Part 1** (`projeler/yesilalarm1`, "Yeşil Alarm"): `src/part1.js`, `src/part1_post.js`, `ses.py`→`lines.py`→`build_audio.py`→`mix_part1.py`, kapak `kart.py`+`kapak/kapak.py` (İ harfinin noktası elle çizilir), `birlestir.sh`.
- Set `motor2d/src/set_lab.js`: `LAB.lab` (laboratuvar), `LAB.kor(t,kay)` (kayan koridor), `LAB.oda` (kontrol odası, kapı `ac`, pencere yüzleri `yuz`, sayaç `sure`), `LAB.holo`, `LAB.ayla`, `LAB.zmb` (zombi görevli, `norm:1` sağlam hali), `LAB.on` (alt ön plan).
- Yeşerme: `ZH` (Hoppo 0..1), `ZPG` (Pofi), `RENKZ(t)` renk çevirir; laboratuvar önlüğü `ONLUK` post dosyasında.
- Part 2'ye kalanlar: saat 02:28'de, Pofi yarı zombi, panzehir en alt katta, Hoppo ve görevliler kapının dışında.

## Zaman (Pofengers uzun video: "Zorgon Zamanı Çaldı!")
- `projeler/zaman/`: 1920x1080, 60 fps, 11:00. Olay anları `src/zaman.js` başında satır numarasından (`sA/eA/wA/aR`) türer; ses değişirse kendiliğinden kayar.
- Set: `motor2d/src/set_zaman.js` (`ZM`): donmuş şehir, atölye, tünel, dinozor vadisi, korsan gemisi, neon şehir, uçan araba, sığınak, saat kulesi. Zorgon'a `sad` ve `scared` ifadeleri eklendi.
- **SES KURALI (kullanıcı 'Pıtır'ın sesi kesiliyor' dedi)**: `lines.py`'ye `LEVEL=.13;TRIM=.0022;PADB=.03;PADE=.09` yaz (her replik aynı seviyede, baş/son kesilmez) ve `mix_*.py`'de `duck()` ile konuşma öncelikli miks kullan. Teslimden önce `sesqa.py` (kesilen hece: 0 olmalı) ve `duyulur.py` (örtülen oran %10 altı) çalıştır.
- **EŞYA KURALI**: eşya havada durmaz, `USTA.tut` ile ele bağlanır (`motor2d/USTA.md` sonu). Kişi yer değiştirecekse kesmede değil, görünmediği çekimde değiştir.
- Sıra: `lines.py` + `build_audio.py` → `b.sh` → `sheet.py x.jpg 1-24` veya `sheet.py x.jpg "e:VUR-.1,KOP+.2"` → `tara.py` (sıçrama) → `cek.sh` → `olay.py` + `mix_zaman.py` → `kodla.sh` → `kapak/kart.py` + `kapak/kapak.py`.
- **Uzun video kapağı (24 Aralık 2026)**: düz video karesi yerine `kapak/kart.py` (saydam figürler) + `kapak/kapak.py` (kompozisyon) kullan: en fazla 2-3 kelime, başlığı tekrar etmez, büyük yüz + net duygu, figürde beyaz kontur, arka plan bulanık/koyu. 168x94 küçültmede okunurluğa bak. Sağ alt köşeye (süre rozeti) önemli şey koyma. İkinci bir fikirle `kapak2.jpg` de ver (YouTube kapak testi).
- Yakın çekimde kadraja sığmayan karakter ve Zorgon otomatik gizlenir (`mkShot` show / `nz`).

## Blok Dünyası (Three.js testi, 24 Aralık 2026, kullanıcı isteği)
- `projeler/blok3d/`: 15 sn, sessiz (konuşmasız) 3B test. Kullanıcı onaylarsa seri olur; varsayılan üretim motor2d olarak kalır.
- `src/dunya.js` (blok dünya, kendi 16x16 dokularımız), `src/karakter.js` (7 karakter; `sekil(k)` 0 yuvarlak, 1 küp; yüz her karede tuvale çizilir, küpte piksellenir), `src/film.js` (`Z` zaman tablosu, `BK` bakış, `AG` ağız, `KOL` eller, `CK` kamera).
- `python3 render.py bak x.jpg 1.2 3.4` önizleme (`B=1` tam boy), `python3 render.py cek 4` tüm kareler (900 kare yaklaşık 5 dk), `python3 mix_blok.py` ses (zamanları `Z`'den okur).
- Oyun markası, logosu, dokusu ve yaratıkları kullanılmaz; başlık ve etikette de yazılmaz.

## Küpistan (uzun 3B bölüm: "100 Gün, Tek Can", 13:27; kendi özgün oyunumuz)
- `projeler/kupistan/`: `senaryo.txt` (güncel metin, 203 replik, 13 bölüm; `senaryo_v1.txt` eski hâli, kullanılmaz), `hesap.py` (süre + `bloklar.md` + `KONUSMA_SIRASI.md`). Kullanıcı `blok3d` testini beğendi: aynı Three.js motoru ve tarz, yatay 1920x1080, bizimkiler HEP yuvarlak.
- Dünya kendi oyunumuz: ortak can = Fıstık'ın tasmasındaki fener; ağaç devrilir; alet = sap + uç + bağ; altı boş duvar çöker; su hafif bloğu taşır. Başka oyunun dokusu, karakteri, arayüzü, üretim ızgarası kullanılmaz. Minecraft adı yalnız bir replikte şaka olarak geçer (seste "Maynkraft").
- Yeni karakterler: Kübo (üst üste iki turuncu kasa, tek kalın kaş, tepesinde yeşil filiz; `kübo.mp3`), Gecegöz (hilal baş, mor yosun pelerin, üç kehribar göz; fısıltısını biz üretiriz), Koca Moloz (dev).
- İpucu: Gecegöz "Kazma!" der, herkes "Kaçma!" duyar. Merdiveni uyurgezer Pıtır kazar, pijamasında hep toprak lekesi var.
- Köylüler Demlikler (çaydanlık gövdeli, para yerine fıkra alır, gülünce buhar çıkarır; Muhtar Demlik = `muhtar.mp3`). Canavarlar: Yankı (arkadaş sesini taklit eder; replikleri `pofi1.mp3` içinde `[creepy whisper]`, efekti biz veririz), Sökücü (destek taşı çalar), Kilim (basanı dürüm yapar), Koca Moloz.
- Üç dünya Büyük Demlik'in ağızlarından girilir: Ters Orman (yukarı düşülür, altın fitil), Cam Çöl (bağırınca çatlar, cam fanus), Uyuyan Bulutlar (uyanınca ada gider, kıvılcım taşı).
- Önce köylü/canavar/dünya tasarım resimleri kullanıcıya gösterilir, sonra kısa deneme sahnesi, onaydan sonra tamamı çekilir.
- **Görünüş (24 Aralık 2026, kullanıcı)**: kilim desenli blok/ponpon ağaç/çaydanlık ev REDDEDİLDİ ("tuhaf"). Dünya doğal görünür: çim, toprak, taş, ahşap ev, kiremit çatı, geniş yapraklı ağaç, çam, nehir. Dokular kendi elle boyama çizimimiz (`src/dunya.js`, `buyuk()` 512px = 4x4 blok, dikişsiz); başka oyunun dokusu/karakteri kopyalanmaz.
- **Büyük dünya (24 Aralık 2026, kullanıcı: "küçük olmasın", "güneş neden yuvarlak")**: `kur()` 221x226 blokluk vadi kurar (köy, nehir, göl, şelale, köprü, değirmen, tarla, orman, karlı dağlar). Güneş ve ay KÜPLERDEN yapılır, yuvarlak güneş yok. `NE`: `manzara|koy|selale|aksam|gece|moloz`. Kamera `bak()` ile konur, bloğun içine giremez (`disari`). `bosA(x,z)` kadraj önünü ağaç ve fenerden temizler. Dünya, dokular ve yaratıklar kendi çizimimiz; başka oyundan kopya yok.
- **Boşluk kuralı (kullanıcı)**: bloğun hiçbir yüzü boş görünmez. `orgu()` altı yüzü de çizer. Her yeni dünyada `python3 bosluk.py <sahne> 0..2 3` (72 açı) çalıştır, "gerçek delik" 0 olmalı; `... 0 12 kir` testin kendisini sınar.
- `src/yeni.js` (`demlik, bardak, kubo, gecegoz, yanki, sokucu, kilim, moloz`), `src/tasarim.js` (köy / canavar / moloz). `python3 tasarim.py koy out.jpg 1920 "px,py,pz,hx,hy,hz,fov"`. Kübo'nun ağzı iki kasanın arası (`c.ac(0..1)`), Gecegöz'ün gözleri `c.gz[i].ciz(acik)`.
- Sesler geldi: `ses/` (9 mp3, git dışı; toplam konuşma 9:55, `ses_kontrol.py`). Kullanıcı görselleri görüp onayladı (24 Aralık 2026: "videoyu yapabilirsin başla").
- **Motor**: `src/motor.js` (`Kisim`): her bölüm bir dosya (`src/b1.js`…`b13.js`), sahne yalnız olay yazar: `yer/git/duy/bak/kol/elde/nes/ses/toz/yazi/sars`, replik zamanları `sA(n)/eA(n)`. Kamera: `kam[i]` (satır başına) + `KAM` (zamanlı), kadraj kısaltması `'PT:e=.08'` (karakterler + kenar payı) veya `[[göz,hedef,fov],[…]]`. Görüntü zamanın saf fonksiyonu, paralel çekilir.
- **Dünyalar**: `src/dunya.js` büyük vadi (`kur`, `kaz` ile oyma), `src/mekan.js` küçük özel dünyalar (`mekan({kutu,doldur…})`: maden, Ters Orman, Cam Çöl, Uyuyan Bulutlar, 99. gece odası), `src/yapi.js` yıkılan blok yapılar, `src/esya.js` eşyalar, `b13.js` yuvarlak hatlı salon.
- **Çekim**: `python3 render.py bak x.jpg 12.5 80` önizleme; `./sira.sh &` arkada çalışır, `echo 7 >> sira.txt` bölümü sıraya ekler (`dur` durdurur), çıktı `bol/kNN.mp4`. 1920x1080, 30 fps, yaklaşık 3,5 kare/sn.
- **Ses**: `olay.py` → `mix_kupistan.py` → `duyulur.py` (örtülen %10 altı). **Kapak**: `kapak.py 1|2 out.jpg` (`src/kapak.js`). **Birleştirme**: `birlestir.sh`.
- **Teslim**: gönderim sınırı 400 MB (24 Aralık 2026); 13,5 dakikalık film için `./sikistir.sh teslim/ad.mp4 3700` sınırın altında 1080p kopya yapar.
- **Dikey fragman (Shorts, 36,5 sn, 1080x1920):** `src/fragkurgu.js` çekim listesi (film zamanı a-b, kamera, altyazı, `g` = gizlenecek komşular), `src/fragman.js` + `fragman.html` dikey sayfa; `python3 fragman.py bak out.jpg [t..]` önizleme, `cek 3` çekim (~6 dk), `mix_fragman.py` ses (sesler `voice.wav`'dan, hızı değişmez). Uzun videodan fragman istenince yatay kareyi kırpma, sahneyi dikey yeniden çek; finali ele verme.
- **Düzeltme sonrası**: `./bitir.sh "4 7" film.mp4 23` yalnız o bölümleri yeniden çeker, sesi günceller, filmi birleştirir.
- **Boşluk testi**: `bosluk_film.py 6,7 1.5` filmin gerçek kameralarından ve rastgele açılardan bakar; sonuna `kir` yazılırsa testin kendisi sınanır. Tüm ekranı kaplayan işaret, kameranın toprağın içinde kalmasıdır; kareye bakıp karar ver.

## Sıfır Dünyası (uzun isekai/RPG serisi, 26 Aralık 2026, kullanıcının "Zero World" belgesi)
`projeler/sifirdunya`: 1. bölüm "Gerçekliğin Ötesindeki Dünya". **3D yapılmaz** (kullanıcı: "3D yapmayacağız"), motor2d, 1920x1080, 60 fps, 12:53, 207 replik; 7 mp3 geldi (`ses/P1,P2,T1,T2,H,S,A.mp3`), film çekildi. Kapaklar `kapak.jpg` (ÇIKIŞ YOK!), `kapak2.jpg` (BU KİM?), `kapak3.jpg` (SEVİYE 1!, can 8/100; `kapak/kapak3.py`).
- Önce `SERI_DEFTERI.md` okunur: sayılar, eşyalar, canavarlar, dünya kuralları ve cevaplanmamış sorular orada; bölümler arasında değişmez.
- `senaryo.txt` → `python3 hesap.py` → `bloklar.md` (ElevenLabs) + `ZAMAN_CIZELGESI.md`. ElevenLabs "can" kelimesini tek başına İngilizce okuyabilir: ekli yazılır ("canınız", "canı").
- Set `src/set_sifir.js` (`SF`), tanıtım kareleri `python3 kare.py gorsel 2`, Dino kartı `dino_kart.py`. Derlerken `motor2d/src/dino.js` `lib3d.js`'ten sonra yüklenir (`+dino.js`).
- **Dosyalar**: `src/sifir.js` (oyunculuk `EX`, bloklar `BLK`, yollar `OVR`), `src/sifir_sahne.js` (olay zamanları, pencereler `WIN`, çekimler `SHX`/`SHOTS`, canavarlar, efektler), `src/sifir_post.js`, set `src/set_sifir.js` + `src/film_set.js`. Ses: `hizala.py` → `lines.py` → `../../motor2d/build_audio.py .` → `olay.py` → `mix_sifir.py` (özgün müzik `muzik.py`: kesif, gizem, epik, zafer, huzun). `lines.py`/`build_audio` yeniden çalışırsa `data.json`'daki "dışındaki" altyazı birleşmesi yeniden yapılır.
- **Kontrol**: `bash hepsi.sh <klasör>` bütün çekim öncesi denetimleri dört işlemde çalıştırır (`denet.py` kenar/üst üste/gizli, `pop.py`, `altyazi.py`, `tekdurum.py`, `elkafa.py`, `tara.py`, `el.py`, `capraz.py`); `yakin.py out.jpg "t/t/t" 3` kare sayfası, `tum.py <klasör> 2` tüm film. Çekim `bash parca.sh 0 7`, sonra `pq.sh`, `birlestir.sh`. Çekim sürerken `yap.sh` çalıştırılmaz (her parça `index.html`'i yeniden okur).
- **Öğrenilenler**: (a) işaret eden kol yandaki karakterin yüzünden geçmez: hedefi yukarı al ya da kolu kısalt (`len:230`); (b) sahne kesmesinde önceki sahnenin el pozu taşınmaz (`BLKT`); (c) bakış hedefi olan pencere ya da fırlatılan eşya değişince göz ve gövde tek karede sıçramaz (`OBJ.SIS` 0,25 sn'ye yayar, `OBJ.COR` eşyayı izler); (d) uçan karakter ötekinin üstünden aşar, önünden geçmez; indiği yerin üstünde başka biri olmaz; (e) pencere kadrajın kenarına en az 24 piksel uzak durur (`WGOR`), sığmıyorsa o planda gizlenir; (f) savaşta herkes canavara bakar, otomatik "konuşana bak" kapatılır (`TBAK`); (g) kadraj genişliği karakterle birlikte elindeki eşyayı da sayar (Pofi'nin tepsisi kenara değiyordu); (h) çekim bittikten sonra bitmiş filmden kare sayfasına bak: yarım sandviç, kenarda kesilen yüz ve etikete değen çaydanlık ancak orada görüldü.
- **Bitti (27 Aralık 2026)**: `videolar/Sifir_Dunyasi_1.mp4` (küçük kopya), yayın metinleri `yayin.md`. Tek parça yenilemek için: `rm parca/k.mp4`, `bash parca.sh k k`, `bash sonra.sh <klasör> k`, `bash birlestir.sh`; bitmiş filmden kare `kareler.py`.
- **2. bölüm "Bin Gece Önce Gelen"** (`projeler/sifirdunya2`, 28 Aralık 2026, 12:53, 205 replik): sahne `src/bolum2.js` + `src/bolum2_sahne.js`, set `src/set_kale.js`, post `src/bolum2_post.js`; derleme `./yap.sh`, önizleme `./bak.sh <önek> "t/t/t"` (zamanlar `sA(5)+1` gibi yazılabilir). Ses dosyası karakter başına TEK mp3 (6 dosya). Üç kapak `kapak/kapak.py` + `kapak/duzen.py` (`hizli` yalnız kompozisyon), yayın metinleri `yayin.md`.
- **2. bölümde öğrenilenler**: (a) replik etiketinden gelen duygu bağlama uymayabilir: gergin ya da üzgün sahnede gülümseyen dinleyici kalmasın diye `bolum2.js` sonundaki duygu tablosu satır satır düzeltir; (b) konuşmasız ara çekimlere de bak: boş orman çekimi ancak iki saniyede bir kare sayfasında (`tum.py <klasör> 2`) görüldü; (c) korkuluk direği, ay, pencere gibi şeyler başın arkasına ya da birbirine değmesin, kadraj değişince yeniden bak; (d) çekim ayrı bir kopyadan yapılırsa (`cek/` klasörü) proje sırasında düzenlemeye devam edilebilir; (e) uzun denetimler dilimlenir: `python3 el.py 16 32` filmin yalnız o 24 saniyesine bakar; (f) kesmede yüz, önceki sahnenin duygusundan geçerek başlamaz: `bolum2_post.js` sonundaki döngü kesmeyle gelen duyguya `ani:1` yazar (motor `dir.js` bunu geçişsiz gösterir), `bolum2.js` sonundaki döngü de sahne başındaki yarım saniyelik boş gülümsemeyi siler; ikisini yeni bölüme de kopyala; (g) ışık halkası (`halka`) yüzün önünden geçmez, arkadaki nesneye ya da zemine konur. (h) **eşya el değiştirirken sıçramaz**: fırlatma, düşme ve yakalama yolu elin o andaki yerinden (`ELW(id,el,t)`) başlar ya da orada biter; elde tutma (`USTA.tut`) bitince eşya yok olmaz: düşer, küçülerek cebe girer ya da görünür bir şeyin arkasında kaybolur. Kontrol: kesmeye denk gelmeyen her `tut` başlangıcı ve bitişinin bir kare öncesine ve sonrasına bak; (i) zıplayan ya da uçanın gölgesi yerde kalır (`GOL`); (j) dev el gibi büyük nesneler kadraj dışından girer, bir karede belirmez; (k) kesmenin ilk karesine düşen duygu/bakış kaydı kesmeden hemen önceye alınır (`bolum2_post.js`), yoksa yüz bir kare eski hâlinde görünür. (l) **sıçramalı kesme yok**: kesmeden sonra kadraj neredeyse aynı kalıp kişiler yer değiştiriyorsa ışınlanmış gibi durur: `python3 sicra.py` bunları listeler; çözüm, kesmeden sonra konuşana ya da olaya yakın plan (en az 1,3 kat ölçek farkı) koymaktır; `mkShot` yandakileri de sığdırıp kadrajı büyütebilir, o zaman `{x,z,gs}` elle verilir; (m) **silah ve iz yüzden geçmez**: kılıç, asa ve ışık izi hiçbir karede oyuncunun yüzüne değmez; vuruş anına 0,02 saniyelik aralıkla kare sayfasında bakılır, saldıran hedefin üstünden atlayıp ötekinden uzak tarafa iner; (n) açılan kapının içinden çıkan kişi kapının içinde çizilir ve kanatla kırpılır (`KCU`), kapının önünde belirmez; (o) pencereler kesmeden önce kapanır, davet kartı gibi sayılan şeyin sayısı replikle aynı olur; (p) sahne değişince `olay.py` yeniden çalıştırılır, `olay.json` farkına bakılır: olay anı değiştiyse `mix_sifir.py` yenilenir; (r) her parçaya saniyede bir kare sayfasıyla bakılır (`fps=1.115,tile=6x6`), kapı ve kılıç kusurları iki saniyede bir bakınca görülmedi. (s) **yarım kalan çekimin kareleri tekrar kullanılmaz**: `render.py` artık `index.html`'den eski kareleri yeniden çizer; birleştirmeden önce `python3 guncel.py parca .5 0 1` her parçayı güncel sahneyle karşılaştırır (3'ten çok blok ya da 20'den büyük fark = parça eski).
- **2. bölüm bitti (29 Aralık 2026)**: `videolar/Sifir_Dunyasi_2.mp4` (küçük kopya), yayın metinleri `yayin.md`, kapaklar proje klasöründe. Fragman (Shorts, 37,5 sn): `videolar/Sifir_Dunyasi_2_Fragman.mp4`, metinleri `yayin_fragman.md`.
- **3. bölüm "Gölgesi Olmayan Pıtır"** (`projeler/sifirdunya3`, 29 Aralık 2026, 13:26, 227 replik): sahne `src/bolum3.js` + `src/bolum3_sahne.js` + `src/ortak.js` (dev el, kol, dev gövde), set `src/set_ogle.js` (`OG`: Öğle Şehri, pazar, meydan, üç kapı, ayna, beyaz dünya, çiçek tepesi), post `src/bolum3_post.js`. Kapaklar `kapak/kapak.py` (`hizli` yalnız kompozisyon, `yalniz=ad` tek figür), metinler `yayin.md`. Sistem ve anlatıcı ses tarifleri (ElevenLabs Voice Design) ve eski seslerden klon örnekleri `ornek/` klasöründe (`SESLER.md`).
- **3. bölümde eklenen araçlar**: `dogrula.sh` (derlemeden sonra JS hatası; çıktı yoksa temiz), `yerles.py` (blok yerleşiminde çakışan ya da kenara değen), `cekim.py <klasör> <ilk> <son> [oran]` (her çekimden bir kare, 12'li tablolar; üç işlemde bütün film 30 sn), `cakis.py`, `sicra.py`, `duyulur.py son` (işlenmiş seslerle ölçer; robot ve yankılı seslerde `son` eki şart).
- **3. bölümde öğrenilenler**: (a) **aynı ana düşen iki kayıt tek kayıttır**: otomatik ve elle yazılan duygu aynı saniyeye gelince motor eski duyguyu unutuyor, yüz tek karede değişiyordu; `dir.js` içindeki `tkv` düzeltildi, artık her projede yumuşak; (b) **göz kırpma kare ızgarasında sayılır** (`bolum3_post.js` `blinkAt`): saniyeyle sayınca tek karelik kapanıp açılma oluyordu, yeni bölüme de kopyala; (c) **küçülen karakterin tutuş noktası da küçülür** (`ELBR` içinde `SCL`): yoksa kol ip gibi uzar; (d) uçuş, düşüş ve geri dönüş yolu bloktaki gerçek yerden başlar ve orada biter; (e) aynı kişiye benzer ölçekte iki kesme arka arkaya gelmez (`sicra.py`), 0,4 saniyeden kısa plan bırakılmaz (`tara.py` "ks"); (f) halka, pencere gibi büyük yuvarlaklar kadrajın kenarına değmez; (g) ikinci Pıtır aynı rig'dir: `CAST.O` + `PITIS`/`PITEK` (motor `dir.js`), farkı post dosyasında eklenen pelerin, bandaj ve kemerdir; (h) kalın dev sesi `rubberband=pitch=.60` ile yapılır, süre değişmez, 650-3200 Hz yükseltilir ki telefonda duyulsun; (i) **kalabalık ana karakterlerin arkasına dizilmez**: aralardan yarım yüz, kulak gibi çıkan yaprak görünür. Halk balkonda (`BALKG`, korkuluk önünden yeniden çizilir), boş kenarda ya da ana karakter yokken yerde durur; çekimden önce her çekimde "arkadan yarım bakan var mı" diye bakılır. (j) **ışık halkası ve patlama karakterin ARKASINDA büyür**: `SCENE.room` içinde çizilir, `fx`/`props` içinde çizilirse yüzün önünden geçer; (k) uçan karakter önce yerinde yükselir, sonra başların üstünden geçer; (l) sokak lambası, fener, heykel, yuvarlak cıvata ve taş hiçbir planda başın arkasına ya da ayağın altına denk gelmez: konumlar bölüm bölüm verilir (`FENX`, `FNRX`/`FNRZ`), boş yer karakter konumlarından ölçülür (`track(id,t).x`), yer değişimi kesme karesinde olur; (m) koyu zeminde ince koyu sap görünmez, altına açık çizgi konur (`PITEK`); (n) geniş planda en dıştaki karakterin pelerini, eli ve sepeti dahil 60 birim pay bırakılır. (o) **kapanan kapı**: içeride duran karakter, kapı bittiği karede gizlenir; birkaç kare geç gizlenirse kapının önünde belirir (`YOK` sınırı = kapının bitiş anı); (ö) **hiçbir karakter boşlukta belirmez**: gelen karakterin arkasında görünen bir kapı, halka ya da duman olur, küçük ölçekten büyüyerek çıkar (`DKP`); (p) nesne tek karede yok olmaz: kilit açılır, düşer, yerde kalır; (r) küçük resimlerde de renk geçişi yumuşak yapılır.
- **3. bölüm bitti (29 Aralık 2026)**: `videolar/Sifir_Dunyasi_3.mp4` (küçük kopya), yayın metinleri `projeler/sifirdunya3/yayin.md`, kapaklar proje klasöründe. Fragman (Shorts, 35,7 sn): `videolar/Sifir_Dunyasi_3_Fragman.mp4`, metinleri `yayin_fragman.md`. Sıradaki iş (istenirse): 4. bölüm "Hikâyeyi kim yazıyor?".

## Okul Shorts: "Tahtadaki Canavar Ödevimi Yedi!" (30 Aralık 2026, 37,6 sn, 21 cümle)
- `projeler/okul`: sahne `src/okul.js`, post `src/okul_post.js`, `src/hoppo.js` (öğretmen yeleği + kravat; `PK` = küçük Hoppo, siyah önlük, beyaz yaka, bıyıksız), set ve canavar `motor2d/src/set_okul.js` (`OKL`: sınıf, eski sınıf, perde, kapı, defter, silgi, elma, tebeşir canavar "Tebeşir"). Derleme `bash b.sh`, önizleme `[DS=.62 N=3] python3 on.py out.jpg t…`, ses `mix_okul.py`, çekim `bash cek.sh`, birleştirme `bash birlestir.sh <dB>`.
- **Tebeşir canavar** tahtada yaşar: canlıyken çizgileri saniyede 8 kez titrer (`boil`), biri bakınca donar. Eşya kapma tek tablodan yürür (`EV`: ne, ne zaman, nereden), ağız, yanak ve kırıntı ısırma anlarından (`BIT`) kendiliğinden gelir. Silgi izi gerçek maske: tebeşir silinir, altından tahta görünür.
- **Öğrenilenler**: (a) bakış hedefi olan nesne `ELW` (el konumu) ile hesaplanmaz, sonsuz döngü olur; `OBJ` içinde aynı yeri veren sade formül kullanılır; (b) ip, perde gibi çekilen şeyler gövdenin arkasından geçer, yüzü kesmez; (c) HAM/HÜP yazısı yüzün yanına konur, patlama küçük kalır (yarıçap ~100); (d) altyazı kesmede biter, konuşanın adı `l.who`'dan gelir (`drawCap` post dosyasında yenilendi); (e) alt yarısı boş kalan kadraja dinleyen arkadaşlar konur, kare dolar ve tepki de görünür; (f) masanın önündeki karakterin katmanı o çekimde masadan sonraya alınır (`okul_post.js` sonu).
- **Tek karelik sıçrama taraması:** çekimden ÖNCE `python3 sicra.py` (okul projesinde): gövde, el, göz bebeği, kamera ve perdeyi 60 fps'te ölçer, kesme dışındaki ani atlamaları yazar. Yumuşatma ortalaması kesmeyi aşmamalı; örnek zamanına `+1e-6` ekle, kamera konumunu ortalamaya katma (yalnız gövdenin kendi kayması ortalanır).

## Dünyanın Son Saati (31 Aralık 2026 uzun video, "00:59:59", 12:16, 167 replik)
- `projeler/son_saat`: metin `senaryo.txt`, oyunculuk `src/son.js`, sahne `src/son_sahne.js`, post `src/son_post.js`, çizimler `src/cizim.js` (yapboz gökyüzü `CZ.hucre/parca`, sayaç, yaratıklar, kasabalı, harita), dev `src/korvan.js` (`KRVN.krv`), set `src/set_son.js`. Derleme `yap.sh` → `dogrula.sh` → `hepsi.sh`, `cakis.py`, `sicra.py`, `yerles.py` → `parca.sh 0 7` + `sonra.sh <klasör>` → `olay.py` → `mix_sonsaat.py` → `birlestir.sh`. Kapaklar `kapak/kapak.py` (`hizli`, `yalniz=ad`), metinler `yayin.md`.
- **Korvan** (kullanıcı "dev Mırmır çok saçma, özgün karakter, sinema filmi gibi" dedi): taş gövde + sağ kolu gökyüzü yapbozundan dev, göğsünde kalbinin boş yeri, boynunda minik kırmızı atkı. Kötü sanılır, aslında koruyucudur; sonunda yıldız olur. Sesi `rubberband=pitch=.88` + yankı.
- **Öğrenilenler**: (a) kullanıcının "geri sayım + yeraltı tapınağı + üç sınav + son 10 saniye" iskeletinde sayaç her planda görünür (geniş planda gökte büyük, yakın planda sağ üstte küçük) ve yer değişince ileri atlar; (b) el tutmaya (`USTA.tut`) geçmeden biten uzanma kaydı (`POINTS`), tutuşun ilk karelerini de örtecek kadar uzatılır, yoksa el ve eşya bir kare sıçrar; (c) kadraj kenarına 24 pikselden yakın duran kasabalı/yaratık kenarda yarım gibi görünür: yerini değiştir; (d) uyuyan kedinin "z" harfleri kedi kadrajda değilken çizilmez (`KNR`); (e) dev çıkarken kar bulutu çatıların üstünde patlar, evlerin önünde havada asılı kalmaz; (f) bağırılan tek kelimelik cümle ("Şimdi!") patlama sesiyle aynı ana düşmez: patlama sesi kelimenin bitişine konur (`duyulur.py son` %42 örtülme gösterdi); (g) kapak figüründe kol sonradan çizilmez (üç el oluyor): `kapak.py` içinde `ph`/`pt` ile rig'in kendi eli hedefe uzatılır.
