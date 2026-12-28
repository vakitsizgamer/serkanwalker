# python3 tek.py out.jpg t : tek buyuk kare
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});E=[];g.on('pageerror',lambda e:E.append(str(e)[:300]));g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya2/index.html')
    try:g.evaluate(f'render({sys.argv[2]})')
    except Exception as e:E.append(str(e)[:500])
    g.screenshot(path=sys.argv[1],type='jpeg',quality=92);print(E)
