# Durum (26 Aralık 2026)

Çalışma kullanıcı isteğiyle duraklatıldı. Oyun henüz oynanabilir değil.

## Yapıldı ve denetlendi
- Çekirdek (yapay zekâ, bellek, diyalog, kayıt, hikâye): 132/132 test geçti. 1. bölüm motor olmadan baştan sona oynanıyor.
- Unity çalışma zamanı katmanı ve 11 arayüz ekranı: Unity 6000.3.31f1 derlemelerine karşı Editör ve Android dallarında hatasız derlendi. Son iki dosya değişikliğinden (`NpcBody.cs`, `ActivitySpot.cs`) sonra derleme yinelenmedi.
- Arayüz adları ve stilleri: `Tools/Arayuz/arayuz_denetle.py` temiz.

## Yapıldı ama gözle denetlenmedi
- 41 CC0 eşya, 60 özgün model, 7 oda kabuğu, 16 yüzey dokusu, etiket atlası ve yerleşim (225 nesne, 34 etkileşim). Dosyalar üretildi; yerleşimin önizlemesi hiç alınmadı, bu yüzden konum hataları beklenmeli.

## Yapılmadı
- Unity Editör araçları (proje kurulumu, sahne kurucu, NavMesh, yapı betiği), karakter modelleri ve animasyonlar, sesler, seslendirme, 2.–5. bölümlerin oynanışı, kalan planlama belgeleri, PC ve Android yapıları, başarım ölçümü.
- Oyun Unity Editör içinde hiç çalıştırılmadı. Bunun için kullanıcının kendi Unity oturumu gerekir.

## Kaldığımız yer
1. `blender -b -P Sanat/Kaynak/onizle.py -- cikti.png 0 1.65 14 0 2 60` ile koridoru gör, yerleşimi düzelt.
2. `Assets/_SonKayit/Editor/` sahne kurucusunu `Sanat/Bolum1/bolum1_yerlesim.json` üzerinden yaz.
3. Karakterler, sesler, belgeler.

Varlıkları yeniden üretme sırası (`Sanat/Kaynak`): `indir.py`, `dokular.py`, `etiketler.py`, `esyalar.py`, `modeller.py`, `yerlesim.py`, `kabuk.py`, `malzemeler.py`. Kaynak modeller ve taramalar Poly Haven'dan (CC0); her malzemenin kaynağı `malzemeler.json` içinde.
