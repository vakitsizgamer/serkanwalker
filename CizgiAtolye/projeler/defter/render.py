# python3 render.py bak out.jpg sutun t.. | cek
import sys,os,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('HATA',e));pg.goto('file://'+os.path.abspath('index.html'));pg.wait_for_function('window.hazir===1')
    def al(t):return base64.b64decode(pg.evaluate("t=>{ciz(t);return cv.toDataURL('image/jpeg',.96)}",t).split(',')[1])
    if sys.argv[1]=='cek':
        os.makedirs('po',exist_ok=True)
        for i in range(126):open(f'po/{i:03d}.jpg','wb').write(al(i/12+.001))
    else:
        T=[float(x) for x in sys.argv[4:]];n=int(sys.argv[3]);w=int(os.environ.get('W','360'));h=w*16//9;s=Image.new('RGB',(w*n,h*-(-len(T)//n)))
        for i,t in enumerate(T):s.paste(Image.open(io.BytesIO(al(t+.001))).resize((w,h),Image.LANCZOS),(i%n*w,i//n*h))
        s.save(sys.argv[2],quality=90)
    b.close()
