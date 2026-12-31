# yalnız Mırmır yakından: N=sütun W=genişlik python3 kyak.py out.jpg t1 t2 …
import sys,os,io,re
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
W=int(os.environ.get('W',300));N=int(os.environ.get('N',6));T=[float(x) for x in sys.argv[2:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=2);e=[];g.on('pageerror',lambda x:e.append(str(x)));g.goto('file://'+os.path.abspath('index.html'))
    S=Image.new('RGB',(N*W,-(-len(T)//N)*W),'white')
    for i,t in enumerate(T):
        g.evaluate(f'render({t})');q=g.evaluate("()=>{const m=document.querySelector('#cat').getScreenCTM();return [m.e,m.f,m.a]}");k=q[2]*(float(os.environ.get('R',215)));x,y=q[0]-k,q[1]-k*1.18
        x=max(0,min(x,1080-2*k));y=max(0,min(y,1920-2*k));im=Image.open(io.BytesIO(g.screenshot(clip={'x':x,'y':y,'width':min(2*k,1080),'height':min(2*k,1920)}))).convert('RGB').resize((W,W));ImageDraw.Draw(im).text((4,4),'%.2f'%t,fill=(255,0,0));S.paste(im,(i%N*W,i//N*W))
    S.save(sys.argv[1],quality=90);print(set(e),g.evaluate("[DNA.cat.base,CSt(16,POS(16)).sc]"));b.close()
