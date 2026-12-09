---
name: character-rig-pose-qa
description: 2D karakter iskeleti (parça, pivot, katman, kısıt, görünüm), hazır poz kütüphanesi ve aksiyon döngüleri (yürüme, koşma, el hareketleri), SVG karakter animasyonu, prosedürel efektler (squash/stretch, parçacık, hava) ve karakter animasyonu QA (kare örnekleme, şema kontrolü, ffprobe). Ellerin gövdeye girmesi, kopuk pozlar, yürüme döngüsü veya karakter QA işlerinde kullan.
---
# Karakter İskeleti, Pozlar ve QA
İşe göre ilgili referansı oku:
- Parça/pivot/katman/kısıt (el-kol bağlantısı, arkadan görünüm) → `references/character-rigging.md`
- Poz kütüphanesi, aksiyon döngüleri, ifade durumları → `references/pose-library-design.md`
- SVG rig'i zamana bağlı sürmek → `references/svg-character-animation.md`
- Prosedürel squash/stretch, yürüme döngüsü, parçacık → `references/canvas-procedural-animation.md`
- Render öncesi/sonrası karakter QA → `references/character-animation-qa.md`
Çizgi Atölye motorunda: el pozlarını isimli poz kütüphanesi gibi tut (handsLocal), her poz için "elin gövde dışında kaldığı" kısıtını kontrol et, QA'da kare örnekleyip el–gövde/kenar çakışmalarını ölç.
(Kaynak: github.com/calesthio/OpenMontage, AGPL-3.0)
