import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/opt/pw-browsers/chromium');pg=await br.new_page(viewport={'width':1920,'height':1080})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.goto('file:///home/claude/lv/index.html')
        print('load errs',errs[:3])
        if errs:return
        ts=await pg.evaluate("[T_LOBBY,T_PLAT,T_MAZE,T_RACE,T_ICE,T_BOSS,T_EXIT,T_STORYEND,T_BPLAY,END]")
        print([round(x,1) for x in ts])
        for t in range(0,498,4):
            errs.clear()
            try: await pg.evaluate(f"render({t+.5})")
            except Exception as e: print(t,'ERR',str(e)[:200]);break
        await br.close()
asyncio.run(main())
