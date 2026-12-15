# Dersler (kullanıcı geri bildiriminden)

## Kapadokya uzun video (kd), 15 Aralık 2026
- **Figüran döngüsü yasak**: aynı figüranın `(t*hız)%1` ile ekranı tekrar tekrar geçmesi "aynı kişi devamlı geçiyor" diye fark edilir. Figüranlar yerinde durur ve bir iş yapar.
- **Figüran sıralaması**: figüranı arka plan (BACKS) katmanında çizip öndeki nesnelerin üstünden geçirme. Derinliği olan her figüran ITEMS'e `[z, svg]` olarak girer.
- **Kırık kol**: düz iki çizgi + garip açı (aR150/bR-100) kırık görünür. `human()` kolu omuz→dirsek→el eğrisidir; açı yerine `act` ver: photo, wave, cheer, clap, talk, drink, pour, knead, pull, carry, point, hold.
- **Figüran heykel gibi durmasın**: her figüranın zamana bağlı bir hareketi olsun (çay içer, foto çeker, hamur yoğurur, top atar).
- **Uzak balonlar**: yükselirken uzak nesneler AŞAĞI kayar (`+alt*k`), her biri kendi hızında hafif sallanır. İşaret hatası "balonlar düşüyor" gibi görünür.
- **Taşıyıcı (sepet/küp) fiziği**:
  - Karakterler kabın içinde olur, ayakları ağız kenarının altındadır.
  - Kabın arka ağzı karakterlerin arkasında, ön gövdesi önünde çizilir.
  - Zarf ile kap arasında görünür halatlar olur, kenara bağlanır; boşluk kalmaz.
  - Kenarda oturanlar ağız kenarının üstündedir, dışarıda havada durmaz.
  - Aynı kap tüm sahnelerde aynı şekildedir (köy, uçuş, iniş).
- **Geçiş**: bulut/perde/silme geçişleri "hatalı" bulundu. Odağa yakınlaşarak çık, kısa renk dalışı yap, yakından açılarak gir (`transZoom` + `transSVG`). Mağarada koyu, açık havada sıcak beyaz.
- **Müzik**: soundfont marş/gergin ipuçları "rahatsız edici". Davulsuz pad + kalimba + yumuşak bas (`bed.py`), sesin ~8 dB altında, konuşmada ayrıca kısılır. Vuruş (stinger) en fazla 1–2 tane ve kısık.
- **Kontrol**: düzeltmeden sonra kritik anlar (uçuş, biniş, iniş, geçiş sınırı ±0,3 sn) BIG=1 tek kareyle tek tek bakılır.
