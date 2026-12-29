# filmin tamamı, seyrek kareler: python3 tum.py <klasör> <adım sn> [a b]  (40'lı sayfalar, 4 işçi)
import json,sys,os,subprocess
from multiprocessing import Pool
from playwright.sync_api import sync_playwright
K=sys.argv[1];A=float(sys.argv[2]);a=float(sys.argv[3]) if len(sys.argv)>3 else 0;b=float(sys.argv[4]) if len(sys.argv)>4 else float(json.load(open('data.json'))['D'])
T=[a+i*A for i in range(int((b-a)/A))]
def f(w):
    from PIL import Image,ImageDraw;import io
    with sync_playwright() as p:
        br=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=br.new_page(viewport={'width':1920,'height':1080},device_scale_factor=.25);g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya3/index.html')
        for s in range(w,(len(T)+39)//40,4):
            im=Image.new('RGB',(2400,2160))
            for i,t in enumerate(T[s*40:s*40+40]):
                g.evaluate('t=>render(t)',t);q=Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88)));d=ImageDraw.Draw(q);d.rectangle([200,0,262,13],fill='#000');d.text((203,1),'%.2f'%t,fill='#ff0');im.paste(q,((i%5)*480,(i//5)*270))
            im.save(f'{K}/{s:02d}.jpg',quality=86)
        br.close()
os.makedirs(K,exist_ok=True)
with Pool(4) as p:p.map(f,range(4))
