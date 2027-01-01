# her çekimden bir kare: python3 cekim.py klasör ilk son [oran=.6]  → 12'lik tablolar (4x3), köşede çekim no + saniye
import sys,io,os,time
from PIL import Image,ImageDraw,ImageFont
from playwright.sync_api import sync_playwright
K,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);u=float(sys.argv[4]) if len(sys.argv)>4 else .6;os.makedirs(K,exist_ok=True)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
GR=set()
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=br.new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('HATA',str(e)[:300]));g.goto('file://'+os.path.abspath('index.html'))
    T=g.evaluate("SHOTS.map((s,i)=>[s.t,(SHOTS[i+1]?SHOTS[i+1].t:D)])");n=len(T)
    for q in range(a,min(b,(n+11)//12)):
        G=Image.new('RGB',(2560,1080))
        for i in range(12):
            k=q*12+i
            if k>=n:break
            t=T[k][0]+(T[k][1]-T[k][0])*u;t=max(t,0)
            try:r=g.evaluate(f"(()=>{{render({t});const h=document.querySelector('svg').innerHTML;const i=h.search(/NaN|undefined/);return i<0?'':h.slice(Math.max(0,i-120),i+30)}})()")
            except Exception as e:
                m=''.join(c for c in str(e).split('\n')[0] if not c.isdigit())
                if m[:90] not in GR:GR.add(m[:90]);print('HATA',k,t,str(e)[:500])
                continue
            if r:print('BOZUK',k,round(t,2),r)
            m=Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).convert('RGB').resize((640,360));d=ImageDraw.Draw(m);d.rectangle((0,0,118,24),fill=(0,0,0));d.text((4,1),f'{k} {t:.1f}',font=F,fill=(255,255,0));G.paste(m,(i%4*640,i//4*360))
        G.save(f'{K}/c{q:02d}.jpg',quality=88)
    br.close()
