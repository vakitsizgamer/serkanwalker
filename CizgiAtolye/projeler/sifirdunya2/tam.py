# tam.py klasor t.. : 1920x1080 tam kareler
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya2/index.html')
    for a in sys.argv[2:]:
        g.evaluate(f'render({round(float(a)*60)/60})');g.screenshot(path=f'{sys.argv[1]}/t{a}.jpg',type='jpeg',quality=90)
    b.close()
