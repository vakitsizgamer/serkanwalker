"""Resmî kadro resmi: python3 CizgiAtolye/karakterler/kadro/ciz.py -> karakterler/kadro.jpg (7 karakter x 7 duygu)"""
import io,os,subprocess,sys
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));K=os.path.join(D,'../..')
subprocess.run([sys.executable,K+'/motor2d/build.py',D,'kadro.js'],check=True)
E=['Mutlu','Heyecanlı','Şaşkın','Kızgın','Üzgün','Muzip','Korkmuş'];AD=['Pofi','Pıtır','Bıdık','Hoppo Dayı','Fıstık','Mırmır','Dino'];X=[-560,-190,130,480,800,985,1190]
import glob
F=ImageFont.truetype(next(iter(glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf',recursive=True))),30)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=1.8);er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file://'+D+'/index.html')
    g.on('console',lambda m:er.append(m.text[:200]));g.evaluate("""document.querySelectorAll('rect').forEach(e=>{if((e.getAttribute('fill')||'').includes('vigG'))e.remove()})""")
    im=[]
    for i in range(7):g.evaluate(f'render({i+.7})');im.append(Image.open(io.BytesIO(g.screenshot(clip=dict(x=0,y=float(os.environ.get('Y0','1335')),width=1080,height=float(os.environ.get('YH','272')))))).convert('RGB'))
    b.close()
W,H=im[0].size;s=Image.new('RGB',(W+190,H*7+60),'#FFFFFF');d=ImageDraw.Draw(s)
for i,x in enumerate(im):s.paste(x,(190,60+i*H));d.text((14,60+i*H+H//2-18),E[i],fill='#222',font=F)
for a,x in zip(AD,X):d.text((190+((x-310)*.54+540)*1.8,12),a,fill='#222',font=F,anchor='ma')
s.save(os.path.join(D,'../kadro.jpg'),quality=88);print(er,s.size)
