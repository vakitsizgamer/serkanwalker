# önizleme: python3 on.py out.jpg t1 t2 … (paralel 3 sayfa)
import sys
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
import io
ts=[float(x) for x in sys.argv[2:]];im=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=float(__import__("os").environ.get("DS",".3")));er=set();g.on('pageerror',lambda e:er.add(str(e)));g.on('console',lambda m:er.add(m.text) if m.type=='error' else 0)
    g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/yarisma/index.html',timeout=90000)
    for t in ts:
        try:g.evaluate(f'render({t})')
        except Exception as e:er.add(str(e)[:300])
        im.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=85))).convert('RGB'))
    b.close()
print(er)
n=min(int(__import__("os").environ.get("N","6")),len(im));r=-(-len(im)//n);W,H=im[0].size;s=Image.new('RGB',(W*n,H*r))
for i,x in enumerate(im):
    ImageDraw.Draw(x).text((6,4),str(ts[i]),fill='red');s.paste(x,(i%n*W,i//n*H))
s.save(sys.argv[1],quality=85)
