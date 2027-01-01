from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':960,'height':540});g.on('pageerror',lambda e:print('HATA',str(e)[:900]));g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/son_saat/index.html')
    print(g.evaluate(sys.argv[1]));b.close()
