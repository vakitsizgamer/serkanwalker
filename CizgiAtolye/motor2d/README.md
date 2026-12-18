# motor2d — Çizgi Atölye yönetmen motoru (Aralık 2026)

Eski motorun (generic.js rig'leri, onaylı kol sistemi, turn.js, render.py, MB=4) üstüne kurulu. Sahne artık
karakter durumunu `if` zincirleriyle elle yazmaz; yalnız **veri** yazar, `src/dir.js` gerisini yapar.

## Akış
1. `projeler/<x>/lines.py` yaz (SRC, SEG, TXT, ORDER, ALIAS, TAIL; örnek: `projeler/test2d/lines.py`).
2. `python3 motor2d/build_audio.py projeler/<x>` → voice.wav, karakter başına voice_K.wav, data.json + **Rhubarb dudak şekilleri (VIS)**.
3. Sahne `projeler/<x>/src/<sahne>.js`: `CAST`, `TL`, `SHOTS`, `SCENE` (örnek: `projeler/test2d/src/test.js`).
4. `python3 motor2d/build.py projeler/<x> set_kulube.js <sahne>.js` → index.html
5. `python3 motor2d/qa2d.py projeler/<x> 0.25 [--sheet]` → sorun listesi + qa.json (+ qa_sheet.jpg)
6. Render: `cp motor2d/render.py projeler/<x>/` sonra `MB=4 python3 render.py frames $w 4` (w=0..3), ffmpeg, `jumpcheck.py`.

## Sahne verisi
- `CAST={PA:{rig:'pofi',x:470,amp:'P'}, PB:{rig:'pofi',x:1360,amp:'Q'}, T:{rig:'pitir',x:900,amp:'T'}, B:{rig:'bidik',x:1730}, D:{rig:'dog',x:180,emo:'sleep'}, N:{rig:'dino',x:2160}, C:{rig:'cat',x:1950,y:330}}`
  - Kimlikler: Pofi örnekleri `P…` (birden çok Pofi olabilir), Pıtır `T`, köpek `D`, kedi `C`. `amp` = data.json ses anahtarı.
  - İsteğe bağlı: `scale`, `hidden:t=>bool`, `clipTop` (bir eşyanın arkasından çıkma), `hopH`, `noShadow`.
- `TL={id:[{t, emo, look, H, act, x/y(+dur,move), eyes, face, mouth}, …]}`: her alan değişene kadar geçerli (süreklilik).
  - `emo`: neutral, happy, excited, sad, disappointed, surprise, fear, anger, confusion, curiosity, suspicion, relief, nervous, sleep. Geçiş 0,22 sn yumuşak.
  - `look`: karakter kimliği, `'SPK'` (konuşana bak: varsayılan), `'CAM'`, `[x,y]` dünya noktası, `OBJ` adı. Gözler 0,14 sn'de kayar, kafa 0,1 sn geriden gelir, mikro-sakkad var.
  - `act`: jump, hop, flinch, nod, shakeNo, sigh, shiver, stomp, bounce, lookAround (hazırlık → hareket → yerleşme).
  - `x`/`y` + `dur` + `move:'walk'|'hop'|'slide'`: yer değiştirme (yürürken adım sekmesi).
  - `H`: kol modu (generic.js: rest, wave, point+tg, up, head, hips, shrug, reach…; Bıdık: rest, up, gesture, pointR, pointL, hips).
- `SHOTS=[{t, shot:'wide'|'two'|'close'|'medium'|'reaction'|'track', on:[…], tr:'ease'|'cut'|'whip'|'zoom', push, x, z, allowCut:[…]}]`
  - Kamera x/z'yi **kendisi hesaplar**: dahil edilenler güvenli kenar içinde, diğerleri ya tam içeride ya tam dışarıda (yarım karakter yok). Çözemezse komşuyu kadraja dahil eder ve konsola `KADRAJ:` uyarısı yazar.
  - `whip` otomatik hız çizgisi çizer. Çekim içinde yavaş itme (push %2).
- `SCENE={room, back, lights, front, props, fx, overlay, screen, shakes:[[t,güç]], storyT, fade, noCap, qaAllow:(t,id,tür)=>bool, bidikHeld}`

## Otomatik kurallar
- Konuşurken / şaşkınken göz kırpmaz; kırpma deterministik (2,4–5 sn), büyük bakış değişiminde bir kez.
- Konuşurken gövde sekmez (bob konuşmada kapanır). Konuşmayan konuşana bakar.
- Dudak: Rhubarb şekilleri (visemes.js), çoklu Pofi'de her biri kendi sesiyle.
- `YERLEŞİM:` uyarısı: yan yana karakterler gerçek ölçülerle (DNA) çakışıyorsa build'de konsola düşer.

## QA (qa2d.py) neyi yakalar
kesik (kamera dururken kenarda yarım karakter), küçük (<230 px ana karakter), çakışma (gerçek boyalı kutular %12+), konuşan kadraj dışı, konuşurken göz kapalı, altyazı yüzde, sıçrama (kesme yokken 1/60 sn'de 60 px+), JS hataları, kadraj/yerleşim uyarıları.
Gözle bakılması gerekenler hâlâ var: ifade doğru mu, espri okunuyor mu, renk/ışık. Kontrol tablosu yine alınır.

## DNA (ölçüler gerçek çizimden kalibre edildi)
pofi 2 göz, hw 180, h 345 · pitir 1 göz, hw 150, h 310 · bidik hw 128 · dog hw 72 · dino hw 72 · cat hw 52. Tasarımlar rig dosyalarında; dir.js tasarıma dokunmaz.
