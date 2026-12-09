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
- `projeler/` — önceki videoların kaynakları (pk Piknik, yb Yılbaşı, kb Son Kurabiye, fs Fişi Çekme, ss Sessiz Sinema, dk Doktor, kr, ts, yp, a3/at atmosfer testleri, eng motor testi). Örnek olarak kullan.
- `.claude/skills/` (repo kökünde) — kanal skill'leri. Video işlerinde `cizgi-atolye-animator-v2`, `pofi-shorts-story`, `pofi-motion-kit`, `pofi-lipsync`, `pofi-cartoon-sfx` önce okunur.
- Bulut oturumunda: Chromium hazır gelir; yeni bir konteynerde `kur.sh` yerine pip paketlerini kur, Rhubarb'ı `~/.rhubarb`'a indir, Poppins'i raw.githubusercontent.com'dan al. faster_whisper modeli huggingface.co kapalı olduğu için inemiyor; kelime zamanları gerekirse ağ izni ister.
- Not: Script'lerdeki mutlak yollar (`/home/claude/lv`, Rhubarb yolu) kendi ortamına göre düzeltilmeli.

## Karakterler (birebir rig dosyalarındaki gibi; tasarımı değiştirme)
- **Pofi**: turkuaz, iki gözlü yuvarlak; sakin "abi"; planı yapar, bedelini öder. Doktor bölümlerinde beyaz doktor önlüğü.
- **Pıtır**: pembe, tek gözlü, antenli; enerjik, saftirik, aceleci; olayı başlatır. Döndüğünde arka görünüm aynı renk, eller kaybolmaz. Tek gözü olduğu için gözlük/vizör tek camlı olur.
- **Bıdık**: mor, pervaneli şapka + gözlük, kısa gövde renginde kollar, ayak yok; ukala mucit. "Teknik olarak" sadece ara sıra, running gag olarak.
- **Fıstık** (köpek), **Mırmır** (gri kedi), **Dino** (Fıstık boyunda sevimli simetrik bebek dinozor): konuşmaz, HER videoda görünür. Mırmır sadece miyav/mırlama; Dino kendine özgü sesler (kedi gibi miyavlamaz). Sesler kodla üretilir.
- Kol sistemi onaylı (16 Kasım 2026): Pofi/Pıtır kollarına kullanıcı istemeden dokunma.

## Görsel kurallar
- **2.5D zorunlu**: zemin gerçek perspektifle ufka kaçar, bloklar/binalar/mobilya üst-yan yüzlü kutu, hiçbir şey havada durmaz, her şey zemine oturur. Ayrı 3D (Three.js) yok, Motion Canvas yok.
- Atmosfer: uyumlu renk paleti, ışık hüzmeleri/glow, kenar ışığı, katmanlı parallax, detaylı mekân (sade/boş arka plan yok). Mekân konuya uygun.
- **60 fps**. Shorts 1080x1920 (25–35 sn, en fazla 58 sn), uzun video 1920x1080.
- Üst üste binme yok: karakterler birbirine, altyazıya, efekte girmez; eller gövdeye/prop'a girmez. Yakın çekimde başka karakter yarım kesik kalmaz; kamera çok yakın olmaz.
- Gözler: konuşurken/gülümserken kapalı (∩) göz yok. Konuşmayan boş boş kameraya bakmaz; göz bebekleri konuşana/olaya bakar.
- Konuşurken gövde zıplamaz/sallanmaz. İfade olaya uygun (korkarken gülmez). Karakter yürüdüğü yöne döner; arkası dönükken ağız sırtta görünmez.
- Söylenen ile ekranda olan birebir uyuşur.
- Reddedilenler: 5 Kasım duygu efektleri (göze kalp vs.), "ACT" beden dili/kamera punch yükseltmesi.

## Hikâye
- İlk saniyede aksiyon + merak (konuşmalı giriş yok); tuhaf durum → komik sonuç → final esprisi, loop sonu.
- Abone/yorum çağrısı sadece son 2–3 sn'de ve sabit yorumda. Duyuru Shorts'u yok.
- Kitle yaşını yükseltmek hedef; içerik "çocuklara özel" sınıfına düşmesin.

## Ses / ElevenLabs senaryosu
- Her karakter için TEK kod bloğu (pofi.mp3, pıtır.mp3, bıdık.mp3), satır başında numara yok, BÜYÜK HARF yok, etiketler İngilizce ([excited] vb.), konuşma sırası ayrıca verilir.
- İngilizce okunabilecek Türkçe kelimelerden kaçın veya fonetik yaz (son, plan, top, kart, can, level, boss, tren, spor, kral, prize).
- Sesler: Pofi "Teddy Twinkle", Pıtır "Adik M - Playful Cartoon", Bıdık'ı Serkan kendisi seslendirir.
- Müzik belirgin, konuşmada kısılır; ~-14 LUFS.

## Teslim paketi (her videoda)
- MP4 + kısa açıklama + neyin kontrol edildiği ("sıfır hata" deme).
- Başlık, Açıklama, Etiketler, Sabit yorum: HER BİRİ AYRI kod bloğunda, blokta sadece yapıştırılacak metin (etiketler kodun dışında).
  - Başlık orta uzunlukta (6–7 kelime), en az bir karakter adı + komik olay, bir emoji.
  - Açıklama "Komik çizgi film serisi…" ile başlar, #çizgifilm #animasyon #komik önce.
  - Etiketlerde hatalı yazımlar (cizgi film, pofi pitir, cizgi atolye) ve İngilizce etiketler de olur.
- "Kitle: Hayır, çocuklara özel değil".
- TikTok: başlık + hashtag tek satır, tek kod bloğu.
- Uzun videoya 1280x720 kapak: gerçek video karesi (altyazısız), büyük kalın Türkçe yazı, yazı yüzleri/önemli öğeleri kapatmaz. Shorts'a kapak yok.

## Kalite kontrolü (teslimden önce)
1. `smoke.py` ile JS hatası taraması.
2. `ovl.py` ile 0.25 sn aralıkla karakter çakışması + kenar kesilmesi.
3. Tüm videodan 20 sn'de bir kare → tek contact sheet, insan gözüyle bak; hataları düzelt, sonra render.
4. Her proje bitince yedekle (zip), hiçbir dosya kaybolmasın.
