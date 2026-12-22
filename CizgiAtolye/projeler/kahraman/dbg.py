import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.on('pageerror',lambda e:print('ERR',e))
    g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/kahraman/index.html');r=g.evaluate(sys.argv[1])
    [print(x) for x in r] if isinstance(r,list) else print(r);b.close()
