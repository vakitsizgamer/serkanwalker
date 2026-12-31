# Kullanım: python3 render.py shot sheet.jpg 0.5 2 ...   |   python3 render.py frames <işçi> <işçi_sayısı>
# Hareket bulanıklığı (gerçek, kare içi alt-örnekleme): MB=3 python3 render.py frames 0 4
#   Her kare için deklanşör aralığında (180°, 1/120 sn) MB alt kare alınır ve ortalanır.
#   Durağan karelerde ek iş yapılmaz. Kesme/flaş ve sarsıntı (doğrusal olmayan ani sıçrama: yarı zamandaki fark
#   tam farkın %25-75'i dışında) algılanırsa o kare net kalır; böylece titreme hayalet görüntü yapmaz.
import asyncio,os,sys,json,io
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.abspath(__file__)) if not os.environ.get('PROJ') else os.path.abspath(os.environ['PROJ'])
FPS=60;MB=max(1,int(os.environ.get('MB','1')));SHUT=float(os.environ.get('SHUTTER','.5'));GUC=float(os.environ.get('GUC','.5'))
VW,VH=[int(x) for x in os.environ.get('SIZE','1080x1920').split('x')]   # uzun video: SIZE=1920x1080
CH=os.environ.get('CHROMIUM','/opt/pw-browsers/chromium')
async def page(p):
    br=await p.chromium.launch(**({'executable_path':CH} if os.path.exists(CH) else {}))
    pg=await br.new_page(viewport={'width':VW,'height':VH});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file://'+D+'/index.html');return br,pg,errs
async def shot(out,ts):
    from PIL import Image,ImageDraw
    async with async_playwright() as p:
        br,pg,errs=await page(p);ims=[]
        for t in ts:
            await pg.evaluate(f"render({t})");b=await pg.screenshot(type='jpeg',quality=80)
            im=Image.open(io.BytesIO(b)).resize((270,480) if VH>VW else (480,270));d=ImageDraw.Draw(im);d.rectangle([0,0,44,16],fill='black');d.text((2,2),str(t),fill='yellow');ims.append(im)
        print('hatalar:',errs[:5]);await br.close()
    c=min(6,len(ims));r=(len(ims)+c-1)//c;cw,chh=ims[0].size;G=Image.new('RGB',(cw*c,chh*r))
    for i,im in enumerate(ims):G.paste(im,((i%c)*cw,(i//c)*chh))
    G.save(out)
async def grab(pg,t):
    import numpy as np;from PIL import Image
    await pg.evaluate(f"render({t})");b=await pg.screenshot(type='jpeg',quality=97)  # png'den ~3,5 kat hızlı
    return np.asarray(Image.open(io.BytesIO(b)).convert('RGB'),dtype=np.float32)
async def frames(w,W):
    import numpy as np;from PIL import Image,ImageFilter
    N=int(json.load(open(D+'/data.json'))['D']*FPS);os.makedirs(D+'/fr',exist_ok=True);stats=[0,0,0]
    async with async_playwright() as p:
        br,pg,errs=await page(p)
        a,b=[int(float(x)*FPS) for x in os.environ['ARALIK'].split('-')] if os.environ.get('ARALIK') else (0,N)   # ARALIK=10-12 (sn)
        for i in range(a+w,min(b,N),W):
            f=f'{D}/fr/{i:05d}.jpg'
            if os.path.exists(f) and not os.environ.get('YENI'):continue   # YENI=1: var olan kareyi de yeniden çeker
            t=i/FPS
            if MB==1:
                await pg.evaluate(f"render({t})");await pg.screenshot(path=f,type='jpeg',quality=92);continue
            span=SHUT/FPS;main=await grab(pg,t);first=await grab(pg,max(0,t-span))
            d=float(np.abs(main-first).mean())
            if d<.15:out=main;stats[0]+=1                       # durağan
            elif d>12:out=main;stats[2]+=1                      # kesme / flaş
            else:
                mid=await grab(pg,t-span/2);acc=main+first+mid;n=3
                for k in range(1,MB-2):acc+=await grab(pg,t-span*(k+.5)/(MB-2));n+=1
                # piksel bazlı doğrusallık maskesi: yalnız düzgün hareket eden bölgeler bulanır,
                # titreyen yazı/sarsıntı/yanıp sönen ışık net kalır; bulanıklık %GUC oranında karışır.
                bl=lambda m:np.asarray(Image.fromarray(np.clip(m,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(6)),dtype=np.float32)
                dF=bl(np.abs(main-first).max(2));dM=bl(np.abs(main-mid).max(2));r=dM/(dF+1e-3)
                wm=((r>.25)&(r<.75)&(dF>6)).astype(np.float32)
                wm=bl(wm*255)/255*GUC;out=main*(1-wm[...,None])+(acc/n)*wm[...,None];stats[1]+=1
            Image.fromarray(np.clip(out,0,255).astype('uint8')).save(f,quality=92)
        if errs:print('hatalar:',errs[:5])
        if MB>1:print(f'işçi {w}: durağan {stats[0]}, bulanık {stats[1]}, net (kesme/sarsıntı) {stats[2]}')
        await br.close()
if __name__=='__main__':
    if sys.argv[1]=='shot':asyncio.run(shot(sys.argv[2],[float(x) for x in sys.argv[3:]]))
    else:asyncio.run(frames(int(sys.argv[2]),int(sys.argv[3])))
