import asyncio,os,sys,json
from playwright.async_api import async_playwright
D='/home/claude/eng';N=int(json.load(open(D+'/data.json'))['D']*60)
w,W=int(sys.argv[1]),int(sys.argv[2])
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1080,'height':1920})
        await pg.goto('file://'+D+'/index.html')
        for i in range(w,N,W):
            f=f'{D}/fr/{i:05d}.jpg'
            if os.path.exists(f):continue
            await pg.evaluate(f"render({i/60})");await pg.screenshot(path=f,type='jpeg',quality=92)
        await br.close()
asyncio.run(main())
