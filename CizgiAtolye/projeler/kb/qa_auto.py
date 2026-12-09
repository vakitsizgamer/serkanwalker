# Otomatik QA: her 1/30 sn'de GE.qa + kadraj kontrolü; çarpma ve olay zamanlarını dışa aktarır
import asyncio,json,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch();pg=await br.new_page(viewport={'width':1080,'height':1920})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/kb/index.html')
        D=await pg.evaluate('D');iss={}
        for i in range(int(D*30)):
            t=i/30
            r=await pg.evaluate(f'''(()=>{{render({t});const a=GE.qa({t});for(const k of ['P','T','B']){{const f=POSC[k];if(f.vis&&f.x>-100&&f.x<1180&&(f.x<40||f.x>1040))a.push(k+':edge')}}return a}})()''')
            for x in r: iss.setdefault(x.split(' ')[0],[]).append((round(t,2),x.split(' ')[-1]))
        ev=await pg.evaluate('({imp:GE.impacts.map(m=>({t:m.t,e:m.e,on:m.on,id:m.id})),j1:J1.t,ckland:CK.final[0],brm:BRM.tSettle})')
        json.dump(ev,open('events.json','w'))
        print('JS hata:',errs[:3]);print('olaylar:',{k:(round(v,2) if isinstance(v,float) else v) for k,v in ev.items() if k!='imp'},'çarpma:',[(round(m['t'],2),m['id'],m['on'],round(m['e'])) for m in ev['imp']])
        for k,v in iss.items():print('QA',k,len(v),'kare',v[:6],'...' if len(v)>6 else '')
        if not iss:print('QA: sorun yok')
        await br.close()
asyncio.run(main())
