import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=await br.new_page(viewport={'width':1920,'height':1080})
        await pg.goto('file:///home/user/serkanwalker/CizgiAtolye/projeler/kd/index.html')
        for a in sys.argv[1:]:
            t=float(a);await pg.evaluate(f"render({t});document.getElementById('cap').style.display='none';document.getElementById('ttl').innerHTML=''")
            await pg.screenshot(path=f'oyun/s_{a}.png')
        await br.close()
asyncio.run(main())
