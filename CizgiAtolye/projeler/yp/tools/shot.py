import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1080,'height':1920})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/ts/ts.html')
        for t in sys.argv[1:]:
            await pg.evaluate(f"render({t})");await pg.screenshot(path=f'/home/claude/ts/s_{t}.jpg',type='jpeg',quality=70)
        print(errs[:5]);await br.close()
asyncio.run(main())
