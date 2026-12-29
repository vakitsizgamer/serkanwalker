# SIFIR DÜNYASI — seri defteri (her bölümden önce oku; sayılar değişmez)

Kaynak: kullanıcının "Zero World" belgesi (26 Aralık 2026). Kullanıcı kararı: **3D yok, kanalın 2D tarzı (motor2d)**. Başroller Pofi ile Pıtır; Hoppo Dayı, Fıstık, Mırmır, Dino her bölümde vardır. Marka, bilinen anime/oyun adı ve yaratığı kullanılmaz.

## Dünya kuralları
- Gökteki **halka** (sıfır biçimli, göz gibi açılan) geçittir. Sıfır Dünyası'nda her canlının seviyesi vardır.
- Güneş çok hızlı iner. Gün batınca güvenli alanların dışındaki her şey **sıfırlanır** (sayılara dağılır), sabah başka biçimde yeniden yazılır. Ziyaretçiler yeniden yazılmaz, silinir.
- Güvenli alanlar (taş kule gibi) hiç sıfırlanmaz; eski izler yalnız oralarda kalır.
- Can sıfırlanırsa ziyaretçi silinir. Bizim dünyadan kaybolan küçük şeyler (tek çoraplar) buraya düşer.
- **Sistem** herkese pencere açar; Pıtır pencereleri göremez, sistem eşyası alamaz, puan kazanamaz. Sistemin sesini herkes duyar.

## Seviye kuralı
Sonraki seviye için gereken deneyim = seviye × 100. Her seviye: en çok can +10, en çok mana +5, 3 nitelik puanı, can ve mana dolar. Vuruş = silah + güç. Açık kabuğa/çekirdeğe vuruş kritik (×3).

| Karakter | Bölüm başı | Bölüm sonu |
|---|---|---|
| Pofi | Sv 1, can 100, mana 50, güç/savunma/çeviklik/zekâ/şans 5, sınıf bilinmiyor | **Sv 2**, can 110, mana 55, savunma 8, deneyim 100/200, yetenek: Dost Kalkanı (arkadaşının önündeyken güçlenir) |
| Hoppo Dayı | Sv 1, can 80, mana 60, savunma 8, zekâ 7, güç 3, çeviklik 2, şans 5, sınıf Dayı, yetenek Nasihat (10 mana, dinleyeni uyutur; kulağı olmayana işlemez) | **Sv 2**, can 90, mana 65, 3 puan harcanmadı, şans 10 (efsanevi çorapla), deneyim 100/200 |
| Pıtır | tanımsız; erişim kısıtlı; "bu isim daha önce alınmış" | değişmedi; son anda kendi penceresi açıldı |
| Fıstık / Dino / Mırmır | sadık dost / belki ejderha / değerlendirilemedi ("kedi ilgilenmiyor") | aynı |

## Pofi'nin canı (1. bölüm)
100 → üç ısırık → 70 → dev −25 → 45 → −25 → 20 → savrulma −12 → **8** → seviye atlama 110.

## Eşyalar
| Eşya | Tür | Değer | Nadirlik | Kimde |
|---|---|---|---|---|
| Çay Tepsisi | kalkan | savunma 5 | sıradan | Pofi |
| Tahta Kaşık | silah | saldırı 5 (çatladı) | sıradan | Pofi |
| Tek Çorap | aksesuar | şans +5 | efsanevi | Hoppo Dayı |
| Küçük Can İksiri ×3 | iksir | can +30 | sıradan | ortak çanta |
| Bilinmeyen Taş | görev | üstünde kapalı göz; "erişim engellendi" | sınıflandırılamadı | Pıtır (yalnız onda açılıyor) |

## Canavarlar
- **Kozakap**: Sv 1, can 30, ısırık 10, deneyim 10. Kabuğu kapalıyken hasar 0; ısırırken ya da esnerken açılır.
- **Utangaç Sandık**: zararsız, biri bakarken açılmaz.
- **Kök Bekçi**: Sv 3, can 120, vuruş 25, deneyim 60. Göğsündeki kehribar zayıf noktası. Can hesabı: sütun 60 + üç vuruş 30 + kritik 30.

## Görevler
- Ana görev "İlk Geceyi Atlat": 100 deneyim, 3 can iksiri, bilinmeyen eşya → tamamlandı.
- Yan görev "Dayı bir dakika sussun" (altın zırh) → başarısız.
- Deneyim: 4 Kozakap 40 + Kök Bekçi 60 = 100 (seviye 2), görev +100.

## Cevaplanmamış sorular (ele verme)
1. "Pıtır ismi daha önce alınmış": kim aldı? 2. Kök Bekçi, Pıtır'ın "Dur!" emrine neden uydu? 3. Duvar resmindeki iki antenli, tek gözlü kişi kim? 4. Gece silinmiş dünyada yürüyen neydi? 5. Taş neden yalnız Pıtır'ın elinde açıldı? 6. Sistem taşı bulacaklarını nasıl biliyordu? 7. Karaltı kim? **Anlatıcının sesi karaltının sesidir** (yalnız son replikte anlaşılır).

## Görünüş
Set `src/set_sifir.js` (tepe, uçan adalar, orman, kule, halka, Kozakap, Kök Bekçi, pencereler). Tanıtım kareleri `python3 kare.py gorsel 2`. Mavi pencere = normal, kırmızı = hata/uyarı, altın = görev/ödül. Yeni Dino: `motor2d/src/dino.js`.

## 2. BÖLÜM KONUSU: "Unutulan Dördüncü" (27 Aralık 2026; kullanıcı "başka konu ver" dedi, KULLANILMAYACAK)
Kullanıcı isteği: Bıdık 2. bölümde gelsin, 1. bölümde olmaması baştan planlanmış gibi dursun, ters köşe olsun.
- **Yeni kural**: canı sıfırlanan ziyaretçi yalnız silinmez, herkesin aklından da silinir ("kayıt dışı" kalır). 1. bölümde kimsenin Bıdık'ı sormaması bundandır.
- **Bıdık'ın hikâyesi**: pikniğe geç kaldı, yarım kalan sandviçi o ısırdı, halkaya arkalarından atladı, bin gece ÖNCEYE düştü. Arkadaşları gelince yaşasın diye Sistem'i yaptı, sonra canı sıfırlandı ve unutuldu. Seviyesi sıfır: bütün puanını Sistem'e harcadı.
- **1. bölümdeki dayanaklar**: ısırılmış sandviç; Sistem'in dayıyı iyi tanıması; "Dayı bir dakika sussun" görevi; Fıstık'ın kokuyu izleyip kuleyi bulması; Sistem'in taşı baştan bilmesi; Mırmır'ın "değerlendirilemedi" çıkması (Sistem onu kaydedemediği için hiç unutmadı).
- **Mekân**: Kayıp Eşyalar Şehri (tek çorap, şemsiye, düğme, kumandadan evler).
- **Final**: ilk ziyaretçi Bıdık değil; ondan önce gelen birinin adı Pıtır. Soru 6 cevaplanır; 1, 2, 3, 4, 5, 7 açık kalır.
- Bıdık'ın görünüşü değişmez (`bidikSVG`); yalnız başta üstünde kukuleta vardır, pervanesi kukuletayı kıpırdatır. Sesini Serkan kaydeder.

## 2. BÖLÜM: yeni üç fikir (27 Aralık 2026; kullanıcı beğenmedi, KULLANILMAYACAK)
1. **Dışarıda Kalan** (öneri): Bıdık pikniğe geç kaldı, gerçek dünyada kaldı; yarım sandviçi o ısırdı. Bilgisayarında oyun kendiliğinden açıldı, arkadaşlarını oradan izliyor ve tuşlarla yardım ediyor (8:33 "Emri veren, bulunamadı" onun duraklatma tuşu). Final: gerçek dünyada Bıdık'ın kapısından bir Pıtır girer, ekranda da Pıtır vardır.
2. **Dino Sandığımız**: 1. bölümdeki Dino aslında dönüşüm makinesi bozulan Bıdık (2:22 "belki ejderha"). Final: gerçek Dino nerede? Gökten dev bir ejderha iner.
3. **Devin İçindeki**: ufuktaki mor dev, Bıdık'ın kullandığı robot; pikniğe çağrılmadığı için kırgın. Final: "Tekrar hoş geldin Pıtır" yazısını o yazmamış.

## 2. BÖLÜM KONUSU: "Bin Gece Önce Gelen" (27 Aralık 2026; KULLANICI ONAYLADI)
Kullanıcının tarifi: Bıdık pikniğe geç kalır, portal onu da çeker, ama Pofi'lerden önceki bir zamana düşer; uzun süredir oradadır, onlardan çok güçlü ve tecrübelidir, sistemde de eski kayıtlıdır.
- **Bıdık**: beş dakika geç kaldı, yarım sandviçi ısırdı, halkaya atladı, **bin gece önceye** düştü. Sv 99, sınıf Mucit Savaşçı, unvan "Geç Kalan". Sistem ona saygılı davranır. Görünüşü değişmez; yalnız pelerin ve kemer eklenir.
- **Yeni kural**: seviye 100 olan ziyaretçi eve dönemez. Bıdık 99'da durduğu için savaşmaktan kaçınır. Halka yüz gecede bir açılır; on kez dönebilirdi, arkadaşlarını bekledi.
- **Mekân**: Bıdık'ın yaptığı, gökte uçan Pervaneli Kale.
- **Çatışma**: Bıdık yıllar önce burada başka bir Pıtır'la karşılaştı, bizim Pıtır'a güvenmez. Pıtır kendini "dün akşamki mantı" ile kanıtlar (1. bölüm 11:01).
- **Final**: Bıdık Pıtır'ı kurtarmak için vurur, 100 olur, eve dönüş hakkı silinir. Sistem: yüze ulaşan ikinci ziyaretçi. Birincisi: Pıtır.
- **1. bölüm dayanakları**: 0:50 ısırılmış sandviç; 6:54 Fıstık'ın kokusu; 10:40 hiç sıfırlanmayan kule (Bıdık'ın ilk sığınağı); 11:17 gece dışarıdaki ayak sesi (Bıdık o gece devi kapıda durdurdu). Soru 4 cevaplanır; 1, 2, 3, 5, 6, 7 açık kalır.
- **Metin**: `../sifirdunya2/senaryo.txt` (205 replik, film 12:53), `python3 hesap.py` → `bloklar.md` (karakter başına tek blok). Sesler geldi, film çekildi (28 Aralık 2026; proje `../sifirdunya2`, yayın metinleri orada `yayin.md`).
- **2. bölüm sayıları**: Bıdık 99 → 100. Pofi Sv 3, canı 120. Usta İşi Kaşık saldırı 25. Hoppo Dayı'da Nasihat Megafonu (etki iki kat). Dino %60 → %70 ejderha. Gölge El Sv 95, canı dokuz binin üstünde, ışıktan korkar. Durdurmak puan vermez, yenmek verir.
- Duvarda 999 çizgi vardır, bininciyi sonda Pıtır çizer. Masada yedi tabak. Halka 100 gecede bir açılır (Bıdık dokuz kere dönebilirdi). Öteki Pıtır 700. gecede geldi, elinde aynı taş vardı; dev her gece "Pıtır nerede?" diye sorar.
- Bölüm sonu: hiçbiri eve dönmez. Son replik: "Konumu, tam arkanızda."

## 2. bölüm sonunda durum (3. bölüm buradan başlar)
- **Yer ve an**: Pervaneli Kale'nin ucu, gece. Halka kapandı, yüz gece açılmayacak. Işıklar söndü, kara ekranda tek göz açıldı; öteki Pıtır tam arkalarında.
- **Kimde ne var**: Bıdık Sv 100, eve dönüş hakkı yok, silahı anahtar kılıç. Pofi Sv 3, canı 120, Usta İşi Kaşık (25) ve tepsi kalkan. Hoppo Dayı Nasihat Megafonu. Dino %70 ejderha, ateş üfler. Pıtır'ın hâlâ seviyesi yok; taş onda. Sistem Bıdık'a "Usta Bıdık" der.
- **Verilen sözler**: Pıtır, Bıdık'ı buradan çıkaracak ("Sistem beni tanımıyor, kuralları da beni bağlamaz"). Bininci çizgiyi Pıtır çizdi, artık saymak yok. Masada yedi tabak var.
- **Açık sorular**: 1. bölümden 1, 2, 3, 5, 6, 7. Yeniler: öteki Pıtır iyi mi, kötü mü ve seviye yüze nasıl ulaştı? Dev neden her gece "Pıtır nerede?" diye soruyor? "Tekrar hoş geldin" penceresini Sistem açmadıysa kim açtı? Seviye yüz kuralını kim koydu?

## 3. BÖLÜM KONUSU: "Gölgesi Olmayan Pıtır" (29 Aralık 2026; KULLANICI ONAYLADI)
- **Öteki Pıtır = bizim Pıtır'ın yarını.** Hesap 2. bölümden: 5 dakika geç = bin gece önce. O bir gün geç atladı: 288 × 1000 = 288.000 gece, yaklaşık 800 yıl önce (1. bölüm: "Belki bin yıllık" resim). Dünya bomboştu, konuşacak biri olsun diye Sistem'i yaptı.
- **Mekân**: Öğle Şehri. Güneş tepeye çivili, hiç akşam olmaz (gölge ışıktan korkar). Gündüz, renkli pazar; Kozakap ve Utangaç Sandık orada esnaf. Altında Sıfırıncı Kat, üç kapı: (1) yalnız seviyesi olmayan geçer (Pıtır), (2) dayı bir dakika susacak (1. bölümdeki görev, bu kez altın zırh), (3) herkesin gölgesini gösteren ayna (ötekinin gölgesi yok).
- **Dev = öteki Pıtır'ın gölgesi**, yüz olunca ondan koptu, her gece sahibini arıyor. Yakalamak değil, sarılmak istiyor. 700. gecede Bıdık'ın kalesini o yıktı; öteki Pıtır onu uzaklaştırmak için kaçtı.
- **Çatışma**: öteki Pıtır bizimkini şehre kilitler; halkaya geç atlarsa 800 yıl yalnız kalacağını bilir. Işıklar söner, dev şehre girer. Bıdık yüz olduğu için artık çekinmeden dövüşür; Dino bir dakika %100 ejderha.
- **Final**: gölgesine kavuşan öteki Pıtır halkayı bir kez açar, seviye yüz olan ikisi geçemez, Bıdık arkadaşlarını kendi iter. Tepede yedinci tabak boş. Pıtır kapanan halkaya atlar, bu kez Pofi elini bırakmaz. Anlatıcı: "İlk seferinde yalnız atlamıştı."
- **Cevaplanan**: 1, 2, 3, 5, 6 ve dev neden "Pıtır nerede?" diye sorar. **Açık kalan**: 7; Kural Yüz'ü ve "Tekrar hoş geldin" penceresini kim yazdı (ikisini de öteki Pıtır yazmadı); Pofi ile Pıtır kaç gece önceye düştü; anlatıcı "ilk seferi" nereden biliyor.
- Öteki Pıtır'ın sesi Pıtır'ın aynı sesidir, daha ağır ve yorgun okunur; ayrı tek blok.
- **Metin**: `../sifirdunya3/senaryo.txt` (227 replik, `python3 hesap.py` → `bloklar.md`). Sesler geldi, film çekildi (29 Aralık 2026, 13:26; proje `../sifirdunya3`, yayın metinleri orada `yayin.md`). 7 dosya; `oteki_pitir` hem öteki Pıtır'ı hem gölgeyi (kod G, aynı ses, videoda kalınlaştırılır) içerir.
- **3. bölüm sayıları ve eşyalar**: Öğle Şehri nüfusu 3200, güneşin dört çivisi (biri gevşek). Bıdık'ın gölgesi %80 → %50 → %10 → %100. Anne Terliği (efsanevi, tek kullanımlık, hedefini şaşırmaz; harcandı). Altın zırh Fıstık'ta ("altın şövalye"). Bıdık'ın yüzüncü yeteneği Pervane Fırtınası. Dino 60 saniye %100 ejderha.
- **İzleyiciye ipuçları**: öteki Pıtır'ın gölgesi baştan beri çizilmez; Fıstık anlatıcının sesine havlar; Sistem "bu kuralı yazan bizi dinliyor" deyince herkes kameraya bakar; anlatıcı "Hikâye burada bitecekti" der, Pıtır atlayınca "Ben bunu böyle yazmamıştım" (Kural Yüz'ü ve pencereyi yazan odur, henüz söylenmez).
- **3. bölüm sonunda durum**: Pofi ile Pıtır yaklaşık on saniye geç atladı (hesapla otuz üç gece önce), Sistem onları tanımıyor: "Siz daha gelmediniz." Bıdık ile öteki Pıtır Öğle Şehri'nde; Hoppo Dayı, Fıstık, Mırmır, Dino piknik tepesinde.

## 3. bölüm sonunda ayrıntılar (4. bölüm buradan başlar)
- **Yer ve an**: Pofi ile Pıtır, dev çiçekli bir tepede, gündüz; tepelerindeki halka kapandı. Son kare kara ekranda tek göz: "HİKÂYEYİ KİM YAZIYOR?".
- **Kimde ne var**: Fıstık'ta altın zırh (piknik tepesinde, zırhını giydi; Hoppo Dayı "çay bekler, çocuklar beklemez" dedi, yani arkadan gelecekler). Anne Terliği harcandı. Pofi'nin tepsisi ve Usta İşi Kaşık yanında. Göz taşı Pıtır'da. Bıdık'ın gölgesi %100. Öteki Pıtır gölgesine kavuştu.
- **Görünüş**: öteki Pıtır yamalı bordo pelerin, bandajlı sol anten, alet kemeri ve göz altı çizgisiyle ayrılır; 3. bölümün sonuna kadar gölgesi hiç çizilmez, sarılmadan sonra çizilir. Gölge: koyu mor, tek sarı göz, iki anten; öfkeliyken göz bebeği kırmızı, üzgünken mor.
- **Set**: Öğle Şehri `src/set_ogle.js` (`OG`), Kozakap halkı barışçıl hâliyle orada.
