# kareleri yan yana koyar: yakin.py out.jpg "ifade/ifade" [sütun=2] ; sayfa hatalarını yazar
import sys,io
from PIL import Image
from playwright.sync_api import sync_playwright
ts=[x for x in sys.argv[2].split('/') if x];C=int(sys.argv[3]) if len(sys.argv)>3 else 2;W=2560//C;H=W*9//16;ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('HATA',str(e)[:300],(e.stack or '')[:500]));g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/cirak/index.html')
    for t in ts:
        try:r=g.evaluate(f"(()=>{{const T={t};render(T);const h=document.querySelector('svg').innerHTML;const i=h.search(/NaN|undefined/);return [T,i<0?'':h.slice(Math.max(0,i-160),i+40)]}})()")
        except Exception as e:print('HATA',t,str(e)[:420]);break
        if r[1]:print('BOZUK',r)
        ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).convert('RGB').resize((W,H)))
    b.close()
if not ims:sys.exit(1)
G=Image.new('RGB',(2560,H*((len(ims)+C-1)//C)))
for i,m in enumerate(ims):G.paste(m,(i%C*W,i//C*H))
G.save(sys.argv[1])
