# kapak için motordan saydam figür: python3 kart.py çıktı.png t kod
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920})
    g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/kahraman2/render_kopya.html',timeout=90000)
    g.evaluate("render(39.6)")
    s=g.evaluate("SEH.defs+KST.defs+LUN.defs+KST_DEFS()+`<g transform=\"translate(540 1500) scale(1)\">${ZOR(39.6,{look:[0,.7],emo:'happy',amp:.8,L:[-420,-560],R:[430,-800],rot:4,n:6,lid:0,kule:1,kask:-24,pamuk:1})}</g>`")
    g.set_content(f'<body style="margin:0;background:transparent"><svg width="1080" height="1920" viewBox="0 0 1080 1920">{s}</svg></body>');g.screenshot(path='kapak/zorgon3.png',omit_background=True);
    d=0
    g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/kahraman2/render_kopya.html',timeout=90000);g.evaluate("render(39.6)")
    d=g.evaluate("LUN.defs+KST.defs+LUN.dolap(1,[540,700,12,0])");g.set_content(f'<body style="margin:0;background:transparent"><svg width="1080" height="1920">{d}</svg></body>');g.screenshot(path='kapak/dolap.png',omit_background=True);b.close()
from PIL import Image;print(Image.open('kapak/zorgon3.png').getbbox())
