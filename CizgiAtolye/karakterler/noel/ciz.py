"""Noel Baba pozları: python3 ciz.py out.jpg [sütun] [t t ...] ; ortam: Z ölçek"""
import io,os,subprocess,sys
from PIL import Image
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.abspath(__file__));K=os.path.join(D,'../..')
subprocess.run([sys.executable,K+'/motor2d/build.py',D,os.environ.get('SC','noel_kare.js'),'+noel.js'],check=True)
out=sys.argv[1];C=int(sys.argv[2]) if len(sys.argv)>2 else 4;T=[float(x) for x in sys.argv[3:]] or [i+.8 for i in range(12)]
CL=[int(x) for x in os.environ.get('CLIP','180,1060,720,640').split(',')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium');g=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=float(os.environ.get('Z','1')));er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text[:300]) if m.type in('error','warning') else 0)
    g.goto('file://'+D+'/index.html');g.evaluate("""document.querySelectorAll('rect').forEach(e=>{if((e.getAttribute('fill')||'').includes('vigG'))e.remove()})""")
    im=[]
    for t in T:g.evaluate(f'render({t})');im.append(Image.open(io.BytesIO(g.screenshot(clip=dict(x=CL[0],y=CL[1],width=CL[2],height=CL[3])))).convert('RGB'))
    b.close()
W,H=im[0].size;s=Image.new('RGB',(W*C,H*(-(-len(im)//C))))
for i,x in enumerate(im):s.paste(x,((i%C)*W,(i//C)*H))
s.save(out,quality=92);print(er[:4],s.size)
