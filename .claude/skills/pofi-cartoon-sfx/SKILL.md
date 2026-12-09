---
name: pofi-cartoon-sfx
description: Çizgi film ses efektleri ve müzik sentezi (internet/lisans gerektirmez) — boing, pop, bonk, kayan düdük, whoosh, zip, gıcırtı, iniş, ayak sesi, sıçrama, ışıltı, tada, havlama, miyav, mırlama, nefes; ruh hâline göre müzik (happy, sky, sneaky, suspense, party), konuşmada otomatik müzik kısma, duraklama sessizliği ve ~-14 LUFS normalize. Video sesi/mix hazırlarken kullan.
---
# Pofi Cartoon SFX
`tools/sfx.py` → `from sfx import *`
```python
M=Mix(30.0)
M.music(0,8.15,'happy',bpm=120); M.silence(8.15,8.65); M.music(9.25,30,'party',bpm=124)
M.fx(boing(),7.05); M.fx(pop(),9.25); M.fx(bark(),5.4); M.fx(meow(),10.0); M.fx(sparkle(),22.4); M.fx(tada(),26)
M.voice('voice.wav')   # varsa (ducking otomatik)
M.save('mix.wav')
```
Kurallar: efekt, sebep olan karede başlar (aynı t). Her olayın bir sesi olsun ama üst üste 3'ten fazla efekt aynı anda çalmasın. İklimden önce `M.silence` ile 0.3-0.75 sn sessizlik. Gerçek kayıt sesi gerekirse `editing-videos` skillindeki CC0 kütüphaneyi kullan. Demo: `sfx_demo.wav`.
