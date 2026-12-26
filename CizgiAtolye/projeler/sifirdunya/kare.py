"""Tanıtım kareleri: python3 kare.py <klasör> [ölçek] [ad ...]  (2D, set_sifir.js + figürler)"""
import sys,os,json,glob,io
from PIL import Image
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));R=lambda p:open(p,encoding='utf8').read()
out,k=sys.argv[1],float(sys.argv[2]) if len(sys.argv)>2 else 1;ad=sys.argv[3:] or ['piknik','dunya','sistem','orman','bekc','ufuk']
boy={os.path.basename(f)[:-4]:Image.open(f).size for f in glob.glob(D+'/fig/*.png')}
h=f'''<!doctype html><meta charset=utf8><style>@font-face{{font-family:PP;src:url(font/Poppins-Bold.ttf)}}@font-face{{font-family:LG;src:url(font/luckiest-guy-latin-400-normal.woff2)}}body{{margin:0}}svg{{display:block}}</style><span style="position:absolute;top:-99px;font-family:PP">ŞĞİ</span><span style="position:absolute;top:-99px;font-family:LG">0</span><svg id="s" width="1920" height="1080" viewBox="0 0 1920 1080"></svg><script>let dinoSVG;const BOY={json.dumps(boy)};{R(D+'/../../motor2d/src/dino.js')}
{R(D+'/src/set_sifir.js')}
{R(D+'/src/kareler.js')}</script>'''
f=D+f'/_kare_{os.getpid()}.html';open(f,'w',encoding='utf8').write(h);os.makedirs(out,exist_ok=True)
try:
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1920,'height':1080},device_scale_factor=k);g.on('pageerror',lambda e:print('HATA',str(e)[:300]));g.goto('file://'+f)
        for n in ad:
            s=g.evaluate(f"document.fonts.ready.then(()=>{{const h=SF.defs+KARE.{n}();document.getElementById('s').innerHTML=h;return Promise.all([...document.images,...document.querySelectorAll('image')].map(i=>i.decode?i.decode().catch(()=>0):0)).then(()=>(h.match(/NaN|undefined/g)||[]).length+' '+h.length)}})");g.wait_for_timeout(150)
            Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(f'{out}/{n}.jpg',quality=93);print(n,s)
        b.close()
finally:os.remove(f)
