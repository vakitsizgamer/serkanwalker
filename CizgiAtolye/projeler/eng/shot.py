import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
async def main():
    ts=[float(x) for x in sys.argv[2:]];out=sys.argv[1]
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1080,'height':1920})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/eng/index.html')
        ims=[]
        for t in ts:
            await pg.evaluate(f"render({t})");await pg.screenshot(path='/tmp/s.jpg',type='jpeg',quality=80)
            ims.append(Image.open('/tmp/s.jpg').resize((270,480)).copy())
        print(errs[:5]);await br.close()
    c=min(6,len(ims));r=(len(ims)+c-1)//c;G=Image.new('RGB',(270*c,480*r))
    for i,im in enumerate(ims):
        d=ImageDraw.Draw(im);d.rectangle([0,0,50,16],fill='black');d.text((2,2),str(ts[i]),fill='yellow');G.paste(im,((i%c)*270,(i//c)*480))
    G.save(out)
asyncio.run(main())
