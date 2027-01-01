# kadrajın sol/sağ kenarında ince şerit hâlinde görünen eşya/karakter parçalarını bulur: python3 serit.py <i> <n> [ilk çekim] [son çekim]
import sys,io,numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
i,n=int(sys.argv[1]),int(sys.argv[2]);a0=int(sys.argv[3]) if len(sys.argv)>3 else 0;a1=int(sys.argv[4]) if len(sys.argv)>4 else 999
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080});import os;g.goto('file://'+os.path.abspath('index.html'))
    T=g.evaluate("()=>SHOTS.map(s=>s.t)");D=g.evaluate("D")
    for k,t in enumerate(T):
        if k%n!=i or not a0<=k<a1:continue
        e=T[k+1] if k+1<len(T) else D
        for u in (t+.05,(t+e)/2,e-.06):
            g.evaluate("t=>render(t)",u);im=np.asarray(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).convert('L')).astype(int)[130:940]
            for ad,x in (('sol',im),('sag',im[:,::-1])):
                kenar=(x[:,:14]<70).any(1);ic=(x[:,16:70]<70).any(1);r=kenar&~ic
                m=c=0;y=0
                for j,v in enumerate(r):
                    c=c+1 if v else 0
                    if c>m:m=c;y=j-c+1
                if m>=22:print(f'{k} {u:.2f} {ad} y={y+130} boy={m}',flush=True)
    b.close()
