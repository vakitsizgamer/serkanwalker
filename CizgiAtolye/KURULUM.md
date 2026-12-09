# Kurulum (Claude Code)

1. Bu zip'i aç; `CizgiAtolye` klasörünü Claude Code'da proje klasörü olarak aç (bilgisayarda: klasöre gir, `claude` yaz; web/mobil Claude Code'da: klasörü bir GitHub deposuna yükleyip o depoyu seç).
2. İlk mesajda Claude'a şunu yaz: **"KURULUM.md'yi oku ve kur.sh'i çalıştır."** Gerekli her şeyi kendisi kurar:
   - Python 3, ffmpeg
   - `pip install playwright faster_whisper numpy scipy pillow` + `playwright install chromium`
   - Rhubarb Lip Sync 1.13 (dudak senkronu)
   - Poppins font (kapak yazısı)
3. `CLAUDE.md` her oturumda otomatik okunur; kanal kuralları orada. `.claude/skills/` içindeki skill'ler de otomatik görünür.
4. Yeni video: "Yeni video: <konu>" de ya da ses dosyalarını (pofi.mp3, pitir.mp3, bidik.mp3) klasöre koyup "bu seslerle video yap" de.

Not: Render 2 çekirdekte 8 dakikalık 60 fps video için ~35 dk sürer; 4+ çekirdekli bilgisayarda daha hızlıdır.
