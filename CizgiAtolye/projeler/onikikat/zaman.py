# zaman ifadelerini hesapla: python3 zaman.py "t10" "aR(110,.1)" …
import sys
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page();g.goto('file://'+os.path.abspath('index.html'));g.wait_for_timeout(1500)
    for e in sys.argv[1:]:
        try:print(e,'=',g.evaluate('()=>JSON.stringify('+e+',(k,v)=>typeof v==="number"?+v.toFixed(3):v)'))
        except Exception as x:print(e,'!!',str(x)[:120])
    b.close()
