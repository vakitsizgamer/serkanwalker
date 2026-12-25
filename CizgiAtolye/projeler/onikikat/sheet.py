# python3 sheet.py out.jpg [satır aralığı a-b | t:sn,sn]: her satırın ortasından kare (etiketli)
import sys,json,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
L=json.load(open('data.json'))['L'];a=sys.argv[2]
if a.startswith('e:'):T=[(x,x) for x in a[2:].split(',')]
elif a.startswith('t:'):T=[(x,float(x)) for x in a[2:].split(',')]
else:
    p,q=map(int,a.split('-'));T=[(str(n),(L[n-1]['s']+L[n-1]['e'])/2+.1) for n in range(p,q+1)]
W,H=(480,270) if len(T)>12 else (640,360)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':1920,'height':1080});E=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:E.append(m.text[:200]) if m.type in('error','warning') else None)
    pg.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html');I=[]
    T=[(n,pg.evaluate(t.replace(';',',')) if isinstance(t,str) else t) for n,t in T]
    for n,t in T:
        try:pg.evaluate(f'render({t})')
        except Exception as e:E.append(f'{n}@{t:.2f} '+str(e)[:260])
        im=Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=80))).resize((W,H));d=ImageDraw.Draw(im);d.rectangle([0,0,90,14],fill='black');d.text((2,1),f'{n} @{t:.1f}',fill='yellow');I.append(im)
    b.close()
c=4;r=-(-len(I)//c);G=Image.new('RGB',(W*c,H*r))
for i,im in enumerate(I):G.paste(im,(i%c*W,i//c*H))
G.save(sys.argv[1],quality=82);print('hata',*list(dict.fromkeys(E))[:9],sep='\n')
