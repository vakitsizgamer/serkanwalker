#!/usr/bin/env python3
"""Paints the label atlas: door signs, locker plates, the notes that hang in the level and Hasan's photograph.
Texts that the player can read come from the game data, so the prop always says the same as the reading screen."""
import json, pathlib, random
SIZE = 2048
#            x     y     w    h
REGIONS = dict(
    levha=(0, 0, 640, 480), cizelge=(640, 0, 560, 720), ilac_karti=(1200, 0, 420, 560), not_kapi=(1620, 0, 428, 380), dosya=(1620, 380, 428, 560),
    foto=(0, 480, 400, 520), derinlik=(400, 480, 240, 240), kaset=(400, 720, 240, 70), gece_kusu=(400, 790, 240, 150), yangin=(640, 720, 560, 240),
    kapi_klinik=(0, 1000, 512, 128), kapi_tasiyici=(512, 1000, 512, 128), kapi_vardiya=(1024, 1000, 512, 128), kapi_yemekhane=(1536, 1000, 512, 128),
    kapi_asansor=(0, 1128, 512, 128), kapi_hasan=(512, 1128, 512, 128), ok_asansor=(1024, 1128, 512, 128), ok_klinik=(1536, 1128, 512, 128),
    d21=(0, 1256, 128, 96), d22=(128, 1256, 128, 96), d23=(256, 1256, 128, 96), d24=(384, 1256, 128, 96),
    i21=(512, 1256, 256, 96), i22=(768, 1256, 256, 96), i23=(1024, 1256, 256, 96), i24=(1280, 1256, 256, 96), elektrik=(1536, 1256, 256, 256), ayna=(0, 1352, 480, 640), kalp=(1792, 1256, 128, 128),
    takvim=(480, 1352, 420, 560), bardak_yazi=(900, 1352, 420, 200), izgara=(1320, 1512, 512, 512))


def paint(out, data, fonts):
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
    import numpy as np
    rnd = random.Random(12); im = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0)); F = lambda n, s: ImageFont.truetype(str(fonts / f'{n}.ttf'), s)
    SB, RG, MO, EL = 'IBMPlexSans-SemiBold', 'IBMPlexSans-Regular', 'IBMPlexMono-Regular', 'Caveat-Regular'
    items = {i['id']: i for i in data}

    def paper(name, colour, border=None, wear=10):
        x, y, w, h = REGIONS[name]; a = np.ones((h, w, 3), np.float32) * colour
        g = np.random.default_rng(len(name)).normal(0, 1, (h // 8 + 1, w // 8 + 1)); n = np.asarray(Image.fromarray(((g - g.min()) / np.ptp(g) * 255).astype('uint8')).resize((w, h), Image.BICUBIC), np.float32) / 255 - .5
        a += (n * wear)[..., None]; t = Image.fromarray(a.clip(0, 255).astype('uint8')).convert('RGBA'); d = ImageDraw.Draw(t)
        if border: d.rectangle((0, 0, w - 1, h - 1), outline=border[0], width=border[1])
        return t, d
    put = lambda name, t: im.paste(t, REGIONS[name][:2])

    def body(d, text, font, fill, x, y, width, step):
        for par in text.split('\n'):
            line = ''
            for word in par.split(' '):
                if d.textlength(line + word, font) > width and line: d.text((x, y), line, fill, font); y += step; line = ''
                line += word + ' '
            d.text((x, y), line, fill, font); y += step
        return y

    t, d = paper('levha', (226, 226, 218), ((30, 32, 34), 8)); d.rectangle((8, 8, 631, 84), fill=(176, 38, 28))
    lines = items['levha_okuma']['body'].split('\n'); d.text((28, 22), lines[0], (245, 244, 240), F(SB, 37)); body(d, '\n'.join(lines[2:]), F(SB, 38), (26, 28, 30), 28, 112, 590, 52); put('levha', t)
    t, d = paper('cizelge', (236, 234, 224), ((70, 72, 74), 3)); lines = items['vardiya_cizelgesi']['body'].split('\n'); d.text((28, 22), lines[0], (30, 32, 36), F(SB, 40)); y = 96
    for l in [l for l in lines[2:] if l.strip() and 'kurşun kalemle' not in l]:
        l = l.replace('(boş)', ''); d.line((24, y - 6, 536, y - 6), (150, 152, 154), 2); body(d, l, F(EL if ':' in l and l.split(':')[1].strip() else RG, 38), (34, 44, 92), 28, y, 505, 40); y += 52 if d.textlength(l, F(EL, 38)) < 505 else 92
    # The note tells the reader about a pencil line; on the board it is simply written there.
    pencil = next(l for l in lines if 'kurşun kalemle' in l).split('"')[1]; body(d, pencil, F(EL, 40), (120, 122, 128), 150, y + 26, 380, 42)
    put('cizelge', t)
    t, d = paper('ilac_karti', (232, 226, 206), ((120, 60, 50), 4)); lines = items['ilac_karti']['body'].split('\n'); d.text((24, 20), lines[0], (120, 40, 34), F(SB, 36)); body(d, '\n'.join(lines[2:]), F(EL, 38), (36, 40, 70), 24, 90, 376, 44); put('ilac_karti', t)
    t, d = paper('not_kapi', (240, 234, 200)); body(d, items['not_kapi']['body'], F(EL, 35), (34, 34, 40), 24, 12, 384, 35); put('not_kapi', t)
    t, d = paper('dosya', (196, 172, 128), ((140, 118, 80), 4)); text = items['dosya_kapagi']['body']; status = next(l for l in text.split('\n') if l.startswith('DURUM')).split(': ')[1]
    d.text((28, 110), 'KİMLİK:', (44, 38, 32), F(MO, 28)); [d.ellipse((150 + i * 22 + rnd.randint(-8, 8), 106 + rnd.randint(-8, 8), 200 + i * 22, 146 + rnd.randint(-6, 10)), fill=(150 + rnd.randint(-14, 14), 130, 100)) for i in range(9)]
    d.text((28, 180), 'DURUM:', (44, 38, 32), F(MO, 28)); d.text((28, 222), status, (44, 38, 32), F(SB, 42)); [d.line((26, q, 392, q - 6), (150, 40, 32), 4) for q in (282, 292)]
    d.text((60, 360), text.split('"')[1], (36, 52, 120), F(EL, 58)); d.rectangle((28, 28, 240, 66), outline=(150, 40, 32), width=4); d.text((40, 30), 'HALİT LAB.', (150, 40, 32), F(SB, 26)); put('dosya', t)
    # A sun-bleached photograph: a man and a girl on the white lake.
    x, y, w, h = REGIONS['foto']; t = Image.new('RGBA', (w, h), (238, 234, 224, 255)); d = ImageDraw.Draw(t); a = np.zeros((h - 90, w - 40, 3), np.float32); q = np.linspace(0, 1, h - 90)[:, None, None]
    a[:] = np.where(q < .55, (196, 186, 164) + q * (40, 40, 40), (232, 226, 212) - (q - .55) * (40, 44, 50)); p = Image.fromarray(a.astype('uint8')); e = ImageDraw.Draw(p); g = (96, 78, 66)
    e.polygon([(120, 236), (176, 236), (184, 360), (166, 360), (150, 280), (134, 360), (114, 360)], fill=(88, 80, 78)); e.rounded_rectangle((112, 130, 184, 250), 22, fill=(120, 96, 76)); e.ellipse((126, 82, 172, 134), fill=(156, 120, 96)); e.pieslice((122, 76, 176, 126), 180, 360, fill=g)
    e.polygon([(214, 262), (262, 262), (274, 330), (202, 330)], fill=(164, 84, 74)); e.rectangle((222, 326, 232, 362), fill=(156, 120, 96)); e.rectangle((244, 326, 254, 362), fill=(156, 120, 96)); e.rounded_rectangle((214, 214, 262, 276), 14, fill=(164, 84, 74)); e.ellipse((220, 172, 258, 214), fill=(164, 128, 104)); e.pieslice((214, 164, 264, 220), 170, 370, fill=(70, 54, 46)); e.line((178, 170, 206, 232, 222, 236), fill=(120, 96, 76), width=14)
    e.ellipse((100, 354, 280, 370), fill=(206, 198, 184)); p = p.filter(ImageFilter.GaussianBlur(1.6)); n = np.asarray(p, np.float32) + np.random.default_rng(3).normal(0, 5, (h - 90, w - 40, 1)); t.paste(Image.fromarray((n * .82 + 42).clip(0, 255).astype('uint8')), (20, 20)); put('foto', t)
    t, d = paper('derinlik', (232, 176, 48), ((24, 24, 24), 10)); d.text((120, 116), '−180', (24, 24, 24), F(SB, 84), 'mm'); put('derinlik', t)
    t, d = paper('kaset', (240, 238, 228)); d.text((14, 8), 'Dinle', (30, 34, 80), F(EL, 48)); put('kaset', t)
    t, d = paper('gece_kusu', (206, 190, 160), None, 24); d.ellipse((14, 20, 104, 130), fill=(84, 78, 110)); d.ellipse((30, 44, 58, 76), fill=(232, 220, 180)); d.ellipse((62, 44, 90, 76), fill=(232, 220, 180)); d.ellipse((40, 54, 50, 66), fill=(30, 28, 40)); d.ellipse((72, 54, 82, 66), fill=(30, 28, 40)); d.polygon([(56, 74), (66, 74), (61, 88)], fill=(210, 150, 60)); d.text((118, 28), 'Gece', (84, 78, 110), F(EL, 44)); d.text((118, 72), 'kuşu', (84, 78, 110), F(EL, 44)); put('gece_kusu', t)
    t, d = paper('yangin', (178, 34, 26), ((240, 238, 232), 6)); d.text((280, 82), 'YANGIN KAPISI', (244, 242, 236), F(SB, 60), 'mm'); d.text((280, 164), 'Kapalı tutunuz', (244, 242, 236), F(RG, 44), 'mm'); put('yangin', t)
    for name, text in dict(kapi_klinik='KLİNİK', kapi_tasiyici='TAŞIYICI ODASI', kapi_vardiya='VARDİYA', kapi_yemekhane='YEMEKHANE', kapi_asansor='ASANSÖR', kapi_hasan='H. ARIN').items():
        t, d = paper(name, (34, 66, 58), ((222, 220, 210), 4)); d.text((256, 62), text, (232, 230, 220), F(SB, 58), 'mm'); put(name, t)
    for name, text in dict(ok_asansor='← ASANSÖR', ok_klinik='KLİNİK →').items():
        t, d = paper(name, (232, 176, 48), ((24, 24, 24), 4)); d.text((256, 62), text.replace('←', '').replace('→', '').strip(), (24, 24, 24), F(SB, 54), 'mm'); s = 1 if '→' in text else -1; cx = 256 + s * 205; d.polygon([(cx + s * 26, 64), (cx - s * 14, 34), (cx - s * 14, 94)], fill=(24, 24, 24)); put(name, t)
    for l in items['dolap_etiketi']['body'].split('\n'):
        num, _, who = l.partition(' ')
        if f'd{num}' in REGIONS:
            t, d = paper(f'd{num}', (206, 204, 194), ((60, 62, 64), 4)); d.text((64, 46), num, (28, 30, 32), F(SB, 60), 'mm'); put(f'd{num}', t)
            t, d = paper(f'i{num}', (238, 236, 226)); d.text((16, 22), who, (32, 36, 84), F(EL, 48)); put(f'i{num}', t)
    t, d = paper('elektrik', (238, 190, 40), ((24, 24, 24), 10)); d.polygon([(140, 34), (78, 146), (122, 146), (104, 222), (180, 108), (134, 108), (160, 34)], fill=(24, 24, 24)); put('elektrik', t)
    # Where the mirror was: a cleaner rectangle and four screw holes.
    x, y, w, h = REGIONS['ayna']; a = np.zeros((h, w, 4), np.float32); a[..., :3] = (244, 244, 238); yy, xx = np.mgrid[0:h, 0:w]; edge = np.minimum.reduce([xx, w - 1 - xx, yy, h - 1 - yy]); a[..., 3] = np.clip(edge / 6, 0, 1) * 235
    rim = (edge < 16) & (edge > 5); a[rim, :3] = (150, 146, 136); t = Image.fromarray(a.astype('uint8'), 'RGBA'); d = ImageDraw.Draw(t)
    for hx in (44, w - 44):
        for hy in (44, h - 44): d.ellipse((hx - 13, hy - 13, hx + 13, hy + 13), fill=(120, 112, 100, 255)); d.ellipse((hx - 8, hy - 8, hx + 8, hy + 8), fill=(20, 18, 16, 255))
    put('ayna', t)
    t, d = paper('kalp', (240, 238, 230)); d.text((64, 60), '♥', (170, 44, 44), F(SB, 10), 'mm'); d.ellipse((34, 36, 66, 68), outline=(60, 60, 130), width=5); d.ellipse((62, 36, 94, 68), outline=(60, 60, 130), width=5); d.rectangle((36, 56, 92, 74), fill=(240, 238, 230)); d.line((36, 58, 64, 96, 92, 58), fill=(60, 60, 130), width=5); put('kalp', t)
    t, d = paper('takvim', (238, 236, 228), ((90, 92, 94), 3)); d.rectangle((3, 3, 416, 90), fill=(40, 74, 92)); d.text((210, 46), 'MART', (240, 240, 236), F(SB, 52), 'mm')
    for i in range(31):
        c, r = (i + 2) % 7, (i + 2) // 7; px, py = 36 + c * 58, 130 + r * 78; d.text((px, py), str(i + 1), (60, 62, 66) if c < 5 else (170, 50, 44), F(RG, 30), 'mm')
        if i < 11: d.line((px - 20, py + 20, px + 20, py - 20), fill=(40, 44, 90), width=4)
    put('takvim', t)
    x, y, w, h = REGIONS['izgara']; t = Image.new('RGBA', (w, h), (196, 194, 184, 255)); d = ImageDraw.Draw(t)
    for i in range(-14, 15):
        for j in range(-14, 15):
            if i * i + j * j < 180: cx, cy = 256 + i * 17, 256 + j * 17; d.ellipse((cx - 5, cy - 5, cx + 5, cy + 5), fill=(24, 24, 26, 255))
    put('izgara', t)
    im.save(out / 'etiketler_renk.png', optimize=True); return im


if __name__ == '__main__':
    root = pathlib.Path(__file__).resolve().parents[2] / 'Assets/_SonKayit'
    d = json.loads((root / 'Resources/Veri/esyalar.json').read_text()); d = d if isinstance(d, list) else next(v for v in d.values() if isinstance(v, list))
    paint(root / 'Sanat/Doku', d, root / 'Resources/Arayuz/Yazi')
