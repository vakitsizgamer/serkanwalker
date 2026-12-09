# Kullanım: python3 render.py shot sheet.jpg 0.5 2 ...   |   python3 render.py frames <işçi> <işçi_sayısı>
import asyncio,os,sys,json
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__));FPS=60
CH=os.environ.get('CHROMIUM','/opt/pw-browsers/chromium')
async def page(p):
    br=await p.chromium.launch(**({'executable_path':CH} if os.path.exists(CH) else {}))
    pg=await br.new_page(viewport={'width':1080,'height':1920});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file://'+D+'/index.html');return br,pg,errs
async def shot(out,ts):
    from PIL import Image,ImageDraw
    async with async_playwright() as p:
        br,pg,errs=await page(p);ims=[]
        for t in ts:
            await pg.evaluate(f"render({t})");b=await pg.screenshot(type='jpeg',quality=80)
            import io;im=Image.open(io.BytesIO(b)).resize((270,480));d=ImageDraw.Draw(im);d.rectangle([0,0,44,16],fill='black');d.text((2,2),str(t),fill='yellow');ims.append(im)
        print('hatalar:',errs[:5]);await br.close()
    c=min(6,len(ims));r=(len(ims)+c-1)//c;G=Image.new('RGB',(270*c,480*r))
    for i,im in enumerate(ims):G.paste(im,((i%c)*270,(i//c)*480))
    G.save(out)
async def frames(w,W):
    N=int(json.load(open(D+'/data.json'))['D']*FPS);os.makedirs(D+'/fr',exist_ok=True)
    async with async_playwright() as p:
        br,pg,errs=await page(p)
        for i in range(w,N,W):
            f=f'{D}/fr/{i:05d}.jpg'
            if os.path.exists(f):continue
            await pg.evaluate(f"render({i/FPS})");await pg.screenshot(path=f,type='jpeg',quality=92)
        if errs:print('hatalar:',errs[:5])
        await br.close()
if sys.argv[1]=='shot':asyncio.run(shot(sys.argv[2],[float(x) for x in sys.argv[3:]]))
else:asyncio.run(frames(int(sys.argv[2]),int(sys.argv[3])))
