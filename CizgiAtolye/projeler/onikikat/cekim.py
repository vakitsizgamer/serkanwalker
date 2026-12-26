# her farklı yakın çekimden bir kare (başın üstüne/arkasına denk gelen eşya kontrolü): python3 cekim.py <klasör> [zmin=1]
import sys,os,io
from multiprocessing import Pool
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
K=sys.argv[1];Z=float(sys.argv[2]) if len(sys.argv)>2 else 1
def ac(p):
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080},device_scale_factor=1/3);g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/onikikat/index.html');g.wait_for_timeout(1200);return b,g
def f(a):
    k,T=a
    with sync_playwright() as p:
        b,g=ac(p);im=Image.new('RGB',(2560,2160))
        for i,t in enumerate(T):
            g.evaluate('t=>render(t)',t);q=Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88)));d=ImageDraw.Draw(q);d.rectangle([270,0,340,14],fill='#000');d.text((275,1),'%.2f'%t,fill='#ff0');im.paste(q,((i%4)*640,(i//4)*360))
        im.save(f'{K}/{k:02d}.jpg',quality=86);b.close()
if __name__=='__main__':
    os.makedirs(K,exist_ok=True)
    with sync_playwright() as p:
        b,g=ac(p);S=g.evaluate('SHOTS.map(s=>[s.t,s.fix?s.fix.x:0,s.fix?s.fix.z:0,s.fix?s.fix.gs:0])');b.close()
    g=set();T=[]
    for i,s in enumerate(S):
        e=S[i+1][0] if i+1<len(S) else s[0]+2;kat=sum(s[0]>=q for q in(50.4,109,167,214,284,337,391,445,498,559,619));k=(kat,round(s[1]/60),round(s[2],1))
        if s[2]>=Z and k not in g:g.add(k);T.append((s[0]+e)/2)
    print(len(T),'farklı yakın çekim');P=[(i//24,T[i:i+24]) for i in range(0,len(T),24)]
    with Pool(3) as q:q.map(f,P)
