# tam boy kareleri yan yana koyar (kol-gövde kontrolü): yakin.py out.jpg "ifade[/ifade]" [x,y,w,h]
import sys,io
from PIL import Image
from playwright.sync_api import sync_playwright
ts=sys.argv[2].split('/');ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html')
    for t in ts:
        g.evaluate(f'render({t})');ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).convert('RGB').resize((1280,720)))
    b.close()
G=Image.new('RGB',(2560,720*((len(ims)+1)//2)))
for i,m in enumerate(ims):G.paste(m,(i%2*1280,i//2*720))
G.save(sys.argv[1])
