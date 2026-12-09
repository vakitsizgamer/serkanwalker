# Otomatik QA: her 1/30 sn'de GE.qa + kadraj kontrolü; çarpma ve olay zamanlarını dışa aktarır
import asyncio,json,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1080,'height':1920})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/eng/index.html')
        D=await pg.evaluate('D');iss={}
        for i in range(int(D*30)):
            t=i/30
            r=await pg.evaluate(f'''(()=>{{render({t});const a=GE.qa({t});
              const q=GE.pose(REM,{t}),pp=P3(q.X,q.Y,q.Z);if(GE.state(REM,{t})!=='IDLE'&&(pp[0]<20||pp[0]>1060||pp[1]<20||pp[1]>1900))a.push('r1:offscreen');
              const P=POSC.P;if(P.vis&&(P.x<60||P.x>1020))a.push('P:edge');return a}})()''')
            for x in r: iss.setdefault(x.split(' ')[0],[]).append((round(t,2),x.split(' ')[-1]))
        ev=await pg.evaluate('({imp:GE.impacts,press:PRESS,scare:SCARE,rel:REL,settle:REM.tSettle,dog:DOGHEAR,cat:CATHEAR,dgo:DGO,fin:REM.final})')
        json.dump(ev,open('events.json','w'))
        print('JS hata:',errs[:3]);print('olaylar:',{k:(round(v,2) if isinstance(v,float) else v) for k,v in ev.items() if k!='imp'},'çarpma:',[(round(m['t'],2),m['on'],round(m['e'])) for m in ev['imp']])
        for k,v in iss.items():print('QA',k,len(v),'kare',v[:6],'...' if len(v)>6 else '')
        if not iss:print('QA: sorun yok')
        await br.close()
asyncio.run(main())
