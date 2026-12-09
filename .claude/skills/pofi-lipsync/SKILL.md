---
name: pofi-lipsync
description: Pofi ve Pıtır için Rhubarb ile gerçek ağız senkronu (8 ağız şekli A-H + X) — ses dosyasından kare kare ağız şekli üretir, motora bağlar; Türkçe için phonetic tanıyıcı. Kullanıcı ses dosyası gönderip konuşmalı video istediğinde, ağızlar sadece açılıp kapanıyorsa kullan.
---
# Pofi Lipsync (Rhubarb)
1. Her karakterin AYRI ses dosyası (pofi.wav, pitir.wav; seg/build_audio sonrası zaman hizalı p16.wav/t16.wav) hazır olsun.
2. `python3 tools/lipsync.py data.json P=p16.wav T=t16.wav` → data.json'a `VIS` ekler (30 fps). Rhubarb yoksa GitHub'dan otomatik indirir (~/.rhubarb).
3. build.py: `{R('generic.js')}` sonrasına `{R('visemes.js')}` ekle.
4. generic.js gereksinimi (cizgi-atolye-animator'daki sürümde hazır): `let amp=` (const değil) ve drawPofi/drawPitir içinde ağız açıkken `applyVisPofi(t)` / `applyVisPitir(t)` çağrısı.
Şekiller: A kapalı (M/B/P), B hafif aralık, C açık, D çok açık, E yuvarlak (O), F büzük (U), G üst diş (F/V), H dil (L), X sessiz. Geçişler önceki kareyle %35 karıştırılır (titreme yok).
Kontrol: `visAt('P',t)` ile birkaç kare yazdır; konuşma olmayan yerde X olmalı. VIS yoksa motor eski amp() davranışına döner.
