import asyncio,sys,io
from playwright.async_api import async_playwright
from PIL import Image
ts=[float(x) for x in sys.argv[2:]];out=sys.argv[1]
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1920,'height':1080})
        await pg.goto('file:///home/claude/lv/index.html')
        ims=[]
        for t in ts:
            await pg.evaluate(f"render({t})");b=await pg.screenshot(type='jpeg',quality=70)
            im=Image.open(io.BytesIO(b)).resize((480,270));ims.append(im)
        cols=4;rows=(len(ims)+cols-1)//cols;G=Image.new('RGB',(480*cols,270*rows))
        for i,im in enumerate(ims):G.paste(im,((i%cols)*480,(i//cols)*270))
        G.save(out);await br.close()
asyncio.run(main())
