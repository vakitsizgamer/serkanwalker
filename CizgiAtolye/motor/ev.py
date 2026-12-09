import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page()
        await pg.goto('file:///home/claude/lv/index.html')
        ev=await pg.evaluate("""(()=>{const r={};for(const k of ['T_TITLE10','T_LOBBY','T_PLAT','T_MAZE','T_RACE','T_ICE','T_BOSS','T_EXIT','T_ROOM2','T_STORYEND','T_BONUS','T_BPLAY','T_BEND','END','SUCK_T','DIVE_T','CATSUCK'])r[k]=eval(k);
 r.CH=CH.map(c=>c.t0);r.hops=wordsOf('T7','hop');r.bonk=W('P8','kafama');r.bonk2=W('P10','zengin');r.flip=W('T9','baş');r.heart1=E('B8')+.25;r.heart2=W('P25','ama');r.shadow=W('T10','ama');
 r.eat=W('T13','yedim');r.ghost=S('P13')-.6;r.curve=S('T17');r.gaz=S('T16');r.finish=S('T18');r.snow=S('T19');r.sledIn=S('T22')-.9;r.ride=S('T22')+.6;r.jump=W('T23','hop')-.2;
 r.t1=W('P28','tacına');r.t2=W('T27','ben');r.t3=S('P30')+.15;r.cry=S('T29');r.b19=LB['B19'].w.filter(w=>/^(üç|iki|bir)/i.test(w[2])).map(w=>w[0]);r.sub=W('P33','abone');r.stomp0=S('T26');
 r.jumps=JUMPS.map(j=>[T_BPLAY+(j[0]-BX0)/BV,j[3]]).filter(j=>j[0]<T_BEND);r.done=T_BPLAY+(BEND_X-220-BX0)/BV;return r})()""")
        json.dump(ev,open('events.json','w'));print({k:(round(v,1) if isinstance(v,float) else '...') for k,v in ev.items()})
        await br.close()
asyncio.run(main())
