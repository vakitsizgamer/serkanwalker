# KALICI HAFIZA — Çizgi Atölye (her oturumda ve her özetlemede kendiliğinden yüklenir)

Kullanıcı (31 Aralık 2026): "Belli bir zaman sonra karakteri unutup siliyorsun." Bu dosya onun için var. Sohbet özetlenir, bu dosya özetlenmez.

## 0. Önce ve sonra
- **İşe başlarken**: `python3 CizgiAtolye/karakter_muhur.py` (karakter, video ve kaynaklar yerinde mi?) → `karakterler/kadro.jpg` resmine bak → `CizgiAtolye/CLAUDE.md` içinden ilgili bölümü oku.
- **İş bitince**: bu dosyadaki "Biten" ve "Bekleyen" listelerini, yeni kullanıcı kararlarını güncelle; `muhur yenile` (yalnız onaylı değişiklikte); commit + push. Yüklenen sesler (`ses/*.mp3`) de depoya girer.
- **Silme yok**: karakter, proje, ses, video, kapak ve metin dosyası silinmez, sadeleştirilmez, eski hâline döndürülmez. Yalnız kullanıcı açıkça isterse.
- Hatırlamadığın bir şeyi uydurma: önce burada, sonra `CLAUDE.md`'de ve projenin klasöründe ara.

## 1. Onaylı karakterler (görünüşleri DEĞİŞMEZ; resim: `karakterler/kadro.jpg`)
| Karakter | Görünüş ve huy | Dosya (`motor2d/src/`) |
|---|---|---|
| **Pofi** | Turkuaz yuvarlak, iki göz, tepede kıvrım saç. Sakin abi, planı yapar | `pofi.svg` |
| **Pıtır** | Pembe yuvarlak, TEK göz, iki anten, iki ön diş. Aceleci, olayı başlatır | `pitir.svg` |
| **Bıdık** | Mor yumurta, mavi pervaneli şapka, gözlük, sarı papyon. Ukala mucit | `lib3d.js` (`bidikSVG`) |
| **Hoppo Dayı** | Mavi (#38A9C4), kahverengi kasket, pala bıyık, önlük. Mahalle dayısı, şive yok | `hoppo.js` |
| **Fıstık 2** | Sarı köpek, turuncu sarkık kulak, kırmızı tasma. Konuşmaz | `fistik.js` |
| **Mırmır 2** | Gri kedi, beyaz pati, üç alın çizgisi, yeşil göz. Uykucu (kullanıcı: "çok güzel oldu") | `kedi.js` |
| **Dino** | Yeşil bebek dinozor, iri göz, turuncu diken, krem göbek | `dino.js` |
- Yedisi de HER videoda görünür ve bir işi olur; Hoppo Dayı'nın en az 2-3 repliği olur.
- `build.py` son dört karakteri yeni projeye kendiliğinden ekler. Onaylı kopyalar `karakterler/onayli/`; bozulursa `karakter_muhur.py geri`.
- Kıyafet değişebilir (doktor, öğretmen, sunucu); gövde, renk, göz, bıyık, kulak değişmez.
- **Yan karakterler** (`karakterler/yan_karakterler.jpg`): Zorgon (mor dev, `zorgon.js`), Pofengers kostümleri (`kahraman.js`), Korvan (taş ve yapboz kollu koruyucu, `korvan.js`), tebeşir canavar Tebeşir (`set_okul.js`), Hırıltı Baba ve zombiler (`projeler/onikikat`), gölgesiz ikinci Pıtır (`projeler/sifirdunya3`), Kübo, Gecegöz, Demlikler (`projeler/kupistan`), Ayla (`projeler/yesilalarm1`).
- Sesler ve ElevenLabs tarifleri: `karakterler/SESLER.md`.

## 2. Kullanıcının değişmez kuralları
- Kısa, açık Türkçe. Kullanıcı yalnız telefondan çalışır; limiti kısıtlı ama kalitede tam güç ister. Hata için tek örnek verince aynı türden HEPSİNİ kendin bul ve düzelt. "Sıfır hata" deme; neyi denetlediğini ve kalan kusuru söyle.
- Yalnız iskeletin kendi kolu ve YUVARLAK eli. Fazladan kol, el, eldiven yok. El tuttuğu şeye değer.
- Hiçbir şey havada durmaz, başka birinin başında duruyor gibi görünmez. Karakterler üst üste binmez, kadraj kenarında yarım kalmaz. Altyazı yüz kapatmaz.
- Konuşurken gövde zıplamaz. Kenar ışığı ve tüm ekranı kaplayan parlaklık katmanı yok. Gündüz, renkli.
- Her videoda konuya uygun YENİ ve daha zengin mekân. Söylenen ile ekrandaki aynı olur.
- İlk saniye görsel olay; "ne olacak acaba" sorusu sona kadar sürer.
- Ses ASLA hızlandırılmaz. Metin karakter başına TEK blok (pofi1/pofi2 yok, 5.000 karakterin altında).
- Varsayılan motor `motor2d` (2D, 60 fps). 3B, hamur, karalama yalnız kullanıcı isterse (defter karalamasını sevmedi).
- Telif: film, oyun, anime, marka adı, logosu, müziği yok.

## 3. Üretim
- Yeni Shorts: `projeler/yarisma`'dan araçları kopyala. Yeni uzun video: `projeler/son_saat`'ten. Klasör adını değiştir, `python3 motor2d/build.py` ile derle.
- Shorts 1080x1920, en çok 38 sn (kullanıcı isterse uzar). Uzun video 1920x1080, 11 dk üstü; konuşma toplamı en az 9 dk.
- Sıra: konu → metin → kullanıcı mp3 yükler → `ses/` → `lines.py` → sahne → denetimler → çekim → mix → bitmiş filmden kare kontrolü → teslim.
- Depoya konan video küçük kopya olsun (Shorts ~25 MB, uzun < 95 MB); kullanıcıya tam kalite gönderilir. Depo ~4,6 GB: aynı videoyu gereksiz yere tekrar tekrar commit etme.

## 4. Teslim (istenmeden, her biri ayrı kod bloğunda)
Başlık (karakter adı + olay + sonuç, ≤50 karakter; Shorts'ta `#shorts`) · Açıklama ("Komik çizgi film serisi…" ile başlar, #çizgifilm #animasyon #komik önce) · Etiketler (tek satır, ≤500 karakter) · Sabit yorum · TikTok satırı. Uzun videoya 1280x720 kapak(lar); Shorts'a kapak yok. Günde en çok 1 Shorts. Kitle: "Hayır, çocuklara özel değil" (doğrudan çocuk için yapılanda "Evet").

## 5. Biten (kaynak `projeler/`, film `videolar/`)
Çikolata Fabrikası · Pofengers 1-3 (`kahraman`, `kahraman2`, `kahraman3`) · Zorgon Zamanı Çaldı (`zaman`) · Güneş (`gunes`, `gunesici`) · Yeşil Alarm 1 · Küpistan (3B) · 12 Kat (`onikikat`) · Sıfır Dünyası 1-3 + fragmanlar · Tahtadaki Canavar (`okul`) · Dünyanın Son Saati + fragman (`son_saat`) · Bilgi Yarışması (`yarisma`, Mırmır 2 ve Fıstık 2 ile).

## 6. Bekleyen
- **SIRADAKİ uzun video: "Noel Baba'nın Çırakları"** (`projeler/cirak`, 31 Aralık 2026, kullanıcı: "Konu güzel, metinleri at"). Metin hazır ve gönderildi (`senaryo.txt`, `bloklar.md`), 5 mp3 bekleniyor: pofi, pitir, bidik, hoppo, noelbaba. İstek: 10-12 dk, hediye dağıtımı, Noel Baba BAŞTAN SONA ekiple birlikte. Gece sahneleri ışıklı ve renkli. Karakter: Noel Baba tatlı, şakacı, unutkan, Pıtır'ın adını hep yanlış söyler. Omurga: altın kutunun beş mührü ve sönen çanlar. "Hapşu" sesini biz yaparız.
- Seçilmeyen fikir: "Pıtır Yeni Yılı Kaçırdı!" (yıllar canlı yaratık, bebek 2027, takvimde 32 Aralık). İstenmeden başlanmaz.
- İstenirse: Sıfır Dünyası 4 ("Hikâyeyi kim yazıyor?"), Dünyanın Son Saati 2 (mor Pofi "Şimdi sıra sende"), Yeşil Alarm 2-3, 13. Kat, Pofengers devamı, "Güneşteki İz" Shorts (`gunesyuzu/metin.md`, 4 mp3 bekliyor), "Hediye Kutusunun İçine Düştüler!".
