# karakteri kameradan bağımsız büyütür: buyut.py out.jpg "zaman@id" ... (id: PA PH T D N C) ; 700x700 kareler yan yana, 2x
import sys,io
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
R=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080},device_scale_factor=2);g.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/sifirdunya2/index.html')
    for a in sys.argv[2:]:
        t,i=a.split('@');q=g.evaluate(f"()=>{{const t={t};render(t);const id='{i}';const e=id[0]==='P'?document.getElementById('slot_'+id):document.getElementById('slot'+id);const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}}")
        cx,cy,h=q[0]+q[2]/2,q[1]+q[3]/2,max(q[2],q[3])*.6
        m=Image.open(io.BytesIO(g.screenshot())).convert('RGB').crop([int(2*v) for v in(cx-h,cy-h,cx+h,cy+h)]).resize((640,640));ImageDraw.Draw(m).text((6,6),a,fill='red');R.append(m)
    b.close()
c=4;G=Image.new('RGB',(640*c,640*-(-len(R)//c)))
for k,m in enumerate(R):G.paste(m,(k%c*640,k//c*640))
G.save(sys.argv[1],quality=88)
