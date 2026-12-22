import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/cikolata/index.html')
    for t in sys.argv[1:]:g.evaluate(f'render({t})');g.screenshot(path=f'tek_{t}.jpg',type='jpeg',quality=88)
    b.close()
